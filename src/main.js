import 'katex/dist/katex.min.css';
import './style.css';
import { CLASSES, SUBJECTS, GROUPS, bn } from './catalog.js';
import { TOPICS, UNIQUE_TOPICS, topicsOf, renderTopic } from './content.js';
import { progress } from './progress.js';
import { owl, greeting, confetti, toast, cheers, consoles, pick } from './fun.js';
import { campusFor } from './campus.js';
import { mountLabs } from './labs.js';

const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const ring = (p, size = 44) => `<span class="ring" style="--p:${p};--s:${size}px"><i>${bn(p)}%</i></span>`;

const classOf = id => CLASSES.find(c => c.id === id);
const subjectOf = (cls, id) => (SUBJECTS[cls] || []).find(s => s.id === id);
const href = (...parts) => '#/' + parts.join('/');
const topicHref = t => href(t.cls, t.subject, t.chapter, t.slug);
const inGroup = (s, g) => g === 'all' || s.group === 'all' || s.group === g || (s.also || []).includes(g);

/* ---------------- layout ---------------- */
function shell(inner, crumbs = []) {
  const campus = campusFor(location.hash.split('/').slice(0, 3).join('/') || 'home');
  app.innerHTML = `
  <div class="campus" aria-hidden="true"><img src="${campus.img}" alt="" loading="lazy" referrerpolicy="no-referrer"><span>${campus.name}<small>${campus.place}</small></span></div>
  <header class="top">
    <a class="logo" href="#/"><span class="logo-mark">নি</span><span class="logo-t">নিজে শিখি</span></a>
    <div class="search">
      <input id="q" type="search" placeholder="টপিক খুঁজো… যেমন: মূলদ সংখ্যা" autocomplete="off" aria-label="টপিক খুঁজো">
      <div id="qres" class="qres" hidden></div>
    </div>
    <a class="top-miss" href="#/mistakes" title="যে প্রশ্নগুলো ভুল হয়েছিল">ভুলের খাতা${progress.missCount() ? `<i>${bn(progress.missCount())}</i>` : ''}</a>
  </header>
  ${crumbs.length ? `<nav class="crumbs">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a><span>›</span>` : `<b>${esc(c[0])}</b>`).join('')}</nav>` : ''}
  <main>${inner}</main>
  <footer class="foot"><p>পেছনের ছবিগুলো দেশের নানা বিশ্ববিদ্যালয়ের। আজ যেটা পড়ছো, সেটাই একদিন তোমাকে ওখানে নিয়ে যাবে।</p><small>পেছনের ছবি: ${campus.place}, ${campus.name} · ছবি <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(campus.file)}" target="_blank" rel="noopener">${campus.author}</a>, ${campus.license}, উইকিমিডিয়া কমন্স</small><small>নিজে শিখি · তোমার অগ্রগতি এই ব্রাউজারেই জমা থাকে</small></footer>`;
  wireSearch();
  window.scrollTo(0, 0);
}

function wireSearch() {
  const q = $('#q'), box = $('#qres');
  q.addEventListener('input', () => {
    const s = q.value.trim();
    if (!s) { box.hidden = true; return; }
    const hits = UNIQUE_TOPICS.filter(t => (t.title + ' ' + t.body).toLowerCase().includes(s.toLowerCase())).slice(0, 8);
    box.hidden = false;
    box.innerHTML = hits.length ? hits.map(t => {
      const sub = subjectOf(t.cls, t.subject);
      return `<a href="${topicHref(t)}"><b>${esc(t.title)}</b><small>${esc(classOf(t.cls).name)} · ${esc(sub?.name || t.subject)} · অধ্যায় ${bn(t.chapter)}</small></a>`;
    }).join('') : `<div class="qnone">"${esc(s)}" নিয়ে এখনো কোনো টপিক নেই</div>`;
  });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = $('#qres a'); if (a) location.hash = a.getAttribute('href'); } });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) box.hidden = true; }, { once: true });
}

