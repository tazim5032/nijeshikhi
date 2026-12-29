import { ray } from './ray.mjs';
const D = 'E:/claude/nijeshikhi/public/images/phy/r/';
const L = [
 ['cm-1', { kind: 'concave-mirror', f: 10, u: 30, caption: '১) বস্তু C-এর বাইরে → বিম্ব C ও F-এর মাঝে, বাস্তব, উল্টো, ছোট' }],
 ['cm-2', { kind: 'concave-mirror', f: 10, u: 20, caption: '২) বস্তু C-তে → বিম্ব C-তে, বাস্তব, উল্টো, সমান' }],
 ['cm-3', { kind: 'concave-mirror', f: 10, u: 15, caption: '৩) বস্তু C ও F-এর মাঝে → বিম্ব C-এর বাইরে, বাস্তব, উল্টো, বড়' }],
 ['cm-4', { kind: 'concave-mirror', f: 10, u: 5, caption: '৪) বস্তু F ও দর্পণের মাঝে → বিম্ব পেছনে, অবাস্তব, সোজা, বড়' }],
 ['xm-1', { kind: 'convex-mirror', f: 10, u: 20, caption: 'উত্তল দর্পণ: বিম্ব পেছনে, অবাস্তব, সোজা, ছোট' }],
 ['cl-1', { kind: 'convex-lens', f: 10, u: 30, caption: '১) বস্তু 2F-এর বাইরে → বিম্ব F ও 2F-এর মাঝে, বাস্তব, উল্টো, ছোট (ক্যামেরা)' }],
 ['cl-2', { kind: 'convex-lens', f: 10, u: 20, caption: '২) বস্তু 2F-এ → বিম্ব 2F-এ, বাস্তব, উল্টো, সমান' }],
 ['cl-3', { kind: 'convex-lens', f: 10, u: 15, caption: '৩) বস্তু F ও 2F-এর মাঝে → বিম্ব 2F-এর বাইরে, বাস্তব, উল্টো, বড় (প্রজেক্টর)' }],
 ['cl-4', { kind: 'convex-lens', f: 10, u: 5, caption: '৪) বস্তু F-এর ভেতরে → একই পাশে, অবাস্তব, সোজা, বড় (বিবর্ধক কাচ)' }],
];
for (const [n, s] of L) ray({ file: D + n + '.svg', ...s });
console.log('ok');
