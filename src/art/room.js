/* ========== المكان ========== */
const cv = $('#cv'),
  c = cv.getContext('2d');
let W = 0,
  H = 0,
  D = 1,
  S = 1,
  CY = 0;
/* عرض المخزن الحالي يتغير من مستوى إلى آخر، وRX فرقه عن أول مخزن */
let WW = 1760,
  RX = 0,
  DX = 1518,
  DOORX = [1444, 1592],
  LAMPX = [],
  lamps = [],
  WINL = [];
const TOP = -560,
  FRONT = 96,
  WALK = 40,
  PAD = 260,
  F1 = 'Changa',
  MIDY = (TOP + FRONT) / 2,
  DEEP = 190;
const cam = { x: sp(1201, 26, 10), y: sp(MIDY, 30, 11), z: sp(1, 30, 10.5), sh: 0, shx: 0, shy: 0, b: 0 };
const kz = () => S * cam.z.v,
  X = (x) => W / 2 + (x - cam.x.v) * kz(),
  Y = (y) => CY / 2 + (y - cam.y.v) * kz(),
  UX = (x) => (x - W / 2) / kz() + cam.x.v,
  UY = (y) => (y - CY / 2) / kz() + cam.y.v;
const toWorld = (g = c, q = 1) => {
  const k = kz();
  g.setTransform(D * q * k, 0, 0, D * q * k, D * q * (W / 2 - cam.x.v * k + cam.shx), D * q * (CY / 2 - cam.y.v * k + cam.shy));
};
const vw = () => W / S,
  lookAt = (x, y, z) => {
    const hw = W / 2 / (S * z),
      hh = CY / 2 / (S * z);
    cam.x.t = 2 * hw > WW + 80 ? WW / 2 : clamp(x, hw - 40, WW + 40 - hw);
    cam.y.t = clamp(y, TOP + hh, Math.max(FRONT, Math.min(FRONT + DEEP - 30, y + hh)) - hh);
    cam.z.t = z;
  };
const mk = (w, h) => {
  const k = document.createElement('canvas');
  k.width = Math.ceil(w);
  k.height = Math.ceil(h);
  return k;
};
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/* mw: أقصى عرض. إن زاد النص عليه يصغر الخط */
const txt = (g, t, x, y, f, col, al = 'center', mw = 0) => {
  t = dic(t);
  g.font = f;
  if (mw) {
    const w = g.measureText(t).width;
    if (w > mw) g.font = f.replace(/([\d.]+)px/, (q, n) => ((n * mw) / w).toFixed(2) + 'px');
  }
  g.textAlign = al;
  g.direction = LG ? 'ltr' : 'rtl';
  g.fillStyle = col;
  g.fillText(t, x, y);
};
/* اسم المخزن على الجدار، بظل. العرض لا يزيد كثيرا على الاسم العربي */
const wallT = (g, t, x, y, fs, c0, c1, mw) => {
  const e = dic(t);
  g.save();
  g.textAlign = 'center';
  g.font = '800 ' + fs + 'px ' + F1;
  const wa = g.measureText(t).width;
  if (LG) {
    const we = g.measureText(e).width,
      m = mw || Math.max(wa * 1.12, 300);
    if (we > m) {
      fs *= m / we;
      g.font = '800 ' + fs + 'px ' + F1;
    }
    y -= fs * 0.06;
  }
  g.direction = LG ? 'ltr' : 'rtl';
  if (c0) {
    g.fillStyle = c0;
    g.fillText(e, x + 4, y + 4);
  }
  g.fillStyle = c1;
  g.fillText(e, x, y);
  const w = g.measureText(e).width;
  g.restore();
  return w;
};
let wallCv,
  PX = 1;