/* ---------------- pages ---------------- */
function home() {
  const last = TOPICS.find(t => t.id === progress.last);
  const doneAll = progress.doneCount(UNIQUE_TOPICS.map(t => t.id));
  const streak = progress.streakDays();
  shell(`
  <section class="hero">
    <div>
      <p class="hand-note">${greeting()}</p>
      <h1>বই খোলো, <span class="hl">নিজে বোঝো</span>,<br>তারপর নিজেকেই প্রশ্ন করো।</h1>
      <p class="lead">স্যারের কাছে না গিয়েও যেন পড়াটা বুঝে ফেলো, সেই ভেবে প্রতিটা টপিক লেখা। খাতায় যেভাবে নোট করো, ঠিক সেভাবে ছোট ছোট করে বোঝানো। শেষে কয়েকটা প্রশ্ন, উত্তর দিলেই দেখবে কোথায় ভুল হলো আর কেন।</p>
      <div class="hero-btns"><a class="btn big" href="${last ? topicHref(last) : href('class-9')}">${last ? 'যেখানে ছিলে, সেখান থেকে →' : 'চলো শুরু করি →'}</a></div>
      <ul class="ticks"><li>ষষ্ঠ থেকে দশম শ্রেণি</li><li>সহজ বাংলায়</li><li>প্রতিটা প্রশ্নের ব্যাখ্যা</li></ul>
    </div>
    <div class="hero-card">
      <span class="tape"></span>
      ${last ? `<p class="mini">যেখানে থেমেছিলে</p><a class="cont" href="${topicHref(last)}"><b>${esc(last.title)}</b><small>${esc(subjectOf(last.cls, last.subject)?.name || '')} · অধ্যায় ${bn(last.chapter)}</small><span>আবার শুরু করো →</span></a>`
              : `<p class="mini">শুরু করো</p><a class="cont" href="${href('class-9')}"><b>নবম শ্রেণি</b><small>বিষয় বেছে নাও, প্রথম টপিক থেকে শুরু করো</small><span>চলো শুরু করি →</span></a>`}
      <div class="stats"><div><b>${bn(doneAll)}</b><small>টপিক শেষ</small></div><div><b>${bn(streak)}</b><small>দিন টানা পড়া</small></div><div><b>${bn(UNIQUE_TOPICS.length)}</b><small>মোট টপিক</small></div></div>
    </div>
  </section>
  <h2 class="sec">তোমার শ্রেণি বেছে নাও</h2>
  <div class="classes">
    ${CLASSES.map(c => c.active
      ? `<a class="cls on" href="${href(c.id)}"><span class="cls-n">${c.short}</span><b>${c.name}</b><small>${bn((SUBJECTS[c.id] || []).length)}টি বিষয়</small></a>`
      : `<div class="cls off"><span class="cls-n">${c.short}</span><b>${c.name}</b><small>শীঘ্রই আসছে</small></div>`).join('')}
  </div>
  <section class="how">
    <h2 class="sec">কীভাবে পড়বে</h2>
    <ol>
      <li><b>আগে পুরোটা একবার পড়ো।</b> না বুঝলে থেমো না, শেষ পর্যন্ত যাও।</li>
      <li><b>খাতায় নিজের ভাষায় লেখো।</b> হলুদ দাগ দেওয়া কথাগুলোই আসল।</li>
      <li><b>প্রশ্নগুলোর উত্তর দাও।</b> ভুল হলে ব্যাখ্যা পড়ো, তারপর আবার চেষ্টা করো।</li>
    </ol>
  </section>`);
}

function classPage(cls) {
  const c = classOf(cls);
  if (!c || !c.active) return notFound();
  const g = progress.group;
  const subs = (SUBJECTS[cls] || []).filter(s => inGroup(s, g));
  shell(`
  <div class="page-h"><h1>${c.name}</h1><p>${c.same ? `নবম ও দশম শ্রেণির বই একই, তাই এখানে একই পাঠ। কোন বিষয় পড়বে আজ?` : `কোন বিষয় পড়বে আজ?`}</p></div>
  ${(SUBJECTS[cls] || []).some(s => s.group !== 'all') ? `<div class="chips">${Object.entries(GROUPS).map(([k, v]) => `<button class="chip ${k === g ? 'on' : ''}" data-g="${k}">${k === 'all' ? 'সব বিষয়' : v}</button>`).join('')}</div>` : ''}
  <div class="subjects">
    ${subs.map(s => {
      const ts = topicsOf(cls, s.id); const p = pct(progress.doneCount(ts.map(t => t.id)), ts.length);
      return `<a class="sub" href="${href(cls, s.id)}" style="--c:${s.color}">
        <span class="sub-g">${esc(s.glyph)}</span>
        <span class="sub-t"><b>${esc(s.name)}</b><small>${s.chapters.length ? bn(s.chapters.length) + 'টি অধ্যায়' : 'অধ্যায় যোগ হচ্ছে'} · ${bn(ts.length)}টি টপিক</small></span>
        ${ts.length ? ring(p) : '<span class="soon">শীঘ্রই</span>'}
      </a>`;
    }).join('')}
  </div>`, [['হোম', '#/'], [c.name]]);
  app.querySelectorAll('.chip').forEach(b => b.onclick = () => { progress.group = b.dataset.g; classPage(cls); });
}

