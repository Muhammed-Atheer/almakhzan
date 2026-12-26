/* ========== الضوء: ليل، وكشاف، ثم صباح ========== */
const LT = { x: sp(1201), y: sp(-270), gx: 1201, gy: -270, w: 8, R: sp(96, 60, 13), on: sp(1, 70, 13), fl: 0 },
  night = sp(1, 7, 5);
let dkCv, dk;
const DQ = 0.5;
const motes = [...Array(70)].map(() => ({
  x: Math.random() * 560 - 280,
  y: Math.random() * 640 - 320,
  z: 0.4 + Math.random() * 0.9,
  p: Math.random() * TAU,
  s: 0.6 + Math.random() * 1.5,
}));
const lampHand = (m) => {
  const J = manJoints(m),
    an = m.d > 0 ? m.aim || 0 : Math.PI - (m.aim || 0),
    t = m.L.tall || 1;
  return [m.x + m.tn.v * (J.sx + Math.cos(an) * 44) * t, m.y + (J.sy + 2 + Math.sin(an) * 44) * t];
};
/* مصباح الخوذة: دائرة ضوء ثانية أمام المسؤول */
const lampO = sp(-82),
  lampPool = () => {
    if (!WEAR.lamp || !av || mode !== 'night') return null;
    const h = headAt(av);
    return { x0: h[0] + av.tn.v * 15, y0: h[1] - 3, x: av.x + lampO.v, y: av.y - av.z - 72, R: 92 };
  };
/* الضوء يتبع الإصبع من قرب، وينزلق إلى مكان النقرة بهدوء */
const ltSnap = () => {
  for (const k of ['x', 'y']) {
    LT['g' + k] = LT[k].v = LT[k].t;
    LT[k].s = 0;
  }
};
function ltTick(dt) {
  const w = ptr.down && ptr.drag ? 15 : ptr.on && !ptr.touch ? 12 : mv.run ? 7 : 9.5;
  LT.w += (w - LT.w) * Math.min(1, dt * 5);
  for (const k of ['x', 'y']) {
    const g = 'g' + k,
      q = LT[k];
    LT[g] += (q.t - LT[g]) * (1 - Math.exp(-dt * LT.w * 1.7));
    q.s += ((LT[g] - q.v) * LT.w * LT.w - 2 * LT.w * q.s) * dt;
    q.v += q.s * dt;
  }
  spring(LT.R, dt);
  spring(LT.on, dt);
  const o = lampO;
  if (av) {
    o.t = av.d * 82;
    glide(o, 5.5, dt);
  }
}
/* الكشاف في اليد */
const torch = {
  front(g, m) {
    const K = m.hn;
    if (!K) return;
    const an = m.d > 0 ? m.aim : Math.PI - m.aim;
    g.save();
    g.translate(K[2], K[3]);
    g.rotate(an);
    rr(g, -7, -3.5, 20, 7, 3, '#1D2127');
    rr(g, 10, -5.5, 8, 11, 2.5, '#38424D');
    box(g, 17, -5, 2.5, 10, '#FFF6D8');
    rr(g, -3, -4.5, 6, 9, 3, m.L ? SKIN[m.L.s][0] : '#D9A67C');
    g.restore();
  },
};
function radial(g, x, y, r, st) {
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  for (const [t, cl] of st) q.addColorStop(t, cl);
  g.fillStyle = q;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}
