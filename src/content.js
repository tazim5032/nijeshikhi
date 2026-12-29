// Loads every topic file under /content and turns our small markdown dialect into HTML.
import { marked } from 'marked';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { labHtml } from './labs.js';

const files = import.meta.glob('/content/**/*.md', { query: '?raw', import: 'default', eager: true });

// /content/class-9/math/01/02-some-topic.md
const PATH = /^\/content\/([^/]+)\/([^/]+)\/(\d+)\/(\d+)-([^/]+)\.md$/;

function frontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const meta = {};
  if (!m) return { meta, body: src };
  m[1].split(/\r?\n/).forEach(line => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  return { meta, body: src.slice(m[0].length) };
}

export const UNIQUE_TOPICS = Object.entries(files).map(([path, raw]) => {
  const p = path.match(PATH);
  if (!p) { console.warn('Topic file in the wrong place, skipped:', path); return null; }
  const [, cls, subject, chapter, order, slug] = p;
  const { meta, body } = frontmatter(raw);
  return {
    id: `${cls}/${subject}/${+chapter}/${slug}`,
    cls, subject, chapter: +chapter, order: +order, slug,
    title: meta.title || slug,
    minutes: meta.time ? +meta.time : null,
    body,
  };
}).filter(Boolean).sort((a, b) => a.chapter - b.chapter || a.order - b.order);

// Class 10 shares class 9's books: same topic files, same progress id, class-10 links.
export const TOPICS = [...UNIQUE_TOPICS, ...UNIQUE_TOPICS.filter(t => t.cls === 'class-9').map(t => ({ ...t, cls: 'class-10' }))];

export const topicsOf = (cls, subject, chapter) =>
  TOPICS.filter(t => t.cls === cls && t.subject === subject && (chapter == null || t.chapter === chapter));

/* ---------- rendering ---------- */

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Protect $...$ and $$...$$ from marked, render them with KaTeX afterwards.
function withMath(src, slots) {
  const put = html => `@@M${slots.push(html) - 1}@@`;
  return src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => put(katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false })))
    .replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (_, pre, tex) => pre + put(katex.renderToString(tex.trim(), { throwOnError: false })));
}

let mcqCount = 0;
function mcq(inner) {
  const lines = inner.trim().split(/\r?\n/);
  const q = [], opts = [], expl = [];
  lines.forEach(l => {
    const o = l.match(/^\s*-\s*\[( |x|X)\]\s*(.+)$/);
    if (o) opts.push({ ok: o[1].toLowerCase() === 'x', text: o[2] });
    else if (/^\s*>/.test(l)) expl.push(l.replace(/^\s*>\s?/, ''));
    else if (!opts.length) q.push(l);
  });
  const id = 'q' + (mcqCount++);
  const L = 'কখগঘঙচ';
  return `<div class="mcq" data-q="${id}">
    <div class="mcq-q"><span class="mcq-tag">নিজেকে যাচাই</span>${inline(q.join(' '))}</div>
    <div class="mcq-opts">${opts.map((o, i) => `<button class="mcq-opt" data-ok="${o.ok ? 1 : 0}"><b>${L[i]}</b><span>${inline(o.text)}</span></button>`).join('')}</div>
    ${expl.length ? `<div class="mcq-ex" hidden>${block(expl.join('\n'))}</div>` : ''}
  </div>`;
}

const BOX = {
  tip: ['tip', 'মনে রাখো'],
  note: ['note', 'জেনে রাখো'],
  warn: ['warn', 'সাবধান! সাধারণ ভুল'],
  example: ['example', 'উদাহরণ'],
  exam: ['exam', 'পরীক্ষায় যেভাবে আসে'],
};

function boxes(src, store) {
  const put = html => `\n\n@@B${store.push(html) - 1}@@\n\n`;
  return src.replace(/^:::(\w+)[ \t]*(.*)\r?\n([\s\S]*?)^:::[ \t]*$/gm, (_, type, title, inner) => {
    if (type === 'mcq') return put(mcq(inner));
    if (type === 'lab') { const [name, ...rest] = title.trim().split(/\s+/); return put(labHtml(name, rest.join(' '))); }
    if (type === 'answer') return put(`<details class="answer"><summary>${title ? inline(title) : 'উত্তর দেখো'}</summary><div>${block(inner)}</div></details>`);
    const [cls, label] = BOX[type] || ['note', type];
    return put(`<div class="box box-${cls}"><div class="box-h">${title ? inline(title) : esc(label)}</div>${block(inner)}</div>`);
  });
}

function block(src) {
  const slots = [];
  let html = marked.parse(withMath(src, slots));
  return html.replace(/@@M(\d+)@@/g, (_, i) => slots[+i]);
}
function inline(src) {
  const slots = [];
  return marked.parseInline(withMath(src, slots)).replace(/@@M(\d+)@@/g, (_, i) => slots[+i]);
}

export function renderTopic(topic) {
  mcqCount = 0;
  const store = [];
  const html = block(boxes(topic.body, store));
  return html.replace(/<p>@@B(\d+)@@<\/p>|@@B(\d+)@@/g, (_, a, b) => store[+(a ?? b)]);
}