function subjectPage(cls, sid) {
  const c = classOf(cls), s = subjectOf(cls, sid);
  if (!c || !s) return notFound();
  const all = topicsOf(cls, sid);
  const first = all.find(t => !progress.isDone(t.id)) || all[0];
  shell(`
  <div class="page-h sub-h" style="--c:${s.color}">
    <span class="sub-g big">${esc(s.glyph)}</span>
    <div><h1>${esc(s.name)}</h1><p>${c.name} · ${bn(s.chapters.length)}টি অধ্যায় · ${bn(all.length)}টি টপিক</p></div>
    ${first ? `<a class="btn" href="${topicHref(first)}">${progress.doneCount(all.map(t => t.id)) ? 'যেখানে ছিলে সেখান থেকে' : 'প্রথম টপিক থেকে শুরু'} →</a>` : ''}
  </div>
  ${s.chapters.length ? `<ol class="chapters">
    ${s.chapters.map(chp => {
      const ts = topicsOf(cls, sid, chp.no), d = progress.doneCount(ts.map(t => t.id));
      return `<li class="chap ${ts.length ? '' : 'empty'}">
        <details ${ts.length && d < ts.length && ts === topicsOf(cls, sid, first?.chapter) ? 'open' : ''}>
          <summary><span class="chap-no">${bn(chp.no)}</span><span class="chap-t"><b>${esc(chp.title)}</b><small>${ts.length ? `${bn(d)}/${bn(ts.length)} টপিক শেষ` : 'টপিক শীঘ্রই যোগ হবে'}</small></span>${ts.length ? `<span class="bar"><i style="width:${pct(d, ts.length)}%"></i></span>` : ''}</summary>
          ${ts.length ? `<ul class="tlist">${ts.map(t => `<li><a href="${topicHref(t)}" class="${progress.isDone(t.id) ? 'done' : ''}"><span class="tick"></span>${esc(t.title)}${t.minutes ? `<small>${bn(t.minutes)} মিনিট</small>` : ''}</a></li>`).join('')}</ul>` : ''}
          ${mcqTotal(ts) >= 3 ? `<a class="chap-test" href="${href(cls, sid, chp.no, 'test')}">অধ্যায় যাচাই করো · ${bn(Math.min(15, mcqTotal(ts)))}টা প্রশ্ন →</a>` : ''}
        </details>
      </li>`;
    }).join('')}
  </ol>` : `<div class="empty-box">এই বিষয়ের অধ্যায়গুলো শীঘ্রই যোগ করা হবে।</div>`}`,
  [['হোম', '#/'], [c.name, href(cls)], [s.name]]);
}

