// "নিজে করে দেখো" — small interactive labs, mounted into :::lab blocks.
import { bn } from './catalog.js';

const f = (x, d = 2) => bn((Math.round(x * 10 ** d) / 10 ** d).toString());
const C = { ink: '#16294a', gold: '#b8862b', red: '#b4553a', green: '#2f6b4a', blue: '#2f5d9b', soft: '#e9e2cf', paper: '#fffdf7' };

function slider(id, label, min, max, step, val, unit = '') {
  return `<label class="lab-sl"><span>${label}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}-o"></output><small>${unit}</small></label>`;
}

const LABS = {
  /* ---------- Ohm's law ---------- */
  ohm: {
    title: 'ভোল্টেজ আর রোধ বদলে কারেন্ট দেখো',
    html: () => `
      ${slider('v', 'ভোল্টেজ V', 0, 12, 0.5, 6, 'V')}
      ${slider('r', 'রোধ R', 1, 20, 1, 4, 'Ω')}
      <svg viewBox="0 0 360 200" class="lab-svg">
        <rect x="40" y="30" width="280" height="140" rx="6" fill="none" stroke="${C.ink}" stroke-width="3" id="wire"/>
        <g transform="translate(40,100)"><rect x="-12" y="-26" width="24" height="52" fill="${C.paper}"/><line x1="-12" y1="-10" x2="12" y2="-10" stroke="${C.ink}" stroke-width="4"/><line x1="-7" y1="4" x2="7" y2="4" stroke="${C.ink}" stroke-width="4"/><line x1="-12" y1="16" x2="12" y2="16" stroke="${C.ink}" stroke-width="4"/><text x="-34" y="6" font-size="14" fill="${C.ink}" id="vt"></text></g>
        <g transform="translate(180,30)"><rect x="-34" y="-11" width="68" height="22" fill="${C.paper}" stroke="${C.red}" stroke-width="3"/><text x="0" y="-18" text-anchor="middle" font-size="13" fill="${C.red}" id="rt"></text></g>
        <g transform="translate(320,100)"><circle r="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">A</text></g>
        <g transform="translate(180,170)"><circle r="16" id="bulb" fill="#fff6c8" stroke="${C.ink}" stroke-width="2.5"/><circle r="30" id="glow" fill="#ffd54a" opacity="0"/></g>
        <g id="dots"></g>
      </svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const v = el.querySelector('#v'), r = el.querySelector('#r'), dots = el.querySelector('#dots');
      const path = el.querySelector('#wire'), L = path.getTotalLength?.() || 840;
      dots.innerHTML = [...Array(14)].map(() => `<circle r="3.5" fill="${C.blue}"/>`).join('');
      let off = 0, I = 0;
      const upd = () => {
        const V = +v.value, R = +r.value; I = V / R;
        el.querySelector('#v-o').textContent = f(V, 1); el.querySelector('#r-o').textContent = f(R, 0);
        el.querySelector('#vt').textContent = f(V, 1) + 'V'; el.querySelector('#rt').textContent = f(R, 0) + ' Ω';
        el.querySelector('#glow').setAttribute('opacity', Math.min(0.85, I / 6));
        el.querySelector('#read').innerHTML = `I = V ÷ R = ${f(V, 1)} ÷ ${f(R, 0)} = <b>${f(I)} A</b>
          <small>${I === 0 ? 'ভোল্টেজ শূন্য, তাই কোনো কারেন্ট নেই।' : I > 3 ? 'কারেন্ট অনেক বেশি, বাল্ব খুব উজ্জ্বল।' : 'রোধ বাড়াও, দেখবে কারেন্ট কমছে।'}</small>`;
      };
      const tick = () => {
        if (!el.isConnected) return;
        off = (off + I * 1.6) % (L / 14);
        [...dots.children].forEach((d, k) => { const p = path.getPointAtLength((k * L / 14 + off) % L); d.setAttribute('cx', p.x); d.setAttribute('cy', p.y); });
        requestAnimationFrame(tick);
      };
      v.oninput = r.oninput = upd; upd(); tick();
    },
  },

  /* ---------- integers on the number line ---------- */
  numline: {
    title: 'সংখ্যারেখায় লাফ দিয়ে যোগ-বিয়োগ করো',
    html: () => `${slider('a', 'শুরু', -8, 8, 1, 3)}${slider('b', 'যোগ করো', -8, 8, 1, -5)}
      <svg viewBox="0 0 360 130" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const a = el.querySelector('#a'), b = el.querySelector('#b');
      const sg = n => (n < 0 ? '−' : '') + bn(Math.abs(n));
      const X = n => 180 + n * 10.5;
      const upd = () => {
        const A = +a.value, B = +b.value, S = A + B;
        el.querySelector('#a-o').textContent = sg(A); el.querySelector('#b-o').textContent = (B > 0 ? '+' : '') + sg(B);
        let g = `<line x1="8" y1="90" x2="352" y2="90" stroke="${C.ink}" stroke-width="2"/><path d="M352 90 l-8 -5 v10z M8 90 l8 -5 v10z" fill="${C.ink}"/>`;
        for (let n = -16; n <= 16; n++) {
          const big = n % 5 === 0;
          g += `<line x1="${X(n)}" y1="${big ? 82 : 86}" x2="${X(n)}" y2="${big ? 98 : 94}" stroke="${C.ink}" stroke-width="${n === 0 ? 2.5 : 1.2}"/>`;
          if (big || n === A || n === S) g += `<text x="${X(n)}" y="115" text-anchor="middle" font-size="11" fill="${n === S ? C.green : n === A ? C.blue : C.ink}" font-weight="${n === S || n === A ? 700 : 400}">${sg(n)}</text>`;
        }
        const h = Math.min(60, 14 + Math.abs(B) * 4);
        if (B) g += `<path d="M${X(A)} 86 Q${(X(A) + X(S)) / 2} ${86 - h} ${X(S)} 86" fill="none" stroke="${B > 0 ? C.green : C.red}" stroke-width="2.5"/>
          <path d="M${X(S)} 86 l${B > 0 ? -7 : 7} -6 l${B > 0 ? 2 : -2} 8z" fill="${B > 0 ? C.green : C.red}"/>
          <text x="${(X(A) + X(S)) / 2}" y="${82 - h}" text-anchor="middle" font-size="12" fill="${B > 0 ? C.green : C.red}">${B > 0 ? 'ডানে' : 'বামে'} ${bn(Math.abs(B))} ঘর</text>`;
        g += `<circle cx="${X(A)}" cy="90" r="5" fill="${C.blue}"/><circle cx="${X(S)}" cy="90" r="6" fill="${C.green}"/>`;
        el.querySelector('#g').innerHTML = g;
        el.querySelector('#read').innerHTML = `(${sg(A)}) + (${sg(B)}) = <b>${sg(S)}</b>
          <small>${B > 0 ? 'ধনাত্মক সংখ্যা যোগ করলে ডানে যাও।' : B < 0 ? 'ঋণাত্মক সংখ্যা যোগ করলে বামে যাও। বিয়োগও তাই: ৫ − ৩ মানে ৫ থেকে বামে ৩ ঘর।' : 'শূন্য যোগ করলে কোথাও যেতে হয় না।'}</small>`;
      };
      a.oninput = b.oninput = upd; upd();
    },
  },

  /* ---------- compare fractions ---------- */
  frac: {
    title: 'দুটো ভগ্নাংশ পাশাপাশি রেখে তুলনা করো',
    html: () => `${slider('n1', 'প্রথমটির লব', 1, 12, 1, 2)}${slider('d1', 'প্রথমটির হর', 1, 12, 1, 3)}
      ${slider('n2', 'দ্বিতীয়টির লব', 1, 12, 1, 3)}${slider('d2', 'দ্বিতীয়টির হর', 1, 12, 1, 4)}
      <svg viewBox="0 0 360 120" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const q = id => el.querySelector('#' + id);
      const gcd = (x, y) => y ? gcd(y, x % y) : x;
      const bar = (y, n, d, col) => {
        let s = '';
        for (let i = 0; i < d; i++) s += `<rect x="${20 + i * 320 / d}" y="${y}" width="${320 / d}" height="34" fill="${i < n ? col : C.paper}" stroke="${C.ink}" stroke-width="1.5"/>`;
        return s;
      };
      const upd = () => {
        let n1 = +q('n1').value, d1 = +q('d1').value, n2 = +q('n2').value, d2 = +q('d2').value;
        if (n1 > d1) { n1 = d1; q('n1').value = d1; } if (n2 > d2) { n2 = d2; q('n2').value = d2; }
        ['n1', 'd1', 'n2', 'd2'].forEach(k => q(k + '-o').textContent = bn(+q(k).value));
        q('g').innerHTML = bar(12, n1, d1, '#9fc0e8') + bar(68, n2, d2, '#e8c98f') +
          `<text x="345" y="35" font-size="13" text-anchor="end" fill="${C.ink}"></text>`;
        const l = d1 * d2 / gcd(d1, d2), a = n1 * l / d1, b = n2 * l / d2;
        const sym = a > b ? '>' : a < b ? '<' : '=';
        q('read').innerHTML = `${bn(n1)}/${bn(d1)} ${sym} ${bn(n2)}/${bn(d2)} &nbsp; <b>কারণ ${bn(a)}/${bn(l)} ${sym} ${bn(b)}/${bn(l)}</b>
          <small>হর সমান করলে (ল.সা.গু. ${bn(l)}) শুধু লব দেখে তুলনা করা যায়। নীল আর হলুদ দাগ কতদূর গেছে, সেটাও মিলিয়ে দেখো।</small>`;
      };
      ['n1', 'd1', 'n2', 'd2'].forEach(k => q(k).oninput = upd); upd();
    },
  },

  /* ---------- percent on a 10x10 grid ---------- */
  pct: {
    title: '১০০ ঘরের গ্রিডে শতকরা দেখো',
    html: () => `${slider('p', 'শতকরা', 0, 100, 1, 35, '%')}${slider('t', 'মোট পরিমাণ', 20, 1000, 10, 200, 'টাকা')}
      <svg viewBox="0 0 360 170" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const p = el.querySelector('#p'), t = el.querySelector('#t');
      const upd = () => {
        const P = +p.value, T = +t.value;
        el.querySelector('#p-o').textContent = bn(P); el.querySelector('#t-o').textContent = bn(T);
        let g = '';
        for (let i = 0; i < 100; i++) g += `<rect x="${105 + (i % 10) * 15}" y="${8 + Math.floor(i / 10) * 15}" width="14" height="14" rx="2" fill="${i < P ? C.gold : C.soft}"/>`;
        el.querySelector('#g').innerHTML = g;
        el.querySelector('#read').innerHTML = `${bn(T)} টাকার ${bn(P)}% = ${bn(T)} × ${bn(P)}/১০০ = <b>${f(T * P / 100)} টাকা</b>
          <small>১০০টা ঘরের মধ্যে ${bn(P)}টা রঙিন। শতকরা মানে "প্রতি ১০০ তে কয়টা"।</small>`;
      };
      p.oninput = t.oninput = upd; upd();
    },
  },

  /* ---------- trig ratios ---------- */
  trig: {
    title: 'কোণ বদলাও, অনুপাতগুলো দেখো',
    html: () => `${slider('t', 'কোণ θ', 1, 89, 1, 30, '°')}
      <svg viewBox="0 0 360 230" class="lab-svg"><g id="tri"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const t = el.querySelector('#t');
      const upd = () => {
        const th = +t.value, a = th * Math.PI / 180, h = 10, o = h * Math.sin(a), d = h * Math.cos(a);
        const k = Math.min(300 / d, 180 / o, 28), x0 = 30, y0 = 205, X = x0 + d * k, Y = y0 - o * k;
        el.querySelector('#t-o').textContent = bn(th);
        el.querySelector('#tri').innerHTML = `
          <polygon points="${x0},${y0} ${X},${y0} ${X},${Y}" fill="#eef2fa" stroke="${C.ink}" stroke-width="2.5"/>
          <rect x="${X - 12}" y="${y0 - 12}" width="12" height="12" fill="none" stroke="${C.gold}" stroke-width="1.5"/>
          <path d="M ${x0 + 34} ${y0} A 34 34 0 0 0 ${x0 + 34 * Math.cos(a)} ${y0 - 34 * Math.sin(a)}" fill="none" stroke="${C.gold}" stroke-width="2"/>
          <text x="${x0 + 42}" y="${y0 - 8}" font-size="14" fill="${C.gold}">θ</text>
          <text x="${(x0 + X) / 2}" y="${y0 + 18}" text-anchor="middle" font-size="13" fill="${C.green}">সন্নিহিত = ${f(d)}</text>
          <text x="${X + 6}" y="${(y0 + Y) / 2}" font-size="13" fill="${C.red}">বিপরীত = ${f(o)}</text>
          <text x="${(x0 + X) / 2 - 14}" y="${(y0 + Y) / 2 - 8}" text-anchor="end" font-size="13" fill="${C.ink}">অতিভুজ = ১০</text>`;
        const sp = { 30: 'sin 30° = ½ — মুখস্থ রাখার মতো মান!', 45: 'θ = 45° হলে বিপরীত আর সন্নিহিত সমান, তাই tan 45° = 1', 60: 'cos 60° = ½ — sin 30° এর সমান, খেয়াল করো' }[th];
        el.querySelector('#read').innerHTML = `
          <span class="pill r">sin θ = ${f(o)}/১০ = <b>${f(o / h, 3)}</b></span>
          <span class="pill g">cos θ = ${f(d)}/১০ = <b>${f(d / h, 3)}</b></span>
          <span class="pill">tan θ = <b>${f(o / d, 3)}</b></span>
          <small>${sp || 'কোণ বাড়লে sin বাড়ে, cos কমে। ৩০°, ৪৫°, ৬০° এ থেমে দেখো।'}</small>`;
      };
      t.oninput = upd; upd();
    },
  },

  /* ---------- convex lens ---------- */
  lens: {
    title: 'বস্তু সরাও, প্রতিবিম্ব কোথায় হয় দেখো',
    html: () => `${slider('u', 'বস্তুর দূরত্ব u', 3, 40, 0.5, 25, 'cm')}
      <svg viewBox="0 0 420 220" class="lab-svg"><g id="sc"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const uS = el.querySelector('#u'), F = 10, s = 5, cx = 210, ay = 110, hO = 30;
      const X = d => cx + d * s;
      const upd = () => {
        const u = +uS.value; el.querySelector('#u-o').textContent = f(u, 1);
        let svg = `<line x1="0" y1="${ay}" x2="420" y2="${ay}" stroke="#999" stroke-dasharray="4 4"/>
          <path d="M ${cx} 20 Q ${cx + 14} ${ay} ${cx} 200 Q ${cx - 14} ${ay} ${cx} 20" fill="#dbe8f5" stroke="${C.blue}" stroke-width="2"/>
          ${[-2 * F, -F, F, 2 * F].map(d => `<circle cx="${X(d)}" cy="${ay}" r="3" fill="${C.ink}"/><text x="${X(d)}" y="${ay + 16}" text-anchor="middle" font-size="11" fill="${C.ink}">${Math.abs(d) === F ? 'F' : '2F'}</text>`).join('')}
          <line x1="${X(-u)}" y1="${ay}" x2="${X(-u)}" y2="${ay - hO}" stroke="${C.green}" stroke-width="3" marker-end="url(#ah)"/>`;
        let msg;
        if (Math.abs(u - F) < 0.01) {
          svg += `<line x1="${X(-u)}" y1="${ay - hO}" x2="${cx}" y2="${ay - hO}" stroke="${C.red}" stroke-width="1.6"/><line x1="${cx}" y1="${ay - hO}" x2="420" y2="${ay - hO + (420 - cx) * hO / (F * s)}" stroke="${C.red}" stroke-width="1.6"/>
            <line x1="${X(-u)}" y1="${ay - hO}" x2="420" y2="${ay - hO + (420 - X(-u)) * hO / (u * s)}" stroke="${C.gold}" stroke-width="1.6"/>`;
          msg = 'বস্তু ফোকাসে: রশ্মিগুলো সমান্তরাল হয়ে যায়, প্রতিবিম্ব অসীমে।';
        } else {
          const v = u * F / (u - F), m = v / u, hI = -hO * m; // real-is-positive; hI<0 → inverted
          const ix = u > F ? X(v) : X(-Math.abs(v)), iy = ay - hI;
          const clamp = (y) => Math.max(-400, Math.min(620, y));
          svg += `<line x1="${X(-u)}" y1="${ay - hO}" x2="${cx}" y2="${ay - hO}" stroke="${C.red}" stroke-width="1.6"/>`;
          if (u > F) {
            svg += `<line x1="${cx}" y1="${ay - hO}" x2="${ix}" y2="${clamp(iy)}" stroke="${C.red}" stroke-width="1.6"/>
              <line x1="${X(-u)}" y1="${ay - hO}" x2="${ix}" y2="${clamp(iy)}" stroke="${C.gold}" stroke-width="1.6"/>`;
          } else {
            const ex = 420;
            svg += `<line x1="${cx}" y1="${ay - hO}" x2="${ex}" y2="${ay - hO + (ex - cx) * hO / (F * s)}" stroke="${C.red}" stroke-width="1.6"/>
              <line x1="${X(-u)}" y1="${ay - hO}" x2="${ex}" y2="${ay - hO + (ex - X(-u)) * hO / (u * s)}" stroke="${C.gold}" stroke-width="1.6"/>
              <line x1="${cx}" y1="${ay - hO}" x2="${ix}" y2="${iy}" stroke="${C.red}" stroke-width="1.2" stroke-dasharray="4 3"/>
              <line x1="${X(-u)}" y1="${ay - hO}" x2="${ix}" y2="${iy}" stroke="${C.gold}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
          }
          if (ix > -60 && ix < 480) svg += `<line x1="${ix}" y1="${ay}" x2="${ix}" y2="${clamp(iy)}" stroke="#7a3fa0" stroke-width="3" ${u < F ? 'stroke-dasharray="5 3"' : ''} marker-end="url(#ah2)"/>`;
          const kind = u > F ? 'বাস্তব ও উল্টো' : 'অবাস্তব ও সোজা', size = Math.abs(m) > 1.02 ? 'বড়' : Math.abs(m) < 0.98 ? 'ছোট' : 'সমান';
          msg = `v = uf ÷ (u − f) = ${f(u, 1)}×১০ ÷ (${f(u, 1)} − ১০) = <b>${f(u > F ? v : -Math.abs(v), 1)} cm</b> · বিবর্ধন ${f(Math.abs(m))} · প্রতিবিম্ব <b>${kind}, ${size}</b>
            <small>${u > 2 * F ? 'বস্তু 2F এর বাইরে: প্রতিবিম্ব F ও 2F এর মাঝে, ছোট — ক্যামেরা এভাবে কাজ করে।' : Math.abs(u - 2 * F) < 0.01 ? 'বস্তু 2F এ: প্রতিবিম্বও 2F এ, সমান আকারের।' : u > F ? 'বস্তু F ও 2F এর মাঝে: প্রতিবিম্ব 2F এর বাইরে, বড় — প্রজেক্টর।' : 'বস্তু F এর ভেতরে: লেন্সের একই পাশে সোজা বড় প্রতিবিম্ব — বিবর্ধক কাচ।'}</small>`;
        }
        el.querySelector('#sc').innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="${C.green}"/></marker><marker id="ah2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#7a3fa0"/></marker></defs>${svg}`;
        el.querySelector('#read').innerHTML = msg + `<small>f = ১০ cm (ধরে নিয়েছি)। সবুজ = বস্তু, বেগুনি = প্রতিবিম্ব।</small>`;
      };
      uS.oninput = upd; upd();
    },
  },

  /* ---------- velocity-time graph ---------- */
  vt: {
    title: 'আদিবেগ আর ত্বরণ বদলে লেখচিত্র দেখো',
    html: () => `${slider('u', 'আদিবেগ u', 0, 20, 1, 5, 'm/s')}${slider('a', 'ত্বরণ a', -2, 3, 0.5, 1.5, 'm/s²')}
      <svg viewBox="0 0 380 230" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const uS = el.querySelector('#u'), aS = el.querySelector('#a'), T = 10, ox = 46, oy = 195, W = 310, H = 170;
      const upd = () => {
        const u = +uS.value, a = +aS.value; el.querySelector('#u-o').textContent = f(u, 0); el.querySelector('#a-o').textContent = f(a, 1);
        let tEnd = T; if (a < 0 && u + a * T < 0) tEnd = u / -a;
        const v = u + a * tEnd, s = u * tEnd + a * tEnd * tEnd / 2, VM = Math.max(10, Math.ceil(Math.max(u, v) / 10) * 10), gs = [0, .2, .4, .6, .8, 1].map(k => k * VM);
        const px = t => ox + t / T * W, py = vv => oy - vv / VM * H;
        el.querySelector('#g').innerHTML = `
          ${[0, 2, 4, 6, 8, 10].map(t => `<line x1="${px(t)}" y1="${oy}" x2="${px(t)}" y2="${oy - H}" stroke="#eee"/><text x="${px(t)}" y="${oy + 15}" text-anchor="middle" font-size="11">${bn(t)}</text>`).join('')}
          ${gs.map(vv => `<line x1="${ox}" y1="${py(vv)}" x2="${ox + W}" y2="${py(vv)}" stroke="#eee"/><text x="${ox - 6}" y="${py(vv) + 4}" text-anchor="end" font-size="11">${bn(vv)}</text>`).join('')}
          <polygon points="${px(0)},${oy} ${px(0)},${py(u)} ${px(tEnd)},${py(v)} ${px(tEnd)},${oy}" fill="${C.gold}" opacity=".25"/>
          <line x1="${px(0)}" y1="${py(u)}" x2="${px(tEnd)}" y2="${py(v)}" stroke="${C.red}" stroke-width="3"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + W}" y2="${oy}" stroke="${C.ink}" stroke-width="2"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - H}" stroke="${C.ink}" stroke-width="2"/>
          <text x="${ox + W}" y="${oy + 30}" text-anchor="end" font-size="12">সময় t (s)</text><text x="8" y="${oy - H - 8}" font-size="12">বেগ v (m/s)</text>
          <text x="${px(tEnd / 2)}" y="${oy - 10}" text-anchor="middle" font-size="12" fill="${C.gold}">ক্ষেত্রফল = দূরত্ব</text>`;
        el.querySelector('#read').innerHTML = `${f(tEnd, 1)} s পরে: v = u + at = <b>${f(v, 1)} m/s</b> · s = ut + ½at² = <b>${f(s, 1)} m</b>
          <small>${a === 0 ? 'ত্বরণ শূন্য: রেখাটা অনুভূমিক, বেগ বদলায় না।' : a < 0 ? (tEnd < T ? `মন্দন: ${f(tEnd, 1)} সেকেন্ডে বস্তু থেমে গেছে।` : 'মন্দন: রেখা নিচের দিকে নামছে।') : 'রেখার ঢাল = ত্বরণ। ঢাল বেশি মানে বেগ তাড়াতাড়ি বাড়ে।'}</small>`;
      };
      uS.oninput = aS.oninput = upd; upd();
    },
  },

  /* ---------- pH scale ---------- */
  ph: {
    title: 'pH বদলে দেখো দ্রবণটা কেমন',
    html: () => `${slider('p', 'pH', 0, 14, 0.5, 7)}
      <svg viewBox="0 0 380 120" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const pS = el.querySelector('#p');
      const col = ['#d7263d', '#e8432e', '#f26b2a', '#f7952a', '#f9c22e', '#e2d936', '#b6d63a', '#5fbf4a', '#2fa86a', '#1f9c8f', '#2384b8', '#2f63b0', '#3b46a0', '#4a3591', '#55287f'];
      const ex = [[1, 'পাকস্থলীর রস'], [2, 'লেবুর রস'], [3, 'ভিনেগার'], [4.5, 'টমেটো'], [6.5, 'দুধ'], [7, 'বিশুদ্ধ পানি'], [7.4, 'রক্ত'], [8.5, 'খাবার সোডা দ্রবণ'], [10, 'সাবান পানি'], [12.5, 'চুনের পানি'], [13.5, 'কস্টিক সোডা দ্রবণ']];
      const upd = () => {
        const p = +pS.value; el.querySelector('#p-o').textContent = f(p, 1);
        const x = 20 + p / 14 * 340;
        el.querySelector('#g').innerHTML = col.map((c, i) => `<rect x="${20 + i * 340 / 15}" y="40" width="${340 / 15 + 0.5}" height="34" fill="${c}"/><text x="${20 + (i + 0.5) * 340 / 15}" y="90" text-anchor="middle" font-size="10">${bn(i)}</text>`).join('')
          + `<polygon points="${x - 8},22 ${x + 8},22 ${x},38" fill="${C.ink}"/><text x="20" y="110" font-size="12" fill="${C.red}">← বেশি অম্লীয়</text><text x="360" y="110" text-anchor="end" font-size="12" fill="${C.blue}">বেশি ক্ষারীয় →</text>`;
        const near = ex.reduce((b, e) => Math.abs(e[0] - p) < Math.abs(b[0] - p) ? e : b);
        const kind = p < 7 ? 'অম্লীয় (এসিডিক)' : p > 7 ? 'ক্ষারীয় (বেসিক)' : 'নিরপেক্ষ';
        el.querySelector('#read').innerHTML = `pH ${f(p, 1)}: দ্রবণটি <b>${kind}</b> · কাছাকাছি উদাহরণ: <b>${near[1]}</b> (pH ≈ ${f(near[0], 1)})
          <small>${p < 7 ? `নীল লিটমাস লাল হবে। pH ১ কমলে H⁺ আয়নের ঘনমাত্রা ১০ গুণ বাড়ে।` : p > 7 ? 'লাল লিটমাস নীল হবে। ফেনলফথালিন গোলাপি হবে।' : 'লিটমাসের রং বদলাবে না।'}</small>`;
      };
      pS.oninput = upd; upd();
    },
  },

  /* ---------- triangle angle sum ---------- */
  tri: {
    title: 'দুটি কোণ বদলাও, তৃতীয়টা কত হয় দেখো',
    html: () => `${slider('b', '∠B', 10, 150, 1, 60, '°')}${slider('c', '∠C', 10, 150, 1, 50, '°')}
      <svg viewBox="0 0 360 220" class="lab-svg"><g id="g"></g></svg>
      <div class="lab-read" id="read"></div>`,
    run(el) {
      const bS = el.querySelector('#b'), cS = el.querySelector('#c');
      const upd = () => {
        let B = +bS.value, C2 = +cS.value;
        if (B + C2 > 170) { C2 = 170 - B; cS.value = C2; }
        const A = 180 - B - C2; el.querySelector('#b-o').textContent = bn(B); el.querySelector('#c-o').textContent = bn(C2);
        const rb = B * Math.PI / 180, rc = C2 * Math.PI / 180, ra = A * Math.PI / 180;
        const ab = Math.sin(rc) / Math.sin(ra), Q = { B: [0, 0], C: [1, 0], A: [ab * Math.cos(rb), ab * Math.sin(rb)] };
        const xs = [0, 1, Q.A[0]], mnx = Math.min(...xs), wx = Math.max(...xs) - mnx, k = Math.min(290 / wx, 165 / Q.A[1]);
        const ox = 35 + (290 - wx * k) / 2 - mnx * k, oy = 195, P = {};
        for (const n in Q) P[n] = [ox + Q[n][0] * k, oy - Q[n][1] * k];
        const ang = (v, p) => Math.atan2(-(P[p][1] - P[v][1]), P[p][0] - P[v][0]);
        const arc = (v, p1, p2, col, lab) => { let a1 = ang(v, p1), a2 = ang(v, p2); if (a2 < a1) a2 += 2 * Math.PI; if (a2 - a1 > Math.PI) { const t = a1; a1 = a2 - 2 * Math.PI; a2 = t; } const r = 24, [x, y] = P[v], m = (a1 + a2) / 2; return `<path d="M ${x + r * Math.cos(a1)} ${y - r * Math.sin(a1)} A ${r} ${r} 0 0 0 ${x + r * Math.cos(a2)} ${y - r * Math.sin(a2)}" fill="none" stroke="${col}" stroke-width="2.5"/><text x="${x + 42 * Math.cos(m)}" y="${y - 42 * Math.sin(m) + 4}" text-anchor="middle" font-size="13" fill="${col}">${lab}</text>`; };
        el.querySelector('#g').innerHTML = `<polygon points="${P.A} ${P.B} ${P.C}" fill="#eef2fa" stroke="${C.ink}" stroke-width="2.5"/>
          ${arc('B', 'C', 'A', C.green, bn(B) + '°')}${arc('C', 'A', 'B', C.blue, bn(C2) + '°')}${arc('A', 'B', 'C', C.red, bn(A) + '°')}
          <text x="${P.A[0]}" y="${P.A[1] - 8}" text-anchor="middle" font-weight="700">A</text><text x="${P.B[0] - 12}" y="${P.B[1] + 5}" font-weight="700">B</text><text x="${P.C[0] + 6}" y="${P.C[1] + 5}" font-weight="700">C</text>`;
        el.querySelector('#read').innerHTML = `∠A = ১৮০° − ${bn(B)}° − ${bn(C2)}° = <b>${bn(A)}°</b>
          <small>${A === 90 || B === 90 || C2 === 90 ? 'একটি কোণ ৯০°: এটা সমকোণী ত্রিভুজ।' : A > 90 || B > 90 || C2 > 90 ? 'একটি কোণ ৯০° এর বেশি: স্থূলকোণী ত্রিভুজ।' : 'তিনটি কোণই ৯০° এর কম: সূক্ষ্মকোণী ত্রিভুজ।'} যাই করো, তিন কোণের যোগফল সবসময় ১৮০°।</small>`;
      };
      bS.oninput = cS.oninput = upd; upd();
    },
  },
};

export function labHtml(name, title) {
  const L = LABS[name];
  if (!L) return `<div class="box box-warn">lab "${name}" নেই</div>`;
  return `<div class="lab" data-lab="${name}"><div class="lab-h"><span>নিজে করে দেখো</span>${title || L.title}</div><div class="lab-b">${L.html()}</div></div>`;
}

export function mountLabs(root) {
  root.querySelectorAll('.lab[data-lab]').forEach(el => LABS[el.dataset.lab]?.run(el));
}
