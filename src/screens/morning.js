/* ========== الصباح: كل قرار يظهر أثره ========== */
let endK = '',
  endAt = -9;
const danger = (o) =>
    new Promise((r) => {
      const k = slack(TR ? 1 : U.day);
      WD = { ...o, at: (o.at || 0) * k, open: false, r, T: (o.T || 0) * k, T0: (o.T || 0) * k };
    }),
  endDanger = (k) => {
    const d = WD;
    if (!d) return;
    WD = null;
    endK = k;
    endAt = clk;
    world.classList.remove('red');
    const b = $('#sh');
    if (b) b.classList.remove('hot');
    d.r(k);
  };
function dangerTick(dt) {
  if (!WD) return;
  const was = WD.open;
  if (RP && was && RP.want === 'save') {
    RP.t += dt;
    if (RP.t > 0.55) {
      RP.a = 1;
      cd = 0;
      shout();
      RP.a = 0;
      return;
    }
  }
  if (WD.dist) {
    const d = WD.dist();
    if (d <= WD.at) WD.open = true;
    if (d <= WD.hit) return endDanger('hit');
  } else {
    WD.open = true;
    WD.T -= dt;
    if (WD.T <= 0) return endDanger('hit');
  }
  if (WD.f) WD.f(dt, WD.dist ? 0 : clamp(1 - WD.T / WD.T0, 0, 1));
  if (WD.open) {
    hb -= dt;
    if (!was) {
      hb = 0;
      world.classList.add('red');
      const b = $('#sh');
      if (b) b.classList.add('hot');
    }
    if (hb <= 0) {
      hb = 0.24;
      tone(74, 0.12, 0.5, { to: 50 });
      const p = WD.p();
      ring(p[0], p[1], WD.rr || 66, '#FF4B36', 0.42, 6);
    }
  }
}
let CAP = null;
const cap = (t, k, i) => {
    CAP = [t, k, i];
    const e = $('#cap');
    if (e) {
      e.className = k || '';
      e.innerHTML = `${i ? ico(i, 24, 2.4) : ''}<span>${tv(t)}</span>`;
    }
  },
  capUI = () => {
    if (CAP && $('#cap')) cap(...CAP);
  },
  bare = () => {
    CAP = null;
    view(() => panel('dy0', '<div id="cap"></div>'));
  };
const credUI = () => {
  const e = $('#crd');
  if (e)
    e.innerHTML =
      `<span>${tl('يسمعونك', 'They trust you')}</span>` +
      [...Array(credMax()).keys()].map((i) => `<i class="${i < cred ? '' : 'o'}"></i>`).join('');
};
function dayPanel() {
  panel(
    'dy',
    `<div id="cap"></div><button id="sh">${ico('horn', 40, 2.2)}${dic('انتبه!')}</button><div id="crd"></div>${TR ? trSkipB() : ''}`,
  );
  if (TR) trSkip();
  const b = $('#sh');
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.classList.add('dn');
    setTimeout(() => b.classList.remove('dn'), 120);
    shout();
  };
  b.onclick = (e) => {
    if (e.detail === 0) shout();
  };
  if (WD && WD.open) b.classList.add('hot');
  credUI();
}
function shout() {
  if (mode !== 'day' || cd > 0 || (RP && !RP.a)) return;
  cd = 0.55;
  snd.shout();
  buzz(25);
  av.hk = 1;
  av.mood = 'yell';
  setTimeout(() => {
    if (av.mood === 'yell') av.mood = 'focus';
  }, 420);
  av.q.sq.s -= 3;
  const t = (WD && WD.m) || near(),
    p = t ? headAt(t) : [cam.x.v, -120],
    h = headAt(av),
    e = document.createElement('div');
  e.className = 'shout';
  e.textContent = dic((WD && WD.word) || (t && t.L.f ? 'انتبهي!' : 'انتبه!'));
  if (e.textContent.length > 9) e.style.fontSize = W >= 760 ? '58px' : '39px';
  world.append(e);
  if (e.offsetWidth > W - 20) e.style.fontSize = ((parseFloat(getComputedStyle(e).fontSize) * (W - 20)) / e.offsetWidth).toFixed(1) + 'px';
  const w = e.offsetWidth,
    x0 = X(h[0]) - w / 2,
    y0 = Y(h[1]) - 90,
    x1 = clamp((X(p[0]) + W / 2) / 2 - w / 2, 8, W - w - 8),
    y1 = clamp(Y(p[1]) - 110, 64, CY - 150);
  e.animate(
    [
      { transform: `translate(${x0}px,${y0}px) scale(.2) rotate(-8deg)`, opacity: 0.4 },
      {
        transform: `translate(${x1}px,${y1}px) scale(1.120) rotate(-5deg)`,
        opacity: 1,
        offset: 0.28,
        easing: 'cubic-bezier(.2,1.500,.5,1)',
      },
      { transform: `translate(${x1}px,${y1}px) scale(1) rotate(-4deg)`, opacity: 1, offset: 0.75 },
      { transform: `translate(${x1}px,${y1 - 20}px) scale(.96) rotate(-4deg)`, opacity: 0 },
    ],
    { duration: RM ? 500 : 820, fill: 'forwards' },
  ).finished.then(() => e.remove());
  for (let i = 0; i < 3; i++) setTimeout(() => ring(h[0] + av.d * 34, h[1] + 26, 110 + i * 50, '#FFB27A', 0.45, 7), i * 70);
  shake(0.35);
  if (WD && WD.open && cred > 0) {
    M.save++;
    hit = 0.1;
    snd.save();
    gain('act', XPS, ...p);
    endDanger('save');
    return;
  }
  if (WD && WD.open) {
    toast(tl('لم يعد يصدقك أحد', 'Nobody believes you now'), 'r');
    return;
  }
  if (!WD && clk - endAt < 1.5) {
    if (endK === 'hit') toast(tl('متأخر!', 'Too late!'), 'r');
    return;
  }
  M.fake++;
  cred = Math.max(TR ? 3 : 0, cred - 1);
  credUI();
  setTimeout(() => snd.fake(), 160);
  if (t && t.tx !== t.x && !t.stun) {
    const x = t.tx,
      f = t.done,
      o = t.oi,
      q = t.pl;
    t.done = null;
    t.tx = t.x;
    t.mood = 'shock';
    t.stun = 1;
    wait(0.46).then(() => {
      if (t.pl !== q || t.stun !== 1) return;
      t.stun = 0;
      if (t.mood === 'shock' && t.oi === o) t.mood = 'calm';
      if (t.oi === o) {
        t.tx = x;
        t.done = f;
      }
    });
  }
  toast(WD || TR ? tl('مبكر!', 'Too early!') : tl('إنذار كاذب', 'False alarm'), 'y');
}
const near = () =>
  men
    .filter((m) => m !== av && m.alpha > 0 && Math.abs(m.x - cam.x.v) < vw() / 2)
    .sort((a, b) => Math.abs(a.x - cam.x.v) - Math.abs(b.x - cam.x.v))[0];