function topicPage(cls, sid, chapNo, slug) {
  const c = classOf(cls), s = subjectOf(cls, sid);
  const t = TOPICS.find(x => x.cls === cls && x.subject === sid && x.chapter === +chapNo && x.slug === slug);
  if (!c || !s || !t) return notFound();
  progress.setLast(t.id);
  const siblings = topicsOf(cls, sid, t.chapter), all = topicsOf(cls, sid);
  const i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
  const chp = s.chapters.find(x => x.no === t.chapter);
  shell(`
  <div class="readbar"><i id="readbar"></i></div>
  <div class="reader">
    <aside class="side">
      <p class="side-h">অধ্যায় ${bn(t.chapter)}: ${esc(chp?.title || '')}</p>
      <ul>${siblings.map((x, k) => `<li><a href="${topicHref(x)}" class="${x === t ? 'cur' : ''} ${progress.isDone(x.id) ? 'done' : ''}"><span class="tick">${progress.isDone(x.id) ? '' : bn(k + 1)}</span>${esc(x.title)}</a></li>`).join('')}</ul>
      <a class="side-back" href="${href(cls, sid)}">← সব অধ্যায়</a>
    </aside>
    <article class="topic" style="--c:${s.color}">
      <header class="topic-h">
        <div class="topic-tags"><span class="tag" style="--c:${s.color}">${esc(s.glyph)} ${esc(s.name)}</span><span class="tag plain">অধ্যায় ${bn(t.chapter)} · টপিক ${bn(siblings.indexOf(t) + 1)}/${bn(siblings.length)}</span>${t.minutes ? `<span class="tag plain">${bn(t.minutes)} মিনিট</span>` : ''}</div>
        <h1>${esc(t.title)}</h1>
      </header>
      <div class="learn" id="learn"></div>
      <div class="prose">${renderTopic(t)}</div>
      <div class="finish-card">
        ${owl(progress.isDone(t.id) ? 'cheer' : 'happy', 92)}
        <div>
          <div class="score" id="score"></div>
          <button class="btn big ${progress.isDone(t.id) ? 'ok' : ''}" id="done">${progress.isDone(t.id) ? '✓ এই টপিক শেষ করেছো!' : 'টপিকটা বুঝেছি ✓'}</button>
          ${mcqTotal(siblings) >= 3 ? `<p class="fin-more"><a href="${href(cls, sid, t.chapter, 'test')}">পুরো অধ্যায় থেকে নিজেকে যাচাই করো →</a></p>` : ''}
        </div>
      </div>
      <nav class="pn">
        ${prev ? `<a href="${topicHref(prev)}"><small>← আগের টপিক</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="nx" href="${topicHref(next)}"><small>পরের টপিক →</small><b>${esc(next.title)}</b></a>` : `<a class="nx" href="${href(cls, sid)}"><small>এই বিষয়ের সব টপিক শেষ!</small><b>অধ্যায় তালিকায় ফিরে যাও</b></a>`}
      </nav>
    </article>
  </div>`, [['হোম', '#/'], [c.name, href(cls)], [s.name, href(cls, sid)], [t.title]]);

  // "what you'll learn" card from the section headings, numbered sections
  const hs = [...app.querySelectorAll('.prose > h2')];
  hs.forEach((h, k) => { h.id = 'sec-' + (k + 1); });
  if (hs.length > 1) {
    $('#learn').innerHTML = `<b>এই টপিকে যা শিখবে</b><ol>${hs.map(h => `<li><a href="javascript:void 0" data-to="${h.id}">${h.textContent.replace(/^[০-৯\d]+\.\s*/, '')}</a></li>`).join('')}</ol>`;
    $('#learn').querySelectorAll('a').forEach(a => a.onclick = () => document.getElementById(a.dataset.to).scrollIntoView({ behavior: 'smooth', block: 'start' }));
  } else $('#learn').remove();

  mountLabs(app);
  stepper(app);

  // reading progress bar
  const bar = $('#readbar'), art = $('.topic');
  const onScroll = () => {
    if (!document.body.contains(bar)) return window.removeEventListener('scroll', onScroll);
    const r = art.getBoundingClientRect(), total = r.height - innerHeight;
    bar.style.width = Math.max(0, Math.min(100, (-r.top / Math.max(total, 1)) * 100)) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // quiz: restore earlier answers, then handle clicks
  const qs = progress.quiz(t.id);
  const n = app.querySelectorAll('.mcq').length;
  app.querySelectorAll('.mcq').forEach(m => {
    const qid = m.dataset.q, opts = [...m.querySelectorAll('.mcq-opt')];
    const reveal = picked => {
      opts.forEach(o => { o.disabled = true; if (o.dataset.ok === '1') o.classList.add('right'); });
      if (picked && picked.dataset.ok !== '1') picked.classList.add('wrong');
      const ex = m.querySelector('.mcq-ex'); if (ex) ex.hidden = false;
      m.classList.add(picked ? (picked.dataset.ok === '1' ? 'got' : 'miss') : 'got');
    };
    if (qs.answered[qid] !== undefined) reveal(null);
    opts.forEach(o => o.onclick = () => {
      const ok = o.dataset.ok === '1';
      progress.answer(t.id, qid, ok); if (ok) progress.clearMiss(t.id, qid); else progress.addMiss(t.id, qid); missBadge(); reveal(o); showScore();
      const q = progress.quiz(t.id);
      if (q.total === n && q.right === n) { confetti(); toast(`সবগুলো ঠিক। এবার পরের টপিকে যাও।`); }
      else toast(pick(ok ? cheers : consoles), ok ? 'ok' : 'bad');
    });
  });
  const showScore = () => {
    if (!n) return;
    const q = progress.quiz(t.id);
    $('#score').innerHTML = q.total < n
      ? `<div class="dots">${[...Array(n)].map((_, k) => `<i class="${k < q.total ? 'on' : ''}"></i>`).join('')}</div><span>প্রশ্নের উত্তর দিয়েছো ${bn(q.total)}/${bn(n)}</span>`
      : `<span class="${q.right === n ? 'all' : ''}">${q.right === n ? 'সবগুলো ঠিক হয়েছে' : `${bn(q.right)}/${bn(n)} ঠিক হয়েছে। ভুলগুলোর ব্যাখ্যা আরেকবার পড়ে নাও`}</span><button class="link" id="retry">আবার চেষ্টা করো</button>`;
    const r = $('#retry'); if (r) r.onclick = () => { progress.resetQuiz(t.id); topicPage(cls, sid, chapNo, slug); };
  };
  showScore();
  $('#done').onclick = () => {
    const done = progress.toggleDone(t.id), b = $('#done');
    b.classList.toggle('ok', done);
    b.textContent = done ? '✓ এই টপিক শেষ করেছো!' : 'টপিকটা বুঝেছি ✓';
    $('.finish-card .owl').outerHTML = owl(done ? 'cheer' : 'happy', 92);
    const li = app.querySelector('.side a.cur'); li.classList.toggle('done', done);
    li.querySelector('.tick').textContent = done ? '' : bn(siblings.indexOf(t) + 1);
    if (done) { confetti(); toast(next ? 'একটা টপিক শেষ। পরেরটায় চলো।' : 'এই বিষয়ের সব টপিক শেষ!'); }
  };
}

// worked examples: think first, then open the solution one step at a time
function stepper(root) {
  root.querySelectorAll('.box-example').forEach(box => {
    const kids = [...box.children].filter(k => !k.classList.contains('box-h'));
    const isFig = k => k.tagName === 'P' && k.children.length === 1 && k.firstElementChild.tagName === 'IMG' && !k.textContent.trim();
    let start = 0;
    while (start < kids.length && isFig(kids[start])) start++;
    // generic title ("উদাহরণ", "ধাঁধা", "Passage"...): the first paragraph is the question, keep it visible
    const h = box.querySelector('.box-h');
    const kept = !h || (h.textContent.trim().length < 15 && !h.querySelector('.katex'));
    if (kept) {
      start++;
      while (start < kids.length && isFig(kids[start])) start++;
    }
    const steps = kids.slice(start);
    if (steps.length < (kept ? 1 : 2)) return;
    steps.forEach(k => { k.hidden = true; k.classList.add('step'); });
    const bar = document.createElement('div');
    bar.className = 'step-bar';
    bar.innerHTML = `<span>আগে নিজে খাতায় চেষ্টা করো, তারপর মিলিয়ে নাও।</span><button class="btn sm" data-a="one">প্রথম ধাপ দেখো</button><button class="link" data-a="all">পুরো সমাধান</button>`;
    box.appendChild(bar);
    let shown = 0;
    const show = n => {
      shown = n;
      steps.forEach((k, i) => { k.hidden = i >= n; });
      if (n >= steps.length) return bar.remove();
      bar.querySelector('span').textContent = `ধাপ ${bn(n)}/${bn(steps.length)} — পরের ধাপটা আন্দাজ করতে পারো?`;
      bar.querySelector('[data-a=one]').textContent = 'পরের ধাপ';
    };
    bar.onclick = e => { const a = e.target.dataset.a; if (a === 'one') show(shown + 1); if (a === 'all') show(steps.length); };
  });
}

/* ---------------- chapter test + ভুলের খাতা ---------------- */
// every MCQ of a topic as a DOM node, tagged with its topic id
function mcqsOf(t) {
  const tpl = document.createElement('template');
  tpl.innerHTML = renderTopic(t);
  return [...tpl.content.querySelectorAll('.mcq')].map(m => { m.dataset.t = t.id; return m; });
}
const missBadge = () => { const a = $('.top-miss'); if (a) a.innerHTML = 'ভুলের খাতা' + (progress.missCount() ? '<i>' + bn(progress.missCount()) + '</i>' : ''); };
const shuffled = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mcqTotal = ts => ts.reduce((n, t) => n + (t.body.match(/^:::mcq/gm) || []).length, 0);
function revealMcq(m, picked) {
  m.querySelectorAll('.mcq-opt').forEach(o => { o.disabled = true; o.classList.remove('picked'); if (o.dataset.ok === '1') o.classList.add('right'); });
  if (picked && picked.dataset.ok !== '1') picked.classList.add('wrong');
  const ex = m.querySelector('.mcq-ex'); if (ex) ex.hidden = false;
  m.classList.add(!picked ? 'skip' : picked.dataset.ok === '1' ? 'got' : 'miss');
}

function testPage(cls, sid, chapNo) {
  const c = classOf(cls), s = subjectOf(cls, sid), no = +chapNo;
  const chp = s?.chapters.find(x => x.no === no);
  if (!c || !s || !chp) return notFound();
  const ts = topicsOf(cls, sid, no);
  const pool = shuffled(ts.flatMap(mcqsOf)).slice(0, 15);
  if (pool.length < 3) return notFound();
  shell(`
  <div class="test" style="--c:${s.color}">
    <div class="page-h"><h1>অধ্যায় যাচাই: ${esc(chp.title)}</h1>
      <p>${bn(pool.length)}টা প্রশ্ন, পুরো অধ্যায় থেকে বাছাই করা। বই বন্ধ রাখো। সব উত্তর দিয়ে নিচে "ফল দেখো" চাপলে বুঝবে কোন টপিক আরেকবার পড়তে হবে।</p></div>
    <div class="test-bar"><span id="tcount">উত্তর দিয়েছো ০/${bn(pool.length)}</span><span id="ttime">০:০০</span></div>
    <div class="prose" id="tq"></div>
    <div class="test-end"><button class="btn big" id="tdone">ফল দেখো</button></div>
    <div id="tres"></div>
  </div>`, [['হোম', '#/'], [c.name, href(cls)], [s.name, href(cls, sid)], ['অধ্যায় যাচাই']]);
  const box = $('#tq');
  pool.forEach((m, k) => { m.querySelector('.mcq-tag').textContent = `প্রশ্ন ${bn(k + 1)}`; box.appendChild(m); });
  const t0 = Date.now();
  const tick = setInterval(() => {
    const el = $('#ttime'); if (!el) return clearInterval(tick);
    const sec = Math.floor((Date.now() - t0) / 1000);
    el.textContent = `${bn(Math.floor(sec / 60))}:${bn(String(sec % 60).padStart(2, '0'))}`;
  }, 1000);
  const picks = new Map();
  box.querySelectorAll('.mcq').forEach(m => m.querySelectorAll('.mcq-opt').forEach(o => o.onclick = () => {
    m.querySelectorAll('.mcq-opt').forEach(x => x.classList.toggle('picked', x === o));
    picks.set(m, o);
    $('#tcount').textContent = `উত্তর দিয়েছো ${bn(picks.size)}/${bn(pool.length)}`;
  }));
  $('#tdone').onclick = () => {
    const left = pool.length - picks.size;
    if (left && !$('#tdone').dataset.sure) {
      $('#tdone').dataset.sure = 1; $('#tdone').textContent = 'তবুও ফল দেখো';
      return toast(`এখনো ${bn(left)}টা প্রশ্ন বাকি। আন্দাজে হলেও একটা বেছে নাও।`, 'bad');
    }
    clearInterval(tick);
    let right = 0; const weak = new Map();
    pool.forEach(m => {
      const o = picks.get(m), ok = o && o.dataset.ok === '1';
      revealMcq(m, o || null);
      if (ok) right++;
      else { if (o) progress.addMiss(m.dataset.t, m.dataset.q); weak.set(m.dataset.t, (weak.get(m.dataset.t) || 0) + 1); }
    });
    $('.test-end').remove(); missBadge();
    const p = pct(right, pool.length);
    const msg = p >= 80 ? 'দারুণ! এই অধ্যায়টা তোমার আয়ত্তে।' : p >= 50 ? 'ভালো হয়েছে, তবে কয়েকটা জায়গা আরেকবার দেখে নাও।' : 'চিন্তা নেই। নিচের টপিকগুলো আরেকবার পড়ে আবার পরীক্ষা দাও।';
    $('#tres').innerHTML = `<div class="test-res">
      ${ring(p, 84)}
      <div><h2>${bn(right)}/${bn(pool.length)} ঠিক</h2><p>${msg}</p>
      ${weak.size ? `<p class="mini">যে টপিকগুলো আরেকবার পড়া দরকার:</p><ul>${[...weak].map(([id, n]) => { const t = ts.find(x => x.id === id); return `<li><a href="${topicHref(t)}">${esc(t.title)}</a> <small>(${bn(n)}টা ভুল)</small></li>`; }).join('')}</ul>` : ''}
      <p class="mini">প্রতিটা প্রশ্নের নিচে ব্যাখ্যা খুলে গেছে। ভুলগুলো <a href="#/mistakes">ভুলের খাতায়</a> জমা হলো।</p>
      <button class="btn" id="tagain">নতুন প্রশ্নে আবার দাও</button></div></div>`;
    $('#tagain').onclick = () => testPage(cls, sid, chapNo);
    if (p === 100) confetti();
    $('#tres').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}

function mistakesPage() {
  const list = progress.misses().map(([id, qs]) => {
    const t = UNIQUE_TOPICS.find(x => x.id === id);
    return t && { t, ms: mcqsOf(t).filter(m => qs.includes(m.dataset.q)) };
  }).filter(x => x && x.ms.length);
  shell(`
  <div class="page-h"><h1>ভুলের খাতা</h1>
    <p>যে প্রশ্নগুলো আগে ভুল হয়েছিল সেগুলো এখানে জমা থাকে। আবার উত্তর দাও। ঠিক হলে প্রশ্নটা খাতা থেকে মুছে যাবে।</p></div>
  ${list.length ? list.map(({ t, ms }) => `<section class="miss-sec" data-t="${t.id}"><h2 class="sec"><a href="${topicHref(t)}">${esc(t.title)}</a> <small>${esc(subjectOf(t.cls, t.subject)?.name || '')} · ${esc(classOf(t.cls).name)}</small></h2><div class="prose"></div></section>`).join('')
    : `<div class="empty-box"><h2>খাতা ফাঁকা</h2><p>এখনো কোনো ভুল জমা নেই। টপিকের প্রশ্ন বা অধ্যায় যাচাই দিলে ভুলগুলো এখানে আসবে।</p></div>`}`,
  [['হোম', '#/'], ['ভুলের খাতা']]);
  list.forEach(({ t, ms }) => {
    const box = app.querySelector(`.miss-sec[data-t="${t.id}"] .prose`);
    ms.forEach(m => {
      box.appendChild(m);
      m.querySelectorAll('.mcq-opt').forEach(o => o.onclick = () => {
        revealMcq(m, o);
        if (o.dataset.ok === '1') { progress.clearMiss(t.id, m.dataset.q); toast('ঠিক হয়েছে! এটা খাতা থেকে মুছে গেল।', 'ok'); missBadge(); }
        else toast('আবার ভুল। ব্যাখ্যাটা মন দিয়ে পড়ো, পরে আবার আসবে।', 'bad');
      });
    });
  });
}

function notFound() {
  shell(`<div class="empty-box"><h2>এই পাতাটা পাওয়া যায়নি</h2><p><a href="#/">হোমে ফিরে যাও</a></p></div>`);
}

/* ---------------- router ---------------- */
function route() {
  const parts = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean);
  if (parts.length === 0) return home();
  if (parts[0] === 'mistakes') return mistakesPage();
  if (parts.length === 1) return classPage(parts[0]);
  if (parts.length === 2) return subjectPage(parts[0], parts[1]);
  if (parts.length === 4 && parts[3] === 'test') return testPage(...parts.slice(0, 3));
  if (parts.length === 4) return topicPage(...parts);
  notFound();
}
window.addEventListener('hashchange', route);
route();
