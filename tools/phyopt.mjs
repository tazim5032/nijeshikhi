import { ray } from './ray.mjs'; import fs from 'fs';
const D = 'E:/claude/nijeshikhi/public/images/phy/r/'; fs.mkdirSync(D, { recursive: true });
const L = [
 ['m-ex1', { kind: 'concave-mirror', f: 10, u: 30, caption: 'অবতল দর্পণ: f = ১০ cm, u = ৩০ cm → বাস্তব, উল্টো, খর্বিত' }],
 ['m-ex2', { kind: 'concave-mirror', f: 20, u: 10, caption: 'অবতল দর্পণ: বস্তু F-এর ভেতরে → অবাস্তব, সোজা, বিবর্ধিত' }],
 ['m-ex3', { kind: 'convex-mirror', f: 15, u: 30, caption: 'উত্তল দর্পণ: বিম্ব সবসময় অবাস্তব, সোজা, খর্বিত' }],
 ['m-ex4', { kind: 'concave-mirror', f: 12, u: 16, caption: 'অবতল দর্পণ: u = ১৬ cm → তিনগুণ বড় বাস্তব বিম্ব' }],
 ['m-exam-g', { kind: 'concave-mirror', f: 20, u: 30, caption: 'গ) u = ৩০ cm' }],
 ['m-exam-gh', { kind: 'concave-mirror', f: 20, u: 10, caption: 'ঘ) u = ১০ cm' }],
 ['l-ex3', { kind: 'convex-lens', f: 15, u: 20, caption: 'উত্তল লেন্স: f = ১৫ cm, u = ২০ cm → বাস্তব, উল্টো, তিনগুণ' }],
 ['l-ex4', { kind: 'convex-lens', f: 10, u: 6, caption: 'উত্তল লেন্স বিবর্ধক কাচ হিসেবে: অবাস্তব, সোজা' }],
 ['l-exam', { kind: 'convex-lens', f: 20, u: 15, caption: 'u = ১৫ cm < f = ২০ cm → অবাস্তব, সোজা, ৪ গুণ' }],
 ['l-concave', { kind: 'concave-lens', f: 15, u: 30, caption: 'অবতল লেন্স: বিম্ব সবসময় অবাস্তব, সোজা, খর্বিত' }],
];
for (const [n, s] of L) { const r = ray({ file: D + n + '.svg', ...s }); console.log(n, r.v.toFixed(1), r.m.toFixed(2)); }
