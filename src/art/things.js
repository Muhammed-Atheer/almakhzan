/* ========== الأشياء التي تتحرك أو تتغير ========== */
const HZ = {};
let clk = 0; /* حالة كل خطر: on, st, k */
const paper = (g, x, y, w, h, a, t, o = {}) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  box(g, -w / 2, -h / 2, w, h, o.bg || '#FFFBEF');
  g.fillStyle = '#0002';
  g.fillRect(-w / 2, h / 2 - 2, w, 2);
  const L = dic(t).split('|');
  let fs = o.fs || 9;
  if (LG) {
    g.font = '700 ' + fs + 'px ' + F1;
    const m = Math.max(...L.map((s) => g.measureText(s).width));
    if (m > w - 5) fs *= (w - 5) / m;
  }
  L.forEach((s, i) => txt(g, s, 0, (i - (L.length - 1) / 2) * fs * 1.15 + fs * 0.36, '700 ' + fs + 'px ' + F1, o.col || '#20242B'));
  if (o.tape !== 0) box(g, -7, -h / 2 - 3, 14, 6, '#E9D9A8CC');
  g.restore();
};
const pap = (h, f, g, x, y) => {
  if (h.k <= 0) return;
  const s = out3(clamp(h.k, 0, 1)) * 1.08 - (h.k >= 1 ? 0.08 : 0);
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.translate(-x, -y);
  f();
  g.restore();
};
const cone = (g, x, y, s = 1) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  oval(g, 0, 0, 17, 3.5, '#0B101A44');
  rr(g, -14, -5, 28, 5, 2, '#C8501A');
  poly(g, '#F26B21', -9, -5, -3, -38, 3, -38, 9, -5);
  poly(g, '#F7F4EA', -6.8, -17, -5.2, -26, 5.2, -26, 6.8, -17);
  poly(g, '#C8501A', 3, -5, 1, -38, 3, -38, 9, -5);
  g.restore();
};
const wet = (g, x, y, t = 'أرض زلقة', a = 0) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  oval(g, 0, 0, 21, 4, '#0B101A44');
  poly(g, '#D99A00', -10, 0, 0, -50, 8, -50, 18, 0);
  poly(g, '#FFC21A', -18, 0, -9, -52, 9, -52, 16, 0);
  poly(g, '#FFF3C4', -11, -30, -8, -47, 7, -47, 9.5, -30);
  poly(g, '#20242B', -1, -45, 7, -32, -8, -32);
  const L = dic(t).split(' ');
  txt(g, L[0], -1, -19, '700 9px ' + F1, '#20242B', 'center', 21);
  txt(g, L.slice(1).join(' '), -1, -9, '700 9px ' + F1, '#20242B', 'center', 25);
  g.restore();
};
/* بطاقة «تم» تتأرجح */
const tagAt = (g, h) => {
  if (!h.tag) return;
  const [x, y] = h.tagXY,
    s = h.tag.v,
    a = Math.sin(clk * 2.2 + x) * 0.06 + h.tag.s * 0.02;
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s, s);
  line(g, 1.5, '#F6EFDD', 0, 0, 0, 12);
  g.fillStyle = '#FFF3D2';
  g.beginPath();
  g.moveTo(-9, 17);
  g.lineTo(-5, 12);
  g.lineTo(5, 12);
  g.lineTo(9, 17);
  g.lineTo(9, 38);
  g.lineTo(-9, 38);
  g.closePath();
  g.fill();
  oval(g, 0, 16, 1.8, 1.8, '#20242B');
  g.strokeStyle = '#20242B';
  g.lineWidth = 2.6;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(-4, 28);
  g.lineTo(-1, 31.5);
  g.lineTo(5, 23.5);
  g.stroke();
  g.restore();
};
/* ---------- 1: منصات تحجب الزاوية ---------- */
function drawStack(g) {
  const h = HZ.corner,
    n = 13,
    low = !h.on || h.st === 'strong' ? h.k : 0,
    keep = Math.round(lerp(n, 6, h.on ? low : 1));
  oval(g, 1372, 3, 36, 6, '#0B101A44');
  for (let i = 0; i < keep; i++) pallet(g, 1346 + ((i % 3) - 1) * 1.5, -i * 14.5, 52);
  if (h.on && h.k > 0 && h.st === 'strong') {
    const m = n - 6;
    for (let i = 0; i < m; i++) {
      const t = clamp(h.k * 1.5 - i * 0.07, 0, 1);
      if (t <= 0) {
        if (i >= keep - 6) continue;
      }
      const y0 = -(n - 1 - i) * 14.5,
        x = lerp(1346, 1284, ease(t)),
        y = lerp(y0, -(i > 5 ? 5 : i) * 14.5, ease(t)) - Math.sin(t * Math.PI) * 26;
      if (t > 0 && i < 6) pallet(g, x, y, 52);
    }
  }
  if (h.st === 'medium') {
    const s = h.k;
    g.save();
    g.translate(1426, -196);
    g.scale(s, s);
    line(g, 5, '#4B5663', 16, -6, 0, 0);
    oval(g, 0, 0, 21, 21, '#F26B21');
    oval(g, 0, 0, 17, 17, '#BFD6DE');
    oval(g, -4, -5, 8, 7, '#E6F1F4');
    box(g, -10, 4, 20, 4, '#8A9AA5');
    oval(g, 6, 3, 2.5, 5, '#D5DF45');
    g.restore();
  }
  if (h.st === 'weak') pap(h, () => paper(g, 1372, -112, 44, 30, -0.05, 'للسائق:|انتبه', { fs: 10 }), g, 1372, -112);
}
/* ---------- 2: الرافعة ---------- */
function drawLift(g, L) {
  const d = L.d || 1;
  g.save();
  g.translate(L.x, L.y || 22);
  oval(g, 10, 1, 86, 8, '#0B101A55');
  g.scale(d, 1);
  g.translate(0, Math.sin(clk * 26) * (L.run ? 0.7 : 0));
  if (L.tilt) g.rotate(L.tilt);
  const wh = (x, r) => {
    oval(g, x, -r, r, r, '#1D2127');
    oval(g, x, -r, r * 0.62, r * 0.62, '#C9CDD0');
    oval(g, x, -r, r * 0.5, r * 0.5, '#8E959B');
    for (let i = 0; i < 4; i++) {
      const a = (L.roll || 0) / r + (i * TAU) / 4;
      oval(g, x + Math.cos(a) * r * 0.32, -r + Math.sin(a) * r * 0.32, 1.5, 1.5, '#40474E');
    }
  };
  /* عمود الرفع خلف */
  const fh = L.fork;
  box(g, 47, -150 - Math.max(0, fh - 100) * 0.4, 6, 146 + Math.max(0, fh - 100) * 0.4, '#2A323B');
  line(g, 6, '#2A323B', -46, -64, -38, -128);
  poly(g, '#F2A20C', -64, -20, -67, -52, -60, -64, -46, -69, -16, -69, -12, -20);
  poly(g, '#CC8400', -64, -20, -67, -52, -60, -64, -50, -67, -50, -20);
  g.save();
  g.beginPath();
  g.moveTo(-66, -34);
  g.lineTo(-14, -34);
  g.lineTo(-12, -20);
  g.lineTo(-64, -20);
  g.closePath();
  g.clip();
  box(g, -70, -36, 60, 18, '#FFC21A');
  for (let i = 0; i < 6; i++) poly(g, '#20242B', -70 + i * 13, -18, -63 + i * 13, -36, -56.5 + i * 13, -36, -63.5 + i * 13, -18);
  g.restore();
  box(g, -16, -30, 56, 12, '#3A434D');
  poly(g, '#F2A20C', 10, -50, 38, -50, 42, -18, -6, -18, -6, -30, 8, -30);
  poly(g, '#FFC247', 10, -50, 38, -50, 38.5, -46, 9.5, -46);
  rr(g, -44, -77, 30, 9, 3, '#2A2F36');
  rr(g, -48, -104, 9, 34, 4, '#2A2F36');
  if (L.man) {
    const m = L.man;
    g.save();
    m.x = -22;
    m.y = -1;
    m.d = 1;
    m.tx = -22;
    g.scale(0.94, 0.94);
    drawMan(g, m);
    g.restore();
  }
  line(g, 4, '#2A323B', 22, -52, 14, -78);
  line(g, 4.5, '#15181C', 7, -84, 20, -77);
  line(g, 6, '#38424D', 32, -50, 18, -130);
  rr(g, -46, -136, 72, 8, 3, '#38424D');
  for (let i = 0; i < 4; i++) line(g, 2.5, '#38424D', -34 + i * 16, -130, -30 + i * 16, -129);
  oval(g, -34, -139, 5, 5, L.run ? (Math.sin(clk * 9) > 0 ? '#FFB13B' : '#C85A14') : '#A14A12');
  box(g, 55, -152 - Math.max(0, fh - 100) * 0.4, 6, 148 + Math.max(0, fh - 100) * 0.4, '#46525E');
  box(g, 44, -152 - Math.max(0, fh - 100) * 0.4, 20, 6, '#2A323B');
  box(g, 58, -fh - 32, 9, 36, '#1F252C');
  box(g, 56, -fh - 26, 16, 5, '#2A323B');
  box(g, 64, -fh - 30, 6, 34, '#6C7884');
  poly(g, '#6C7884', 62, -fh - 5.5, 120, -fh - 2.5, 124, -fh + 1, 120, -fh + 3, 62, -fh + 5.5);
  poly(g, '#C3CDD5', 62, -fh - 5.5, 120, -fh - 2.5, 124, -fh + 1, 62, -fh - 1.5);
  if (L.tape)
    for (let i = 0; i < 5; i++)
      poly(g, i % 2 ? '#E23D2E' : '#FDFBF2', 70 + i * 9, -fh - 5.2, 79 + i * 9, -fh - 4.8, 79 + i * 9, -fh + 4.6, 70 + i * 9, -fh + 5);
  if (L.load) {
    carton(g, 66, -fh - 3, 50, 44, 2, { lab: 1 });
    carton(g, 70, -fh - 47, 38, 28, 0);
  }
  wh(-44, 13);
  wh(24, 17);
  g.restore();
}
/* ---------- 3: البرميل والزيت ---------- */
const oilP = P2('M-46 2C-50-7-30-12-14-10C-2-15 20-14 30-9C46-10 52 0 40 5C30 12 8 9-4 12C-24 13-42 11-46 2Z');
function drawDrum(g) {
  const h = HZ.drum,
    B = ['#A33A2C', '#7C271D', '#C9604F'];
  if (!h.on) {
    drumAt(g, 1090, 8, B, { haz: 1 });
    return;
  }
  const st = h.st === 'strong' ? h.k : 0,
    mv = ease(clamp(st * 2, 0, 1)),
    cl = clamp(st * 2 - 1, 0, 1);
  /* البقعة */
  if (cl < 1) {
    g.save();
    g.translate(1034, WALK + 4);
    g.scale(1.05 * (1 - cl * 0.5), 1 - cl * 0.4);
    g.globalAlpha = 1 - cl;
    g.fillStyle = '#15161B';
    g.fill(oilP);
    g.save();
    g.clip(oilP);
    const q = g.createLinearGradient(-40, -10, 40, 10);
    q.addColorStop(0, '#6A4C8C00');
    q.addColorStop(0.35, '#5E7FB455');
    q.addColorStop(0.5, '#69B39A66');
    q.addColorStop(0.65, '#D5B25A55');
    q.addColorStop(1, '#B4577A00');
    g.fillStyle = q;
    g.fillRect(-60, -20, 120, 40);
    oval(g, -12, -4, 17, 2, '#FFFFFF55', -0.1);
    oval(g, 18, 0, 9, 1.4, '#FFFFFF44');
    g.restore();
    if (h.st === 'medium') {
      const rn = rnd(5);
      for (let i = 0; i < 130 * h.k; i++)
        oval(g, -46 + rn() * 92, -10 + rn() * 20, 1.5 + rn() * 2.5, 1 + rn(), rn() < 0.5 ? '#D7B07A' : '#B98D57');
    }
    g.restore();
  }
  if (h.st === 'strong') {
    rr(g, 1096, -2 + 8, 52, 7, 3, '#30363E');
  }
  const dx = lerp(1090, 1122, mv);
  drumAt(g, dx, lerp(12, 8, mv) + (mv > 0 && mv < 1 ? -3 : 0), B, { haz: 1, r: lerp(-0.09, 0, mv) + Math.sin(mv * Math.PI) * 0.16 });
  if (st === 0 && h.st !== 'strong') {
    g.fillStyle = '#15161B';
    g.fill(P2('M1076-24C1072-14 1073-2 1070 8C1066 24 1060 34 1052 42L1064 44C1072 30 1078 14 1079-24Z'));
    const t = (clk * 0.9) % 1;
    oval(g, 1072 - t * 3, -20 + t * t * 50, 2.2, 3.2, '#15161B');
  }
  if (h.st === 'medium' && h.k > 0.4) {
    const s = out3(clamp((h.k - 0.4) / 0.6, 0, 1));
    for (const x of [988, 1078]) {
      box(g, x - 3, WALK + 34 - 34 * s, 6, 34 * s, '#F26B21');
      rr(g, x - 9, WALK + 30, 18, 5, 2, '#3A434D');
    }
    if (s > 0.6) {
      box(g, 988, WALK + 6, 90 * ((s - 0.6) / 0.4), 9, '#FFC21A');
      for (let i = 0; i < 6 * ((s - 0.6) / 0.4); i++)
        poly(g, '#20242B', 990 + i * 15, WALK + 15, 995 + i * 15, WALK + 6, 1002 + i * 15, WALK + 6, 997 + i * 15, WALK + 15);
    }
  }
  if (h.st === 'weak') pap(h, () => wet(g, 966, WALK + 34, 'أرض زلقة'), g, 966, WALK + 34);
}
/* ---------- 4: الصندوق والقط ---------- */
function drawBoxTop(g) {
  const h = HZ.box,
    b = h.b;
  if (!h.on) {
    carton(g, 900, -336, 58, 48, 2, { up: 1 });
    return;
  }
  if (h.st === 'medium') {
    const s = h.k;
    box(g, 962, -336 - 44 * s, 5, 44 * s + 4, '#FFC21A');
    for (let i = 0; i < 3; i++) box(g, 966, -336 - 44 * s + i * 15 * s, 0, 3, '#FFC21A');
    for (const y of [-370, -352]) box(g, 880, -336 + (y + 336) * s, 84, 3.5, '#FFC21A');
  }
  if (b.hide) return;
  g.save();
  g.translate(b.x, b.y);
  g.rotate(b.a);
  carton(g, -29, 0, 58, 48, 2, { up: 1, t: '' });
  g.restore();
}
function drawHelms(g) {
  const h = HZ.box;
  if (h.st !== 'weak') return;
  const s = h.k;
  g.save();
  g.translate(872, 30);
  g.scale(s, s);
  for (const [x, y] of [
    [-20, -26],
    [2, -28],
    [20, -25],
    [-8, -38],
    [12, -39],
  ]) {
    g.save();
    g.translate(x, y);
    g.scale(0.42, 0.42);
    g.fillStyle = '#FFC21A';
    g.fill(DOME);
    g.fillStyle = '#D99500';
    g.fill(DOMES);
    g.fillStyle = '#FFC21A';
    g.fill(BRIM);
    g.restore();
  }
  carton(g, -34, 0, 68, 26, 1, { t: 'خوذ', fs: 13 });
  g.restore();
}
const cat = { x: 870, y: -336, d: 1, st: 'sleep', k: 0, tail: sp(0, 40, 4), eye: 0, paw: 0, walk: 0, tx: 870 };
function catTick(dt) {
  spring(cat.tail, dt);
  cat.tail.t = Math.sin(clk * 1.3) * 0.4;
  const dx = cat.tx - cat.x;
  if (Math.abs(dx) > 1) {
    cat.x += Math.sign(dx) * Math.min(Math.abs(dx), 46 * dt);
    cat.d = Math.sign(dx);
    cat.walk += dt * 9;
    cat.mv = 1;
  } else cat.mv = 0;
}
function drawCat(g) {
  const O = '#E08A3C',
    Od = '#BC6A24',
    Ol = '#F4C08A',
    k = cat;
  g.save();
  g.translate(k.x, k.y);
  g.scale(k.d, 1);
  g.lineCap = 'round';
  if (k.st === 'sleep') {
    const b = Math.sin(clk * 1.7) * 0.8;
    g.strokeStyle = Od;
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-20, -6);
    g.quadraticCurveTo(-30, 2, -6, -2);
    g.lineTo(12, -2);
    g.stroke();
    oval(g, -2, -11 - b * 0.5, 23, 11.5 + b * 0.5, O);
    for (const x of [-14, -6, 2]) line(g, 2.5, Od, x, -21, x + 2, -14);
    oval(g, 16, -10, 10, 8.5, O);
    poly(g, O, 9, -16, 10, -24, 16, -18);
    poly(g, O, 18, -18, 24, -22, 25, -14);
    line(g, 1.5, '#4A2A12', 12, -9, 16, -8);
    line(g, 1.5, '#4A2A12', 20, -8, 23, -9);
    g.restore();
    return;
  }
  const w = Math.sin(k.walk) * k.mv,
    sit = k.st === 'sit' ? 1 : 0;
  g.strokeStyle = Od;
  g.lineWidth = 5.5;
  g.beginPath();
  g.moveTo(-18, sit ? -8 : -18);
  g.quadraticCurveTo(-34, -20 - k.tail.v * 8, -30 - k.tail.v * 4, -38);
  g.stroke();
  if (sit) {
    oval(g, -6, -12, 14, 13, O);
    oval(g, 3, -19, 10, 14, O, 0.2);
    box(g, 5, -14, 5, 14, O);
    box(g, 0, -12, 5, 12, Od);
    oval(g, 5, -12, 6, 8, Ol);
  } else {
    g.lineWidth = 5.5;
    for (const [x, s, q] of [
      [-13, 1, Od],
      [9, -1, Od],
      [-9, -1, O],
      [13, 1, O],
    ]) {
      g.strokeStyle = q;
      g.beginPath();
      g.moveTo(x, -15);
      g.lineTo(x + w * s * 6, -1);
      g.stroke();
    }
    oval(g, 0, -19, 20, 8.5, O);
    oval(g, 2, -14.5, 14, 4, Ol);
    for (const x of [-9, -2, 5]) line(g, 2.5, Od, x, -27, x + 1, -20);
  }
  if (k.paw) line(g, 5.5, O, sit ? 8 : 14, -22, sit ? 22 + k.paw * 10 : 28 + k.paw * 8, -24 - k.paw * 6);
  const hx = sit ? 8 : 20,
    hy = sit ? -37 : -29;
  oval(g, hx, hy, 11, 9.5, O);
  poly(g, O, hx - 10, hy - 4, hx - 9, hy - 15, hx - 1, hy - 8);
  poly(g, O, hx + 2, hy - 8, hx + 9, hy - 15, hx + 10, hy - 3);
  poly(g, Ol, hx - 8, hy - 6, hx - 7.5, hy - 12, hx - 3, hy - 8);
  oval(g, hx + 4, hy + 3.5, 5.5, 4, Ol);
  for (const x of [-3, 0, 3]) line(g, 1.8, Od, hx + x, hy - 9, hx + x, hy - 5.5);
  const bl = clk % 4 < 0.12;
  for (const x of [-3.5, 5]) {
    if (bl) line(g, 1.5, '#4A2A12', hx + x - 2, hy - 1, hx + x + 2, hy - 1);
    else {
      oval(g, hx + x, hy - 1, 2.5, 2.8, '#CFE36B');
      oval(g, hx + x + 0.6, hy - 1, 0.9, 2.5, '#16130F');
    }
  }
  oval(g, hx + 5, hy + 2, 1.5, 1, '#B5564A');
  g.restore();
}
/* ---------- 5: السلم ---------- */
function ladderAt(g, o = {}) {
  const n = 11,
    x0 = o.x || 694,
    y0 = 8,
    x1 = x0 - 46,
    y1 = -338,
    q = o.col || ['#B98A54', '#8A6236', '#D9AE7A'];
  g.save();
  g.lineCap = 'round';
  if (o.lie) {
    g.translate(o.lx, o.ly);
    g.rotate(o.a);
  }
  const at = (t, s) => [lerp(x0, x1, t) + s * lerp(15, 12, t), lerp(y0, y1, t)];
  for (let i = 1; i <= n; i++) {
    const t = (i - 0.4) / n,
      [a, b] = at(t, -1),
      [e] = at(t, 1);
    if (o.bad && i === 3) {
      line(g, 4.5, q[1], a, b, a + 10, b + 3);
      line(g, 4.5, q[1], e, b, e - 9, b + 7);
      poly(g, '#F0D3A4', a + 9, b, a + 15, b + 4, a + 10, b + 6);
      poly(g, '#F0D3A4', e - 8, b + 4, e - 14, b + 9, e - 9, b + 10);
      if (o.rope) {
        g.strokeStyle = '#E8DDC2';
        g.lineWidth = 2.2;
        for (let j = 0; j < 4; j++) {
          g.beginPath();
          g.moveTo(a + 6 + j * 4, b - 4);
          g.lineTo(a + 9 + j * 4, b + 10);
          g.stroke();
        }
      }
    } else {
      line(g, 4.5, q[1], a, b + 1, e, b + 1);
      line(g, 2.5, q[2], a, b - 0.5, e, b - 0.5);
    }
  }
  for (const s of [-1, 1]) {
    const [a, b] = at(0, s),
      [e, f] = at(1, s);
    line(g, 6.5, q[1], a + 1, b, e + 1, f);
    line(g, 4.5, q[0], a, b, e, f);
  }
  g.restore();
}
const NEWL = ['#E9C22A', '#B8920F', '#FFE27A'];
function drawLadder(g) {
  const h = HZ.ladder;
  if (!h.on) {
    ladderAt(g, {});
    return;
  }
  if (h.st === 'strong') {
    const t = h.k;
    if (t < 0.5) {
      const k = ease(t * 2);
      g.save();
      g.globalAlpha = 1 - clamp((t - 0.42) / 0.08, 0, 1);
      g.translate(k * 30, 0);
      ladderAt(g, { bad: 1 });
      g.restore();
    } else {
      const k = out3((t - 0.5) * 2);
      g.save();
      g.translate((1 - k) * 46, 0);
      g.globalAlpha = clamp((t - 0.5) * 8, 0, 1);
      ladderAt(g, { col: NEWL });
      g.restore();
    }
    if (t > 0.5) {
      g.save();
      g.globalAlpha = clamp((t - 0.5) * 8, 0, 1);
      g.translate(1010 - 330, -6);
      g.restore();
    }
    return;
  }
  ladderAt(g, { bad: 1, rope: h.st === 'weak' && h.fix === 1 && h.k > 0.5 });
  if (h.st === 'weak' && h.fix === 2) pap(h, () => paper(g, 680, -124, 48, 28, 0.06, 'انتبه|للدرجة 3', { fs: 10 }), g, 680, -124);
}
/* ---------- 6: السلك والمروحة ---------- */
function fan(g, x, y, sp = 1) {
  g.save();
  g.translate(x, y);
  oval(g, 0, 1, 24, 4.5, '#0B101A44');
  rr(g, -17, -5, 34, 6, 3, '#2D343D');
  box(g, -2.5, -26, 5, 24, '#3E4853');
  oval(g, 0, -46, 27, 27, '#2D343D');
  oval(g, 0, -46, 24, 24, '#8E9AA6');
  g.save();
  g.translate(0, -46);
  g.rotate(clk * 11 * sp);
  for (let i = 0; i < 4; i++) {
    g.rotate(TAU / 4);
    g.fillStyle = '#D7DEE4';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(12, -19, 19, -7);
    g.quadraticCurveTo(12, 1, 0, 0);
    g.fill();
  }
  g.restore();
  g.strokeStyle = '#2D343D';
  g.lineWidth = 1.3;
  for (const r of [8, 14, 20]) {
    g.beginPath();
    g.arc(0, -46, r, 0, TAU);
    g.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    line(g, 1.3, '#2D343D', Math.cos(a) * 6, -46 + Math.sin(a) * 6, Math.cos(a) * 24, -46 + Math.sin(a) * 24);
  }
  oval(g, 0, -46, 5, 5, '#F26B21');
  g.restore();
}
const socket = (g) => {
  rr(g, 655, -66, 20, 24, 3, '#E5E9EC');
  oval(g, 662, -54, 2, 2, '#20242B');
  oval(g, 668, -54, 2, 2, '#20242B');
};
const CBL = P2('M665-50C664-30 660-8 646 6C628 16 616 14 604 22C590 30 600 40 580 44C560 48 566 62 546 68C530 74 520 80 512 84');
function drawCable(g) {
  const h = HZ.cable;
  socket(g);
  const ok = !h.on || h.st === 'strong';
  if (ok) {
    const k = h.on ? h.k : 1;
    if (h.on && k < 0.5) {
      g.save();
      g.globalAlpha = 1 - k * 2;
      g.strokeStyle = '#E0492B';
      g.lineWidth = 4;
      g.stroke(CBL);
      g.restore();
    } else {
      g.save();
      g.globalAlpha = h.on ? (k - 0.5) * 2 : 1;
      g.strokeStyle = '#2B3138';
      g.lineWidth = 3.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(665, -50);
      g.lineTo(665, -24);
      g.lineTo(640, -24);
      g.lineTo(634, -14);
      g.stroke();
      for (const [x, y] of [
        [665, -36],
        [652, -24],
      ])
        box(g, x - 3, y - 3, 6, 6, '#8D98A3');
      g.restore();
    }
    return;
  }
  g.save();
  g.lineCap = 'round';
  g.translate(0, 3);
  g.strokeStyle = '#0B101A44';
  g.lineWidth = 5;
  g.stroke(CBL);
  g.translate(0, -3);
  g.strokeStyle = '#E0492B';
  g.lineWidth = 4.5;
  g.stroke(CBL);
  g.strokeStyle = '#FF8A66';
  g.lineWidth = 1.3;
  g.stroke(CBL);
  g.restore();
  if (h.st === 'weak') {
    oval(g, 583, 43, 11, 4.5, '#15181C', -0.35);
  } else if (h.st !== 'medium') {
    oval(g, 583, 43, 9, 4, '#A7A69F', -0.35);
    for (let i = 0; i < 4; i++) line(g, 1.5, i % 2 ? '#E8A33C' : '#C9782A', 576 + i, 45 - i * 0.6, 591 - i, 39 + i);
    if ((clk * 1.3) % 1 < 0.12)
      for (let i = 0; i < 4; i++) {
        const a = Math.random() * TAU;
        line(g, 1.8, '#CFF1FF', 583, 41, 583 + Math.cos(a) * 13, 41 + Math.sin(a) * 13);
      }
  }
  if (h.st === 'medium') {
    const k = out3(h.k);
    g.save();
    g.translate(580, 44);
    poly(g, '#1D2127', -30, 34 * k, -14, -24 * k, 16, -24 * k, 4, 34 * k);
    for (let i = 0; i < 4; i++)
      poly(
        g,
        '#FFC21A',
        -25 + i * 3.7,
        (26 - i * 15) * k,
        -21.5 + i * 3.7,
        (15 - i * 15) * k,
        10 + i * 3.7,
        (15 - i * 15) * k,
        7 + i * 3.5,
        (26 - i * 15) * k,
      );
    g.restore();
  }
}
function drawFan(g) {
  const h = HZ.cable,
    ok = !h.on || h.st === 'strong',
    k = h.on ? h.k : 1;
  if (ok && k > 0.5) fan(g, 632, 12, 1);
  else fan(g, 506 + (ok ? k * 2 * 60 : 0), 90 - (ok ? k * 2 * 40 : 0), ok ? 0 : 1);
}
/* ---------- 7: الدفاية ---------- */
function drawHeat(g) {
  const h = HZ.heater,
    ok = !h.on || h.st === 'strong',
    k = h.on ? h.k : 1,
    x = ok ? lerp(306, 246, ease(k)) : 306,
    hot = ok ? 1 - k : 1;
  carton(g, 328, 2, 48, 42, h.burnt ? 3 : 0, { up: 1 });
  if (h.burnt) {
    box(g, 328, -40, 48, 42, '#1B1816B8');
    poly(g, '#1B1816', 331, -40, 369, -40, 364, -54, 356, -46, 349, -60, 340, -48, 334, -56);
  } else carton(g, 331, -40, 38, 30, 3);
  if (h.fire > 0) {
    fireAt(g, 340, -30, h.fire);
  }
  g.save();
  g.translate(x, 10);
  oval(g, 0, 1, 22, 4, '#0B101A44');
  line(g, 4, '#59636E', -13, 0, -10, -8);
  line(g, 4, '#59636E', 13, 0, 10, -8);
  rr(g, -19, -50, 38, 44, 5, '#C9CFD4');
  rr(g, -19, -50, 38, 6, 3, '#E8ECEF');
  rr(g, -14, -41, 28, 29, 2, '#2B2422');
  for (let i = 0; i < 3; i++) {
    const y = -36 + i * 9,
      q = 0.75 + 0.25 * Math.sin(clk * 5 + i);
    rr(g, -12, y, 24, 4, 2, mixC('#4A3A36', '#FF7A2E', hot * q));
    if (hot > 0.3) {
      rr(g, -10, y + 1, 20, 1.5, 1, mixC('#4A3A36', '#FFD9A0', hot * q));
    }
  }
  g.strokeStyle = '#9AA4AD';
  g.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(-12 + i * 4.8, -41);
    g.lineTo(-12 + i * 4.8, -12);
    g.stroke();
  }
  oval(g, 13, -47, 1.6, 1.6, hot > 0.4 ? '#FF3B2E' : '#5E6974');
  g.restore();
  if (h.st === 'weak' && h.fix === 1) {
    const s = out3(h.k);
    g.save();
    g.translate(272, 14);
    g.scale(s, s);
    extAt(g, 0, 0);
    g.restore();
  }
  if (h.st === 'weak' && h.fix === 2) pap(h, () => paper(g, 302, -104, 52, 32, -0.04, 'أطفئها بعد|الاستخدام', { fs: 10 }), g, 302, -104);
}
const extAt = (g, x, y) => {
  rr(g, x - 7, y - 34, 14, 32, 5, '#D13B2E');
  rr(g, x - 7, y - 34, 5, 32, 4, '#E8695C');
  box(g, x - 3, y - 40, 6, 7, '#2A2F36');
  line(g, 2.5, '#2A2F36', x + 1, y - 39, x + 10, y - 36);
  line(g, 2, '#2A2F36', x + 3, y - 38, x + 9, y - 22);
  box(g, x - 5, y - 22, 10, 8, '#F6EFDD');
};
function fireAt(g, x, y, k) {
  for (let i = 0; i < 7; i++) {
    const t = (clk * 1.7 + i * 0.37) % 1,
      s = (1 - t) * k,
      a = x + Math.sin(i * 7.3 + clk * 3) * 17;
    g.fillStyle = i % 2 ? '#FFB52E' : '#F2611F';
    g.globalAlpha = 0.9;
    g.beginPath();
    g.moveTo(a - 11 * s, y + 4 - t * 24 * k);
    g.quadraticCurveTo(a - 13 * s, y - 14 - t * 36 * k, a + Math.sin(clk * 9 + i) * 4, y - 36 * s - t * 42 * k);
    g.quadraticCurveTo(a + 13 * s, y - 14 - t * 36 * k, a + 11 * s, y + 4 - t * 24 * k);
    g.fill();
  }
  g.globalAlpha = 1;
}
/* ---------- 8: المخرج ---------- */
const RUNM = P2('M130-231l8 2 5 5-2 2-5-3-2 6 5 4v7h-3v-5l-6-4-3 5-6 2-1-3 5-2 4-10-4 1-2 5-3-1 2-7z'),
  exitSign = (g) => {
    rr(g, 58, -244, 94, 36, 4, '#17A262');
    txt(g, 'مخرج', 88, -218, '800 23px ' + F1, '#F4FFF8', 'center', 50);
    oval(g, 133, -236, 3.5, 3.5, '#F4FFF8');
    g.fill(RUNM);
  };
