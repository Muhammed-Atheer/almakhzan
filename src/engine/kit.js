/* ========== أدوات الأخطار المشتركة ========== */
/* أحمال يحملها العمال، وتطير حين يسقطون: [العرض، الارتفاع، الرسم من الركن السفلي] */
const LOAD = {
  box: [44, 50, (g, x, y) => carton(g, x, y, 44, 50, 2, { lab: 1 })],
  small: [38, 30, (g, x, y) => carton(g, x, y, 38, 30, 0)],
  books: [
    42,
    46,
    (g, x, y) => {
      ['#A8483A', '#2F6B8F', '#C98F3C', '#3B7F5B', '#7B5C86'].forEach((q, i) => {
        const w = 40 - (i % 3) * 3;
        rr(g, x + (i % 2) * 2, y - (i + 1) * 9, w, 8.5, 1.5, q);
        box(g, x + (i % 2) * 2 + w - 9, y - (i + 1) * 9 + 2, 9, 4.5, '#F4F1E6');
      });
    },
  ],
  cloth: [
    46,
    44,
    (g, x, y) => {
      ['#E27D60', '#3FA7A0', '#F2C14E', '#7C5AC4', '#F4F1E6'].forEach((q, i) => {
        rr(g, x + (i % 2) * 2, y - (i + 1) * 9, 43, 8.5, 3.5, q);
        box(g, x + 4 + (i % 2) * 2, y - (i + 1) * 9 + 1, 34, 2, '#FFFFFF55');
      });
    },
  ],
  veg: [56, 40, (g, x, y) => GOODS.crate(g, x, y, 56, 46, 1)],
  sack: [
    48,
    38,
    (g, x, y) => {
      sack(g, x, y, 48, 0);
      sack(g, x + 2, y - 17, 44, 2);
    },
  ],
  glass: [
    40,
    50,
    (g, x, y) => {
      box(g, x, y - 50, 40, 50, '#8A6236');
      box(g, x + 3, y - 47, 34, 44, '#BFE3EE');
      poly(g, '#FFFFFF99', x + 7, y - 6, x + 16, y - 6, x + 31, y - 44, x + 22, y - 44);
    },
  ],
  fish: [52, 34, (g, x, y) => foam(g, x, y, 52, 34, '#D86A4A')],
  tyre: [
    46,
    46,
    (g, x, y) => {
      oval(g, x + 23, y - 23, 23, 23, '#1D2127');
      oval(g, x + 23, y - 23, 20, 20, '#2F353C');
      oval(g, x + 23, y - 23, 12, 12, '#A9B3BC');
      oval(g, x + 23, y - 23, 9, 9, '#6E7883');
    },
  ],
  tv: [
    58,
    44,
    (g, x, y) => {
      carton(g, x, y, 58, 44, 1);
      rr(g, x + 12, y - 36, 34, 22, 2, '#2B323B');
      box(g, x + 14, y - 34, 30, 17, '#6FC3E8');
    },
  ],
  pail: [34, 36, (g, x, y) => GOODS.pail(g, x, y, 34, 38, 1)],
  med: [
    44,
    34,
    (g, x, y) => {
      carton(g, x, y, 44, 34, 2);
      rr(g, x + 15, y - 26, 14, 14, 2, '#F4F8FA');
      box(g, x + 20, y - 24, 4, 10, '#3FA98A');
      box(g, x + 17, y - 21, 10, 4, '#3FA98A');
    },
  ],
  can: [34, 42, (g, x, y) => jerry(g, x, y, 34, 42, '#E3B62B', '#A8821A')],
  brick: [
    46,
    26,
    (g, x, y) => {
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < 2; i++) {
          box(g, x + i * 23, y - (r + 1) * 13, 22, 12, '#C4654C');
          box(g, x + i * 23, y - (r + 1) * 13, 22, 2.5, '#E08A72');
        }
    },
  ],
  tool: [
    40,
    24,
    (g, x, y) => {
      rr(g, x, y - 20, 40, 20, 3, '#C9402F');
      box(g, x, y - 13, 40, 3, '#8E2A20');
      rr(g, x + 12, y - 27, 16, 8, 3, '#2B323B');
    },
  ],
};
const held = (k) => ({
  mid(g, m) {
    const K = m.hf || [0, 0, 29, -92];
    LOAD[k][2](g, K[2] - 17, K[3] + 12);
  },
});
const PHN = {
    front(g, m) {
      const K = m.hn;
      if (!K) return;
      g.save();
      g.translate(K[2] + 2, K[3] - 4);
      g.rotate(-0.2);
      rr(g, -4, -9, 8, 16, 2, '#1D2127');
      rr(g, -3, -7.5, 6, 12, 1, '#8FD3EE');
      g.restore();
    },
  },
  SPN = {
    front(g, m) {
      const K = m.hn;
      if (!K) return;
      g.save();
      g.translate(K[2], K[3]);
      g.rotate(-0.5);
      rr(g, -2, -15, 4.5, 24, 2, '#A9B3BC');
      oval(g, 0, -16, 5.5, 5.5, '#A9B3BC');
      poly(g, '#33404E', -2, -24, 3, -24, 2, -15, -1, -15);
      g.restore();
    },
  };
