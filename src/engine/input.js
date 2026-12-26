/* ========== التحكم: زران للمشي، وإصبع يوجه الضوء، وزر يفحص ما تحت الضوء ========== */
const ptr = { x: 0, y: 0, down: 0, drag: 0, on: 0, touch: 0, t: 0, sx: 0, sy: 0 },
  mv = { l: 0, r: 0, t: 0, dir: 0, edge: 0, off: 165, run: 0, far: 0, lit: 0 };
const COARSE = matchMedia('(pointer:coarse)').matches,
  cvOn = (t, f) => cv.addEventListener(t, f);
cvOn('pointerdown', (e) => {
  audioOn();
  Object.assign(ptr, {
    x: e.clientX,
    y: e.clientY,
    sx: e.clientX,
    sy: e.clientY,
    down: 1,
    drag: 0,
    on: 1,
    t: performance.now(),
    touch: e.pointerType !== 'mouse',
  });
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (x) {}
});
cvOn('pointermove', (e) => {
  const m = e.pointerType === 'mouse';
  if (!m && !ptr.down) return;
  ptr.touch = !m;
  ptr.x = e.clientX;
  ptr.y = e.clientY;
  if (m) {
    if (ptr.mx === undefined) {
      ptr.mx = e.clientX;
      ptr.my = e.clientY;
    } else if (Math.hypot(e.clientX - ptr.mx, e.clientY - ptr.my) > 4) ptr.on = 1;
  }
  if (ptr.down && Math.hypot(ptr.x - ptr.sx, ptr.y - ptr.sy) > 10) ptr.drag = 1;
});
/* النقر على شيء مضاء يفحصه، وعلى مكان مظلم ينقل الضوء إليه */
const up = (e) => {
  if (!ptr.down) return;
  ptr.down = 0;
  const tap = !ptr.drag && performance.now() - ptr.t < 420,
    x = UX(ptr.x),
    y = UY(ptr.y);
  if (tap && e.type === 'pointerup' && mode === 'night' && !foc && !busy && ptr.y < CY && (!TR || trCan('aim'))) {
    const p = lampPool();
    if (!ptr.touch || Math.hypot(LT.x.v - x, LT.y.v - y) < LT.R.v || (p && Math.hypot(p.x - x, p.y - y) < p.R)) tapAt(ptr.x, ptr.y);
    else {
      LT.x.t = clamp(x, -30, WW + 30);
      LT.y.t = clamp(y, TOP + 70, FRONT - 8);
    }
  }
  if (ptr.touch) ptr.on = 0;
};
/* خمس ضغطات سريعة على الغلاف تفتح قائمة المستويات للتجربة */
let egg = [];
cvOn('pointerup', () => {
  if (mode !== 'cover') return;
  const t = performance.now();
  egg = [...egg.filter((v) => t - v < 2200), t];
  if (egg.length >= 5) {
    egg = [];
    picker();
  }
});
cvOn('pointerup', up);
cvOn('pointercancel', up);
/* زر المشي: ضغطة قصيرة خطوة، وضغطة مستمرة مشي */
const press = (k) => {
    if (mode !== 'night' || foc || busy || BK.on || (TR && !trCan('walk'))) return;
    audioOn();
    mv[k] = 1;
    mv.dir = k === 'l' ? -1 : 1;
    mv.t = 0.26;
    if (!ptr.down) ptr.on = 0;
    buzz(8);
  },
  release = (k) => {
    mv[k] = 0;
  };
const halt = () => {
  mv.l = mv.r = mv.t = mv.edge = mv.run = 0;
  document.querySelectorAll('.wk.dn').forEach((b) => b.classList.remove('dn'));
};
function walkButtons() {
  for (const [id, k] of [
    ['#wl', 'l'],
    ['#wr', 'r'],
  ]) {
    const b = $(id),
      off = () => {
        release(k);
        b.classList.remove('dn');
      };
    b.onpointerdown = (e) => {
      e.preventDefault();
      try {
        b.setPointerCapture(e.pointerId);
      } catch (x) {}
      b.classList.add('dn');
      press(k);
    };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = off;
    b.oncontextmenu = (e) => e.preventDefault();
  }
  $('#chk').onclick = () => {
    const s = litSpot();
    if (s && !foc && !busy && !BK.on) inspect(s);
  };
}
const KEY_L = ['ArrowLeft', 'KeyA'],
  KEY_R = ['ArrowRight', 'KeyD'];
