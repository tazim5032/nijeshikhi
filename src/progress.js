// Student progress lives in this browser only (localStorage). No login needed.
const KEY = 'nijeshikhi-progress-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
let P = Object.assign({ done: {}, quiz: {}, miss: {}, last: null, group: 'all', name: '' }, load());
const save = () => localStorage.setItem(KEY, JSON.stringify(P));

export const progress = {
  isDone: id => !!P.done[id],
  toggleDone(id) { if (P.done[id]) delete P.done[id]; else P.done[id] = Date.now(); save(); return !!P.done[id]; },
  doneCount: ids => ids.filter(id => P.done[id]).length,
  setLast(id) { P.last = id; save(); },
  get last() { return P.last; },
  quiz: id => P.quiz[id] || { right: 0, total: 0, answered: {} },
  answer(id, q, ok) {
    const s = P.quiz[id] || (P.quiz[id] = { right: 0, total: 0, answered: {} });
    if (s.answered[q] !== undefined) return;
    s.answered[q] = ok ? 1 : 0; s.total++; if (ok) s.right++; save();
  },
  // ভুলের খাতা: questions answered wrong, until answered right later
  addMiss(id, q) { (P.miss[id] || (P.miss[id] = {}))[q] = Date.now(); save(); },
  clearMiss(id, q) { if (P.miss[id]) { delete P.miss[id][q]; if (!Object.keys(P.miss[id]).length) delete P.miss[id]; save(); } },
  misses: () => Object.entries(P.miss).map(([id, qs]) => [id, Object.keys(qs)]),
  missCount: () => Object.values(P.miss).reduce((n, qs) => n + Object.keys(qs).length, 0),
  resetQuiz(id) { delete P.quiz[id]; save(); },
  get group() { return P.group; },
  set group(g) { P.group = g; save(); },
  get name() { return P.name; },
  set name(n) { P.name = n; save(); },
  streakDays() { // distinct days with a finished topic, counting back from today
    const days = new Set(Object.values(P.done).map(t => new Date(t).toDateString()));
    let n = 0; const d = new Date();
    while (days.has(d.toDateString())) { n++; d.setDate(d.getDate() - 1); }
    return n;
  },
};