function drawExit(g) {
  const h = HZ.exit;
  exitSign(g);
  if (exitV > 0) {
    const k = exitV;
    g.save();
    g.beginPath();
    g.rect(61, -189, 88, 189);
    g.clip();
    const q = g.createLinearGradient(0, -189, 0, 0);
    q.addColorStop(0, '#BFE3F5');
    q.addColorStop(1, '#FFF3D2');
    g.fillStyle = q;
    g.fillRect(61, -189, 88, 189);
    for (const m of [0, 1]) {
      const w = 43 * (1 - k * 0.86);
      box(g, m ? 149 - w : 61, -189, w, 189, '#2A6E52');
      box(g, m ? 149 - w : 61 + w - 3, -189, 3, 189, '#1D5640');
    }
    g.restore();
  }
  if (!h.on) return neat(g, 1);
  if (h.st === 'strong') {
    const k = h.k;
    if (k < 1) {
      g.save();
      g.translate(-ease(k) * 96, 0);
      g.globalAlpha = 1;
      mess(g);
      g.restore();
    } else neat(g, 1);
    return;
  }
  mess(g);
  if (h.st === 'weak' && h.fix === 1) {
    const s = out3(h.k);
    g.save();
    g.translate(206, -206);
    g.scale(s, s);
    rr(g, -48, -15, 96, 30, 3, '#17A262');
    txt(g, 'المخرج الآخر', -8, 5, '700 12.500px ' + F1, '#F4FFF8', 'center', 72);
    poly(g, '#F4FFF8', 42, 0, 32, -7, 32, 7);
    g.restore();
  }
  if (h.st === 'weak' && h.fix === 2) pap(h, () => paper(g, 104, -66, 64, 32, 0.05, 'ممنوع وضع|أي شيء هنا', { fs: 10.5 }), g, 104, -66);
}
let exitV = 0;
const neat = (g) => {
  oval(g, 2, 4, 34, 5, '#0B101A44');
  for (let i = 0; i < 6; i++) pallet(g, -24 + (i % 2), 4 - i * 14.5, 52);
};
function mess(g) {
  oval(g, 108, 8, 62, 7, '#0B101A44');
  for (const [x, a] of [
    [72, -0.16],
    [84, -0.1],
  ]) {
    g.save();
    g.translate(x, 6);
    g.rotate(a);
    for (let i = 0; i < 6; i++) box(g, 0, -118 + i * 20, 70, 13, i % 2 ? '#B98A54' : '#A87A45');
    for (const k of [0, 30, 60]) box(g, k, -120, 9, 120, '#8A6236');
    g.restore();
  }
  pallet(g, 66, 12, 88);
  carton(g, 72, -3, 40, 36, 1);
  carton(g, 114, -3, 36, 28, 3);
  pallet(g, 60, 26, 88);
}
/* ---------- الباب والسماء ---------- */
const shut = { v: 0 },
  SKY = [
    [0, '#0A1530', '#16264A'],
    [0.55, '#1A2C58', '#4A4F7E'],
    [0.85, '#4F6CA0', '#E8946A'],
    [1, '#7FB4DC', '#FBD9A0'],
    [1.5, '#8CC6EA', '#DCEBEF'],
    [2, '#C8586A', '#FFB25E'],
  ];
