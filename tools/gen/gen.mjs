// usage: node gen.mjs data.mjs  -> data exports default array of topics
// topic: { p: 'class-6/bangla-1/01/01-slug', t: 'title', m: 9, b: `markdown body`, q: [[question, correct, [w1,w2,w3], explanation], ...] }
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const data = (await import(pathToFileURL(path.resolve(process.argv[2])).href)).default;
const root = 'E:/claude/nijeshikhi/content';
let n = 0;
for (const x of data) {
  const f = `${root}/${x.p}.md`;
  if (fs.existsSync(f) && !process.argv.includes('--force')) { console.log('SKIP exists', x.p); continue; }
  let out = `---\ntitle: ${x.t}\ntime: ${x.m || 9}\n---\n\n${x.b.trim()}\n`;
  x.q.forEach(([q, c, w, e], i) => {
    const opts = [...w]; const pos = (i * 2 + q.length) % (w.length + 1); opts.splice(pos, 0, c);
    out += `\n:::mcq\n${q}\n${opts.map(o => (o === c ? '- [x] ' : '- [ ] ') + o).join('\n')}\n> ${e}\n:::\n`;
  });
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, out); n++;
}
console.log('wrote', n);
