/* ========== نهاية اللعبة: غرفة مراقبة فيها 15 شاشة، وكل خطأ يعاد تمثيله ========== */
let RP = null; /* إعادة تمثيل: want ما حدث فعلا */
const FN = { scr: [], list: [], all: [], j: -1, flt: null, busy: 0, zoom: null, q: [], qt: 0, men: [], t: 0, noise: 0, cur: null };
const TY = {
  miss: [
    'لم تجده',
    '#FF6A58',
    'M3 3l18 18M10.500 6.200A9 9 0 0 1 21.500 12a14 14 0 0 1-2.500 3.300M6.500 7.500A13.500 13.500 0 0 0 2.500 12S6 18.500 12 18.500a9 9 0 0 0 4-.9',
  ],
  left: ['وجدته وتركته', '#FF9A3A', IC.clock],
  weak: ['حل ضعيف', '#FFC21A', IC.note],
  hit: [
    'وقع حادث',
    '#E23D2E',
    'M12 2l2.200 5.500L20 5l-2 5.800 5 2.200-5.200 2 1.700 5.500-5-3L12 22l-2.500-4.500-5 3L6.200 15 1 13l5-2.200L4 5l5.800 2.500z',
  ],
  fake: ['إنذار كاذب', '#A9BBCB', IC.horn],
  safe: ['فحصت شيئا سليما', '#7CC4E8', IC.eye],
};
const LESSON = {
  miss: 'انظر إلى الأرض، ثم إلى ما فوق رأسك، ثم إلى كل سلك وباب.',
  left: 'ابدأ بالخطر الذي قد يقتل، لا بالخطر الأقرب إليك.',
  weak: 'قبل أن تعلق ورقة، اسأل: هل أستطيع أن أزيل الخطر نفسه؟',
  fake: 'انتظر حتى يقترب العامل من الخطر. الإنذار الكاذب يقلل من يسمعك.',
  safe: 'اسأل قبل أن تفحص: ما الذي قد يقع هنا، أو يشتعل، أو يتحرك؟',
  hit: 'راقب من يقترب من خطر لم يحل، وتكلم قبل أن يصل إليه.',
};
const hazOf = (n) => STG[STAGES[n - 1].id].haz,
  strongOf = (d) => d.fix.findIndex((f) => f[2] === 3);
/* وضع حل جاهز على خطر، بلا حركة */
const setFix = (i, f) => {
  const h = HZ[i],
    d = HAZ[i].fix[f];
  h.fix = f;
  h.st = ['', 'weak', 'medium', 'strong'][d[2]];
  h.k = 1;
  h.lv = d[2];
  h.W = HAZ[i].W && HAZ[i].W[f] ? HAZ[i].W[f][0] : null;
  if (i === 'forks' && f === 0) lift.fork = 6;
  if (i === 'box') {
    if (f === 0) h.b = { x: 934, y: -112, a: 0 };
    if (f === 1) h.b = { x: 930, y: -336, a: 0 };
  }
};
const logOf = (n) => U.log.find((l) => l.d === n) || { d: n, e: [], w: [], f: 0, p: [] };
const restage = (l) => {
  setup(l.e.map((e) => e[0]).filter((i) => HAZ[i]));
  for (const [i, , f] of l.e) if (f >= 0 && HAZ[i] && HAZ[i].fix[f]) setFix(i, f);
};
/* كل الأخطاء بالترتيب */
function mistakes() {
  const L = [];
  for (let n = 1; n <= MAXL; n++) {
    const H = hazOf(n);
    for (const [i, k, f] of logOf(n).e) {
      const d = H[i];
      if (!d) continue;
      const t = f === -2 ? 'miss' : f === -1 ? 'left' : d.fix[f] && d.fix[f][2] === 1 ? 'weak' : null;
      if (t) L.push({ n, i, k, f, t, d });
    }
  }
  return L;
}
const tally = () => {
  const A = FN.all,
    q = { miss: 0, left: 0, weak: 0, hit: A.filter((e) => e.k === 'hit').length, fake: 0, safe: 0 };
  for (const e of A) q[e.t]++;
  for (const l of U.log) {
    q.fake += l.f | 0;
    q.safe += (l.w || []).length;
  }
  return q;
};
const isTy = (e, t) => !t || (t === 'hit' ? e.k === 'hit' : e.t === t);
const told = (e) =>
    e.t === 'miss'
      ? tl(`لم تجده في الليل. كان ${e.d.near}.`, `You missed it at night, ${e.d.near}.`)
      : e.t === 'left'
        ? tl('وجدته، ولم تصلحه.', 'You found it, but did not fix it.')
        : tl(`اخترت: ${e.d.fix[e.f][0]}.`, `You chose: ${e.d.fix[e.f][0]}.`),
  endOf = (e) => (e.k === 'hit' ? e.d.out[3] : e.k === 'save' ? tl('وصل صوتك في وقته.', 'Your warning came in time.') : '');
/* ---------- الشاشات ---------- */
const VT = -456,
  VB = 92,
  VH = VB - VT;
