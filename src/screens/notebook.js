/* ========== الدفتر: كيف تلعب، وكل التعليمات التي تعلمها. يفتح من أي مكان ويوقف اللعبة ========== */
const BK = { on: 0, tab: 'how', t: 0, R: [], foc: null };
/* صور «كيف تلعب» في إطار 300×210 */
const hBtn = (g, x, y, w, h, c0, c1, p, f) => {
  const d = p * 5;
  rr(g, x, y + 7, w, h, 13, c1);
  rr(g, x, y + d, w, h, 13, c0);
  g.save();
  g.translate(x + w / 2, y + d + h / 2);
  f();
  g.restore();
};
const hHand = (g, x, y, s = 2, p = 0) => {
  g.save();
  g.translate(x, y);
  g.scale(s * (1 - p * 0.1), s * (1 - p * 0.1));
  g.translate(-11, -3);
  const H = P2(HANDP);
  g.lineJoin = 'round';
  g.strokeStyle = '#20242B';
  g.lineWidth = 3;
  g.stroke(H);
  g.fillStyle = '#FFFFFF';
  g.fill(H);
  g.restore();
};
const hArr = (g, s = 1, c0 = '#fff') => {
  g.strokeStyle = c0;
  g.lineWidth = 8;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(7 * s, -14);
  g.lineTo(-7 * s, 0);
  g.lineTo(7 * s, 14);
  g.stroke();
};
const hBg = (g, a, b, f0, f1, y = 150) => {
  let q = g.createLinearGradient(0, 0, 0, y);
  q.addColorStop(0, a);
  q.addColorStop(1, b);
  box(g, 0, 0, 300, y, q);
  q = g.createLinearGradient(0, y, 0, 210);
  q.addColorStop(0, f0);
  q.addColorStop(1, f1);
  box(g, 0, y, 300, 60, q);
};
const hLight = (g, x, y, r) =>
  radial(g, x, y, r, [
    [0, 'rgba(255,240,196,.95)'],
    [0.55, 'rgba(255,232,170,.62)'],
    [0.8, 'rgba(255,226,150,.22)'],
    [1, 'rgba(255,226,150,0)'],
  ]);