/* ---------- بضاعة ---------- */
const CART = [
  ['#CFA26C', '#B78850', '#E3C08E', '#A87A45'],
  ['#C08F5A', '#A67644', '#D7AE7B', '#95693A'],
  ['#DBB585', '#C29A67', '#ECCFA6', '#B28A58'],
  ['#B78350', '#9B6B3C', '#CFA06B', '#8A5E33'],
];
function carton(g, x, y, w, h, k = 0, o = {}) {
  const q = CART[k % 4];
  box(g, x, y - h, w, h, q[0]);
  box(g, x + w * 0.72, y - h, w * 0.28, h, q[1] + '66');
  box(g, x, y - h, w, 2.5, q[2]);
  box(g, x, y - 2, w, 2, q[3]);
  box(g, x + w / 2 - 4, y - h, 8, h * 0.42, q[2] + 'AA');
  if (o.up) {
    g.strokeStyle = q[3];
    g.lineWidth = 2;
    const a = x + w * 0.2,
      b = y - h * 0.25;
    for (const d of [0, 8]) {
      g.beginPath();
      g.moveTo(a + d, b + 6);
      g.lineTo(a + d, b - 4);
      g.moveTo(a + d - 3, b - 1);
      g.lineTo(a + d, b - 4.5);
      g.lineTo(a + d + 3, b - 1);
      g.stroke();
    }
  }
  if (o.t) txt(g, o.t, x + w / 2, y - h * 0.32, '700 ' + (o.fs || 11) + 'px ' + F1, q[3], 'center', w - 5);
  if (o.lab) {
    box(g, x + w * 0.58, y - h * 0.62, w * 0.3, h * 0.24, '#F6F1E4');
    box(g, x + w * 0.62, y - h * 0.55, w * 0.2, 1.8, '#8B8375');
    box(g, x + w * 0.62, y - h * 0.48, w * 0.14, 1.8, '#8B8375');
  }
}
function pallet(g, x, y, w = 100) {
  for (const i of [0, 0.5, 1]) box(g, x + (w - 12) * i, y - 11, 12, 9, '#8A6236');
  box(g, x - 1, y - 15, w + 2, 5, '#B98A54');
  box(g, x - 1, y - 15, w + 2, 1.5, '#D2A772');
  box(g, x - 1, y - 3, w + 2, 3, '#A2763F');
}
function sack(g, x, y, w, k) {
  const q = [
    ['#D8CFBC', '#B8AD97'],
    ['#C9BC9F', '#A99B7C'],
    ['#E3DCCB', '#C4BAA4'],
  ][k % 3];
  g.fillStyle = q[0];
  g.beginPath();
  g.moveTo(x + 4, y);
  g.quadraticCurveTo(x - 4, y - 9, x + 5, y - 18);
  g.quadraticCurveTo(x + w / 2, y - 22, x + w - 5, y - 18);
  g.quadraticCurveTo(x + w + 4, y - 9, x + w - 4, y);
  g.closePath();
  g.fill();
  g.fillStyle = q[1];
  g.beginPath();
  g.moveTo(x + 4, y);
  g.quadraticCurveTo(x + w / 2, y - 6, x + w - 4, y);
  g.closePath();
  g.fill();
  box(g, x + w * 0.32, y - 14, w * 0.36, 6, '#3F7A9E55');
}
function drumAt(g, x, y, col = ['#2F6B8F', '#214E6B', '#5A95B8'], o = {}) {
  const w = 34,
    h = 52;
  g.save();
  g.translate(x, y);
  if (o.r) g.rotate(o.r);
  g.fillStyle = col[0];
  rr(g, -w / 2, -h, w, h, 3);
  g.fill();
  box(g, -w / 2, -h, 8, h, col[2] + '88');
  box(g, w / 2 - 10, -h, 10, h, col[1]);
  for (const k of [0.3, 0.66]) box(g, -w / 2 - 1, -h * k - 2, w + 2, 4, col[1]);
  oval(g, 0, -h, w / 2, 4.5, col[2]);
  oval(g, 0, -h, w / 2 - 4, 3, col[1]);
  if (o.haz) {
    g.save();
    g.translate(-1, -26);
    g.rotate(Math.PI / 4);
    box(g, -7, -7, 14, 14, '#FFC21A');
    g.restore();
    box(g, -2, -32, 2.5, 8, '#20242B');
    box(g, -2, -22, 2.5, 2.5, '#20242B');
  }
  g.restore();
}
function bins(g, x, y, n, cols) {
  for (let i = 0; i < n; i++) {
    const q = cols[i % cols.length],
      a = x + i * 32;
    g.fillStyle = q;
    poly(g, q, a, y - 26, a + 29, y - 26, a + 26, y, a + 3, y);
    box(g, a - 1, y - 28, 31, 4, q);
    box(g, a + 17, y - 24, 9, 22, '#0002');
    box(g, a + 8, y - 16, 13, 7, '#F6F1E4');
  }
}
function rolls(g, x, y, rows) {
  for (const [dx, dy, r, k] of rows) {
    oval(g, x + dx, y - dy, r, r, k ? '#C9BBA2' : '#E7DDC8');
    oval(g, x + dx, y - dy, r * 0.62, r * 0.62, k ? '#B8A98E' : '#D3C6AC');
    oval(g, x + dx, y - dy, r * 0.24, r * 0.24, '#6E604A');
  }
}
function wrapped(g, x, y, w, h) {
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) carton(g, x + (j * w) / 2, y - (i * h) / 3, w / 2 - 1, h / 3 - 1, i + j);
  g.fillStyle = '#DDEAF055';
  g.fillRect(x - 2, y - h - 2, w + 4, h + 2);
  g.fillStyle = '#FFFFFF55';
  for (const k of [0.1, 0.38, 0.7])
    poly(g, '#FFFFFF3A', x + w * k, y - h, x + w * (k + 0.09), y - h, x + w * (k - 0.04), y, x + w * (k - 0.1), y);
  for (let i = 1; i < 6; i++) box(g, x - 2, y - (h * i) / 6, w + 4, 1.2, '#FFFFFF44');
}
/* ---------- رف ---------- */
const LV = [0, -112, -224, -336];
function rackBack(g, x, w) {
  for (const k of [x + 9, x + w - 3]) {
    box(g, k, -366, 8, 366, '#1E4160');
  }
  g.strokeStyle = '#28527599';
  g.lineWidth = 4;
  for (let y = -20; y > -340; y -= 80) {
    g.beginPath();
    g.moveTo(x + 12, y);
    g.lineTo(x + w, y - 80);
    g.stroke();
  }
  for (const l of LV.slice(1)) {
    box(g, x + 8, l - 7, w - 4, 7, '#B85A22');
    box(g, x, l - 2, w + 6, 4, '#6F7B86');
  }
}
function rackFront(g, x, w) {
  for (const l of LV.slice(1)) {
    box(g, x, l, w, 13, '#E8772E');
    box(g, x, l, w, 3, '#FF9A54');
    box(g, x, l + 10, w, 3, '#C25C1C');
    for (const k of [x + 8, x + w - 16]) {
      box(g, k, l - 3, 10, 19, '#C25C1C');
      oval(g, k + 5, l + 2, 1.5, 1.5, '#5C2A0C');
      oval(g, k + 5, l + 11, 1.5, 1.5, '#5C2A0C');
    }
  }
  for (const k of [x - 3, x + w - 7]) {
    box(g, k, -372, 11, 372, '#2F628C');
    box(g, k, -372, 3, 372, '#4C86B4');
    box(g, k + 8.5, -372, 2.5, 372, '#234C6E');
    for (let y = -364; y < -6; y += 13) box(g, k + 4.6, y, 2.6, 5, '#173449');
    box(g, k - 3, -5, 17, 5, '#234C6E');
  }
  for (const k of [x - 3, x + w - 7]) {
    box(g, k - 1, -46, 13, 46, '#FFC21A');
    for (let i = 0; i < 4; i++)
      poly(g, '#20242B', k - 1, -46 + i * 13 + 4, k + 12, -46 + i * 13 - 4, k + 12, -46 + i * 13 + 2.5, k - 1, -46 + i * 13 + 10);
  }
  box(g, x + w / 2 - 24, -98, 48, 14, '#FFC21A');
  txt(g, '500 كجم', x + w / 2, -87.5, '700 11px ' + F1, '#20242B', 'center', 44);
}
/* ---------- الحائط والأرض: يرسمان مرة واحدة ---------- */
/* مساحة اللوحة محدودة في الهواتف، فتقل الدقة قليلا في المخازن الواسعة */
function paintWall() {
  const w = WW + PAD * 2,
    h = FRONT - TOP + DEEP;
  PX = Math.min(S * D * 1.35, 2.6, 8000 / w, Math.sqrt(12e6 / (w * h)));
  if (!wallCv) wallCv = mk(1, 1);
  wallCv.width = Math.ceil(w * PX);
  wallCv.height = Math.ceil(h * PX);
  const g = wallCv.getContext('2d');
  g.setTransform(PX, 0, 0, PX, PAD * PX, -TOP * PX);
  WINL = [];
  g.save();
  PAINT[ST.id](g, -PAD, WW + PAD, WW, rnd(77));
  g.restore();
  paintDoor(g);
}
/* فتحة الباب الكبير وإطاره */
function paintDoor(g) {
  g.clearRect(DOORX[0], -236, DOORX[1] - DOORX[0], 236);
  box(g, DOORX[0] - 13, -240, 13, 240, '#FFC21A');
  box(g, DOORX[1], -240, 13, 240, '#FFC21A');
  for (const k of [DOORX[0] - 13, DOORX[1]])
    for (let i = 0; i < 11; i++)
      poly(g, '#20242B', k, -240 + i * 24 + 12, k + 13, -240 + i * 24, k + 13, -240 + i * 24 + 10, k, -240 + i * 24 + 22);
  rr(g, DOORX[0] - 18, -270, DOORX[1] - DOORX[0] + 36, 36, 5, '#55616E');
  box(g, DOORX[0] - 18, -266, DOORX[1] - DOORX[0] + 36, 4, '#7C8997');
}
function paintGoods(g, L, R, W0, rn) {
  let q = g.createLinearGradient(0, -480, 0, 0);
  q.addColorStop(0, '#727E8C');
  q.addColorStop(0.6, '#8995A2');
  q.addColorStop(1, '#949EA9');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, -TOP);
  for (let x = L; x < R; x += 21) {
    box(g, x, -480, 2, 392, '#5F6B7930');
    box(g, x + 3, -480, 5, 392, '#FFFFFF14');
  }
  /* الحزام السفلي */
  box(g, L, -88, R - L, 88, '#7C8590');
  box(g, L, -92, R - L, 5, '#646E7A');
  box(g, L, -87, R - L, 2, '#97A0AA');
  for (let r = 0; r < 3; r++)
    for (let x = L + (r % 2) * 32; x < R; x += 64) {
      g.strokeStyle = '#6C757F66';
      g.lineWidth = 1.5;
      g.strokeRect(x, -86 + r * 29, 64, 29);
    }
  /* جمالون السقف */
  box(g, L, TOP, R - L, 90, '#39434F');
  q = g.createLinearGradient(0, TOP, 0, -470);
  q.addColorStop(0, '#262E38');
  q.addColorStop(1, '#3F4A57');
  g.fillStyle = q;
  g.fillRect(L, TOP, R - L, 92);
  g.strokeStyle = '#566373';
  g.lineWidth = 6;
  g.lineCap = 'round';
  for (let x = L; x < R; x += 74) {
    g.beginPath();
    g.moveTo(x, -478);
    g.lineTo(x + 37, -542);
    g.lineTo(x + 74, -478);
    g.stroke();
  }
  box(g, L, -548, R - L, 9, '#66748500');
  box(g, L, -546, R - L, 8, '#667485');
  box(g, L, -482, R - L, 10, '#667485');
  box(g, L, -482, R - L, 3, '#8593A3');
  /* شبابيك عالية */
  for (let x = -150; x < WW + 200; x += 172) {
    WINL.push([x, -452, 128, 58]);
    g.clearRect(x, -452, 128, 58);
    g.strokeStyle = '#4B5663';
    g.lineWidth = 6;
    g.strokeRect(x, -452, 128, 58);
    g.lineWidth = 3;
    for (const k of [43, 86]) {
      g.beginPath();
      g.moveTo(x + k, -452);
      g.lineTo(x + k, -394);
      g.stroke();
    }
    box(g, x - 6, -392, 140, 7, '#A5AEB8');
    g.fillStyle = '#FFFFFF18';
    poly(g, '#FFFFFF18', x + 14, -452, x + 40, -452, x + 18, -394, x - 2 + 4, -394);
  }
  /* اسم المكان */
  wallT(g, 'المخزن', 1201, -232, 128, '#4E5966', '#F6EFDD', 404);
  for (let i = 0; i < 70; i++) {
    const x = 1010 + rn() * 390,
      y = -345 + rn() * 130;
    box(g, x, y, rn() * 16 + 3, 1.2 + rn() * 1.6, '#8995A2' + (rn() < 0.5 ? 'AA' : '77'));
  }
  box(g, 1030, -200, 342, 6, '#FFC21A');
  for (let x = 1030; x < 1372; x += 20) poly(g, '#2A313A', x, -194, x + 7, -200, x + 16, -200, x + 9, -194);
  /* لوحة الكهرباء */
  rr(g, 996, -176, 46, 64, 3, '#A9B3BC');
  box(g, 1000, -172, 38, 56, '#BCC5CD');
  box(g, 1033, -150, 3, 10, '#5E6974');
  poly(g, '#FFC21A', 1019, -168, 1030, -149, 1008, -149);
  box(g, 1018, -162, 2, 7, '#20242B');
  box(g, 1018, -153.5, 2, 2, '#20242B');
  g.strokeStyle = '#8D98A3';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(1019, -176);
  g.lineTo(1019, -380);
  g.stroke();
  /* مخرج الطوارئ */
  box(g, 54, -196, 102, 196, '#5A6571');
  box(g, 61, -189, 88, 189, '#2F7A5B');
  box(g, 61, -189, 88, 5, '#4C9A79');
  box(g, 67, -180, 76, 78, '#38886A');
  box(g, 67, -94, 76, 86, '#38886A');
  box(g, 70, -112, 70, 8, '#D5DBDF');
  box(g, 70, -106, 70, 2.5, '#98A2AB');
  box(g, 104, -189, 2.5, 189, '#23614A');
  rr(g, 58, -244, 94, 36, 4, '#1D8A57');
  /* الطفاية */
  box(g, 180, -172, 26, 26, '#D13B2E');
  g.fillStyle = '#fff';
  g.fill(P2('M190-150v-12h6v12zM191-164h4v-4h-4zM196-163l6-3v2l-6 3z'));
  /* الأرض */
  q = g.createLinearGradient(0, 0, 0, FRONT + DEEP);
  q.addColorStop(0, '#8F8F8A');
  q.addColorStop(0.06, '#A9A8A1');
  q.addColorStop(0.45, '#94928A');
  q.addColorStop(1, '#77756E');
  g.fillStyle = q;
  g.fillRect(L, 0, R - L, FRONT + DEEP);
  box(g, L, 0, R - L, 3, '#6D6E6C');
  for (let i = 0; i < 60; i++)
    oval(g, L + rn() * (R - L), 14 + rn() * (80 + DEEP), 10 + rn() * 50, 1.5 + rn() * 4, rn() < 0.5 ? '#FFFFFF10' : '#0000000C');
  for (let x = L + 60; x < R; x += 230) {
    g.strokeStyle = '#7F7E7830';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, 3);
    g.lineTo(x - 62, FRONT + DEEP);
    g.stroke();
  }
  box(g, L, 15, R - L, 4, '#E9B51E');
  box(g, L, 80, R - L, 5, '#E9B51E');
  for (let i = 0; i < 46; i++) box(g, L + rn() * (R - L), 14 + (rn() < 0.5 ? 0 : 65), 4 + rn() * 12, 5, '#A5A49D');
  g.save();
  g.beginPath();
  g.rect(50, 19, 122, 61);
  g.clip();
  for (let x = 0; x < 220; x += 24) poly(g, '#E9B51E88', x, 80, x + 10, 80, x + 44, 19, x + 34, 19);
  g.restore();
  /* رفوف وبضاعة ثابتة */
  for (const [x, w] of [
    [385, 230],
    [730, 240],
  ]) {
    oval(g, x + w / 2, 4, w / 2 + 14, 8, '#1B202733');
    rackBack(g, x, w);
  }
  const sk = (x, y, n) => {
    for (let r = 0; r < n; r++) for (let i = 0; i < 2; i++) sack(g, x + i * 46 + (r % 2) * 3, y - r * 17, 46, r + i);
  };
  pallet(g, 398, 0, 96);
  sk(400, -15, 4);
  pallet(g, 506, 0, 96);
  wrapped(g, 508, -15, 92, 76);
  carton(g, 398, -112, 46, 38, 0, { up: 1 });
  carton(g, 448, -112, 56, 56, 2, { lab: 1 });
  carton(g, 508, -112, 40, 32, 1);
  carton(g, 511, -144, 34, 24, 3);
  carton(g, 552, -112, 54, 46, 0, { up: 1 });
  bins(g, 398, -224, 3, ['#C8452F', '#2F6B8F', '#D99A1E']);
  rolls(g, 502, -224, [
    [16, 16, 16, 0],
    [50, 16, 16, 1],
    [84, 16, 16, 0],
    [33, 45, 16, 1],
    [67, 45, 16, 0],
  ]);
  carton(g, 396, -336, 62, 54, 1, { t: 'زجاج', fs: 15 });
  carton(g, 462, -336, 50, 40, 2);
  carton(g, 466, -376, 40, 26, 0);
  carton(g, 520, -336, 80, 60, 3, { lab: 1 });
  pallet(g, 742, 0, 98);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) carton(g, 744 + i * 32, -15 - r * 34, 31, 33, r + i);
  carton(g, 760, -83, 48, 28, 2);
  drumAt(g, 868, 0, ['#4F7F58', '#3A6142', '#7BA883']);
  drumAt(g, 904, 0, ['#4F7F58', '#3A6142', '#7BA883']);
  drumAt(g, 940, 0, ['#4F7F58', '#3A6142', '#7BA883']);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 2; i++) sack(g, 744 + i * 46 + (r % 2) * 3, -112 - r * 17, 46, r + i + 1);
  carton(g, 842, -112, 54, 48, 3, { up: 1 });
  rolls(g, 744, -224, [
    [17, 17, 17, 1],
    [53, 17, 17, 0],
    [35, 48, 17, 0],
  ]);
  carton(g, 822, -224, 60, 50, 0, { lab: 1 });
  bins(g, 890, -224, 2, ['#2F6B8F', '#C8452F']);
  carton(g, 742, -336, 58, 46, 2, { up: 1 });
  carton(g, 803, -336, 46, 58, 1, { t: 'أدوات', fs: 13 });
  for (const [x, w] of [
    [385, 230],
    [730, 240],
  ])
    rackFront(g, x, w);
}
