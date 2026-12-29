// Circuit SVG generator. spec: { file, battery:'২৪ V', items:[...], note?, current? }
// item: {r:'৬ Ω', i?:'১ A', v?:true(voltmeter across)} | {bulb:'১০০ W'} | {amm:true} | {par:[item,...], label?}
import fs from 'fs';
const INK = '#1a1f2b', GOLD = '#a8834a', NAVY = '#16294a', MUTED = '#6a6f7a';
const RW = 80, GAP = 26, BR = 84; // resistor width, gap, branch spacing
const zig = (x, y) => `M${x} ${y} l5 -9 l10 18 l10 -18 l10 18 l10 -18 l10 18 l10 -18 l10 18 l5 -9`;
function width(it) { if (it.par) return Math.max(...it.par.map(width)) + 80; if (it.amm) return 40; if (it.bulb) return 44; return RW; }
function depth(it) { return it.par ? (it.par.length - 1) * BR / 2 + (it.label ? 50 : 36) : 34; }
function draw(it, x, y, out) {
  const w = width(it);
  if (it.par) {
    const n = it.par.length, top = y - (n - 1) * BR / 2;
    out.p.push(`M${x} ${y} H${x + 20}`, `M${x + w - 20} ${y} H${x + w}`);
    out.p.push(`M${x + 20} ${top} V${top + (n - 1) * BR}`, `M${x + w - 20} ${top} V${top + (n - 1) * BR}`);
    out.dots.push([x + 20, y], [x + w - 20, y]);
    it.par.forEach((b, k) => { const yy = top + k * BR, bw = width(b), bx = x + 20 + (w - 40 - bw) / 2;
      out.p.push(`M${x + 20} ${yy} H${bx}`, `M${bx + bw} ${yy} H${x + w - 20}`); draw(b, bx, yy, out); });
    if (it.label) out.t.push([x + w / 2, top + (n - 1) * BR + 52, it.label, MUTED, 12.5]);
    return;
  }
  if (it.amm || it.volt) { out.c.push([x + 20, y, it.amm ? 'A' : 'V']); return; }
  if (it.bulb) { out.bulbs.push([x + 22, y]); out.t.push([x + 22, y - 26, it.bulb, INK, 13.5, 600]); return; }
  out.p.push(zig(x, y)); out.t.push([x + RW / 2, y - 17, it.r, INK, 15, 600]);
  if (it.i) out.t.push([x + RW / 2, y + 30, it.i, GOLD, 13, 700]);
  if (it.v) { const yt = y - 50; out.p.push(`M${x - 6} ${y} V${yt} H${x + RW / 2 - 16}`, `M${x + RW / 2 + 16} ${yt} H${x + RW + 6} V${y}`); out.c.push([x + RW / 2, yt, 'V']); out.dots.push([x - 6, y], [x + RW + 6, y]); }
}
export function circuit(spec) {
  const items = spec.items;
  const up = Math.max(...items.map(it => it.par ? depth(it) : (it.v ? 70 : 34)));
  const down = Math.max(...items.map(depth));
  const y = 30 + up, x0 = 70;
  const out = { p: [], t: [], c: [], dots: [], bulbs: [] };
  let x = x0 + 56; out.p.push(`M${x0} ${y} H${x}`);
  for (const it of items) { draw(it, x, y, out); x += width(it); out.p.push(`M${x} ${y} H${x + GAP}`); x += GAP; }
  const xr = x + 10, yb = y + down + 50, W = xr + 40, H = yb + (spec.note ? 40 : 26);
  out.p.push(`M${x} ${y} H${xr} V${yb} H${x0} V${(y + yb) / 2 + 12}`, `M${x0} ${y} V${(y + yb) / 2 - 8}`);
  const by = (y + yb) / 2;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Hind Siliguri, sans-serif">\n<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="#fffefb" stroke="#e3ddd0"/>\n`;
  s += `<g fill="none" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">${out.p.map(d => `<path d="${d}"/>`).join('')}`;
  s += `<line x1="${x0 - 18}" y1="${by - 8}" x2="${x0 + 18}" y2="${by - 8}" stroke-width="3"/><line x1="${x0 - 9}" y1="${by + 4}" x2="${x0 + 9}" y2="${by + 4}" stroke-width="6"/><path d="M${x0} ${by + 4} V${by + 12}"/>`;
  for (const [cx, cy] of out.bulbs) s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#fffefb"/><path d="M${cx - 10} ${cy - 10} L${cx + 10} ${cy + 10} M${cx + 10} ${cy - 10} L${cx - 10} ${cy + 10}"/>`;
  for (const [cx, cy] of out.c) s += `<circle cx="${cx}" cy="${cy}" r="15" fill="#fffefb"/>`;
  s += `</g>\n`;
  for (const [cx, cy, l] of out.c) s += `<text x="${cx}" y="${cy + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="${NAVY}">${l}</text>`;
  for (const [cx, cy] of out.dots) s += `<circle cx="${cx}" cy="${cy}" r="3.6" fill="${NAVY}"/>`;
  s += `<text x="${x0 + 24}" y="${by + 2}" font-size="14" font-weight="700" fill="${NAVY}">${spec.battery}</text><text x="${x0 - 30}" y="${by - 12}" font-size="12" fill="${MUTED}">+</text>`;
  if (spec.current) s += `<text x="${(x0 + xr) / 2}" y="${yb - 9}" text-anchor="middle" font-size="13" font-weight="700" fill="${GOLD}">${spec.current}</text>`;
  for (const [tx, ty, l, c, fs, fw] of out.t) s += `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="${fs}" font-weight="${fw || 500}" fill="${c}">${l}</text>`;
  if (spec.note) s += `<text x="${W / 2}" y="${H - 16}" text-anchor="middle" font-size="12.5" fill="${MUTED}">${spec.note}</text>`;
  s += `\n</svg>\n`;
  fs.writeFileSync(spec.file, s);
}
