/* ========== الحركة والرسم ========== */
const clockTo = (s) => {
  const e = $('#clk');
  if (e.textContent !== s) e.textContent = s;
};
function nightTick(dt) {
  if (RP || mode === 'brief') return;
  if (mode === 'dawn' || mode === 'day' || mode === 'end') {
    const m = Math.floor((dayH * 60) / 5) * 5,
      h = Math.floor(m / 60);
    clockTo((h > 12 ? h - 12 : h) + ':' + String(m % 60).padStart(2, '0'));
    $('#clk').className = '';
    return;
  }
  if (mode !== 'night') return;
  const k = clamp(N.t / N.tot, 0, 1);
  sky = lerp(0.05, 0.92, k);
  mus.ten = clamp(1 - N.left() / (14 * MF), 0, 1);
  if (!foc && !busy) {
    if (!TR) {
      N.tick(dt);
      if (N.left() <= 0) {
        morning();
        return;
      }
    }
    if (!TR || TR.s < 4) roam(dt);
    guide();
    if (N.tip && !N.found.includes(N.tip)) {
      N.ping -= dt;
      if (N.ping <= 0) {
        N.ping = 1.7;
        const t = HAZ[N.tip].at;
        ring(t[0], t[1], 78, '#8FF0C8', 1.2, 6);
      }
    }
  } else {
    av.free = 0;
    if (foc && !busy && av.fx != null) {
      av.tx = av.fx;
      av.v = 200;
      if (Math.abs(av.tx - av.x) < 2) av.d = LT.x.v > av.x ? 1 : -1;
    }
  }
  const e = $('#clk');
  clockTo(clockAt(N.left()));
  e.className = runK ? 'run' : N.left() < 10 * MF ? 'late' : '';
  $('#prog i').style.transform = `scaleX(${clamp(N.left() / N.tot, 0, 1)})`;
}
/* الذراع تتبع الضوء بزاوية محلية، فلا تقفز حين يلتفت */
function aim(dt) {
  if (!av || av.prop !== torch) {
    if (av) {
      av.aim = null;
      av.la = null;
    }
    return;
  }
  const t = av.L.tall || 1,
    J = manJoints(av),
    dx = (LT.x.v - av.x) * av.d - J.sx * t,
    dy = LT.y.v - av.y - (J.sy + 2) * t,
    a = clamp(Math.atan2(dy, Math.max(dx, 16)), -1.45, 1.2);
  if (!av.la) av.la = sp(a);
  av.la.t = a;
  glide(av.la, 11, dt);
  const v = av.la.v;
  av.aim = av.d > 0 ? v : Math.PI - v;
  av.q.hd.t = clamp(v * 0.42, -0.5, 0.38);
}
let dripT = 0;
function tick(dt) {
  if (BK.on) return bookTick(dt);
  clk += dt;
  if (TR) trTick(dt);
  if (mode === 'brief') briefTick(dt);
  if (TK) TK(dt);
  if (mode === 'shop') shopTick(dt);
  if (mode === 'final') finalTick(dt);
  cd -= dt;
  for (const t of timers) t.t -= dt;
  const R = timers.filter((t) => t.t <= 0);
  timers = timers.filter((t) => t.t > 0);
  for (const t of R) t.r();
  for (const a of [...tweens]) {
    a.t += dt;
    const k = Math.min(1, a.t / a.d);
    a.f(k);
    if (k >= 1) {
      tweens = tweens.filter((x) => x !== a);
      a.r();
    }
  }
  nightTick(dt);
  dangerTick(dt);
  aim(dt);
  for (const m of men) {
    const p = m.ph;
    if (m.climb) m.climb(dt);
    updateMan(m, dt);
    if (m.w > 0.6 && Math.floor(p * 2) !== Math.floor(m.ph * 2) && Math.abs(m.x - cam.x.v) < vw() * 0.7) snd.step(m === av ? 0.075 : 0.05);
    if (m.hk) m.hk = Math.max(0, m.hk - dt * 5);
  }
  if (lift2) {
    const l = lift2;
    let v = l.v || 150;
    if (l.brk != null) {
      const d = l.x - l.brk;
      v = d <= 0 ? 0 : Math.min(v, Math.max(18, d * 5));
      if (d <= 0) {
        l.x = l.brk;
        l.run = 0;
      }
    }
    if (l.back) v = -190;
    l.x -= v * dt;
    l.roll += v * dt;
    if (l.back && l.x > WW + 290) lift2 = null;
  }
  if (cart && cart.w) {
    cart.x = cart.w.x - 62;
    if (cart.ramp) {
      const f = cart.x - 20 - cart.ramp,
        k = Math.abs(f) < 46 ? Math.cos(((f / 46) * Math.PI) / 2) : 0;
      cart.hop = k * 13;
      cart.tilt = Math.abs(f) < 46 ? (f / 46) * -0.14 : 0;
    } else cart.hop = cart.tilt = 0;
  }
  if (mode === 'day' && lift && lift.hitK) {
    lift.hitK = Math.max(0, lift.hitK - dt * 3);
  }
  for (const h of Object.values(HZ)) {
    if (h.tag) spring(h.tag, dt);
    if (h.tk) h.tk(dt);
    if (h.hitK) h.hitK = Math.max(0, h.hitK - dt * 3);
    if (h.fire > 0.2 && HAZ[h.id].ev && Math.random() < dt * 20) smoke(HAZ[h.id].x + h.fx, h.fy - 60, '#3A3634', 12);
    if (h.smoke && Math.random() < dt * 26) smoke(346, -44);
  }
  if (HZ.heater && HZ.heater.fire > 0.2 && Math.random() < dt * 20) smoke(344, -90, '#3A3634', 12);
  catTick(dt);
  fxTick(dt);
  bubTick(dt);
  for (const l of lamps) spring(l.a, dt);
  for (const k of ['x', 'y', 'z']) spring(cam[k], dt);
  cam.sh = Math.max(0, cam.sh - dt * 3.2);
  const s = cam.sh * cam.sh * 11;
  cam.shx = (Math.random() - 0.5) * 2 * s;
  cam.shy = (Math.random() - 0.5) * 2 * s;
  ltTick(dt);
  spring(night, dt);
  helmA.t = 0;
  spring(helmA, dt);
  if (mode === 'cover') {
    LT.x.t = ptr.on ? UX(ptr.x) : 1196 + Math.sin(clk * 0.62) * 118;
    LT.y.t = ptr.on ? UY(ptr.y) : -276 + Math.sin(clk * 0.93) * 26;
  } else if (['name', 'hat', 'who'].includes(mode)) {
    LT.x.t = 1200 + Math.sin(clk * 0.5) * 70;
    LT.y.t = -272;
  }
  if (mode === 'night' || mode === 'cover') {
    dripT -= dt;
    if (dripT <= 0 && HZ.drum && HZ.drum.on && HZ.drum.st === 'raw') {
      dripT = 1.11;
      if (Math.abs(cam.x.v - 1070) < 420) snd.drip();
    }
    LT.fl = Math.max(0, LT.fl - dt * 6);
  }
}
function drawCart(g) {
  if (!cart) return;
  const k = cart;
  g.save();
  g.translate(k.x, k.y - k.hop);
  g.rotate(k.tilt);
  oval(g, 0, k.hop + 1, 44, 5, '#0B101A44');
  box(g, -40, -18, 80, 6, '#3F7A9E');
  box(g, -40, -18, 80, 2, '#6FA7C8');
  line(g, 4, '#59636E', 36, -16, 44, -84);
  line(g, 4, '#59636E', 38, -80, 50, -86);
  if (k.n > 0) {
    const l = LOAD[ST.load || 'box'];
    for (const [a, b] of [
      [-38, -18],
      [-2, -18],
      [-24, -18 - l[1] * 0.8],
    ]) {
      g.save();
      g.translate(a, b);
      g.scale(0.8, 0.8);
      l[2](g, 0, 0);
      g.restore();
    }
  }
  for (const x of [-28, 28]) {
    oval(g, x, -6, 7, 7, '#1D2127');
    oval(g, x, -6, 3, 3, '#C9CDD0');
  }
  g.restore();
}
function drawFly(g) {
  for (const p of fly) {
    if (!p.w) continue;
    g.save();
    oval(g, p.x, Math.max(p.fl, WALK), p.w * 0.5, 4, '#0B101A33');
    g.translate(p.x, p.y - p.h / 2);
    g.rotate(p.a);
    if (p.clip) {
      rr(g, -p.w / 2, -p.h / 2, p.w, p.h, 2, '#8A5A34');
      box(g, -p.w / 2 + 2, -p.h / 2 + 4, p.w - 4, p.h - 6, '#FBF8EE');
    } else if (p.art) p.art(g, -p.w / 2, p.h / 2);
    else carton(g, -p.w / 2, p.h / 2, p.w, p.h, p.k, { lab: 1 });
    g.restore();
  }
}
function brackets(s, a) {
  const [x, y] = s.at,
    r = s.r * (1 + 0.04 * Math.sin(clk * 6)),
    q = r * 0.34;
  c.globalAlpha = a;
  c.strokeStyle = '#FFF3D2';
  c.lineWidth = 3.2;
  c.lineCap = 'round';
  for (const [i, j] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    c.beginPath();
    c.moveTo(x + i * r, y + j * (r - q));
    c.lineTo(x + i * r, y + j * r);
    c.lineTo(x + i * (r - q), y + j * r);
    c.stroke();
  }
  c.globalAlpha = 1;
}
const layer = (n) =>
  men
    .filter((m) => m.layer === n)
    .sort((a, b) => a.y - b.y)
    .forEach((m) => drawMan(c, m));
