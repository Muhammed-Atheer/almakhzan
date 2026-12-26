/* ========== صور التعليمات: مشهد قصير يعيد نفسه، مرة خطأ ومرة صح ========== */
const VG = {};
/* الأرض عند y=0، والعرض من -165 إلى 165، والارتفاع 206 */
const vOnce = (v, k, f) => {
    if (!v.f[k]) {
      v.f[k] = 1;
      f();
    }
  },
  vP = (v, o) => v.fx.push({ vx: 0, vy: 0, g: 0, r: 5, l: 0.6, a: 0, va: 0, ...o, L: o.l || 0.6 });
const vPuff = (v, x, y, col, o = {}) =>
  vP(v, {
    k: 0,
    x: x + (Math.random() - 0.5) * (o.w || 20),
    y: y + (Math.random() - 0.5) * (o.h || 10),
    vx: (Math.random() - 0.5) * 20 + (o.vx || 0),
    vy: o.vy === undefined ? -24 : o.vy,
    r: (o.r || 10) * (0.7 + Math.random() * 0.6),
    col,
    al: o.al || 0.42,
    l: o.l || 1,
  });
const vBits = (v, x, y, n, cols, s = 170) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU,
      q = s * (0.4 + Math.random() * 0.7);
    vP(v, {
      k: 1,
      x,
      y,
      vx: Math.cos(a) * q,
      vy: Math.sin(a) * q - s * 0.4,
      g: 560,
      r: 4 + Math.random() * 4,
      va: (Math.random() - 0.5) * 14,
      col: cols[i % cols.length],
      l: 0.6,
    });
  }
};
const vRing = (v, x, y, r, col) => vP(v, { k: 2, x, y, r, col, l: 0.45 }),
  vSnd = (v, s) => {
    if (mode === 'brief' && v.n === 0 && !BK.on) snd[s]();
  };
const vWalk = (m, x, s = 92, k) => {
  m.tx = x;
  m.v = s;
  if (k) {
    m.prop = PROP(k);
    m.arms = ARMS(k) || null;
  }
};
const vToss = (v, m, k, o = {}) => {
  const L = LOAD[k];
  v.fl.push({ x: m.x + m.d * 22, y: m.y - 60, vx: m.d * 118, vy: -250, a: 0, va: m.d * 6, w: L[0], h: L[1], art: L[2], ...o });
  m.prop = null;
};
const vFallF = (v, m, o = {}) => {
  m.tx = m.x;
  m.stun = 2;
  m.arms = null;
  m.prop = null;
  m.mood = 'shock';
  setPose(m, 'fallF');
  m.rotT = 1.42;
  m.vz = o.v || 170;
  m.sx = m.d * (o.dx || 104);
  m.onLand = () => {
    m.sx = 0;
    setPose(m, 'lieF');
    m.mood = 'pain';
    m.stars = 2.2;
    vSnd(v, 'thud');
    for (let i = 0; i < 5; i++) vPuff(v, m.x + m.d * 20, m.y - 4, '#FFFFFF', { w: 70, r: 7, l: 0.6 });
  };
};
const vFallB = (v, m, o = {}) => {
  m.tx = m.x;
  m.stun = 2;
  m.arms = null;
  m.prop = null;
  m.mood = 'shock';
  setPose(m, 'fallB');
  m.rotT = -1.5;
  m.vz = o.v || 185;
  m.sx = -m.d * (o.dx === undefined ? 84 : o.dx);
  m.onLand = () => {
    m.sx = 0;
    setPose(m, 'lieB');
    m.mood = 'pain';
    m.stars = 2.2;
    vSnd(v, 'thud');
    for (let i = 0; i < 5; i++) vPuff(v, m.x - m.d * 20, m.y - 4, '#FFFFFF', { w: 70, r: 7, l: 0.6 });
  };
};
const vDizzy = (m) => {
  m.stun = 2;
  m.arms = null;
  m.prop = null;
  setPose(m, 'sit');
  m.mood = 'dizzy';
  m.stars = 2.6;
};
const vHappy = (m) => {
  if (m.pose !== 'thumb') {
    m.arms = null;
    setPose(m, 'thumb');
    m.mood = 'happy';
  }
};
/* صعقة: يهتز نصف ثانية ثم يقع */
const vZap = (v, m, x, y) =>
  vOnce(v, 'zap', () => {
    v.zp = { x, y, t: 0.55, m, x0: m.x };
    m.stun = 2;
    m.tx = m.x;
    m.arms = null;
    m.prop = null;
    m.mood = 'shock';
    setPose(m, 'shock');
    vSnd(v, 'spark');
  });
