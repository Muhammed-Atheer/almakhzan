/* ========== الحالة ========== */
const world = $('#world'),
  ui = $('#ui'),
  RM = matchMedia('(prefers-reduced-motion:reduce)').matches,
  KEYS = Object.keys(SKILL);
/* day رقم المستوى، وlog ما حدث في كل مستوى */
const U = { name: '', who: null, day: 1, streak: 0, prev: null, top: null, seen: {}, xp: 0, bal: 0, safe: 0, bad: 0, pen: 0, log: [] };
let N = null,
  M = null,
  mode = 'cover',
  busy = 0,
  timers = [],
  tweens = [],
  hit = 0,
  foc = null,
  fx = [],
  fly = [],
  men = [],
  crew = {},
  av,
  lift = null,
  lift2 = null,
  cart = null,
  cones = 0,
  cred = 3,
  WD = null,
  floorT = null,
  alarm = 0,
  pan = 1201,
  cd = 0,
  armed = 0,
  hb = 0,
  helmK = 0,
  helmA = sp(0, 60, 3.5),
  runK = 0,
  dayH = 6;
const wait = (s) => new Promise((r) => timers.push({ t: s, r })),
  anim = (d, f) => new Promise((r) => tweens.push({ t: 0, d, f, r }));
const ico = (k, s = 26, w = 2) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k] || k}"/></svg>`;
const shake = (v) => {
    if (!RM) cam.sh = Math.max(cam.sh, v);
  },
  buzz = (v) => {
    try {
      navigator.vibrate && navigator.vibrate(v);
    } catch (e) {}
  };
const panel = (cls, h) => {
  ui.className = 'in ' + cls;
  ui.innerHTML = h;
  ui.style.animation = 'none';
};
const toast = (t, cl = '', y = 0.3) => {
  const e = document.createElement('div');
  e.className = 'toast ' + cl;
  e.textContent = t;
  const hb = $('#hint'),
    ht = !hb.hidden && HN.up ? hb.offsetTop + hb.offsetHeight + 10 : 0;
  e.style.top = Math.max(Math.round(CY * y), y < 0.24 ? ht : 0) + 'px';
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  world.append(e);
  setTimeout(() => e.remove(), 1350);
};
/* الإرشاد أسفل المشهد، أو أعلاه أثناء المشي حتى لا يغطي الأرض */
const HN = { t: null, up: 0 },
  hint = (t, up) => {
    const h = $('#hint');
    HN.t = t || null;
    HN.up = up;
    if (!t) {
      h.hidden = true;
      return;
    }
    h.textContent = tv(t);
    h.hidden = false;
    h.style.animation = 'none';
    void h.offsetWidth;
    h.style.animation = '';
    h.style.top = (up ? 68 : CY - h.offsetHeight - 14) + 'px';
    if (up) {
      const y = 78 + h.offsetHeight;
      document.querySelectorAll('.toast').forEach((t) => {
        if (parseFloat(t.style.top) < y) t.style.top = y + 'px';
      });
    }
  };
/* ---------- الكلام ---------- */
const bub = { m: null, l: 0, t: '' };
function say(m, t, l = 2.2) {
  const e = $('#say');
  bub.m = m;
  bub.l = l;
  bub.t = t;
  e.textContent = tv(t);
  e.classList.add('v');
  snd.pop();
  bubTick(0);
}
function bubTick(dt) {
  const e = $('#say');
  if (!bub.m) return;
  bub.l -= dt;
  if (bub.l <= 0) {
    bub.m = null;
    e.classList.remove('v');
    return;
  }
  const p = bub.m.at ? bub.m.at : headAt(bub.m),
    x = X(p[0]),
    y = Y(p[1]) - 26 * kz(),
    w = e.offsetWidth,
    h = e.offsetHeight,
    l = clamp(x - w / 2, 10, W - 10 - w),
    t = clamp(y - h, 60, CY - h - 20);
  e.style.transform = `translate(${l.toFixed(1)}px,${t.toFixed(1)}px)`;
  e.style.setProperty('--ax', clamp(x - l, 18, w - 18) + 'px');
}
const hush = () => {
  bub.l = 0;
  bubTick(0);
};
/* ---------- مؤثرات ---------- */
const ring = (x, y, r, col, l = 0.5, w = 6) => fx.push({ k: 'ring', x, y, r, col, l, L: l, w }),
  burst = (x, y, n, cols, v = 200, r = 5, g = 520) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU,
        s = v * (0.35 + Math.random() * 0.75);
      fx.push({
        k: 'bit',
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - v * 0.4,
        g,
        r: r * (0.6 + Math.random() * 0.7),
        a: Math.random() * TAU,
        va: (Math.random() - 0.5) * 14,
        col: cols[i % cols.length],
        l: 0.5 + Math.random() * 0.4,
        L: 0.8,
      });
    }
  };
const dust = (x, y, n = 8, col = '#D9D4C6') => {
  for (let i = 0; i < n; i++)
    fx.push({
      k: 'puff',
      x: x + (Math.random() - 0.5) * 34,
      y,
      vx: (Math.random() - 0.5) * 90,
      vy: -18 - Math.random() * 30,
      g: -10,
      r: 6 + Math.random() * 9,
      col,
      l: 0.5 + Math.random() * 0.4,
      L: 0.8,
    });
};
const smoke = (x, y, col = '#6B6660', r = 9) =>
  fx.push({
    k: 'puff',
    x: x + (Math.random() - 0.5) * 16,
    y,
    vx: (Math.random() - 0.5) * 16,
    vy: -46 - Math.random() * 26,
    g: -16,
    r: r * (0.7 + Math.random() * 0.7),
    col,
    l: 1.2,
    L: 1.2,
  });
