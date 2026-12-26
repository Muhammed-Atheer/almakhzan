/* ---------- أدوات الرسم المشتركة بين المخازن ---------- */
const grad = (g, y0, y1, ...c) => {
  const q = g.createLinearGradient(0, y0, 0, y1);
  c.forEach((v, i) => q.addColorStop(i / (c.length - 1), v));
  return q;
};
const fillV = (g, x, y, w, h, ...c) => {
  g.fillStyle = grad(g, y, y + h, ...c);
  g.fillRect(x, y, w, h);
};
/* جدران */
function wBrick(g, L, R, y0, y1, c, rn, bw = 46, bh = 17) {
  fillV(g, L, y0, R - L, y1 - y0, c[0], c[1]);
  for (let r = 0, y = y0; y < y1; y += bh, r++)
    for (let x = L - ((r % 2) * bw) / 2; x < R; x += bw) {
      const k = rn();
      if (k < 0.34) box(g, x + 1, y + 1, bw - 2, bh - 2, k < 0.17 ? c[2] : c[3]);
      box(g, x, y, bw, 1.3, c[4]);
      box(g, x, y, 1.3, bh, c[4]);
    }
}
function wPanel(g, L, R, y0, y1, c, step = 110) {
  fillV(g, L, y0, R - L, y1 - y0, c[0], c[1]);
  for (let x = L; x < R; x += step) {
    box(g, x, y0, 2.5, y1 - y0, c[2]);
    box(g, x + 2.5, y0, 2.5, y1 - y0, c[3]);
  }
}
function wPlank(g, L, R, y0, y1, c, rn, ph = 26) {
  fillV(g, L, y0, R - L, y1 - y0, c[0], c[1]);
  for (let y = y0, r = 0; y < y1; y += ph, r++) {
    box(g, L, y, R - L, 1.6, c[2]);
    box(g, L, y + 1.6, R - L, 1.6, c[3]);
    for (let x = L + ((r * 173) % 260); x < R; x += 260) box(g, x, y, 1.6, ph, c[2]);
    for (let i = 0; i < (R - L) / 170; i++) oval(g, L + rn() * (R - L), y + ph * 0.5, 6 + rn() * 10, 1.3, c[2] + '66');
  }
}
function wTile(g, L, R, y0, y1, c, t = 30) {
  fillV(g, L, y0, R - L, y1 - y0, c[0], c[1]);
  for (let y = y0; y < y1; y += t) box(g, L, y, R - L, 1.4, c[2]);
  for (let x = L; x < R; x += t) box(g, x, y0, 1.4, y1 - y0, c[2]);
  for (let x = L; x < R; x += t * 3)
    for (let y = y0; y < y1; y += t * 2) poly(g, '#FFFFFF1C', x + 4, y + 4, x + t * 0.6, y + 4, x + 4, y + t * 0.6);
}
function wMetal(g, L, R, y0, y1, c, p = 24) {
  fillV(g, L, y0, R - L, y1 - y0, c[0], c[1]);
  for (let x = L; x < R; x += p) {
    box(g, x, y0, p * 0.34, y1 - y0, c[2]);
    box(g, x + p * 0.34, y0, 2, y1 - y0, c[3]);
  }
}
const dado = (g, L, R, y, c, t) => {
  fillV(g, L, y, R - L, -y, c[0], c[1]);
  box(g, L, y - 5, R - L, 6, t[0]);
  box(g, L, y - 5, R - L, 2, t[1]);
};
/* سقوف */
function cTruss(g, L, R, c) {
  fillV(g, L, TOP, R - L, 92, c[0], c[1]);
  g.strokeStyle = c[2];
  g.lineWidth = 6;
  g.lineCap = 'round';
  for (let x = L; x < R; x += 74) {
    g.beginPath();
    g.moveTo(x, -478);
    g.lineTo(x + 37, -542);
    g.lineTo(x + 74, -478);
    g.stroke();
  }
  box(g, L, -546, R - L, 8, c[3]);
  box(g, L, -482, R - L, 10, c[3]);
  box(g, L, -482, R - L, 3, c[4]);
}
function cBeams(g, L, R, c, step = 150) {
  fillV(g, L, TOP, R - L, 92, c[0], c[1]);
  for (let x = L; x < R; x += step) {
    poly(g, c[2], x, TOP, x + 26, TOP, x + 26, -470, x, -470);
    box(g, x + 20, TOP, 6, 90, c[3]);
    poly(g, c[2], x + 26, -512, x + 70, TOP, x + 84, TOP, x + 26, -494);
  }
  box(g, L, -484, R - L, 14, c[2]);
  box(g, L, -484, R - L, 3, c[4]);
}
function cGrid(g, L, R, c, step = 120) {
  fillV(g, L, TOP, R - L, 92, c[0], c[1]);
  for (let x = L; x < R; x += step) box(g, x, TOP, 3, 90, c[2]);
  box(g, L, -516, R - L, 3, c[2]);
  box(g, L, -482, R - L, 10, c[3]);
  box(g, L, -482, R - L, 3, c[4]);
}
/* أرضيات */
function floorBase(g, L, R, c, rn, line) {
  fillV(g, L, 0, R - L, FRONT + DEEP, c[0], c[1], c[1], c[2]);
  box(g, L, 0, R - L, 3, c[3]);
  for (let i = 0; i < (R - L) / 34; i++)
    oval(g, L + rn() * (R - L), 14 + rn() * (80 + DEEP), 10 + rn() * 48, 1.5 + rn() * 4, rn() < 0.5 ? '#FFFFFF10' : '#0000000E');
  if (line) {
    box(g, L, 15, R - L, 4, line);
    box(g, L, 80, R - L, 5, line);
  }
}
function floorWood(g, L, R, c, rn) {
  fillV(g, L, 0, R - L, FRONT + DEEP, c[0], c[1], c[2]);
  const Y = [0, 12, 27, 45, 66, 91, 122, 160, 206, 262];
  for (let i = 0; i < Y.length; i++) {
    box(g, L, Y[i], R - L, 1.8, c[3]);
    for (let x = L + ((i * 197) % 320); x < R; x += 320) box(g, x, Y[i], 1.8, (Y[i + 1] || 290) - Y[i], c[3]);
  }
  for (let i = 0; i < (R - L) / 26; i++) box(g, L + rn() * (R - L), 4 + rn() * 260, 14 + rn() * 50, 1.2, c[3] + '55');
}
function floorTile(g, L, R, c, rn, line) {
  fillV(g, L, 0, R - L, FRONT + DEEP, c[0], c[1], c[2]);
  const Y = [0, 14, 32, 55, 84, 120, 164, 218, 284];
  for (const y of Y) box(g, L, y, R - L, 1.6, c[3]);
  const m = (L + R) / 2;
  g.strokeStyle = c[3];
  g.lineWidth = 1.5;
  for (let x = L - 300; x < R + 300; x += 64) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x + (x - m) * 0.1, FRONT + DEEP);
    g.stroke();
  }
  if (line) {
    box(g, L, 15, R - L, 4, line);
    box(g, L, 80, R - L, 5, line);
  }
}
/* شبابيك: فتحات ترى منها السماء */
function hole(g, f) {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = '#000';
  g.beginPath();
  f(g);
  g.fill();
  g.restore();
}
function winArch(g, x, y, w, h, c) {
  WINL.push([x, y, w, h]);
  const p = (g) => {
    g.moveTo(x, y + h);
    g.lineTo(x, y + w / 2);
    g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    g.lineTo(x + w, y + h);
    g.closePath();
  };
  hole(g, p);
  g.strokeStyle = c[0];
  g.lineWidth = 8;
  g.beginPath();
  p(g);
  g.stroke();
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x + w / 2, y);
  g.lineTo(x + w / 2, y + h);
  g.moveTo(x, y + h * 0.55);
  g.lineTo(x + w, y + h * 0.55);
  g.moveTo(x, y + h * 0.78);
  g.lineTo(x + w, y + h * 0.78);
  g.stroke();
  box(g, x - 10, y + h, w + 20, 8, c[1]);
  poly(g, '#FFFFFF14', x + 12, y + h, x + 34, y + h, x + w * 0.6, y + 20, x + w * 0.4, y + 10);
}
function winRect(g, x, y, w, h, c, n = 2) {
  WINL.push([x, y, w, h]);
  hole(g, (g) => g.rect(x, y, w, h));
  g.strokeStyle = c[0];
  g.lineWidth = 6;
  g.strokeRect(x, y, w, h);
  g.lineWidth = 2.5;
  for (let i = 1; i < n; i++) {
    g.beginPath();
    g.moveTo(x + (w * i) / n, y);
    g.lineTo(x + (w * i) / n, y + h);
    g.stroke();
  }
  box(g, x - 6, y + h + 2, w + 12, 6, c[1]);
  poly(g, '#FFFFFF16', x + 10, y + h, x + w * 0.3, y + h, x + w * 0.5, y, x + w * 0.3, y);
}
function winRound(g, x, y, r, c) {
  WINL.push([x - r, y - r, r * 2, r * 2]);
  hole(g, (g) => g.arc(x, y, r, 0, TAU));
  g.strokeStyle = c[0];
  g.lineWidth = 7;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.stroke();
  g.lineWidth = 2.5;
  for (const a of [0, Math.PI / 2]) {
    g.beginPath();
    g.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
    g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    g.stroke();
  }
}
/* اسم المخزن على الحائط */
function sign(g, t, x, y, c, o = {}) {
  const w = wallT(g, t, x, y, o.s || 124, c[1], c[0], o.mw);
  if (o.wear) {
    const r = rnd(o.wear.charCodeAt(1) * 31);
    for (let i = 0; i < 64; i++)
      box(g, x - w / 2 + r() * w, y - 104 + r() * 112, r() * 15 + 3, 1.2 + r() * 1.5, o.wear + (r() < 0.5 ? 'AA' : '66'));
  }
  if (o.bar) {
    box(g, x - w / 2 - 6, y + 30, w + 12, 6, o.bar);
  }
}
/* مخرج ثابت، وطفاية، ولوحة كهرباء */
function wayOut(g, c = ['#2F7A5B', '#4C9A79', '#38886A', '#23614A']) {
  box(g, 54, -196, 102, 196, '#4E5964');
  box(g, 61, -189, 88, 189, c[0]);
  box(g, 61, -189, 88, 5, c[1]);
  box(g, 67, -180, 76, 78, c[2]);
  box(g, 67, -94, 76, 86, c[2]);
  box(g, 70, -112, 70, 8, '#D5DBDF');
  box(g, 70, -106, 70, 2.5, '#98A2AB');
  box(g, 104, -189, 2.5, 189, c[3]);
  rr(g, 58, -244, 94, 36, 4, '#1D8A57');
}
function safeExt(g, x) {
  rr(g, x - 15, -178, 30, 26, 3, '#D13B2E');
  g.fillStyle = '#fff';
  g.fill(P2(`M${x - 5}-157v-13h7v13zM${x - 4}-172h4v-4h-4z`));
  oval(g, x, -82, 13, 3, '#0002');
  rr(g, x - 9, -134, 18, 48, 6, '#D13B2E');
  rr(g, x - 9, -134, 6, 48, 5, '#E8695C');
  box(g, x - 4, -142, 8, 9, '#2A2F36');
  line(g, 3, '#2A2F36', x + 2, -140, x + 14, -136);
  line(g, 3, '#2A2F36', x + 7, -138, x + 13, -104);
  rr(g, x - 6, -116, 12, 13, 1.5, '#F6F1E4');
}
function safeBox(g, x, y = -176) {
  rr(g, x - 23, y, 46, 64, 3, '#A9B3BC');
  box(g, x - 19, y + 4, 38, 56, '#BCC5CD');
  box(g, x + 14, y + 26, 3, 10, '#5E6974');
  poly(g, '#FFC21A', x, y + 8, x + 11, y + 27, x - 11, y + 27);
  box(g, x - 1, y + 14, 2, 7, '#20242B');
  box(g, x - 1, y + 22.5, 2, 2, '#20242B');
  line(g, 4, '#8D98A3', x, y, x, -470);
}
/* رف كامل ببضاعة حسب النوع */
const RK = {
  org: {
    post: '#2F628C',
    pl: '#4C86B4',
    pd: '#234C6E',
    back: '#1E4160',
    brace: '#28527599',
    beam: '#E8772E',
    bl: '#FF9A54',
    bd: '#C25C1C',
    bb: '#B85A22',
    guard: '#FFC21A',
    tag: '#FFC21A',
    tk: '#20242B',
  },
  wood: {
    post: '#7A5130',
    pl: '#A87446',
    pd: '#553518',
    back: '#4A2F18',
    brace: '#5A3A1E77',
    beam: '#9A6638',
    bl: '#C58F58',
    bd: '#6E4522',
    bb: '#6E4522',
    guard: '#553518',
    tag: '#F4E6C8',
    tk: '#4A2F18',
  },
  teal: {
    post: '#3B7C80',
    pl: '#68AEB0',
    pd: '#285A5E',
    back: '#224B4E',
    brace: '#2F666988',
    beam: '#F0E4CC',
    bl: '#FFFFFF',
    bd: '#C9B893',
    bb: '#B5A37C',
    guard: '#E27D60',
    tag: '#E27D60',
    tk: '#fff',
  },
  green: {
    post: '#4B6B3C',
    pl: '#76995F',
    pd: '#34502A',
    back: '#2C4423',
    brace: '#3E5A3288',
    beam: '#C9D26A',
    bl: '#E9F09A',
    bd: '#98A043',
    bb: '#828A38',
    guard: '#E27D3A',
    tag: '#FFF6D0',
    tk: '#34502A',
  },
  white: {
    post: '#B8C4CC',
    pl: '#E9F0F4',
    pd: '#8E9CA6',
    back: '#8794A0',
    brace: '#A3B0BA88',
    beam: '#3FA98A',
    bl: '#8BDCC2',
    bd: '#2B7D65',
    bb: '#2B7D65',
    guard: '#3FA98A',
    tag: '#E3F6EF',
    tk: '#1F5F4C',
  },
  red: {
    post: '#4A5058',
    pl: '#737B85',
    pd: '#30353B',
    back: '#2A2E34',
    brace: '#3B414988',
    beam: '#C8402F',
    bl: '#F07F6C',
    bd: '#93291C',
    bb: '#7E2217',
    guard: '#F2B705',
    tag: '#F2B705',
    tk: '#20242B',
  },
  ...RACKS,
};
const PAL = {
  book: ['#A8483A', '#2F6B8F', '#C98F3C', '#3B7F5B', '#7B5C86', '#E3D3B4', '#33536E'],
  cloth: ['#E27D60', '#3FA7A0', '#F2C14E', '#7C5AC4', '#4C86B4', '#F4F1E6', '#C8506A'],
  fruit: ['#E4572E', '#F2A93B', '#7FB23A', '#C1272D', '#8E4F9E', '#F2D13B'],
  elec: ['#2B323B', '#3E4853', '#2F6B8F'],
  med: ['#F4F8FA', '#3FA98A', '#4C86B4', '#E27D60'],
};
const GOODS = {
  book: (g, x, y, w, h, i) => {
    let a = x;
    let k = i * 3;
    while (a < x + w - 7) {
      const bw = 6 + ((k * 7) % 6),
        bh = h * (0.68 + ((k * 5) % 7) * 0.045);
      box(g, a, y - bh, bw, bh, PAL.book[k % 7]);
      box(g, a + 1.5, y - bh * 0.84, bw - 3, 2, '#FFFFFF66');
      box(g, a + bw - 1, y - bh, 1, bh, '#0002');
      a += bw + 0.6;
      k++;
    }
  },
  ream: (g, x, y, w, h, i) => {
    const n = Math.floor(h / 11);
    for (let r = 0; r < n; r++) {
      box(g, x + (r % 2), y - (r + 1) * 11, w - 2, 10, ['#F4F1E6', '#E6E0CF'][(r + i) % 2]);
      box(g, x + w * 0.4, y - (r + 1) * 11, w * 0.16, 10, ['#2F6B8F', '#A8483A', '#3B7F5B'][i % 3]);
    }
  },
  roll: (g, x, y, w, h, i) => {
    const r = h / 2;
    for (let a = x + r; a < x + w - r + 1; a += r * 2) {
      oval(g, a, y - r, r, r, '#E7DDC8');
      oval(g, a, y - r, r * 0.66, r * 0.66, '#D3C6AC');
      oval(g, a, y - r, r * 0.24, r * 0.24, '#6E604A');
    }
  },
  fold: (g, x, y, w, h, i) => {
    const n = Math.floor(h / 9);
    for (let c = 0; c < Math.floor(w / 42); c++)
      for (let r = 0; r < n - ((c + i) % 2); r++) {
        const q = PAL.cloth[(r + c * 2 + i) % 7];
        rr(g, x + c * 42 + 1, y - (r + 1) * 9, 39, 8.5, 3, q);
        box(g, x + c * 42 + 3, y - (r + 1) * 9, 35, 2, '#FFFFFF44');
      }
  },
  hang: (g, x, y, w, h, i) => {
    box(g, x - 2, y - h - 3, w + 4, 3, '#8D99A6');
    for (let a = x + 5, k = i; a < x + w - 10; a += 12, k++) {
      const q = PAL.cloth[(k * 3) % 7];
      line(g, 1.5, '#8D99A6', a + 4, y - h - 2, a + 4, y - h + 4);
      poly(g, q, a - 3, y - h + 10, a + 4, y - h + 3, a + 11, y - h + 10, a + 10, y - h * 0.12, a - 2, y - h * 0.12);
      box(g, a + 6, y - h + 8, 3, h * 0.7, '#0001');
    }
  },
  crate: (g, x, y, w, h, i) => {
    const n = Math.max(1, Math.round(w / 64)),
      cw = w / n;
    for (let c = 0; c < n; c++) {
      const a = x + c * cw,
        q = PAL.fruit[(c + i) % 6];
      for (let k = 0; k < Math.floor((cw - 8) / 12); k++)
        for (let r = 0; r < 2; r++)
          oval(g, a + 10 + k * 12 + (r % 2) * 5, y - h * 0.62 - r * 7, 7.5, 7.5, k % 2 ? q : mixC(q, '#FFFFFF', 0.14));
      box(g, a + 1, y - h * 0.62, cw - 3, h * 0.62, '#C69A62');
      for (let r = 0; r < 3; r++) box(g, a + 1, y - h * 0.62 + r * h * 0.21, cw - 3, 1.6, '#8A6236');
      box(g, a + 1, y - h * 0.62, 4, h * 0.62, '#A87A45');
      box(g, a + cw - 6, y - h * 0.62, 4, h * 0.62, '#A87A45');
    }
  },
  sack: (g, x, y, w, h, i) => {
    for (let r = 0; r < Math.floor(h / 17); r++)
      for (let c = 0; c < Math.floor(w / 46); c++) sack(g, x + c * 46 + (r % 2) * 4, y - r * 17, 45, r + c + i);
  },
  plank: (g, x, y, w, h, i) => {
    const q = ['#C69A62', '#B98A54', '#D9B07A', '#A87A45'];
    for (let r = 0; r < Math.floor(h / 9); r++)
      for (let a = x + (r % 2) * 3; a < x + w - 13; a += 16) {
        box(g, a, y - (r + 1) * 9, 15, 8.5, q[((r * 3 + a) | 0) % 4]);
        oval(g, a + 7, y - r * 9 - 4.5, 4, 2.6, '#8A623655');
      }
  },
  pane: (g, x, y, w, h, i) => {
    for (let a = x; a < x + w - 34; a += 38) {
      box(g, a, y - h, 34, h, '#8A6236');
      box(g, a + 3, y - h + 3, 28, h - 6, '#BFE3EE');
      poly(g, '#FFFFFF88', a + 6, y - 6, a + 13, y - 6, a + 27, y - h + 6, a + 20, y - h + 6);
    }
  },
  vase: (g, x, y, w, h, i) => {
    for (let a = x + 12, k = i; a < x + w - 10; a += 27, k++) {
      const q = ['#4C86B4', '#E27D60', '#F4F1E6', '#3FA98A'][k % 4];
      g.fillStyle = q;
      g.beginPath();
      g.moveTo(a - 6, y - h * 0.95);
      g.lineTo(a + 6, y - h * 0.95);
      g.quadraticCurveTo(a + 3, y - h * 0.7, a + 10, y - h * 0.42);
      g.quadraticCurveTo(a + 12, y - h * 0.1, a + 6, y);
      g.lineTo(a - 6, y);
      g.quadraticCurveTo(a - 12, y - h * 0.1, a - 10, y - h * 0.42);
      g.quadraticCurveTo(a - 3, y - h * 0.7, a - 6, y - h * 0.95);
      g.fill();
      box(g, a - 9, y - h * 0.46, 18, 3, '#FFFFFF77');
    }
  },
  tyre: (g, x, y, w, h, i) => {
    const r = h / 2;
    for (let a = x + r; a < x + w - r + 2; a += r * 1.12) {
      oval(g, a, y - r, r, r, '#1D2127');
      oval(g, a, y - r, r * 0.86, r * 0.86, '#2F353C');
      oval(g, a, y - r, r * 0.52, r * 0.52, '#A9B3BC');
      oval(g, a, y - r, r * 0.4, r * 0.4, '#6E7883');
      oval(g, a, y - r, r * 0.12, r * 0.12, '#20242B');
    }
  },
  elec: (g, x, y, w, h, i) => {
    const n = Math.max(1, Math.round(w / 70)),
      cw = w / n;
    for (let c = 0; c < n; c++) {
      const a = x + c * cw;
      carton(g, a + 1, y, cw - 4, h - ((c + i) % 2) * 8, (c + i) % 4);
      rr(g, a + cw * 0.24, y - h * 0.68, cw * 0.46, h * 0.32, 2, '#2B323B');
      box(g, a + cw * 0.27, y - h * 0.64, cw * 0.4, h * 0.22, ['#6FC3E8', '#8FE3C4', '#F2C14E'][(c + i) % 3]);
    }
  },
  pail: (g, x, y, w, h, i) => {
    for (let a = x, k = i; a < x + w - 30; a += 34, k++) {
      const q = PAL.cloth[k % 7];
      poly(g, '#C9D0D6', a, y - h * 0.8, a + 31, y - h * 0.8, a + 28, y, a + 3, y);
      box(g, a + 2, y - h * 0.6, 28, h * 0.34, q);
      box(g, a - 1, y - h * 0.84, 33, 4, '#8D99A6');
      g.strokeStyle = '#8D99A6';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(a + 15.5, y - h * 0.8, 14, Math.PI, 0);
      g.stroke();
    }
  },
  med: (g, x, y, w, h, i) => {
    for (let a = x, k = i; a < x + w - 20; a += 24, k++) {
      const bh = h * (0.6 + ((k * 3) % 4) * 0.11),
        q = PAL.med[k % 4];
      box(g, a, y - bh, 22, bh, q);
      box(g, a + 16, y - bh, 6, bh, '#0001');
      const p = k % 4 ? '#fff' : '#D8402F';
      box(g, a + 6, y - bh * 0.62, 9, 3, p);
      box(g, a + 9, y - bh * 0.62 - 3, 3, 9, p);
    }
  },
  flask: (g, x, y, w, h, i) => {
    for (let a = x + 3, k = i; a < x + w - 14; a += 18, k++) {
      rr(g, a, y - h * 0.7, 14, h * 0.7, 3, ['#7A4B22', '#DDE9EE', '#3FA98A'][k % 3]);
      rr(g, a + 3, y - h * 0.86, 8, h * 0.18, 2, '#F4F8FA');
      box(g, a + 2, y - h * 0.45, 10, h * 0.24, '#F6F1E4');
    }
  },
  can: (g, x, y, w, h, i) => {
    for (let a = x, k = i; a < x + w - 34; a += 39, k++)
      jerry(g, a, y, 35, h, ['#C9402F', '#E3B62B', '#4F7F58'][k % 3], ['#8E2A20', '#A8821A', '#3A6142'][k % 3]);
  },
  box: (g, x, y, w, h, i) => {
    const n = Math.max(1, Math.round(w / 60)),
      cw = w / n;
    for (let c = 0; c < n; c++)
      carton(g, x + c * cw + 1, y, cw - 3, h - ((c + i) % 3) * 7, (c * 2 + i) % 4, (c + i) % 2 ? { lab: 1 } : { up: 1 });
  },
};
function rackFull(g, x, w, o, L, t) {
  oval(g, x + w / 2, 4, w / 2 + 14, 8, '#1B202733');
  rackPro(g, x, w, o);
  const Y = [0, -112, -224, -336],
    H = [80, 82, 82, 56];
  L.forEach((k, i) => {
    if (!k) return;
    const [n, h] = Array.isArray(k) ? k : [k, 0];
    if (i === 0) pallet(g, x + 14, 0, w - 30);
    GOODS[n](g, x + 15, Y[i] - (i === 0 ? 15 : 0), w - 32, h || H[i] - (i === 0 ? 14 : 0), i * 2 + ((x | 0) % 5));
  });
  rackFace(g, x, w, o, t);
}
/* عربة وطاولة */
function bench(g, x, w, c = ['#9A6638', '#C58F58', '#6E4522']) {
  box(g, x, -66, w, 8, c[0]);
  box(g, x, -66, w, 2.5, c[1]);
  for (const k of [x + 6, x + w - 14]) box(g, k, -58, 8, 58, c[2]);
  box(g, x + 8, -24, w - 16, 5, c[2]);
}
