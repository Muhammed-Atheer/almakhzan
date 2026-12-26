/* ========== كيف تلعب: ست خطوات يلعبها بيده قبل أول مستوى ========== */
let TR = null;
const TRN = { id: 'train', n: 'التدريب', w: 1760 },
  TRX = 985;
const HANDP =
  'M9.500 3.200a1.700 1.700 0 0 1 3.400 0v7.100l5.600 1.200c1.100.2 1.800 1.200 1.700 2.300l-.6 4.600a4.200 4.200 0 0 1-4.100 3.600h-2.900a4.200 4.200 0 0 1-3.200-1.500l-5.100-5.100c-.6-.8-.5-1.800.2-2.400.7-.6 1.700-.5 2.300.1l2.700 2.700z';
/* ما يقدر عليه اللاعب في كل خطوة، وما يقبل الفحص */
const trCan = (k) => !!TR && !TR.lock && (k === 'walk' ? TR.s <= 3 : TR.s === 2 || TR.s === 3),
  trSpot = (s) => (s.k === 'cat' ? TR.s === 2 : s.id === 'wetf' && TR.s === 3);
const trKind = (l) =>
  l === 3 ? tl('يزيل الخطر', 'Removes it') : l === 2 ? tl('يبعد الناس عنه', 'Keeps people away') : tl('يحذر فقط', 'Only warns');