const hMan = (v, g, x, y, s) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  const m = v.m[0],
    a = m.x,
    b = m.y;
  m.x = 0;
  m.y = 0;
  drawMan(g, m);
  m.x = a;
  m.y = b;
  g.restore();
};
const HWV = {
  walk: {
    T: 3.2,
    men: [['me', 0, -1, 1]],
    init(v) {
      const m = v.m[0];
      m.prop = torch;
      m.tx = -900;
      m.v = 96;
    },
    step(v, dt) {
      v.m[0].aim = Math.PI - 0.1;
    },
    draw(g, v) {
      hBg(g, '#1B2838', '#24344A', '#3A4654', '#28323E', 158);
      const x = 214 - ((v.t * 44) % 140) * 0.72;
      hLight(g, x - 74, 150, 58);
      for (const k of [0, 1, 2]) carton(g, 18 + k * 40 - ((v.t * 10) % 40) * 0, 158, 34, 30 - (k % 2) * 7, k);
      hMan(v, g, x, 160, 0.78);
      const p = Math.sin(v.t * 2) > -0.92 ? 1 : 0;
      hBtn(g, 14, 146, 62, 50, p ? '#4F7192' : '#33465A', '#141C26', p, () => hArr(g));
      hHand(g, 50, 176, 1.9, p);
    },
  },
  light: {
    T: 3.6,
    men: [],
    draw(g, v) {
      hBg(g, '#141E2B', '#1C2939', '#2C3643', '#202934', 168);
      const k = smooth(clamp((v.t - 0.4) / 1.5, 0, 1)),
        b = smooth(clamp((v.t - 2.9) / 0.6, 0, 1)),
        e = k - b,
        x = lerp(222, 92, e),
        y = lerp(138, 74, e);
      hLight(g, x, y, 70);
      box(g, 22, 92, 136, 8, '#9A6638');
      box(g, 22, 92, 136, 2.5, '#C58F58');
      carton(g, 28, 92, 34, 32, 1);
      carton(g, 30, 168, 46, 38, 0);
      const c0 = { ...cat };
      Object.assign(cat, { x: 108, y: 92, d: -1, st: e > 0.85 ? 'sit' : 'sleep', mv: 0, paw: 0, k: 0 });
      drawCat(g);
      Object.assign(cat, c0);
      g.fillStyle = 'rgba(12,18,27,.80)';
      g.beginPath();
      g.rect(0, 0, 300, 210);
      g.arc(x, y, 60, 0, TAU, true);
      g.fill();
      hHand(g, x, y + 4, 2);
    },
  },
  look: {
    T: 3.4,
    men: [],
    draw(g, v) {
      hBg(g, '#1B2838', '#24344A', '#3A4654', '#28323E', 104);
      hLight(g, 98, 132, 70);
      oval(g, 98, 134, 46, 11, '#5FA8D0');
      oval(g, 84, 131, 20, 3.5, '#FFFFFF99');
      const p = v.t > 1.3 && v.t < 1.6 ? 1 : 0,
        on = v.t > 1.5;
      if (!on) {
        g.strokeStyle = '#FFF3D2';
        g.lineWidth = 4;
        g.lineCap = 'round';
        const r = 52 + Math.sin(v.t * 7) * 3;
        for (const [i, j] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          g.beginPath();
          g.moveTo(98 + i * r, 132 + j * (r - 18) * 0.62);
          g.lineTo(98 + i * r, 132 + j * r * 0.62);
          g.lineTo(98 + i * (r - 18), 132 + j * r * 0.62);
          g.stroke();
        }
      } else {
        const s = out3(clamp((v.t - 1.5) / 0.3, 0, 1));
        g.save();
        g.translate(98, 104);
        g.scale(s, s);
        g.lineJoin = 'round';
        g.fillStyle = g.strokeStyle = '#FFC21A';
        g.lineWidth = 9;
        g.beginPath();
        g.moveTo(0, -44);
        g.lineTo(38, 20);
        g.lineTo(-38, 20);
        g.closePath();
        g.fill();
        g.stroke();
        box(g, -4, -26, 8, 26, '#20242B');
        box(g, -4, 5, 8, 8, '#20242B');
        g.restore();
      }
      hBtn(g, 176, 140, 112, 50, '#FFC21A', '#B98500', p, () =>
        txt(g, tl('افحص', 'Inspect'), 0, 8, '700 25px ' + F1, '#1A1507', 'center', 98),
      );
      hHand(g, 244, 172, 1.9, p);
    },
  },
  fix: {
    T: 4,
    men: [],
    draw(g, v) {
      hBg(g, '#24344A', '#24344A', '#24344A', '#24344A', 0);
      const sel = v.t > 1.3,
        p = v.t > 1.15 && v.t < 1.45 ? 1 : 0,
        q = [
          [tl('يزيل', 'Removes'), 8, '#2F9E68'],
          [tl('يبعد', 'Keeps away'), 4, '#FFC21A'],
          [tl('يحذر', 'Warns'), 1, '#E9614F'],
        ];
      q.forEach(([t, n, c0], i) => {
        const x = LG ? 12 + i * 96 : 204 - i * 96,
          y = 62 - (sel && i === 0 ? 10 : 0);
        g.globalAlpha = sel && i ? 0.45 : 1;
        rr(g, x, y + 6, 84, 118, 10, '#C9BB98');
        rr(g, x, y, 84, 118, 10, '#FFF8E8');
        rr(g, x + 5, y + 6, 74, 24, 6, c0);
        txt(g, t, x + 42, y + 24, '700 16px ' + F1, i === 1 ? '#20242B' : '#fff', 'center', 68);
        const Z = [IC.mop, IC.tape, IC.sign][i];
        g.save();
        g.translate(x + 24, y + 36);
        g.scale(1.5, 1.5);
        g.strokeStyle = '#B4470F';
        g.lineWidth = 2;
        g.lineCap = g.lineJoin = 'round';
        g.stroke(P2(Z));
        g.restore();
        rr(g, x + 17, y + 82, 50, 26, 7, '#FFC21A');
        txt(g, String(n), x + 42, y + 102, '800 20px ' + F1, '#1A1507');
        g.globalAlpha = 1;
      });
      const k = smooth(clamp((v.t - 1.5) / 1.4, 0, 1));
      rr(g, 100, 12, 100, 34, 9, '#111923');
      txt(g, clockAt(lerp(46, 38, k)), 150, 37, '700 25px ' + F1, k > 0 && k < 1 ? '#FFC21A' : '#fff');
      if (!sel) hHand(g, LG ? 54 : 246, 150, 2, p);
      else hHand(g, LG ? 54 : 246, 158 - 10 * 0, 2, p);
    },
  },
  warn: {
    T: 3.6,
    men: [['saeed', 0, -1]],
    init(v) {
      const m = v.m[0];
      m.prop = PROP('box');
      m.arms = 'carry';
      m.tx = -900;
      m.v = 88;
    },
    step(v, dt) {
      const m = v.m[0];
      if (v.t > 1.55 && !v.f.s) {
        v.f.s = 1;
        m.tx = m.x;
        m.w = 0;
        setPose(m, 'halt');
        m.mood = 'shock';
      }
    },
    draw(g, v) {
      hBg(g, '#DCE6E8', '#C6D3D6', '#A9A79E', '#8F8D84', 140);
      const s = Math.min(v.t, 1.55),
        x = 236 - s * 58;
      oval(g, 104, 150, 34, 8, '#5FA8D0');
      oval(g, 96, 148, 14, 2.5, '#FFFFFF99');
      hMan(v, g, x, 150, 0.76);
      const red = v.t > 0.7 && v.t < 1.55;
      if (red) {
        g.globalAlpha = 0.45 + 0.3 * Math.sin(v.t * 16);
        const q = g.createRadialGradient(150, 105, 60, 150, 105, 190);
        q.addColorStop(0, 'rgba(216,58,44,0)');
        q.addColorStop(1, 'rgba(216,58,44,1)');
        box(g, 0, 0, 300, 210, q);
        g.globalAlpha = 1;
      }
      const p = v.t > 1.35 && v.t < 1.65 ? 1 : 0;
      hBtn(g, 150, 158, 138, 42, red ? '#FF3B22' : '#F26B21', '#A83F0A', p, () =>
        txt(g, dic('انتبه!'), 0, 9, '800 26px ' + F1, '#fff', 'center', 124),
      );
      if (v.t > 1.55) {
        const k = out3(clamp((v.t - 1.55) / 0.25, 0, 1));
        g.save();
        g.translate(74, 40);
        g.rotate(-0.07);
        g.scale(k, k);
        g.font = '800 36px ' + F1;
        g.textAlign = 'center';
        g.direction = LG ? 'ltr' : 'rtl';
        g.lineJoin = 'round';
        g.lineWidth = 9;
        g.strokeStyle = '#C64410';
        g.strokeText(dic('انتبه!'), 0, 12);
        g.fillStyle = '#fff';
        g.fillText(dic('انتبه!'), 0, 12);
        g.restore();
      }
      hHand(g, 232, 184, 1.8, p);
    },
  },
  buy: {
    T: 4,
    men: [['me', 0, -1, 1]],
    step(v) {
      const k = v.t < 1.1 ? 0 : v.t < 2 ? 1 : 2,
        m = v.m[0];
      if (v.f.k !== k) {
        v.f.k = k;
        m.wear = k === 0 ? {} : k === 1 ? { vest: 1 } : { vest: 1, belt: 1, boots: 1, gloves: 1 };
        if (k) {
          m.q.sq.s = -3;
          m.mood = 'happy';
        }
      }
    },
    draw(g, v) {
      hBg(g, '#3A4753', '#56636F', '#85837B', '#6B6962', 176);
      for (let x = 4; x < 300; x += 22) box(g, x, 0, 2, 176, '#1E273033');
      rr(g, 26, 26, 118, 150, 7, '#4C6072');
      ['vest', 'belt', 'boots', 'gloves'].forEach((id, i) => {
        const x = 34 + (i % 2) * 54,
          y = 34 + Math.floor(i / 2) * 70;
        rr(g, x, y, 48, 62, 5, '#16202A');
        const got = v.f.k >= (i ? 2 : 1);
        g.save();
        g.translate(x + 24, y + 30);
        g.scale(0.42, 0.42);
        if (got) g.globalAlpha = 0.25;
        GICON[id](g);
        g.restore();
      });
      poly(g, 'rgba(255,232,176,.14)', 196, 0, 236, 0, 276, 186, 156, 186);
      oval(g, 216, 184, 50, 9, '#2A343E');
      hMan(v, g, 216, 184, 1.02);
      const t = (v.t % 1.3) / 1.3;
      cash(g, lerp(216, 86, t), lerp(26, 92, t) - Math.sin(t * Math.PI) * 26, 1.4, '#5ED19A', '#14613F', t * 4 - 1);
    },
  },
};
const HOWR = [
  [
    'walk',
    () => tl('امش', 'Walk'),
    () => tl('اضغط على أحد السهمين باستمرار. وضغطة قصيرة تعني خطوة واحدة.', 'Hold an arrow. A short tap is a single step.'),
  ],
  [
    'light',
    () => tl('ابحث بالضوء', 'Search with the light'),
    () =>
      COARSE
        ? tl('حرك إصبعك على المشهد. انظر إلى الأرض، ثم إلى الرفوف.', 'Drag on the scene. Check the floor, then the shelves.')
        : tl('حرك الفأرة على المشهد. انظر إلى الأرض، ثم إلى الرفوف.', 'Move the mouse over the scene. Check the floor, then the shelves.'),
  ],
  [
    'look',
    () => tl('افحص', 'Inspect'),
    () =>
      tl(
        'ضع الضوء على شيء تشك فيه، ثم اضغط «افحص». وفحص شيء سليم يأخذ من وقتك.',
        'Put the light on anything you doubt, then press “Inspect”. Checking a safe thing costs you time.',
      ),
  ],
  [
    'fix',
    () => tl('أصلح', 'Fix'),
    () =>
      tl(
        'لكل خطر 3 حلول، والرقم دقائقها. الأقوى يزيل الخطر نفسه، ووقتك لا يكفيه في كل مكان.',
        'Every hazard has 3 fixes, each with its minutes. The strongest removes the hazard, but you cannot afford it everywhere.',
      ),
  ],
  [
    'warn',
    () => tl('حذر', 'Warn'),
    () =>
      tl(
        'في الصباح يدخل العمال. حين تحمر الشاشة، اضغط «انتبه!». والإنذار الكاذب يقلل من يصدقك.',
        'In the morning the workers come in. When the screen turns red, press “Look out!” False alarms cost you their trust.',
      ),
  ],
  [
    'buy',
    () => tl('اشتر', 'Buy gear'),
    () =>
      tl(
        'بعد كل وردية مكافأة تشتري بها معدات تسهل عملك. وكل حادث يأخذ من وقت المستوى التالي.',
        'Each shift pays a bonus for gear that makes the job easier. Each accident takes time from the next level.',
      ),
  ],
];
function openBook(tab) {
  if (BK.on || WP) return;
  if (tab) BK.tab = tab;
  BK.on = 1;
  BK.foc = document.activeElement;
  halt();
  ptr.on = ptr.down = 0;
  snd.flip();
  const e = document.createElement('div');
  e.id = 'book';
  e.setAttribute('role', 'dialog');
  e.setAttribute('aria-modal', 'true');
  e.onclick = (x) => {
    if (x.target === e) closeBook();
  };
  e.tabIndex = -1;
  world.append(e);
  bookUI();
  e.focus({ preventScroll: true });
}
function closeBook() {
  if (!BK.on) return;
  BK.on = 0;
  BK.R = [];
  const e = $('#book');
  if (e) e.remove();
  snd.flip();
  if (BK.foc && BK.foc.isConnected) BK.foc.focus({ preventScroll: true });
}
function bookUI(re) {
  const e = $('#book'),
    y0 = re && $('.np') ? $('.np').scrollTop : 0,
    how = BK.tab === 'how',
    K = known(),
    here = ['brief', 'intro', 'night', 'dawn', 'day', 'end'].includes(mode) && !TR && !$('#rep') && !RP,
    now = here ? [...NEWR[U.day], ...oldRules(U.day)] : [],
    rest = K.filter((r) => !now.includes(r)).reverse(),
    all = Object.keys(RUL).length,
    row = (k, t, l) => `<div class="rw"><canvas data-k="${k}" width="1" height="1"></canvas><div><b>${t}</b><span>${l}</span></div></div>`,
    rules = (L) => L.map((r) => row(r, ...RUL[r])).join('');
  e.setAttribute('aria-label', how ? tl('كيف تلعب؟', 'How to play') : tl('دفتر السلامة', 'Safety notebook'));
  e.innerHTML = `<div class="nb"><div class="nt"><button data-b="how" aria-pressed="${how}">${tl('كيف تلعب؟', 'How to play')}</button><button data-b="rul" aria-pressed="${!how}">${tl('دفتر السلامة', 'Safety notebook')}</button><button class="bx" aria-label="${tl('إغلاق', 'Close')}">${ico('x', 22, 2.6)}</button></div><div class="np">${how ? `<p class="ng">${tl('اكتشف الأخطار في الليل، وأصلحها قبل أن يدخل العمال في الصباح.', 'Find the hazards at night, and fix them before the workers walk in.')}</p>${HOWR.map(([k, t, l]) => row('@' + k, t(), l())).join('')}${mode === 'cover' ? `<button class="cta" id="tr">${tl('جرب بيدك', 'Try it yourself')}</button>` : ''}` : K.length ? `<p class="ng">${K.length === all ? tl(`تعلمت كل التعليمات: ${all}.`, `You have learned all ${all} instructions.`) : tl(`تعلمت ${K.length} من ${all}. والباقي في المستويات القادمة.`, `You have learned ${K.length} of ${all}. The rest come in later levels.`)}</p>${now.length ? `<h3>${tl('تحتاجها في هذا المخزن', 'You need these in this warehouse')}</h3>${rules(now)}${rest.length ? `<h3>${tl('من المستويات السابقة', 'From earlier levels')}</h3>` : ''}` : ''}${rules(rest)}` : `<p class="ng em">${tl('دفترك فارغ. قبل كل مستوى تتعلم تعليمات جديدة، وتبقى هنا لترجع إليها.', 'Your notebook is empty. Before every level you learn new instructions, and they stay here.')}</p>`}</div></div>`;
  e.querySelectorAll('.nt [data-b]').forEach(
    (b) =>
      (b.onclick = () => {
        if (BK.tab === b.dataset.b) return;
        snd.flip();
        BK.tab = b.dataset.b;
        bookUI();
      }),
  );
  $('#book .bx').onclick = closeBook;
  if ($('#tr'))
    $('#tr').onclick = () => {
      closeBook();
      train(U.day > 1 && U.name ? 'cover' : 'try');
    };
  BK.R = [...e.querySelectorAll('canvas')].map((cv, i) => {
    const k = cv.dataset.k,
      h = k[0] === '@',
      v = vNew(h ? k.slice(1) : k, true);
    for (let j = 0; j < (i * 37) % 90; j++) vTick(v, 1 / 60);
    return { cv, v, h, g: cv.getContext('2d') };
  });
  if (re) $('.np').scrollTop = y0;
  BK.t = 1;
}
/* الصور الظاهرة وحدها تتحرك */
function bookTick(dt) {
  BK.t += dt;
  const p = $('.np');
  if (!p) return;
  const c0 = clk;
  clk = BK.t + 50;
  const a = p.scrollTop,
    b = a + p.clientHeight,
    k = Math.min(2, devicePixelRatio || 1);
  for (const r of BK.R) {
    const y = r.cv.offsetTop - p.offsetTop;
    if (y > b || y + r.cv.clientHeight < a) continue;
    vTick(r.v, dt);
  }
  clk = c0;
  BK.dr = 1;
}
function bookDraw() {
  if (!BK.dr) return;
  BK.dr = 0;
  const p = $('.np');
  if (!p) return;
  const c0 = clk,
    l0 = night.v;
  clk = BK.t + 50;
  const a = p.scrollTop,
    b = a + p.clientHeight,
    k = Math.min(2, devicePixelRatio || 1);
  for (const r of BK.R) {
    const y = r.cv.offsetTop - p.offsetTop,
      w = r.cv.clientWidth,
      h = r.cv.clientHeight;
    if (!w || y > b || y + h < a) continue;
    const W1 = Math.round(w * k),
      H1 = Math.round(h * k);
    if (r.cv.width !== W1) {
      r.cv.width = W1;
      r.cv.height = H1;
    }
    const g = r.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W1, H1);
    g.setTransform(k, 0, 0, k, 0, 0);
    if (r.h) {
      g.save();
      g.beginPath();
      g.roundRect(0, 0, w, h, 8);
      g.clip();
      const s = Math.max(w / 300, h / 210);
      g.translate(w / 2, h / 2);
      g.scale(s, s);
      g.translate(-150, -105);
      r.v.q.draw(g, r.v);
      g.restore();
    } else vDraw(g, r.v, 0, 0, w, h, { z: 8, b: 2.5, r: 8, t: 0 });
  }
  clk = c0;
}