function fxTick(dt) {
  for (const f of fx) {
    f.l -= dt;
    if (f.k !== 'ring') {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vy += f.g * dt;
      f.a = (f.a || 0) + (f.va || 0) * dt;
    }
  }
  fx = fx.filter((f) => f.l > 0);
  for (const p of fly) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 900 * dt;
    p.a += p.va * dt;
    if (p.y >= p.fl && p.vy > 0) {
      if (p.vy > 200 && !p.dead) {
        p.y = p.fl;
        p.vy *= -0.24;
        p.vx *= 0.45;
        p.va *= 0.4;
        if (!p.hitF) {
          p.hitF = 1;
          if (p.on) p.on(p);
        }
      } else {
        p.y = p.fl;
        p.vx = p.vy = p.va = 0;
        p.a = p.rest || 0;
      }
    }
  }
}
function drawFx(back) {
  for (const f of fx) {
    const t = clamp(f.l / f.L, 0, 1);
    if (f.k === 'bolt') {
      if (back) continue;
      c.globalAlpha = 1;
      const n = 7,
        dx = f.x1 - f.x,
        dy = f.y1 - f.y,
        L = Math.hypot(dx, dy) || 1;
      for (const [w, q] of [
        [7, '#8FD8FF88'],
        [2.5, '#FFFFFF'],
      ]) {
        c.strokeStyle = q;
        c.lineWidth = w;
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(f.x, f.y);
        for (let i = 1; i < n; i++) {
          const j = Math.sin(f.sd * i * 7.3) * 13;
          c.lineTo(f.x + (dx * i) / n - (dy / L) * j, f.y + (dy * i) / n + (dx / L) * j);
        }
        c.lineTo(f.x1, f.y1);
        c.stroke();
      }
    } else if (f.k === 'flash') {
      if (back) continue;
      c.globalCompositeOperation = 'lighter';
      radial(c, f.x, f.y, f.r * (1.3 - t * 0.3), [
        [0, `rgba(${f.col},${t})`],
        [0.4, `rgba(${f.col},${t * 0.55})`],
        [1, `rgba(${f.col},0)`],
      ]);
      c.globalCompositeOperation = 'source-over';
    } else if (f.k === 'ring') {
      if (back) continue;
      c.globalAlpha = t;
      c.strokeStyle = f.col;
      c.lineWidth = f.w * t + 0.5;
      c.beginPath();
      c.arc(f.x, f.y, f.r * out3(1 - t) + 4, 0, TAU);
      c.stroke();
    } else if (f.k === 'puff') {
      c.globalAlpha = t * (f.al || 0.5);
      oval(c, f.x, f.y, f.r * (1.7 - t * 0.7), f.r * (1.7 - t * 0.7), f.col);
    } else {
      c.globalAlpha = Math.min(1, t * 2);
      c.save();
      c.translate(f.x, f.y);
      c.rotate(f.a);
      box(c, -f.r / 2, -f.r / 2, f.r, f.r * 0.7, f.col);
      c.restore();
    }
  }
  c.globalAlpha = 1;
}
const crate = (x, y, o = {}) => {
  const p = { x, y, vx: 0, vy: 0, a: 0, va: 0, fl: WALK, w: 44, h: 40, k: 1, ...o };
  fly.push(p);
  return p;
};

/* ========== التجهيز ========== */
function setup(set) {
  for (const k in HZ) delete HZ[k];
  const gd = ST.id === 'goods';
  for (const i of IDS) {
    const d = HAZ[i];
    HZ[i] = {
      id: i,
      on: set.includes(i),
      st: 'raw',
      k: 0,
      fix: null,
      lv: 0,
      tag: null,
      tagXY: gd
        ? [d.at[0] + (i === 'exit' ? 34 : 26), d.at[1] - (i === 'drum' ? 74 : i === 'cable' ? 46 : 56)]
        : d.tag
          ? [d.x + d.tag[0], d.tag[1]]
          : [d.at[0] + 26, d.at[1] - 56],
      fire: 0,
      smoke: 0,
      burnt: 0,
      a: 0,
      e: 0,
      px: 0,
      py: 0,
      fx: 0,
      fy: -34,
      hide: 0,
      burst: 0,
      W: null,
    };
  }
  lift = null;
  if (gd) {
    HZ.box.b = { x: 966, y: -336, a: 0.085 };
    lift = { x: 1205, y: 22, d: 1, fork: HZ.forks.on ? 104 : 6 };
  }
  lift2 = null;
  cart = null;
  cones = 0;
  fly = [];
  fx = [];
  exitV = 0;
  alarm = 0;
  const q = gd ? [872, -336] : ST.cat || [-900, 0];
  Object.assign(cat, { x: q[0], y: q[1], d: q[2] || 1, tx: q[0], st: 'sleep', paw: 0, k: 0 });
  for (const l of lamps) l.on = 0;
  shut.v = 0;
  sky = 0;
  night.v = night.t = 1;
  if (ST.init) ST.init();
}
function crewUp() {
  crew = {};
  let n = 0;
  const w = WEARS[ST.wear];
  for (const k in LOOK)
    if (k !== 'me') {
      const m = Man(k, WW + 640);
      m.y = WALK;
      m.onSyl = null;
      if (w) {
        m.L = { ...m.L, ...w(m.L, n) };
        if (m.L.hij === undefined && LOOK[k].hij) m.L.hij = LOOK[k].hij;
      }
      if (ST.hats) m.helm = true;
      n++;
      crew[k] = m;
    }
  men = [av];
}
const place = (m, x, y = WALK, d = -1) => {
    m.oi = (m.oi || 0) + 1;
    m.pl = (m.pl || 0) + 1;
    m.climb = null;
    m.cut = undefined;
    m.tn.k = m.id === 'me' ? 170 : 460;
    m.x = m.tx = x;
    m.y = y;
    m.z = 0;
    m.vz = 0;
    m.d = d;
    m.tn.v = d;
    m.rotT = 0;
    m.q.rot.v = 0;
    m.stun = 0;
    m.w = 0;
    m.done = null;
    m.alpha = 1;
    m.sc = 1;
    m.layer = 'mid';
    m.mood = 'calm';
    m.stars = 0;
    m.arms = m.hurt === 'back' ? 'ache' : null;
    m.limp = m.hurt === 'leg';
    setPose(m, m.hurt === 'arm' ? 'sling' : 'idle', 1);
    if (!men.includes(m)) men.push(m);
    return m;
  },
  gone = (m) => {
    men = men.filter((x) => x !== m);
  };
