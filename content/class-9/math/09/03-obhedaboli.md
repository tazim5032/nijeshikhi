---
title: ত্রিকোণমিতিক অভেদাবলি
time: 14
---

ত্রিকোণমিতির সবচেয়ে বিখ্যাত সূত্র: $\sin^2\theta + \cos^2\theta = 1$। যেকোনো কোণ নাও, সবসময় সত্য! এটা আসলে **পিথাগোরাসের উপপাদ্যেরই** আরেক রূপ।

## ১. তিনটি মূল অভেদ

$$\sin^2\theta + \cos^2\theta = 1$$
$$\sec^2\theta - \tan^2\theta = 1 \quad (\text{বা } 1 + \tan^2\theta = \sec^2\theta)$$
$$\csc^2\theta - \cot^2\theta = 1 \quad (\text{বা } 1 + \cot^2\theta = \csc^2\theta)$$

:::note প্রথম অভেদের প্রমাণ
সমকোণী ত্রিভুজে পিথাগোরাস অনুযায়ী: $\text{লম্ব}^2 + \text{ভূমি}^2 = \text{অতিভুজ}^2$

দুই পক্ষকে $\text{অতিভুজ}^2$ দিয়ে ভাগ করি:

$\left(\frac{\text{লম্ব}}{\text{অতিভুজ}}\right)^2 + \left(\frac{\text{ভূমি}}{\text{অতিভুজ}}\right)^2 = 1$

$\Rightarrow \sin^2\theta + \cos^2\theta = 1$ ✓
:::

:::tip বাকি দুটো কীভাবে আসে?
প্রথম অভেদকে $\cos^2\theta$ দিয়ে ভাগ করলে পাবে দ্বিতীয়টি। $\sin^2\theta$ দিয়ে ভাগ করলে তৃতীয়টি। তাই আসলে **একটা মনে রাখলেই** হয়!
:::

### দরকারি রূপান্তর
- $\sin^2\theta = 1 - \cos^2\theta$
- $\cos^2\theta = 1 - \sin^2\theta$
- $\tan^2\theta = \sec^2\theta - 1$

## ২. অভেদ প্রমাণের কৌশল

1. **জটিল পক্ষ** থেকে শুরু করো
2. সব কিছুকে **sin ও cos** এ রূপান্তর করো
3. ভগ্নাংশ থাকলে **ল.সা.গু.** নাও
4. অভেদ $\sin^2 + \cos^2 = 1$ প্রয়োগ করো

:::example প্রমাণ করো: $(1 - \sin^2\theta)\sec^2\theta = 1$
বামপক্ষ $= \cos^2\theta \cdot \sec^2\theta = \cos^2\theta \cdot \frac{1}{\cos^2\theta} = 1 =$ ডানপক্ষ ✓
:::

:::example প্রমাণ করো: $\tan\theta + \cot\theta = \sec\theta \csc\theta$
বামপক্ষ $= \frac{\sin\theta}{\cos\theta} + \frac{\cos\theta}{\sin\theta} = \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta}$

$= \frac{1}{\sin\theta\cos\theta} = \frac{1}{\cos\theta} \cdot \frac{1}{\sin\theta} = \sec\theta\csc\theta =$ ডানপক্ষ ✓
:::

:::example প্রমাণ করো: $\dfrac{1}{1 + \sin\theta} + \dfrac{1}{1 - \sin\theta} = 2\sec^2\theta$
বামপক্ষ $= \frac{(1 - \sin\theta) + (1 + \sin\theta)}{(1 + \sin\theta)(1 - \sin\theta)} = \frac{2}{1 - \sin^2\theta}$

$= \frac{2}{\cos^2\theta} = 2\sec^2\theta =$ ডানপক্ষ ✓
:::

:::example $\sin\theta + \cos\theta = \sqrt{2}$ হলে $\sin\theta\cos\theta$ এর মান কত?
বর্গ করে: $\sin^2\theta + \cos^2\theta + 2\sin\theta\cos\theta = 2$

$1 + 2\sin\theta\cos\theta = 2 \Rightarrow \sin\theta\cos\theta = \frac{1}{2}$
:::

:::mcq
$\sin^2 25° + \cos^2 25°$ এর মান কত?
- [ ] $0$
- [x] $1$
- [ ] $25$
- [ ] $\frac{1}{2}$
> যেকোনো কোণের জন্য $\sin^2\theta + \cos^2\theta = 1$।
:::

:::mcq
$\sec^2\theta - \tan^2\theta$ সমান কত?
- [ ] $0$
- [x] $1$
- [ ] $-1$
- [ ] $\sec\theta$
> এটা দ্বিতীয় মূল অভেদ, মান **১**।
:::

:::mcq
$1 - \cos^2\theta$ সমান কোনটি?
- [ ] $\cos^2\theta$
- [x] $\sin^2\theta$
- [ ] $\tan^2\theta$
- [ ] $\sec^2\theta$
> $\sin^2\theta + \cos^2\theta = 1$ থেকে $1 - \cos^2\theta = \sin^2\theta$।
:::
