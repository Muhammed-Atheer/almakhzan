/* ========== المخازن الأكبر: كل واحد بجدار وأرض وبضاعة مختلفة ========== */
const RACKS = {
  blue: {
    post: '#7F97A8',
    pl: '#B4C6D2',
    pd: '#5C7485',
    back: '#4F6677',
    brace: '#5F788977',
    beam: '#2F7FB5',
    bl: '#6DB4E0',
    bd: '#1F5C86',
    bb: '#24668F',
    guard: '#2F7FB5',
    tag: '#EAF4FA',
    tk: '#1F4D6E',
  },
  grey: {
    post: '#5D666B',
    pl: '#8A949A',
    pd: '#3F474B',
    back: '#3A4246',
    brace: '#4A535888',
    beam: '#E3B62B',
    bl: '#FFE07A',
    bd: '#B58A12',
    bb: '#9C7814',
    guard: '#D8402F',
    tag: '#FFF3CF',
    tk: '#20242B',
  },
};
function rackPro(g, x, w, o, lv = [-112, -224, -336]) {
  for (const k of [x + 9, x + w - 3]) box(g, k, -366, 8, 366, o.back);
  g.strokeStyle = o.brace;
  g.lineWidth = 4;
  for (let y = -20; y > -340; y -= 80) {
    g.beginPath();
    g.moveTo(x + 12, y);
    g.lineTo(x + w, y - 80);
    g.stroke();
  }
  for (const l of lv) box(g, x + 8, l - 7, w - 4, 7, o.bb);
}
function rackFace(g, x, w, o, t, lv = [-112, -224, -336]) {
  for (const l of lv) {
    box(g, x, l, w, 13, o.beam);
    box(g, x, l, w, 3, o.bl);
    box(g, x, l + 10, w, 3, o.bd);
  }
  for (const k of [x - 3, x + w - 7]) {
    box(g, k, -372, 11, 372, o.post);
    box(g, k, -372, 3, 372, o.pl);
    box(g, k + 8.5, -372, 2.5, 372, o.pd);
    for (let y = -364; y < -6; y += 13) box(g, k + 4.6, y, 2.6, 5, o.pd);
    box(g, k - 3, -5, 17, 5, o.pd);
    rr(g, k - 2, -44, 15, 44, 3, o.guard);
    box(g, k - 2, -30, 15, 5, '#FFFFFFAA');
  }
  if (t) {
    rr(g, x + w / 2 - 25, lv[0] + 13, 50, 15, 2, o.tag);
    txt(g, t, x + w / 2, lv[0] + 24.5, '700 11px ' + F1, o.tk, 'center', 46);
  }
}
/* صندوق فلين أبيض بشريط، وقفص بلاستيك */
function foam(g, x, y, w, h, c = '#3E9BD6', t) {
  box(g, x, y - h, w, h, '#EEF4F7');
  box(g, x + w * 0.74, y - h, w * 0.26, h, '#C6D6DF');
  box(g, x - 1, y - h, w + 2, h * 0.24, '#FFFFFF');
  box(g, x - 1, y - h * 0.77, w + 2, 2, '#B4C6D1');
  box(g, x + w * 0.42, y - h, w * 0.16, h, c + 'CC');
  if (t) txt(g, t, x + w * 0.5, y - h * 0.24, '700 ' + Math.round(h * 0.3) + 'px ' + F1, '#2A5B7A', 'center', w - 6);
}
function crateP(g, x, y, w, h, c, d) {
  rr(g, x, y - h, w, h, 2.5, c);
  box(g, x, y - h, w, 4, '#FFFFFF44');
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 2; j++) rr(g, x + 4 + (i * (w - 8)) / 5, y - h + 8 + (j * (h - 10)) / 2, (w - 8) / 5 - 3, (h - 14) / 2 - 2, 1.5, d);
  box(g, x, y - 3, w, 3, d);
}
const frost = (g, x, y, r, a = 0.55) =>
  radial(g, x, y, r, [
    [0, `rgba(255,255,255,${a})`],
    [0.55, `rgba(255,255,255,${a * 0.4})`],
    [1, 'rgba(255,255,255,0)'],
  ]);