const TRT = {
  1: () =>
    tl('اضغط على السهم باستمرار، وامش إلى العلامة الصفراء.', 'Hold the arrow to walk to the yellow mark.') +
    (COARSE ? '' : tl(' وأسهم لوحة المفاتيح تعمل أيضا.', ' The arrow keys work too.')),
  2: () =>
    COARSE
      ? tl(
          'انقطع النور. حرك إصبعك على المشهد ليتحرك الضوء، وابحث عن القط مشمش.',
          'Lights out. Drag on the scene to move your light, and find Mishmish the cat.',
        )
      : tl(
          'انقطع النور. حرك الفأرة ليتحرك الضوء، وابحث عن القط مشمش.',
          'Lights out. Move the mouse to aim your light, and find Mishmish the cat.',
        ),
  3: () =>
    tl(
      'على الأرض شيء خطر. ضع الضوء عليه، ثم اضغط «افحص».',
      'Something on the floor is dangerous. Put the light on it, then press “Inspect”.',
    ),
  4: () => tl('اختر حلا. الرقم هو الدقائق التي يأخذها من وقتك.', 'Pick a fix. The number is the minutes it takes.'),
  5: () =>
    tl(
      'بقيت مطرقة على حافة الرف، ولا وقت لها. هكذا كل ليلة، فابدأ دائما بالأخطر.',
      'A hammer is still on the edge of a shelf, and you have no time for it. Every night is like this, so start with the worst.',
    ),
  7: () =>
    tl(
      'هذه هي اللعبة: ابحث في الليل، وأصلح ما تقدر عليه، وحذر العمال في الصباح.',
      'That is the game: search at night, fix what you can, and warn the workers in the morning.',
    ),
};
const trHead = () =>
    `<div class="th"><div class="dots">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i < TR.s ? 'd' : i === TR.s ? 'on' : ''}"></i>`).join('')}</div>${trSkipB()}</div>`,
  trSkipB = () =>
    `<button class="skp" id="sk">${TR.s === 4 || TR.s === 6 ? tl('تخط', 'Skip') : tl('تخط التدريب', 'Skip training')}</button>`,
  trSkip = () => {
    const b = $('#sk');
    if (b) b.onclick = () => trEnd();
  };
function trUI() {
  const s = TR.s;
  if (s <= 3) {
    panel('trp s' + s, `${trHead()}<p class="tx">${TRT[Math.max(1, s)]()}</p>${padH()}`);
    walkButtons();
    curK = null;
  } else if (s === 7)
    panel(
      'trp',
      `<p class="tx">${TRT[7]()}<small>${tl('زر العلامة «؟» في الأعلى يعيد لك الشرح في أي وقت.', 'The “?” button at the top explains it again at any time.')}</small></p><button class="cta" id="in">${TR.from === 'cover' ? tl('رجوع', 'Back') : tl('إلى أول مخزن', 'To the first warehouse')}</button>`,
    );
  else
    panel('trp', `${trHead()}<p class="tx">${TRT[5]()}</p><button class="cta" id="in">${tl('ابدأ الوردية', 'Start the shift')}</button>`);
  if ($('#in'))
    $('#in').onclick = () => {
      if (!TR || TR.lock) return;
      snd.tap();
      if (TR.s === 7) trEnd();
      else if (TR.s === 5) trMorning();
    };
  trSkip();
}
const trStep = (n) => {
  Object.assign(TR, { s: n, t: 0, k: 0, lock: 0 });
  view(trUI);
};
function train(from) {
  if (WP) return;
  const q = { s: 0, t: 0, k: 0, lock: 0, from: from || 'new' };
  wipe(() => {
    timers = [];
    tweens = [];
    WD = null;
    TR = q;
    setStage(0);
    setup(['wetf', 'hamr']);
    const hm = true;
    av = Man('me', 1235, { d: -1, helm: hm });
    av.y = WALK;
    av.layer = 'mid';
    av.mood = 'calm';
    crewUp();
    N = Night(['wetf', 'hamr'], 1, 0);
    MF = 1;
    N.tot = 20;
    M = { save: 0, hit: 0, fake: 0, log: [], gain: {}, x0: U.xp };
    cred = 3;
    board.a = board.b = 0;
    foc = null;
    busy = 0;
    hit = 0;
    armed = 0;
    floorT = null;
    mode = 'night';
    world.classList.remove('dayl', 'shp', 'red');
    world.classList.add('on', 'trn');
    night.v = night.t = 0;
    sky = 0.05;
    for (const l of lamps) l.on = 1;
    pan = av.x - 84;
    lookAt(pan, MIDY, 1);
    LT.R.t = 96;
    LT.x.t = av.x - 165;
    LT.y.t = -52;
    ptr.on = 0;
    halt();
    hush();
    hint();
    camSnap();
    mus.on = 'day';
    mus.ten = 0;
    topUI();
    balUI();
    trStep(1);
  });
}
async function trDone(n) {
  const q = TR,
    ok = () => TR === q;
  q.lock = 1;
  snd.done();
  halt();
  if (n === 1) {
    ring(TRX, WALK, 64, '#8FF0C8', 0.6, 6);
    toast(tl('أحسنت', 'Well done'), 'g');
    await wait(0.55);
    if (!ok()) return;
    for (const l of lamps) l.on = 0;
    snd.lamp();
    night.t = 1;
    mus.on = 'night';
    LT.x.t = av.x - 150;
    LT.y.t = -52;
    ptr.on = 0;
    await wait(0.4);
    if (!ok()) return;
    snd.click();
    av.prop = torch;
    trStep(2);
    return;
  }
  snd.meow();
  cat.st = 'sit';
  cat.tail.s = 6;
  ring(cat.x, cat.y - 20, 54, '#8FF0C8', 0.6, 6);
  say({ at: [cat.x + 6, cat.y - 44] }, () => tl('مشمش قط المخزن، وليس خطرا.', 'Mishmish is the warehouse cat, not a hazard.'), 2.1);
  await wait(2);
  if (!ok()) return;
  cat.st = 'sleep';
  trStep(3);
}
function trTick(dt) {
  const q = TR;
  q.t += dt;
  if (mode === 'night' && !busy && !q.lock) {
    if (q.s === 1 && Math.abs(av.x - TRX) < 34) trDone(1);
    else if (q.s === 2) {
      q.k = Math.hypot(LT.x.v - cat.x, LT.y.v - cat.y + 14) < LT.R.v * 0.8 ? q.k + dt : 0;
      if (q.k > 0.3) trDone(2);
    } else if (q.s === 5) {
      av.free = 0;
      av.tx = av.x;
      LT.x.t = 1066;
      LT.y.t = -236;
      LT.R.t = 92;
      lookAt(1040, -190, W / CY > 1.2 ? 1.3 : 1.2);
    }
  }
  trHand();
}
/* يد تشير إلى ما يضغط عليه الآن */
function trHand() {
  const h = $('#hand'),
    q = TR,
    mid = (e) => {
      const r = e.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height * 0.6];
    };
  let p = null,
    dr = null;
  if (q.lock || BK.on || WP);
  else if (q.s === 1) {
    if (q.t > 0.4 && !mv.l && !mv.r && $('#wl')) p = mid($(av.x > TRX ? '#wl' : '#wr'));
  } else if (q.s === 2) {
    if (q.t > 0.5 && !ptr.down) dr = [cat.x, cat.y - 14];
  } else if (q.s === 3 && mode === 'night' && !foc) {
    if (curK) p = mid($('#chk'));
    else if (q.t > 0.4 && !ptr.down) dr = HAZ.wetf.at;
  } else if (q.s === 5 && q.t > 1.3) p = mid($('#in'));
  else if (q.s === 6 && WD && WD.open && $('#sh')) p = mid($('#sh'));
  if (!p && !dr) {
    h.hidden = true;
    return;
  }
  h.hidden = false;
  let x,
    y,
    s = 1,
    a = 1;
  if (dr) {
    const k = (clk % 1.9) / 1.9,
      e = smooth(clamp((k - 0.14) / 0.62, 0, 1)),
      x1 = clamp(X(dr[0]), 24, W - 24),
      y1 = clamp(Y(dr[1]), 80, CY - 24);
    x = lerp(X(LT.x.v), x1, e);
    y = lerp(Y(LT.y.v), y1, e);
    a = clamp(k * 8, 0, 1) * clamp((1 - k) * 7, 0, 1);
  } else {
    [x, y] = p;
    s = 1 - Math.max(0, Math.sin(clk * 6.5)) * 0.16;
  }
  h.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
  h.style.opacity = a.toFixed(2);
}
/* العلامة الصفراء على الأرض */
function trDraw(g) {
  if (TR.s !== 1 || TR.lock) return;
  const p = (clk * 1.1) % 1,
    b = Math.abs(Math.sin(clk * 3.4)) * 14;
  g.save();
  g.translate(TRX, WALK + 2);
  g.lineWidth = 5;
  g.strokeStyle = '#FFC21A';
  g.beginPath();
  g.ellipse(0, 0, 40, 10, 0, 0, TAU);
  g.stroke();
  g.globalAlpha = 1 - p;
  g.lineWidth = 3;
  g.beginPath();
  g.ellipse(0, 0, 40 + p * 26, 10 + p * 6.5, 0, 0, TAU);
  g.stroke();
  g.globalAlpha = 1;
  g.translate(0, -168 - b);
  poly(g, '#20242B', -9, -36, 9, -36, 9, -6, 24, -6, 0, 24, -24, -6, -9, -6);
  poly(g, '#FFC21A', -6, -33, 6, -33, 6, -3, 17, -3, 0, 18, -17, -3, -6, -3);
  g.restore();
}
/* الصباح: يرى أثر حله، ثم يحذر عاملا من الخطر الذي بقي. إن تأخر أعاد المشهد */
async function trMorning() {
  const q = TR,
    ok = () => TR === q;
  q.s = 6;
  q.lock = 1;
  mode = 'dawn';
  halt();
  hint();
  hush();
  ptr.on = 0;
  N.t = N.tot;
  dayH = 6;
  $('#prog i').style.transform = 'scaleX(0)';
  bare();
  mus.on = 'day';
  mus.step = 0;
  av.aim = null;
  av.free = 0;
  av.prop = HORN;
  av.mood = 'calm';
  setPose(av, 'idle');
  toast(tl('السادسة', '6:00 AM'), 'y');
  world.classList.add('dayl');
  snd.shutter();
  anim(1, (k) => (shut.v = ease(k)));
  anim(1, (k) => (sky = lerp(0.6, 1.25, k)));
  night.t = 0;
  for (const l of lamps) {
    l.on = 1;
    snd.lamp();
    await wait(0.09);
  }
  await wait(0.45);
  if (!ok()) return;
  CAP = null;
  view(dayPanel);
  mode = 'day';
  q.lock = 0;
  const h = HZ.wetf;
  if (
    !(await trEv('wetf', () =>
      h.lv > 1
        ? tl('طلع الصباح. انظر ماذا فعل حلك.', 'It is morning. See what your fix did.')
        : tl('الورقة وحدها لا تكفي. حين تحمر الشاشة، اضغط «انتبه!».', 'A sign is not enough. When it turns red, press “Look out!”'),
    ))
  )
    return;
  if (
    !(await trEv('hamr', () =>
      tl('المطرقة ما زالت هناك. حين تحمر الشاشة، اضغط «انتبه!».', 'Now the hammer. When the screen turns red, press “Look out!”'),
    ))
  )
    return;
  await wait(0.3);
  if (!ok()) return;
  mode = 'end';
  setPose(av, 'thumb');
  av.mood = 'happy';
  snd.win();
  trStep(7);
}
async function trEv(id, t) {
  const q = TR,
    h = HZ[id],
    m = crew[HAZ[id].who];
  for (;;) {
    Object.assign(h, { hide: 0, a: 0, e: 0, py: 0 });
    fly = [];
    Object.assign(m, { hurt: null, ppe: null, soot: 0, stars: 0 });
    cred = 3;
    credUI();
    cap(t);
    await wait(0.9);
    if (TR !== q) return 0;
    await runEv(id);
    if (TR !== q) return 0;
    if (M.log[M.log.length - 1].k !== 'hit') return 1;
    cap(() => tl('تأخرت هذه المرة. جرب مرة ثانية.', 'Too late this time. Try again.'), 'y', 'horn');
    await wait(1.7);
    if (TR !== q) return 0;
    gone(m);
  }
}
function trEnd() {
  const q = TR;
  if (!q || WP) return;
  snd.tap();
  U.seen.tr = 1;
  if (q.s === 7) U.seen.walk = U.seen.move = U.seen.tap = U.seen.cost = U.seen.day = 1;
  try {
    localStorage.setItem('makhzan.tr', '1');
  } catch (e) {}
  $('#hand').hidden = true;
  q.lock = 1;
  wipe(() => {
    TR = null;
    timers = [];
    tweens = [];
    WD = null;
    alarm = 0;
    busy = 0;
    foc = null;
    CAP = null;
    hush();
    hint();
    world.classList.remove('trn');
    coverSet();
    topUI();
    av.helm = true;
    if (q.from === 'cover') view(coverUI);
    else who();
  });
}
