/* ========== الناس: هيكل جانبي بمفاصل، والحركة بنوابض ========== */
const SKIN = [
  ['#EBC29E', '#CF9D78'],
  ['#D9A67C', '#B78059'],
  ['#B98059', '#965F40'],
  ['#8A5A3C', '#69422A'],
];
const LOOK = {
  me: {
    n: '',
    s: 1,
    h: '#2A1F1A',
    top: ['#33536E', '#253F56'],
    pant: ['#2E3947', '#212935'],
    vest: ['#F26B21', '#C64F10'],
    helm: ['#F8F7F1', '#C9CFD0'],
    hair: 1,
    beard: 0.55,
    tall: 1.03,
  },
  walid: {
    n: 'وليد',
    s: 2,
    h: '#1E1613',
    top: ['#6D7F93', '#546579'],
    pant: ['#3A4654', '#29323E'],
    vest: ['#D5DF45', '#A6B02A'],
    hair: 1,
    mst: 1,
    vo: 122,
  },
  jaber: {
    n: 'جابر',
    s: 1,
    h: '#6B6259',
    top: ['#8C5A3C', '#6E432B'],
    pant: ['#3F3A36', '#2D2926'],
    vest: ['#D5DF45', '#A6B02A'],
    cap: ['#2F6B8F', '#22516E'],
    beard: 0.9,
    bc: '#CFC8BD',
    vo: 98,
  },
  hanaa: {
    n: 'هناء',
    f: 1,
    s: 0,
    top: ['#4F7C74', '#3A6059'],
    pant: ['#2F3D4C', '#222D39'],
    vest: ['#D5DF45', '#A6B02A'],
    hij: ['#F0E3CF', '#D2BF9F', '#B8A27F'],
    vo: 222,
    tall: 0.95,
  },
  saeed: {
    n: 'سعيد',
    s: 3,
    h: '#15100E',
    top: ['#C9B18A', '#A78F69'],
    pant: ['#4A5140', '#363C2E'],
    vest: ['#D5DF45', '#A6B02A'],
    hair: 1,
    beard: 0.35,
    vo: 136,
    tall: 1.04,
  },
  reda: {
    n: 'رضا',
    s: 0,
    h: '#7A4A2C',
    top: ['#5E6E8C', '#48556F'],
    pant: ['#54483C', '#3D342B'],
    vest: ['#D5DF45', '#A6B02A'],
    hair: 2,
    glass: 1,
    vo: 150,
    tall: 0.98,
  },
  karim: {
    n: 'كريم',
    s: 1,
    h: '#241A15',
    top: ['#A8483A', '#843327'],
    pant: ['#334155', '#243040'],
    vest: ['#D5DF45', '#A6B02A'],
    cap: ['#3A3F48', '#292D34'],
    vo: 140,
  },
  salwa: {
    n: 'سلوى',
    f: 1,
    s: 2,
    top: ['#7B5C86', '#5E4467'],
    pant: ['#3A3040', '#2A2230'],
    vest: ['#D5DF45', '#A6B02A'],
    hij: ['#3E5C78', '#2D4559', '#203344'],
    vo: 206,
    tall: 0.96,
  },
  mona: {
    n: 'منى',
    f: 1,
    s: 1,
    top: ['#A65B4A', '#854537'],
    pant: ['#33404E', '#25303B'],
    vest: ['#D5DF45', '#A6B02A'],
    hij: ['#6E9A7C', '#557B62', '#40614C'],
    vo: 214,
    tall: 0.94,
  },
  hasan: {
    n: 'حسن',
    s: 2,
    h: '#8B8780',
    top: ['#4C6B8A', '#38526C'],
    pant: ['#4A443C', '#363029'],
    vest: ['#D5DF45', '#A6B02A'],
    cap: ['#8E3A2E', '#6E2A20'],
    mst: 1,
    glass: 1,
    vo: 104,
    tall: 0.99,
  },
  yaser: {
    n: 'ياسر',
    s: 3,
    h: '#17110E',
    top: ['#3F7F6A', '#2E6250'],
    pant: ['#3B3F4A', '#2A2D36'],
    vest: ['#D5DF45', '#A6B02A'],
    hair: 1,
    beard: 0.95,
    vo: 112,
    tall: 1.06,
  },
};
const HIP = -72.3,
  TL = 43,
  UA = 25,
  FA = 23,
  TH = 34,
  SH = 33;
