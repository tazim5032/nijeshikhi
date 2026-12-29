// Geometry figure generator. Coordinates in math units (y up); auto-fit.
// spec: { file, pts:{A:[x,y]}, segs:['AB',...], dash:['..'], polys:[{p:'ABC', fill}], circles:[{c:'O', r}],
//   angles:[{v:'B', a:'A', b:'C', label, right, n}], ticks:[{s:'AB', n}], labels:{A:'dir'}, texts:[{p:[x,y], t, c}],
//   hide:['X'] (no label), caption, W, H }
import fs from 'fs';
const INK = '#1a1f2b', NAVY = '#16294a', GOLD = '#a8834a', MUTED = '#6a6f7a', RED = '#b4553a';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function geo(sp) {
  const P = sp.pts, names = Object.keys(P);
  let xs = names.map(n => P[n][0]), ys = names.map(n => P[n][1]);
  for (const e of sp.ells || []) { const [cx, cy] = P[e.c]; xs.push(cx - e.rx, cx + e.rx); ys.push(cy - e.ry, cy + e.ry); }
  for (const c of sp.circles || []) { const [cx, cy] = P[c.c]; xs.push(cx - c.r, cx + c.r); ys.push(cy - c.r, cy + c.r); }
  for (const t of sp.texts || []) { xs.push(t.p[0]); ys.push(t.p[1]); }
  const W = sp.W || 480, cap = sp.caption ? 26 : 0, pad = 38;
  const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
  const sc = Math.min((W - 2 * pad) / (xmax - xmin || 1), ((sp.H || 300) - 2 * pad) / (ymax - ymin || 1));
  const H = Math.round((ymax - ymin) * sc + 2 * pad + cap);
  const ox = (W - (xmax - xmin) * sc) / 2;
  const X = x => ox + (x - xmin) * sc, Y = y => pad + (ymax - y) * sc;
  const p = n => [X(P[n][0]), Y(P[n][1])];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Hind Siliguri, sans-serif">\n<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="#fffefb" stroke="#e3ddd0"/>\n`;
  for (const e of sp.ells || []) { const [ex,ey]=p(e.c), rx=e.rx*sc, ry=e.ry*sc; if (e.half) s += `<path d="M${ex-rx} ${ey} A${rx} ${ry} 0 0 0 ${ex+rx} ${ey}" fill="none" stroke="${NAVY}" stroke-width="2"/><path d="M${ex-rx} ${ey} A${rx} ${ry} 0 0 1 ${ex+rx} ${ey}" fill="none" stroke="${MUTED}" stroke-width="1.6" stroke-dasharray="5 4"/>`; else s += `<ellipse cx="${ex}" cy="${ey}" rx="${rx}" ry="${ry}" fill="#eef2f8" stroke="${NAVY}" stroke-width="2"/>`; }
  for (const q of sp.polys || []) s += `<polygon points="${[...q.p].map(n => p(n).join(',')).join(' ')}" fill="${q.fill || '#eef2f8'}" stroke="none"/>`;
  for (const c of sp.circles || []) s += `<circle cx="${p(c.c)[0]}" cy="${p(c.c)[1]}" r="${c.r * sc}" fill="none" stroke="${NAVY}" stroke-width="2"/>`;
  const line = (a, b, dash, col) => `<line x1="${p(a)[0]}" y1="${p(a)[1]}" x2="${p(b)[0]}" y2="${p(b)[1]}" stroke="${col || INK}" stroke-width="2.2" stroke-linecap="round" ${dash ? 'stroke-dasharray="6 5"' : ''}/>`;
  for (const g of sp.segs || []) s += Array.isArray(g) ? line(g[0], g[1], false) : line(g[0], g[1], false, g[2] === '!' ? RED : null);
  for (const g of sp.dash || []) s += Array.isArray(g) ? line(g[0], g[1], true, MUTED) : line(g[0], g[1], true, MUTED);
  for (const a of sp.angles || []) {
    const V = p(a.v), A = p(a.a), B = p(a.b), r = a.r || 22;
    const u1 = norm([A[0] - V[0], A[1] - V[1]]), u2 = norm([B[0] - V[0], B[1] - V[1]]);
    if (a.right) { const q1 = [V[0] + u1[0] * 13, V[1] + u1[1] * 13], q2 = [V[0] + u2[0] * 13, V[1] + u2[1] * 13], q3 = [q1[0] + u2[0] * 13, q1[1] + u2[1] * 13]; s += `<path d="M${q1} L${q3} L${q2}" fill="none" stroke="${GOLD}" stroke-width="1.8"/>`; }
    else for (let k = 0; k < (a.n || 1); k++) { const rr = r + k * 5; const s1 = [V[0] + u1[0] * rr, V[1] + u1[1] * rr], s2 = [V[0] + u2[0] * rr, V[1] + u2[1] * rr]; const cr = u1[0] * u2[1] - u1[1] * u2[0]; s += `<path d="M${s1} A${rr} ${rr} 0 0 ${cr > 0 ? 1 : 0} ${s2}" fill="none" stroke="${GOLD}" stroke-width="1.8"/>`; }
    if (a.label) { const m = norm([u1[0] + u2[0], u1[1] + u2[1]]), d = (a.right ? 26 : r + 16); s += `<text x="${V[0] + m[0] * d}" y="${V[1] + m[1] * d + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${GOLD}">${esc(a.label)}</text>`; }
  }
  for (const t of sp.ticks || []) { const A = p(t.s[0]), B = p(t.s[1]), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = norm([B[0] - A[0], B[1] - A[1]]), nn = [-u[1], u[0]];
    for (let k = 0; k < (t.n || 1); k++) { const o = (k - ((t.n || 1) - 1) / 2) * 5; const c = [M[0] + u[0] * o, M[1] + u[1] * o]; s += `<line x1="${c[0] - nn[0] * 6}" y1="${c[1] - nn[1] * 6}" x2="${c[0] + nn[0] * 6}" y2="${c[1] + nn[1] * 6}" stroke="${INK}" stroke-width="1.8"/>`; } }
  for (const g of sp.seglabels || []) { const nm = Array.isArray(g[0]) ? g[0] : [g[0][0], g[0][1]]; const A = p(nm[0]), B = p(nm[1]), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = norm([B[0] - A[0], B[1] - A[1]]); let nn = [-u[1], u[0]]; if (g[2]) nn = [-nn[0], -nn[1]]; const off = 11 + Math.abs(nn[0]) * String(g[1]).length * 4.2 + Math.abs(nn[1]) * 8; s += `<text x="${M[0] + nn[0] * off}" y="${M[1] + nn[1] * off + 5}" text-anchor="middle" font-size="13.5" font-weight="600" fill="${NAVY}">${esc(g[1])}</text>`; }
  // point labels: push away from centroid
  const cx = names.reduce((a, n) => a + p(n)[0], 0) / names.length, cy = names.reduce((a, n) => a + p(n)[1], 0) / names.length;
  for (const n of names) { const [x, y] = p(n); s += `<circle cx="${x}" cy="${y}" r="3" fill="${NAVY}"/>`; if ((sp.hide || []).includes(n)) continue;
    let d = (sp.labels || {})[n]; let v = d ? ({ n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [.7, -.7], nw: [-.7, -.7], se: [.7, .7], sw: [-.7, .7] })[d] : norm([x - cx, y - cy]);
    s += `<text x="${x + v[0] * 15}" y="${y + v[1] * 15 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${n.replace(/\d/, m => '₀₁₂₃₄₅₆₇₈₉'[m])}</text>`; }
  for (const t of sp.texts || []) s += `<text x="${X(t.p[0])}" y="${Y(t.p[1])}" text-anchor="middle" font-size="${t.fs || 13.5}" font-weight="600" fill="${t.c || MUTED}">${esc(t.t)}</text>`;
  if (sp.caption) s += `<text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-size="12.5" fill="${MUTED}">${esc(sp.caption)}</text>`;
  fs.writeFileSync(sp.file, s + '\n</svg>\n');
}
function norm(v) { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
