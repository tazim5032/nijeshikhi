---
title: ত্রিকোণমিতিক অনুপাত
time: 15
---

গাছে না উঠেই গাছের উচ্চতা মাপা যায়? নদী পার না হয়েই নদীর প্রস্থ? হ্যাঁ, **ত্রিকোণমিতি** দিয়ে! শুধু একটা কোণ আর একটা দূরত্ব জানলেই হয়। এর ভিত্তি হলো সমকোণী ত্রিভুজের বাহুগুলোর **অনুপাত**।

## ১. সমকোণী ত্রিভুজের বাহুর নাম

![সমকোণী ত্রিভুজে ত্রিকোণমিতিক অনুপাত](images/math/trig-triangle.svg)

$\angle \theta$ এর সাপেক্ষে:
- **অতিভুজ:** সমকোণের বিপরীত বাহু (সবচেয়ে বড়), $AC$
- **বিপরীত বাহু (লম্ব):** $\theta$ এর বিপরীত বাহু, $BC$
- **সন্নিহিত বাহু (ভূমি):** $\theta$ সংলগ্ন বাহু (অতিভুজ ছাড়া), $AB$

:::warn কোণ বদলালে নাম বদলায়
অতিভুজ সবসময় একই থাকে। কিন্তু **$\angle C$** এর সাপেক্ষে বিপরীত বাহু হবে $AB$ আর সন্নিহিত বাহু $BC$। তাই সবসময় দেখো **কোন কোণের** সাপেক্ষে বলা হচ্ছে।
:::

## ২. ছয়টি ত্রিকোণমিতিক অনুপাত

| অনুপাত | সংজ্ঞা | ছবিতে |
|---|---|---|
| $\sin\theta$ | $\dfrac{\text{লম্ব}}{\text{অতিভুজ}}$ | $\dfrac{BC}{AC}$ |
| $\cos\theta$ | $\dfrac{\text{ভূমি}}{\text{অতিভুজ}}$ | $\dfrac{AB}{AC}$ |
| $\tan\theta$ | $\dfrac{\text{লম্ব}}{\text{ভূমি}}$ | $\dfrac{BC}{AB}$ |
| $\csc\theta$ (cosec) | $\dfrac{1}{\sin\theta} = \dfrac{\text{অতিভুজ}}{\text{লম্ব}}$ | $\dfrac{AC}{BC}$ |
| $\sec\theta$ | $\dfrac{1}{\cos\theta} = \dfrac{\text{অতিভুজ}}{\text{ভূমি}}$ | $\dfrac{AC}{AB}$ |
| $\cot\theta$ | $\dfrac{1}{\tan\theta} = \dfrac{\text{ভূমি}}{\text{লম্ব}}$ | $\dfrac{AB}{BC}$ |

:::tip মনে রাখার কৌশল
**"লম্ব-অতি, ভূমি-অতি, লম্ব-ভূমি"** → sin, cos, tan

বাকি তিনটা এদের **উল্টো**: cosec = 1/sin, sec = 1/cos, cot = 1/tan
:::

## ৩. আরও দুটি সম্পর্ক

$$\tan\theta = \frac{\sin\theta}{\cos\theta}, \qquad \cot\theta = \frac{\cos\theta}{\sin\theta}$$

## ৪. উদাহরণ

:::example একটি সমকোণী ত্রিভুজে লম্ব ৩, ভূমি ৪। $\theta$ এর সব অনুপাত নির্ণয় করো।
অতিভুজ $= \sqrt{3^2 + 4^2} = \sqrt{25} = 5$

$\sin\theta = \frac{3}{5}$, $\cos\theta = \frac{4}{5}$, $\tan\theta = \frac{3}{4}$

$\csc\theta = \frac{5}{3}$, $\sec\theta = \frac{5}{4}$, $\cot\theta = \frac{4}{3}$
:::

:::example $\sin\theta = \frac{5}{13}$ হলে $\cos\theta$ ও $\tan\theta$ নির্ণয় করো।
লম্ব $= 5$, অতিভুজ $= 13$

ভূমি $= \sqrt{13^2 - 5^2} = \sqrt{144} = 12$

$\cos\theta = \frac{12}{13}$, $\tan\theta = \frac{5}{12}$
:::

:::note sin ও cos এর সীমা
অতিভুজ সবচেয়ে বড় বাহু, তাই সূক্ষ্মকোণের জন্য $\sin\theta$ ও $\cos\theta$ এর মান সবসময় **১ এর চেয়ে ছোট** (বা সমান)। $\sin\theta = 1.5$ কখনো হতে পারে না!
:::

:::lab trig
:::

:::mcq
$\tan\theta$ এর সংজ্ঞা কোনটি?
- [ ] লম্ব/অতিভুজ
- [ ] ভূমি/অতিভুজ
- [x] লম্ব/ভূমি
- [ ] অতিভুজ/লম্ব
> $\tan\theta = \frac{\text{লম্ব}}{\text{ভূমি}}$।
:::

:::mcq
$\cos\theta = \frac{3}{5}$ হলে $\sin\theta$ কত?
- [ ] $\frac{3}{4}$
- [x] $\frac{4}{5}$
- [ ] $\frac{5}{3}$
- [ ] $\frac{5}{4}$
> ভূমি ৩, অতিভুজ ৫ → লম্ব ৪; $\sin\theta = \frac{4}{5}$।
:::

:::mcq
$\sec\theta$ কোনটির বিপরীত অনুপাত?
- [ ] $\sin\theta$
- [x] $\cos\theta$
- [ ] $\tan\theta$
- [ ] $\cot\theta$
> $\sec\theta = \frac{1}{\cos\theta}$।
:::