/* وضعيات: ميل الجذع، نزول الحوض، ميل الرأس، يد قريبة، يد بعيدة، قدم قريبة، قدم بعيدة */
const POSE = {
  idle: [0.03, 0, 0, [5, 45], [-2, 45], [5, 0], [-8, 0]],
  look: [-0.06, 0, -0.22, [5, 45], [-2, 45], [7, 0], [-9, 0]],
  carry: [-0.1, 0, 0.02, [25, 24], [29, 17], [6, 0], [-8, 0]],
  clip: [0.06, 0, 0.42, [20, 22], [24, 15], [5, 0], [-8, 0]],
  push: [0.34, 4, -0.12, [37, 12], [40, 5], [4, 0], [-18, 0]],
  mop: [0.2, 3, 0.22, [24, 22], [14, 6], [10, 0], [-10, 0]],
  up: [-0.12, -1, -0.35, [17, -39], [10, -36], [6, 0], [-8, 0]],
  reach: [0.1, 0, -0.1, [40, -6], [34, 2], [8, 0], [-10, 0]],
  crouch: [0.62, 31, -0.15, [30, 34], [22, 38], [13, 0], [-16, 3]],
  halt: [-0.26, 3, -0.05, [27, -12], [24, 2], [17, 0], [-13, 0]],
  shock: [-0.2, 2, -0.18, [21, -27], [-19, -20], [12, 0], [-12, 0]],
  duck: [0.72, 22, 0.1, [20, -24], [12, -20], [12, 0], [-13, 0]],
  thumb: [-0.04, 0, -0.05, [25, 4], [-2, 45], [6, 0], [-8, 0]],
  wave: [-0.05, 0, -0.08, [17, -42], [-2, 45], [6, 0], [-8, 0]],
  shrug: [0.0, 0, 0.08, [22, 14], [-19, 14], [6, 0], [-8, 0]],
  phone: [0.04, 0, 0.18, [13, -6], [-2, 45], [6, 0], [-8, 0]],
  fallB: [-0.1, 6, -0.3, [14, -34], [-24, -26], [24, 20], [8, 8]],
  lieB: [0.06, 0, -0.1, [-22, -14], [20, 30], [13, 3], [-2, 0]],
  fallF: [0.18, 2, -0.35, [30, -20], [24, -28], [-8, 6], [8, 14]],
  lieF: [0.02, 0, -0.42, [24, -22], [27, -10], [4, 0], [-6, 2]],
  sit: [-0.3, 56, 0.1, [13, -17], [-20, 38], [41, 2], [33, 0]],
  sitUp: [-0.16, 56, -0.05, [17, 26], [-19, 38], [41, 2], [33, 0]],
  drive: [-0.1, 0, 0, [29, 22], [33, 17], [27, 27], [31, 27]],
  climb: [-0.02, 0, -0.3, [21, -28], [21, -6], [13, 18], [13, 2]],
  hang: [0.0, 0, -0.38, [7, -47], [-5, -47], [8, 4], [-6, 1]],
  limp: [0.1, 3, 0.12, [8, 40], [14, 18], [5, 0], [-8, 0]],
  sling: [0.02, 0, 0.06, [5, 45], [16, 20], [5, 0], [-8, 0]],
  chain: [-0.05, 0, -0.3, [13, -36], [15, -20], [7, 0], [-9, 0]],
  cough: [0.24, 4, 0.34, [15, -13], [7, 20], [8, 0], [-9, 0]],
  drink: [-0.05, 0, -0.24, [15, -19], [-2, 45], [6, 0], [-8, 0]],
  pull: [-0.3, 5, 0.04, [33, 14], [36, 8], [15, 0], [-9, 0]],
  heave: [0.8, 20, 0.02, [21, 41], [28, 43], [14, 0], [-12, 0]],
  ache: [0.44, 5, 0.16, [-9, 25], [13, 33], [6, 0], [-9, 0]],
  ouch: [0.1, 3, 0.3, [18, 8], [15, 10], [7, 0], [-9, 0]],
  stoop: [0.52, 10, 0.05, [33, 16], [30, 20], [11, 0], [-12, 0]],
  float: [-0.14, 0, -0.2, [30, -13], [-28, -10], [8, 6], [-6, 2]],
  shut: [-0.1, 0, -0.1, [34, -14], [36, -4], [9, 0], [-10, 0]],
};
function Man(id, x = 0, o = {}) {
  const L = LOOK[id],
    q = {};
  const K = {
    lean: [90, 12],
    hy: [160, 16],
    hd: [110, 12],
    nx: [150, 14],
    ny: [150, 14],
    fx: [140, 14],
    fy: [140, 14],
    ax: [210, 20],
    ay: [210, 20],
    bx: [210, 20],
    by: [210, 20],
    rot: [90, 11],
    sq: [260, 13],
  };
  /* المسؤول أهدأ من غيره: مفاصله تصل بلا ارتداد */
  if (id === 'me') for (const k in K) if (k !== 'sq') K[k] = [K[k][0] * 0.8, 2 * Math.sqrt(K[k][0] * 0.8) * 0.97];
  for (const k in K) q[k] = sp(0, K[k][0], K[k][1]);
  const m = {
    id,
    L,
    q,
    x,
    tx: x,
    y: 0,
    z: 0,
    vz: 0,
    d: -1,
    v: 104,
    w: 0,
    ph: Math.random(),
    t: Math.random() * 9,
    pose: 'idle',
    arms: null,
    mood: 'calm',
    blink: 1 + Math.random() * 3,
    talk: 0,
    op: 0,
    helm: false,
    tn: id === 'me' ? sp(o.d || -1, 170, 25.5) : sp(o.d || -1, 460, 34),
    sc: 1,
    layer: 'mid',
    prop: null,
    look: 0,
    rotT: 0,
    air: 0,
    hurt: null,
    alpha: 1,
    done: null,
    tilt: 0,
    ...o,
  };
  setPose(m, m.pose, 1);
  return m;
}
function setPose(m, k, snap) {
  m.pose = k;
  const p = POSE[k],
    q = m.q;
  q.lean.t = p[0];
  q.hy.t = p[1];
  q.hd.t = p[2];
  q.nx.t = p[3][0];
  q.ny.t = p[3][1];
  q.fx.t = p[4][0];
  q.fy.t = p[4][1];
  q.ax.t = p[5][0];
  q.ay.t = p[5][1];
  q.bx.t = p[6][0];
  q.by.t = p[6][1];
  if (snap)
    for (const e in q) {
      q[e].v = q[e].t;
      q[e].s = 0;
    }
}
const armsOf = (m) => (m.arms ? POSE[m.arms] : null);
const go = (m, x, v, arms) =>
  new Promise((r) => {
    m.oi = (m.oi || 0) + 1;
    m.tx = x;
    if (v) m.v = v;
    if (arms !== undefined) m.arms = arms;
    if (Math.abs(x - m.x) > 1) m.d = x > m.x ? 1 : -1;
    m.done = r;
  });
