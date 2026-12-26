/* ========== الزي: معدات يلبسها المسؤول، وألوان ========== */
const GEAR = {
  lamp: { n: 'خوذة بمصباح', p: 120, t: 'نور ثان حولك أينما مشيت.', k: 'spot' },
  radio: { n: 'جهاز لاسلكي', p: 140, t: 'حارس الليل يدلك على مكان خطر واحد.', k: 'spot' },
  vest: { n: 'سترة عاكسة', p: 90, t: 'يراك العمال من بعيد، ويسمعونك 4 مرات بدل 3.', k: 'act' },
  horn: { n: 'مكبر صوت قوي', p: 150, t: 'صوتك يصل أبكر، فيزيد وقت الإنذار.', k: 'act' },
  belt: { n: 'حزام العدة', p: 160, t: 'أدواتك معك، فيأخذ كل حل وقتا أقل.', k: 'ctl' },
  watch: { n: 'ساعة يد', p: 110, t: 'تصل مبكرا، فتكسب دقائق في كل مخزن.', k: 'pri' },
  gloves: { n: 'قفاز عمل', p: 130, t: 'تحمل الثقيل بأمان، فيأخذ أقوى حل وقتا أقل.', k: 'ctl' },
  boots: { n: 'حذاء سلامة', p: 80, t: 'خطوتك أسرع، فيأخذ البحث وقتا أقل.', k: 'spot' },
};
const COLS = {
  org: {
    n: 'برتقالي',
    p: 0,
    helm: ['#F8F7F1', '#C9CFD0'],
    vest: ['#F26B21', '#C64F10'],
    top: ['#33536E', '#253F56'],
    pant: ['#2E3947', '#212935'],
  },
  sea: {
    n: 'أزرق',
    p: 40,
    helm: ['#2F86D0', '#1F629E'],
    vest: ['#2F86D0', '#1F629E'],
    top: ['#E4EAEE', '#BCC7CF'],
    pant: ['#26364A', '#1B2838'],
  },
  red: {
    n: 'أحمر',
    p: 40,
    helm: ['#E14637', '#AE2C20'],
    vest: ['#E14637', '#AE2C20'],
    top: ['#3A4049', '#282D34'],
    pant: ['#2A2E36', '#1D2026'],
  },
  grn: {
    n: 'أخضر',
    p: 40,
    helm: ['#2FA56B', '#1F7A4D'],
    vest: ['#2FA56B', '#1F7A4D'],
    top: ['#EFE5D1', '#CDBE9F'],
    pant: ['#3B4A3F', '#2A362E'],
  },
  tel: {
    n: 'تركواز',
    p: 60,
    helm: ['#F8F7F1', '#C9CFD0'],
    vest: ['#1FA3A0', '#147572'],
    top: ['#22404F', '#172E3A'],
    pant: ['#4A4038', '#352D27'],
  },
  snd: {
    n: 'رملي',
    p: 60,
    helm: ['#F0BE4A', '#C18F26'],
    vest: ['#C98F3C', '#9C6A24'],
    top: ['#6F553C', '#523D2A'],
    pant: ['#54483A', '#3D342A'],
  },
  ppl: {
    n: 'بنفسجي',
    p: 60,
    helm: ['#7C5AC4', '#593E93'],
    vest: ['#7C5AC4', '#593E93'],
    top: ['#E9E2F2', '#C6BAD8'],
    pant: ['#322A44', '#231D31'],
  },
  blk: {
    n: 'أسود',
    p: 80,
    helm: ['#30363F', '#1B1F25'],
    vest: ['#363D47', '#22272E'],
    top: ['#97A1AC', '#737E8A'],
    pant: ['#1F232A', '#14171C'],
    trim: '#C9F03C',
  },
};
const WEAR = {};
let COL = 'org',
  LKC = 'org';
const OWNC = new Set(['org']);
/* اللون الظاهر على الشخصية: قد يكون تجربة قبل الشراء */
const paint = (k) => {
  LKC = k;
  const q = COLS[k];
  Object.assign(LOOK.me, { helm: q.helm, vest: q.vest, top: q.top, pant: q.pant, trim: q.trim || null });
};
const NOG = {},
  gearOf = (m) => (m.id === 'me' ? m.wear || WEAR : NOG);
