/* ========== خزانة الزي: قبل كل مستوى جديد ========== */
const SHOP = { tab: 'gear', sel: null, open: 0, man: null, fly: [], glow: {}, pop: {}, bal: 0, lay: null, busy: 0 };
const shopIds = () => Object.keys(SHOP.tab === 'gear' ? GEAR : COLS),
  itemOf = (id) => GEAR[id] || COLS[id],
  isOwn = (id) => (GEAR[id] ? !!WEAR[id] : OWNC.has(id));
function shopLay() {
  const wide = W / CY > 0.95,
    top = wide ? (CY < 440 ? 101 : 112) : 108,
    foot = wide ? 18 : 26,
    tw = Math.min(W - 16, wide ? (CY < 440 ? W : 920) : 600),
    x0 = (W - tw) / 2,
    cols = wide ? 4 : 2,
    rows = 8 / cols,
    cw = Math.round(tw * (wide ? 0.64 : 0.6)),
    y1 = CY - foot - 10,
    h = y1 - top,
    g = W < 500 ? 6 : 9,
    pad = W < 500 ? 8 : 12,
    w = (cw - pad * 2 - g * (cols - 1)) / cols,
    ch = (h - pad * 2 - g * (rows - 1)) / rows,
    mw = tw - cw,
    mx = x0 + cw + mw / 2 + 4,
    my = CY - foot + 2,
    ms = Math.min((my - (wide ? top - 8 : top - 2)) / 160, mw / 46, 4);
  return {
    wide,
    x: x0,
    y: top,
    w: cw,
    h,
    cols,
    rows,
    mx,
    my,
    ms,
    cell: (i) => ({ x: x0 + pad + (i % cols) * (w + g), y: top + pad + Math.floor(i / cols) * (ch + g), w, h: ch }),
  };
}
/* ---------- الغرفة ---------- */
const lampY = (L) => Math.max(L.wide ? 58 : 62, L.my - 162 * L.ms - 12);
function roomBg(L) {
  const g = c,
    fy = L.my - 26;
  let q = g.createLinearGradient(0, 0, 0, fy);
  q.addColorStop(0, '#2C3743');
  q.addColorStop(1, '#56636F');
  g.fillStyle = q;
  g.fillRect(0, 0, W, fy);
  for (let x = ((W / 2) % 26) - 26; x < W; x += 26) {
    box(g, x, 0, 2, fy, '#1E273044');
    box(g, x + 4, 0, 6, fy, '#FFFFFF0C');
  }
  const by = fy - Math.min(120, CY * 0.17);
  box(g, 0, by, W, fy - by, '#48545F');
  box(g, 0, by - 5, W, 5, '#2F3A45');
  box(g, 0, by, W, 2, '#6B7885');
  for (let r = 0; r < 4; r++)
    for (let x = (r % 2) * 32 - 20; x < W; x += 64) {
      g.strokeStyle = '#38434E99';
      g.lineWidth = 1.5;
      g.strokeRect(x, by + r * 30, 64, 30);
    }
  q = g.createLinearGradient(0, fy, 0, CY);
  q.addColorStop(0, '#5E5D59');
  q.addColorStop(0.12, '#85837B');
  q.addColorStop(1, '#6B6962');
  g.fillStyle = q;
  g.fillRect(0, fy, W, CY - fy);
  box(g, 0, fy, W, 3, '#3C3F41');
  /* لمبة فوقه */
  const lx = L.mx,
    s = L.ms / 3,
    ly = lampY(L);
  line(g, 3, '#161C23', lx, 0, lx, ly - 24 * s);
  poly(g, '#39444F', lx - 12 * s, ly - 24 * s, lx + 12 * s, ly - 24 * s, lx + 38 * s, ly, lx - 38 * s, ly);
  poly(g, '#4A5764', lx - 12 * s, ly - 24 * s, lx - 5 * s, ly - 24 * s, lx - 16 * s, ly, lx - 38 * s, ly);
  box(g, lx - 38 * s, ly - 2, 76 * s, 4, '#5E6C7A');
  /* بساط */
  g.save();
  g.translate(lx, L.my + 1);
  g.scale(1, 0.2);
  const R = 27 * L.ms;
  g.beginPath();
  g.arc(0, 0, R, 0, TAU);
  g.fillStyle = '#FFC21A';
  g.fill();
  g.save();
  g.clip();
  for (let i = -8; i < 9; i++)
    poly(g, '#20242B', (i * R) / 4, -R, (i * R) / 4 + R / 8, -R, (i * R) / 4 + R / 8 + R * 0.6, R, (i * R) / 4 + R * 0.6, R);
  g.restore();
  oval(g, 0, 0, R * 0.84, R * 0.84, '#39434E');
  oval(g, 0, 0, R * 0.8, R * 0.8, '#4B5763');
  g.restore();
}
function roomLight(L) {
  const g = c,
    lx = L.mx,
    s = L.ms / 3,
    y0 = lampY(L) + 2;
  g.globalCompositeOperation = 'lighter';
  const q = g.createLinearGradient(0, y0, 0, L.my);
  q.addColorStop(0, 'rgba(255,232,176,.20)');
  q.addColorStop(1, 'rgba(255,232,176,.05)');
  poly(g, q, lx - 36 * s, y0, lx + 36 * s, y0, lx + 82 * s, L.my + 8, lx - 82 * s, L.my + 8);
  g.save();
  g.translate(lx, y0);
  g.scale(1, 0.42);
  radial(g, 0, 0, 52 * s, [
    [0, 'rgba(255,246,220,.95)'],
    [1, 'rgba(255,246,220,0)'],
  ]);
  g.restore();
  g.globalCompositeOperation = 'source-over';
}
/* ---------- الخزانة ---------- */
function plate(g, x, y, w, h, id) {
  const own = isOwn(id),
    p = itemOf(id).p,
    ok = U.bal >= p,
    on = own && (GEAR[id] || COL === id),
    bg = own ? (on ? '#2F9E68' : '#3C5B52') : ok ? '#FFC21A' : '#43515F',
    fg = own ? '#F1FFF7' : ok ? '#1A1507' : '#B9C6D2',
    s = Math.min(1, h / 22);
  rr(g, x, y, w, h, 5, bg);
  const f = '700 ' + Math.round(15.5 * s) + 'px ' + F1;
  if (own) {
    txt(g, on ? tl('ترتديه', 'Wearing') : tl('معك', 'Owned'), x + w / 2 - 9 * s, y + h * 0.71, f, fg, 'center', w - 34 * s);
    g.strokeStyle = fg;
    g.lineWidth = 2.4 * s;
    g.lineCap = g.lineJoin = 'round';
    const a = LG ? x + w - 13 * s : x + w / 2 + (on ? 22 : 18) * s,
      b = y + h / 2;
    g.beginPath();
    g.moveTo(a - 5 * s, b);
    g.lineTo(a - 1.5 * s, b + 3.5 * s);
    g.lineTo(a + 5 * s, b - 4 * s);
    g.stroke();
  } else {
    g.font = f;
    const t = String(p),
      tw = g.measureText(t).width;
    txt(g, t, x + w / 2 - 9 * s, y + h * 0.71, f, fg);
    cash(g, x + w / 2 - 9 * s + tw / 2 + 13 * s, y + h / 2, 0.74 * s, ok ? '#6B4600' : '#8FA0AF', ok ? '#FFC21A' : '#43515F');
  }
}
function drawCab(L) {
  const g = c,
    { x, y, w, h } = L;
  oval(g, x + w / 2, y + h + 10, w * 0.54, 8, '#0B101A55');
  for (const k of [x + 10, x + w - 26]) box(g, k, y + h - 2, 16, 13, '#222D37');
  rr(g, x, y, w, h, 7, '#4C6072');
  box(g, x, y + 4, 4, h - 8, '#6D8397');
  box(g, x + w - 5, y + 4, 5, h - 8, '#33434F');
  rr(g, x - 4, y - 9, w + 8, 15, 4, '#5F7689');
  box(g, x - 1, y - 8, w + 2, 3, '#8CA2B5');
  shopIds().forEach((id, i) => {
    const q = L.cell(i),
      sel = SHOP.sel === id,
      gl = (SHOP.glow[id] = SHOP.glow[id] || sp(0, 120, 15)).v,
      own = isOwn(id),
      ph = Math.max(17, Math.min(24, q.h * 0.24));
    rr(g, q.x, q.y, q.w, q.h, 5, '#16202A');
    g.save();
    g.clip();
    let k = g.createLinearGradient(0, q.y, 0, q.y + q.h);
    k.addColorStop(0, `rgba(120,160,190,${0.3 - 0.18 * gl})`);
    k.addColorStop(1, 'rgba(120,160,190,.05)');
    g.fillStyle = k;
    g.fillRect(q.x, q.y, q.w, q.h);
    if (gl > 0.02)
      radial(g, q.x + q.w / 2, q.y, Math.max(q.w, q.h) * 0.95, [
        [0, `rgba(255,220,140,${0.85 * gl})`],
        [0.45, `rgba(255,206,110,${0.34 * gl})`],
        [1, 'rgba(255,206,110,0)'],
      ]);
    rr(g, q.x + q.w * 0.22, q.y + 2, q.w * 0.56, 3.5, 2, gl > 0.5 ? '#FFF4D2' : '#7F96A8');
    g.restore();
    const iw = q.h - ph - 10,
      s = Math.min(q.w * 0.86, iw * 1.02) / 104,
      b = SHOP.pop[id] || (SHOP.pop[id] = sp(1, 300, 13));
    g.save();
    g.translate(q.x + q.w / 2, q.y + 5 + iw / 2 + 2);
    g.rotate(Math.sin(clk * 1.6 + i * 1.9) * 0.022);
    g.scale(s * b.v, s * b.v);
    if (own && SHOP.tab === 'gear') g.globalAlpha = 0.3;
    if (!SHOP.fly.some((f) => f.id === id && f.k === 'item')) SHOP.tab === 'gear' ? GICON[id](g) : colIcon(g, id);
    g.restore();
    plate(g, q.x + 4, q.y + q.h - ph - 4, q.w - 8, ph, id);
    if (sel) {
      g.strokeStyle = '#FFC21A';
      g.lineWidth = 3;
      g.beginPath();
      g.roundRect(q.x - 1.5, q.y - 1.5, q.w + 3, q.h + 3, 6.5);
      g.stroke();
    }
  });
  /* البابان */
  const o = SHOP.open;
  if (o < 1) {
    const k = Math.cos((o * Math.PI) / 2),
      dw = (w / 2) * k;
    for (const d of [0, 1]) {
      const a = d ? x + w - dw : x;
      g.save();
      g.translate(a, y);
      g.scale(k || 0.001, 1);
      const b = w / 2,
        sh = lerp(1, 0.55, o);
      rr(g, 0, 0, b, h, 5, mixC('#253441', '#587085', sh));
      box(g, d ? b - 4 : 0, 3, 4, h - 6, '#7D94A7');
      for (let i = 0; i < 5; i++) rr(g, b * 0.28, h * 0.1 + i * 11, b * 0.44, 5, 2, '#2E3E4B');
      rr(g, d ? 10 : b - 18, h * 0.46, 8, h * 0.13, 4, '#C9D3DB');
      if (!d || 1) {
        g.font = '700 ' + Math.round(b * 0.16) + 'px ' + F1;
      }
      if (d) {
        rr(g, b * 0.18, h * 0.28, b * 0.64, h * 0.075, 4, '#F4EFDF');
        txt(g, U.name || '', b / 2, h * 0.334, '700 ' + Math.round(Math.min(20, b * 0.17)) + 'px ' + F1, '#20242B', 'center', b * 0.58);
      }
      g.restore();
    }
  }
}
function drawShop() {
  const L = SHOP.lay || (SHOP.lay = shopLay()),
    g = c;
  g.setTransform(D, 0, 0, D, 0, 0);
  g.save();
  g.beginPath();
  g.rect(0, 0, W, CY);
  g.clip();
  roomBg(L);
  drawCab(L);
  const m = SHOP.man;
  g.save();
  g.translate(L.mx, L.my);
  g.scale(L.ms, L.ms);
  drawMan(g, m);
  g.restore();
  roomLight(L);
  for (const f of SHOP.fly) {
    const k = clamp(f.t / f.d, 0, 1);
    if (f.t < 0) continue;
    const e = ease(k),
      x = lerp(f.x0, f.x1, e),
      y = lerp(f.y0, f.y1, e) - Math.sin(k * Math.PI) * f.up;
    g.save();
    g.translate(x, y);
    if (f.k === 'star') cash(g, 0, 0, lerp(1.1, 0.7, k), '#5ED19A', '#14613F', k * 4 - 1);
    else {
      const s = lerp(f.s0, f.s1, e);
      g.scale(s, s);
      g.globalAlpha = k > 0.8 ? (1 - k) * 5 : 1;
      GEAR[f.id] ? GICON[f.id](g) : colIcon(g, f.id);
    }
    g.restore();
  }
  drawFx(0);
  const v = g.createRadialGradient(W / 2, CY * 0.46, Math.min(W, CY) * 0.35, W / 2, CY * 0.5, Math.max(W, CY) * 0.8);
  v.addColorStop(0, 'rgba(8,12,20,0)');
  v.addColorStop(1, 'rgba(8,12,20,.62)');
  g.fillStyle = v;
  g.fillRect(0, 0, W, CY);
  g.restore();
}
function shopTick(dt) {
  const m = SHOP.man;
  updateMan(m, dt);
  for (const id of shopIds()) {
    const g = SHOP.glow[id];
    if (g) {
      g.t = SHOP.sel === id ? 1 : 0;
      spring(g, dt);
    }
    const p = SHOP.pop[id];
    if (p) spring(p, dt);
  }
  for (const f of [...SHOP.fly]) {
    f.t += dt;
    if (f.t >= f.d) {
      SHOP.fly = SHOP.fly.filter((q) => q !== f);
      f.r();
    }
  }
  const d = U.bal - SHOP.bal;
  if (d) {
    SHOP.bal += Math.sign(d) * Math.min(Math.abs(d), Math.max(1, Math.abs(d) * dt * 7));
    if (Math.abs(U.bal - SHOP.bal) < 0.5) SHOP.bal = U.bal;
    balUI();
  }
}
/* ---------- الأزرار فوق الرسم ---------- */
const balUI = () => {
  const e = $('#xpn');
  if (e)
    if (mode === 'shop') {
      e.innerHTML = cashI(30) + `<b>${Math.round(SHOP.bal)}</b>`;
      return;
    }
  const l = lvOf(U.xp),
    a = lvAt(l),
    b = lvAt(l + 1);
  if (e.dataset.l === undefined || !e.querySelector('i')) e.innerHTML = `<span>${starI(24)}<b></b></span><i><u></u></i>`;
  e.querySelector('b').textContent = l + 1;
  e.querySelector('u').style.width = (((U.xp - a) / (b - a)) * 100).toFixed(1) + '%';
  e.dataset.l = l;
};
function slots() {
  const L = (SHOP.lay = shopLay()),
    e = $('#slots');
  e.hidden = false;
  e.innerHTML =
    `<div class="tb" style="left:${L.x}px;top:${L.y - 54}px;width:${L.w}px"><button data-t="gear" aria-pressed="${SHOP.tab === 'gear'}">${tl('المعدات', 'Gear')}</button><button data-t="col" aria-pressed="${SHOP.tab === 'col'}">${tl('الألوان', 'Colors')}</button></div>` +
    shopIds()
      .map((id, i) => {
        const q = L.cell(i),
          it = itemOf(id);
        return `<button class="sl" data-i="${id}" aria-label="${it.n}${tl('، ', ', ')}${isOwn(id) ? tl('معك', 'owned') : tl('السعر ', 'price ') + it.p}" style="left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px"></button>`;
      })
      .join('');
  e.querySelectorAll('.sl').forEach((b) => (b.onclick = () => choose(b.dataset.i)));
  e.querySelectorAll('.tb button').forEach(
    (b) =>
      (b.onclick = () => {
        if (SHOP.tab === b.dataset.t || SHOP.busy) return;
        snd.metal();
        SHOP.tab = b.dataset.t;
        SHOP.sel = null;
        slots();
        tryOn();
        shopPanel();
      }),
  );
}
const flyIt = (k, id, a, b, d, o = {}) =>
  new Promise((r) =>
    SHOP.fly.push({ k, id, x0: a[0], y0: a[1], x1: b[0], y1: b[1], t: -(o.w || 0), d, up: o.up || 40, s0: o.s0 || 1, s1: o.s1 || 0.4, r }),
  );