function icicles(g, x, y, w, n, s = 1) {
  for (let i = 0; i < n; i++) {
    const k = ((i * 37) % 11) / 11,
      a = x + (w * (i + 0.5)) / n,
      h = (14 + k * 26) * s;
    poly(g, '#DFF3FB', a - 3.6 * s, y, a + 3.6 * s, y, a + 0.6, y + h);
    poly(g, '#FFFFFF', a - 3.6 * s, y, a - 1 * s, y, a, y + h * 0.8);
  }
}
/* وحدة تبريد معلقة */
function cooler(g, x, y, w = 210) {
  box(g, x + 18, y - 46, 5, 48, '#8FA6B5');
  box(g, x + w - 23, y - 46, 5, 48, '#8FA6B5');
  rr(g, x, y, w, 86, 6, '#E4EDF2');
  box(g, x, y + 70, w, 16, '#B9CBD6');
  box(g, x + 4, y + 3, w - 8, 4, '#FFFFFF');
  for (let i = 0; i < 2; i++) {
    const a = x + w * (0.28 + 0.44 * i),
      b = y + 40;
    oval(g, a, b, 33, 33, '#9FB4C1');
    oval(g, a, b, 29, 29, '#2A3E4D');
    for (let k = 0; k < 4; k++) {
      g.save();
      g.translate(a, b);
      g.rotate((k * TAU) / 4 + 0.5 + i);
      g.fillStyle = '#6E8898';
      g.beginPath();
      g.ellipse(13, 0, 14, 6.5, 0.45, 0, TAU);
      g.fill();
      g.restore();
    }
    oval(g, a, b, 5, 5, '#C9D8E1');
    g.strokeStyle = '#C9D8E1AA';
    g.lineWidth = 1.5;
    for (const r of [12, 20, 28]) {
      g.beginPath();
      g.arc(a, b, r, 0, TAU);
      g.stroke();
    }
  }
  for (let i = 0; i < 9; i++) oval(g, x + 8 + (i * (w - 16)) / 8, y + 86, 9 + (i % 3) * 4, 5, '#FFFFFF');
}
/* ---------- 7: المخزن المبرد ---------- */
function paintCold(g, L, R, W0, rn) {
  let q = g.createLinearGradient(0, -480, 0, 0);
  q.addColorStop(0, '#93B2C4');
  q.addColorStop(0.45, '#BBD1DD');
  q.addColorStop(1, '#A9C2D0');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, -TOP);
  for (let x = L; x < R; x += 98) {
    box(g, x, -480, 2.5, 480, '#7E9BAD');
    box(g, x + 2.5, -480, 3, 480, '#FFFFFF77');
    box(g, x + 50, -480, 1.2, 480, '#8FABBC66');
  }
  box(g, L, -96, R - L, 96, '#8DA5B4');
  box(g, L, -99, R - L, 5, '#6D8798');
  box(g, L, -94, R - L, 2, '#B9CDD9');
  box(g, L, -70, R - L, 15, '#2F7FB5');
  box(g, L, -70, R - L, 3, '#6DB4E0');
  for (let x = L + 24; x < R; x += 49) oval(g, x, -22, 2, 2, '#6D8798');
  q = g.createLinearGradient(0, TOP, 0, -470);
  q.addColorStop(0, '#1B2F3E');
  q.addColorStop(1, '#36566B');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, 92);
  for (let x = L; x < R; x += 140) {
    box(g, x, TOP, 4, 86, '#24404F');
    box(g, x + 4, TOP, 2, 86, '#5C7D92');
  }
  box(g, L, -482, R - L, 10, '#7E9BAD');
  box(g, L, -482, R - L, 3, '#CFE0EA');
  for (const [y, h] of [
    [-534, 13],
    [-512, 8],
  ]) {
    box(g, L, y, R - L, h, '#C9DBE6');
    box(g, L, y, R - L, 3, '#FFFFFF');
    for (let x = L; x < R; x += 26) oval(g, x + rn() * 16, y + h, 8 + rn() * 6, 3, '#FFFFFFBB');
  }
  for (let i = 0; i < 34; i++) frost(g, L + rn() * (R - L), -470 + rn() * 70, 40 + rn() * 70, 0.34);
  q = g.createLinearGradient(0, 0, 0, FRONT + DEEP);
  q.addColorStop(0, '#7F97A5');
  q.addColorStop(0.07, '#B9CCD7');
  q.addColorStop(0.5, '#A2B8C5');
  q.addColorStop(1, '#7F97A5');
  g.fillStyle = q;
  g.fillRect(L, 0, R - L, FRONT + DEEP);
  box(g, L, 0, R - L, 3, '#5C7485');
  for (let i = 0; i < 150; i++)
    oval(g, L + rn() * (R - L), 12 + rn() * (84 + DEEP), 2 + rn() * 4, 1, rn() < 0.5 ? '#FFFFFF44' : '#5C748522');
  box(g, L, 15, R - L, 4, '#2F7FB5');
  box(g, L, 80, R - L, 5, '#2F7FB5');
  wallT(g, 'المبرد', 1350, -224, 128, '#7F9DB0', '#1F6C9E');
  box(g, 1160, -190, 372, 6, '#1F6C9E');
  g.save();
  g.translate(1118, -262);
  g.strokeStyle = '#1F6C9E';
  g.lineWidth = 9;
  g.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    g.rotate(TAU / 6);
    g.beginPath();
    g.moveTo(-42, 0);
    g.lineTo(42, 0);
    for (const d of [-1, 1]) {
      g.moveTo(d * 25, 0);
      g.lineTo(d * 37, -12);
      g.moveTo(d * 25, 0);
      g.lineTo(d * 37, 12);
    }
    g.stroke();
  }
  g.restore();
  /* غرفة التجميد */
  box(g, 222, -262, 196, 8, '#5C7485');
  rr(g, 226, -254, 188, 254, 4, '#E9F1F5');
  box(g, 226, -254, 188, 10, '#FFFFFF');
  box(g, 400, -254, 14, 254, '#BFD0DA');
  rr(g, 242, -238, 156, 226, 5, '#D3E1E9');
  rr(g, 282, -206, 76, 58, 8, '#28485C');
  rr(g, 287, -201, 66, 48, 6, '#7FC0DE');
  for (const [x, y, r] of [
    [292, -196, 24],
    [350, -158, 26],
    [348, -198, 18],
  ])
    frost(g, x, y, r, 0.8);
  rr(g, 254, -122, 12, 62, 5, '#5C7485');
  box(g, 242, -24, 156, 12, '#2F7FB5');
  for (const [x, y] of [
    [232, -250],
    [408, -250],
    [232, -6],
    [408, -6],
  ])
    frost(g, x, y, 46, 0.7);
  cooler(g, 520, -470);
  cooler(g, 1180, -470);
  cooler(g, 1720, -470);
  icicles(g, 524, -382, 200, 9, 0.55);
  icicles(g, 1724, -382, 200, 9, 0.55);
  const o = RACKS.blue;
  for (const [x, w] of [
    [486, 230],
    [830, 240],
  ]) {
    oval(g, x + w / 2, 4, w / 2 + 14, 8, '#1B303F33');
    rackPro(g, x, w, o);
  }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 2; i++) foam(g, 502 + i * 52, -r * 32, 50, 31, r % 2 ? '#3E9BD6' : '#3FA98A');
  for (let r = 0; r < 3; r++) crateP(g, 612, -r * 31, 86, 30, '#2F86C6', '#1D5F92');
  foam(g, 498, -112, 60, 46, '#D86A4A', 'سمك');
  foam(g, 562, -112, 60, 46, '#D86A4A', 'سمك');
  foam(g, 630, -112, 66, 58, '#3FA98A');
  for (let i = 0; i < 3; i++)
    crateP(g, 498 + i * 66, -224, 62, 34, ['#3FA98A', '#E0A33A', '#3FA98A'][i], ['#27735C', '#A87420', '#27735C'][i]);
  foam(g, 500, -336, 72, 52, '#3E9BD6', 'خضار');
  foam(g, 576, -336, 58, 40);
  foam(g, 638, -336, 62, 48, '#D86A4A');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) foam(g, 848 + i * 48, -r * 34, 46, 33, (r + i) % 2 ? '#3E9BD6' : '#D86A4A');
  for (let r = 0; r < 2; r++) crateP(g, 996, -r * 36, 64, 34, '#E0A33A', '#A87420');
  for (let i = 0; i < 4; i++) foam(g, 844 + i * 54, -112, 52, 40, '#3E9BD6');
  foam(g, 844, -224, 84, 62, '#3FA98A', 'دواجن');
  crateP(g, 934, -224, 60, 36, '#2F86C6', '#1D5F92');
  crateP(g, 998, -224, 60, 36, '#2F86C6', '#1D5F92');
  foam(g, 842, -336, 66, 50);
  foam(g, 912, -336, 80, 44, '#D86A4A', 'سمك');
  foam(g, 996, -336, 60, 54, '#3FA98A');
  rackFace(g, 486, 230, o, '300 كجم');
  rackFace(g, 830, 240, o, '300 كجم');
  /* شاشة الحرارة، وبكرة الخرطوم */
  rr(g, 752, -262, 62, 40, 5, '#1B2A35');
  txt(g, '−18', 783, -233, '800 25px ' + F1, '#6FE0FF');
  safeExt(g, 449);
  wayOut(g, ['#2F7FB5', '#6DB4E0', '#2A72A3', '#1F5C86']);
  oval(g, 783, -150, 26, 26, '#C23B2C');
  oval(g, 783, -150, 17, 17, '#8E2A20');
  oval(g, 783, -150, 6, 6, '#E9EEF2');
}
/* ---------- 12: مخزن الكيماويات ---------- */
const ghs = (g, x, y, s, k) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.save();
  g.rotate(Math.PI / 4);
  rr(g, -15, -15, 30, 30, 3, '#D8402F');
  rr(g, -12, -12, 24, 24, 1.5, '#FFFDF6');
  g.restore();
  if (k === 'fire') {
    g.fillStyle = '#20242B';
    g.fill(P2('M0-11C2-5 7-3 7 3A7 7 0 0 1-7 3C-7-1-4-2-4-6-2-5-1-3-1-1 1-4 0-8 0-11Z'));
  } else if (k === 'acid') {
    poly(g, '#20242B', -8, -8, -2, -10, -1, -7, -7, -5);
    box(g, -9, 2, 8, 3, '#20242B');
    for (const a of [-7, -4]) box(g, a, -3, 1.6, 3.5, '#20242B');
    box(g, -10, 7, 20, 2, '#20242B');
  } else {
    rr(g, -1.8, -10, 3.6, 11, 1.8, '#20242B');
    oval(g, 0, 5.5, 2.3, 2.3, '#20242B');
  }
  g.restore();
};
function ibc(g, x, y, c = '#DDE9E2') {
  pallet(g, x, y, 116);
  rr(g, x + 5, y - 112, 106, 96, 9, c);
  box(g, x + 5, y - 58, 106, 34, '#7FB8A055');
  box(g, x + 92, y - 104, 14, 80, '#0001');
  g.strokeStyle = '#9AA7A4';
  g.lineWidth = 3;
  for (let i = 0; i <= 5; i++) {
    g.beginPath();
    g.moveTo(x + 3 + i * 22, y - 114);
    g.lineTo(x + 3 + i * 22, y - 14);
    g.stroke();
  }
  for (const k of [-114, -90, -64, -40, -15]) {
    g.beginPath();
    g.moveTo(x + 2, y + k);
    g.lineTo(x + 114, y + k);
    g.stroke();
  }
  rr(g, x + 44, y - 124, 28, 12, 3, '#C23B2C');
  rr(g, x + 38, y - 86, 40, 30, 2, '#F6F1E4');
}
function gasCyl(g, x, y, c, o = {}) {
  g.save();
  g.translate(x, y);
  g.rotate(o.r || 0);
  rr(g, -13, -104, 26, 104, 9, c[0]);
  box(g, -13, -94, 7, 92, c[1]);
  box(g, 7, -94, 6, 92, c[2]);
  rr(g, -13, -112, 26, 20, 10, c[3]);
  rr(g, -5, -122, 10, 12, 2, '#C9A640');
  rr(g, -10, -126, 20, 6, 2, '#8A6E1E');
  box(g, -13, -58, 26, 16, '#F6F1E4');
  g.restore();
}
function jerry(g, x, y, w, h, c, d) {
  rr(g, x, y - h, w, h, 3.5, c);
  box(g, x + w * 0.72, y - h + 3, w * 0.28, h - 3, d);
  rr(g, x + w * 0.2, y - h - 5, w * 0.26, 7, 2, d);
  rr(g, x + w * 0.14, y - h * 0.62, w * 0.5, h * 0.34, 1.5, '#F6F1E4');
}
function barrelH(g, x, y, c) {
  oval(g, x, y, 31, 31, c[1]);
  oval(g, x, y, 28, 28, c[0]);
  oval(g, x, y, 21, 21, c[2]);
  oval(g, x, y, 18.5, 18.5, c[0]);
  oval(g, x + 9, y - 9, 3.6, 3.6, '#20242B');
}
function paintChem(g, L, R, W0, rn) {
  let q = g.createLinearGradient(0, -480, 0, -190);
  q.addColorStop(0, '#7F8580');
  q.addColorStop(1, '#A9AEA6');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, -TOP);
  for (let x = L; x < R; x += 172) {
    box(g, x, -480, 2.5, 290, '#6C726D');
    box(g, x + 2.5, -480, 2, 290, '#C2C6BE66');
  }
  for (let i = 0; i < 60; i++)
    oval(g, L + rn() * (R - L), -460 + rn() * 260, 8 + rn() * 40, 3 + rn() * 12, rn() < 0.5 ? '#5F656022' : '#FFFFFF14');
  q = g.createLinearGradient(0, -190, 0, 0);
  q.addColorStop(0, '#3F6E5B');
  q.addColorStop(1, '#335A4B');
  g.fillStyle = q;
  g.fillRect(L, -190, R - L, 190);
  box(g, L, -196, R - L, 7, '#E3B62B');
  box(g, L, -196, R - L, 2, '#FFE07A');
  box(g, L, -189, R - L, 3, '#274A3D');
  for (let x = L; x < R; x += 86) box(g, x, -186, 2, 186, '#2B4F41');
  box(g, L, -16, R - L, 16, '#22352E');
  q = g.createLinearGradient(0, TOP, 0, -470);
  q.addColorStop(0, '#23282A');
  q.addColorStop(1, '#42494A');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, 92);
  /* مواسير ملونة وهواية */
  for (const [y, c, l, d] of [
    [-528, '#C9402F', '#EE7A66', '#8E2A20'],
    [-508, '#E3B62B', '#FFE07A', '#A8821A'],
    [-489, '#3F8FC4', '#86C4EA', '#2A668F'],
  ]) {
    box(g, L, y, R - L, 13, c);
    box(g, L, y, R - L, 3.5, l);
    box(g, L, y + 10, R - L, 3, d);
    for (let x = L + 60; x < R; x += 260) {
      rr(g, x, y - 2.5, 10, 18, 2, d);
      poly(g, '#FFFFFFCC', x + 60, y + 3, x + 74, y + 6.5, x + 60, y + 10);
    }
  }
  q = g.createLinearGradient(0, -466, 0, -406);
  q.addColorStop(0, '#D3D9DA');
  q.addColorStop(0.35, '#F0F3F3');
  q.addColorStop(1, '#8C9596');
  g.fillStyle = q;
  g.fillRect(980, -466, R - 980, 60);
  for (let x = 980; x < R; x += 88) box(g, x, -468, 5, 64, '#7B8586');
  for (let x = 1090; x < R - 60; x += 352) {
    rr(g, x, -408, 76, 20, 3, '#6C7677');
    for (let i = 0; i < 6; i++) box(g, x + 6 + i * 11.5, -404, 6, 13, '#2A3133');
  }
  q = g.createLinearGradient(0, 0, 0, FRONT + DEEP);
  q.addColorStop(0, '#4E5450');
  q.addColorStop(0.06, '#7E847D');
  q.addColorStop(0.5, '#6C726C');
  q.addColorStop(1, '#525853');
  g.fillStyle = q;
  g.fillRect(L, 0, R - L, FRONT + DEEP);
  box(g, L, 0, R - L, 3, '#2E3330');
  for (let i = 0; i < 70; i++)
    oval(g, L + rn() * (R - L), 14 + rn() * (80 + DEEP), 8 + rn() * 46, 1.5 + rn() * 4, rn() < 0.5 ? '#FFFFFF0E' : '#0000000E');
  box(g, L, 15, R - L, 4, '#E9B51E');
  box(g, L, 80, R - L, 5, '#E9B51E');
  for (let x = L + 300; x < R; x += 640) {
    rr(g, x, 46, 120, 12, 3, '#2A2F2C');
    for (let i = 0; i < 13; i++) box(g, x + 5 + i * 9, 48, 5, 8, '#0F1211');
  }
  wallT(g, 'الكيماويات', 1600, -238, 122, '#4F5650', '#F6EFDD');
  for (let i = 0; i < 80; i++)
    box(g, 1300 + rn() * 600, -350 + rn() * 126, rn() * 16 + 3, 1.2 + rn() * 1.6, '#9DA29A' + (rn() < 0.5 ? 'AA' : '66'));
  wayOut(g);
  /* دش العين */
  rr(g, 232, -300, 92, 40, 4, '#1D8A57');
  txt(g, 'غسل العين', 278, -273, '700 17px ' + F1, '#F4FFF8', 'center', 82);
  box(g, 272, -252, 12, 252, '#2F9E68');
  rr(g, 240, -130, 76, 16, 8, '#E9EEF2');
  rr(g, 232, -140, 92, 14, 7, '#2F9E68');
  for (const a of [258, 298]) {
    rr(g, a - 4, -158, 8, 18, 3, '#F4F7FA');
    oval(g, a, -159, 7, 4, '#2F9E68');
  }
  rr(g, 262, -8, 32, 8, 3, '#1C6B45');
  /* رف العبوات */
  const o = RACKS.grey;
  oval(g, 512, 4, 130, 8, '#1B202733');
  rackPro(g, 392, 240, o);
  [
    ['#2F86C6', '#1D5F92'],
    ['#E3E8E6', '#B4BDBA'],
    ['#C9402F', '#8E2A20'],
    ['#E3B62B', '#A8821A'],
    ['#3FA98A', '#27735C'],
  ].forEach((c, i) => {
    jerry(g, 404 + i * 44, 0, 40, 56, c[0], c[1]);
    jerry(g, 406 + ((i + 2) % 5) * 44, -112, 36, 48, c[0], c[1]);
  });
  for (let i = 0; i < 7; i++) {
    const x = 404 + i * 31;
    rr(g, x, -262, 22, 38, 5, ['#7A4B22', '#2F86C6', '#7A4B22', '#E3E8E6'][i % 4]);
    rr(g, x + 7, -272, 8, 12, 2, '#20242B');
    box(g, x + 3, -248, 16, 14, '#F6F1E4');
  }
  carton(g, 404, -336, 64, 46, 2);
  jerry(g, 474, -336, 40, 50, '#E3E8E6', '#B4BDBA');
  jerry(g, 518, -336, 40, 50, '#E3E8E6', '#B4BDBA');
  carton(g, 566, -336, 54, 54, 0, { lab: 1 });
  rackFace(g, 392, 240, o, 'خطر');
  /* خزائن الحريق */
  for (const x of [704, 806]) {
    oval(g, x + 46, 4, 54, 6, '#1B202744');
    rr(g, x, -206, 92, 204, 4, '#F2B705');
    box(g, x + 4, -202, 84, 5, '#FFDF6B');
    box(g, x + 45, -200, 2.5, 194, '#B98500');
    rr(g, x + 36, -118, 7, 26, 2, '#5C4300');
    rr(g, x + 50, -118, 7, 26, 2, '#5C4300');
    ghs(g, x + 46, -162, 1.05, 'fire');
    box(g, x + 8, -20, 76, 8, '#B98500');
  }
  /* براميل نائمة على حامل */
  oval(g, 1068, 4, 130, 8, '#1B202733');
  for (const k of [962, 1172]) box(g, k, -226, 9, 226, '#3E474A');
  for (const y of [-76, -150, -224]) {
    box(g, 956, y, 232, 8, '#59646A');
    box(g, 956, y, 232, 2.5, '#8D99A0');
  }
  const B = [
    ['#2F6B8F', '#214E6B', '#5A95B8'],
    ['#A33A2C', '#7C271D', '#C9604F'],
    ['#4F7F58', '#3A6142', '#7BA883'],
  ];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) barrelH(g, 1002 + i * 68, -107 - r * 74 + (r === 2 ? -0 : 0), B[(r + i) % 3]);
  for (let i = 0; i < 3; i++) barrelH(g, 1002 + i * 68, -33, B[(i + 1) % 3]);
  ibc(g, 1286, 4);
  safeExt(g, 2330);
  /* أسطوانات في حامل بسلسلة */
  oval(g, 1830, 5, 96, 8, '#1B202744');
  const Y = [
    ['#5C6875', '#8D99A6', '#414B55', '#C23B2C'],
    ['#2F7F5C', '#5AAE88', '#1F5A41', '#F4F1E6'],
    ['#3E4C8A', '#6E7DC0', '#2A3563', '#F4F1E6'],
  ];
  [1766, 1800, 1834, 1868].forEach((x, i) => gasCyl(g, x, 3, Y[i % 3]));
  rr(g, 1744, -76, 150, 6, 2, '#E3B62B');
  g.setLineDash([5, 4]);
  line(g, 3, '#C3CCD4', 1746, -52, 1892, -52);
  g.setLineDash([]);
}
/* ---------- 15: ساحة الميناء ---------- */
function container(g, x, y, w, h, c, t, o = {}) {
  box(g, x, y - h, w, h, c[0]);
  box(g, x, y - h, w, 6, c[2]);
  box(g, x, y - 7, w, 7, c[1]);
  for (let i = x + 9; i < x + w - 9; i += 11) {
    box(g, i, y - h + 8, 5, h - 17, c[1]);
    box(g, i + 5, y - h + 8, 1.6, h - 17, c[2] + '99');
  }
  for (const k of [x, x + w - 7]) box(g, k, y - h, 7, h, c[1]);
  for (const k of [x - 1, x + w - 9]) for (const j of [y - h - 1, y - 9]) rr(g, k, j, 10, 10, 1.5, '#59636E');
  if (t) {
    t = dic(t);
    rr(g, x + w * 0.5 - t.length * 11, y - h * 0.66, t.length * 22, h * 0.32, 2, c[0]);
    txt(g, t, x + w * 0.5, y - h * 0.43, '800 ' + Math.round(h * 0.22) + 'px ' + F1, '#F6EFDD');
  }
}
const CTN = [
  ['#B5432F', '#8A2E1E', '#D9705A'],
  ['#2C6E9C', '#1E4F73', '#5A9CC8'],
  ['#3B7F5B', '#285C40', '#66AB86'],
  ['#C98A2B', '#97641A', '#E9B460'],
  ['#6A7480', '#4A535D', '#95A0AC'],
];
function crane(g, x, s, c = '#D8923A', d = '#9C6420') {
  g.save();
  g.translate(x, -60);
  g.scale(s, s);
  for (const a of [-70, 70]) {
    box(g, a - 7, -330, 14, 330, c);
    box(g, a + 3, -330, 4, 330, d);
  }
  for (let y = -300; y < 0; y += 75) {
    line(g, 5, d, -66, y, 66, y + 75);
    line(g, 5, d, 66, y, -66, y + 75);
  }
  box(g, -280, -352, 470, 20, c);
  box(g, -280, -338, 470, 6, d);
  line(g, 5, d, -70, -420, -270, -352);
  line(g, 5, d, -70, -420, 170, -352);
  poly(g, c, -80, -352, -60, -352, -66, -424, -74, -424);
  rr(g, -190, -334, 34, 26, 3, d);
  line(g, 2.5, '#2A313A', -180, -308, -180, -220);
  line(g, 2.5, '#2A313A', -166, -308, -166, -220);
  g.restore();
}
function paintPort(g, L, R, W0, rn) {
  g.clearRect(L, TOP, R - L, FRONT - TOP + DEEP);
  /* البحر والسفينة والرافعات البعيدة */
  let q = g.createLinearGradient(0, -150, 0, -40);
  q.addColorStop(0, '#3F6C8E');
  q.addColorStop(1, '#22435E');
  g.fillStyle = q;
  g.fillRect(L, -150, R - L, 160);
  for (let i = 0; i < 150; i++) box(g, L + rn() * (R - L), -148 + rn() * 96, 10 + rn() * 44, 1.5, '#A9D3EA33');
  g.save();
  g.translate(1080, -118);
  poly(g, '#2A3743', -260, -22, 280, -22, 246, 26, -226, 26);
  poly(g, '#A33A2C', -240, 8, 262, 8, 246, 26, -226, 26);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 1 + ((i * 7) % 3); j++) box(g, -214 + i * 40, -44 - j * 22, 38, 21, CTN[(i + j) % 5][0]);
  rr(g, 168, -122, 56, 100, 3, '#E4EDF2');
  for (let i = 0; i < 3; i++) box(g, 176 + i * 15, -112, 9, 7, '#FFE7A8');
  g.restore();
  crane(g, 640, 0.92, '#6E5A6E', '#54445A');
  crane(g, 1720, 1.05, '#6E5A6E', '#54445A');
  crane(g, 2330, 1.12);
  /* رصيف */
  box(g, L, -52, R - L, 52, '#59636A');
  box(g, L, -56, R - L, 6, '#8D979E');
  for (let x = L + 40; x < R; x += 150) {
    rr(g, x, -74, 20, 20, 4, '#E3B62B');
    rr(g, x - 4, -78, 28, 8, 3, '#FFE07A');
    box(g, x + 3, -34, 14, 30, '#20242B');
  }
  q = g.createLinearGradient(0, 0, 0, FRONT + DEEP);
  q.addColorStop(0, '#3E464C');
  q.addColorStop(0.08, '#636D74');
  q.addColorStop(0.5, '#545D64');
  q.addColorStop(1, '#3F474D');
  g.fillStyle = q;
  g.fillRect(L, 0, R - L, FRONT + DEEP);
  for (let i = 0; i < 260; i++)
    box(g, L + rn() * (R - L), 4 + rn() * (FRONT + DEEP), 2 + rn() * 5, 1.3, rn() < 0.5 ? '#FFFFFF1C' : '#0000001E');
  box(g, L, 15, R - L, 4, '#E6EAEC');
  for (let x = L; x < R; x += 70) box(g, x, 80, 42, 5, '#E9B51E');
  for (const [x, w] of [
    [760, 150],
    [1690, 190],
    [2360, 120],
  ]) {
    oval(g, x, 58, w, 11, '#2B4A62');
    oval(g, x - w * 0.2, 55, w * 0.5, 4, '#7FB2D055');
  }
  /* حاويات */
  container(g, 176, 2, 300, 116, CTN[1]);
  container(g, 176, -114, 300, 116, CTN[0]);
  container(g, 206, -230, 300, 116, CTN[3]);
  container(g, 560, 2, 300, 116, CTN[2]);
  container(g, 540, -114, 300, 116, CTN[4]);
  container(g, 1290, 2, 380, 130, CTN[1]);
  container(g, 1290, -128, 380, 130, CTN[1], '');
  rr(g, 1320, -246, 320, 106, 4, CTN[1][0]);
  wallT(g, 'الميناء', 1480, -164, 118, null, '#F6EFDD');
  container(g, 1720, 2, 300, 116, CTN[3]);
  container(g, 2070, 2, 300, 116, CTN[0]);
  container(g, 2404, 2, 190, 116, ['#E4EDF2', '#B9C8CF', '#FFFFFF']);
  /* مبنى البوابة: منه يدخل العمال */
  {
    const x0 = W0 - 392;
    q = g.createLinearGradient(0, -322, 0, 0);
    q.addColorStop(0, '#8C99A2');
    q.addColorStop(1, '#6F7C86');
    g.fillStyle = q;
    g.fillRect(x0, -322, R - x0, 322);
    for (let y = -300; y < -20; y += 34) box(g, x0, y, R - x0, 2, '#5F6B7555');
    box(g, x0, -60, R - x0, 60, '#4C5862');
    box(g, x0, -64, R - x0, 5, '#E9B51E');
    box(g, x0 - 16, -340, R - x0 + 16, 22, '#3C474F');
    box(g, x0 - 16, -340, R - x0 + 16, 5, '#6C7983');
    box(g, x0, -318, R - x0, 4, '#0002');
  }
  /* عمود كشافات */
  for (const x of [518, 1262, 2046]) {
    box(g, x - 5, -500, 10, 500, '#8D979E');
    box(g, x + 2, -500, 3, 500, '#5C666D');
    rr(g, x - 44, -520, 88, 14, 3, '#59636A');
    for (let i = 0; i < 4; i++) rr(g, x - 40 + i * 21, -516, 16, 12, 2, '#FFF3D2');
  }
}