function finLay() {
  const wide = W / CY > 0.95,
    cols = wide ? 5 : 3,
    rows = 15 / cols,
    top = 62,
    foot = wide ? (CY < 440 ? 20 : 64) : 62,
    g = W < 500 ? 7 : 12,
    tw = Math.min(W - (W < 500 ? 16 : 36), wide ? 1080 : 640),
    w = (tw - g * (cols - 1)) / cols,
    h = Math.min((CY - top - foot - g * (rows - 1)) / rows, w * 0.82),
    y0 = top + (CY - top - foot - (h * rows + g * (rows - 1))) / 2;
  return {
    cols,
    rows,
    w,
    h,
    g,
    foot,
    wide,
    cell: (i) => ({
      x: LG ? (W - tw) / 2 + (i % cols) * (w + g) : (W + tw) / 2 - ((i % cols) + 1) * w - (i % cols) * g,
      y: y0 + Math.floor(i / cols) * (h + g),
    }),
  };
}
let NZ = null;
const noiseTiles = () =>
  NZ ||
  (NZ = [...Array(4)].map(() => {
    const k = mk(96, 96),
      g = k.getContext('2d'),
      d = g.createImageData(96, 96);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = (Math.random() * 200) | 0;
      d.data[i] = v * 0.9;
      d.data[i + 1] = v;
      d.data[i + 2] = v * 1.08;
      d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    return k;
  }));