const vBolt = (g, x0, y0, x1, y1) => {
  for (const [w, q] of [
    [6, '#8FD8FF99'],
    [2.2, '#FFFFFF'],
  ]) {
    g.strokeStyle = q;
    g.lineWidth = w;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(x0, y0);
    const n = 6,
      dx = x1 - x0,
      dy = y1 - y0,
      L = Math.hypot(dx, dy) || 1;
    for (let i = 1; i < n; i++) {
      const j = Math.sin(clk * 90 + i * 7.3) * 11;
      g.lineTo(x0 + (dx * i) / n - (dy / L) * j, y0 + (dy * i) / n + (dx / L) * j);
    }
    g.lineTo(x1, y1);
    g.stroke();
  }
};
const vMen = (g, v) => {
  for (const m of [...v.m].sort((a, b) => a.y - b.y)) drawMan(g, m);
};
/* أثاث بسيط */
const vShelf = (g, x, y, w) => {
  for (const k of [x + 10, x + w - 14]) poly(g, '#6E4522', k, y + 6, k + 5, y + 6, k + 5, y + 20);
  box(g, x, y, w, 8, '#9A6638');
  box(g, x, y, w, 2.5, '#C58F58');
};
const vTable = (g, x, w, h = 60) => {
  box(g, x, -h, w, 8, '#9A6638');
  box(g, x, -h, w, 2.5, '#C58F58');
  for (const k of [x + 6, x + w - 13]) box(g, k, -h + 8, 7, h - 8, '#6E4522');
};
const vLad = (g, x, h, c0 = ['#FFC21A', '#C98F00']) => {
  for (const s of [1, -1]) {
    line(g, 6, s < 0 ? c0[0] : c0[1], x + s * 30, 0, x + s * 9, -h);
  }
  for (let i = 1; i * 21 < h - 6; i++) {
    const y = -i * 21,
      k = 30 - 21 * (-y / h);
    line(g, 4, c0[0], x - k, y, x - k + 17, y);
  }
  rr(g, x - 15, -h - 4, 30, 7, 2, c0[1]);
};
const vPail = (g, x, y, a = 0, c0 = '#2F6B8F') => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.strokeStyle = '#59636E';
  g.lineWidth = 2.2;
  g.beginPath();
  g.arc(0, -25, 13, Math.PI, 0);
  g.stroke();
  poly(g, c0, -14, -25, 14, -25, 10, 0, -10, 0);
  poly(g, '#0002', 4, -25, 14, -25, 10, 0, 3, 0);
  box(g, -15, -27, 30, 4, '#5A95B8');
  g.restore();
};
const vBroom = (g, x, y, a) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  line(g, 4, '#C69A62', 0, 0, 0, -104);
  poly(g, '#D8402F', -4, -6, 4, -6, 12, 4, -12, 4);
  poly(g, '#E9C76A', -12, 4, 12, 4, 15, 20, -15, 20);
  g.restore();
};
const vCandle = (g, x, y) => {
  rr(g, x - 7, y - 24, 14, 24, 2, '#F6EFDD');
  box(g, x - 7, y - 24, 4, 24, '#FFFFFF');
  line(g, 1.6, '#20242B', x, y - 24, x, y - 29);
  const k = 1 + Math.sin(clk * 13) * 0.12;
  g.fillStyle = '#FFB52E';
  g.beginPath();
  g.moveTo(x - 5, y - 31);
  g.quadraticCurveTo(x - 5, y - 39 * 1, x + Math.sin(clk * 7) * 2, y - 30 - 17 * k);
  g.quadraticCurveTo(x + 6, y - 38, x + 5, y - 31);
  g.quadraticCurveTo(x, y - 26, x - 5, y - 31);
  g.fill();
  radial(g, x, y - 36, 34, [
    [0, 'rgba(255,190,80,.42)'],
    [1, 'rgba(255,190,80,0)'],
  ]);
};
const vDrop = (v, o, dt, fl = 0) => {
  o.vy += 900 * dt;
  o.y += o.vy * dt;
  o.x += (o.vx || 0) * dt;
  o.a = (o.a || 0) + (o.va || 0) * dt;
  if (o.y >= fl && o.vy > 0) {
    o.y = fl;
    if (o.vy > 180) {
      o.vy *= -0.25;
      o.va = (o.va || 0) * 0.3;
      o.vx = (o.vx || 0) * 0.5;
      return 1;
    }
    o.vy = 0;
    o.vx = 0;
    o.va = 0;
    o.on = 1;
    o.a = Math.round(o.a / Math.PI) * Math.PI + (o.ra || 0);
  }
  return 0;
};
const VBG = [
  ['#DDE6E4', '#C2D0CD', '#A9A79E', '#8F8D84'],
  ['#F0E5CF', '#DCCBA8', '#A08C6C', '#87745A'],
  ['#D5E0EA', '#B8C8D7', '#98A3AD', '#7F8A95'],
  ['#DFE9DA', '#C2D3BA', '#97A08A', '#7E8872'],
];
/* خطوة الصورة ورسمها */
function vNew(id, ok) {
  const v = { id, ok, q: VG[id] || HWV[id], n: 0 };
  vReset(v);
  return v;
}
function vReset(v) {
  const q = v.q,
    M = typeof q.men === 'function' ? q.men(v.ok) : q.men || [];
  Object.assign(v, { t: 0, f: {}, fx: [], fl: [], zp: null });
  v.m = M.map((k) => {
    const m = Man(k[0], k[1], { d: k[2] || -1, helm: !!k[3] });
    m.ph = 0;
    m.t = 1;
    return m;
  });
  if (q.init) q.init(v, v.ok);
}
function vTick(v, dt) {
  v.t += dt;
  if (v.t > (v.q.T || 3.6)) {
    v.n++;
    vReset(v);
  }
  if (v.q.step) v.q.step(v, dt, v.ok);
  if (v.zp) {
    const z = v.zp;
    z.t -= dt;
    z.m.x = z.m.tx = z.x0 + Math.sin(clk * 80) * 4;
    if (Math.random() < dt * 30) vBits(v, z.x, z.y, 1, ['#CFF1FF', '#FFF6C8'], 150);
    if (z.t <= 0) {
      v.zp = null;
      z.m.soot = 1;
      vFallB(v, z.m, { v: 150, dx: 60 });
    }
  }
  for (const m of v.m) {
    if (m.sx) {
      m.x += m.sx * dt;
      m.tx = m.x;
    }
    updateMan(m, dt);
  }
  for (const o of v.fl) if (!o.on) vDrop(v, o, dt, o.fl || 4);
  for (const f of v.fx) {
    f.l -= dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.vy += f.g * dt;
    f.a += f.va * dt;
  }
  v.fx = v.fx.filter((f) => f.l > 0);
}
function vArt(g, v) {
  v.q.draw(g, v, v.ok);
  for (const o of v.fl) {
    g.save();
    g.translate(o.x, o.y - o.h / 2);
    g.rotate(o.a);
    o.art(g, -o.w / 2, o.h / 2);
    g.restore();
  }
  if (v.zp) {
    const z = v.zp,
      H = headAt(z.m);
    vBolt(g, z.x, z.y, z.m.x + Math.sin(clk * 50) * 10, H[1] + 24 + Math.abs(Math.sin(clk * 37)) * 50);
  }
  for (const f of v.fx) {
    const t = clamp(f.l / f.L, 0, 1);
    g.save();
    if (f.k === 2) {
      g.globalAlpha = t;
      g.strokeStyle = f.col;
      g.lineWidth = 6 * t + 0.5;
      g.beginPath();
      g.arc(f.x, f.y, f.r * out3(1 - t) + 4, 0, TAU);
      g.stroke();
    } else if (f.k === 0) {
      g.globalAlpha = t * f.al;
      oval(g, f.x, f.y, f.r * (1.7 - t * 0.7), f.r * (1.7 - t * 0.7), f.col);
    } else {
      g.globalAlpha = Math.min(1, t * 2);
      g.translate(f.x, f.y);
      g.rotate(f.a);
      box(g, -f.r / 2, -f.r / 2, f.r, f.r * 0.7, f.col);
    }
    g.restore();
  }
}
/* إطار الصورة: أحمر وعلامة خطأ، أو أخضر وعلامة صح */
function vDraw(g, v, x, y, w, h, o = {}) {
  const s = Math.min(w / 336, h / 240),
    fl = Math.max(34 * s, h * 0.15),
    R = o.r || 10,
    B = VBG[v.q.bg || 0],
    col = v.ok ? '#2F9E68' : '#D83A2C';
  g.save();
  g.beginPath();
  g.roundRect(x, y, w, h, R);
  g.clip();
  let q = g.createLinearGradient(0, y, 0, y + h);
  if (v.q.sky) {
    q.addColorStop(0, '#7FC0E6');
    q.addColorStop(1, '#E4EEF0');
  } else {
    q.addColorStop(0, B[0]);
    q.addColorStop(1, B[1]);
  }
  g.fillStyle = q;
  g.fillRect(x, y, w, h);
  g.translate(x + w / 2, y + h - fl);
  g.scale(s, s);
  const W1 = w / 2 / s + 4;
  if (!v.q.sky) {
    box(g, -W1, -26, W1 * 2, 26, '#0000000D');
    box(g, -W1, -27, W1 * 2, 2, '#00000018');
  }
  q = g.createLinearGradient(0, 0, 0, fl / s);
  q.addColorStop(0, B[2]);
  q.addColorStop(1, B[3]);
  g.fillStyle = q;
  g.fillRect(-W1, 0, W1 * 2, fl / s + 4);
  box(g, -W1, 0, W1 * 2, 2.5, '#0003');
  vArt(g, v);
  g.restore();
  if (o.dim) rr(g, x, y, w, h, R, `rgba(16,23,31,${o.dim})`);
  const b = o.b || 5;
  g.strokeStyle = col;
  g.lineWidth = b;
  g.beginPath();
  g.roundRect(x + b / 2, y + b / 2, w - b, h - b, R - 1);
  g.stroke();
  /* علامة خطأ أو صح، ومعها الكلمة. العلامة أولا في اتجاه القراءة */
  const z = o.z || 15,
    F = `700 ${z * 1.06}px ${F1}`,
    t = dic(v.ok ? 'صح' : 'خطأ');
  g.font = F;
  const tw = o.t === 0 ? 0 : g.measureText(t).width,
    pw = o.t === 0 ? z * 1.9 : tw + z * 2.35,
    px = x + w - b - pw - 3,
    py = y + b + 3;
  rr(g, px, py, pw, z * 1.9, z * 0.55, col);
  const cx = o.t === 0 ? px + pw / 2 : LG ? px + z * 1.02 : px + pw - z * 1.02,
    cy = py + z * 0.95;
  g.strokeStyle = '#fff';
  g.lineWidth = z * 0.24;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  if (v.ok) {
    g.moveTo(cx - z * 0.42, cy);
    g.lineTo(cx - z * 0.1, cy + z * 0.34);
    g.lineTo(cx + z * 0.46, cy - z * 0.36);
  } else {
    g.moveTo(cx - z * 0.34, cy - z * 0.34);
    g.lineTo(cx + z * 0.34, cy + z * 0.34);
    g.moveTo(cx + z * 0.34, cy - z * 0.34);
    g.lineTo(cx - z * 0.34, cy + z * 0.34);
  }
  g.stroke();
  if (o.t !== 0) txt(g, t, LG ? px + z * 1.7 + tw / 2 : px + z * 0.6 + tw / 2, py + z * 1.33, F, '#fff');
}