/* قطع: مصادر ضوء صغيرة تترك أثرها في العتمة */
const practical = () => {
  const L = [[105, -226, 92, 0.62, '43,227,139'], ...ST.glow];
  for (const i of IDS) {
    const h = HZ[i],
      d = HAZ[i];
    if (h && d.gl) {
      const q = d.gl(h);
      if (q) L.push(q);
    }
    if (h && h.fire > 0 && d.ev) L.push([d.x + (h.fx || 0), (h.fy || 0) - 20, 170 * h.fire, 0.8, '255,140,46']);
  }
  if (ST.id !== 'goods') return L;
  if (HZ.heater && HZ.heater.on && HZ.heater.st !== 'strong') L.push([312, -18, 86, 0.62 + Math.sin(clk * 5) * 0.05, '255,122,46']);
  if (HZ.heater && HZ.heater.fire > 0) L.push([340, -40, 170 * HZ.heater.fire, 0.8, '255,140,46']);
  return L;
};
function drawDark(hand) {
  const n = night.v;
  if (n <= 0.01) return;
  const w = Math.ceil(W * D * DQ),
    h = Math.ceil(CY * D * DQ);
  if (!dkCv || dkCv.width !== w || dkCv.height !== h) {
    dkCv = mk(w, h);
    dk = dkCv.getContext('2d');
  }
  const g = dk;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, w, h);
  const dawn = clamp((sky - 0.45) / 0.55, 0, 1),
    a = lerp(0.945, 0.8, dawn) * clamp(n, 0, 1);
  g.fillStyle = `rgba(${Math.round(lerp(5, 22, dawn))},${Math.round(lerp(9, 26, dawn))},${Math.round(lerp(22, 52, dawn))},${a.toFixed(3)})`;
  g.fillRect(0, 0, w, h);
  toWorld(g, DQ);
  g.globalCompositeOperation = 'destination-out';
  for (const [x, y, ww, hh] of WINL)
    radial(g, x + ww / 2, y + hh * 0.6, Math.max(ww, hh) * 0.66 + 36, [
      [0, `rgba(0,0,0,${0.3 + dawn * 0.3})`],
      [1, 'rgba(0,0,0,0)'],
    ]);
  for (const [x, y, r, k] of practical())
    radial(g, x, y, r, [
      [0, `rgba(0,0,0,${k})`],
      [0.5, `rgba(0,0,0,${k * 0.42})`],
      [1, 'rgba(0,0,0,0)'],
    ]);
  const o = clamp(LT.on.v, 0, 1.2) * (1 - LT.fl);
  if (o > 0.01) {
    const x = LT.x.v,
      y = LT.y.v,
      R = LT.R.v;
    if (hand) {
      const [hx, hy] = hand,
        dx = x - hx,
        dy = y - hy,
        d = Math.hypot(dx, dy) || 1,
        nx = -dy / d,
        ny = dx / d,
        q = g.createLinearGradient(hx, hy, x, y);
      q.addColorStop(0, `rgba(0,0,0,${0.3 * o})`);
      q.addColorStop(1, `rgba(0,0,0,${0.62 * o})`);
      g.fillStyle = q;
      g.beginPath();
      g.moveTo(hx + nx * 4, hy + ny * 4);
      g.lineTo(x + nx * R * 0.8, y + ny * R * 0.8);
      g.lineTo(x - nx * R * 0.8, y - ny * R * 0.8);
      g.lineTo(hx - nx * 4, hy - ny * 4);
      g.fill();
      radial(g, hx, hy - 14, 78, [
        [0, `rgba(0,0,0,${0.3 * o})`],
        [1, 'rgba(0,0,0,0)'],
      ]);
    }
    radial(g, x, y, R * 1.34, [
      [0, `rgba(0,0,0,${o})`],
      [0.52, `rgba(0,0,0,${0.985 * o})`],
      [0.72, `rgba(0,0,0,${0.7 * o})`],
      [1, 'rgba(0,0,0,0)'],
    ]);
  }
  const lp = lampPool();
  if (lp) {
    const { x0, y0, x, y, R } = lp,
      dx = x - x0,
      dy = y - y0,
      d = Math.hypot(dx, dy) || 1,
      nx = -dy / d,
      ny = dx / d,
      q = g.createLinearGradient(x0, y0, x, y);
    q.addColorStop(0, 'rgba(0,0,0,.45)');
    q.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(x0 + nx * 3, y0 + ny * 3);
    g.lineTo(x + nx * R * 0.78, y + ny * R * 0.78);
    g.lineTo(x - nx * R * 0.78, y - ny * R * 0.78);
    g.lineTo(x0 - nx * 3, y0 - ny * 3);
    g.fill();
    radial(g, x, y, R * 1.25, [
      [0, 'rgba(0,0,0,.94)'],
      [0.5, 'rgba(0,0,0,.90)'],
      [0.74, 'rgba(0,0,0,.55)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    radial(g, x0, y0 + 10, 60, [
      [0, 'rgba(0,0,0,.5)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
  }
  g.globalCompositeOperation = 'source-over';
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.imageSmoothingEnabled = true;
  c.drawImage(dkCv, 0, 0, w, h, 0, 0, W * D, CY * D);
  toWorld();
  /* لون الضوء نفسه */
  c.globalCompositeOperation = 'lighter';
  for (const [x, y, r, k, q] of practical())
    radial(c, x, y, r * 0.9, [
      [0, `rgba(${q},${0.3 * n * k})`],
      [1, `rgba(${q},0)`],
    ]);
  if (lp) {
    const { x0, y0, x, y, R } = lp,
      dx = x - x0,
      dy = y - y0,
      d = Math.hypot(dx, dy) || 1,
      nx = -dy / d,
      ny = dx / d,
      q = c.createLinearGradient(x0, y0, x, y);
    q.addColorStop(0, `rgba(214,236,255,${0.34 * n})`);
    q.addColorStop(1, `rgba(214,236,255,${0.03 * n})`);
    c.fillStyle = q;
    c.beginPath();
    c.moveTo(x0 + nx * 3, y0 + ny * 3);
    c.lineTo(x + nx * R * 0.85, y + ny * R * 0.85);
    c.lineTo(x - nx * R * 0.85, y - ny * R * 0.85);
    c.lineTo(x0 - nx * 3, y0 - ny * 3);
    c.fill();
    radial(c, x, y, R, [
      [0, `rgba(214,236,255,${0.12 * n})`],
      [1, 'rgba(214,236,255,0)'],
    ]);
    radial(c, x0, y0, 13, [
      [0, `rgba(236,247,255,${0.75 * n})`],
      [1, 'rgba(236,247,255,0)'],
    ]);
  }
  if (o > 0.01 && hand) {
    const x = LT.x.v,
      y = LT.y.v,
      R = LT.R.v,
      [hx, hy] = hand,
      dx = x - hx,
      dy = y - hy,
      d = Math.hypot(dx, dy) || 1,
      nx = -dy / d,
      ny = dx / d,
      q = c.createLinearGradient(hx, hy, x, y);
    q.addColorStop(0, `rgba(255,226,160,${0.4 * o * n})`);
    q.addColorStop(0.35, `rgba(255,226,160,${0.17 * o * n})`);
    q.addColorStop(1, `rgba(255,226,160,${0.03 * o * n})`);
    c.fillStyle = q;
    c.beginPath();
    c.moveTo(hx + nx * 4, hy + ny * 4);
    c.lineTo(x + nx * R * 0.92, y + ny * R * 0.92);
    c.lineTo(x - nx * R * 0.92, y - ny * R * 0.92);
    c.lineTo(hx - nx * 4, hy - ny * 4);
    c.fill();
    radial(c, x, y, R * 1.05, [
      [0, `rgba(255,232,176,${0.15 * o * n})`],
      [0.7, `rgba(255,220,150,${0.07 * o * n})`],
      [1, 'rgba(255,220,150,0)'],
    ]);
    radial(c, hx, hy, 16, [
      [0, `rgba(255,246,214,${0.8 * o * n})`],
      [1, 'rgba(255,246,214,0)'],
    ]);
    for (const p of motes) {
      const mx = cam.x.v + p.x + Math.sin(clk * 0.23 * p.s + p.p) * 40,
        my = cam.y.v + ((p.y + clk * 7 * p.s + 320) % 640) - 320,
        t = clamp(((mx - hx) * dx + (my - hy) * dy) / (d * d), 0, 1),
        e = Math.abs((mx - hx) * nx + (my - hy) * ny),
        lim = lerp(5, R * 0.85, t);
      if ((mx - hx) * dx + (my - hy) * dy > 0 && t < 1 && e < lim)
        oval(c, mx, my, p.s * 0.9, p.s * 0.9, `rgba(255,240,206,${(0.75 * (1 - e / lim) * o).toFixed(2)})`);
    }
  }
  c.globalCompositeOperation = 'source-over';
}
/* ضوء النهار: لمبات، وأشعة من الشبابيك والباب */
function drawDay() {
  const n = clamp(1 - night.v, 0, 1);
  c.globalCompositeOperation = 'lighter';
  const set = sky > 1.5 ? clamp((sky - 1.5) * 2, 0, 1) : 0;
  LAMPX.forEach((x, i) => {
    const o = lamps[i].on * (1 - set * 0.75);
    if (o < 0.02) return;
    const q = c.createLinearGradient(0, -410, 0, 70);
    q.addColorStop(0, `rgba(255,247,222,${0.105 * o})`);
    q.addColorStop(1, `rgba(255,247,222,${0.02 * o})`);
    poly(c, q, x - 32, -409, x + 32, -409, x + 205, 74, x - 205, 74);
    c.save();
    c.translate(x, 46);
    c.scale(1, 0.13);
    radial(c, 0, 0, 215, [
      [0, `rgba(255,246,220,${0.1 * o})`],
      [1, 'rgba(255,246,220,0)'],
    ]);
    c.restore();
    radial(c, x, -404, 46, [
      [0, `rgba(255,250,232,${0.55 * o})`],
      [1, 'rgba(255,250,232,0)'],
    ]);
  });
  if (n > 0.05) {
    const cl = set ? '255,176,96' : '214,236,255';
    for (const [x, y, ww] of WINL) {
      if (Math.abs(x - 60 - cam.x.v) > (vw() * 0.7) / cam.z.v + 160) continue;
      const q = c.createLinearGradient(x, -440, x - 150, 40);
      q.addColorStop(0, `rgba(${cl},${0.075 * n})`);
      q.addColorStop(1, `rgba(${cl},0)`);
      poly(c, q, x + 4, y + 4, x + ww - 4, y + 4, x + ww - 148, 30, x - 170, 30);
    }
  }
  if (shut.v > 0.03) {
    const cl = set ? '255,166,84' : '255,238,200',
      o = shut.v * lerp(0.55, 0.75, set),
      h = 236 * shut.v,
      q = c.createLinearGradient(DX, 0, DX - 520, 90);
    q.addColorStop(0, `rgba(${cl},${0.3 * o})`);
    q.addColorStop(1, `rgba(${cl},0)`);
    poly(c, q, DOORX[0], 2, DOORX[1], 2, DOORX[1] - 110 - h * 0.5, FRONT + 4, DOORX[0] - 300 - h * 0.9, FRONT + 4);
    radial(c, DX, -h / 2, 190, [
      [0, `rgba(${cl},${0.26 * o})`],
      [1, `rgba(${cl},0)`],
    ]);
  }
  c.globalCompositeOperation = 'source-over';
  if (set > 0.02) {
    c.globalCompositeOperation = 'multiply';
    c.fillStyle = `rgba(255,196,150,${0.42 * set})`;
    const [L, R] = [UX(-40), UX(W + 40)];
    c.fillRect(L, TOP - 40, R - L, FRONT - TOP + 90);
    c.globalCompositeOperation = 'source-over';
  }
}