function result(id, k) {
  const h = HZ[id],
    d = HAZ[id],
    f = h.fix,
    i = { strong: 0, medium: 1, save: 2, hit: 3 }[k];
  const t = () => d.out[i] + ((k === 'save' || k === 'hit') && f !== null && d.wk[f] ? ' ' + d.wk[f] : '');
  M.log.push({ id, k, fix: f, lv: h.lv, found: N.found.includes(id) });
  cap(t, k === 'hit' ? 'r' : k === 'save' ? 'y' : 'g', k === 'hit' ? 'x' : k === 'save' ? 'horn' : 'M5 12l4.500 4.500L19 7');
  if (k === 'hit') {
    M.hit++;
    snd.bad();
    buzz(60);
  } else if (k === 'save') {
    cred = Math.min(credMax(), cred + 1);
    credUI();
  } else snd.done();
}
/* لقطات مشتركة */
const boom = (v = 1) => {
  shake(v);
  hit = 0.07;
  buzz(40);
};
async function fallBack(m, o = {}) {
  const s = -m.d;
  cut(m);
  m.stun = 2;
  m.arms = null;
  m.mood = 'shock';
  setPose(m, 'fallB');
  m.rotT = -1.5;
  m.vz = o.v || 190;
  m.air = 1;
  const x0 = m.x,
    x1 = m.x + s * (o.dx || 30);
  const t = anim(0.46, (k) => (m.x = m.tx = lerp(x0, x1, k)));
  await new Promise((r) => (m.onLand = r));
  snd.thud();
  boom(0.8);
  dust(m.x + s * 20, m.y, 10);
  setPose(m, 'lieB');
  m.mood = 'pain';
  await t;
  await wait(0.55);
  sitUp(m);
}
const sitUp = (m) => {
  m.rotT = 0;
  setPose(m, m.hurt === 'arm' ? 'sitUp' : 'sit');
  m.mood = 'dizzy';
  m.stars = 2.6;
  snd.tick();
};
const look = (x, z = 1.28, y = -104) => lookAt(x, y, W / CY > 1.2 ? Math.min(z, 1.24) : z),
  stand = (x) => toSpot(clamp(x - Math.min(vw() / cam.z.t / 2 - 34, 190), 30, WW - 60));