/* خطوة القدم: ثابتة على الأرض ثم ترتفع وتتقدم */
const foot = (u, a) => {
  u = ((u % 1) + 1) % 1;
  if (u < 0.6) return [a - 2 * a * (u / 0.6), 0];
  const k = (u - 0.6) / 0.4;
  return [-a + 2 * a * smooth(k), Math.sin(k * Math.PI) * 13 * (a / 20)];
};
/* طول الخطوة على قدر السرعة، فلا تنزلق القدم */
const strideK = (v) => clamp(v / 110, 0.5, 1.5),
  stride = (v, dt) => (v * dt) / (66 * strideK(v));
function updateMan(m, dt) {
  const q = m.q;
  m.t += dt;
  const me = m.id === 'me',
    dx = m.tx - m.x,
    mv = Math.abs(dx) > 0.6 && !m.stun;
  if (m.free) {
    const v = Math.abs(m.vx);
    m.x += m.vx * dt;
    m.tx = m.x;
    m.va = v;
    m.sp = v;
    m.ph += stride(v, dt) * (m.vx * m.d < 0 ? -1 : 1);
    m.w += (clamp(v / 60, 0, 1) - m.w) * Math.min(1, dt * 9);
  } else if (mv) {
    let v = m.v;
    if (me) {
      m.sp = Math.min((m.sp || 0) + 720 * dt, m.v, Math.sqrt(1100 * Math.abs(dx)) + 12);
      v = m.va = m.sp;
    }
    const s = Math.min(Math.abs(dx), v * dt);
    m.x += Math.sign(dx) * s;
    m.d = dx > 0 ? 1 : -1;
    m.ph += me ? stride(v, s / v) : s / (66 * Math.max(0.8, Math.min(1.5, m.v / 110)));
    m.w += ((me ? clamp(v / 60, 0.2, 1) : 1) - m.w) * Math.min(1, dt * 10);
  } else {
    if (me) {
      m.sp = 0;
      m.va = 0;
    }
    m.w += (0 - m.w) * Math.min(1, dt * 9);
    if (!m.stun && m.done && Math.abs(dx) <= 0.6) {
      m.x = m.tx;
      const f = m.done;
      m.done = null;
      f();
    }
  }
  if (m.vz || m.z > 0) {
    m.z += m.vz * dt;
    m.vz -= 760 * dt;
    if (m.z <= 0) {
      m.z = 0;
      const v = m.vz;
      m.vz = 0;
      if (m.onLand) {
        const f = m.onLand;
        m.onLand = null;
        f(v);
      }
    }
  }
  q.rot.t = m.rotT;
  for (const k in q) spring(q[k], dt);
  m.tn.t = m.d;
  spring(m.tn, dt);
  if (m.stars > 0) m.stars -= dt;
  m.blink -= dt;
  if (m.blink < -0.12) m.blink = 1.6 + Math.random() * 3;
  if (m.talk > 0) {
    m.talk -= dt;
    m.syl = (m.syl || 0) - dt;
    if (m.syl <= 0) {
      m.syl = 0.075 + Math.random() * 0.06;
      m.op = 0.35 + Math.random() * 0.65;
      if (m.onSyl) m.onSyl(m);
    }
  } else m.op = 0;
  m.opv = (m.opv || 0) + (m.op - (m.opv || 0)) * Math.min(1, dt * 24);
}
/* ---------- الرسم ---------- */
const HSK = P2('M-20-8C-24-37 18-41 23-12C24-6 25-2 25 4C25 16 19 28 9 32C0 34-9 28-13 20C-19 16-21 4-20-8Z');
const HSH = P2('M-20-8C-20 4-18 16-12 20C-8 28 0 34 9 32C2 28-3 20-5 12C-9 2-10-14-6-30C-16-26-21-18-20-8Z');
const BRD = P2('M-14 6C-12 12-8 13-3 12C4 9 8 10 13 11C19 10 23 11 25 8C25 18 19 30 8 34C-2 35-10 29-13 21Z');
const MST = P2('M8 13C11 8 16 9 18 11C20 9 24 9 26 13C22 15 19 15 17 14C14 16 11 15 8 13Z');
const HAIR = [
  null,
  P2('M-21-4C-27-38 6-46 20-32C27-27 26-18 23-12C16-20 6-22-4-20C-8-14-8-6-12-2C-14 4-17 8-18 8C-21 6-21 0-21-4Z'),
  P2('M-21 0C-31-34-6-52 14-42C30-38 28-20 23-10C20-18 14-21 8-20C2-14-6-16-9-10C-10-2-13 6-17 11C-21 8-21 4-21 0Z'),
];
const DOME = P2('M-26-9C-30-46 24-50 27-14C27-12 27-10 26-9Z'),
  DOMES = P2('M-26-9C-28-30-16-38.500-3-38.900C-16-33-18-20-15-9Z'),
  BRIM = P2('M-28-11L26-13C35-13 41-9 40-6C36-4 28-5 20-5L-27-5C-30-7-30-10-28-11Z');
