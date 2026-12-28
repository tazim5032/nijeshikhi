// Friendly bits: the owl mascot "শিখু", confetti, greetings.

export function owl(mood = 'happy', size = 120) {
  const eyes = mood === 'wink'
    ? `<circle cx="42" cy="52" r="9" fill="#fff"/><circle cx="43" cy="53" r="5" fill="#1d2433"/><circle cx="45" cy="50" r="1.8" fill="#fff"/><path d="M70 53q8-7 16 0" stroke="#1d2433" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="42" cy="52" r="9" fill="#fff"/><circle cx="78" cy="52" r="9" fill="#fff"/><circle cx="43" cy="53" r="5" fill="#1d2433"/><circle cx="77" cy="53" r="5" fill="#1d2433"/><circle cx="45" cy="50" r="1.8" fill="#fff"/><circle cx="79" cy="50" r="1.8" fill="#fff"/>`;
  const extra = mood === 'cheer'
    ? `<path d="M14 70q-10-18 2-30" stroke="#0f766e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M106 70q10-18-2-30" stroke="#0f766e" stroke-width="9" fill="none" stroke-linecap="round"/>`
    : `<path d="M20 72q-8 14 6 26" stroke="#0f766e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 72q8 14-6 26" stroke="#0f766e" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  return `<svg class="owl owl-${mood}" width="${size}" height="${size}" viewBox="0 0 120 130" aria-hidden="true">
    ${extra}
    <path d="M24 30l8 14M96 30l-8 14" stroke="#0b5e57" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="60" cy="76" rx="40" ry="46" fill="#14a38f"/>
    <ellipse cx="60" cy="90" rx="26" ry="28" fill="#e9fbf6"/>
    <path d="M48 84q4 3 8 0M60 92q4 3 8 0M48 100q4 3 8 0M64 104q4 3 8 0" stroke="#9fd8cb" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="53" r="14" fill="#ffd166"/><circle cx="78" cy="53" r="14" fill="#ffd166"/>
    ${eyes}
    <path d="M55 64l5 8 5-8z" fill="#f4a261"/>
    <ellipse cx="30" cy="66" rx="5" ry="3" fill="#ff9fb2" opacity=".7"/><ellipse cx="90" cy="66" rx="5" ry="3" fill="#ff9fb2" opacity=".7"/>
    <path d="M46 122h10M64 122h10" stroke="#f4a261" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 26h52l-26-12z" fill="#1d2433"/><path d="M84 26v10" stroke="#ffd166" stroke-width="2.5"/><circle cx="84" cy="38" r="3" fill="#ffd166"/>
  </svg>`;
}

export function greeting() {
  const h = new Date().getHours();
  if (h < 5) return 'এত রাতে পড়ছো! একটু বিশ্রামও নিও';
  if (h < 12) return 'শুভ সকাল! আজ নতুন কিছু শিখি?';
  if (h < 17) return 'শুভ দুপুর! চলো একটা টপিক শেষ করি';
  if (h < 20) return 'শুভ সন্ধ্যা! পড়ার জন্য দারুণ সময়';
  return 'রাতের পড়াটা শুরু করা যাক!';
}

export const cheers = ['দারুণ!', 'একদম ঠিক!', 'বাহ্!', 'চমৎকার!', 'সাবাশ!', 'তুমি পারো!'];
export const consoles = ['ব্যাপার না, ব্যাখ্যাটা পড়ে নাও', 'ভুল থেকেই শেখা হয়!', 'প্রায় হয়ে গিয়েছিল!', 'আরেকবার ভাবো, পরেরটা পারবে'];
export const pick = a => a[Math.floor(Math.random() * a.length)];

export function confetti(n = 90) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const colors = ['#14a38f', '#ffd166', '#ef476f', '#118ab2', '#f4a261', '#8338ec'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * .6 + 's';
    p.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
    p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    p.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
    if (i % 3 === 0) p.style.borderRadius = '50%';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 4200);
}

export function toast(html, kind = 'ok') {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast toast-' + kind;
  t.innerHTML = html;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 2200);
}