/* يمشي إلى مكانه بخطوة عادية. وإن كان بعيدا جدا يدخل من طرف الشاشة */
function toSpot(x) {
  av.free = 0;
  av.fx = null;
  av.layer = 'front';
  const w = vw(),
    f = av.x - x;
  if (Math.abs(f) > w * 1.25) {
    av.x = av.tx = x + Math.sign(f) * w * 0.62;
    av.y = 88;
  } else if (av.y !== 88) {
    const y = av.y;
    anim(0.5, (k) => (av.y = lerp(y, 88, smooth(k))));
  }
  const d = Math.abs(av.x - x);
  return go(av, x, clamp(d / 1.5, 95, 215)).then(() => face(av, 1));
}
const EV = {
  async corner(h) {
    look(1372, 1.2, -120);
    stand(1356);
    const w = place(crew.walid, 1386, 8);
    w.layer = 'back';
    lift2 = { x: 1850, y: 34, d: -1, fork: 8, load: 1, run: 1, roll: 0, v: h.lv === 1 ? 122 : 150, man: crew.jaber };
    snd.beep(3);
    const tip = () => lift2.x - 122;
    await until(() => tip() < 1520);
    if (h.lv >= 2) {
      lift2.brk = h.lv === 3 ? 1470 : 1450;
      await wait(h.lv === 3 ? 0.35 : 0.6);
      if (h.lv === 2) ring(1426, -196, 40, '#E6F1F4', 0.5, 5);
      if (h.lv === 3) snd.honk();
      w.layer = 'mid';
      const a = go(w, 1318, 100);
      await anim(0.5, (k) => (w.y = lerp(8, WALK, k)));
      await a;
      setPose(w, 'wave');
      await wait(0.25);
      result('corner', h.lv === 3 ? 'strong' : 'medium');
      await wait(0.55);
      setPose(w, 'idle');
      leave(w, 1040, 150);
      await wait(1);
      return;
    }
    w.layer = 'mid';
    go(w, 1314, 96);
    anim(0.5, (k) => (w.y = lerp(8, WALK, k)));
    const R = await danger({ m: w, dist: () => tip() - w.x - 16, at: 128, hit: 4, p: () => [w.x + 20, -50], rr: 80 });
    if (R === 'save') {
      cut(w);
      face(w, 1);
      setPose(w, 'halt');
      w.mood = 'shock';
      lift2.brk = lift2.x - 6;
      snd.brake();
      lift2.tilt = 0.05;
      await wait(0.5);
      lift2.tilt = 0;
      result('corner', 'save');
      await wait(1.1);
      setPose(w, 'thumb');
      w.mood = 'happy';
      await wait(0.5);
      leave(w, 1040, 170);
      await wait(0.8);
    } else {
      face(w, 1);
      snd.brake();
      lift2.brk = lift2.x - 20;
      lift2.tilt = 0.07;
      w.hurt = 'leg';
      const p = crate(lift2.x - 92, WALK - 60, {
        vx: -150,
        vy: -190,
        va: -5,
        fl: WALK + 8,
        w: 38,
        h: 28,
        k: 0,
        rest: -Math.PI,
        on: () => {
          snd.crash();
          dust(1270, WALK, 8);
        },
      });
      lift2.noTop = 1;
      await fallBack(w, { dx: 44 });
      lift2.tilt = 0;
      result('corner', 'hit');
      await wait(1.9);
    }
  },
  async forks(h) {
    look(1330, 1.3);
    stand(1318);
    const w = place(crew.hanaa, 1560);
    w.prop = CLIPB;
    w.mood = 'down';
    const end = () => {
      leave(w, 1060, 150, 'clip');
    };
    if (h.lv === 3) {
      const a = go(w, 1240, 140, 'clip');
      await until(() => w.x < 1340);
      result('forks', 'strong');
      await a;
      end();
      await wait(0.6);
      return;
    }
    go(w, 1200, h.lv ? 80 : 98, 'clip');
    const R = await danger({ m: w, dist: () => w.x - 1348, at: 92, hit: 2, p: () => [1330, -84], rr: 58 });
    if (R === 'save') {
      cut(w);
      setPose(w, 'halt');
      w.arms = null;
      w.prop = null;
      w.mood = 'shock';
      await wait(0.55);
      result('forks', 'save');
      await wait(0.8);
      w.mood = 'calm';
      w.prop = CLIPB;
      await anim(0.4, (k) => (w.y = lerp(WALK, 82, k)));
      w.layer = 'front';
      end();
      await wait(1);
    } else {
      snd.bonk();
      boom(1);
      burst(1332, -84, 12, ['#FFD23F', '#fff'], 220, 6);
      w.prop = null;
      crate(w.x - 10, -60, { vx: 60, vy: -240, va: 7, clip: 1, fl: WALK + 20, w: 20, h: 26 });
      w.hurt = 'head';
      lift.hitK = 1;
      await fallBack(w, { dx: 34, v: 120 });
      result('forks', 'hit');
      await wait(1.7);
    }
  },
  async drum(h) {
    look(1052, 1.3);
    stand(1056);
    const w = place(crew.saeed, 1310);
    w.prop = BOXP(44, 56, 2);
    w.mood = 'focus';
    const end = (x) => leave(w, x, 130, 'carry');
    if (h.lv === 3) {
      const a = go(w, 960, 145, 'carry');
      await until(() => w.x < 1060);
      result('drum', 'strong');
      await a;
      end(780);
      await wait(0.5);
      return;
    }
    if (h.lv === 2) {
      await go(w, 1130, 140, 'carry');
      anim(0.5, (k) => {
        w.y = lerp(WALK, 90, k);
      });
      w.layer = 'front';
      const a = go(w, 935, 130, 'carry');
      await until(() => w.x < 1040);
      result('drum', 'medium');
      await a;
      await anim(0.4, (k) => (w.y = lerp(90, WALK, k)));
      end(780);
      await wait(0.5);
      return;
    }
    go(w, 1040, h.lv ? 86 : 108, 'carry');
    const R = await danger({ m: w, dist: () => w.x - 1086, at: 104, hit: 2, p: () => [1062, WALK], rr: 62 });
    if (R === 'save') {
      cut(w);
      setPose(w, 'halt');
      w.mood = 'shock';
      w.arms = 'carry';
      w.q.lean.v = 0.2;
      await wait(0.6);
      result('drum', 'save');
      await wait(0.9);
      w.mood = 'calm';
      await anim(0.45, (k) => (w.y = lerp(WALK, 90, k)));
      w.layer = 'front';
      end(800);
      await wait(1.2);
    } else {
      snd.slip();
      w.prop = null;
      w.hurt = 'arm';
      const p = crate(w.x - 22, -60, {
        vx: -130,
        vy: -330,
        va: -7,
        fl: WALK + 26,
        w: 44,
        h: 44,
        k: 2,
        rest: -0.12,
        on: () => {
          snd.crash();
          dust(p.x, WALK + 20, 9);
          burst(p.x, WALK + 10, 7, ['#CFA26C', '#F6F1E4'], 160, 6);
        },
      });
      await fallBack(w, { dx: -52, v: 210 });
      result('drum', 'hit');
      await wait(1.7);
    }
  },
  async box(h) {
    look(944, 1.26, -172);
    stand(944);
    const w = place(crew.reda, 1180),
      b = h.b;
    const a = go(w, 1004, 140);
    cat.st = 'walk';
    cat.d = 1;
    cat.tx = h.lv === 3 ? 930 : 924;
    snd.meow();
    await a;
    face(w, -1);
    setPose(w, 'reach');
    await until(() => !cat.mv);
    cat.st = 'sit';
    cat.d = 1;
    cat.tail.s = 5;
    const pat = async (d = 0.3) => {
      await anim(d * 0.5, (k) => (cat.paw = k));
      snd.tap();
      await anim(d * 0.5, (k) => (cat.paw = 1 - k));
    };
    if (h.lv === 3) {
      await wait(0.2);
      await pat();
      await pat();
      result('box', 'strong');
      await wait(1);
      leave(w, 1200, 150);
      await wait(0.4);
      return;
    }
    if (h.lv === 2) {
      for (let i = 0; i < 2; i++) {
        await pat();
        b.a = 0.03;
        setTimeout(() => (b.a = 0), 90);
      }
      snd.metal();
      result('box', 'medium');
      cat.tail.s = 9;
      await wait(1.1);
      leave(w, 1200, 150);
      await wait(0.4);
      return;
    }
    let on = 1;
    (async () => {
      while (on) {
        await pat(0.26);
        if (on) {
          b.x += 2.5;
          b.a += 0.022;
          snd.wood();
        }
      }
    })();
    const R = await danger({ m: w, T: 1.35, p: () => [968, -352], rr: 52 });
    on = 0;
    const drop = (vx, fl, cb) => {
      b.hide = 1;
      crate(b.x + 4, b.y - 22, { vx, vy: -40, va: 2.2, fl, w: 58, h: 48, k: 2, rest: 0.08, on: cb });
    };
    if (R === 'save') {
      w.mood = 'shock';
      setPose(w, 'look');
      const m = go(w, 1078, 250);
      await wait(0.12);
      drop(10, WALK, (p) => {
        snd.crash();
        boom(0.8);
        dust(985, WALK, 12);
        burst(985, WALK - 10, 10, ['#DBB585', '#C29A67', '#F6F1E4'], 220, 7);
      });
      await m;
      face(w, -1);
      setPose(w, 'shock');
      await wait(0.35);
      result('box', 'save');
      cat.st = 'sleep';
      await wait(1.3);
      leave(w, 1240, 170);
      await wait(0.4);
    } else {
      drop(26, -112 + WALK * 0 - 6, (p) => {});
      const p = fly[fly.length - 1];
      p.fl = WALK - 104;
      p.on = () => {};
      await until(() => p.y > -118);
      snd.bonk();
      boom(1.2);
      burst(w.x, -112, 14, ['#FFD23F', '#fff', '#DBB585'], 240, 7);
      p.fl = WALK + 8;
      p.vx = -120;
      p.vy = -160;
      p.hitF = 0;
      p.on = () => {
        snd.crash();
        dust(p.x, WALK, 9);
      };
      if (!w.helm) w.hurt = 'head';
      cut(w);
      w.stun = 2;
      w.vz = 0;
      setPose(w, 'sit');
      w.mood = 'dizzy';
      w.stars = 2.8;
      await wait(0.45);
      result('box', 'hit');
      cat.st = 'sleep';
      await wait(1.8);
    }
  },
  async ladder(h) {
    look(676, 1.24, -128);
    stand(676);
    const w = place(crew.karim, 900);
    await go(w, 712, 150);
    w.y = 12;
    setPose(w, 'climb');
    const at = (z) => {
      w.z = z;
      w.x = w.tx = 712 - z * 0.133;
      w.q.ny.t = -28 + Math.sin(z * 0.18) * 15;
      w.q.fy.t = -10 - Math.sin(z * 0.18) * 15;
      w.q.ay.t = 12 + Math.sin(z * 0.18) * 11;
      w.q.by.t = 8 - Math.sin(z * 0.18) * 9;
    };
    if (h.lv === 3) {
      let l = 0;
      await anim(1, (k) => {
        at(k * 150);
        if (k * 8 > l) {
          l++;
          snd.step(0.12);
        }
      });
      setPose(w, 'carry');
      w.prop = BOXP(38, 30, 0);
      await anim(0.75, (k) => {
        w.z = 150 * (1 - k);
        w.x = w.tx = 712 - w.z * 0.133;
      });
      w.y = WALK;
      result('ladder', 'strong');
      await wait(0.3);
      leave(w, 900, 150, 'carry');
      await wait(0.9);
      return;
    }
    let z = 0,
      up = 1;
    const v = h.lv ? 38 : 48;
    w.climb = (dt) => {
      if (up) {
        const o = z;
        z += v * dt;
        if (((o / 18) | 0) !== ((z / 18) | 0)) snd.step(0.12);
        at(z);
      }
    };
    const R = await danger({ m: w, dist: () => 74 - z, at: 48, hit: 1, p: () => [684, -74], rr: 46 });
    up = 0;
    w.climb = null;
    if (R === 'save') {
      w.mood = 'shock';
      setPose(w, 'climb');
      w.q.hd.t = 0.35;
      await wait(0.6);
      await anim(0.5, (k) => {
        w.z = z * (1 - k);
        w.x = w.tx = lerp(712 - z * 0.133, 718, k);
      });
      w.y = WALK;
      setPose(w, 'shrug');
      w.mood = 'calm';
      result('ladder', 'save');
      await wait(1.1);
      leave(w, 900, 150);
      await wait(0.5);
    } else {
      snd.crack();
      boom(0.7);
      burst(688, -74, 10, ['#D9AE7A', '#8A6236'], 180, 6);
      w.mood = 'shock';
      w.stun = 2;
      setPose(w, 'hang');
      const x0 = w.x;
      await anim(0.26, (k) => {
        w.x = w.tx = lerp(x0, 626, k);
        w.z = lerp(z, 82, k) + Math.sin(k * Math.PI) * 16;
      });
      snd.metal();
      const t0 = clk;
      w.climb = () => {
        const s = Math.sin((clk - t0) * 13);
        w.q.ax.t = 8 + s * 13;
        w.q.bx.t = -6 - s * 13;
        w.q.ay.t = 5 + Math.max(0, s) * 10;
        w.q.by.t = 5 + Math.max(0, -s) * 10;
        w.rotT = Math.sin((clk - t0) * 5) * 0.1;
      };
      await wait(0.4);
      result('ladder', 'hit');
      await wait(1.1);
      w.climb = null;
      w.hurt = 'leg';
      w.vz = -10;
      w.rotT = 0;
      await new Promise((r) => (w.onLand = r));
      snd.thud();
      boom(0.7);
      w.y = WALK - 10;
      dust(w.x, w.y, 9);
      sitUp(w);
      await wait(1.2);
    }
  },
  async cable(h) {
    look(606, 1.26);
    stand(600);
    const w = place(crew.salwa, 890);
    cart = { x: 0, y: WALK + 2, tilt: 0, n: 2, w, hop: 0 };
    const X0 = () => cart.x - 34;
    if (h.lv >= 2) {
      const a = go(w, 470, 150, 'push');
      if (h.lv === 2) cart.ramp = 580;
      await until(() => w.x < 650);
      result('cable', h.lv === 3 ? 'strong' : 'medium');
      await a;
      leave(w, 280, 150, 'push').then(() => {
        cart = null;
      });
      await wait(0.4);
      return;
    }
    go(w, 560, 104, 'push');
    await wait(0);
    const R = await danger({ m: w, dist: () => w.x - 694, at: 96, hit: 2, p: () => [590, WALK], rr: 60 });
    if (R === 'save') {
      cut(w);
      setPose(w, 'halt');
      w.arms = 'push';
      w.mood = 'shock';
      snd.brake();
      await wait(0.6);
      result('cable', 'save');
      await wait(0.7);
      w.mood = 'calm';
      cart.ramp = 580;
      leave(w, 300, 120, 'push').then(() => {
        cart = null;
      });
      await wait(1.4);
    } else {
      snd.metal();
      snd.spark();
      boom(0.9);
      cart.w = null;
      cart.stop = 1;
      cut(w);
      w.stun = 2;
      w.arms = null;
      w.mood = 'shock';
      w.hurt = 'arm';
      for (let i = 0; i < 2; i++)
        crate(cart.x + 6 - i * 4, -10 - i * 30, {
          vx: -170 - i * 50,
          vy: -190 - i * 70,
          va: -6,
          fl: WALK + 10 + i * 14,
          w: 36,
          h: 28,
          k: i,
          on: (p) => {
            if (!i) snd.crash();
            dust(p.x, WALK + 8, 6);
          },
        });
      cart.n = 0;
      burst(583, 40, 14, ['#CFF1FF', '#FFF6C8'], 260, 4);
      setPose(w, 'fallF');
      w.rotT = 1.42;
      w.vz = 170;
      const x0 = w.x;
      anim(0.42, (k) => (w.x = w.tx = lerp(x0, x0 - 46, k)));
      await new Promise((r) => (w.onLand = r));
      snd.thud();
      setPose(w, 'lieF');
      w.mood = 'pain';
      await wait(0.7);
      w.d = -1;
      w.rotT = 0;
      sitUp(w);
      result('cable', 'hit');
      await wait(1.7);
    }
  },
  async heater(h) {
    look(376, 1.32);
    stand(380);
    const w = place(crew.jaber, 620);
    w.prop = TEA;
    await go(w, h.lv === 3 ? 410 : 432, 170);
    if (h.lv === 3) {
      setPose(w, 'thumb');
      await wait(0.4);
      result('heater', 'strong');
      await wait(0.8);
      leave(w, 620, 150);
      await wait(0.3);
      return;
    }
    face(w, 1);
    setPose(w, 'phone');
    h.smoke = 1;
    snd.fire();
    const R = await danger({ m: w, T: 1.5, p: () => [344, -46], rr: 62 });
    if (R === 'save') {
      w.prop = null;
      w.mood = 'shock';
      setPose(w, 'shock');
      await wait(0.2);
      await go(w, 358, 290);
      setPose(w, 'crouch');
      await wait(0.25);
      snd.click();
      h.smoke = 0;
      const k0 = h.k;
      h.st = 'strong';
      await anim(0.5, (k) => (h.k = k));
      w.mood = 'calm';
      setPose(w, 'idle');
      result('heater', 'save');
      await wait(1.2);
      leave(w, 620, 160);
      await wait(0.3);
    } else {
      h.smoke = 0;
      anim(0.5, (k) => (h.fire = k));
      snd.fire();
      boom(0.7);
      w.prop = null;
      w.mood = 'shock';
      setPose(w, 'shock');
      face(w, -1);
      await wait(0.55);
      const spray = async (t) => {
        w.arms = null;
        setPose(w, 'reach');
        w.mood = 'focus';
        snd.spray();
        await anim(t, (k) => {
          h.fire = 1 - k;
          for (let i = 0; i < 2; i++)
            fx.push({
              k: 'puff',
              x: w.x - 44,
              y: -52 + Math.random() * 10,
              vx: -150 - Math.random() * 70,
              vy: -10 + Math.random() * 40,
              g: 0,
              r: 7,
              col: '#F4F8FA',
              l: 0.6,
              L: 0.7,
            });
        });
      };
      if (h.fix === 1) {
        h.k = 0;
        await spray(0.7);
      } else {
        await go(w, 560, 300);
        await wait(0.1);
        await go(w, 418, 300);
        await spray(1.15);
      }
      h.fire = 0;
      h.burnt = 1;
      h.heatOff = 1;
      w.soot = 1;
      w.mood = 'sad';
      setPose(w, 'idle');
      for (let i = 0; i < 6; i++) smoke(348, -40);
      result('heater', 'hit');
      await wait(1.7);
    }
  },
  async exit(h) {
    look(206, 1.16, -120);
    alarm = 1;
    stand(330);
    const L = [crew.karim, crew.reda, crew.hanaa, crew.saeed].map((m, i) => {
      const hd = m.hurt;
      m.prop = null;
      place(m, 560 + i * 46 + (i % 2) * 10, WALK + (i % 2 ? -8 : 8));
      return m;
    });
    let al = 1;
    (async () => {
      while (al) {
        snd.siren();
        await wait(0.86);
      }
    })();
    toast(tl('تجربة إخلاء', 'Evacuation drill'), 'r');
    const inDoor = async (m) => {
      await go(m, 106 + (m.y - WALK) * 0.6, 250);
      snd.step(0.2);
      m.layer = 'exit';
      await anim(0.24, (k) => {
        m.sc = 1 - k * 0.16;
        m.y = lerp(m.y, 4, k);
        m.alpha = 1 - k * k;
      });
      gone(m);
    };
    if (h.lv === 3) {
      anim(0.35, (k) => (exitV = k));
      await Promise.all(
        L.map(async (m, i) => {
          await wait(i * 0.16);
          await inDoor(m);
        }),
      );
      al = 0;
      alarm = 0;
      result('exit', 'strong');
      await wait(1.3);
      return;
    }
    await Promise.all(L.map((m, i) => go(m, 176 + i * 40, 255)));
    L.forEach((m, i) => {
      setPose(m, i ? 'shock' : 'push');
      m.mood = 'shock';
    });
    snd.wood();
    L[0].q.sq.s = 4;
    const R = await danger({ m: L[1], T: h.fix === 1 ? 2 : 1.6, p: () => [108, -60], rr: 80, word: 'من الباب الكبير!' });
    if (R === 'save') {
      L.forEach((m, i) => {
        setPose(m, 'idle');
        m.mood = 'focus';
        wait(i * 0.09).then(() => leave(m, 760, 270));
      });
      result('exit', 'save');
      await wait(1.7);
    } else {
      result('exit', 'hit');
      for (let i = 0; i < 3; i++) {
        L[0].q.sq.s = 5;
        L[0].q.lean.s = 5;
        snd.wood();
        shake(0.25);
        await wait(0.42);
      }
      L.forEach((m) => {
        m.mood = 'sad';
        setPose(m, 'shrug');
      });
      await wait(1.2);
      L.forEach((m) => gone(m));
    }
    al = 0;
    alarm = 0;
  },
};
const until = (f) =>
  new Promise((r) => {
    const g = () => {
      if (f()) r();
      else timers.push({ t: 0.016, r: g });
    };
    g();
  });
