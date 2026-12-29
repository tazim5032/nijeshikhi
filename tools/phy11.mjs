import { circuit } from './circ.mjs';
const D = 'E:/claude/nijeshikhi/public/images/phy/c/';
import fs from 'fs'; fs.mkdirSync(D, { recursive: true });
const R = (r, o = {}) => ({ r, ...o });
const list = [
 ['mixed-1', { battery: '২৪ V', current: '← I = ২ A', items: [{ par: [R('৬ Ω', { i: '১.৩৩ A' }), R('১২ Ω', { i: '০.৬৭ A' })], label: 'তুল্য রোধ ৪ Ω' }, R('৮ Ω')], note: 'মোট রোধ = ৪ + ৮ = ১২ Ω' }],
 ['split-2', { battery: '', current: 'মোট প্রবাহ ৪ A', items: [{ par: [R('৩ Ω', { i: '?' }), R('৬ Ω', { i: '?' })] }] }],
 ['meters-3', { battery: '৫ V', items: [{ amm: true }, R('১০ Ω'), R('১৫ Ω', { v: true })] }],
 ['bulbs-par', { battery: '২২০ V', items: [{ par: [{ bulb: '১০০ W' }, { bulb: '৬০ W' }] }], note: '(ক) সমান্তরাল' }],
 ['bulbs-ser', { battery: '২২০ V', items: [{ bulb: '১০০ W' }, { bulb: '৬০ W' }], note: '(খ) শ্রেণি' }],
 ['three-4ohm', { battery: '', items: [{ par: [R('৪ Ω'), R('৪ Ω')], label: '২ Ω' }, R('৪ Ω')], note: '২ + ৪ = ৬ Ω' }],
 ['removed-6', { battery: '২৪ V', items: [R('৬ Ω'), R('৮ Ω')], note: '১২ Ω খুলে ফেলার পর: মোট রোধ ১৪ Ω' }],
 ['exam-11', { battery: '১২ V', items: [{ par: [R('২ Ω'), R('৩ Ω'), R('৬ Ω')] }, R('৪ Ω')] }],
 ['mcq-3-6-2', { battery: '', items: [{ par: [R('৩ Ω'), R('৬ Ω')] }, R('২ Ω')] }],
 ['try-3x6', { battery: '১৮ V', items: [{ par: [R('৬ Ω'), R('৬ Ω')] }, R('৬ Ω')] }],
 ['ser-2-3-5', { battery: '২০ V', items: [R('২ Ω'), R('৩ Ω'), R('৫ Ω')] }],
 ['par-6-3', { battery: '১২ V', items: [{ par: [R('৬ Ω'), R('৩ Ω')] }] }],
 ['try-12-6-2', { battery: '১২ V', items: [{ par: [R('১২ Ω'), R('৬ Ω')] }, R('২ Ω')] }],
 ['par-4-4-4', { battery: '', items: [{ par: [R('৪ Ω'), R('৪ Ω'), R('৪ Ω')] }] }],
];
for (const [n, s] of list) circuit({ file: D + n + '.svg', ...s });
console.log('ok', list.length);