function noiseIn(g, x, y, w, h, a) {
  const T = noiseTiles(),
    k = T[((clk * 24) | 0) % 4],
    s = 2;
  g.save();
  g.globalAlpha *= a;
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.imageSmoothingEnabled = false;
  const ox = ((clk * 911) | 0) % 60,
    oy = ((clk * 577) | 0) % 60;
  for (let j = y - oy; j < y + h; j += 96 * s) for (let i = x - ox; i < x + w; i += 96 * s) g.drawImage(k, i, j, 96 * s, 96 * s);
  g.restore();
}
function drawNoise(a) {
  c.save();
  c.setTransform(D, 0, 0, D, 0, 0);
  noiseIn(c, 0, 0, W, CY, a);
  c.restore();
}
/* صورة كل مخزن كما تركه اللاعب */
function buildStrip(s) {
  setStage(s.n, 1);
  restage(s.l);
  const sc = Math.min(1.2, Math.max(0.22, (finLay().h * D) / VH)),
    k = mk((WW + 80) * sc, VH * sc),
    g = k.getContext('2d'),
    wl = WINL;
  g.setTransform(sc, 0, 0, sc, 40 * sc, -VT * sc);
  WINL = [];
  g.save();
  PAINT[ST.id](g, -PAD, WW + PAD, WW, rnd(77));
  g.restore();
  WINL = wl;
  paintDoor(g);
  g.save();
  if (ST.id === 'goods') {
    drawExit(g);
    drawHeat(g);
    drawLadder(g);
    drawCable(g);
    drawBoxTop(g);
    drawStack(g);
    drawDrum(g);
    drawHelms(g);
    drawLift(g, lift);
    drawFan(g);
  } else {
    if (ST.id !== 'port') exitSign(g);
    ALLHZ = 1;
    drawHz(g, false);
    drawHz(g, true);
    ALLHZ = 0;
  }
  g.restore();
  s.cv = k;
  s.sc = sc;
  s.ww = WW;
  s.marks = FN.all.filter((e) => e.n === s.n).map((e) => ({ e, x: e.d.at[0], y: e.d.at[1] }));
  s.px = s.n % 2 ? 0 : WW * 0.5;
}
function finalTick(dt) {
  FN.t += dt;
  if (FN.q.length && !FN.busy) {
    FN.qt -= dt;
    if (FN.qt <= 0) {
      FN.qt = 0.09;
      const s = FN.q.shift();
      buildStrip(s);
      s.on = 0.01;
      snd.lamp();
    }
  }
  const L = finLay(),
    vis = (L.w / L.h) * VH;
  for (const s of FN.scr) {
    if (!s.on) continue;
    if (s.on < 1) s.on = Math.min(1, s.on + dt * 2.4);
    const mk1 = s.marks.filter((m) => isTy(m.e, FN.flt)),
      mx = Math.max(0, s.ww + 80 - vis),
      i = Math.floor((clk + s.n * 0.7) / 2.6);
    const to = mk1.length ? mk1[i % mk1.length].x + 40 - vis / 2 : mx * (0.5 - 0.5 * Math.cos(clk * 0.16 + s.n));
    s.px += (clamp(to, 0, mx) - s.px) * (1 - Math.exp(-dt * 1.5));
  }
  for (const m of FN.men) updateMan(m, dt);
}
function drawPin(g, x, y, e, r) {
  const c0 = TY[e.t][1],
    p = (clk * 1.3 + x * 0.01) % 1;
  g.save();
  g.globalAlpha *= 1 - p;
  g.strokeStyle = c0;
  g.lineWidth = 2;
  g.beginPath();
  g.arc(x, y, r + p * r * 1.9, 0, TAU);
  g.stroke();
  g.restore();
  if (e.k === 'hit') {
    g.fillStyle = '#E23D2E';
    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16 + clk * 0.5,
        q = i % 2 ? r * 0.86 : r * 1.7;
      g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    g.closePath();
    g.fill();
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 1.2;
    g.stroke();
  }
  oval(g, x, y, r + 1.5, r + 1.5, '#0B1118');
  oval(g, x, y, r, r, c0);
}
function drawScreen(g, s, x, y, w, h, big) {
  const f = FN.flt,
    mk1 = (s.marks || []).filter((m) => isTy(m.e, f)),
    cnt1 = f === 'fake' ? s.l.f | 0 : f === 'safe' ? (s.l.w || []).length : mk1.length,
    off = f && !cnt1;
  rr(g, x - 4, y - 4, w + 8, h + 8, 6, '#28323D');
  rr(g, x - 4, y - 4, w + 8, 3, 2, '#46535F');
  box(g, x + w / 2 - 9, y + h + 4, 18, 4, '#1A222B');
  g.save();
  g.beginPath();
  g.roundRect(x, y, w, h, 3);
  g.clip();
  box(g, x, y, w, h, '#05080C');
  if (s.on) {
    const k = h / VH,
      o = out3(s.on);
    g.save();
    if (s.on < 1) {
      g.translate(0, y + h / 2);
      g.scale(1, Math.max(0.02, o));
      g.translate(0, -y - h / 2);
    }
    const q = g.createLinearGradient(0, y, 0, y + h * 0.8);
    q.addColorStop(0, '#6FAEDC');
    q.addColorStop(1, '#DDE9EE');
    g.fillStyle = q;
    g.fillRect(x, y, w, h);
    g.drawImage(s.cv, s.px * s.sc, 0, (w / k) * s.sc, VH * s.sc, x, y, w, h);
    box(g, x, y, w, h, '#0B182818');
    for (const m of mk1)
      drawPin(g, x + (m.x + 40 - s.px) * k, y + clamp((m.y - VT) * k, 14, h - 16), m.e, big ? 7 : Math.max(3.6, h * 0.045));
    g.restore();
    if (s.on < 1) noiseIn(g, x, y, w, h, 0.65 * (1 - s.on));
  } else noiseIn(g, x, y, w, h, 0.16);
  if (!big) {
    const fs = clamp(w * 0.092, 10, 15);
    if (off) box(g, x, y, w, h, '#070B10CC');
    const q = g.createLinearGradient(0, y + h - fs * 2.3, 0, y + h);
    q.addColorStop(0, 'rgba(6,10,14,0)');
    q.addColorStop(1, 'rgba(6,10,14,.92)');
    g.fillStyle = q;
    g.fillRect(x, y + h - fs * 2.3, w, fs * 2.3);
    txt(g, STAGES[s.n - 1].n, x + w / 2, y + h - fs * 0.55, `700 ${fs}px ${F1}`, off ? '#8495A5' : '#FFFFFF', 'center', w - 8);
    const bz = fs * 1.5,
      xa = LG ? x + 3 : x + w - bz - 3,
      xb = LG ? x + w - bz - 3 : x + 3;
    rr(g, xa, y + 3, bz, bz, 3, off ? '#5A6875' : '#FFC21A');
    txt(g, String(s.n), xa + bz / 2, y + 3 + bz * 0.76, `800 ${fs * 1.1}px ${F1}`, '#1A1507');
    if (s.on >= 1 && !off) {
      if (cnt1) {
        const col = f ? TY[f][1] : '#E23D2E';
        rr(g, xb, y + 3, bz, bz, bz / 2, col);
        txt(
          g,
          String(cnt1),
          xb + bz / 2,
          y + 3 + bz * 0.76,
          `800 ${fs * 1.05}px ${F1}`,
          f && f !== 'hit' && f !== 'miss' ? '#1A1507' : '#fff',
        );
      } else {
        rr(g, xb, y + 3, bz, bz, bz / 2, '#2F9E68');
        g.strokeStyle = '#fff';
        g.lineWidth = 2;
        g.lineCap = g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(xb + bz * 0.28, y + 3 + bz * 0.52);
        g.lineTo(xb + bz * 0.44, y + 3 + bz * 0.68);
        g.lineTo(xb + bz * 0.74, y + 3 + bz * 0.34);
        g.stroke();
      }
    }
  }
  for (let j = y + ((clk * 14) % 4); j < y + h; j += 4) box(g, x, j, w, 1, '#0000001C');
  poly(g, '#FFFFFF0B', x, y, x + w * 0.42, y, x + w * 0.18, y + h, x, y + h);
  g.restore();
}
function drawFinal() {
  const g = c,
    L = finLay();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0D141D';
  g.fillRect(0, 0, cv.width, cv.height);
  g.setTransform(D, 0, 0, D, 0, 0);
  g.save();
  g.beginPath();
  g.rect(0, 0, W, CY);
  g.clip();
  let q = g.createLinearGradient(0, 0, 0, CY);
  q.addColorStop(0, '#1B2530');
  q.addColorStop(1, '#10171F');
  g.fillStyle = q;
  g.fillRect(0, 0, W, CY);
  for (let x = ((W / 2) % 90) - 90; x < W; x += 90) box(g, x, 0, 2, CY, '#0B111788');
  for (let i = 0; i < L.cols; i++) {
    const a = L.cell(i).x + L.w / 2;
    line(g, 3, '#0C1218', a - 6, 0, a - 6, CY);
    line(g, 2, '#27323D', a + 5, 0, a + 5, CY);
  }
  FN.scr.forEach((s, i) => {
    const p = L.cell(i);
    drawScreen(g, s, p.x, p.y, L.w, L.h);
  });
  /* الفريق يشاهد معه */
  const ms = L.wide ? (CY < 440 ? 0.4 : 0.74) : 0.66;
  if (FN.men.length) {
    const n = FN.men.length,
      sp1 = Math.min(W / n, L.wide ? 150 : 80);
    g.save();
    FN.men.forEach((m, i) => {
      g.save();
      g.translate(W / 2 + (i - (n - 1) / 2) * sp1, CY + 58 * ms + (i % 2) * 7);
      g.scale(ms, ms);
      drawMan(g, m);
      g.restore();
    });
    g.restore();
    q = g.createLinearGradient(0, CY - L.foot - 30, 0, CY);
    q.addColorStop(0, 'rgba(13,20,29,0)');
    q.addColorStop(0.45, 'rgba(13,20,29,.50)');
    q.addColorStop(1, 'rgba(13,20,29,.92)');
    g.fillStyle = q;
    g.fillRect(0, CY - L.foot - 30, W, L.foot + 30);
  }
  drawFx(0);
  const v = g.createRadialGradient(W / 2, CY * 0.44, Math.min(W, CY) * 0.4, W / 2, CY * 0.5, Math.max(W, CY) * 0.82);
  v.addColorStop(0, 'rgba(6,10,16,0)');
  v.addColorStop(1, 'rgba(6,10,16,.6)');
  g.fillStyle = v;
  g.fillRect(0, 0, W, CY);
  if (FN.zoom) {
    const { i, k } = FN.zoom,
      p = L.cell(i),
      e = ease(k);
    drawScreen(g, FN.scr[i], lerp(p.x, 0, e), lerp(p.y, 0, e), lerp(L.w, W, e), lerp(L.h, CY, e), 1);
    if (k > 0.55) noiseIn(g, 0, 0, W, CY, (k - 0.55) / 0.45);
  }
  g.restore();
}
/* ---------- الدخول إلى الغرفة ---------- */
function final() {
  const f = () => {
    const r = $('#rep');
    if (r) r.remove();
    mode = 'final';
    halt();
    foc = null;
    busy = 0;
    hush();
    hint();
    fx = [];
    fly = [];
    timers = timers.filter((t) => t.k);
    world.classList.remove('dayl', 'red');
    world.classList.add('on', 'shp');
    topUI();
    mus.on = 'day';
    mus.ten = 0;
    Object.assign(FN, { all: mistakes(), flt: null, j: -1, busy: 0, zoom: null, t: 0, qt: 0.35, noise: 0, cur: null });
    FN.scr = STAGES.map((s, i) => ({ n: i + 1, l: logOf(i + 1), on: 0, px: 0, marks: [] }));
    FN.q = [...FN.scr];
    FN.men = ['walid', 'mona', 'saeed', 'me', 'hanaa', 'reda'].map((k, i) => {
      const m = Man(k, 0, { d: i < 3 ? -1 : 1, helm: k === 'me' || i % 2 === 0 });
      setPose(m, k === 'me' ? 'clip' : 'look', 1);
      if (k === 'me') {
        m.wear = WEAR;
        m.prop = CLIPB;
      }
      return m;
    });
    balUI();
    view(finalUI);
    wait(1.9).then(() => {
      if (mode === 'final' && !FN.busy && FN.all.length) hint(() => tl('اضغط على أي شاشة لترى ما حدث فيها', 'Tap a screen to look inside'));
    });
    wait(6).then(() => {
      if (mode === 'final') hint();
    });
  };
  const r = $('#rep');
  if (r) r.classList.add('out');
  wipe(f);
}
const finalUI = () => {
  finalSlots();
  finalPanel();
};
function finalSlots() {
  const L = finLay(),
    e = $('#slots'),
    ms = (n) => {
      const k = FN.all.filter((q) => q.n === n).length;
      return tl(
        `المستوى ${n}، ${STAGES[n - 1].n}، ${cnt(k, 'خطأ واحد', 'خطآن', 'أخطاء', 'خطأ')}`,
        `Level ${n}, ${STAGES[n - 1].n}, ${nE(k, 'mistake')}`,
      );
    };
  e.hidden = false;
  e.innerHTML = FN.scr
    .map((s, i) => {
      const p = L.cell(i);
      return `<button class="sl" data-n="${s.n}" aria-label="${ms(s.n)}" style="left:${p.x}px;top:${p.y}px;width:${L.w}px;height:${L.h}px"></button>`;
    })
    .join('');
  e.querySelectorAll('.sl').forEach((b) => (b.onclick = () => openScreen(+b.dataset.n)));
}
function finalPanel() {
  const T = tally(),
    n = FN.all.length,
    all = U.log.reduce((a, l) => a + l.e.length, 0),
    ok = all - T.hit,
    f = FN.flt;
  panel(
    'fin',
    `<div class="fh"><div><b>${f ? `${TY[f][0]}: ${T[f]}` : tl(`انتهت ورديتك الأخيرة يا ${esc(U.name)}`, `Last shift done, ${esc(U.name)}`)}</b><span>${f ? LESSON[f] : T.hit ? tl(`مر بسلام ${ok} من ${cnt(all, 'خطر واحد', 'خطرين', 'أخطار', 'خطرا')}، ووقع ${cnt(T.hit, 'حادث واحد', 'حادثان', 'حوادث', 'حادثا')}.`, `${ok} of ${nE(all, 'hazard')} passed safely. ${nE(T.hit, 'accident').replace(/^./, (c) => c.toUpperCase())}.`) : tl(`مر بسلام ${cnt(all, 'خطر واحد', 'خطران', 'أخطار', 'خطرا')}، ولم يقع أي حادث.`, `All ${nE(all, 'hazard')} passed safely, with no accidents.`)}</span></div>${f ? '' : BDS()}</div><div class="fc">${Object.keys(
      TY,
    )
      .map(
        (k) =>
          `<button data-t="${k}" aria-pressed="${f === k}" style="--c:${TY[k][1]}" ${T[k] ? '' : 'disabled'}>${ico(TY[k][2], 19, 2.2)}<b>${T[k]}</b><span>${TY[k][0]}</span></button>`,
      )
      .join(
        '',
      )}</div><div class="row"><button class="cta" id="tour" ${n ? '' : 'disabled'}>${n ? tl('راجع أخطاءك', 'Review mistakes') : tl('لا أخطاء', 'No mistakes')}</button><button class="sec" id="full">${tl('التقرير كاملا', 'Full report')}</button></div>`,
  );
  ui.querySelectorAll('.fc button').forEach(
    (b) =>
      (b.onclick = () => {
        if (FN.busy) return;
        snd.card();
        hint();
        FN.flt = FN.flt === b.dataset.t ? null : b.dataset.t;
        view(finalUI);
        ui.classList.remove('in');
      }),
  );
  $('#tour').onclick = () => {
    if (FN.busy || FN.q.length) return;
    snd.tap();
    const L = FN.all.filter((e) => isTy(e, ['fake', 'safe'].includes(FN.flt) ? null : FN.flt));
    FN.list = L.length ? L : FN.all;
    visit(0);
  };
  $('#full').onclick = () => {
    if (FN.busy) return;
    snd.tap();
    fullRep();
  };
}
/* ---------- داخل المخزن ---------- */
function openScreen(n) {
  if (FN.busy || mode !== 'final' || FN.q.length) return;
  snd.tap();
  const F = ['fake', 'safe'].includes(FN.flt) ? null : FN.flt,
    L = FN.all.filter((e) => isTy(e, F)),
    j = L.findIndex((e) => e.n === n);
  if (j < 0) {
    const M1 = FN.all.findIndex((e) => e.n === n);
    if (M1 < 0) return visitClean(n);
    FN.flt = null;
    FN.list = FN.all;
    return visit(M1);
  }
  FN.list = L;
  visit(j);
}
async function enter(n) {
  hint();
  if (mode === 'final') {
    FN.busy = 1;
    $('#slots').hidden = true;
    bare();
    const i = n - 1;
    FN.zoom = { i, k: 0 };
    snd.roll();
    await anim(0.42, (k) => (FN.zoom.k = k));
    FN.zoom = null;
  } else {
    FN.busy = 1;
    snd.lamp();
    await anim(0.16, (k) => (FN.noise = k));
  }
  setStage(n);
  mode = 'visit';
  world.classList.remove('shp');
  world.classList.add('on', 'dayl');
  FN.cur = { n, clean: 1 };
  topUI();
  stageDay(logOf(n));
  FN.noise = 1;
  anim(0.35, (k) => (FN.noise = 1 - k));
}
function stageDay(l) {
  timers = [];
  tweens = [];
  WD = null;
  FN.noise = 0;
  world.classList.remove('red');
  restage(l);
  crewUp();
  night.v = night.t = 0;
  night.s = 0;
  sky = 1.25;
  shut.v = 1;
  for (const q of lamps) q.on = 1;
  board.a = U.safe;
  board.b = U.bad;
  av.layer = 'front';
  av.y = 88;
  av.helm = true;
  av.prop = CLIPB;
  av.arms = 'clip';
  av.aim = null;
  setPose(av, 'clip');
  fx = [];
  fly = [];
  lift2 = null;
  cart = null;
  foc = null;
  busy = 0;
  N = { set: [], found: l.e.filter((e) => e[2] !== -2).map((e) => e[0]), left: () => 0, tot: 1, t: 0, pen: 0 };
  M = { save: 0, hit: 0, fake: 0, log: [], gain: {}, x0: U.xp };
  cred = 3;
  hit = 0;
}
const focusOn = (d, snap) => {
  const z = d.cz ? Math.min(1.36, d.cz) : 1.3;
  lookAt(d.at[0] + (d.cx || 0) * 0.5, d.cy || (d.at[1] < -200 ? d.at[1] + 60 : Math.min(-70, d.at[1] - 30)), z);
  if (snap)
    for (const k of ['x', 'y', 'z']) {
      cam[k].v = cam[k].t;
      cam[k].s = 0;
    }
  av.x = av.tx = clamp(d.at[0] - (vw() / z) * 0.36, 40, WW - 40);
  av.d = 1;
};
async function visit(j) {
  if (FN.busy) return;
  const L = FN.list,
    e = L[j];
  FN.j = j;
  const same = mode === 'visit' && FN.cur && FN.cur.n === e.n;
  if (!same) {
    await enter(e.n);
    FN.cur = e;
    focusOn(e.d, 1);
    await wait(0.2);
  } else {
    FN.cur = e;
    snd.card();
    focusOn(e.d);
  }
  FN.busy = 0;
  view(visitPanel);
}
async function visitClean(n) {
  await enter(n);
  pan = WW - 300;
  lookAt(WW * 0.72, MIDY, 1);
  for (const k of ['x', 'y', 'z']) cam[k].v = cam[k].t;
  lookAt(WW * 0.3, MIDY, 1);
  cam.x.k = 1.2;
  cam.x.d = 2.2;
  av.x = av.tx = WW * 0.55;
  FN.busy = 0;
  const l = logOf(n),
    src = l.e.every((e) => e[1] === 'strong');
  view(() => {
    panel(
      'vs',
      `<button class="x" aria-label="${backT()}">${ico('x', 22, 2.4)}</button><div class="hz"><b>${tl(`لا أخطاء في ${STAGES[n - 1].n}`, `No mistakes in the ${STAGES[n - 1].n}`)}</b><span>${tl(`وجدت ${cnt(l.e.length, 'خطرا واحدا', 'خطرين', 'أخطار', 'خطرا')}، ${src ? 'وحللتها كلها من مصدرها' : 'وحللتها كلها'}.`, `You found ${nE(l.e.length, 'hazard')} and ${src ? 'removed every one at the source' : 'fixed them all'}.`)}</span></div><button class="cta" id="bk">${backT()}</button>`,
    );
    ui.querySelector('.x').onclick = $('#bk').onclick = () => finalOut();
  });
}
const backT = () => tl('رجوع إلى الشاشات', 'Back to the screens');
function visitPanel() {
  const e = FN.cur,
    L = FN.list,
    s = e.d.fix[strongOf(e.d)],
    w = endOf(e),
    lf = ico('M15 4.500L7.500 12l7.500 7.500', 26, 3.2),
    rt = ico('M9 4.500L16.500 12 9 19.500', 26, 3.2),
    nx = `<button class="wk" id="nx" aria-label="${tl('الخطأ التالي', 'Next mistake')}" ${FN.j < L.length - 1 ? '' : 'disabled'}>${LG ? rt : lf}</button>`,
    pv = `<button class="wk" id="pv" aria-label="${tl('الخطأ السابق', 'Previous mistake')}" ${FN.j ? '' : 'disabled'}>${LG ? lf : rt}</button>`,
    md = `<span>${tl(`الخطأ ${FN.j + 1} من ${L.length}`, `Mistake ${FN.j + 1} of ${L.length}`)}</span>`;
  panel(
    'vs',
    `<button class="x" aria-label="${backT()}">${ico('x', 22, 2.4)}</button><div class="hz"><b>${e.d.t}</b><span>${told(e)} ${w}</span></div><p class="bst"><i>${ico(s[3], 22, 2.2)}</i><span>${tl('الحل الأقوى', 'Strongest fix')}: <b>${s[0]}</b></span></p><div class="row"><button class="sec" id="wh">${tl('شاهد ما حدث', 'See what happened')}</button><button class="sec ok" id="bs">${tl('شاهد الحل الأقوى', 'See the strongest fix')}</button></div><div class="fn">${LG ? pv + md + nx : nx + md + pv}</div>`,
  );
  ui.querySelector('.x').onclick = () => finalOut();
  $('#wh').onclick = () => replay(0);
  $('#bs').onclick = () => replay(1);
  $('#nx').onclick = () => visit(FN.j + 1);
  $('#pv').onclick = () => visit(FN.j - 1);
}
/* يعيد المشهد كما وقع، أو كما كان سيمر مع الحل الأقوى */
async function replay(best) {
  if (FN.busy || mode !== 'visit') return;
  FN.busy = 1;
  const e = FN.cur,
    tk = (FN.tk = (FN.tk || 0) + 1);
  snd.tap();
  stageDay(logOf(e.n));
  if (best) {
    setFix(e.i, strongOf(e.d));
  }
  focusOn(e.d);
  RP = { want: e.k === 'save' ? 'save' : 'hit', t: 0, a: 0, best };
  mode = 'day';
  av.prop = HORN;
  av.arms = null;
  setPose(av, 'idle');
  view(() => {
    panel('dy0', `<div id="cap"></div><button class="sec" id="st">${tl('إيقاف', 'Stop')}</button>`);
    $('#st').onclick = () => stopReplay(tk);
  });
  cap(() => (best ? tl('مع الحل الأقوى', 'With the strongest fix') : tl('ما حدث فعلا', 'What really happened')));
  await wait(0.35);
  await runEv(e.i);
  await wait(0.9);
  if (FN.tk === tk) stopReplay(tk);
}
function stopReplay(tk) {
  if (FN.tk !== tk) return;
  FN.tk++;
  const e = FN.cur;
  RP = null;
  mode = 'visit';
  stageDay(logOf(e.n));
  FN.noise = 0.8;
  anim(0.3, (k) => (FN.noise = 0.8 * (1 - k)));
  focusOn(e.d, 1);
  FN.busy = 0;
  view(visitPanel);
}
const visitMark = (g) => {
  const e = FN.cur;
  if (!e || e.clean || FN.busy) return;
  const [x, y] = e.d.at,
    r = e.d.r,
    col = TY[e.t][1],
    p = (clk * 0.9) % 1;
  g.save();
  g.lineWidth = 4;
  g.strokeStyle = col;
  g.globalAlpha = 0.95;
  g.setLineDash([16, 10]);
  g.lineDashOffset = -clk * 22;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.stroke();
  g.setLineDash([]);
  g.globalAlpha = 1 - p;
  g.lineWidth = 3;
  g.beginPath();
  g.arc(x, y, r + p * 34, 0, TAU);
  g.stroke();
  g.restore();
};
async function finalOut() {
  if (FN.busy) return;
  FN.busy = 1;
  snd.tap();
  snd.lamp();
  cam.x.k = 26;
  cam.x.d = 10;
  await anim(0.18, (k) => (FN.noise = k));
  const n = FN.cur ? FN.cur.n : 1;
  FN.noise = 0;
  FN.cur = null;
  mode = 'final';
  world.classList.remove('dayl');
  world.classList.add('shp');
  topUI();
  view(finalUI);
  if (FN.old) {
    FN.old = 0;
    for (const s of FN.scr) buildStrip(s);
  }
  FN.zoom = { i: n - 1, k: 1 };
  await anim(0.36, (k) => (FN.zoom.k = 1 - k));
  FN.zoom = null;
  FN.busy = 0;
}
/* ---------- التقرير المكتوب ---------- */
function spark(p) {
  const P = p.map((v, i) => (v === null || v === undefined ? null : [LG ? 4 + i * 8 : 116 - i * 8, 24 - v * 0.2])).filter(Boolean);
  if (P.length < 2) return '';
  const l = P[P.length - 1];
  return `<svg viewBox="0 0 120 28" width="120" height="28" aria-hidden="true"><path d="M4 4h112M4 24h112" stroke="#E2D6BA" stroke-width="1"/><path d="M${P.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#2F9E68" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${l[0]}" cy="${l[1].toFixed(1)}" r="3.600" fill="#2F9E68"/></svg>`;
}
function fullRep() {
  const e = document.createElement('div');
  e.id = 'rep';
  hint();
  $('#slots').hidden = true;
  world.append(e);
  world.classList.remove('on');
  sure = 0;
  view(fullUI);
}
function fullUI(re) {
  const e = $('#rep'),
    y0 = re ? e.scrollTop : 0,
    T = tally(),
    A = FN.all,
    lv = lvOf(U.xp),
    kinds = {},
    avg = (a) => {
      const q = a.filter((v) => v !== null && v !== undefined);
      return q.length ? Math.round(q.reduce((x, y) => x + y, 0) / q.length) : null;
    };
  for (const q of A) kinds[q.d.k] = (kinds[q.d.k] || 0) + 1;
  const K = Object.keys(kinds)
      .sort((a, b) => kinds[b] - kinds[a])
      .slice(0, 3),
    clean = STAGES.map((s, i) => i + 1).filter((n) => !A.some((q) => q.n === n)),
    sep = tl('، ', ', '),
    times = (n, two) => tl(cnt(n, 'مرة واحدة', two, 'مرات', 'مرة'), nE(n, 'time')),
    best = (q) => `${tl('الأقوى', 'Strongest')}: ${q.d.fix[strongOf(q.d)][0]}.`;
  const sk = KEYS.map((k, i) => {
      const p = U.log.map((l) => (l.p ? l.p[i] : null)),
        a = avg(p.slice(0, 5)),
        b = avg(p.slice(-5));
      return { k, p, a, b };
    }),
    arr = tl('←', '→');
  /* التعليمات: كم طبق منها دائما، وأكثر ما فاته */
  const Q = Object.values(ruleRes(U.log)),
    full = Q.filter((q) => q.ok === q.n).length,
    worst = Q.filter((q) => q.ok < q.n)
      .sort((a, b) => b.n - b.ok - (a.n - a.ok) || a.ok / a.n - b.ok / b.n)
      .slice(0, 3),
    habit = ['fake', 'safe']
      .filter((k) => T[k])
      .sort((a, b) => T[b] - T[a])
      .slice(0, 1);
  e.innerHTML = `<div class="sheet big${re ? ' still' : ''}"><div class="hd"><div><h1>${tl('تقرير 15 مخزنا', '15-warehouse report')}</h1><p>${esc(U.name)}${sep}${tl('رتبة', 'rank')}: ${lvName(lv)}</p></div>${BDS()}</div>
  <h2 class="st">${tl('أين أخطأت؟', 'Where did you go wrong?')}</h2><div class="tg">${
    Object.keys(TY)
      .filter((k) => T[k])
      .map((k) => `<span style="--c:${TY[k][1]}"><b>${T[k]}</b>${TY[k][0]}</span>`)
      .join('') || `<span style="--c:#59C98C"><b>0</b>${tl('لا أخطاء', 'No mistakes')}</span>`
  }</div>
  ${K.length ? `<h2 class="st">${tl('أكثر ما فاتك', 'What slipped past you most')}</h2><div class="kd">${K.map((k) => `<div>${TRI(KIND[k][1])}<b>${KIND[k][0]}</b><small>${times(kinds[k], 'مرتان')}</small></div>`).join('')}</div>` : ''}
  <h2 class="st">${tl('كيف تغيرت مهاراتك؟', 'How did your skills change?')}</h2><div class="sp">${sk.map((q) => `<div><span>${SKILL[q.k]}</span>${spark(q.p) || '<i></i>'}<b>${q.b === null ? (q.k === 'act' ? tl('لم تحتج إليه', 'Not needed') : tl('لم تظهر', 'Not shown')) : q.a === null || q.a === q.b ? q.b + '%' : `${q.a}% <i>${arr}</i> ${q.b}%`}</b></div>`).join('')}<small>${tl('متوسط أول 5 مستويات، ثم آخر 5.', 'Average of the first 5 levels, then the last 5.')}</small></div>
  ${worst.length || habit.length ? `<h2 class="st">${tl('خذ هذا إلى عملك', 'Take this to work')}</h2><p class="ln sm">${tl(`طبقت ${full} من ${cnt(Q.length, 'تعليمة واحدة', 'تعليمتين', 'تعليمات', 'تعليمة')} في كل مرة ظهرت فيها.`, `You applied ${full} of ${nE(Q.length, 'instruction')} every time they came up.`)}</p>${worst.map((q) => `<p class="tip" style="margin-top:8px"><b>${RUL[q.r][0]}</b>${RUL[q.r][1]}<small>${tl(`فاتتك ${times(q.n - q.ok, 'مرتين')} من ${q.n}.`, `Missed ${q.n - q.ok} of ${nE(q.n, 'time')}.`)}</small></p>`).join('')}${habit.map((k) => `<p class="tip" style="margin-top:8px"><b>${TY[k][0]}${sep}${times(T[k], 'مرتين')}</b>${LESSON[k]}</p>`).join('')}` : ''}
  ${A.length ? `<h2 class="st">${tl('أخطاؤك في كل مخزن', 'Your mistakes, warehouse by warehouse')}</h2>` : ''}${STAGES.map((s, i) => {
    const L = A.filter((q) => q.n === i + 1);
    return L.length
      ? `<section class="wr"><h3><i>${i + 1}</i>${s.n}</h3><div class="lg">${L.map((q) => `<div>${TRI(KIND[q.d.k][1], q.k === 'hit' ? '#E9614F' : TY[q.t][1])}<span><b>${q.d.t}</b><small>${told(q)} ${endOf(q)}</small><small class="ok">${best(q)}</small></span><em class="${q.k === 'hit' ? 'h' : 's'}">${q.k === 'hit' ? tl('حادث', 'Accident') : tl('نجا', 'Saved')}</em></div>`).join('')}</div></section>`
      : '';
  }).join('')}
  ${clean.length ? `<h2 class="st">${tl('مخازن بلا أخطاء', 'Warehouses with no mistakes')}</h2><p class="ln">${clean.map((n) => STAGES[n - 1].n).join(sep)}.</p>` : ''}
  <section id="how" hidden>${HOW()}</section><p class="ft">${tl('تصميم محمد أيمن', 'Designed by Muhammed Ayman')}</p></div>`;
  if (re) e.scrollTop = y0;
  panel(
    'en',
    `<button class="cta" id="bk">${backT()}</button><div class="row"><button class="sec" id="cp">${tl('نسخ التقرير', 'Copy report')}</button><button class="sec" id="hb">${tl('كيف صممت؟', 'How it was made')}</button><button class="sec" id="ag">${sure ? tl('اضغط للتأكيد', 'Tap to confirm') : tl('العب من جديد', 'Play again')}</button></div>`,
  );
  $('#bk').onclick = () => {
    snd.tap();
    e.remove();
    world.classList.add('on');
    topUI();
    view(finalUI);
  };
  $('#hb').onclick = showHow;
  $('#cp').onclick = () =>
    copyT(
      $('#cp'),
      `${tl(`المخزن، تقرير ${U.name} عن 15 مخزنا\nأيام بلا حوادث: ${U.safe}، وأيام بحوادث: ${U.bad}`, `The Warehouse: ${U.name}'s 15-warehouse report\nSafe days: ${U.safe}, accident days: ${U.bad}`)}\n${Object.keys(
        TY,
      )
        .map((k) => `${TY[k][0]}: ${T[k]}`)
        .join(sep)}\n\n${STAGES.map((s, i) => {
        const L = A.filter((q) => q.n === i + 1);
        return L.length ? `${i + 1}. ${s.n}\n${L.map((q) => `- ${q.d.t}. ${told(q)} ${endOf(q)} ${best(q)}`).join('\n')}` : '';
      })
        .filter(Boolean)
        .join('\n')}\n\n${sk
        .filter((q) => q.b !== null)
        .map((q) => `${SKILL[q.k]}: ${q.a === null ? '' : q.a + tl('% ثم ', '%, then ')}${q.b}%`)
        .join('\n')}`,
    );
  $('#ag').onclick = () => {
    snd.tap();
    if (!sure) {
      sure = 1;
      $('#ag').textContent = tl('اضغط للتأكيد', 'Tap to confirm');
      return;
    }
    e.remove();
    reset();
    FN.scr = [];
    FN.men = [];
    FN.all = [];
    FN.list = [];
    $('#slots').innerHTML = '';
    $('#slots').hidden = true;
    $('#clk').className = '';
    $('#clk').textContent = '';
    cover();
  };
}
/* ---------- للتجربة: أي مستوى مباشرة، بلا مساس بالتقدم المحفوظ ---------- */
function sampleLog(to) {
  const L = [];
  for (let n = 1; n < to; n++) {
    const H = hazOf(n),
      all = Object.keys(H),
      on = mix([...all]).slice(0, hazN(n)),
      q = 0.55 + Math.random() * 0.4;
    L.push({
      d: n,
      e: all
        .filter((i) => on.includes(i))
        .map((i) => {
          const F = H[i].fix,
            r = Math.random(),
            md = F.findIndex((f) => f[2] === 2),
            wk = F.findIndex((f) => f[2] === 1);
          if (r < q * 0.62) return [i, 'strong', strongOf(H[i])];
          if (r < q && md >= 0) return [i, 'medium', md];
          const z = Math.random();
          return [i, Math.random() < 0.5 ? 'hit' : 'save', z < 0.45 ? -2 : z < 0.6 ? -1 : wk];
        }),
      w: Math.random() < 0.3 ? ['f0'] : [],
      f: Math.random() < 0.3 ? 1 : 0,
      p: [q, q * 0.95, q * 1.05, Math.random()].map((v) => Math.round(clamp(v, 0.03, 1) * 100)),
    });
  }
  return L;
}
function picker() {
  snd.stamp();
  view(() => {
    panel(
      'pkp',
      `<h2 class="q">${tl('جرب أي مستوى', 'Try any level')}</h2><div class="pk">${STAGES.map((s, i) => `<button data-n="${i + 1}" aria-label="${s.n}">${i + 1}</button>`).join('')}</div><button class="sec" id="pf">${tl('التقرير الأخير، وفيه أخطاء للمثال', 'The final report, with sample mistakes')}</button><button class="x" aria-label="${tl('إغلاق', 'Close')}">${ico('x', 22, 2.4)}</button>`,
    );
    const go1 = (n) => {
      if (WP) return;
      snd.tap();
      U.test = 1;
      Object.assign(U, { name: U.name || tl('محمد', 'Muhammed'), day: n, who: null, top: null, pen: 0, streak: 0, log: sampleLog(n) });
      U.bad = U.log.filter((l) => l.e.some((e) => e[1] === 'hit')).length;
      U.safe = U.log.length - U.bad;
      av.helm = true;
      if (n > MAXL) return final();
      wipe(brief);
    };
    ui.querySelectorAll('.pk button').forEach((b) => (b.onclick = () => go1(+b.dataset.n)));
    $('#pf').onclick = () => go1(MAXL + 1);
    ui.querySelector('.x').onclick = () => cover();
  });
}