async function morning() {
  if (mode !== 'night') return;
  mode = 'dawn';
  halt();
  foc = null;
  busy = 0;
  hint();
  hush();
  ptr.on = 0;
  N.t = 60;
  dayH = 6;
  U.seen.go = 1;
  $('#prog i').style.transform = 'scaleX(0)';
  bare();
  mus.on = 'day';
  mus.step = 0;
  look(DX - 48, 1, MIDY);
  av.aim = null;
  av.free = 0;
  av.prop = HORN;
  av.mood = 'calm';
  setPose(av, 'idle');
  toSpot(clamp(DX - 48 - Math.min(vw() / 2 - 40, 230), WW - 860, WW - 160));
  await wait(0.5);
  toast(tl('السادسة', '6:00 AM'), 'y');
  world.classList.add('dayl');
  snd.shutter();
  anim(1.15, (k) => (shut.v = ease(k)));
  anim(1.2, (k) => (sky = lerp(Math.max(0.6, sky), 1.25, k)));
  night.t = 0;
  const qk = U.day > 1;
  for (let i = LAMPX.length - 1; i >= 0; i--) {
    lamps[i].on = 1;
    lamps[i].a.s = 0.5;
    snd.lamp();
    await wait(qk ? 0.07 : 0.17);
  }
  const helm = HZ.box && HZ.box.fix === 2,
    L = (ST.crew || ['walid', 'hanaa', 'saeed', 'reda', 'karim', 'salwa']).slice(0, qk ? 4 : 6).map((k, i) => {
      const m = place(crew[k], DX - 18 + (i % 3) * 22, 0);
      if (helm) m.helm = true;
      m.layer = 'out';
      m.sc = 0.94;
      return m;
    });
  if (helm) crew.jaber.helm = true;
  until(() => Math.abs(av.tx - av.x) < 70).then(() => {
    if (mode !== 'dawn') return;
    setPose(av, 'wave');
    say(av, () => tl('صباح الخير. ابدؤوا العمل.', 'Good morning. Time to work.'), 1.9);
  });
  const ent = Promise.all(
    L.map(async (m, i) => {
      await wait(0.1 + i * 0.24);
      const x1 = DX - 48 + (i % 3) * 16;
      go(m, x1, 120);
      await wait(0.1);
      m.layer = 'mid';
      await anim(0.42, (k) => {
        m.y = lerp(0, WALK + (i % 2 ? -7 : 7), k);
        m.sc = lerp(0.94, 1, k);
      });
      leave(m, WW + 230, 178);
      await wait(0.55);
    }),
  );
  if (qk) await wait(1.1);
  else await ent;
  setPose(av, 'idle');
  CAP = null;
  view(dayPanel);
  mode = 'day';
  cap(() => tl('راقب العمال. اضغط قبل أن يقع الحادث.', 'Watch the workers. Press before an accident happens.'));
  if (!U.seen.day) {
    U.seen.day = 1;
    await wait(1.2);
  } else await wait(0.4);
  const evs = IDS.filter((i) => HZ[i].on);
  for (const id of evs) {
    const h = HZ[id],
      hr = 6 + ((evs.indexOf(id) + 1) * 7) / (evs.length + 1),
      h0 = dayH;
    anim(1.2, (k) => (dayH = lerp(h0, hr, ease(k))));
    if (h.lv === 1 && id === 'forks') cones = h.fix === 2 ? 1 : 0;
    await runEv(id);
    lift2 = lift2 && (id === 'corner' || h.veh) ? lift2 : null;
    h.tk = null;
    if (cart && !cart.w) cart = null;
    await wait(0.25);
    if (lift2) {
      const l = lift2;
      l.brk = null;
      l.back = 1;
    }
    men
      .filter((m) => m !== av && m.stun)
      .forEach((m) => {
        const q = m.pl;
        wait(0.9).then(() => {
          if (m.pl === q) gone(m);
        });
      });
  }
  ending();
}