function drawHelmet() {
  if (helmK <= 0 || !['name', 'hat', 'who'].includes(mode)) return;
  const k = helmK <= 1 ? helmK : 1,
    f = helmK > 1 ? ease(helmK - 1) : 0;
  if (f >= 1) return;
  c.setTransform(D, 0, 0, D, 0, 0);
  const s0 = Math.min(W * 0.0112, CY * 0.0085, 5.2),
    hd = headAt(av),
    x = lerp(W / 2, X(hd[0]), f),
    y = lerp(lerp(-160, CY * 0.5, k), Y(hd[1]) - 8, f),
    s = lerp(s0, 0.47 * kz(), f);
  c.save();
  c.globalAlpha = 0.55 * k * (1 - f);
  c.fillStyle = '#050A14';
  c.fillRect(0, 0, W, CY);
  c.globalAlpha = 1;
  radial(c, W / 2, CY * 0.44, W * 0.62, [
    [0, `rgba(255,232,176,${0.42 * k * (1 - f)})`],
    [1, 'rgba(255,232,176,0)'],
  ]);
  if (!f) line(c, 3, '#8593A3', W / 2, -10, x, y - s * 44);
  c.translate(x, y - s * 30 * (1 - f));
  c.rotate(helmA.v * 0.05 * (1 - f));
  c.translate(-6 * s * (1 - f), s * 30 * (1 - f));
  c.scale(s, s);
  if (!f) {
    c.strokeStyle = '#59636E';
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(6, -42.5, 3.6, Math.PI * 0.9, Math.PI * 2.2);
    c.stroke();
  }
  c.fillStyle = '#F8F7F1';
  c.fill(DOME);
  c.fillStyle = '#C9CFD0';
  c.globalAlpha = 0.7;
  c.fill(DOMES);
  c.globalAlpha = 1;
  c.fillStyle = '#F8F7F1';
  c.fill(BRIM);
  c.fillStyle = '#C9CFD0';
  c.fill(P2('M-28-8L40-8C38-4 28-5 20-5L-27-5Z'));
  line(c, 1.6, '#C9CFD0', 3, -37.5, 5, -31);
  rr(c, -19, -30.5, 43, 15, 2, '#F26B21');
  const t = U.name || '';
  if (t) {
    let z = 11;
    c.font = `800 ${z}px ${F1}`;
    c.direction = 'rtl';
    while (c.measureText(t).width > 39 && z > 4) {
      z -= 0.5;
      c.font = `800 ${z}px ${F1}`;
    }
    c.textAlign = 'center';
    c.fillStyle = '#fff';
    c.fillText(t, 2.5, -23 + z * 0.34);
  } else {
    c.globalAlpha = 0.4 + 0.4 * Math.sin(clk * 5);
    box(c, 1.5, -28, 1.2, 10, '#fff');
    c.globalAlpha = 1;
  }
  c.restore();
}
function draw() {
  if (BK.on) {
    bookDraw();
    if (!BK.dirty) return;
    BK.dirty = 0;
  }
  if (mode === 'brief') {
    drawBrief();
    drawWipe();
    return;
  }
  if (mode === 'shop') {
    drawShop();
    drawWipe();
    return;
  }
  if (mode === 'final') {
    drawFinal();
    drawWipe();
    return;
  }
  drawWorld();
  if (FN.noise > 0) drawNoise(FN.noise);
  drawWipe();
}
function drawWorld() {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#0D141D';
  c.fillRect(0, 0, cv.width, cv.height);
  c.save();
  c.setTransform(D, 0, 0, D, 0, 0);
  c.beginPath();
  c.rect(0, 0, W, CY);
  c.clip();
  toWorld();
  drawSky(c);
  layer('out');
  drawShutter(c);
  c.drawImage(wallCv, -PAD, TOP, WW + PAD * 2, FRONT - TOP + DEEP);
  drawBoard(c);
  if (ST.id === 'goods') {
    drawExit(c);
    layer('exit');
    drawHeat(c);
    drawLadder(c);
    drawCable(c);
    drawBoxTop(c);
    drawCat(c);
    if (HELP) ladderAt(c, { x: HELP, col: NEWL });
    layer('back');
    drawStack(c);
    drawDrum(c);
    drawHelms(c);
    const sway = lift.hitK ? Math.sin(lift.hitK * 20) * 4 * lift.hitK : 0;
    lift.fork += sway;
    drawLift(c, lift);
    lift.fork -= sway;
    if (cones) cone(c, 1356, WALK + 10);
  } else {
    if (ST.id !== 'port') exitSign(c);
    drawHz(c, false);
    layer('exit');
    if (ST.cat) drawCat(c);
    if (HELP) ladderAt(c, { x: HELP, col: NEWL });
    layer('back');
  }
  if (floorT) {
    c.save();
    c.translate(floorT[0], floorT[1]);
    c.rotate(-0.25);
    rr(c, -9, -4, 20, 8, 3, '#1D2127');
    rr(c, 9, -6, 8, 12, 2.5, '#38424D');
    c.restore();
  }
  for (const i of IDS) if (HZ[i].tag) tagAt(c, HZ[i]);
  drawFx(1);
  layer('mid');
  drawCart(c);
  if (lift2) (lift2.dr || drawLift)(c, lift2);
  drawFly(c);
  if (ST.id === 'goods') drawFan(c);
  else drawHz(c, true);
  if (night.v < 0.5) layer('front');
  drawDay();
  if (!ST.lampx) drawLamps(c);
  if (night.v >= 0.5) layer('front');
  if (alarm) {
    const k = 0.5 + 0.5 * Math.sin(clk * 7);
    c.globalCompositeOperation = 'lighter';
    radial(c, 180, -300, 520, [
      [0, `rgba(255,40,24,${0.3 * k})`],
      [1, 'rgba(255,40,24,0)'],
    ]);
    c.globalCompositeOperation = 'source-over';
  }
  drawDark(floorT || (av && av.prop === torch ? lampHand(av) : null));
  if (mode === 'night' && !foc && !busy) for (const s of spots()) if (open1(s) && lit(s)) brackets(s, s.k === curK ? 0.95 : 0.42);
  if (mode === 'visit') visitMark(c);
  if (TR) trDraw(c);
  drawFx(0);
  if (N && mode === 'night' && !busy)
    for (const i of N.found)
      if (!HZ[i].lv && i !== foc) {
        const [x, y] = HZ[i].tagXY,
          b = Math.sin(clk * 4 + x) * 2.5;
        c.save();
        c.translate(x, y + b);
        c.scale(0.42, 0.42);
        c.fillStyle = '#FFC21A';
        c.strokeStyle = '#FFC21A';
        c.lineWidth = 6;
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(0, -26);
        c.lineTo(28, 22);
        c.lineTo(-28, 22);
        c.closePath();
        c.fill();
        c.stroke();
        box(c, -3, -12, 6, 18, '#20242B');
        box(c, -3, 10, 6, 6, '#20242B');
        c.restore();
      }
  drawHelmet();
  c.restore();
}
let QL = 1;
function resize() {
  const iw = innerWidth;
  H = innerHeight;
  D = Math.min(devicePixelRatio || 1, 2) * QL;
  const side = H < 480 && iw >= 600 ? Math.round(clamp(iw * 0.38, 270, 330)) : 0,
    u = side ? 0 : iw >= 760 ? clamp(H * 0.3, 190, 250) : H < 700 ? 212 : 246;
  document.body.classList.toggle('side', !!side);
  document.documentElement.style.setProperty('--ui', u + 'px');
  document.documentElement.style.setProperty('--side', side + 'px');
  W = iw - side;
  CY = H - u;
  S = CY / (FRONT - TOP);
  cv.width = Math.round(W * D);
  cv.height = Math.round(H * D);
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  if (BK.on) BK.dirty = 1;
  paintWall();
  if (mode === 'night') lookAt(pan, MIDY, cam.z.t);
  else if (mode === 'cover') lookAt(1201, MIDY, 1);
  else if (mode === 'shop') slots();
  else if (mode === 'final' && !FN.busy && !$('#rep')) finalSlots();
}
let last = 0,
  step1 = 0.016,
  slowT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  step1 += (raw - step1) * 0.25;
  let dt = step1;
  if (hit > 0) {
    hit -= dt;
    dt *= 0.06;
  }
  if (TR && WD && WD.open && !BK.on) dt *= 0.42;
  const n = Math.max(1, Math.ceil(dt / 0.012));
  for (let i = 0; i < n; i++) tick(dt / n);
  musicTick();
  draw();
  slowT = raw > 0.022 ? slowT + raw : Math.max(0, slowT - raw * 2);
  if (slowT > 1.6 && QL > 0.55) {
    slowT = 0;
    QL *= 0.8;
    resize();
  }
}
$('#mute').onclick = () => {
  setMute(!muted);
  $('#wv').style.display = muted ? 'none' : '';
  $('#mute').setAttribute('aria-pressed', muted);
};
let rz;
addEventListener('resize', () => {
  clearTimeout(rz);
  rz = setTimeout(resize, 80);
});
restore();
{
  const a = location.search + location.hash,
    en = /[?&]lang=en|#en\b/.test(a),
    ar = /[?&]lang=ar|#ar\b/.test(a);
  LG = en ? 1 : 0;
  try {
    if (localStorage.getItem('makhzan.tr')) U.seen.tr = 1;
    if (!en && !ar && localStorage.getItem(LKEY) === 'en') LG = 1;
  } catch (e) {}
}
for (const [k, o] of Object.entries(EUI)) {
  const T = { SKILL, KIND, TIP, GEAR, COLS, TY, LESSON, LVN, RUL, STAGES }[k];
  for (const i in o) {
    const v = o[i];
    if (typeof v === 'string') Array.isArray(T[i]) ? reg(T[i], 0, v) : typeof T[i] === 'object' ? reg(T[i], 'n', v) : reg(T, i, v);
    else v.forEach((q, j) => reg(T[i], Array.isArray(T[i]) ? j : 'nt'[j], q));
  }
}
reg(TRN, 'n', 'Training');
setLang(LG, 1);
$('#hlp').onclick = () => {
  audioOn();
  openBook();
};
for (const b of document.querySelectorAll('.lgb'))
  b.onclick = () => {
    audioOn();
    snd.flip();
    setLang(!LG);
  };
setStage(1);
cover();
resize();
for (const k of ['x', 'y', 'z']) cam[k].v = cam[k].t;
document.fonts &&
  Promise.all(['700 20px Changa', '800 60px Changa'].map((f) => document.fonts.load(f, 'المخزن 5')))
    .then(paintWall)
    .catch(() => {});
requestAnimationFrame(frame);