const SPOT = { lamp: -122, radio: -103, vest: -95, horn: -72, belt: -73, watch: -70, gloves: -66, boots: -8 };
function tryOn() {
  const m = SHOP.man,
    id = SHOP.sel;
  m.wear = { ...WEAR };
  if (GEAR[id]) m.wear[id] = 1;
  paint(SHOP.tab === 'col' && id ? id : COL);
  m.prop = m.wear.horn ? HORN : null;
}
async function choose(id, quiet) {
  if (SHOP.busy || mode !== 'shop') return;
  const same = SHOP.sel === id;
  SHOP.sel = id;
  shopPanel();
  if (same) return;
  if (!quiet) snd.card();
  (SHOP.pop[id] = SHOP.pop[id] || sp(1, 300, 13)).s = 5;
  const m = SHOP.man,
    L = SHOP.lay,
    i = shopIds().indexOf(id),
    q = L.cell(i);
  m.mood = 'calm';
  setPose(m, 'idle');
  if (quiet || (isOwn(id) && GEAR[id])) {
    tryOn();
    return;
  }
  const tk = (SHOP.tk = (SHOP.tk || 0) + 1);
  m.wear = { ...WEAR };
  paint(COL);
  m.d = 1;
  await flyIt('item', id, [q.x + q.w / 2, q.y + q.h * 0.4], [L.mx, L.my + (GEAR[id] ? SPOT[id] : -80) * L.ms], 0.3, {
    s0: q.w / 130,
    s1: 0.5,
    up: 26,
  });
  if (SHOP.tk !== tk || mode !== 'shop') return;
  tryOn();
  m.d = -1;
  m.q.sq.s = -2.5;
  snd.pop();
}
function shopPanel() {
  const id = SHOP.sel,
    go2 = () => `<button class="${id ? 'sec' : 'cta'}" id="day">${tl(`ابدأ المستوى ${U.day}`, `Start level ${U.day}`)}</button>`,
    on = () => {
      $('#day').onclick = () => {
        if (SHOP.busy) return;
        snd.tap();
        leaveShop();
      };
    };
  if (!id) {
    const n = Object.keys(GEAR).filter((i) => !WEAR[i]).length;
    panel(
      'shp',
      `<div class="it"><b>${SHOP.tab === 'gear' ? (n ? tl('جرب قبل أن تشتري', 'Try before you buy') : tl('معك كل المعدات', 'You own all the gear')) : tl('اختر لون الزي', 'Pick a uniform color')}</b><span>${SHOP.tab === 'gear' && !n ? tl('لم يبق إلا الألوان.', 'Only the colors are left.') : tl('اضغط على أي قطعة لتراها عليك.', 'Tap any item to see it on you.')}</span></div>${go2()}`,
    );
    on();
    return;
  }
  const it = itemOf(id),
    own = isOwn(id),
    g = !!GEAR[id],
    miss = it.p - U.bal;
  panel(
    'shp',
    `<div class="it"><b>${g ? it.n : tl('زي ' + it.n, it.n + ' uniform')}</b><span>${g ? it.t : tl('لون الخوذة والسترة والقميص.', 'Colors the helmet, vest and shirt.')}</span></div><button class="cta" id="buy" ${own ? (g || COL === id ? 'disabled' : '') : miss > 0 ? 'disabled' : ''}>${own ? (g || COL === id ? tl('ترتديه الآن', 'You are wearing it') : tl('ارتد هذا اللون', 'Wear this color')) : miss > 0 ? tl(`ينقصك ${cashI(26, '#1A1507', '#FFC21A')} ${miss}`, `You need ${cashI(26, '#1A1507', '#FFC21A')} ${miss} more`) : `${tl('اشتر', 'Buy')} ${cashI(28, '#5C3B00', '#FFC21A')} ${it.p}`}</button>${go2()}`,
  );
  if (own) $('#buy').classList.add('ok');
  $('#buy').onclick = buy;
  on();
}
const shopUI = () => {
  slots();
  shopPanel();
};
async function buy() {
  const id = SHOP.sel,
    it = itemOf(id),
    g = !!GEAR[id],
    m = SHOP.man;
  if (SHOP.busy) return;
  if (!g && OWNC.has(id)) {
    COL = id;
    tryOn();
    snd.stamp();
    save();
    shopPanel();
    return;
  }
  if (U.bal < it.p) return;
  SHOP.busy = 1;
  $('#buy').disabled = true;
  const L = SHOP.lay,
    q = L.cell(shopIds().indexOf(id)),
    r = $('#xpn').getBoundingClientRect();
  U.bal -= it.p;
  snd.card();
  await Promise.all(
    [0, 1, 2, 3, 4].map((i) =>
      flyIt('star', id, [r.left + r.width / 2, r.top + r.height / 2], [q.x + q.w / 2 + (i - 2) * 7, q.y + q.h - 16], 0.42, {
        w: i * 0.07,
        up: 18,
      }).then(() => snd.tick(i)),
    ),
  );
  if (g) WEAR[id] = 1;
  else {
    OWNC.add(id);
    COL = id;
  }
  save();
  tryOn();
  snd.stamp();
  buzz(20);
  (SHOP.pop[id] || {}).s = 6;
  burst(L.mx, L.my + (g ? SPOT[id] : -80) * L.ms, 18, ['#FFC21A', '#FFF3D2', '#F26B21'], 240, 6, 420);
  setPose(m, 'thumb');
  m.mood = 'happy';
  m.q.sq.s = -4;
  snd.win();
  SHOP.busy = 0;
  shopPanel();
  slots();
  setTimeout(() => {
    if (mode === 'shop' && m.pose === 'thumb') {
      setPose(m, 'idle');
      m.mood = 'calm';
    }
  }, 1700);
}
/* ---------- الدخول والخروج: باب المخزن ينزل ويرتفع ---------- */
let WP = null;
async function wipe(fn) {
  if (WP) return;
  WP = { k: 0 };
  snd.roll();
  await anim(0.34, (k) => (WP.k = ease(k)));
  fn();
  await wait(0.12);
  snd.roll();
  await anim(0.42, (k) => (WP.k = 1 - ease(k)));
  WP = null;
}
function drawWipe() {
  if (!WP) return;
  const g = c,
    h = (CY + 34) * WP.k;
  g.setTransform(D, 0, 0, D, 0, 0);
  g.save();
  g.beginPath();
  g.rect(0, 0, W, Math.min(CY, h));
  g.clip();
  for (let y = h - 34; y > -26; y -= 26) {
    const q = g.createLinearGradient(0, y - 26, 0, y);
    q.addColorStop(0, '#A7B1BC');
    q.addColorStop(0.55, '#8590A0');
    q.addColorStop(1, '#66707E');
    g.fillStyle = q;
    g.fillRect(0, y - 26, W, 26);
  }
  box(g, 0, h - 34, W, 34, '#FFC21A');
  for (let x = -40; x < W + 40; x += 44) poly(g, '#20242B', x, h, x + 22, h, x + 50, h - 34, x + 28, h - 34);
  box(g, 0, h - 36, W, 4, '#39434E');
  g.restore();
}
function openShop(first) {
  const f = () => {
    const r = $('#rep');
    if (r) r.remove();
    mode = 'shop';
    halt();
    foc = null;
    busy = 0;
    hush();
    hint();
    fx = [];
    fly = [];
    world.classList.remove('dayl');
    world.classList.add('on', 'shp');
    SHOP.tab = 'gear';
    SHOP.sel = null;
    SHOP.fly = [];
    SHOP.busy = 0;
    SHOP.bal = U.bal;
    SHOP.open = 0;
    SHOP.man = Man('me', 0, { d: -1, helm: true });
    SHOP.man.t = 2;
    paint(COL);
    topUI();
    balUI();
    mus.on = 'day';
    mus.ten = 0;
    view(shopUI);
    tryOn();
    wait(0.35).then(() => {
      snd.metal();
      return anim(0.62, (k) => (SHOP.open = ease(k)));
    });
  };
  const r = $('#rep');
  if (r) r.classList.add('out');
  first ? f() : wipe(f);
}
function leaveShop() {
  if (WP) return;
  wipe(() => {
    $('#slots').hidden = true;
    $('#slots').innerHTML = '';
    paint(COL);
    hint();
    brief();
  });
}
const camSnap = () => {
  for (const k of ['x', 'y', 'z']) {
    cam[k].v = cam[k].t;
    cam[k].s = 0;
  }
  ltSnap();
};
/* ---------- الحفظ والخبرة ---------- */
const KEY = 'makhzan.v3',
  save = () => {
    if (U.test) return;
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          n: U.name,
          d: U.day,
          s: U.streak,
          a: U.safe,
          z: U.bad,
          h: U.pen,
          x: U.xp,
          m: U.bal,
          g: Object.keys(WEAR),
          c: COL,
          o: [...OWNC],
          p: U.prev,
          t: U.top,
          q: U.seen,
          l: U.log,
        }),
      );
    } catch (e) {}
  };