/* ========== نهاية الوردية ========== */
async function ending() {
  mode = 'end';
  mus.ten = 0;
  {
    const h0 = dayH;
    anim(1.5, (k) => (dayH = lerp(h0, 14, ease(k))));
  }
  const hurt = [...new Set(M.log.filter((l) => l.k === 'hit').map((l) => l.id))].filter(
    (i) => HAZ[i].who && !HAZ[i].nh && !(i === 'box' && HZ.box.fix === 2) && HZ[i].W !== 'helm',
  ).length;
  hush();
  lift2 = null;
  look(DX - 18, 1.12, -128);
  bare();
  anim(1.6, (k) => (sky = lerp(1.25, 2, k)));
  lamps.forEach((l, i) => wait(0.2 + i * 0.12).then(() => (l.on = 0.25)));
  av.prop = null;
  toSpot(clamp(DX - 18 - Math.min(vw() / 2 - 44, 230), WW - 860, WW - 160)).then(() => setPose(av, 'wave'));
  toast(tl('انتهت الوردية', 'Shift over'), 'y');
  cat.st = 'sit';
  cat.x = cat.tx = DX - 98;
  cat.y = 20;
  cat.d = 1;
  await wait(0.7);
  {
    const ht = M.hit;
    cap(
      () =>
        hurt === 0
          ? ht
            ? tl('عادوا كلهم إلى بيوتهم، مع أن حادثا وقع.', 'They all went home, even though there was an accident.')
            : tl('عادوا كلهم إلى بيوتهم سالمين.', 'They all went home safe.')
          : hurt === 1
            ? tl('عادوا إلى بيوتهم، وواحد منهم مصاب.', 'They went home, and one of them is hurt.')
            : hurt === 2
              ? tl('عادوا إلى بيوتهم، واثنان منهم مصابان.', 'They went home, and two of them are hurt.')
              : tl(`عادوا إلى بيوتهم، و${hurt} منهم مصابون.`, `They went home, and ${hurt} of them are hurt.`),
      M.hit ? 'r' : 'g',
      M.hit ? 'x' : 'M5 12l4.500 4.500L19 7',
    );
  }
  await Promise.all(
    [...(ST.crew || ['walid', 'hanaa', 'jaber', 'saeed', 'reda', 'karim', 'salwa'])]
      .sort((a, b) => !!crew[b].hurt - !!crew[a].hurt)
      .slice(0, U.day > 1 ? 6 : 7)
      .map(async (k, i) => {
        await wait(i * (U.day > 1 ? 0.32 : 0.44));
        const m = crew[k];
        m.prop = m.hurt === 'leg' ? CRUTCH : null;
        if (!ST.hats) m.helm = false;
        place(m, DX - 18 - vw() / 2 - 40, WALK + (i % 2 ? -8 : 8), 1);
        if (m.hurt) m.mood = 'sad';
        else m.mood = 'happy';
        await go(m, DX - 18 + (i % 2) * 20, m.hurt === 'leg' ? 104 : 134);
        m.layer = 'out';
        await anim(0.8, (q) => {
          m.y = lerp(m.y, -2, q * 0.3);
          m.sc = lerp(1, 0.8, q);
          m.alpha = 1 - Math.max(0, q - 0.45) / 0.55;
        });
        gone(m);
      }),
  );
  cat.st = 'walk';
  cat.tx = DX - 2;
  await wait(0.5);
  setPose(av, 'idle');
  const safe = M.hit === 0;
  U.streak = safe ? U.streak + 1 : 0;
  U.pen = penOf(M.hit);
  board.a = U.safe;
  board.b = U.bad;
  if (safe) U.safe++;
  else U.bad++;
  look(1687 + RX, 2.2, -168);
  await wait(1);
  await flipBoard(safe ? 0 : 1);
  if (safe) {
    snd.win();
    burst(1679 + RX, -150, 40, ['#FFD75A', '#F4FFF8', '#59C98C', '#F26B21'], 300, 6, 420);
  } else snd.bad();
  await wait(1.15);
  report();
}
async function flipBoard(row) {
  board.row = row;
  for (let i = 0; i < 2; i++) {
    await anim(0.1, (k) => (board.k.v = 1 - k));
    snd.flip();
    if (i) {
      board.a = U.safe;
      board.b = U.bad;
    }
    await anim(0.1, (k) => (board.k.v = k));
  }
  board.k.v = board.k.t = 1;
  shake(0.3);
  snd.stamp();
}
const CRUTCH = {
  front(g, m) {
    const J = manJoints(m);
    line(g, 3.5, '#C69A62', J.sx + 10, J.sy + 12, J.sx + 17, -2);
    line(g, 4, '#8A6236', J.sx + 4, J.sy + 12, J.sx + 17, J.sy + 11);
    line(g, 3.5, '#8A6236', J.sx + 9, J.sy + 38, J.sx + 19, J.sy + 37);
  },
};
const HOW = () => {
  let n = 0;
  for (const s of STAGES) n += Object.keys(STG[s.id].haz).length;
  const q = tl(
    [
      ['الهدف', 'أن يرصد العامل الخطر قبل العمل، ويختار الحل الذي يزيله من مصدره كلما سمح الوقت.'],
      ['التعليم', 'قبل كل مستوى تعليمات قصيرة، وكل واحدة مشهدان: خطأ وصح. ثم يطبقها اللاعب في المخزن نفسه، وتعود إليه في المخازن التالية.'],
      ['الفكرة', 'الحلول مرتبة في الواقع من إزالة الخطر، إلى عزله، إلى التحذير منه. الأقوى يأخذ وقتا أطول، واللاعب يوزع دقائق الليل.'],
      ['الأثر', 'لا تقول اللعبة في الليل إن الحل ضعيف. يراه اللاعب في الصباح، ويضطر إلى الصراخ بدلا منه.'],
      [
        'التدرج',
        `15 مخزنا فيها ${n} خطرا و${Object.keys(RUL).length} تعليمة. يزيد العدد، ويتسع المكان، ويقصر وقت الإنذار. وكل حادث يأخذ من وقت المستوى التالي.`,
      ],
      [
        'القياس',
        'أربع مهارات تحسب من قراراته، والتعليمات التي طبقها في كل مستوى. ثم تقرير أخير يجمع أخطاءه، ويعيد تمثيل كل خطأ مع الحل الأقوى.',
      ],
      ['الدافع', 'الخبرة تقيس قراراته، والمكافأة تقيس نتيجة الوردية. وكل قطعة يشتريها تسهل مهارة، ولا تمنع الحادث بدلا منه.'],
    ],
    [
      [
        'Goal',
        'Workers learn to spot a hazard before work starts, and to choose the fix that removes it at the source whenever time allows.',
      ],
      [
        'Teaching',
        'Every level opens with short instructions. Each one is two scenes: wrong and right. Players apply it in that same warehouse, and it returns in later ones.',
      ],
      [
        'Idea',
        'Real-world controls have an order: remove the hazard, isolate it, then warn about it. The strongest takes the longest, and players have to budget the night.',
      ],
      ['Feedback', 'At night the game never says a fix is weak. Players see it in the morning, when they have to shout instead.'],
      [
        'Progression',
        `15 warehouses hold ${n} hazards and ${Object.keys(RUL).length} instructions. The number grows, the place gets bigger, and the warning time shrinks. Every accident takes minutes from the next level.`,
      ],
      [
        'Measurement',
        'Four skills come from the decisions made, plus the instructions applied in each level. A final report then gathers every mistake and replays it with the strongest fix.',
      ],
      [
        'Motivation',
        'XP measures decisions, and the bonus measures the result of the shift. Each item for sale makes one skill easier, but none of them prevents the accident for you.',
      ],
    ],
  );
  return `<h2>${tl('كيف صممت؟', 'How it was made')}</h2>${q.map(([a, b]) => `<p><b>${a}:</b> ${b}</p>`).join('')}`;
};
async function copyT(b, t) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(t);
    ok = true;
  } catch (x) {
    const a = document.createElement('textarea');
    a.value = t;
    a.style.cssText = 'position:fixed;opacity:0';
    document.body.append(a);
    a.select();
    try {
      ok = document.execCommand('copy');
    } catch (y) {}
    a.remove();
  }
  b.textContent = ok ? tl('تم النسخ', 'Copied') : tl('النسخ غير متاح', 'Copying is blocked');
}
const showHow = () => {
  const h = $('#how');
  h.hidden = !h.hidden;
  if (!h.hidden) h.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
};
let REP = null;
function report() {
  const P = measure(N, M),
    dn = U.day,
    end = dn >= MAXL,
    all = KEYS.filter((k) => P[k] !== null),
    low = [...all].sort((a, b) => P[a] - P[b])[0],
    safe = M.hit === 0;
  /* سجل المستوى: كل خطر، وما فعله فيه، وما حدث. منه يبنى التقرير الأخير */
  const lg = {
    d: dn,
    e: M.log.map((l) => [l.id, l.k, l.found ? (l.fix === null ? -1 : l.fix) : -2]),
    w: [...N.ok],
    f: M.fake,
    p: KEYS.map((k) => P[k]),
  };
  U.log = U.log.filter((l) => l.d !== dn);
  U.log.push(lg);
  if (end) U.pen = 0;
  gainQ('pri', xpPri(P.pri));
  const pay = payOf(M, U.streak),
    cash = paySum(pay);
  U.bal += cash;
  REP = {
    P,
    dn,
    end,
    seen: all,
    low,
    top: all.every((k) => P[k] >= 85),
    safe,
    save: M.save,
    hit: M.hit,
    log: M.log,
    gain: { ...M.gain },
    cash,
    got: U.xp - M.x0,
    x0: M.x0,
    x1: U.xp,
    l0: lvOf(M.x0),
    l1: lvOf(U.xp),
    streak: U.streak,
    pen: U.pen,
    w: U.who,
    rules: ruleRes([lg]),
  };
  const risk = {};
  for (const l of M.log) risk[HAZ[l.id].k] = (risk[HAZ[l.id].k] || 0) + HAZ[l.id].w * LEFT[l.lv] * (l.k === 'hit' ? 1.5 : 1);
  U.top = Object.keys(risk).sort((a, b) => risk[b] - risk[a])[0];
  if (risk[U.top] < 1) U.top = null;
  U.prev = P;
  const e = document.createElement('div');
  e.id = 'rep';
  world.append(e);
  $('#hint').hidden = true;
  world.classList.remove('on');
  U.day = dn + 1;
  U.who = null;
  av.helm = true;
  save();
  view(repUI);
  {
    const R = REP,
      x = $('#xc'),
      y = $('#pc');
    x.textContent = y.textContent = '0';
    let n = 0;
    anim(0.9, (k) => {
      const v = Math.round(R.got * out3(k)),
        x = $('#xc');
      if (v !== n && x) {
        n = v;
        x.textContent = v;
        if (v % 6 === 0) snd.tick(v);
      }
    })
      .then(() => {
        if (R.l1 > R.l0) snd.win();
        return anim(0.6, (k) => {
          const y = $('#pc');
          if (y) y.textContent = Math.round(R.cash * out3(k));
        });
      })
      .then(() => {
        const y = $('#pc');
        if (y) y.textContent = R.cash;
        snd.xp();
      });
  }
}
const inRow = (n) => tl(n === 2 ? 'ورديتان متتاليتان' : cnt(n, '', '', 'ورديات متتالية', 'وردية متتالية'), `${n} in a row`);
const didT = (l) =>
  !l.found
    ? tl('لم تجده في الليل.', 'You missed it at night.')
    : l.fix === null
      ? tl('وجدته ولم تصلحه.', 'Found, but not fixed.')
      : HAZ[l.id].fix[l.fix][0] + '.';