const skyAt = (t) => {
  let i = 0;
  while (i < SKY.length - 2 && t > SKY[i + 1][0]) i++;
  const A = SKY[i],
    B = SKY[i + 1],
    k = clamp((t - A[0]) / (B[0] - A[0]), 0, 1);
  return [mixC(A[1], B[1], k), mixC(A[2], B[2], k)];
};
let sky = 0;
function drawSky(g) {
  const s = skyAt(sky),
    L = UX(-40),
    R = UX(W + 40);
  let q = g.createLinearGradient(0, -460, 0, -60);
  q.addColorStop(0, s[0]);
  q.addColorStop(1, s[1]);
  g.fillStyle = q;
  g.fillRect(L, -470, R - L, 470);
  if (sky < 0.8) {
    g.globalAlpha = 1 - sky / 0.8;
    const mx = WW * 0.62;
    oval(g, mx, -425, 15, 15, '#F4F1DC');
    oval(g, mx - 7, -428, 13, 13, s[0]);
    for (let i = 0; i < 40; i++) {
      const x = (i * 137.3) % WW,
        y = -450 + ((i * 31) % 50);
      box(g, x, y, 1.8, 1.8, '#FFFFFF');
    }
    g.globalAlpha = 1;
  }
  if (sky > 1.6) {
    oval(g, DX + 12, -96, 46, 46, '#FFE3A6');
    oval(g, DX + 12, -96, 64, 64, '#FFE3A644');
  }
  /* الساحة خلف الباب */
  g.save();
  g.beginPath();
  g.rect(DOORX[0], -240, DOORX[1] - DOORX[0], 244);
  g.clip();
  g.translate(RX, 0);
  const n = sky > 1.6 ? '#7A4A5E' : '#7E9BB0',
    f = sky > 1.6 ? '#5E3A50' : '#64859C';
  g.fillStyle = n;
  for (const [x, w, h] of [
    [1440, 30, 70],
    [1474, 22, 96],
    [1500, 36, 58],
    [1540, 26, 84],
    [1568, 34, 66],
  ])
    g.fillRect(x, -40 - h, w, h);
  g.fill(P2('M1486-136v-54h9v54zM1484-190h13v-5h-13zM1486-195q4.500-20 9 0z'));
  g.fillStyle = f;
  g.fillRect(1440, -56, 160, 20);
  box(g, 1440, -40, 160, 44, sky > 1.6 ? '#A8705E' : '#A9ADA6');
  g.strokeStyle = sky > 1.6 ? '#4A2E40' : '#4F6F58';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(1570, -34);
  g.quadraticCurveTo(1574, -80, 1568, -122);
  g.stroke();
  for (const a of [-160, -125, -90, -55, -20]) {
    const r = rad(a);
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(1568, -122);
    g.quadraticCurveTo(1568 + Math.cos(r) * 24, -134 + Math.sin(r) * 18, 1568 + Math.cos(r) * 42, -112 + Math.sin(r) * 10);
    g.stroke();
  }
  g.restore();
}
function drawShutter(g) {
  const y = -236 * shut.v,
    h = 236 * (1 - shut.v);
  g.save();
  g.beginPath();
  g.rect(DOORX[0], -236, DOORX[1] - DOORX[0], Math.max(0, h));
  g.clip();
  box(g, DOORX[0], -236, 160, 240, '#93A0AC');
  for (let i = 0; i < 20; i++) {
    const a = -h + 0 + i * 14 - (236 - h) * 0 - 236 + h + (h - 236);
    const yy = -(i + 1) * 14 + -236 * shut.v;
    box(g, DOORX[0], yy, 160, 2.5, '#6E7B88');
    box(g, DOORX[0], yy + 3, 160, 2, '#B3BDC7');
  }
  g.restore();
  if (h > 4) {
    box(g, DOORX[0], -236 + h - 9, DOORX[1] - DOORX[0], 9, '#FFC21A');
    for (let i = 0; i < 10; i++)
      poly(
        g,
        '#20242B',
        DOORX[0] + i * 16,
        -236 + h,
        DOORX[0] + 6 + i * 16,
        -236 + h - 9,
        DOORX[0] + 13 + i * 16,
        -236 + h - 9,
        DOORX[0] + 7 + i * 16,
        -236 + h,
      );
  }
}
/* ---------- اللمبات واللوحة ---------- */
function drawLamps(g) {
  LAMPX.forEach((x, i) => {
    const L = lamps[i];
    g.save();
    g.translate(x, -474);
    g.rotate(L.a.v);
    line(g, 3, '#20262E', 0, 0, 0, 40);
    poly(g, '#3C4753', -10, 40, 10, 40, 34, 66, -34, 66);
    poly(g, '#59677A', -10, 40, -2, 40, -14, 66, -34, 66);
    oval(g, 0, 66, 34, 5.5, L.on > 0.1 ? mixC('#5C6670', '#FFF8DC', L.on) : '#5C6670');
    g.restore();
  });
}
/* لوحة الأيام: عداد أخضر للأيام السليمة، وأحمر لأيام الحوادث */
const board = { a: 0, b: 0, row: 0, k: sp(1, 140, 13) };
function drawBoard(g) {
  const x = 1619 + RX,
    y = -226,
    w = 136,
    h = 118;
  rr(g, x - 4, y - 4, w + 8, h + 8, 6, '#2A323B');
  [
    ['#1F7A52', '#2A9266', tl('أيام', 'Safe'), tl('بلا حوادث', 'days'), board.a, '#FFD75A'],
    ['#8E2A20', '#A93A2E', tl('أيام', 'Accident'), tl('بحوادث', 'days'), board.b, '#FFB4A6'],
  ].forEach(([c0, c1, t1, t2, n, f], i) => {
    const q = y + i * (h / 2 + 1),
      e = h / 2 - 1;
    rr(g, x, q, w, e, 4, c0);
    rr(g, x + 3, q + 3, w - 6, e - 6, 3, c1);
    txt(g, t1, x + 94, q + 24, '700 15px ' + F1, '#F4FFF8', 'center', 76);
    txt(g, t2, x + 94, q + 43, '700 15px ' + F1, '#F4FFF8', 'center', 76);
    rr(g, x + 8, q + 7, 46, e - 14, 4, '#14181D');
    g.save();
    g.translate(x + 31, q + e / 2);
    g.scale(1, board.row === i ? Math.max(0.05, Math.abs(board.k.v)) : 1);
    txt(g, String(n), 0, 11.5, '800 ' + (n > 99 ? 22 : n > 9 ? 30 : 34) + 'px ' + F1, f);
    g.restore();
    box(g, x + 8, q + e / 2 - 0.7, 46, 1.4, '#000');
  });
}