/* ---------- قطع فوق الجسم ---------- */
const LAMPB = P2('M-28-13C-10-24 12-26 28-18L28-12C12-20-10-18-27-7Z');
function headLamp(c) {
  c.fillStyle = '#22282F';
  c.fill(LAMPB);
  rr(c, 20, -32, 14, 18, 4, '#8794A1');
  rr(c, 20, -32, 14, 6, 4, '#B4BFC9');
  rr(c, 31, -30, 6.5, 15, 3, '#5B6875');
  oval(c, 37, -22.5, 3.4, 6, '#FFF4C8');
  oval(c, 38, -22.5, 1.7, 3.6, '#FFFFFF');
}
function vestPro(c, V, tr) {
  const L = tr || '#D8F23C';
  c.fillStyle = V[0];
  c.fillRect(-16, -46, 34, 48);
  for (const [x, w] of [
    [-10, 6],
    [4, 6],
  ]) {
    box(c, x - 1.4, -47, w + 2.8, 30, L);
    box(c, x, -47, w, 30, '#F7FAF6');
    for (let y = -46; y < -18; y += 3) box(c, x, y, w, 0.8, '#B9C4C0');
  }
  box(c, -16, -19.4, 34, 9.8, L);
  box(c, -16, -18, 34, 7, '#F7FAF6');
  for (let x = -15; x < 18; x += 3) box(c, x, -18, 0.8, 7, '#B9C4C0');
}
function beltOn(c) {
  rr(c, -13.5, -4, 27, 6, 2, '#6E4120');
  box(c, -13, -3.6, 26, 1.5, '#9A6232');
  rr(c, 9, -4.8, 5, 7.5, 1.5, '#E3C65A');
  rr(c, -14.5, -0.5, 12, 13.5, 2.5, '#8A5529');
  rr(c, -14.5, -0.5, 12, 5, 2.5, '#A66A36');
  oval(c, -8.5, 3.2, 1.2, 1.2, '#E3C65A');
  line(c, 2.2, '#D9AE72', -11, -1, -12.5, -9);
  line(c, 2.6, '#E14637', -6, -1, -5.5, -8);
  rr(c, -1.5, -1, 7.5, 7.5, 2, '#FFC21A');
  oval(c, 2.2, 2.7, 2, 2, '#20242B');
}
function radioOn(c) {
  line(c, 1.8, '#14181D', 7, -39, 7, -50);
  rr(c, 4, -41.5, 9.5, 14, 2, '#FFC21A');
  rr(c, 5.2, -40.3, 7.1, 11.6, 1.4, '#20262E');
  box(c, 6, -39, 5.5, 3.6, '#86E3C2');
  for (const y of [-33.5, -31.5]) box(c, 6, y, 5.5, 0.9, '#8D99A6');
  oval(c, 11.5, -42, 1.3, 1.3, '#FF5040');
}
function bootPro(c, x, y, a, n) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = n ? '#D8983A' : '#A66F26';
  c.fill(P2('M-7.200-14L5.400-14C5.700-7.500 8-4.800 12-3.300C15.800-2 17-.2 16.500 4L-7.500 4C-8-2-7.800-9-7.200-14Z'));
  c.fillStyle = '#7C4F18';
  c.globalAlpha *= 0.75;
  c.fill(P2('M9.500-4.300C14.500-2.800 17-.2 16.500 4L9 4Z'));
  c.globalAlpha /= 0.75;
  rr(c, -8, -15.5, 14.2, 3.6, 1.6, n ? '#6B4312' : '#4E300C');
  if (n) {
    line(c, 1.3, '#FFF1CF', 1.5, -9.5, 6, -8.6);
    line(c, 1.3, '#FFF1CF', 2.5, -6.5, 7.5, -5.2);
  }
  rr(c, -8.5, 3, 26, 3.8, 1.4, '#1B1F25');
  c.restore();
}
const GLV = ['#2FA3B8', '#1F7687'];
/* ---------- رسم كل قطعة داخل الخزانة: مربع 100 حول الصفر ---------- */
const VST = P2('M-31-35L-14-42C-10-27 10-27 14-42L31-35C27-22 29-12 35-6C30 2 30 14 31 38L-31 38C-30 14-30 2-35-6C-29-12-27-22-31-35Z');
function vestIcon(c, q, pro) {
  c.save();
  c.fillStyle = q.vest[0];
  c.fill(VST);
  c.save();
  c.clip(VST);
  c.fillStyle = q.vest[1];
  c.globalAlpha = 0.55;
  c.fillRect(-40, -50, 22, 100);
  c.globalAlpha = 1;
  const L = pro ? q.trim || '#D8F23C' : null;
  for (const x of [-23, 14]) {
    if (L) box(c, x - 2.5, -50, 14, 100, L);
    box(c, x, -50, 9, 100, q.trim && !pro ? q.trim : '#F4F7F0');
  }
  if (L) box(c, -40, 6, 80, 17, L);
  box(c, -40, pro ? 9 : 8, 80, 11, q.trim && !pro ? q.trim : '#F4F7F0');
  if (pro) for (let x = -38; x < 40; x += 4) box(c, x, 9, 1, 11, '#B9C4C0');
  c.restore();
  line(c, 2.5, q.vest[1], 0, -30, 0, 38);
  c.strokeStyle = '#0003';
  c.lineWidth = 2;
  c.stroke(VST);
  c.restore();
}
function helmIcon(c, h, s = 1) {
  c.save();
  c.scale(s, s);
  c.translate(-6, 24);
  c.fillStyle = h[0];
  c.fill(DOME);
  c.fillStyle = h[1];
  c.globalAlpha = 0.75;
  c.fill(DOMES);
  c.globalAlpha = 1;
  c.fillStyle = h[0];
  c.fill(BRIM);
  c.fillStyle = h[1];
  c.fill(P2('M-28-8L40-8C38-4 28-5 20-5L-27-5Z'));
  line(c, 2.6, h[1], 3, -37.5, 9, -14);
  line(c, 2, '#FFFFFF99', 13, -33, 18, -21);
  c.restore();
}
const BTI = P2('M-20-36L8-36C9-19 13-11 22-7C35-3 38 4 37 17L-22 17C-23 0-22-20-20-36Z');
function bootIcon(c, a, b) {
  c.fillStyle = a;
  c.fill(BTI);
  c.fillStyle = b;
  c.globalAlpha = 0.6;
  c.fill(P2('M16-10C34-5 39 3 37 17L17 17Z'));
  c.fill(P2('M-20-36L-12-36C-14-18-15 0-14 17L-22 17C-23 0-22-20-20-36Z'));
  c.globalAlpha = 1;
  rr(c, -23, -41, 34, 9, 4, '#6B4312');
  for (let i = 0; i < 4; i++) line(c, 3, '#FFF1CF', -1 + i * 3, -27 + i * 7, 9 + i * 3.5, -24 + i * 7);
  rr(c, -26, 15, 66, 10, 3, '#1B1F25');
  for (let x = -22; x < 36; x += 9) box(c, x, 22, 5, 3, '#3A414B');
}
const GLI = P2(
  'M-13 34L-15 6C-19-2-27-8-24-14C-21-18-15-13-11-8L-13-32C-13-39-5-39-5-32L-3-13L-2-37C-1-44 7-43 7-36L6-13L10-33C12-39 19-37 18-31L15-10L20-24C23-29 29-26 27-20L18 8L16 34Z',
);
function gloveIcon(c, g) {
  c.fillStyle = g[0];
  c.fill(GLI);
  c.save();
  c.clip(GLI);
  c.fillStyle = g[1];
  c.globalAlpha = 0.55;
  c.fillRect(-30, -50, 17, 100);
  c.globalAlpha = 1;
  for (const [x, y] of [
    [-9, -22],
    [2, -26],
    [13, -22],
  ])
    oval(c, x, y, 3.5, 6, '#FFFFFF33');
  c.restore();
  rr(c, -17, 26, 37, 14, 4, '#F4F1E6');
  box(c, -17, 31, 37, 3, '#FFC21A');
}
const GICON = {
  lamp: (c) => {
    helmIcon(c, COLS[LKC].helm, 1.05);
    c.save();
    c.scale(1.05, 1.05);
    c.translate(-6, 24);
    headLamp(c);
    c.restore();
    for (const [a, b, x, y] of [
      [42, -10, 52, -16],
      [43, 1, 54, 1],
      [42, 11, 51, 16],
    ])
      line(c, 3.2, '#FFE27A', a, b, x, y);
  },
  radio: (c) => {
    rr(c, -15, -46, 7, 30, 3, '#8A98A6');
    rr(c, 4, -27, 10, 9, 2, '#8A98A6');
    rr(c, -19, -21, 38, 62, 7, '#FFC21A');
    rr(c, -19, -21, 9, 62, 6, '#FFD866');
    rr(c, -14, -16, 28, 53, 4, '#2B323B');
    rr(c, -13, -14, 26, 16, 3, '#86E3C2');
    box(c, -9, -9, 12, 2.5, '#1E5A48');
    box(c, -9, -4.5, 7, 2.5, '#1E5A48');
    for (let i = 0; i < 4; i++) box(c, -10, 9 + i * 6, 20, 3, '#5C6875');
    rr(c, 18, -6, 5, 18, 2, '#D99500');
    oval(c, 12, -32, 2.8, 2.8, '#FF5040');
  },
  vest: (c) => vestIcon(c, COLS[LKC], 1),
  horn: (c) => {
    c.save();
    c.rotate(-0.12);
    line(c, 4, '#59636E', -32, 8, -22, 34, 10, 20);
    poly(c, '#F6F2E6', -16, -10, 24, -32, 24, 32, -16, 10);
    poly(c, '#D5D0C0', -16, 2, 24, 4, 24, 32, -16, 10);
    oval(c, 24, 0, 8, 32, '#C64F10');
    oval(c, 25, 0, 5, 24, '#7E2E06');
    rr(c, -36, -11, 22, 22, 6, '#F26B21');
    rr(c, -36, -11, 22, 8, 5, '#FF9A5A');
    rr(c, -15, 8, 10, 27, 4, '#2A313A');
    c.restore();
    c.strokeStyle = '#FFE27A';
    c.lineWidth = 3.5;
    c.lineCap = 'round';
    for (const r of [12, 21]) {
      c.beginPath();
      c.arc(30, -4, r, -0.75, 0.6);
      c.stroke();
    }
  },
  belt: (c) => {
    rr(c, -46, -22, 92, 15, 4, '#6E4120');
    box(c, -46, -20, 92, 3.5, '#9A6232');
    rr(c, -9, -25, 20, 21, 4, '#E3C65A');
    rr(c, -4, -20, 10, 11, 2, '#6E4120');
    line(c, 6, '#E14637', -33, -26, -34, -42);
    line(c, 3.5, '#C3CCD4', -33, -10, -33, -28);
    line(c, 6, '#2F86D0', -22, -24, -21, -38);
    rr(c, -43, -10, 31, 38, 6, '#8A5529');
    rr(c, -43, -10, 31, 15, 6, '#A66A36');
    oval(c, -27.5, 2, 3, 3, '#E3C65A');
    line(c, 6.5, '#D9AE72', 29, -14, 29, 36);
    rr(c, 17, -30, 25, 12, 3, '#59636E');
    rr(c, 17, -30, 25, 4, 2, '#8D99A6');
    rr(c, -6, 2, 20, 20, 5, '#FFC21A');
    oval(c, 4, 12, 6, 6, '#20242B');
    oval(c, 4, 12, 2.5, 2.5, '#FFC21A');
  },
  watch: (c) => {
    rr(c, -13, -46, 26, 92, 8, '#F26B21');
    rr(c, -13, -46, 8, 92, 6, '#FF9A5A');
    for (const y of [31, 38]) oval(c, 0, y, 2, 2, '#8F3A0A');
    box(c, -13, -36, 26, 3, '#C64F10');
    oval(c, 0, 0, 27, 27, '#8D99A6');
    oval(c, 0, 0, 22, 22, '#F4F7FA');
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      line(c, i % 3 ? 1.5 : 3, '#20242B', Math.cos(a) * 18, Math.sin(a) * 18, Math.cos(a) * 20.5, Math.sin(a) * 20.5);
    }
    c.lineCap = 'round';
    line(c, 3.5, '#20242B', 0, 0, -7, -9);
    line(c, 3, '#F26B21', 0, 0, 2, -16);
    oval(c, 0, 0, 2.5, 2.5, '#20242B');
    rr(c, 26, -4, 6, 8, 2, '#8D99A6');
  },
  gloves: (c) => {
    c.save();
    c.translate(-13, 4);
    c.rotate(-0.2);
    c.scale(0.86, 0.86);
    gloveIcon(c, [GLV[1], '#145663']);
    c.restore();
    c.save();
    c.translate(14, 2);
    c.rotate(0.14);
    c.scale(-0.94, 0.94);
    gloveIcon(c, GLV);
    c.restore();
  },
  boots: (c) => {
    c.save();
    c.translate(-15, -5);
    c.scale(0.92, 0.92);
    bootIcon(c, '#A66F26', '#7C4F18');
    c.restore();
    c.save();
    c.translate(3, 9);
    bootIcon(c, '#D8983A', '#A66F26');
    c.restore();
  },
};
const colIcon = (c, k) => {
  const q = COLS[k];
  c.save();
  c.translate(0, 15);
  c.scale(0.78, 0.78);
  poly(c, q.pant[0], -24, 34, 24, 34, 27, 52, 3, 52, 0, 42, -3, 52, -27, 52);
  c.fillStyle = q.top[0];
  c.fill(P2('M-31-35C-46-30-50-14-51 6L-37 8L-31-8L31-8L37 8L51 6C50-14 46-30 31-35L14-42L-14-42Z'));
  c.fillStyle = q.top[1];
  c.fill(P2('M-31-35C-46-30-50-14-51 6L-44 7C-43-12-40-24-31-30Z'));
  vestIcon(c, q, 0);
  c.restore();
  c.save();
  c.translate(0, -27);
  helmIcon(c, q.helm, 0.66);
  c.restore();
};
/* ---------- رمز الخبرة نجمة، ورمز المكافأة ورقة نقد ---------- */
const STARP = 'M12 2.200l2.900 6.100 6.700.9-4.900 4.600 1.200 6.600L12 17.200l-5.900 3.200 1.200-6.600L2.400 9.200l6.700-.9z';
const starI = (s = 18, f = '#FFC21A') =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${STARP}" fill="${f}"/></svg>`;
const cashI = (s = 22, f = '#5ED19A', k = '#14613F') =>
  `<svg width="${s}" height="${Math.round(s * 0.68)}" viewBox="0 0 24 16" aria-hidden="true"><rect x=".5" y=".5" width="23" height="15" rx="3" fill="${f}"/><circle cx="12" cy="8" r="4.300" fill="${k}"/><path d="M12 5.600v4.800M4.200 4.200h.010M19.800 11.800h.010" stroke="${f}" stroke-width="1.700" stroke-linecap="round"/><circle cx="4.200" cy="8" r="1.300" fill="${k}"/><circle cx="19.800" cy="8" r="1.300" fill="${k}"/></svg>`;
const cash = (g, x, y, s, f, k, a = 0) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s, s);
  rr(g, -12, -8, 24, 16, 3, f);
  oval(g, 0, 0, 4.3, 4.3, k);
  box(g, -0.8, -2.4, 1.6, 4.8, f);
  for (const d of [-1, 1]) oval(g, d * 7.8, 0, 1.3, 1.3, k);
  g.restore();
};
const pts = (n) => (n === 1 ? 'نقطة واحدة' : n === 2 ? 'نقطتان' : n % 100 >= 3 && n % 100 <= 10 ? n + ' نقاط' : n + ' نقطة');