const CAPT = P2('M-22-8C-26-40 20-44 25-13L24-9C10-14-8-12-22-8Z'),
  CAPB = P2('M12-15C26-18 40-12 42-7C34-7 24-8 14-9Z');
const HJB = P2('M-14 34C-30 20-32-20-18-36C-4-50 24-44 28-16C30 2 28 22 18 40C6 48-8 46-14 34Z'),
  HJF = P2('M4-25C16-28 24-20 25-8C26 6 24 22 12 32C2 26-4 12-4-2C-5-14-2-23 4-25Z');
function drawHead(c, m, L, sk) {
  const q = m.q,
    bl = m.blink < 0,
    mo = m.mood;
  if (L.hij) {
    c.fillStyle = L.hij[0];
    c.fill(HJB);
    c.save();
    c.clip(HJB);
    c.fillStyle = L.hij[1];
    c.fill(P2('M-34-40C-20-44-12-48-8-46C-20-30-18 10-4 46L-34 46Z'));
    c.restore();
    c.fillStyle = sk[0];
    c.fill(HJF);
    c.save();
    c.clip(HJF);
    c.fillStyle = sk[1];
    c.globalAlpha = 0.5;
    c.fill(P2('M4-25C-6-20-8 10 12 32C-4 26-14 0-6-24Z'));
    c.restore();
  } else {
    c.fillStyle = sk[0];
    c.fill(HSK);
    c.fillStyle = sk[1];
    c.globalAlpha = 0.55;
    c.fill(HSH);
    c.globalAlpha = 1;
    if (L.beard) {
      c.fillStyle = L.bc || L.h;
      c.globalAlpha = L.beard;
      c.fill(BRD);
      c.globalAlpha = 1;
    }
    if (L.hair && !m.helm && !L.bean) {
      c.fillStyle = L.h;
      c.fill(HAIR[L.hair]);
    } else if ((!L.cap && !L.bean) || m.helm) {
      c.fillStyle = L.h;
      c.fill(P2('M-20-12L-12-14C-10-4-12 6-17 9C-21 4-21-4-20-12Z'));
    } else {
      c.fillStyle = L.h;
      c.fill(P2('M-20-12L-11-14C-9-2-11 8-17 11C-21 6-21-4-20-12Z'));
    }
    oval(c, -9, 4, 4.5, 7, sk[0]);
    c.fillStyle = sk[1];
    c.fill(P2('M-11 1C-7-2-6 3-8 8C-10 7-9 4-11 1Z'));
  }
  /* العينان والحاجبان */
  const sh = mo === 'shock' ? 1.35 : mo === 'pain' ? 0.1 : mo === 'dizzy' ? 0.55 : 1,
    lx = clamp((m.look || 0) * 1.5, -1.5, 1.5) + 1,
    ly = mo === 'down' ? 1.6 : 0;
  for (const [x, w] of [
    [8, 1],
    [19, 0.76],
  ]) {
    if (bl || mo === 'pain') {
      line(c, 2.2, '#2A1D18', x - 4 * w, -1, x + 4 * w, mo === 'pain' ? -3 : -1);
      if (mo === 'pain') line(c, 2.2, '#2A1D18', x - 4 * w, -5, x + 4 * w, -3);
    } else {
      oval(c, x, -2, 4 * w, 4.2 * sh, '#FFFDF8');
      oval(c, x + lx * w, -1.5 + ly, 2.5 * w + 0.3, 2.9, '#1E1512');
      if (sh === 1) {
        c.strokeStyle = sk[1];
        c.lineWidth = 2.2;
        c.beginPath();
        c.arc(x, -1.5, 4.4 * w, Math.PI * 1.08, Math.PI * 1.92);
        c.stroke();
      }
    }
  }
  const b = mo === 'shock' ? -5 : mo === 'happy' ? -2 : mo === 'focus' ? 1.5 : 0,
    bt = mo === 'focus' ? 2.2 : mo === 'pain' || mo === 'sad' ? -2.6 : 0;
  c.lineCap = 'round';
  line(c, 2.8, L.hij ? '#4A3228' : L.bc && L.age ? L.bc : L.h, 3, -10 + b - bt * 0.4, 12.5, -10 + b + bt * 0.6);
  line(c, 2.6, L.hij ? '#4A3228' : L.h, 16.5, -10 + b + bt * 0.5, 22, -9.5 + b - bt * 0.2);
  c.fillStyle = sk[1];
  c.fill(P2('M21-1C25 4 28 7 27 10C26 12 22 12 20 11C21 7 21 3 21-1Z'));
  if (L.mst) {
    c.fillStyle = L.h;
    c.fill(MST);
  }
  const o = m.opv || 0;
  c.fillStyle = '#5B231C';
  if (mo === 'shock' || mo === 'yell') {
    oval(c, 16, 21, mo === 'yell' ? 5.5 : 4, mo === 'yell' ? 6.5 : 5.5, '#5B231C');
    oval(c, 16, 24, 3, 2, '#B5564A');
  } else if (o > 0.12) oval(c, 16, 20, 4.5, 1.2 + o * 3.6, '#5B231C');
  else {
    c.strokeStyle = L.beard > 0.6 ? '#7A3B30' : '#7A3B30';
    c.lineWidth = 2.2;
    c.beginPath();
    if (mo === 'happy') {
      c.moveTo(9, 18);
      c.quadraticCurveTo(16, 25, 23, 17);
    } else if (mo === 'pain' || mo === 'sad') {
      c.moveTo(10, 22);
      c.quadraticCurveTo(16, 16, 22, 21);
    } else {
      c.moveTo(11, 20);
      c.quadraticCurveTo(16, 21.5, 21, 19);
    }
    c.stroke();
  }
  if (L.glass) {
    c.strokeStyle = '#2B2F36';
    c.lineWidth = 1.8;
    rr(c, 2.5, -8, 11.5, 11, 4);
    c.stroke();
    rr(c, 15.5, -8, 9, 11, 4);
    c.stroke();
    line(c, 1.6, '#2B2F36', 2.5, -3, -9, -2);
  }
  if (m.helm) {
    const h = L.helm || ['#FFC21A', '#D99500'];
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
    if (gearOf(m).lamp) headLamp(c);
  } else if (L.bean) {
    c.fillStyle = L.bean[0];
    c.fill(P2('M-23-10C-27-43 22-46 26-15L25-9C10-14-8-13-22-7Z'));
    c.fillStyle = L.bean[1];
    c.fill(P2('M-23-13C-8-19 12-20 26-17L25.500-8C10-13-8-12-22.500-6Z'));
    if (L.bean[2]) oval(c, 0, -41, 6, 6, L.bean[2]);
  } else if (L.cap) {
    c.fillStyle = L.cap[0];
    c.fill(CAPT);
    c.fillStyle = L.cap[1];
    c.fill(CAPB);
    c.globalAlpha = 0.6;
    c.fill(P2('M-22-8C-25-30-10-38-4-37C-14-30-15-18-13-11Z'));
    c.globalAlpha = 1;
  }
  if (m.hurt === 'head') {
    c.fillStyle = '#FBFAF3';
    c.fill(P2('M-21-10L24-19L25-10L-21-1Z'));
    c.fillStyle = '#D8D5C8';
    c.fill(P2('M-21-4L25-13L25-10L-21-1Z'));
    oval(c, 14, -13, 3.5, 2.6, '#D9584A');
  }
  if (m.hurt === 'eye') {
    c.fillStyle = '#FBFAF3';
    c.fill(P2('M-20-9L25-10L25 3L-21 2Z'));
    c.fillStyle = '#D8D5C8';
    c.fill(P2('M-21-1L25 0L25 3L-21 2Z'));
    for (const x of [8, 19]) rr(c, x - 5, -8.5, 10, 9, 3, '#EFEDE2');
  }
  if (m.hurt === 'sick' || L.mask || m.ppe === 'mask') {
    c.fillStyle = '#DCEBF0';
    c.fill(P2('M7 9C12 7 20 6 27 9C29 16 25 25 16 27C9 26 6 17 7 9Z'));
    c.strokeStyle = '#9DBCC8';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(8, 12);
    c.lineTo(-10, 5);
    c.moveTo(11, 23);
    c.lineTo(-9, 12);
    c.moveTo(11, 15);
    c.lineTo(25, 14);
    c.moveTo(11, 19);
    c.lineTo(24, 18.5);
    c.stroke();
  }
  if (L.gog || m.ppe === 'gog') {
    rr(c, 0, -9, 27, 13, 5, '#2B3A46');
    rr(c, 2, -7, 23, 9, 4, '#9FD8E8CC');
    box(c, -20, -5, 21, 4, '#2B3A46');
  }
  if (m.soot) {
    c.fillStyle = '#1C1A1955';
    oval(c, 14, 6, 6, 4, '#1C1A1966', -0.4);
    oval(c, 0, -6, 5, 3, '#1C1A1955', 0.5);
    oval(c, 6, 24, 5, 2.5, '#1C1A1955');
  }
}
const TOR = P2('M-10 3C-12-12-14-26-12-36C-10-43-4-46 2-46C9-46 14-42 15-35C16-24 13-10 12 3C6 6-5 6-10 3Z'),
  TORS = P2('M-10 3C-12-12-14-26-12-36C-10-43-4-46 2-46C-4-40-6-30-5-20C-5-10-3-2-1 5C-5 5-8 4-10 3Z');