addEventListener('keydown', (e) => {
  if (e.repeat || (document.activeElement && document.activeElement.tagName === 'INPUT')) return;
  if (BK.on) {
    if (e.key === 'Escape') closeBook();
    return;
  }
  if (mode === 'brief') {
    const b = KEY_L.includes(e.code) ? tl('#nx', '#pv') : KEY_R.includes(e.code) ? tl('#pv', '#nx') : null;
    if (b && $(b)) $(b).click();
    return;
  }
  if (KEY_L.includes(e.code)) press('l');
  else if (KEY_R.includes(e.code)) press('r');
  if (e.code === 'Space' || e.key === 'Enter') {
    const a = document.activeElement;
    if (mode === 'day' && a !== $('#sh')) {
      e.preventDefault();
      shout();
    } else if (mode === 'night' && !foc && !busy && (!a || a === document.body || a.classList.contains('wk'))) {
      const s = litSpot();
      if (s) {
        e.preventDefault();
        inspect(s);
      }
    }
  }
  if (mode === 'visit') {
    const b = KEY_L.includes(e.code)
      ? $(tl('#nx', '#pv'))
      : KEY_R.includes(e.code)
        ? $(tl('#pv', '#nx'))
        : e.key === 'Escape'
          ? ui.querySelector('.x')
          : null;
    if (b && !b.disabled) b.click();
  } else if (e.key === 'Escape' && RP) {
    const b = $('#st');
    if (b) b.click();
  }
  if (e.key === 'Escape' && foc && !busy && !TR) closeHaz();
});
addEventListener('keyup', (e) => {
  if (KEY_L.includes(e.code)) release('l');
  else if (KEY_R.includes(e.code)) release('r');
});
addEventListener('blur', halt);
/* ---------- المشي في الجولة ---------- */
function roam(dt) {
  const hw = W / 2 / S,
    aimed = ptr.on && ptr.y < CY + 30 && (!TR || trCan('aim'));
  if (!av.free) {
    av.free = 1;
    av.vx = 0;
    av.gx = av.x;
    av.near = av.back = 0;
    av.look = av.d;
    av.lead = av.lead === undefined ? av.d : av.lead;
  }
  if (aimed) {
    const lf = ptr.touch && ptr.drag ? 54 : 0,
      x = LT.x.t;
    LT.x.t = clamp(UX(ptr.x), -30, WW + 30);
    LT.y.t = clamp(UY(ptr.y - lf), TOP + 70, FRONT - 8);
    if (ptr.drag || !ptr.touch) mv.lit += Math.min(30, Math.abs(LT.x.t - x));
  }
  let dir = mv.r - mv.l;
  mv.t = Math.max(0, mv.t - dt);
  if (!dir && mv.t > 0) dir = mv.dir;
  if (!dir && aimed && ptr.touch) {
    const e = W * 0.1,
      s = ptr.x < e ? -1 : ptr.x > W - e ? 1 : 0;
    mv.edge = ptr.drag && s ? mv.edge + dt : 0;
    if (mv.edge > 0.35) dir = s;
  } else mv.edge = 0;
  if (!dir && aimed && !ptr.touch && (!TR || trCan('walk'))) follow(dt);
  else {
    const room = dir < 0 ? av.x - 46 : WW - 50 - av.x,
      v = dir * Math.min(212 * (WEAR.boots ? 1.25 : 1), Math.sqrt(900 * Math.max(0, room)));
    av.vx += (v - av.vx) * (1 - Math.exp(-dt * (dir ? 5.5 : 8)));
    if (!dir && Math.abs(av.vx) < 3) av.vx = 0;
    av.gx = av.x;
    mv.far += Math.abs(av.vx) * dt;
  }
  if (dir) {
    av.d = av.look = dir;
    av.back = 0;
  } else {
    const d = LT.x.v - av.x;
    if (Math.abs(av.vx) > 40) av.look = Math.sign(av.vx);
    av.turn = (av.turn || 0) - dt;
    av.back = d * av.d < 0 && Math.abs(d) > 42 ? av.back + dt * (Math.abs(d) > 130 ? 5 : 1) : 0;
    if (av.back > 0.24 && av.turn <= 0) {
      av.d = -av.d;
      av.turn = 0.6;
      av.back = 0;
    }
  }
  /* الضوء يسبقه وهو يمشي: على الأرض، أو على حافة الرف إن كان اللاعب رفعه */
  if (aimed) mv.run = 0;
  else {
    if (dir && mv.run !== dir) {
      mv.run = dir;
      const o = (LT.x.t - av.x) * dir;
      mv.off = o > 95 && o < 250 ? o : 165;
      LT.y.t = LT.y.t < -225 ? -345 : -52;
    }
    if (mv.run && (dir || Math.abs(av.vx) > 4)) LT.x.t = clamp(av.x + mv.run * mv.off + av.vx * 0.34, -20, WW + 20);
    else mv.run = 0;
  }
  av.lead += (av.look - av.lead) * (1 - Math.exp(-dt * 3));
  pan = clamp(av.x + av.lead * 84 + av.vx * 0.42, hw - 40, WW + 40 - hw);
  lookAt(pan, MIDY, 1);
}
/* بالفأرة: يقف ما دام الضوء قريبا منه، ويمشي إليه حين يبتعد */
function follow(dt) {
  const d = LT.x.v - av.x,
    f = Math.abs(d);
  if (f > 205) av.gx = LT.x.v - Math.sign(d) * 135;
  av.near = f < 50 && LT.y.v > -190 ? av.near + dt : 0;
  if (av.near > 0.75) {
    av.near = 0;
    av.gx = LT.x.v - av.d * 118;
  }
  const r = damp(av.x, clamp(av.gx, 46, WW - 50), av.vx, 0.46, lerp(135, 250, clamp((f - 205) / 240, 0, 1)) * (WEAR.boots ? 1.25 : 1), dt);
  av.vx = (r[0] - av.x) / dt;
  if (Math.abs(av.vx) < 0.5) av.vx = 0;
}
/* زر الفحص يعمل حين يكون تحت الضوء شيء، والإرشاد يختفي بعد أول مرة */
let curK = null,
  hintK = null,
  tipD = 0;