/* يمشي ثم يخرج من المشهد، إلا إذا بدأ له مشهد جديد. ولا يختفي وهو ظاهر */
const seen = (m) => Math.abs(m.x - cam.x.v) < vw() / cam.z.v / 2 + 46;
const leave = (m, x, v, arms) => {
  const q = m.pl;
  return go(m, x, v, arms).then(async () => {
    for (let n = 0; n < 3 && m.pl === q && seen(m); n++) await go(m, m.x + Math.sign(m.d) * 80, v, arms);
    if (m.pl === q && seen(m))
      await anim(0.25, (k) => {
        if (m.pl === q) m.alpha = 1 - k;
      });
    if (m.pl === q) gone(m);
  });
};
const cut = (m) => {
    m.oi = (m.oi || 0) + 1;
    m.tx = m.x;
    m.done = null;
  },
  face = (m, d) => {
    m.d = d;
  };

/* ========== الشاشات ========== */
function coverSet() {
  mode = 'cover';
  world.classList.remove('on', 'dayl', 'shp', 'red');
  setStage(1);
  setup(['corner', 'forks', 'drum', 'box', 'heater', 'exit']);
  av = Man('me', 1322, { d: -1 });
  av.y = WALK;
  av.prop = torch;
  av.aim = -2.5;
  crewUp();
  pan = 1201;
  lookAt(pan, MIDY, 1);
  for (const k of ['x', 'y', 'z']) {
    cam[k].v = cam[k].t;
    cam[k].s = 0;
  }
  LT.x.t = 1290;
  LT.y.t = -280;
  ltSnap();
  LT.R.v = LT.R.t = 118;
  LT.fl = 0;
}
function cover() {
  coverSet();
  topUI();
  view(coverUI);
}
let sure = 0;
function coverUI(re) {
  if (!re) sure = 0;
  const how = `<button class="sec" id="hw">${tl('كيف تلعب؟', 'How to play')}</button>`,
    back = U.day > 1 && U.name;
  if (back) {
    const end = U.day > MAXL;
    av.helm = true;
    panel(
      'cv',
      `<p class="lead">${tl(`أهلا ${esc(U.name)}.`, `Welcome back, ${esc(U.name)}.`)}<br>${end ? tl('أنهيت كل المستويات.', 'You finished every level.') : tl(`المستوى ${U.day} في انتظارك: ${STAGES[U.day - 1].n}.`, `Level ${U.day} is waiting: ${STAGES[U.day - 1].n}.`)}</p><button class="cta" id="go">${end ? tl('افتح تقريرك', 'Open your report') : tl('أكمل', 'Continue')}</button><div class="row">${how}<button class="sec" id="nw">${sure ? tl('اضغط ليمسح كل شيء', 'Tap to erase it all') : tl('ابدأ من جديد', 'Start over')}</button></div>`,
    );
    $('#go').onclick = () => {
      audioOn();
      snd.click();
      U.day > MAXL ? final() : openShop();
    };
    $('#nw').onclick = () => {
      audioOn();
      snd.tap();
      if (!sure) {
        sure = 1;
        $('#nw').textContent = tl('اضغط ليمسح كل شيء', 'Tap to erase it all');
        return;
      }
      reset();
      av.helm = false;
      mus.on = 'night';
      naming();
    };
  } else {
    panel(
      'cv',
      `<p class="lead">${tl('15 مخزنا، وكل واحد أصعب من الذي قبله.<br>افحص المكان ليلا قبل أن يدخل العمال.', '15 warehouses, each one harder.<br>Find the hazards before work starts.')}</p><div class="row two"><button class="cta" id="go">${tl('ابدأ', 'Start')}</button>${how}</div><p class="credit">${tl('تصميم محمد أيمن. لعبة تدريب على السلامة المهنية', 'A workplace safety game by Muhammed Ayman')}</p>`,
    );
    $('#go').onclick = () => {
      audioOn();
      snd.click();
      LT.fl = 1;
      setTimeout(() => {
        LT.fl = 0;
        snd.click();
      }, 140);
      mus.on = 'night';
      naming();
    };
  }
  $('#hw').onclick = () => {
    audioOn();
    openBook('how');
  };
}
function naming() {
  mode = 'name';
  helmK = 0;
  anim(0.6, (k) => (helmK = out3(k)));
  helmA.s = 4;
  view(nameUI);
}
function nameUI() {
  panel(
    'nmp',
    `<label class="q" for="nm">${tl('اكتب اسمك على خوذتك', 'Write your name on your helmet')}</label><input id="nm" maxlength="10" autocomplete="off" placeholder="${tl('مثال: محمد', 'e.g. Muhammed')}"><button class="cta" id="ok" disabled>${tl('البس الخوذة', 'Put on the helmet')}</button>`,
  );
  const e = $('#nm'),
    b = $('#ok');
  e.oninput = () => {
    U.name = e.value.trim().slice(0, 10);
    b.disabled = !U.name;
    helmA.s += 1.6;
    snd.tick();
  };
  e.onkeydown = (k) => {
    if (k.key === 'Enter' && U.name) b.click();
  };
  if (U.name) {
    e.value = U.name;
    b.disabled = false;
  }
  b.onclick = async () => {
    if (!U.name || mode !== 'name') return;
    e.blur();
    mode = 'hat';
    snd.tap();
    await anim(0.42, (k) => (helmK = 1 + k));
    av.helm = true;
    av.q.sq.s = -3;
    snd.stamp();
    ring(...headAt(av), 46, '#FFE9B0', 0.5, 5);
    if (U.seen.tr) who();
    else train();
  };
}
const TRI = (k, s = '#FFC21A', o = '#20242B') =>
  `<svg viewBox="0 0 64 58" aria-hidden="true"><path d="M32 4L60 53H4z" fill="${s}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/><path d="M32 8L56.500 51H7.500z" fill="none" stroke="${o}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(18.500 22.500) scale(1.120)" fill="none" stroke="${o}" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"><path d="${k}"/></g></svg>`;
