---
title: ভেক্টরের ধারণা, যোগ ও গুণ
time: 15
---

"৫ কিলোমিটার হাঁটো", এতে কি বোঝা যায় কোথায় পৌঁছাবে? না! কিন্তু "**উত্তর দিকে** ৫ কিলোমিটার হাঁটো" বললে ঠিক জানা যায়। যে রাশিতে **মান ও দিক দুটোই** লাগে, তাকে বলে **ভেক্টর**।

## ১. স্কেলার ও ভেক্টর রাশি

| স্কেলার (শুধু মান) | ভেক্টর (মান + দিক) |
|---|---|
| দূরত্ব, দ্রুতি | সরণ, বেগ |
| ভর, সময় | বল, ত্বরণ |
| তাপমাত্রা, কাজ | ওজন, ভরবেগ |

## ২. ভেক্টরের প্রকাশ

$A$ থেকে $B$ পর্যন্ত দিকনির্দেশিত রেখাংশ: $\overrightarrow{AB}$ বা $\vec{a}$ (বা মোটা অক্ষরে **a**)
- $A$ = **আদিবিন্দু**, $B$ = **অন্তবিন্দু**
- দৈর্ঘ্য $|\overrightarrow{AB}|$ = ভেক্টরের **মান**

| বিশেষ ভেক্টর | সংজ্ঞা |
|---|---|
| **শূন্য ভেক্টর** $\vec{0}$ | মান শূন্য, দিক অনির্দিষ্ট |
| **একক ভেক্টর** $\hat{a}$ | মান **১** |
| **সমান ভেক্টর** | মান ও দিক দুটোই **সমান** (অবস্থান ভিন্ন হতে পারে) |
| **বিপরীত ভেক্টর** $-\vec{a}$ | মান সমান, দিক **উল্টো**; $\overrightarrow{BA} = -\overrightarrow{AB}$ |
| **সমান্তরাল ভেক্টর** | একই বা বিপরীত দিকে |

## ৩. ভেক্টরের যোগ

![ভেক্টর যোগের ত্রিভুজ ও সামান্তরিক বিধি](images/math/vector-add.svg)

:::note ত্রিভুজ বিধি
$\vec{a}$ এর **অন্তবিন্দু থেকে** $\vec{b}$ শুরু করলে, $\vec{a}$ এর আদিবিন্দু থেকে $\vec{b}$ এর অন্তবিন্দু পর্যন্ত ভেক্টরই $\vec{a} + \vec{b}$।

$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$$
:::

:::note সামান্তরিক বিধি
$\vec{a}$ ও $\vec{b}$ কে **একই বিন্দু থেকে** এঁকে সামান্তরিক পূর্ণ করলে, ঐ বিন্দু থেকে আঁকা **কর্ণই** $\vec{a} + \vec{b}$।
:::

### যোগের ধর্ম
- **বিনিময়:** $\vec{a} + \vec{b} = \vec{b} + \vec{a}$
- **সংযোজন:** $(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$
- $\vec{a} + (-\vec{a}) = \vec{0}$

:::tip বিয়োগ
$\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$, অর্থাৎ $\vec{b}$ এর দিক উল্টে যোগ।
:::

## ৪. স্কেলার দিয়ে গুণ

$m\vec{a}$ এর মান $|m| \cdot |\vec{a}|$, আর দিক:
- $m > 0$: $\vec{a}$ এর **একই** দিকে
- $m < 0$: $\vec{a}$ এর **বিপরীত** দিকে

:::note সমান্তরালতার শর্ত
$\vec{b} = m\vec{a}$ হলে $\vec{a}$ ও $\vec{b}$ **সমান্তরাল**।
:::

:::example $ABCD$ সামান্তরিকে $\overrightarrow{AB} = \vec{a}$, $\overrightarrow{AD} = \vec{b}$ হলে কর্ণ $\overrightarrow{AC}$ ও $\overrightarrow{BD}$ কে $\vec{a}, \vec{b}$ দিয়ে প্রকাশ করো।
$\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \vec{a} + \vec{b}$ (কারণ $\overrightarrow{BC} = \overrightarrow{AD}$)

$\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\vec{a} + \vec{b} = \vec{b} - \vec{a}$
:::

:::example $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA}$ সমান কত?
$= \overrightarrow{AC} + \overrightarrow{CA} = \vec{0}$

(যেখান থেকে শুরু, সেখানেই ফিরে আসা মানে মোট সরণ শূন্য!)
:::

:::mcq
কোনটি ভেক্টর রাশি?
- [ ] ভর
- [ ] দ্রুতি
- [x] বেগ
- [ ] তাপমাত্রা
> বেগে মান ও দিক দুটোই আছে।
:::

:::mcq
$\overrightarrow{PQ} + \overrightarrow{QR}$ সমান কোনটি?
- [ ] $\overrightarrow{RP}$
- [x] $\overrightarrow{PR}$
- [ ] $\overrightarrow{QP}$
- [ ] $\vec{0}$
> ত্রিভুজ বিধি: $\overrightarrow{PQ} + \overrightarrow{QR} = \overrightarrow{PR}$।
:::

:::mcq
একক ভেক্টরের মান কত?
- [ ] ০
- [x] ১
- [ ] অসীম
- [ ] যেকোনো
> একক ভেক্টরের মান **১**।
:::
