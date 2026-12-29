// Content audit: node tools/audit.mjs  (prints problems, exits 1 if any errors)
// Checks every content/**/*.md: frontmatter, ::: blocks, MCQs, KaTeX, images, labs, catalog chapters.
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { SUBJECTS } from '../src/catalog.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const labSrc = fs.readFileSync(path.join(ROOT, 'src/labs.js'), 'utf8');
const LABS = new Set([...labSrc.matchAll(/^  (\w+): \{/gm)].map(m => m[1]));
const BOXES = new Set(['tip', 'note', 'warn', 'example', 'exam', 'mcq', 'answer', 'lab']);

const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') && files.push(p); } })(path.join(ROOT, 'content'));

const out = { error: [], warn: [] };
const seenQ = new Map();
const stats = { files: 0, mcq: 0, warnBox: 0, examBox: 0, answerBox: 0, img: 0 };
const say = (lvl, f, msg) => out[lvl].push(`${path.relative(ROOT, f).replace(/\\/g, '/')}: ${msg}`);

for (const f of files) {
  stats.files++;
  const raw = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const rel = path.relative(path.join(ROOT, 'content'), f).split(path.sep);
  const [cls, subj, chap] = rel;
  const S = (SUBJECTS[cls] || []).find(s => s.id === subj);
  if (!S) say('error', f, `subject ${subj} not in catalog for ${cls}`);
  else if (!S.chapters.find(c => c.no === +chap)) say('error', f, `chapter ${chap} not in catalog`);

  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm || !/^title:\s*\S/m.test(fm[1])) say('error', f, 'missing frontmatter title');
  const body = fm ? raw.slice(fm[0].length) : raw;

  // ::: blocks
  const lines = body.split('\n');
  let open = null;
  lines.forEach((l, i) => {
    const m = l.match(/^:::(\w+)/);
    if (m) {
      if (open) say('error', f, `line ${i + 1}: ::: ${m[1]} opened inside ::: ${open.t} (line ${open.i})`);
      if (!BOXES.has(m[1])) say('warn', f, `line ${i + 1}: unknown box ::: ${m[1]}`);
      if (m[1] === 'lab') { const n = l.split(/\s+/)[1]; if (!LABS.has(n)) say('error', f, `unknown lab "${n}"`); }
      open = { t: m[1], i: i + 1 };
    } else if (/^:::\s*$/.test(l)) {
      if (!open) say('error', f, `line ${i + 1}: stray closing :::`);
      open = null;
    }
  });
  if (open) say('error', f, `::: ${open.t} at line ${open.i} never closed`);

  // MCQs
  for (const m of body.matchAll(/^:::mcq[^\n]*\n([\s\S]*?)^:::\s*$/gm)) {
    stats.mcq++;
    const ls = m[1].trim().split('\n');
    const opts = ls.filter(l => /^\s*-\s*\[( |x|X)\]/.test(l));
    const right = opts.filter(l => /\[(x|X)\]/.test(l)).length;
    const q = ls.filter(l => !/^\s*-\s*\[/.test(l) && !/^\s*>/.test(l)).join(' ').trim();
    if (!q) say('error', f, 'MCQ without question');
    if (opts.length < 2) say('error', f, `MCQ "${q.slice(0, 40)}" has ${opts.length} options`);
    if (right !== 1) say('error', f, `MCQ "${q.slice(0, 40)}" has ${right} correct options`);
    if (!ls.some(l => /^\s*>/.test(l))) say('warn', f, `MCQ "${q.slice(0, 40)}" has no explanation`);
    const texts = opts.map(o => o.replace(/^\s*-\s*\[.\]\s*/, '').trim());
    if (new Set(texts).size !== texts.length) say('error', f, `MCQ "${q.slice(0, 40)}" has duplicate options`);
    const key = cls + '|' + q;
    if (q && seenQ.has(key)) say('warn', f, `duplicate MCQ also in ${seenQ.get(key)}: "${q.slice(0, 40)}"`);
    else seenQ.set(key, rel.join('/'));
  }
  if (/^:::warn/m.test(body)) stats.warnBox++;
  if (/^:::exam/m.test(body)) stats.examBox++;
  if (/^:::answer/m.test(body)) stats.answerBox++;

  // KaTeX
  const tex = [...body.matchAll(/\$\$([\s\S]+?)\$\$/g)].map(m => [m[1], true])
    .concat([...body.replace(/\$\$[\s\S]+?\$\$/g, '').matchAll(/(^|[^\\$])\$([^\n$]+?)\$/g)].map(m => [m[2], false]));
  for (const [t, d] of tex) {
    try { katex.renderToString(t.trim(), { displayMode: d, throwOnError: true }); }
    catch (e) { say('error', f, `KaTeX: ${e.message.split('\n')[0].slice(0, 90)} in "${t.trim().slice(0, 40)}"`); }
  }

  // images
  for (const m of body.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) {
    stats.img++;
    if (/^https?:/.test(m[1])) continue;
    if (!fs.existsSync(path.join(ROOT, 'public', m[1].replace(/^\//, '')))) say('error', f, `missing image ${m[1]}`);
  }
  for (const m of body.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    stats.img++;
    if (!/^https?:/.test(m[1]) && !fs.existsSync(path.join(ROOT, 'public', m[1].replace(/^\//, '')))) say('error', f, `missing image ${m[1]}`);
  }

  if (/TODO|FIXME|lorem ipsum/i.test(body)) say('warn', f, 'placeholder text');
  const words = body.replace(/:::\w*|[#*>|\-$]/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 120) say('warn', f, `short topic (${words} words)`);
}

for (const lvl of ['error', 'warn']) {
  console.log(`\n== ${lvl.toUpperCase()} (${out[lvl].length}) ==`);
  out[lvl].slice(0, +(process.env.LIMIT || 80)).forEach(x => console.log(' ' + x));
}
console.log('\n', stats);
process.exit(out.error.length ? 1 : 0);