const PROP = (k) =>
    !k ? null : k === 'clip' ? CLIPB : k === 'tea' ? TEA : k === 'phone' ? PHN : k === 'tool1' ? SPN : LOAD[k] ? held(k) : null,
  ARMS = (k) => (LOAD[k] ? 'carry' : k === 'clip' ? 'clip' : k === 'cart' ? 'push' : k === 'phone' ? 'phone' : undefined);
/* حمل يطير من يد العامل */
const toss = (w, k, o = {}) => {
  const L = LOAD[k];
  w.prop = null;
  if (!L) return k === 'clip' ? crate(w.x, w.y - 60, { vx: w.d * -60, vy: -240, va: 7, clip: 1, fl: WALK + 20, w: 20, h: 26 }) : null;
  return crate(w.x + w.d * 24, w.y - 58 - w.z, {
    w: L[0],
    h: L[1],
    art: L[2],
    vx: w.d * 130,
    vy: -320,
    va: w.d * 7,
    fl: WALK + 26,
    rest: w.d * 0.12,
    on: (p) => {
      snd.crash();
      dust(p.x, WALK + 20, 9);
    },
    ...o,
  });
};
/* ---------- علامات ومعدات أمان: تظهر حين تختار حلا ---------- */
const grow = (g, x, y, k, f) => {
  if (k <= 0) return;
  const s = out3(clamp(k, 0, 1));
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  f();
  g.restore();
};
const boxOf = (g, t, c) => {
  oval(g, 0, 0, 36, 4.5, '#0B101A44');
  carton(g, -32, 0, 64, 26, 1, { t, fs: 12 });
  for (let i = 0; i < 4; i++) c(-22 + i * 14, -26 - (i % 2) * 4);
};
const OV = {
  note: (g, x, y, k, t, o) =>
    pap(
      { k },
      () => paper(g, x, y, o.w || 48, o.h || 30, o.a === undefined ? -0.05 : o.a, t, { fs: o.fs || 10, bg: o.bg, col: o.col }),
      g,
      x,
      y,
    ),
  cone: (g, x, y, k) => grow(g, x, y, k, () => cone(g, 0, 0)),
  wet: (g, x, y, k, t) => grow(g, x, y, k, () => wet(g, 0, 0, t)),
  ext: (g, x, y, k) => grow(g, x, y, k, () => extAt(g, 0, 0)),
  arrow: (g, x, y, k, t, o = {}) =>
    grow(g, x, y, k, () => {
      const d = o.l ? -1 : 1;
      rr(g, -50, -15, 100, 30, 3, '#17A262');
      txt(g, t, -8 * d, 5, '700 12.500px ' + F1, '#F4FFF8', 'center', 74);
      poly(g, '#F4FFF8', 44 * d, 0, 34 * d, -7, 34 * d, 7);
    }),
  helm: (g, x, y, k) =>
    grow(g, x, y, k, () => {
      for (const [a, b] of [
        [-20, -26],
        [2, -28],
        [20, -25],
        [-8, -38],
        [12, -39],
      ]) {
        g.save();
        g.translate(a, b);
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
    }),
  mask: (g, x, y, k) =>
    grow(g, x, y, k, () =>
      boxOf(g, 'كمامات', (a, b) => {
        g.fillStyle = '#DCEBF0';
        g.beginPath();
        g.moveTo(a - 8, b - 4);
        g.quadraticCurveTo(a, b - 9, a + 8, b - 4);
        g.quadraticCurveTo(a + 7, b + 6, a, b + 7);
        g.quadraticCurveTo(a - 7, b + 6, a - 8, b - 4);
        g.fill();
      }),
    ),
  glv: (g, x, y, k) =>
    grow(g, x, y, k, () =>
      boxOf(g, 'قفازات', (a, b) => {
        rr(g, a - 5, b - 9, 10, 16, 4, '#2FA3B8');
        for (const i of [-4, -1, 2]) rr(g, a + i, b - 15, 2.6, 9, 1.3, '#2FA3B8');
      }),
    ),
  gog: (g, x, y, k) =>
    grow(g, x, y, k, () =>
      boxOf(g, 'نظارات', (a, b) => {
        rr(g, a - 9, b - 5, 18, 10, 4, '#2B3A46');
        rr(g, a - 7, b - 3.5, 14, 6.5, 3, '#9FD8E8');
      }),
    ),
  mirror: (g, x, y, k) =>
    grow(g, x, y, k, () => {
      line(g, 5, '#4B5663', 16, -6, 0, 0);
      oval(g, 0, 0, 21, 21, '#F26B21');
      oval(g, 0, 0, 17, 17, '#BFD6DE');
      oval(g, -4, -5, 8, 7, '#E6F1F4');
      box(g, -10, 4, 20, 4, '#8A9AA5');
    }),
  wedge: (g, x, y, k, t, o) => {
    const r = (o.r || 34) + (1 - k) * 26;
    g.globalAlpha = clamp(k * 3, 0, 1);
    for (const s of o.one ? [o.one] : [-1, 1]) {
      poly(g, '#E3B62B', x + s * r, y, x + s * (r + 30), y, x + s * r, y - 20);
      poly(g, '#A8821A', x + s * (r + 4), y - 2, x + s * (r + 20), y - 2, x + s * (r + 4), y - 12);
    }
    g.globalAlpha = 1;
  },
  tape: (g, x, y, k, t, o) => {
    const w = o.w || 96,
      s = out3(k);
    for (const a of [x - w / 2, x + w / 2]) {
      box(g, a - 3, y - 34 * s, 6, 34 * s, '#F26B21');
      rr(g, a - 9, y - 4, 18, 5, 2, '#3A434D');
    }
    if (k > 0.55) {
      const q = (k - 0.55) / 0.45;
      box(g, x - w / 2, y - 29, w * q, 9, '#FFC21A');
      for (let i = 0; i < (w / 15) * q - 0.5; i++)
        poly(
          g,
          '#20242B',
          x - w / 2 + 2 + i * 15,
          y - 20,
          x - w / 2 + 7 + i * 15,
          y - 29,
          x - w / 2 + 13 + i * 15,
          y - 29,
          x - w / 2 + 8 + i * 15,
          y - 20,
        );
    }
  },
  rail: (g, x, y, k, t, o) => {
    const w = o.w || 120,
      h = (o.h || 60) * out3(k),
      n = Math.max(1, Math.round(w / 64));
    for (let i = 0; i <= n; i++) box(g, x - w / 2 + (i * w) / n - 3, y - h, 6, h, '#D99500');
    for (const q of [1, 0.52]) {
      box(g, x - w / 2 - 3, y - h * q, w + 6, 6, '#FFC21A');
      box(g, x - w / 2 - 3, y - h * q, w + 6, 2, '#FFE27A');
    }
  },
  mat: (g, x, y, k, t, o) => {
    const w = (o.w || 110) * out3(k);
    poly(g, '#1D2127', x - w / 2 - 8, y + 13, x - w / 2 + 8, y - 13, x + w / 2 + 8, y - 13, x + w / 2 - 8, y + 13);
    for (let i = 1; i < w / 11; i++) line(g, 1.6, '#3E4853', x - w / 2 - 6 + i * 11, y + 11, x - w / 2 + 8 + i * 11, y - 11);
  },
  plate: (g, x, y, k, t, o) => {
    const w = o.w || 120,
      d = (1 - out3(k)) * 70;
    g.globalAlpha = clamp(k * 3, 0, 1);
    poly(g, '#59636E', x - w / 2 - 9 - d, y + 16, x - w / 2 + 9 - d, y - 16, x + w / 2 + 9 - d, y - 16, x + w / 2 - 9 - d, y + 16);
    poly(g, '#8D99A6', x - w / 2 - 9 - d, y + 12, x - w / 2 + 9 - d, y - 18, x + w / 2 + 9 - d, y - 18, x + w / 2 - 9 - d, y + 12);
    for (let i = 0; i < w / 18 - 1; i++)
      for (let j = 0; j < 2; j++)
        poly(
          g,
          '#B9C4CC',
          x - w / 2 + 12 + i * 18 - d - j * 6,
          y - 9 + j * 12,
          x - w / 2 + 20 + i * 18 - d - j * 6,
          y - 11 + j * 12,
          x - w / 2 + 21 + i * 18 - d - j * 6,
          y - 9 + j * 12,
          x - w / 2 + 13 + i * 18 - d - j * 6,
          y - 7 + j * 12,
        );
    for (const [a, b] of [
      [-w / 2 + 13, -14],
      [w / 2 + 2, -14],
      [-w / 2 - 2, 8],
      [w / 2 - 13, 8],
    ])
      oval(g, x + a - d, y + b, 2.6, 1.7, '#38424D');
    g.globalAlpha = 1;
  },
  fan: (g, x, y, k, t, o) =>
    grow(g, x, y, k, () => {
      const r = o.r || 30;
      rr(g, -r - 7, -r - 7, r * 2 + 14, r * 2 + 14, 4, '#59636E');
      oval(g, 0, 0, r + 2, r + 2, '#1D2127');
      g.save();
      g.rotate(clk * 12);
      for (let i = 0; i < 5; i++) {
        g.rotate(TAU / 5);
        g.fillStyle = '#B9C4CC';
        g.beginPath();
        g.ellipse(r * 0.52, 0, r * 0.46, r * 0.2, 0.5, 0, TAU);
        g.fill();
      }
      g.restore();
      g.strokeStyle = '#8D99A6';
      g.lineWidth = 1.5;
      for (const q of [0.45, 0.75, 1]) {
        g.beginPath();
        g.arc(0, 0, r * q, 0, TAU);
        g.stroke();
      }
      oval(g, 0, 0, 5, 5, '#F26B21');
    }),
  alarm: (g, x, y, k, t) =>
    grow(g, x, y, k, () => {
      rr(g, -15, -18, 30, 36, 4, '#E9EEF2');
      rr(g, -15, -18, 30, 6, 3, '#FFFFFF');
      for (let i = 0; i < 4; i++) box(g, -9, 0 + i * 4, 18, 2, '#8D99A6');
      const b = Math.sin(clk * 7) > 0;
      oval(g, 0, -8, 5.5, 5.5, b ? '#FF4B36' : '#8E2A20');
      if (b)
        radial(g, 0, -8, 20, [
          [0, 'rgba(255,75,54,.55)'],
          [1, 'rgba(255,75,54,0)'],
        ]);
      if (t) {
        rr(g, -22, 21, 44, 14, 2, '#FFC21A');
        txt(g, t, 0, 31.5, '700 10px ' + F1, '#20242B', 'center', 41);
      }
    }),
  strap: (g, x, y, k, t, o) => {
    const p = o.p,
      n = p.length / 2 - 1,
      q = k * n;
    g.strokeStyle = '#F26B21';
    g.lineWidth = o.lw || 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x + p[0], y + p[1]);
    for (let i = 1; i <= n; i++) {
      const u = clamp(q - i + 1, 0, 1);
      if (u <= 0) break;
      g.lineTo(x + lerp(p[i * 2 - 2], p[i * 2], u), y + lerp(p[i * 2 - 1], p[i * 2 + 1], u));
    }
    g.stroke();
    if (k > 0.9 && o.b) rr(g, x + o.b[0] - 7, y + o.b[1] - 5, 14, 10, 2, '#38424D');
  },
  net: (g, x, y, k, t, o) => {
    const w = o.w || 150,
      s = (o.s || 22) * out3(k);
    g.strokeStyle = '#FFC21A';
    g.lineWidth = 1.6;
    for (let i = 0; i <= w / 12; i++) {
      const u = (i * 12) / w,
        a = x - w / 2 + u * w,
        b = y + Math.sin(u * Math.PI) * s;
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(a + 12, b + 12 * k);
      g.moveTo(a, b);
      g.lineTo(a - 12, b + 12 * k);
      g.stroke();
    }
    g.lineWidth = 3;
    for (const e of [0, 12]) {
      g.beginPath();
      g.moveTo(x - w / 2, y + e * k);
      g.quadraticCurveTo(x, y + s * 2 + e * k, x + w / 2, y + e * k);
      g.stroke();
    }
    for (const a of [x - w / 2, x + w / 2]) oval(g, a, y, 4, 4, '#59636E');
  },
  lamp: (g, x, y, k) =>
    grow(g, x, y, k, () => {
      const b = Math.sin(clk * 8) > 0;
      rr(g, -9, -4, 18, 8, 2, '#38424D');
      g.fillStyle = b ? '#FFB13B' : '#B4611C';
      g.beginPath();
      g.arc(0, -4, 8, Math.PI, 0);
      g.fill();
      if (b)
        radial(g, 0, -8, 34, [
          [0, 'rgba(255,177,59,.6)'],
          [1, 'rgba(255,177,59,0)'],
        ]);
    }),
};
const HIGH = ['note', 'arrow', 'mirror', 'alarm', 'fan', 'strap', 'lamp', 'net'];
/* ---------- مؤثرات إضافية ---------- */
const bolt = (x0, y0, x1, y1, l = 0.1) => fx.push({ k: 'bolt', x: x0, y: y0, x1, y1, l, L: l, sd: Math.random() * 99, vx: 0, vy: 0, g: 0 }),
  flash = (x, y, r, col = '255,236,190', l = 0.3) => fx.push({ k: 'flash', x, y, r, col, l, L: l, vx: 0, vy: 0, g: 0 });
