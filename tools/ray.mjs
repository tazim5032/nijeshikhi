// Ray diagram generator for mirrors and thin lenses (real-is-positive convention).
// spec: { file, kind:'concave-mirror'|'convex-mirror'|'convex-lens'|'concave-lens', f:cm(abs), u:cm, h?:cm, caption? }
import fs from 'fs';
const INK = '#1a1f2b', NAVY = '#16294a', GOLD = '#a8834a', RED = '#b4553a', MUTED = '#6a6f7a';
export function ray(spec) {
  const { kind } = spec, mirror = kind.includes('mirror');
  const conv = kind === 'concave-mirror' || kind === 'convex-lens';
  const f = conv ? spec.f : -spec.f, u = spec.u, h = spec.h || 2;
  const v = 1 / (1 / f - 1 / u);            // +: real
  const m = -v / u, hi = m * h;
  // world x: element at 0; object at -u. real side: lens -> +x, mirror -> -x
  const real = mirror ? -1 : 1;
  const xi = real * v;                        // image x
  const pts = [-u, xi, -2 * spec.f, 2 * spec.f, mirror ? 0 : 0];
  const xmin = Math.min(...pts, -u * 1.15) , xmax = Math.max(...pts, mirror ? spec.f * 0.6 : 0, 10);
  const W = 560, pad = 40, sc = (W - 2 * pad) / (xmax - xmin);
  const hmax = Math.max(h, Math.abs(hi), 2.5), H = 300, ay = H / 2 + 6, vs = (H / 2 - 46) / hmax;
  const X = x => pad + (x - xmin) * sc, Y = y => ay - y * vs;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H + (spec.caption ? 22 : 0)}" viewBox="0 0 ${W} ${H + (spec.caption ? 22 : 0)}" font-family="Hind Siliguri, sans-serif">\n<rect x=".5" y=".5" width="${W - 1}" height="${H - 1 + (spec.caption ? 22 : 0)}" rx="12" fill="#fffefb" stroke="#e3ddd0"/>\n`;
  s += `<line x1="16" y1="${ay}" x2="${W - 16}" y2="${ay}" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="6 4"/>`;
  const ex = X(0), top = Y(hmax * 1.25), bot = Y(-hmax * 1.25);
  if (mirror) {
    const bulge = kind === 'concave-mirror' ? 14 : -14; // concave faces left: edges bend left
    s += `<path d="M${ex - bulge} ${top} Q${ex + bulge} ${ay} ${ex - bulge} ${bot}" fill="none" stroke="${NAVY}" stroke-width="3"/>`;
    for (let yy = top + 6; yy < bot; yy += 12) { const t = (yy - top) / (bot - top); const xx = (1 - t) * (1 - t) * (ex - bulge) + 2 * (1 - t) * t * (ex + bulge) + t * t * (ex - bulge); s += `<line x1="${xx + 1}" y1="${yy}" x2="${xx + 8}" y2="${yy - 6}" stroke="${NAVY}" stroke-width="1"/>`; }
  } else if (conv) {
    s += `<path d="M${ex} ${top} Q${ex + 16} ${ay} ${ex} ${bot} Q${ex - 16} ${ay} ${ex} ${top}Z" fill="#e8eef7" stroke="${NAVY}" stroke-width="2"/>`;
  } else {
    s += `<path d="M${ex - 9} ${top} L${ex + 9} ${top} Q${ex + 1} ${ay} ${ex + 9} ${bot} L${ex - 9} ${bot} Q${ex - 1} ${ay} ${ex - 9} ${top}Z" fill="#e8eef7" stroke="${NAVY}" stroke-width="2"/>`;
  }
  // marks F, 2F / C
  const marks = mirror ? [[-real * 0 + (kind === 'concave-mirror' ? -spec.f : spec.f), 'F'], [kind === 'concave-mirror' ? -2 * spec.f : 2 * spec.f, 'C']]
    : [[-spec.f, 'F'], [spec.f, 'F'], [-2 * spec.f, '2F'], [2 * spec.f, '2F']];
  for (const [mx, l] of marks) if (X(mx) > 12 && X(mx) < W - 12) s += `<circle cx="${X(mx)}" cy="${ay}" r="3" fill="${INK}"/><text x="${X(mx)}" y="${ay + 18}" text-anchor="middle" font-size="13" font-weight="600" fill="${INK}">${l}</text>`;
  // arrows
  const arrow = (x, y, col, dash, lab) => { const tip = Y(y), dir = y >= 0 ? 1 : -1; return `<line x1="${X(x)}" y1="${ay}" x2="${X(x)}" y2="${tip}" stroke="${col}" stroke-width="3" ${dash ? 'stroke-dasharray="5 4"' : ''}/><path d="M${X(x) - 6} ${tip + 9 * dir} L${X(x)} ${tip} L${X(x) + 6} ${tip + 9 * dir}" fill="none" stroke="${col}" stroke-width="3"/><text x="${X(x)}" y="${tip - 8 * dir + (dir < 0 ? 12 : 0)}" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${lab}</text>`; };
  s += arrow(-u, h, NAVY, false, 'বস্তু');
  const virtual = v < 0;
  if (isFinite(v) && Math.abs(v) < 1e4) s += arrow(xi, hi, RED, virtual, 'বিম্ব');
  // rays: hit points
  const O = [-u, h], I = [xi, hi];
  const hits = [[0, h]];
  if (mirror) { const C = kind === 'concave-mirror' ? -2 * spec.f : 2 * spec.f; const t = (0 - O[0]) / (C - O[0]); hits.push([0, O[1] + t * (0 - O[1])]); }
  else hits.push([0, 0]);
  const seg = (a, b, dash) => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${GOLD}" stroke-width="2.2" ${dash ? 'stroke-dasharray="5 4"' : ''}/>`;
  const L = (xmax - xmin) * 0.9;
  for (const P of hits) {
    s += seg(O, P);
    if (!virtual) { const d = [I[0] - P[0], I[1] - P[1]], n = Math.hypot(...d); const k = Math.max(n * 1.25, n + (xmax - xmin) * 0.12) / n; const E = [P[0] + d[0] * k, P[1] + d[1] * k]; s += seg(P, clip(E)); }
    else { const d = [P[0] - I[0], P[1] - I[1]], n = Math.hypot(...d); const E = [P[0] + d[0] / n * L * 0.45, P[1] + d[1] / n * L * 0.45]; s += seg(P, clip(E)) + seg(P, I, true); }
  }
  function clip(E) { const lim = real > 0 ? xmax : xmin; if ((E[0] - lim) * real > 0) { const P = hits[0]; } return [Math.max(xmin, Math.min(xmax, E[0])), Math.max(-hmax * 1.12, Math.min(hmax * 1.12, E[1]))]; }
  if (spec.caption) s += `<text x="${W / 2}" y="${H + 12}" text-anchor="middle" font-size="12.5" fill="${MUTED}">${spec.caption.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`;
  s += '\n</svg>\n'; fs.writeFileSync(spec.file, s);
  return { v, m };
}