const reset = () => {
  const t = U.test;
  U.test = 0;
  if (!t)
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
  Object.assign(U, { name: '', who: null, day: 1, streak: 0, prev: null, top: null, xp: 0, bal: 0, safe: 0, bad: 0, pen: 0, log: [] });
  for (const k in WEAR) delete WEAR[k];
  OWNC.clear();
  OWNC.add('org');
  COL = 'org';
  paint('org');
  if (t) restore();
};
const restore = () => {
  try {
    const q = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!q || !q.n || !(q.d > 1)) return;
    for (const k of q.g || []) if (GEAR[k]) WEAR[k] = 1;
    for (const k of q.o || []) if (COLS[k]) OWNC.add(k);
    COL = OWNC.has(q.c) ? q.c : 'org';
    paint(COL);
    Object.assign(U, {
      name: String(q.n).slice(0, 10),
      day: clamp(q.d | 0, 1, MAXL + 1),
      streak: q.s | 0,
      safe: q.a | 0,
      bad: q.z | 0,
      pen: clamp(q.h | 0, 0, 16),
      log: Array.isArray(q.l) ? q.l.filter((l) => l && l.d >= 1 && l.d <= MAXL && Array.isArray(l.e)) : [],
      xp: +q.x || 0,
      bal: +q.m || 0,
      prev: q.p || null,
      top: KIND[q.t] ? q.t : null,
      seen: q.q || {},
    });
  } catch (e) {
    reset();
  }
};
const gainQ = (k, n) => {
  if (n > 0) {
    M.gain[k] = (M.gain[k] || 0) + n;
    U.xp += n;
  }
};
/* نقاط تطير من مكانها إلى العداد */
function gain(k, n, x, y) {
  if (!n || RP || TR) return;
  M.gain[k] = (M.gain[k] || 0) + n;
  U.xp += n;
  const e = document.createElement('div');
  e.className = 'gx';
  e.innerHTML = '+' + n + starI(18);
  world.append(e);
  const r = $('#xpn').getBoundingClientRect(),
    w = e.offsetWidth / 2,
    a = [clamp(X(x), 40, W - 40) - w, clamp(Y(y), 90, CY - 30) - 14],
    b = [r.left + r.width / 2 - w, r.top - 4];
  e.animate(
    [
      { transform: `translate(${a[0]}px,${a[1]}px) scale(.3)`, opacity: 0 },
      { transform: `translate(${a[0]}px,${a[1] - 26}px) scale(1.150)`, opacity: 1, offset: 0.22 },
      { transform: `translate(${a[0]}px,${a[1] - 30}px) scale(1)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${b[0]}px,${b[1]}px) scale(.6)`, opacity: 0.7 },
    ],
    { duration: RM ? 60 : 1050, easing: 'cubic-bezier(.4,0,.6,1)' },
  )
    .finished.then(() => {
      e.remove();
      if (mode === 'shop') return;
      balUI();
      snd.xp();
      const q = $('#xpn');
      q.classList.remove('b');
      void q.offsetWidth;
      q.classList.add('b');
    })
    .catch(() => {});
}
