/* ========== تعليمات السلامة قبل كل مستوى: يراها خطأ وصحا، ثم يطبقها في المخزن نفسه ========== */
const BR = { i: 0, L: [], old: [], a: null, b: null, g: [], pv: null, t: 0, pt: 0, k: 1, dir: 1 };
function brief() {
  if (LVL !== U.day) setStage(U.day);
  DN = U.day;
  mode = 'brief';
  halt();
  ptr.on = 0;
  foc = null;
  busy = 0;
  hush();
  hint();
  fx = [];
  fly = [];
  men = [];
  lift2 = null;
  cart = null;
  floorT = null;
  sky = 0.92;
  shut.v = 1;
  world.classList.remove('dayl', 'shp', 'red');
  world.classList.add('on');
  mus.on = 'day';
  mus.ten = 0;
  Object.assign(BR, { i: 0, L: NEWR[U.day], old: oldRules(U.day), pv: null, t: 0, k: 1, dir: 1 });
  topUI();
  balUI();
  briefSet();
  view(briefUI);
}
const briefN = () => BR.L.length + (BR.old.length ? 1 : 0);
function briefSet() {
  const r = BR.L[BR.i];
  BR.pt = 0;
  if (r) {
    BR.a = vNew(r, false);
    BR.b = vNew(r, true);
    BR.g = [];
  } else {
    BR.a = BR.b = null;
    BR.g = BR.old.map((r) => vNew(r, true));
    BR.g.forEach((v, i) => {
      v.n = 1;
      v.t = 0;
      for (let k = 0; k < i * 22; k++) vTick(v, 1 / 60);
    });
  }
}
function briefGo(d) {
  if (WP || BR.k < 1) return;
  const n = BR.i + d;
  if (n < 0) return;
  if (n >= briefN()) {
    snd.click();
    wipe(() => {
      startNight();
      camSnap();
    });
    return;
  }
  snd.flip();
  BR.pv = { a: BR.a, b: BR.b, g: BR.g, old: BR.old, i: BR.i };
  BR.i = n;
  BR.dir = d;
  BR.k = 0;
  briefSet();
  view(briefUI);
}
function briefUI() {
  const r = BR.L[BR.i],
    n = briefN(),
    last = BR.i === n - 1;
  panel(
    'brf',
    `<div class="it"><b>${r ? RUL[r][0] : tl('من دفترك', 'From your notebook')}</b><span>${r ? RUL[r][1] : tl('تعلمتها قبل اليوم، وتحتاجها في هذا المخزن أيضا.', 'You learned these before, and this warehouse needs them too.')}</span></div><div class="dots" aria-label="${BR.i + 1} ${tl('من', 'of')} ${n}">${[...Array(n)].map((v, i) => `<i class="${i === BR.i ? 'on' : i < BR.i ? 'd' : ''}"></i>`).join('')}</div><div class="row two">${BR.i ? `<button class="sec" id="pv">${tl('السابق', 'Back')}</button>` : ''}<button class="cta" id="nx">${last ? tl('إلى المخزن', 'Into the warehouse') : tl('التالي', 'Next')}</button></div>${last ? '' : `<button class="skp" id="sk">${tl('تخط', 'Skip')}</button>`}`,
  );
  $('#nx').onclick = () => briefGo(1);
  if (BR.i) $('#pv').onclick = () => briefGo(-1);
  if (!last) $('#sk').onclick = () => briefGo(99);
}
function briefTick(dt) {
  BR.t += dt;
  if (BR.k < 1) BR.k = Math.min(1, BR.k + dt / 0.36);
  if (BR.k < 0.5 || (WP && WP.k > 0.6)) return;
  BR.pt += dt;
  if (BR.a) {
    vTick(BR.a, dt);
    if (BR.pt > 1.5) vTick(BR.b, dt);
  }
  for (const v of BR.g) vTick(v, dt);
}
/* أماكن الصورتين: فوق بعضهما في الهاتف، وبجوار بعضهما في الشاشة العريضة */
const briefLay = () => {
  const top = 60,
    pad = W < 500 ? 10 : 18,
    g = W < 500 ? 10 : 16,
    H1 = CY - top - pad,
    wide = W / CY > 0.95;
  let w, h;
  if (wide) {
    w = Math.min((W - pad * 2 - g) / 2, 590);
    h = Math.min(H1, w * 0.71);
  } else {
    h = (H1 - g) / 2;
    w = Math.min(W - pad * 2, h / 0.56, 590);
    h = Math.min(h, w * 0.74);
  }
  const y = top + (H1 - (wide ? h : h * 2 + g)) / 2;
  return {
    w,
    h,
    wide,
    wr: wide ? [LG ? W / 2 - g / 2 - w : W / 2 + g / 2, y] : [(W - w) / 2, y],
    rt: wide ? [LG ? W / 2 + g / 2 : W / 2 - g / 2 - w, y] : [(W - w) / 2, y + h + g],
  };
};
/* سطر أو سطران داخل عرض محدد */
function txtW(g, t, x, y, mw, fs, wt, col, mh) {
  let L;
  const cut = () => {
    g.font = `${wt} ${fs}px ${F1}`;
    L = [''];
    for (const s of t.split(' ')) {
      const a = L[L.length - 1],
        b = a ? a + ' ' + s : s;
      if (g.measureText(b).width > mw && a) L.push(s);
      else L[L.length - 1] = b;
    }
  };
  cut();
  if (mh && L.length > 1 && fs > mh * 0.36) {
    fs = mh * 0.36;
    cut();
  }
  L.slice(0, 2).forEach((s, i) => txt(g, s, x, y + i * fs * 1.22 - (L.length > 1 ? fs * 0.61 : 0), `${wt} ${fs}px ${F1}`, col));
}
function briefPage(g, P, al) {
  const L = briefLay();
  if (P.a) {
    const o = { z: clamp(L.h * 0.062, 11, 19), b: clamp(L.w * 0.011, 3, 6), r: 10 };
    vDraw(g, P.a, ...L.wr, L.w, L.h, o);
    vDraw(g, P.b, ...L.rt, L.w, L.h, { ...o, dim: al ? 0 : 0.8 * (1 - smooth(clamp((BR.pt - 1.35) / 0.35, 0, 1))) });
    return;
  }
  /* الصفحة الأخيرة: صور صغيرة من الدفتر */
  const top = 60,
    pad = W < 500 ? 10 : 18,
    g0 = W < 500 ? 8 : 14,
    n = P.old.length,
    cols = L.wide ? (n > 4 ? 3 : n > 3 ? 2 : n) : n > 3 ? 2 : 1,
    rows = Math.ceil(n / cols),
    lb = W < 500 ? 34 : 40,
    H1 = CY - top - pad;
  let w = Math.min((Math.min(W - pad * 2, 1100) - g0 * (cols - 1)) / cols, 440),
    h = Math.min((H1 - g0 * (rows - 1)) / rows - lb, w * 0.74);
  w = Math.min(w, h / 0.56);
  const tw = w * cols + g0 * (cols - 1),
    th = (h + lb) * rows + g0 * (rows - 1),
    y0 = top + (H1 - th) / 2;
  P.g.forEach((v, i) => {
    const r = Math.floor(i / cols),
      k = i % cols,
      m = r === rows - 1 ? n - r * cols : cols,
      rw = w * m + g0 * (m - 1),
      x = LG ? (W - rw) / 2 + k * (w + g0) : (W + rw) / 2 - w - k * (w + g0),
      y = y0 + r * (h + lb + g0);
    rr(g, x, y, w, h + lb, 10, '#F6EFDD');
    vDraw(g, v, x, y, w, h, { z: clamp(h * 0.09, 8, 14), b: 3, r: 10, t: 0 });
    txtW(g, RUL[P.old[i]][0], x + w / 2, y + h + lb * 0.62, w - 12, clamp(w * 0.066, 11.5, 17), 700, '#20242B', lb);
  });
}
function drawBrief() {
  const g = c;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0D141D';
  g.fillRect(0, 0, cv.width, cv.height);
  g.save();
  g.setTransform(D, 0, 0, D, 0, 0);
  g.beginPath();
  g.rect(0, 0, W, CY);
  g.clip();
  const hw = W / 2 / S;
  cam.z.v = cam.z.t = 1;
  cam.y.v = cam.y.t = MIDY;
  cam.x.v = cam.x.t = WW / 2 + Math.sin(BR.t * 0.11 - 1.3) * Math.max(0, WW / 2 - hw);
  cam.shx = cam.shy = 0;
  toWorld(g);
  drawSky(g);
  drawShutter(g);
  g.drawImage(wallCv, -PAD, TOP, WW + PAD * 2, FRONT - TOP + DEEP);
  g.setTransform(D, 0, 0, D, 0, 0);
  g.fillStyle = 'rgba(11,17,25,.74)';
  g.fillRect(0, 0, W, CY);
  const k = BR.k,
    s = k < 0.5 ? 1 - k * 2 : k * 2 - 1,
    e = smooth(clamp(s, 0, 1));
  g.translate(W / 2, 0);
  g.scale(Math.max(0.001, e), 1);
  g.translate(-W / 2, 0);
  g.globalAlpha = 0.35 + 0.65 * e;
  if (k < 0.5 && BR.pv) briefPage(g, BR.pv, 1);
  else briefPage(g, BR);
  g.restore();
}