const haze = (x, y, col, o = {}) =>
  fx.push({
    k: 'puff',
    x: x + (Math.random() - 0.5) * (o.w || 60),
    y: y + (Math.random() - 0.5) * (o.h || 30),
    vx: (Math.random() - 0.5) * (o.v || 22) + (o.vx || 0),
    vy: (o.vy === undefined ? -14 : o.vy) - Math.random() * 10,
    g: 0,
    r: (o.r || 15) * (0.7 + Math.random() * 0.6),
    al: 0.36,
    col,
    l: o.l || 1.1,
    L: o.l || 1.1,
  });
const splash = (x, y, n = 16, cols = ['#BFE6F5', '#7FC0DE', '#FFFFFF']) => {
  burst(x, y, n, cols, 260, 5, 760);
  ring(x, y, 60, cols[0], 0.5, 5);
};
/* ---------- ما يحدث للعامل ---------- */
const bigFall = async (w, D, o = {}) => {
  w.d = -D;
  w.tn.v = -D;
  await fallBack(w, { dx: o.dx || 44, v: o.v || 190 });
};
const REACT = {
  async slip(w, h, d, o) {
    snd.slip();
    w.arms = null;
    w.hurt = 'arm';
    toss(w, o.p);
    w.prop = null;
    await fallBack(w, { dx: -52, v: 210 });
  },
  async trip(w, h, d, o) {
    snd.wood();
    boom(0.7);
    cut(w);
    w.stun = 2;
    w.arms = null;
    w.mood = 'shock';
    w.hurt = o.hurt || 'arm';
    toss(w, o.p, { vx: w.d * 190, vy: -210 });
    w.prop = null;
    if (cart && cart.w === w) {
      cart.w = null;
      cart.stop = 1;
      for (let i = 0; i < 2; i++) cartLoad(i, w.d);
      cart.n = 0;
    }
    setPose(w, 'fallF');
    w.rotT = 1.42;
    w.vz = 170;
    const x0 = w.x,
      q = w.d;
    anim(0.42, (k) => (w.x = w.tx = lerp(x0, x0 + q * 46, k)));
    await new Promise((r) => (w.onLand = r));
    snd.thud();
    boom(0.6);
    dust(w.x + q * 20, WALK, 8);
    setPose(w, 'lieF');
    w.mood = 'pain';
    await wait(0.6);
    w.d = q;
    w.rotT = 0;
    sitUp(w);
  },
  async bonk(w, h, d, o) {
    const y = o.y === undefined ? -84 : o.y,
      x = d.x + (o.px || 0);
    snd.bonk();
    boom(1);
    burst(x, y, 12, ['#FFD23F', '#fff'], 220, 6);
    toss(w, o.p);
    w.prop = null;
    w.hurt = 'head';
    h.hitK = 1;
    await fallBack(w, { dx: 34, v: 120 });
  },
  async zap(w, h, d, o) {
    cut(w);
    w.stun = 2;
    w.arms = null;
    toss(w, o.p, { vy: -160 });
    w.prop = null;
    w.mood = 'shock';
    setPose(w, 'shock');
    const x0 = w.x,
      sx = d.x + (o.px || 0),
      sy = o.y === undefined ? WALK - 6 : o.y;
    boom(0.9);
    for (let i = 0; i < 7; i++) {
      snd.spark();
      w.x = w.tx = x0 + (i % 2 ? 4 : -4);
      const H = headAt(w);
      bolt(sx, sy, w.x + (Math.random() - 0.5) * 26, H[1] + 20 + Math.random() * 60);
      if (i % 2) flash(w.x, w.y - 70, 110, '190,232,255', 0.14);
      burst(sx, sy, 3, ['#CFF1FF', '#FFF6C8'], 190, 3);
      await wait(0.065);
    }
    w.x = w.tx = x0;
    w.soot = 1;
    w.hurt = 'arm';
    await fallBack(w, { dx: 24, v: 150 });
  },
  async cut(w, h, d, o) {
    cut(w);
    snd[o.hs || 'metal']();
    boom(0.5);
    w.arms = null;
    toss(w, o.p, { vx: 0, vy: -90, va: 2 });
    w.prop = null;
    w.hurt = 'hand';
    w.mood = 'pain';
    setPose(w, 'ouch');
    w.vz = 130;
    burst(d.x + (o.px || 0), o.y === undefined ? -70 : o.y, 8, ['#FFD23F', '#fff'], 150, 4);
    await wait(0.3);
    const x0 = w.x,
      q = -w.d;
    await anim(0.34, (k) => (w.x = w.tx = x0 + q * 26 * k));
    w.stars = 2;
    await wait(0.3);
  },
  async step(w, h, d, o) {
    cut(w);
    snd.crack();
    boom(0.4);
    toss(w, o.p);
    w.prop = null;
    w.arms = null;
    w.hurt = 'leg';
    w.mood = 'pain';
    setPose(w, 'ouch');
    for (let i = 0; i < 3; i++) {
      w.vz = 120 - i * 20;
      await new Promise((r) => (w.onLand = r));
      snd.step(0.2);
    }
    w.stun = 2;
    sitUp(w);
  },
  async burnt(w, h, d, o) {
    cut(w);
    snd.fire();
    boom(0.5);
    toss(w, o.p, { vx: 0, vy: -90 });
    w.prop = null;
    w.arms = null;
    w.hurt = 'hand';
    w.mood = 'pain';
    setPose(w, 'ouch');
    w.vz = 120;
    for (let i = 0; i < 8; i++) smoke(d.x + (o.px || 0) + (Math.random() - 0.5) * 30, o.y === undefined ? -70 : o.y, o.col || '#E9EEF2', 9);
    const x0 = w.x,
      q = -w.d;
    await anim(0.4, (k) => (w.x = w.tx = x0 + q * 34 * k));
    w.stars = 2;
    await wait(0.3);
  },
  /* العين */
  async eye(w, h, d, o) {
    cut(w);
    snd.crack();
    boom(0.4);
    toss(w, o.p, { vx: 0, vy: -90 });
    w.prop = null;
    w.arms = null;
    w.mood = 'pain';
    setPose(w, 'shock');
    w.q.nx.t = 14;
    w.q.ny.t = -26;
    w.q.fx.t = 12;
    w.q.fy.t = -24;
    w.vz = 110;
    const x0 = w.x,
      q = -w.d;
    await anim(0.45, (k) => (w.x = w.tx = x0 + q * 40 * k));
    w.hurt = 'eye';
    w.stars = 2.4;
    w.stun = 2;
    setPose(w, 'cough');
    await wait(0.35);
  },
  /* خرج الشيء الخطأ */
  async mix(w, h, d, o) {
    cut(w);
    w.prop = held(o.take || 'med');
    w.arms = 'carry';
    w.mood = 'calm';
    snd.wood();
    const x0 = w.x,
      q = o.D || 1;
    w.d = q;
    w.w = 1;
    await anim(0.8, (k) => {
      w.x = w.tx = x0 + q * 58 * k;
      w.ph += 0.02;
    });
    w.w = 0;
    snd.beep(3);
    boom(0.5);
    w.mood = 'shock';
    ring(w.x + w.d * 24, w.y - 74, 70, '#FF5A3C', 0.6, 8);
    ring(w.x + w.d * 24, w.y - 74, 110, '#FF5A3C', 0.8, 6);
    await wait(0.35);
    w.mood = 'sad';
    w.q.hd.t = 0.45;
  },
  async knock(w, h, d, o) {
    boom(1);
    snd.bonk();
    w.arms = null;
    toss(w, o.p, { vy: -260 });
    w.prop = null;
    w.hurt = 'leg';
    burst(w.x, w.y - 40, 10, ['#FFD23F', '#fff'], 200, 6);
    await bigFall(w, o.D || -1, { dx: o.dx || 58, v: o.v || 200 });
  },
  async strain(w, h, d, o) {
    cut(w);
    snd.crack();
    w.stun = 2;
    w.hurt = 'back';
    w.mood = 'pain';
    setPose(w, 'ache');
    toss(w, o.p, { vx: 20, vy: -30, va: 0.6 });
    w.prop = null;
    w.stars = 2.4;
    boom(0.3);
    await wait(0.7);
  },
  async sick(w, h, d, o) {
    cut(w);
    w.stun = 2;
    w.arms = null;
    toss(w, o.p, { vx: 20, vy: -30, va: 0.8 });
    w.prop = null;
    w.mood = 'pain';
    setPose(w, 'cough');
    for (let i = 0; i < 2; i++) {
      w.q.lean.s = 3;
      await wait(0.28);
    }
    w.hurt = 'sick';
    setPose(w, 'sit');
    w.mood = 'dizzy';
    w.stars = 2.8;
    snd.thud();
    dust(w.x, w.y, 6);
    await wait(0.4);
  },
  /* يقع في فتحة. o.cut الحافة الأمامية للفتحة */
  async sink(w, h, d, o) {
    cut(w);
    w.stun = 2;
    w.arms = null;
    toss(w, o.p, { vy: -260, vx: w.d * 90 });
    w.prop = null;
    w.mood = 'shock';
    setPose(w, 'up');
    snd.crack();
    w.cut = o.cut || WALK + 20;
    const x0 = w.x,
      y0 = w.y,
      x1 = d.x + (o.px || 0);
    await anim(0.36, (k) => {
      w.x = w.tx = lerp(x0, x1, Math.min(1, k * 1.6));
      w.y = y0 + 150 * k * k;
    });
    snd.thud();
    boom(1);
    for (let i = 0; i < 8; i++) haze(x1, WALK, o.dc || '#D9D4C6', { w: 70, h: 12, r: 9, vy: -26 });
    w.hurt = o.hurt || 'leg';
    await wait(0.45);
    w.mood = 'dizzy';
    w.stars = 2.6;
    setPose(w, 'hang');
    await anim(0.35, (k) => (w.y = y0 + lerp(150, 62, ease(k))));
  },
  async blast(w, h, d, o) {
    boom(1.3);
    w.arms = null;
    toss(w, o.p, { vy: -380 });
    w.prop = null;
    w.soot = 1;
    w.hurt = 'arm';
    await bigFall(w, o.D || 1, { dx: 96, v: 260 });
  },
};
/* عربة يدفعها العامل، وحمولتها حسب المخزن */
const cartLoad = (i, q) => {
  const L = ST.load || 'box',
    l = LOAD[L];
  crate(cart.x + 6 - i * 4, WALK - 26 - i * 30, {
    w: l[0] * 0.8,
    h: l[1] * 0.8,
    art: (g, x, y) => {
      g.save();
      g.translate(x, y);
      g.scale(0.8, 0.8);
      l[2](g, 0, 0);
      g.restore();
    },
    vx: q * (170 + i * 50),
    vy: -190 - i * 70,
    va: q * 6,
    fl: WALK + 10 + i * 14,
    on: (p) => {
      if (!i) snd.crash();
      dust(p.x, WALK + 8, 6);
    },
  });
};