/* التعليمات التي طبقها: الجديدة دائما، ومن القديمة ما فاته */
function ruleBox(R) {
  const Q = Object.values(R.rules),
    nw = NEWR[R.dn] || [],
    ok = (q) => q.ok === q.n,
    W = Q.filter((q) => nw.includes(q.r) || (R.dn === 1 && q.r === 'first')),
    O = Q.filter((q) => !W.includes(q)),
    bad = O.filter((q) => !ok(q)),
    good = O.length - bad.length;
  if (!Q.length) return '';
  const row = (q) =>
    `<li class="${ok(q) ? '' : 'n'}">${ico(ok(q) ? 'M5 12l4.500 4.500L19 7' : 'x', 20, 3)}<span><b>${RUL[q.r][0]}</b>${ok(q) ? '' : `<small>${tl('فاتك هنا', 'Missed here')}: ${q.bad.map((b) => HAZ[b.i].t).join(tl('، ', ', '))}</small>`}</span></li>`;
  return `<div class="ir"><h3>${tl(`تعليمات السلامة: طبقت ${Q.filter(ok).length} من ${Q.length}`, `Safety instructions: ${Q.filter(ok).length} of ${Q.length} applied`)}</h3><ul>${W.sort(
    (a, b) => nw.indexOf(a.r) - nw.indexOf(b.r),
  )
    .map(row)
    .join(
      '',
    )}${bad.map(row).join('')}</ul>${good ? `<p>${tl(bad.length || W.length ? `وطبقت ${cnt(good, 'تعليمة واحدة', 'تعليمتين', 'تعليمات', 'تعليمة')} من دفترك.` : 'طبقت كل ما في دفترك.', `Plus ${nE(good, 'instruction')} from your notebook.`)}</p>` : ''}</div>`;
}
function repUI(re) {
  const R = REP,
    { P, dn, end, safe, l0, l1 } = R,
    e = $('#rep'),
    y0 = re ? e.scrollTop : 0,
    ST0 = STAGES[dn - 1],
    title = safe
      ? R.save
        ? tl('أنقذهم صوتك', 'Your voice saved them')
        : tl('وردية آمنة', 'A safe shift')
      : R.hit < 3
        ? tl('وردية صعبة', 'A tough shift')
        : tl('توقفت الوردية', 'The shift had to stop'),
    S = {
      strong: [tl('سليم', 'Safe'), ''],
      medium: [tl('سليم', 'Safe'), ''],
      save: [tl('صرخت في وقتها', 'Warned in time'), 's'],
      hit: [tl('حادث', 'Accident'), 'h'],
    };
  const bad = R.log.filter((l) => l.k === 'hit').map((l) => HAZ[l.id].k),
    w = R.w,
    wn = w && KIND[w][0],
    b0 = bad.length ? KIND[bad[0]][0] : '',
    an = (t) => (/^[aeiou]/i.test(t) ? 'an ' : 'a ') + t.toLowerCase();
  const line =
    dn > 1
      ? safe
        ? R.streak === 1
          ? tl('وردية بلا حوادث.', 'A shift with no accidents.')
          : tl(`${inRow(R.streak)} بلا حوادث.`, `${R.streak} shifts in a row with no accidents.`)
        : tl(`أول حادث كان: ${b0}.`, `First accident: ${b0}.`)
      : !w
        ? safe
          ? tl('لم يقع أي حادث في أول وردية لك.', 'No accidents in your first shift.')
          : tl(`أول حادث في ورديتك كان: ${b0}.`, `The first accident in your shift: ${b0}.`)
        : bad.includes(w)
          ? tl(`خفت من ال${wn}، وهو ما حدث.`, `You worried about ${an(wn)}, and it happened.`)
          : bad.length
            ? tl(`خفت من ال${wn}، والذي حدث هو: ${b0}.`, `You worried about ${an(wn)}. What happened: ${b0}.`)
            : tl(`خفت من ال${wn}، ولم يحدث.`, `You worried about ${an(wn)}. It did not happen.`);
  const bs = lvAt(l1),
    nx = lvAt(l1 + 1),
    pc = (v) => clamp((v - bs) / (nx - bs), 0, 1) * 100,
    okN = R.log.length - R.hit;
  e.innerHTML = `<div class="sheet${re ? ' still' : ''}"><div class="hd${safe ? '' : ' r'}"><div><h1>${title}</h1><p>${tl('المستوى', 'Level')} ${dn}: ${ST0.n}</p></div>${BDS()}</div><div class="xp"><div class="lb">${starI(46, '#FFC21A')}<b>${l1 + 1}</b></div><div><p><b>${lvName(l1)}${l1 > l0 ? `<s>${tl('رتبة جديدة', 'New rank')}</s>` : ''}</b><em>+<span id="xc">${R.got}</span> ${tl('خبرة', 'XP')}</em></p><i style="--a:${l1 > l0 ? 0 : pc(R.x0)}%;--b:${pc(R.x1)}%"></i><small>${tl(`${pts(nx - R.x1)} للرتبة ${l1 + 2}`, `${nx - R.x1} XP to rank ${l1 + 2}`)}</small></div></div><div class="pay">${cashI(40, '#2F9E68', '#DDF3E6')}<div><b>${tl('مكافأة الوردية', 'Shift bonus')}</b><small>${safe ? (R.streak > 1 ? tl(`بلا حوادث، ${inRow(R.streak)}`, `No accidents, ${inRow(R.streak)}`) : tl('وردية بلا حوادث', 'A shift with no accidents')) : tl(`${okN} من ${R.log.length} مرت بسلام`, `${okN} of ${R.log.length} passed safely`)}</small></div><em>+<span id="pc">${R.cash}</span></em></div>${R.pen ? `<div class="pay lose">${ico('clock', 32, 2.4)}<div><b>${tl(`المستوى التالي: ${mins(R.pen)} أقل`, `Next level: ${mins(R.pen)} less`)}</b><small>${tl(`${R.hit === 1 ? 'تحقيق الحادث يأخذ' : R.hit === 2 ? 'تحقيق الحادثين يأخذ' : 'تحقيق الحوادث يأخذ'} من وقت جولتك.`, 'The accident report takes time from your round.')}</small></div></div>` : ''}<p class="ln">${line}</p><div class="lg">${R.log.map((l) => `<div>${TRI(KIND[HAZ[l.id].k][1], l.k === 'hit' ? '#E9614F' : l.k === 'save' ? '#FFC21A' : '#59C98C')}<span><b>${HAZ[l.id].t}</b><small>${didT(l)}</small></span><em class="${S[l.k][1]}">${S[l.k][0]}</em></div>`).join('')}</div>${ruleBox(R)}<div class="sk">${KEYS.map((k) => `<div><span>${SKILL[k]}</span>${P[k] === null ? `<span class="no" style="grid-column:2/4">${k === 'act' ? tl('لم تحتج إليه. هذا هو الأفضل.', 'Not needed. That is the best result.') : tl('لم يظهر في هذا المستوى', 'Did not come up here')}</span>` : `<i style="--v:${P[k]}%;--c:${P[k] < 50 ? '#D83A2C' : P[k] < 80 ? '#E39A12' : '#2F9E68'}"></i><b>${P[k]}%</b>`}<u>${R.gain[k] ? '+' + R.gain[k] : ''}</u></div>`).join('')}</div>${end ? `<p class="tip"><b>${tl('أنهيت 15 مخزنا', 'You finished 15 warehouses')}</b>${tl('بقي أن ترى كل أخطائك في غرفة المراقبة.', 'Now see every mistake in the control room.')}</p>` : `<p class="tip"><b>${tl('المستوى التالي', 'Next level')}: ${STAGES[dn].n}</b>${R.top ? tl(`أخطار جديدة، و${hazN(dn + 1) > hazN(dn) ? 'عددها أكبر.' : 'مكان أوسع.'}`, hazN(dn + 1) > hazN(dn) ? 'New hazards, and more of them.' : 'New hazards in a bigger place.') : TIP[R.low]}</p>`}<section id="how" hidden>${HOW()}</section><p class="ft">${tl('تصميم محمد أيمن', 'Designed by Muhammed Ayman')}</p></div>`;
  if (re) e.scrollTop = y0;
  panel(
    'en',
    `<button class="cta" id="next">${end ? tl('افتح غرفة المراقبة', 'Open the control room') : tl('إلى خزانة الزي', 'To the locker room')}</button><div class="row"><button class="sec" id="cp">${tl('نسخ التقرير', 'Copy report')}</button><button class="sec" id="hb">${tl('كيف صممت؟', 'How it was made')}</button></div>`,
  );
  $('#next').onclick = () => {
    snd.tap();
    end ? final() : openShop();
  };
  $('#hb').onclick = showHow;
  $('#cp').onclick = () =>
    copyT(
      $('#cp'),
      `${tl('المخزن', 'The Warehouse')}${tl('، ', ', ')}${U.name}${tl('، ', ', ')}${tl('المستوى', 'Level')} ${dn} (${ST0.n}): ${title}\n` +
        R.log.map((l) => `${HAZ[l.id].t}: ${S[l.k][0]}`).join('\n') +
        '\n' +
        R.seen.map((k) => `${SKILL[k]}: ${P[k]}%`).join('\n'),
    );
}
const BDS = () =>
  `<div class="bds"><div class="bd"><b>${U.safe}</b><span>${tl('أيام<br>بلا حوادث', 'safe<br>days')}</span></div><div class="bd r"><b>${U.bad}</b><span>${tl('أيام<br>بحوادث', 'accident<br>days')}</span></div></div>`;