function guide() {
  const s = litSpot(),
    k = s ? s.k : null,
    b = $('#chk');
  if (k !== curK) {
    curK = k;
    if (b) b.disabled = !s;
  } else if (b && b.disabled === !!s) b.disabled = !s;
  if (!U.seen.walk && mv.far > 150) U.seen.walk = 1;
  if (!U.seen.move && mv.lit > 130) U.seen.move = 1;
  if (TR) return;
  const h =
    s && !U.seen.tap
      ? tl('اضغط «افحص»', 'Press “Inspect”')
      : !U.seen.walk
        ? COARSE
          ? tl('اضغط على السهم باستمرار ليمشي', 'Hold an arrow to walk')
          : tl('امش بالسهمين، ووجه الضوء بالفأرة', 'Walk with the arrow keys, aim with the mouse')
        : !U.seen.move
          ? COARSE
            ? tl('حرك الضوء بإصبعك', 'Drag to move the light')
            : tl('وجه الضوء بالفأرة', 'Aim the light with the mouse')
          : !U.seen.tap
            ? tl('ابحث عن شيء خطر', 'Look for something dangerous')
            : null;
  if (h !== hintK && !(h === null && hintK === null)) {
    hintK = h;
    hint(h, 1);
  }
  const t = N.tip && !N.found.includes(N.tip) ? HAZ[N.tip].at[0] - av.x : 0,
    q = Math.abs(t) > 190 ? Math.sign(t) : 0;
  if (q !== tipD) {
    tipD = q;
    const l = $('#wl'),
      r = $('#wr');
    if (l) {
      l.classList.toggle('tip', q < 0);
      r.classList.toggle('tip', q > 0);
    }
  }
}