function boot(c, x, y, a, col, d) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = col;
  c.fill(P2('M-6-7L4-7C6-3 12-3 14 1C15 3 14 5 13 5L-6 5C-7 2-7-4-6-7Z'));
  c.fillStyle = '#14171C';
  c.fillRect(-6.5, 3.2, 20.5, 2.4);
  if (d) {
    c.fillStyle = '#FFFFFF1C';
    c.fillRect(-5, -6, 3, 8);
  }
  c.restore();
}
function manJoints(m) {
  const q = m.q,
    k = m.w,
    V = m.va === undefined ? m.v : m.va,
    run = clamp((V - 130) / 120, 0, 1),
    a = m.va === undefined ? 20 * lerp(0.86, 1.35, run) * Math.min(1, m.v / 90 + 0.25) : 19.8 * strideK(V);
  let nf = [q.ax.v, q.ay.v],
    ff = [q.bx.v, q.by.v],
    hy = q.hy.v,
    lean = q.lean.v;
  if (k > 0.02) {
    const A = foot(m.ph, a),
      B = foot(m.ph + 0.5, m.limp ? a * 0.55 : a);
    nf = [lerp(nf[0], A[0], k), lerp(nf[1], A[1], k)];
    ff = [lerp(ff[0], B[0], k), lerp(ff[1], B[1], k)];
    hy += k * (2.2 - Math.abs(Math.sin(m.ph * TAU)) * 3.2) + (m.limp ? k * Math.max(0, Math.sin(m.ph * TAU)) * 5 : 0);
    lean += k * lerp(0.05, 0.24, run);
  } else hy += Math.sin(m.t * 2.1) * 0.5;
  let nh = [q.nx.v, q.ny.v],
    fh = [q.fx.v, q.fy.v];
  const ar = armsOf(m);
  if (k > 0.02 && !ar && !m.aim) {
    const s = foot(m.ph, 1)[0];
    nh = [lerp(nh[0], -s * 17 + 5, k), lerp(nh[1], 43 - Math.abs(s) * 4 - run * 14, k)];
    fh = [lerp(fh[0], s * 17 + 3, k), lerp(fh[1], 43 - Math.abs(s) * 4 - run * 14, k)];
  }
  if (ar) {
    const b = Math.sin(m.ph * TAU * 2) * 1.4 * k;
    nh = [ar[3][0], ar[3][1] + b];
    fh = [ar[4][0], ar[4][1] + b];
  }
  const hx = 0,
    Hy = HIP + hy,
    nx = hx + Math.sin(lean) * TL,
    ny = Hy - Math.cos(lean) * TL,
    sx = hx + Math.sin(lean) * (TL - 4) + 1,
    sy = Hy - Math.cos(lean) * (TL - 4);
  if (m.aim) {
    const an = m.d > 0 ? m.aim : Math.PI - m.aim;
    nh = [Math.cos(an) * 37, Math.sin(an) * 37];
  }
  return { hx, Hy, nx, ny, sx, sy, lean, nh, fh, nf, ff };
}
/* من يقع ينزل جسمه إلى الأرض، ولا يبقى معلقا في ارتفاع خصره */
const layY = (J, r) => Math.max(0, -J.Hy - 13) * Math.min(1, Math.abs(Math.sin(r)) * 1.03);
function drawMan(c, m) {
  if (m.alpha <= 0) return;
  const L = m.L,
    q = m.q,
    G = gearOf(m),
    S = L.tall || 1,
    sk = SKIN[L.s],
    J = manJoints(m);
  c.save();
  c.globalAlpha *= m.alpha;
  if (m.cut !== undefined) {
    c.beginPath();
    c.rect(m.x - 260, m.cut - 600, 520, 600);
    c.clip();
  }
  c.translate(m.x, m.y);
  /* الظل */
  const sq = clamp(1 - m.z / 120, 0.35, 1);
  if (m.cut === undefined) oval(c, 0, 1, 30 * sq, 5.5 * sq, '#0B101A44');
  c.translate(0, -m.z);
  {
    const f = m.tn.v;
    c.scale((f < 0 || (f === 0 && m.d < 0) ? -1 : 1) * (0.34 + 0.66 * Math.min(1, Math.abs(f))) * S * m.sc, S * m.sc);
  }
  if (q.rot.v || m.rotT) {
    c.translate(0, J.Hy + layY(J, q.rot.v));
    c.rotate(q.rot.v);
    c.translate(0, -J.Hy);
  }
  if (m.tilt) c.rotate(m.tilt);
  c.lineJoin = 'round';
  const P = L.pant,
    T = L.top,
    V = L.vest;
  const leg = (f, n) => {
    const h = [J.hx + (n ? 1.5 : -2), J.Hy],
      K = ik(h[0], h[1], f[0], -f[1] - 6, TH, SH, -1),
      col = n ? P[0] : P[1];
    limb(c, h[0], h[1], K[0], K[1], 8.2, 6.4);
    c.fillStyle = col;
    c.fill();
    limb(c, K[0], K[1], K[2], K[3], 6.3, 4.9);
    c.fill();
    if (n) {
      c.fillStyle = P[1];
      c.globalAlpha = 0.5;
      limb(c, h[0] - 4, h[1] + 2, K[0] - 3.5, K[1], 3.5, 2.5);
      c.fill();
      limb(c, K[0] - 3.5, K[1], K[2] - 2.5, K[3], 2.6, 2);
      c.fill();
      c.globalAlpha = 1;
    }
    const an = Math.atan2(K[3] - K[1], K[2] - K[0]) - Math.PI / 2,
      up = clamp(f[1] / 13, 0, 1);
    const ba = m.w > 0.4 ? an * 0.55 * up + (up ? up * 0.25 : 0) : clamp(an, -0.9, 0.9) * (f[1] > 2 ? 0.8 : 0);
    if (G.boots) bootPro(c, K[2], K[3] + 1, ba, n);
    else boot(c, K[2], K[3] + 1, ba, n ? '#3A3028' : '#2A221C', n);
  };
  const arm = (h, n) => {
    const s = [J.sx + (n ? -1 : 3), J.sy + 2],
      K = ik(s[0], s[1], s[0] + h[0], s[1] + h[1], UA, FA, 1),
      col = n ? T[0] : T[1];
    if (m.hurt === 'arm' && !n) return;
    limb(c, s[0], s[1], K[0], K[1], 6.4, 5.1);
    c.fillStyle = col;
    c.fill();
    limb(c, K[0], K[1], K[2], K[3], 5, 3.9);
    c.fillStyle = col;
    c.fill();
    if (n && G.watch) {
      const a = Math.atan2(K[3] - K[1], K[2] - K[0]);
      c.save();
      c.translate(lerp(K[0], K[2], G.gloves ? 0.52 : 0.72), lerp(K[1], K[3], G.gloves ? 0.52 : 0.72));
      c.rotate(a);
      rr(c, -2.4, -5.4, 4.8, 10.8, 1.6, '#F26B21');
      oval(c, 0, 0, 3.9, 3.9, '#5C6875');
      oval(c, 0, 0, 3, 3, '#F4F7FA');
      oval(c, 0, 0, 1.2, 1.2, '#F26B21');
      c.restore();
    }
    if (G.gloves) {
      const g = GLV[n ? 0 : 1],
        a = Math.atan2(K[3] - K[1], K[2] - K[0]),
        x = K[2] - Math.cos(a) * 6,
        y = K[3] - Math.sin(a) * 6;
      limb(c, x - Math.cos(a) * 3, y - Math.sin(a) * 3, x, y, 5.6, 5.4);
      c.fillStyle = '#F4F1E6';
      c.fill();
      limb(c, x, y, K[2], K[3], 5, 5.3);
      c.fillStyle = g;
      c.fill();
    } else oval(c, K[2], K[3], 4.7, 4.5, n ? L.glove || m.glove || sk[0] : L.glove2 || m.glove2 || sk[1]);
    if (n && m.hurt === 'hand') {
      oval(c, K[2], K[3], 6.2, 5.8, '#FBFAF3');
      oval(c, K[2] + 1, K[3] + 1.5, 3.2, 2.2, '#E3DFCF');
    }
    m[n ? 'hn' : 'hf'] = K;
    return K;
  };
  if (m.prop && m.prop.back) m.prop.back(c, m, J);
  arm(J.fh, 0);
  leg(J.ff, 0);
  leg(J.nf, 1);
  if (L.f && q.hy.v > 26) {
    const k = ik(J.hx, J.Hy, J.nf[0], -J.nf[1] - 6, TH, SH, -1);
    limb(c, J.hx, J.Hy, k[0], k[1], 11.5, 9.5);
    c.fillStyle = T[0];
    c.fill();
  } else if (L.f) {
    c.fillStyle = T[0];
    c.fill(P2(`M-12 ${J.Hy - 4}L13 ${J.Hy - 4}L15 ${J.Hy + 24}Q2 ${J.Hy + 29}-13 ${J.Hy + 23}Z`));
    c.fillStyle = T[1];
    c.globalAlpha = 0.6;
    c.fill(P2(`M-12 ${J.Hy - 4}L-4 ${J.Hy - 4}L-3 ${J.Hy + 26}L-13 ${J.Hy + 23}Z`));
    c.globalAlpha = 1;
  }
  c.save();
  c.translate(J.hx, J.Hy);
  c.rotate(J.lean);
  const vy = 1 + q.sq.v * 0.1;
  c.scale(1 / vy, vy);
  c.fillStyle = T[0];
  c.fill(TOR);
  if (m.vest !== 0 && L.vest) {
    c.save();
    c.clip(TOR);
    if (G.vest) vestPro(c, V, L.trim);
    else {
      c.fillStyle = V[0];
      c.fillRect(-16, -44, 34, 43);
      c.fillStyle = L.trim || '#F2F5E6';
      c.fillRect(-16, -19, 34, 5.5);
      c.fillRect(4, -46, 5, 28);
      c.fillStyle = '#B9BFB0';
      c.fillRect(-16, -15, 34, 1.5);
    }
    c.fillStyle = V[1];
    c.globalAlpha = 0.75;
    c.fill(TORS);
    c.globalAlpha = 1;
    c.restore();
  } else {
    c.fillStyle = T[1];
    c.globalAlpha = 0.7;
    c.fill(TORS);
    c.globalAlpha = 1;
  }
  if (G.radio) radioOn(c);
  if (G.belt) beltOn(c);
  c.restore();
  if (L.scarf) {
    c.fillStyle = L.scarf[1];
    c.fill(P2(`M${J.nx - 13} ${J.ny + 9}L${J.nx - 15} ${J.ny + 24}L${J.nx - 7} ${J.ny + 25}L${J.nx - 5} ${J.ny + 8}Z`));
    rr(c, J.nx - 11, J.ny - 4, 23, 12, 5.5, L.scarf[0]);
  }
  if (m.hurt === 'arm') {
    c.fillStyle = '#F6F4EA';
    c.fill(P2(`M${J.sx - 7} ${J.sy + 8}L${J.sx + 20} ${J.sy + 13}L${J.sx + 17} ${J.sy + 25}L${J.sx - 5} ${J.sy + 23}Z`));
    line(c, 3, '#F6F4EA', J.sx + 16, J.sy + 14, J.nx + 2, J.ny + 1);
  }
  /* الرأس */
  limb(c, J.nx, J.ny + 4, J.nx + Math.sin(J.lean + q.hd.v) * 8, J.ny - 7, 6, 5.6);
  c.fillStyle = L.hij ? L.hij[1] : sk[1];
  c.fill();
  c.save();
  c.translate(J.nx + Math.sin(J.lean * 0.8 + q.hd.v) * 11 + 1, J.ny - 15 + Math.max(0, q.hd.v) * 3);
  c.rotate(J.lean * 0.55 + q.hd.v + (m.talk > 0 ? Math.sin(m.t * 13) * 0.03 : 0));
  c.scale(0.47, 0.47);
  drawHead(c, m, L, sk);
  c.restore();
  if (m.prop && m.prop.mid) m.prop.mid(c, m, J);
  arm(J.nh, 1);
  if (m.prop && m.prop.front) m.prop.front(c, m, J);
  c.restore();
  if (m.stars > 0) {
    const HD = headAt(m);
    for (let i = 0; i < 4; i++) {
      const a = m.t * 4 + (i * TAU) / 4,
        x = HD[0] + Math.cos(a) * 19,
        y = HD[1] - 19 + Math.sin(a) * 5;
      star(c, x, y, 4.5 * Math.min(1, m.stars * 2), '#FFD23F', a);
    }
  }
}
/* مكان الرأس في المكان، حتى والجسم مائل */
const headAt = (m) => {
  const J = manJoints(m),
    t = (m.L.tall || 1) * m.sc,
    r = m.q.rot.v,
    x = J.nx + 1,
    y = J.ny - 15 - J.Hy,
    a = x * Math.cos(r) - y * Math.sin(r),
    b = x * Math.sin(r) + y * Math.cos(r) + J.Hy + layY(J, r);
  return [m.x + m.tn.v * a * t, m.y - m.z + b * t];
};
const star = (c, x, y, r, f, a = 0) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const R = i % 2 ? r * 0.45 : r,
      t = a + (i * TAU) / 10 - Math.PI / 2;
    c[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * R, y + Math.sin(t) * R);
  }
  c.closePath();
  c.fillStyle = f;
  c.fill();
};