function who() {
  mode = 'who';
  LT.R.t = 118;
  view(whoUI);
}
function whoUI() {
  panel(
    'wh',
    `<h2 class="q">${tl('أي حادث تخاف أن يقع اليوم؟', 'Which accident worries you most today?')}</h2><div class="sg">${['trip', 'fall', 'crash', 'fire'].map((k) => `<button data-k="${k}">${TRI(KIND[k][1])}<span>${KIND[k][0]}</span></button>`).join('')}</div><button class="sur" id="sur">${tl('فاجئني', 'Surprise me')}</button>`,
  );
  const f = (k) => {
    if (mode !== 'who' || WP) return;
    snd.stamp();
    U.who = k;
    U.top = k;
    wipe(brief);
  };
  ui.querySelectorAll('.sg button').forEach((b) => (b.onclick = () => f(b.dataset.k)));
  $('#sur').onclick = () => f(null);
}

/* ========== الجولة الليلية ========== */
function startNight() {
  if (LVL !== U.day) setStage(U.day);
  DN = U.day;
  const set = pickSet(U.top, hazN(U.day));
  N = Night(set, U.day, U.pen);
  board.a = U.safe;
  board.b = U.bad;
  M = { save: 0, hit: 0, fake: 0, log: [], gain: {}, x0: U.xp };
  cred = credMax();
  setup(set);
  crewUp();
  av.x = av.tx = WW - 520;
  av.y = WALK;
  av.z = 0;
  av.layer = 'mid';
  av.prop = torch;
  setPose(av, 'idle');
  av.arms = null;
  av.mood = 'focus';
  av.free = 0;
  foc = null;
  floorT = null;
  armed = 0;
  world.classList.remove('dayl', 'shp');
  world.classList.add('on');
  av.d = -1;
  pan = av.x - 84;
  LT.R.t = 96;
  LT.x.t = av.x - 165;
  LT.y.t = -52;
  ptr.on = 0;
  halt();
  mode = 'intro';
  topUI();
  balUI();
  intro();
}
/* لمحة سريعة على المخزن كله قبل أن ينقطع النور */
let TK = null;
async function intro() {
  mode = 'intro';
  const n0 = N,
    ok = () => N === n0 && mode === 'intro';
  clockTo(clockAt(N.left()));
  $('#prog i').style.transform = 'scaleX(1)';
  let fast = 1;
  view(() => {
    const m = Math.round(n0.left());
    panel(
      'it0',
      `<div class="lvc"><i>${U.day}</i><div><b>${ST.n}</b><span>${tl(`${cnt(n0.set.length, 'خطر واحد', 'خطران', 'أخطار', 'خطرا')}، ومعك ${mins(m)}`, `${nE(n0.set.length, 'hazard')}, ${mins(m)}`)}</span></div></div><button class="cta" id="lt">${tl('أنا جاهز', 'I am ready')}</button>`,
    );
    $('#lt').onclick = () => {
      snd.click();
      fast = 9;
      $('#lt').disabled = true;
    };
  });
  mus.on = 'day';
  mus.ten = 0;
  night.v = night.t = 0;
  sky = 0.05;
  for (const l of lamps) l.on = 1;
  av.prop = null;
  av.aim = null;
  const hw = W / 2 / S,
    a = Math.min(hw - 40, WW / 2),
    b = clamp(pan, hw - 40, WW + 40 - hw),
    T = clamp((b - a) / 620, 1.3, 4);
  cam.x.v = cam.x.t = a;
  cam.y.v = cam.y.t = MIDY;
  cam.z.v = cam.z.t = 1;
  cam.x.s = cam.y.s = cam.z.s = 0;
  let u = 0;
  await new Promise((r) => {
    TK = (dt) => {
      if (!ok()) {
        TK = null;
        r();
        return;
      }
      u += (dt * fast) / T;
      cam.x.v = cam.x.t = lerp(a, b, smooth(clamp(u, 0, 1)));
      cam.x.s = 0;
      if (u > 1 + 0.8 / T) {
        TK = null;
        r();
      }
    };
  });
  if (!ok()) return;
  for (const l of lamps) l.on = 0;
  snd.lamp();
  night.t = 1;
  lookAt(pan, MIDY, 1);
  LT.fl = 1;
  await wait(0.34);
  if (!ok()) return;
  snd.click();
  LT.fl = 0;
  av.prop = torch;
  mode = 'night';
  mus.on = 'night';
  view(nightPanel);
  if (N.pen)
    wait(0.5).then(() => {
      if (N !== n0 || mode !== 'night') return;
      toast('−' + minsA(N.pen), 'r', Math.max(0.22, 122 / CY));
      snd.bad();
      const h = U.log.length ? U.log[U.log.length - 1].e.filter((q) => q[1] === 'hit').length : 1;
      say(
        av,
        () =>
          tl(
            `تحقيق ${h === 1 ? 'الحادث' : h === 2 ? 'الحادثين' : 'الحوادث'} أخذ ${minsA(n0.pen)} من جولتي.`,
            `The accident report took ${mins(n0.pen)} off my round.`,
          ),
        3.2,
      );
    });
  if (WEAR.radio)
    wait(n0.pen ? 4.2 : 1.5).then(() => {
      const L = n0.set.filter((i) => !n0.found.includes(i));
      if (mode !== 'night' || N !== n0 || foc || !L.length) return;
      const i = mix(L)[0];
      n0.tip = i;
      n0.ping = 0;
      snd.radio();
      say(av, () => tl(`الحارس: انظر ${HAZ[i].near}.`, `Guard: look ${HAZ[i].near}.`), 3.8);
    });
}
/* العدد والمعدود: 3 إلى 10 جمع، و11 إلى 99 مفرد منصوب، و100 و101 و102 مفرد مجرور */
const cnt = (n, a, b, c, d) => {
  if (n === 1) return a;
  if (n === 2) return b;
  const r = n % 100;
  return n + ' ' + (n < 11 || (r > 2 && r < 11) ? c : r > 10 ? d : d.replace(/ا$/, ''));
};
const clockAt = (l) => {
  const q = 360 - Math.min(l, 300),
    h = Math.floor(q / 60 + 1e-6),
    m = Math.floor(q - h * 60 + 1e-6);
  return h + ':' + String(m).padStart(2, '0');
};
const credMax = () => (WEAR.vest ? 4 : 3);
const minsA = (n) => (LG ? nE(n, 'minute') : n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتين' : n < 11 ? n + ' دقائق' : n + ' دقيقة');
const mins = (n) => (LG ? nE(n, 'minute') : n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتان' : n < 11 ? n + ' دقائق' : n + ' دقيقة');
const padH = () =>
  `<div class="pad"><button class="wk" id="wl" aria-label="${tl('امش يسارا', 'Walk left')}">${ico('M15 4.500L7.500 12l7.500 7.500', 40, 3.4)}</button><button class="cta" id="chk" disabled>${ico('M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.300 15.300L20 20', 26, 2.8)}${tl('افحص', 'Inspect')}</button><button class="wk" id="wr" aria-label="${tl('امش يمينا', 'Walk right')}">${ico('M9 4.500L16.500 12 9 19.500', 40, 3.4)}</button></div>`;
function nightPanel() {
  if (TR) return trUI();
  const n = N.set.length,
    k = N.found.length,
    left = n - k,
    un = tl('خطر لم تجده', 'Hazard not found yet');
  halt();
  curK = hintK = null;
  tipD = 0;
  panel(
    'nt',
    `<div class="nh"><p id="msg">${k ? (left ? tl(`وجدت ${k} من ${n} أخطار`, `Found ${k} of ${n} hazards`) : tl('وجدتها كلها. أصلح ما بقي.', 'All found. Fix what is left.')) : tl(`${n} أخطار مخفية في الظلام`, `${n} hazards in the dark`)}</p><button class="mini" id="in">${armed ? tl('اضغط للتأكيد', 'Tap to confirm') : tl('ابدأ الوردية', 'Start the shift')}</button></div><div id="fnd" style="--n:${n}">${[
      ...Array(n),
    ]
      .map((_, i) => {
        const h = N.found[i];
        if (!h)
          return `<button class="u" disabled aria-label="${un}">${TRI('M8 8.500a4 4 0 1 1 5.800 3.500c-1.200.7-1.800 1.300-1.800 2.500M12 18h.010', '#3B4A5B', '#8FA2B5')}</button>`;
        const d = HZ[h].lv;
        return `<button data-h="${h}" ${d ? 'disabled' : ''} aria-label="${HAZ[h].t}">${TRI(d ? 'M5 12l4.500 4.500L19 7' : KIND[HAZ[h].k][1], d ? '#3FBF82' : '#FFC21A')}</button>`;
      })
      .join('')}</div>${padH()}`,
  );
  walkButtons();
  ui.querySelectorAll('#fnd [data-h]').forEach(
    (b) =>
      (b.onclick = () => {
        if (mode !== 'night' || foc) return;
        snd.tap();
        openHaz(b.dataset.h);
      }),
  );
  $('#in').onclick = () => {
    if (mode !== 'night' || foc) return;
    snd.tap();
    if (!armed) {
      armed = 1;
      const n = N.found.filter((i) => !HZ[i].lv).length,
        m = Math.floor(N.left());
      say(av, () =>
        n
          ? tl(`بقي خطر لم تصلحه، ومعك ${mins(m)}.`, `${nE(n, 'hazard')} not fixed yet. You have ${mins(m)} left.`)
          : left
            ? tl(`لم تجد الباقي بعد، ومعك ${mins(m)}.`, `You have not found them all. You have ${mins(m)} left.`)
            : tl('كل شيء جاهز.', 'Everything is ready.'),
      );
      $('#in').textContent = tl('اضغط للتأكيد', 'Tap to confirm');
      return;
    }
    morning();
  };
}
const spots = () =>
  [
    ...(ST.cat
      ? [{ cat: 1, k: 'cat', r: 30, t: tl('مشمش! لست في قائمة الأخطار.', 'Mishmish! You are not a hazard.'), at: [cat.x, cat.y - 16] }]
      : []),
    ...IDS.map((i) => ({ k: i, id: i, at: HAZ[i].at, r: HAZ[i].r })),
    ...FINE.map((f, i) => (f.cat ? { ...f, k: 'cat', at: [cat.x, cat.y - 16] } : { ...f, k: 'f' + i })),
  ].filter((s) => !TR || trSpot(s));
/* ما زال يستحق الفحص: لم يصلح، ولم يتأكد اللاعب أنه سليم */
const open1 = (s) => !s.cat && !(s.id && HZ[s.id].lv) && !N.ok.has(s.k);
const lit = (s) => {
  if (Math.hypot(LT.x.v - s.at[0], LT.y.v - s.at[1]) < LT.R.v * 0.92) return true;
  const p = lampPool();
  return !!p && Math.hypot(p.x - s.at[0], p.y - s.at[1]) < p.R * 0.9;
};
/* أقرب شيء إلى مركز الضوء */
function litSpot() {
  let b = null,
    m = 1e9;
  const p = lampPool();
  for (const s of spots()) {
    if (!open1(s) || !lit(s)) continue;
    const d = Math.min(Math.hypot(LT.x.v - s.at[0], LT.y.v - s.at[1]), p ? Math.hypot(p.x - s.at[0], p.y - s.at[1]) + 40 : 1e9);
    if (d < m) {
      m = d;
      b = s;
    }
  }
  return b;
}
function tapAt(px, py) {
  const x = UX(px),
    y = UY(py),
    pad = 14 / kz(),
    q = spots()
      .filter((s) => s.cat || open1(s))
      .map((s) => [Math.hypot(x - s.at[0], y - s.at[1]) / (s.r * 1.15 + pad), s])
      .filter((e) => e[0] < 1)
      .sort((a, b) => a[0] - b[0])[0];
  if (q && lit(q[1])) inspect(q[1]);
}
function inspect(s) {
  U.seen.tap = 1;
  armed = 0;
  if (s.id && HZ[s.id].on) return openHaz(s.id);
  if (s.cat) {
    snd.meow();
    cat.st = 'sit';
    cat.tail.s = 6;
    say({ at: [cat.x + 10, cat.y - 44] }, s.t);
    setTimeout(() => {
      if (mode === 'night') cat.st = 'sleep';
    }, 2600);
    return;
  }
  N.ok.add(s.k);
  N.miss();
  snd.fine();
  say(av, () => (s.id ? HAZ[s.id].safe : FINE[+s.k.slice(1)].t), 2.6);
  clockPop(N.lose);
  ring(s.at[0], s.at[1], s.r, '#9FD0C4', 0.5, 4);
}
const clockPop = (t) => {
  const e = document.createElement('div');
  e.className = 'toast y';
  e.style.cssText = `top:50px;font-size:24px`;
  e.textContent = '−' + minsA(t);
  world.append(e);
  setTimeout(() => e.remove(), 1300);
};
function openHaz(id) {
  const h = HZ[id],
    d = HAZ[id],
    nw = !N.found.includes(id);
  if (TR) Object.assign(TR, { s: 4, t: 0 });
  foc = id;
  halt();
  ptr.on = 0;
  U.seen.tap = 1;
  hush();
  hint();
  N.find(id);
  if (nw) {
    snd.found();
    buzz(20);
    if (!TR)
      toast(
        tl(`خطر ${N.found.length} من ${N.set.length}`, `Hazard ${N.found.length} of ${N.set.length}`),
        'y',
        d.at[1] < -200 ? 0.64 : 0.16,
      );
    ring(d.at[0], d.at[1], d.r * 1.3, '#FFC21A', 0.6, 7);
    const g0 = d.at;
    wait(0.55).then(() => gain('spot', XPF, g0[0], g0[1]));
  } else snd.card();
  const z = W / CY > 1.2 ? 1.72 : 1.42;
  lookAt(d.at[0] + (d.cx || 0), d.cy || d.at[1] + (d.at[1] < -200 ? 50 : -34), d.cz ? Math.min(z, d.cz) : z);
  LT.x.t = d.at[0];
  LT.y.t = d.at[1];
  LT.R.t = d.r + 34;
  const s = av.x < d.at[0] ? -1 : 1,
    side = d.sd || (id === 'exit' ? 1 : id === 'corner' ? -1 : s);
  av.fx = d.at[0] + side * (d.r + 58);
  /* من بعيد: يدخل من طرف اللقطة بدل أن يقطع المخزن كله */
  if (Math.abs(av.x - av.fx) > vw() * 0.7) {
    const to = av.fx;
    wait(0.45).then(() => {
      if (foc === id && Math.abs(av.x - to) > vw() * 0.6) av.x = av.tx = to + side * vw() * 0.5;
    });
  }
  h.ord = h.ord || (TR ? [0, 1, 2] : mix([0, 1, 2]));
  view(() => {
    panel(
      'hzp',
      `<div class="hz"><b>${d.t}</b><span>${TR ? TRT[4]() : d.cue}</span></div><div id="cards">${h.ord
        .map((i) => {
          const f = d.fix[i],
            t = cost(id, i);
          return `<button class="card" data-i="${i}" ${N.can(id, i) ? '' : 'disabled'}>${ico(f[3], 30)}<b>${f[0]}</b><i class="${t < base(id, i) ? 'c' : ''}" aria-label="${mins(t)}">${t}${ico('clock', 15, 2.6)}</i>${TR ? `<u class="k${f[2]}">${trKind(f[2])}</u>` : ''}</button>`;
        })
        .join('')}</div>${TR ? trSkipB() : `<button class="x" aria-label="${tl('لاحقا', 'Later')}">${ico('x', 22, 2.4)}</button>`}`,
    );
    ui.querySelectorAll('.card').forEach((b) => (b.onclick = () => pickFix(+b.dataset.i, b)));
    if (TR) trSkip();
    else
      ui.querySelector('.x').onclick = () => {
        snd.tap();
        closeHaz();
      };
  });
  if (!U.seen.cost && !TR) {
    U.seen.cost = 1;
    hint(() => tl('كل حل يأخذ من وقتك بالدقائق', 'Each fix costs you minutes'));
  }
}
function closeHaz() {
  foc = null;
  hint();
  LT.R.t = 96;
  if (TR) return trStep(5);
  view(nightPanel);
  if (N.left() < 1) morning();
}
async function pickFix(i, el) {
  if (busy || !foc) return;
  busy = 1;
  hint();
  snd.card();
  const id = foc,
    h = HZ[id],
    d = HAZ[id],
    f = d.fix[i],
    r = el.getBoundingClientRect(),
    g = el.cloneNode(true);
  g.className = 'card fly';
  g.style.cssText = `left:0;top:0;width:${r.width}px;height:${r.height}px`;
  world.append(g);
  const tx = X(d.at[0]) - r.width / 2,
    ty = Y(d.at[1]) - r.height / 2;
  g.animate(
    [
      { transform: `translate(${r.left}px,${r.top}px)` },
      { transform: `translate(${lerp(r.left, tx, 0.4)}px,${r.top - 60}px) scale(1.080) rotate(-7deg)`, offset: 0.35 },
      { transform: `translate(${tx}px,${ty}px) scale(.3) rotate(10deg)`, opacity: 0.6 },
    ],
    { duration: RM ? 30 : 380, easing: 'cubic-bezier(.4,0,.7,1)', fill: 'forwards' },
  ).finished.then(() => g.remove());
  view(() => panel('jb', `<div id="job"><b>${f[0]}</b><div><i></i></div></div>`));
  await wait(0.34);
  N.fix(id, i);
  h.fix = i;
  h.st = ['', 'weak', 'medium', 'strong'][f[2]];
  h.k = 0;
  h.W = d.W && d.W[i] ? d.W[i][0] : null;
  av.aim = null;
  av.free = 0;
  av.prop = null;
  floorT = [av.x - av.d * 6, WALK + 36];
  LT.R.t = d.r + 82;
  LT.y.t = d.at[1] - (d.at[1] > -40 ? 46 : id === 'box' ? -60 : 0);
  const mn = cost(id, i),
    D = 1.35 + Math.min(mn, 13) * 0.1,
    t0 = N.t;
  runK = 1;
  let last = -1;
  const clock = anim(D, (k) => {
    N.t = t0 + mn * k;
    const b = $('#job i');
    if (b) b.style.transform = `scaleX(${k})`;
    const s = Math.floor(k * D * 7);
    if (s !== last) {
      last = s;
      snd.tick(s);
    }
  });
  await Promise.all([clock, d.ev ? fixGen(h, d, i, D) : FIX[id][i](h, D)]);
  runK = 0;
  h.k = 1;
  h.lv = f[2];
  h.tag = sp(0, 170, 9);
  h.tag.t = 1;
  snd.done();
  setPose(av, 'idle');
  av.arms = null;
  av.prop = torch;
  floorT = null;
  av.z = 0;
  av.y = WALK;
  burst(h.tagXY[0], h.tagXY[1] + 20, 8, ['#FFF3D2', '#FFC21A'], 120, 4);
  gain('ctl', XPL[f[2]], h.tagXY[0], h.tagXY[1]);
  await wait(0.32);
  busy = 0;
  closeHaz();
  if (mode === 'night' && !U.seen.go && !TR) {
    U.seen.go = 1;
    hint(() => tl('ابحث عن الباقي، وراقب الساعة', 'Find the rest, and watch the clock'));
    setTimeout(() => {
      if (mode === 'night' && !foc) hint(hintK, 1);
    }, 3200);
  }
}

/* ---------- كيف ينفذ كل حل أمامك ---------- */
const MOP = {
    front(g, m) {
      const K = m.hn;
      if (!K) return;
      const x = K[2] + 22,
        s = Math.sin(m.t * 9) * 9;
      line(g, 3.5, '#C69A62', K[2] - 9, K[3] - 36, x + s, -5);
      oval(g, x + s, -4, 14, 5, '#E4E9EB');
      oval(g, x + s, -2, 14, 3.5, '#AEB9C0');
    },
  },
  BOXP = (w = 42, h = 46, k = 2) => ({
    mid(g, m) {
      const K = m.hf || [0, 0, 29, -92];
      carton(g, K[2] - 17, K[3] + 12, w, h, k, { lab: 1 });
    },
  }),
  CLIPB = {
    mid(g, m) {
      const K = m.hf || [0, 0, 24, -90];
      g.save();
      g.translate(K[2] + 2, K[3] - 3);
      g.rotate(-0.55);
      rr(g, -3, -19, 5, 30, 2, '#8A5A34');
      box(g, -6, -17, 3.5, 26, '#FBF8EE');
      g.restore();
    },
  },
  TEA = {
    front(g, m) {
      const K = m.hn;
      if (!K) return;
      rr(g, K[2] - 1, K[3] - 11, 8, 11, 2, '#E9F1F2AA');
      box(g, K[2], K[3] - 7, 6, 7, '#A8441E');
    },
  },
  HORN = {
    front(g, m) {
      const K = m.hn;
      if (!K) return;
      const k = m.hk || 0;
      g.save();
      g.translate(K[2] + 2 + k * 4, K[3] - 4);
      g.rotate(-0.16);
      if (gearOf(m).horn) g.scale(1.32, 1.32);
      poly(g, '#F4F1E6', 0, -4, 17, -12, 17, 12, 0, 4);
      poly(g, '#D8D4C5', 0, 1, 17, 3, 17, 12, 0, 4);
      rr(g, -9, -4.5, 10, 9, 3, '#F26B21');
      oval(g, 17, 0, 3, 12, '#C64F10');
      box(g, -6, 3, 4, 9, '#2A313A');
      g.restore();
    },
  };
const step = (m, x, v = 190) => go(m, x, v * (WEAR.boots ? 1.3 : 1));
const FIX = {
  corner: [
    async (h, D) => {
      await step(av, 1318);
      face(av, 1);
      av.arms = 'reach';
      await anim(D - 0.5, (k) => {
        h.k = k;
        av.q.sq.s += Math.sin(k * 40) * 0.4;
        if (Math.random() < 0.2) snd.wood();
      });
      dust(1310, 4, 10);
    },
    async (h, D) => {
      await step(av, 1404);
      face(av, 1);
      setPose(av, 'up');
      await wait(D * 0.4);
      snd.metal();
      await anim(0.5, (k) => (h.k = out3(k)));
      snd.metal();
    },
    async (h) => {
      await step(av, 1336);
      face(av, 1);
      setPose(av, 'reach');
      await wait(0.5);
      await anim(0.35, (k) => (h.k = k));
      snd.card();
    },
  ],
  forks: [
    async (h, D) => {
      await step(av, 1246);
      face(av, -1);
      setPose(av, 'reach');
      await wait(0.25);
      snd.metal();
      await anim(D - 0.75, (k) => {
        lift.fork = lerp(104, 6, ease(k));
        h.k = k;
      });
      shake(0.2);
      snd.thud();
    },
    async (h, D) => {
      await step(av, 1352);
      face(av, -1);
      setPose(av, 'shock');
      av.mood = 'focus';
      await anim(D - 0.6, (k) => {
        h.k = k;
        if (Math.random() < 0.15) snd.card();
      });
      lift.tape = 1;
    },
    async (h) => {
      await step(av, 1384);
      face(av, -1);
      setPose(av, 'crouch');
      await wait(0.45);
      h.k = 1;
      cones = 1;
      snd.wood();
    },
  ],
  drum: [
    async (h, D) => {
      await step(av, 1062);
      face(av, 1);
      setPose(av, 'push');
      const x0 = av.x;
      await anim(D * 0.36, (k) => {
        h.k = k * 0.5;
        av.x = av.tx = x0 + k * 28;
        av.ph += 0.03;
        av.w = 0.8;
      });
      snd.metal();
      setPose(av, 'mop');
      av.prop = MOP;
      av.arms = null;
      await anim(D * 0.52, (k) => {
        h.k = 0.5 + k * 0.5;
        av.x = av.tx = lerp(1086, 1000, (1 - Math.cos(k * Math.PI * 3)) / 2);
        if (Math.random() < 0.08) snd.mop();
      });
    },
    async (h, D) => {
      await step(av, 1108);
      face(av, -1);
      setPose(av, 'reach');
      await anim(D * 0.5, (k) => {
        h.k = k * 0.5;
        if (Math.random() < 0.5)
          fx.push({
            k: 'bit',
            x: av.x - 40,
            y: -44,
            vx: -60 - Math.random() * 70,
            vy: -30,
            g: 520,
            r: 3,
            a: 0,
            va: 3,
            col: '#D7B07A',
            l: 0.5,
            L: 0.5,
          });
      });
      setPose(av, 'crouch');
      await anim(D * 0.3, (k) => (h.k = 0.5 + k * 0.5));
      snd.metal();
    },
    async (h) => {
      await step(av, 930);
      face(av, 1);
      setPose(av, 'crouch');
      await wait(0.35);
      await anim(0.3, (k) => (h.k = out3(k)));
      snd.wood();
    },
  ],
  box: [
    async (h, D) => {
      const b = h.b;
      await step(av, 1010, 240);
      face(av, -1);
      av.y = 12;
      setPose(av, 'climb');
      HELP = 1016;
      const T = D - 0.5;
      await anim(T * 0.38, (k) => {
        av.z = k * 212;
        av.q.ny.t = -28 + Math.sin(k * 50) * 16;
        av.q.ay.t = 10 + Math.sin(k * 50) * 12;
        if (Math.random() < 0.12) snd.wood();
      });
      setPose(av, 'carry');
      b.hide = 1;
      av.prop = BOXP(50, 44, 2);
      await anim(T * 0.34, (k) => (av.z = 212 * (1 - k * 0.93)));
      av.x = av.tx = 990;
      b.hide = 0;
      av.prop = null;
      setPose(av, 'reach');
      b.x = 962;
      b.y = -112;
      b.a = 0;
      await anim(T * 0.18, (k) => (b.x = lerp(972, 934, k)));
      snd.wood();
      HELP = 0;
      av.z = 0;
    },
    async (h, D) => {
      await step(av, 1010, 240);
      face(av, -1);
      av.y = 12;
      setPose(av, 'climb');
      HELP = 1016;
      const T = D - 0.5;
      await anim(T * 0.4, (k) => {
        av.z = k * 212;
        av.q.ny.t = -28 + Math.sin(k * 50) * 16;
        av.q.ay.t = 10 + Math.sin(k * 50) * 12;
      });
      setPose(av, 'reach');
      const b = h.b;
      await anim(T * 0.35, (k) => {
        h.k = k;
        b.x = lerp(966, 930, k);
        b.a = 0.085 * (1 - k);
        if (Math.random() < 0.16) snd.metal();
      });
      await anim(T * 0.2, (k) => (av.z = 212 * (1 - k)));
      HELP = 0;
      av.z = 0;
    },
    async (h) => {
      lookAt(900, -60, 1.25);
      LT.x.t = 886;
      LT.y.t = -30;
      await step(av, 932, 300);
      face(av, -1);
      av.y = WALK;
      setPose(av, 'crouch');
      await wait(0.25);
      await anim(0.35, (k) => (h.k = out3(k)));
      snd.wood();
      await wait(0.25);
    },
  ],
  ladder: [
    async (h, D) => {
      await step(av, 734);
      face(av, -1);
      setPose(av, 'reach');
      await anim((D - 0.5) * 0.5, (k) => {
        h.k = k * 0.5;
        av.x = av.tx = 734 + k * 30;
      });
      snd.wood();
      await anim((D - 0.5) * 0.5, (k) => {
        h.k = 0.5 + k * 0.5;
        av.x = av.tx = 764 - k * 28;
      });
      snd.metal();
    },
    async (h, D) => {
      await step(av, 728);
      face(av, -1);
      setPose(av, 'crouch');
      await anim(D - 0.6, (k) => {
        h.k = k;
        if (Math.random() < 0.12) snd.work();
      });
    },
    async (h) => {
      await step(av, 728);
      face(av, -1);
      setPose(av, 'reach');
      await wait(0.4);
      h.k = 1;
      snd.card();
    },
  ],
  cable: [
    async (h, D) => {
      await step(av, 556);
      face(av, 1);
      setPose(av, 'crouch');
      await wait(0.3);
      snd.spark();
      setPose(av, 'mop');
      av.y = WALK - 14;
      const x0 = av.x;
      await anim(D - 0.9, (k) => {
        h.k = k;
        av.x = av.tx = lerp(x0, 612, k);
        av.w = 0.6;
        av.ph += 0.02;
        if (Math.random() < 0.1) snd.work();
      });
      av.y = WALK;
    },
    async (h, D) => {
      await step(av, 520);
      face(av, 1);
      setPose(av, 'crouch');
      await wait(0.3);
      await anim(D - 0.8, (k) => (h.k = k));
      snd.thud();
    },
    async (h, D) => {
      await step(av, 540);
      face(av, 1);
      setPose(av, 'crouch');
      await anim(D - 0.6, (k) => {
        h.k = k;
        if (Math.random() < 0.1) snd.card();
      });
    },
  ],
  heater: [
    async (h, D) => {
      await step(av, 262);
      face(av, 1);
      setPose(av, 'crouch');
      await wait(0.35);
      snd.click();
      setPose(av, 'mop');
      await anim(D - 1, (k) => {
        h.k = k;
        av.x = av.tx = 262 - k * 56;
        av.w = 0.5;
        av.ph -= 0.02;
      });
      snd.wood();
    },
    async (h) => {
      await step(av, 236);
      face(av, 1);
      setPose(av, 'crouch');
      await wait(0.4);
      await anim(0.3, (k) => (h.k = k));
      snd.metal();
    },
    async (h) => {
      await step(av, 268);
      face(av, 1);
      setPose(av, 'up');
      await wait(0.4);
      await anim(0.3, (k) => (h.k = k));
      snd.card();
    },
  ],
  exit: [
    async (h, D) => {
      await step(av, 196);
      face(av, -1);
      setPose(av, 'push');
      await anim(D - 0.5, (k) => {
        h.k = k * 0.999;
        av.x = av.tx = 196 - ease(k) * 96;
        av.w = 0.9;
        av.ph += 0.016;
        if (Math.random() < 0.14) snd.wood();
      });
      dust(20, 20, 12);
    },
    async (h) => {
      await step(av, 214);
      face(av, -1);
      setPose(av, 'up');
      await wait(0.4);
      await anim(0.35, (k) => (h.k = k));
      snd.wood();
    },
    async (h) => {
      await step(av, 176);
      face(av, -1);
      setPose(av, 'reach');
      await wait(0.4);
      await anim(0.3, (k) => (h.k = k));
      snd.card();
    },
  ],
};
let HELP = 0;
