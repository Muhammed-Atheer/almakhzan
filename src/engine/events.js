/* ========== مشاهد الصباح المشتركة: كل خطر يختار مشهده وتفاصيله ========== */
const lane = async (w, y, t = 0.42) => {
  const y0 = w.y;
  if (y > 60) w.layer = 'front';
  await anim(t, (k) => (w.y = lerp(y0, y, smooth(k))));
  if (y <= 60 && w.layer === 'front') w.layer = 'mid';
};
/* المسؤول يقف في الجهة التي لا يأتي منها العامل */
const post = (x, D = 1) =>
  D > 0 ? stand(x) : toSpot(clamp(x + Math.min(vw() / cam.z.t / 2 - 34, 190), 60, WW - 40)).then(() => face(av, -1));
const good = (x, y, r = 50) => {
  snd.metal();
  ring(x, y, r, '#8FF0C8', 0.5, 5);
};
const thumbs = async (w, x, v = 150) => {
  setPose(w, 'thumb');
  w.mood = 'happy';
  await wait(0.55);
  w.mood = 'calm';
  setPose(w, 'idle');
  leave(w, x, v);
  await wait(0.3);
};
const EVT = {
  /* يمشي نحو الخطر وهو مشغول */
  async walk(h, d, o) {
    const id = h.id,
      x = d.x,
      hx = o.hx === undefined ? 30 : o.hx,
      A = ARMS(o.p),
      w = place(crew[d.who], x + (o.s0 || 250)),
      K = o.p === 'cart';
    look(x + (o.cx === undefined ? -6 : o.cx), o.z || 1.3, o.cy);
    stand(x + (o.sx || 0));
    w.prop = PROP(o.p);
    w.mood = o.mood || (o.p === 'clip' || o.p === 'phone' ? 'down' : 'focus');
    if (h.W === 'helm') w.helm = true;
    if (K) cart = { x: 0, y: WALK + 2, tilt: 0, n: 2, w, hop: 0 };
    const bye = (v = 130) =>
      leave(w, x - 300, v, A).then(() => {
        if (cart && cart.w === w) cart = null;
      });
    if (h.lv >= 2) {
      const med = h.lv === 2;
      if (med && !o.over) {
        await go(w, x + hx + (K ? 72 : 54), 140, A);
        await lane(w, 94);
      }
      if (med && K && o.over) cart.ramp = x;
      const a = go(w, x - 110, 140, A);
      await until(() => w.x < x + (K ? 56 : 6));
      if (med && o.mid) o.mid(w, h);
      result(id, med ? 'medium' : 'strong');
      await a;
      if (w.y > 60) await lane(w, WALK);
      bye();
      await wait(0.45);
      return;
    }
    go(w, x - 24, (o.v || 104) * (h.lv ? 0.82 : 1), A);
    const R = await danger({
      m: w,
      dist: () => w.x - x - hx,
      at: o.at || 100,
      hit: 2,
      p: () => [x + (o.px || 0), o.y === undefined ? WALK : o.y],
      rr: o.rr || 60,
      word: o.word,
      f: o.f && ((dt, k) => o.f(h, dt, k, w)),
    });
    if (R === 'save') {
      cut(w);
      setPose(w, 'halt');
      if (A) w.arms = A;
      w.mood = 'shock';
      w.q.lean.v = 0.2;
      await wait(0.5);
      result(id, 'save');
      await wait(0.75);
      w.mood = 'calm';
      if (o.after) await o.after(w, h);
      if (K && cart) cart.ramp = x;
      await lane(w, 94);
      bye(125);
      await wait(0.9);
    } else {
      if (o.on) o.on(h, w);
      await REACT[o.hit](w, h, d, o);
      result(id, 'hit');
      await wait(1.5);
    }
  },
  /* يقف عند الشيء ويستعمله */
  async use(h, d, o) {
    const id = h.id,
      D = o.sd || 1,
      x = d.x + D * (o.dx === undefined ? 44 : o.dx),
      A = ARMS(o.p),
      w = place(crew[d.who], d.x + D * (o.s0 || 250), WALK, -D),
      out = d.x + D * 340,
      py = o.y === undefined ? -70 : o.y;
    look(d.x + (o.cx || 0), o.z || 1.36, o.cy);
    post(d.x, D);
    w.prop = PROP(o.p);
    w.mood = 'focus';
    await go(w, x, 150, A);
    w.d = -D;
    setPose(w, o.pose || 'reach');
    if (o.start) o.start(h, w);
    if (h.lv === 3) {
      if (o.sp) setPose(w, o.sp);
      if (o.ok) await o.ok(w, h);
      else await wait(0.55);
      result(id, 'strong');
      await wait(0.5);
      if (o.keep) {
        w.prop = PROP(o.keep);
        w.arms = 'carry';
        leave(w, out, 140, 'carry');
        await wait(0.6);
        return;
      }
      w.prop = null;
      w.arms = null;
      await thumbs(w, out);
      return;
    }
    if (h.lv === 2) {
      if (o.mid) await o.mid(w, h);
      else {
        await anim(0.8, (k) => {
          h.e = k * 0.45;
          if (o.f) o.f(h, 1 / 60, k * 0.45, w);
        });
        h.e = 0;
        good(d.x + (o.px || 0), py);
      }
      result(id, 'medium');
      await wait(0.95);
      setPose(w, 'idle');
      leave(w, out, 150, A);
      await wait(0.35);
      return;
    }
    const R = await danger({
      m: w,
      T: o.T || 1.45,
      p: () => [d.x + (o.px || 0), py],
      rr: o.rr || 56,
      word: o.word,
      f: (dt, k) => {
        h.e = k;
        if (o.f) o.f(h, dt, k, w);
      },
    });
    if (R === 'save') {
      h.e = 0;
      w.mood = 'shock';
      w.arms = null;
      w.prop = null;
      setPose(w, 'shock');
      w.q.sq.s -= 3;
      await go(w, x + D * 48, 240);
      w.d = -D;
      setPose(w, 'shock');
      await wait(0.25);
      result(id, 'save');
      await wait(0.7);
      w.mood = 'calm';
      if (o.after) await o.after(w, h);
      else await wait(0.3);
      setPose(w, 'idle');
      leave(w, out, 150);
      await wait(0.35);
    } else {
      h.e = 1;
      if (o.on) o.on(h, w);
      await REACT[o.hit](w, h, d, { ...o, D, y: py });
      result(id, 'hit');
      await wait(1.5);
      h.e = 0;
    }
  },
  /* شيء يسقط من فوق */
  async drop(h, d, o) {
    const id = h.id,
      ox = o.ox || 0,
      tx = d.x + (o.wx === undefined ? ox : o.wx),
      A = ARMS(o.p),
      w = place(crew[d.who], d.x + (o.s0 || 250)),
      mid = o.oy - (o.h || 40) / 2;
    look(d.x + (o.cx || -4), o.z || 1.24, o.cy === undefined ? -172 : o.cy);
    stand(d.x - 16);
    w.prop = PROP(o.p);
    w.mood = o.p === 'clip' || o.p === 'phone' ? 'down' : 'focus';
    if (h.W === 'helm') w.helm = true;
    await go(w, tx, 150, A);
    if (o.pose) setPose(w, o.pose);
    if (h.lv === 3) {
      await wait(0.45);
      result(id, 'strong');
      await wait(0.85);
      leave(w, d.x - 320, 150, A);
      await wait(0.35);
      return;
    }
    if (h.lv === 2) {
      if (o.mid) await o.mid(w, h);
      else {
        await anim(0.75, (k) => (h.a = Math.sin(k * 26) * 0.07 * (1 - k)));
        good(d.x + ox, mid);
      }
      result(id, 'medium');
      await wait(0.95);
      leave(w, d.x - 320, 150, A);
      await wait(0.35);
      return;
    }
    let q = 0;
    const R = await danger({
      m: w,
      T: o.T || 1.4,
      p: () => [d.x + ox, mid],
      rr: o.rr || 54,
      word: o.word,
      f: (dt, k) => {
        h.e = k;
        h.a = Math.sin(clk * 32) * 0.028 * (0.4 + k) + (o.tilt === undefined ? 0.2 : o.tilt) * k * k;
        q -= dt;
        if (q < 0) {
          q = 0.2;
          snd[o.s || 'wood']();
        }
      },
    });
    const fall = (vx, fl, cb) => {
        h.hide = 1;
        h.a = 0;
        if (o.on) o.on(h, w);
        return crate(d.x + ox, o.oy, {
          vx,
          vy: 10,
          va: o.va === undefined ? 1.5 : o.va,
          fl,
          w: o.w || 50,
          h: o.h || 40,
          art: o.art,
          rest: o.rest || 0.08,
          on: cb,
        });
      },
      bits = (p) => {
        snd[o.land || 'crash']();
        boom(0.9);
        dust(p.x, WALK, 12);
        burst(p.x, WALK - 10, o.n || 10, o.cols || ['#DBB585', '#C29A67', '#F6F1E4'], 220, 7);
        if (o.gone) p.w = 0;
      };
    if (R === 'save') {
      w.mood = 'shock';
      setPose(w, 'look');
      const m = go(w, tx + (o.esc || 94), 255);
      await wait(0.1);
      fall(o.vx || 0, WALK, bits);
      await m;
      face(w, -1);
      setPose(w, 'shock');
      await wait(0.35);
      result(id, 'save');
      await wait(1.1);
      leave(w, d.x + 340, 170);
      await wait(0.35);
    } else {
      cut(w);
      const p = fall(0, WALK - 100, null);
      await until(() => p.y > -118);
      snd.bonk();
      boom(1.2);
      burst(w.x, -112, 14, ['#FFD23F', '#fff', ...(o.cols || ['#DBB585']).slice(0, 1)], 240, 7);
      p.fl = WALK + 8;
      p.vx = -120;
      p.vy = -160;
      p.hitF = 0;
      p.on = bits;
      toss(w, o.p);
      w.prop = null;
      w.arms = null;
      w.hurt = o.hurt || (!w.helm ? 'head' : h.W === 'helm' ? null : 'arm');
      w.stun = 2;
      w.vz = 0;
      setPose(w, w.hurt === 'arm' ? 'sitUp' : 'sit');
      w.mood = 'dizzy';
      w.stars = 2.8;
      await wait(0.45);
      result(id, 'hit');
      await wait(1.7);
    }
  },
  /* شيء قائم يميل ثم يقع. h.a من 0 إلى 1 */
  async topple(h, d, o) {
    const id = h.id,
      D = o.dir || 1,
      tx = d.x + D * (o.wx || 64),
      A = ARMS(o.p),
      w = place(crew[d.who], Math.max(tx + 190, d.x + (o.s0 || 270))),
      mx = d.x + D * (o.mx || 30),
      my = o.my || -110;
    look(d.x + D * (o.cx === undefined ? 26 : o.cx), o.z || 1.28, o.cy === undefined ? -124 : o.cy);
    stand(d.x + (o.sx === undefined ? -(D < 0 ? 70 : 18) : o.sx));
    w.prop = PROP(o.p);
    w.mood = o.p === 'clip' || o.p === 'phone' ? 'down' : 'focus';
    await go(w, tx, 155, A);
    w.d = o.fc || (D > 0 ? 1 : -1);
    setPose(w, o.pose || 'idle');
    if (h.lv === 3) {
      await wait(0.4);
      result(id, 'strong');
      await wait(0.8);
      leave(w, d.x - 320, 150, A);
      await wait(0.35);
      return;
    }
    if (h.lv === 2) {
      await anim(0.85, (k) => (h.a = Math.sin(k * 15) * 0.03 * (1 - k)));
      good(mx, my, 60);
      result(id, 'medium');
      await wait(0.95);
      leave(w, d.x - 320, 150, A);
      await wait(0.35);
      return;
    }
    let q = 0;
    const R = await danger({
      m: w,
      T: o.T || 1.45,
      p: () => [mx, my],
      rr: o.rr || 70,
      word: o.word,
      f: (dt, k) => {
        h.a = 0.11 * k * k + Math.sin(clk * 30) * 0.004 * (1 + k);
        q -= dt;
        if (q < 0) {
          q = 0.24;
          snd[o.s || 'wood']();
        }
      },
    });
    const L = o.len || 150,
      down = async () => {
        const a0 = h.a;
        await anim(o.tf || 0.27, (k) => (h.a = lerp(a0, 1, k * k)));
        snd.crash();
        boom(1.1);
        for (let i = 0; i < 4; i++) dust(d.x + (D * L * (i + 1)) / 4, WALK, 5);
        burst(d.x + D * L * 0.7, WALK - 14, o.n || 12, o.cols || ['#DBB585', '#C29A67', '#F6F1E4'], 240, 7);
        if (o.on) o.on(h, w);
      };
    if (R === 'save') {
      w.mood = 'shock';
      setPose(w, 'look');
      const m = go(w, d.x + D * (L + 64), 285, null);
      await wait(0.16);
      await down();
      await m;
      w.d = -D;
      setPose(w, 'shock');
      await wait(0.3);
      result(id, 'save');
      await wait(1.1);
      w.mood = 'calm';
      leave(w, w.x + D * 280, 160);
      await wait(0.35);
    } else {
      const f = down();
      await wait((o.tf || 0.27) * 0.62);
      REACT.knock(w, h, d, { ...o, D });
      await f;
      await wait(0.6);
      result(id, 'hit');
      await wait(1.7);
    }
  },
  /* شيء مستدير يتدحرج. h.px المسافة التي قطعها */
  async roll(h, d, o) {
    const id = h.id,
      D = o.dir || 1,
      far = o.far || 205,
      R0 = o.R || 44,
      A = ARMS(o.p),
      w = place(crew[d.who], d.x + D * (far + 170), WALK, -D);
    look(d.x + D * far * (D > 0 ? 0.52 : 0.74), o.z || 1.2, o.cy === undefined ? -116 : o.cy);
    if (D > 0) stand(d.x + far * 0.4);
    else post(d.x - far * 0.42, -1);
    w.prop = PROP(o.p);
    w.mood = o.p === 'clip' || o.p === 'phone' ? 'down' : 'focus';
    await go(w, d.x + D * far, 150, A);
    w.d = D;
    setPose(w, o.pose || 'crouch');
    h.px = 0;
    let v = 0,
      q = 0;
    const m2 = o.by ? place(crew[o.by], d.x - D * (o.bx || 66), WALK, D) : null;
    if (m2) {
      m2.arms = 'push';
      m2.mood = 'focus';
    }
    const by = (dt) => {
        if (m2) {
          m2.x = m2.tx = d.x + h.px - D * (o.bx || 66);
          m2.d = D;
          m2.w = v > 8 ? 1 : 0;
          m2.ph += (v * dt) / 70;
        }
      },
      bye2 = () => {
        if (m2) {
          m2.w = 0;
          m2.arms = null;
          m2.mood = 'shock';
          setPose(m2, 'shock');
          const q0 = m2.pl;
          wait(1.1).then(() => {
            if (m2.pl === q0) {
              m2.mood = 'sad';
              setPose(m2, 'shrug');
            }
          });
        }
      };
    if (h.lv === 3) {
      if (m2) {
        v = 90;
        const t0 = clk;
        await until(() => {
          const t = Math.min(1, (clk - t0) / 1.1);
          h.px = D * 70 * smooth(t);
          by(0.016);
          if (t >= 1) v = 0;
          return t >= 1;
        });
        by(0);
        setPose(m2, 'thumb');
        m2.arms = null;
      } else await wait(0.45);
      result(id, 'strong');
      await wait(0.85);
      setPose(w, 'idle');
      leave(w, d.x + D * (far + 330), 150, A);
      if (m2) leave(m2, d.x - D * 330, 150);
      await wait(0.35);
      return;
    }
    if (h.lv === 2) {
      if (o.mid) await o.mid(w, h, m2);
      else {
        await anim(0.95, (k) => {
          h.px = Math.sin(k * 17) * 5 * (1 - k);
          if (Math.random() < 0.05) snd.wood();
        });
        h.px = 0;
        good(d.x + D * R0, WALK - 14, 44);
      }
      if (m2) {
        const q0 = m2.pl;
        wait(1).then(() => {
          if (m2.pl === q0) {
            m2.arms = null;
            leave(m2, d.x - D * 330, 150);
          }
        });
      }
      result(id, 'medium');
      await wait(0.95);
      setPose(w, 'idle');
      leave(w, d.x + D * (far + 330), 150, A);
      await wait(0.35);
      return;
    }
    const mv = (dt) => {
        v = Math.min(o.v || 165, v + (o.acc || 120) * dt);
        h.px += D * v * dt;
        by(dt);
        q -= dt * v;
        if (q < 0) {
          q = 26;
          snd.step(0.2);
          if (o.trail) o.trail(h);
        }
      },
      R = await danger({
        m: w,
        dist: () => Math.abs(w.x - d.x - h.px) - R0 - 14,
        at: o.at || 124,
        hit: 3,
        p: () => [d.x + h.px, WALK - R0],
        rr: R0 + 16,
        word: o.word,
        f: mv,
      });
    if (R === 'save' && m2) {
      const v0 = v;
      cut(w);
      w.mood = 'shock';
      setPose(w, 'shock');
      w.d = -D;
      snd.brake();
      h.tk = (dt) => {
        v = Math.max(0, v - 520 * dt);
        h.px += D * v * dt;
        by(dt);
      };
      await wait(0.6);
      h.tk = null;
      bye2();
      result(id, 'save');
      await wait(1.1);
      w.mood = 'calm';
      setPose(w, 'idle');
      leave(w, w.x + D * 260, 150);
      if (m2) {
        m2.arms = null;
        leave(m2, d.x - D * 330, 150);
      }
      await wait(0.35);
      return;
    }
    if (R === 'save') {
      h.tk = mv;
      w.arms = null;
      w.mood = 'shock';
      w.vz = 150;
      setPose(w, 'shock');
      lane(w, 100, 0.22);
      await until(() => Math.abs(h.px) > far + (o.end || 150));
      h.tk = null;
      snd.crash();
      boom(0.9);
      dust(d.x + h.px + D * R0 * 0.5, WALK, 14);
      if (o.on) o.on(h, w);
      await wait(0.25);
      w.d = D;
      result(id, 'save');
      await wait(1.1);
      w.mood = 'calm';
      setPose(w, 'idle');
      await lane(w, WALK);
      leave(w, w.x + D * 260, 150);
      await wait(0.35);
    } else {
      h.tk = (dt) => {
        v = Math.max(0, v - (m2 ? 600 : 230) * dt);
        h.px += D * v * dt;
        by(dt);
      };
      if (o.on) o.on(h, w);
      await REACT.knock(w, h, d, { ...o, D, dx: 74 });
      h.tk = null;
      bye2();
      result(id, 'hit');
      await wait(1.6);
    }
  },
  /* مركبة تدخل، وعامل يخرج أمامها */
  async drive(h, d, o) {
    const id = h.id,
      x = d.x,
      N = o.nose || 122,
      A = ARMS(o.p),
      w = place(crew[d.who], x + (o.wx === undefined ? 14 : o.wx), o.y0 === undefined ? 8 : o.y0);
    look(x, 1.2, -120);
    stand(x - 16);
    if (o.y0 === undefined) w.layer = 'back';
    w.prop = PROP(o.p);
    h.veh = 1;
    lift2 = {
      x: Math.min(x + vw() / cam.z.t / 2, WW + 40) + N + 60,
      y: 34,
      d: -1,
      fork: 8,
      load: 1,
      run: 1,
      roll: 0,
      v: (o.v || 150) * (h.lv === 1 ? 0.82 : 1),
      man: o.man === undefined ? crew[o.drv || 'jaber'] : o.man,
      ...(o.veh || {}),
    };
    if (lift2.man) lift2.man.prop = null;
    if (o.horn !== 0) snd.beep(3);
    const tip = () => lift2.x - N,
      x0 = x - (o.to || 54);
    await until(() => tip() < x + 152);
    if (h.lv >= 2) {
      const st = h.lv === 3;
      lift2.brk = x + N - (st ? 24 : 44);
      await wait(st ? 0.35 : 0.6);
      if (st) snd.honk();
      else if (o.mid) o.mid(w, h);
      w.layer = 'mid';
      const a = go(w, x0, 100, A);
      await anim(0.5, (k) => (w.y = lerp(w.y, WALK, k)));
      await a;
      setPose(w, 'wave');
      await wait(0.25);
      result(id, st ? 'strong' : 'medium');
      await wait(0.5);
      setPose(w, 'idle');
      leave(w, x - 330, 150, A);
      await wait(0.9);
      return;
    }
    w.layer = 'mid';
    go(w, x0 - 4, 96, A);
    {
      const y0 = w.y;
      anim(0.5, (k) => (w.y = lerp(y0, WALK, k)));
    }
    const R = await danger({
      m: w,
      dist: () => tip() - w.x - 16,
      at: o.at || 128,
      hit: 4,
      p: () => [w.x + 20, -50],
      rr: 80,
      word: o.word,
      f: o.f && ((dt, k) => o.f(h, dt, k, w)),
    });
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
      result(id, 'save');
      await wait(1);
      setPose(w, 'thumb');
      w.mood = 'happy';
      await wait(0.45);
      leave(w, x - 330, 170, A);
      await wait(0.7);
    } else {
      face(w, 1);
      snd.brake();
      lift2.brk = lift2.x - 20;
      lift2.tilt = 0.07;
      if (o.on) o.on(h, w);
      await REACT.knock(w, h, d, { ...o, D: -1, dx: o.kx || 54 });
      lift2.tilt = 0;
      result(id, 'hit');
      await wait(1.7);
    }
  },
  /* يصعد على شيء لا يحمله. o.at0 مكان القدم، وo.sl ميل الصعود */
  async climb(h, d, o) {
    const id = h.id,
      X0 = d.x + (o.x0 === undefined ? 28 : o.x0),
      sl = o.sl === undefined ? 0.133 : o.sl,
      zf = o.zf || 74,
      w = place(crew[d.who], d.x + (o.s0 || 235));
    look(d.x + (o.cx || -6), o.z || 1.24, o.cy === undefined ? -128 : o.cy);
    stand(d.x - 8);
    await go(w, X0, 150);
    w.y = o.yy === undefined ? 12 : o.yy;
    setPose(w, 'climb');
    const at = (z) => {
        w.z = z;
        w.x = w.tx = X0 - z * sl;
        w.q.ny.t = -28 + Math.sin(z * 0.18) * 15;
        w.q.fy.t = -10 - Math.sin(z * 0.18) * 15;
        w.q.ay.t = 12 + Math.sin(z * 0.18) * 11;
        w.q.by.t = 8 - Math.sin(z * 0.18) * 9;
      },
      zm = o.zm || 150;
    if (h.lv >= 2) {
      const med = h.lv === 2;
      let l = 0;
      await anim(zm / 150, (k) => {
        at(k * zm);
        if ((k * zm) / 19 > l) {
          l++;
          snd.step(0.12);
        }
      });
      if (med) {
        if (o.mid) await o.mid(w, h);
        else {
          good(d.x + (o.px || 0), o.y === undefined ? -74 : o.y);
          await wait(0.3);
        }
      }
      setPose(w, 'carry');
      w.prop = PROP(o.p || 'small');
      await anim(zm / 200, (k) => {
        w.z = zm * (1 - k);
        w.x = w.tx = X0 - w.z * sl;
      });
      w.y = WALK;
      result(id, med ? 'medium' : 'strong');
      await wait(0.35);
      leave(w, d.x + 330, 150, 'carry');
      await wait(0.8);
      return;
    }
    let z = 0,
      up = 1;
    const v = (o.v || 48) * (h.lv ? 0.8 : 1);
    w.climb = (dt) => {
      if (up) {
        const q = z;
        z += v * dt;
        if (((q / 18) | 0) !== ((z / 18) | 0)) snd.step(0.12);
        at(z);
      }
    };
    const R = await danger({
      m: w,
      dist: () => zf - z,
      at: o.at || 48,
      hit: 1,
      p: () => [d.x + (o.px || 0), o.y === undefined ? -zf : o.y],
      rr: o.rr || 48,
      word: o.word,
      f: (dt, k) => {
        if (o.f) o.f(h, dt, clamp(z / zf, 0, 1), w);
      },
    });
    up = 0;
    w.climb = null;
    if (R === 'save') {
      w.mood = 'shock';
      setPose(w, 'climb');
      w.q.hd.t = 0.35;
      await wait(0.55);
      await anim(0.5, (k) => {
        w.z = z * (1 - k);
        w.x = w.tx = lerp(X0 - z * sl, X0 + 6, k);
      });
      w.y = WALK;
      setPose(w, 'shrug');
      w.mood = 'calm';
      h.e = 0;
      result(id, 'save');
      await wait(1);
      leave(w, d.x + 330, 150);
      await wait(0.4);
    } else {
      snd.crack();
      boom(0.8);
      if (o.on) o.on(h, w);
      w.mood = 'shock';
      w.stun = 2;
      setPose(w, 'fallB');
      w.hurt = o.hurt || 'leg';
      w.rotT = -0.5;
      const x1 = w.x;
      w.vz = 40;
      anim(0.5, (k) => (w.x = w.tx = lerp(x1, x1 + (o.fx || 46), k)));
      await new Promise((r) => (w.onLand = r));
      snd.thud();
      boom(0.8);
      w.y = WALK - 6;
      dust(w.x, w.y, 10);
      setPose(w, 'lieB');
      w.rotT = -1.5;
      w.mood = 'pain';
      await wait(0.5);
      result(id, 'hit');
      sitUp(w);
      await wait(1.5);
    }
  },
  /* شرارة صغيرة تكبر */
  async burn(h, d, o) {
    const id = h.id,
      D = o.sd || 1,
      far = o.far || 108,
      A = ARMS(o.p),
      w = place(crew[d.who], d.x + D * (o.s0 || 300), WALK, -D);
    h.fx = o.sx || 0;
    h.fy = o.sy === undefined ? -34 : o.sy;
    look(d.x + D * (o.cx || 46), o.z || 1.32, o.cy);
    post(d.x + D * 16, D);
    w.prop = PROP(o.p);
    await go(w, d.x + D * (h.lv === 3 ? 78 : far - 12), 165, A);
    if (h.lv === 3) {
      await wait(0.35);
      result(id, 'strong');
      await wait(0.55);
      await thumbs(w, d.x + D * 340);
      return;
    }
    if (h.lv === 2) {
      if (o.mid) await o.mid(w, h);
      else {
        for (let i = 0; i < 3; i++) {
          smoke(d.x + h.fx, h.fy, '#8D8A84', 7);
          await wait(0.16);
        }
        good(d.x + h.fx, h.fy);
      }
      result(id, 'medium');
      await wait(0.95);
      leave(w, d.x + D * 340, 150, A);
      await wait(0.35);
      return;
    }
    w.d = D;
    if (o.pose) setPose(w, o.pose);
    const sm = (n) => (dt) => {
      if (Math.random() < dt * n) smoke(d.x + h.fx, h.fy, o.col || '#6B6660');
    };
    h.tk = sm(24);
    snd.fire();
    const R = await danger({
      m: w,
      T: o.T || 1.5,
      p: () => [d.x + h.fx, h.fy],
      rr: o.rr || 60,
      word: o.word,
      f: (dt, k) => {
        h.e = k;
        if (o.f) o.f(h, dt, k, w);
      },
    });
    if (R === 'save') {
      w.prop = null;
      w.arms = null;
      w.mood = 'shock';
      setPose(w, 'shock');
      await wait(0.18);
      await go(w, d.x + h.fx + D * 48, 290);
      setPose(w, o.fp || 'crouch');
      await wait(0.25);
      snd.click();
      h.tk = null;
      h.e = 0;
      if (o.off) await o.off(h, w);
      else {
        h.st = 'strong';
        h.fix = null;
        await anim(0.5, (k) => (h.k = k));
      }
      w.mood = 'calm';
      setPose(w, 'idle');
      result(id, 'save');
      await wait(1.1);
      leave(w, d.x + D * 340, 160);
      await wait(0.3);
    } else {
      h.tk = null;
      h.e = 1;
      if (o.on) o.on(h, w);
      anim(0.45, (k) => (h.fire = k * (o.big || 1)));
      snd.fire();
      boom(0.7);
      w.prop = null;
      w.arms = null;
      w.mood = 'shock';
      setPose(w, 'shock');
      w.d = -D;
      await wait(0.5);
      const ext = h.W === 'ext';
      if (!ext) {
        await go(w, d.x + D * (far + 120), 310);
        await wait(0.08);
        await go(w, d.x + h.fx + D * 96, 310);
      }
      w.d = -D;
      setPose(w, 'reach');
      w.mood = 'focus';
      snd.spray();
      await anim(ext ? 0.7 : 1.1, (k) => {
        h.fire = (1 - k) * (o.big || 1);
        for (let i = 0; i < 2; i++)
          fx.push({
            k: 'puff',
            x: w.x - D * 44,
            y: -52 + Math.random() * 10,
            vx: -D * (150 + Math.random() * 70),
            vy: -10 + Math.random() * 40,
            g: 0,
            r: 7,
            col: '#F4F8FA',
            l: 0.6,
            L: 0.7,
          });
      });
      h.fire = 0;
      h.burnt = 1;
      h.e = 0;
      w.soot = 1;
      w.mood = 'sad';
      setPose(w, 'idle');
      for (let i = 0; i < 6; i++) smoke(d.x + h.fx, h.fy);
      result(id, 'hit');
      await wait(1.5);
    }
  },
  /* هواء لا يصلح للتنفس */
  async gas(h, d, o) {
    const id = h.id,
      D = o.sd || 1,
      A = ARMS(o.p),
      gx = d.x + (o.gx || 0),
      gy = o.gy === undefined ? -30 : o.gy,
      col = o.col || '#C6CF6A',
      w = place(crew[d.who], d.x + D * (o.s0 || 260), WALK, -D);
    look(d.x + D * 20, o.z || 1.3, o.cy);
    post(d.x, D);
    w.prop = PROP(o.p);
    w.mood = 'focus';
    const leak = (n) => (dt) => {
      if (Math.random() < dt * n) haze(gx, gy, col, { w: o.gw || 80, h: o.gh || 60, r: o.gr || 17, l: 1.3, vy: o.vy });
    };
    h.e = 0;
    if (h.lv === 3) {
      await go(w, d.x + D * (o.dx === undefined ? 22 : o.dx), 150, A);
      if (o.in) {
        w.layer = 'back';
        await lane(w, 6, 0.35);
        w.layer = 'back';
      }
      setPose(w, o.pose || 'reach');
      await wait(0.55);
      result(id, 'strong');
      await wait(0.45);
      if (o.in) await lane(w, WALK, 0.3);
      await thumbs(w, d.x + D * 340);
      return;
    }
    if (h.lv === 2) {
      h.tk = leak(6);
      await go(w, d.x + D * 104, 150, A);
      if (o.mid) await o.mid(w, h);
      else {
        w.mood = 'shock';
        setPose(w, 'halt');
        snd.beep(2);
        await wait(0.6);
      }
      result(id, 'medium');
      await wait(0.9);
      h.tk = null;
      w.mood = 'calm';
      setPose(w, 'idle');
      leave(w, d.x + D * 340, 160, A);
      await wait(0.35);
      return;
    }
    h.tk = leak(o.n || 26);
    await go(w, d.x + D * (o.dx === undefined ? 22 : o.dx), 128, A);
    if (o.in) {
      w.layer = 'back';
      await lane(w, 6, 0.35);
      w.layer = 'back';
    }
    w.d = -D;
    setPose(w, o.pose || 'reach');
    await wait(0.15);
    w.mood = 'pain';
    w.arms = null;
    setPose(w, 'cough');
    const R = await danger({
      m: w,
      T: o.T || 1.45,
      p: () => [gx, gy - 14],
      rr: o.rr || 74,
      word: o.word || (w.L.f ? 'اخرجي!' : 'اخرج!'),
      f: (dt, k) => {
        h.e = k;
        w.q.lean.s += Math.sin(clk * 17) * 0.4;
      },
    });
    if (R === 'save') {
      toss(w, o.p, { vx: 0, vy: -40 });
      w.prop = null;
      w.mood = 'shock';
      if (o.in) lane(w, WALK, 0.3);
      await go(w, d.x + D * 168, 275);
      w.d = -D;
      setPose(w, 'cough');
      w.mood = 'pain';
      await wait(0.4);
      result(id, 'save');
      await wait(0.7);
      w.mood = 'calm';
      setPose(w, 'idle');
      h.tk = null;
      leave(w, d.x + D * 360, 150);
      await wait(0.4);
    } else {
      await REACT.sick(w, h, d, o);
      h.tk = leak(8);
      result(id, 'hit');
      await wait(1.7);
      h.tk = null;
    }
  },
  /* ضغط يزيد حتى ينفجر */
  async blast(h, d, o) {
    const id = h.id,
      D = o.sd || 1,
      A = ARMS(o.p),
      bx = d.x + (o.px || 0),
      by = o.y === undefined ? -50 : o.y,
      w = place(crew[d.who], d.x + D * (o.s0 || 265), WALK, -D);
    look(d.x + D * 24, o.z || 1.28, o.cy);
    post(d.x, D);
    w.prop = PROP(o.p);
    w.mood = 'focus';
    await go(w, d.x + D * (o.dx || 58), 150, A);
    w.d = -D;
    setPose(w, o.pose || 'crouch');
    if (h.lv === 3) {
      if (o.ok) await o.ok(w, h);
      else await wait(0.6);
      result(id, 'strong');
      await wait(0.5);
      await thumbs(w, d.x + D * 340);
      return;
    }
    if (h.lv === 2) {
      if (o.mid) await o.mid(w, h);
      else {
        await anim(0.8, (k) => {
          h.e = k * 0.6;
          if (o.f) o.f(h, 1 / 60, k * 0.6, w);
        });
        h.e = 0;
        good(bx, by);
      }
      result(id, 'medium');
      await wait(0.95);
      setPose(w, 'idle');
      leave(w, d.x + D * 340, 150, A);
      await wait(0.35);
      return;
    }
    let q = 0;
    const R = await danger({
      m: w,
      T: o.T || 1.45,
      p: () => [bx, by],
      rr: o.rr || 64,
      word: o.word || (w.L.f ? 'ابتعدي!' : 'ابتعد!'),
      f: (dt, k) => {
        h.e = k;
        q -= dt;
        if (q < 0) {
          q = lerp(0.2, 0.07, k);
          tone(520 + k * 420, 0.05, 0.1, { ty: 'square' });
        }
        if (o.f) o.f(h, dt, k, w);
      },
    });
    const bang = () => {
      h.e = 0;
      h.burst = 1;
      flash(bx, by, o.R || 270, o.fc || '255,226,150', 0.36);
      snd.crash();
      snd.thud();
      for (let i = 0; i < 3; i++) setTimeout(() => ring(bx, by, 120 + i * 70, '#FFE3A6', 0.5, 9), i * 60);
      burst(bx, by, 22, o.cols || ['#FFC21A', '#F26B21', '#fff'], 380, 7);
      for (let i = 0; i < 9; i++) smoke(bx + (Math.random() - 0.5) * 50, by, o.sm || '#6B6660', 14);
      if (o.on) o.on(h, w);
    };
    if (R === 'save') {
      w.arms = null;
      toss(w, o.p, { vx: 0, vy: -60 });
      w.prop = null;
      w.mood = 'shock';
      await go(w, d.x + D * (o.far || 205), 300);
      w.d = D;
      setPose(w, 'duck');
      await wait(0.08);
      if (o.calm) {
        await o.calm(h, w);
      } else {
        bang();
        boom(1);
      }
      await wait(0.45);
      w.d = -D;
      setPose(w, 'shock');
      result(id, 'save');
      await wait(1.1);
      w.mood = 'calm';
      leave(w, d.x + D * 380, 150);
      await wait(0.35);
    } else {
      bang();
      await REACT.blast(w, h, d, { ...o, D });
      result(id, 'hit');
      await wait(1.6);
    }
  },
};
/* ---------- تشغيل مشهد الخطر ---------- */
const runEv = (id) => {
  const h = HZ[id],
    d = HAZ[id];
  if (!d.ev) return EV[id](h);
  const [k, o] = d.ev;
  if (crew[d.who]) crew[d.who].ppe = h.W;
  return (typeof k === 'function' ? k : EVT[k])(h, d, { ...o, ...((o && o.wk && h.fix !== null && o.wk[h.fix]) || {}) });
};
/* ---------- رسم أخطار المخزن الحالي ---------- */
const hzS = (h) => (!h.on ? 1 : h.st === 'strong' ? h.k : 0);
let ALLHZ = 0;
function drawHz(g, front) {
  const vx = vw() / cam.z.v / 2 + 380,
    cx = cam.x.v;
  for (const id of IDS) {
    const d = HAZ[id],
      h = HZ[id];
    if (!h || !d.ev || (!ALLHZ && Math.abs(d.x - cx) > vx && Math.abs(d.x + h.px - cx) > vx)) continue;
    const F = front ? d.B : d.A;
    g.save();
    g.translate(d.x, 0);
    if (F) F(g, { s: hzS(h), m: h.st === 'medium' ? h.k : 0, w: h.st === 'weak' ? h.k : 0, h, f: h.fix });
    if (!front && h.burnt && d.bt) d.bt(g, h);
    const W = h.fix !== null && d.W && d.W[h.fix];
    if (W && !!(W[4] && W[4].front) === !!front) OV[W[0]](g, W[1], W[2], h.k, W[3], W[4] || {});
    if (front === !!d.ff && h.fire > 0) fireAt(g, h.fx, h.fy, h.fire);
    g.restore();
  }
}
/* ---------- تنفيذ الحلول ---------- */
async function fixGen(h, d, i, D) {
  const f = d.fix[i],
    W = d.W && d.W[i],
    F = (d.F && d.F[i]) || {},
    type = W && W[0],
    sd = F.sd || d.sd || (av.x < d.at[0] ? -1 : 1),
    wx = d.x + (W ? W[1] : 0),
    wy = W ? W[2] : WALK;
  if (F.f) return F.f(h, D, sd);
  if (F.z || (type && HIGH.includes(type) && wy < -190)) {
    const x = F.x !== undefined ? d.x + F.x : wx + sd * 34,
      z = F.z || clamp(-wy - 150, 40, 230);
    await step(av, x, 240);
    face(av, -sd);
    av.y = 12;
    setPose(av, 'climb');
    HELP = x + 6;
    const T = D - 0.4;
    await anim(T * 0.34, (k) => {
      av.z = k * z;
      av.q.ny.t = -28 + Math.sin(k * 46) * 16;
      av.q.ay.t = 10 + Math.sin(k * 46) * 12;
      if (Math.random() < 0.12) snd.wood();
    });
    setPose(av, 'reach');
    await anim(T * 0.42, (k) => {
      h.k = k;
      if (Math.random() < 0.14) snd[F.s || 'metal']();
    });
    await anim(T * 0.24, (k) => (av.z = z * (1 - k)));
    HELP = 0;
    av.z = 0;
    av.y = WALK;
    return;
  }
  if (type) {
    const hi = HIGH.includes(type),
      dx = F.dx === undefined ? (hi ? 40 : type === 'tape' || type === 'rail' || type === 'plate' || type === 'mat' ? 0 : 38) : F.dx;
    await step(av, wx + sd * dx);
    face(av, -sd);
    setPose(av, F.p || (hi ? (wy < -128 ? 'up' : 'reach') : 'crouch'));
    await wait(0.32);
    const T = Math.max(0.35, type === 'rail' || type === 'plate' || type === 'tape' || type === 'mat' || type === 'net' ? D - 0.8 : 0.4);
    await anim(T, (k) => {
      h.k = k;
      if (T > 0.6 && Math.random() < 0.13) snd[F.s || 'metal']();
    });
    snd[type === 'note' ? 'card' : hi ? 'metal' : type === 'plate' ? 'thud' : 'wood']();
    return;
  }
  const x0 = d.x + (F.dx === undefined ? sd * 50 : F.dx);
  await step(av, x0);
  face(av, F.fc || (x0 > d.x ? -1 : 1));
  setPose(av, F.p || 'reach');
  if (F.pr) av.prop = F.pr;
  await wait(0.22);
  await anim(D - 0.45, (k) => {
    h.k = k;
    if (F.mv) {
      av.x = av.tx = x0 + F.mv * ease(k);
      av.w = 0.8;
      av.ph += 0.018;
    }
    if (F.sw) {
      av.x = av.tx = x0 + Math.sin(k * Math.PI * 3) * F.sw;
    }
    if (Math.random() < (F.r || 0.13)) snd[F.s || 'work']();
  });
  snd[F.e || 'metal']();
}
/* يقف فوق شيء لا يصلح للوقوف. o.z ارتفاعه، وo.go: roll يتدحرج، أو break ينكسر */
EVT.stand = async (h, d, o) => {
  const id = h.id,
    z = o.z || 46,
    w = place(crew[d.who], d.x + (o.s0 || 240)),
    up = async (X, Z, T) => {
      const x0 = w.x,
        z0 = w.z;
      setPose(w, 'climb');
      await anim(T, (k) => {
        w.z = lerp(z0, Z, ease(k)) + Math.sin(k * Math.PI) * 8;
        w.x = w.tx = lerp(x0, X, k);
      });
    };
  look(d.x - 4, o.zm || 1.24, o.cy === undefined ? -138 : o.cy);
  stand(d.x - 14);
  w.mood = 'focus';
  await go(w, d.x + 44, 150);
  w.d = -1;
  w.y = o.yy === undefined ? 16 : o.yy;
  if (o.ut) {
    const x0 = w.x;
    setPose(w, 'climb');
    let l = 0;
    await anim(o.ut, (k) => {
      w.z = z * k;
      w.x = w.tx = lerp(x0, d.x + (o.x0 || 0), k);
      w.q.ay.t = 12 + Math.sin(k * 26) * 12;
      w.q.by.t = 8 - Math.sin(k * 26) * 10;
      if (k * 5 > l) {
        l++;
        snd.step(0.14);
      }
    });
  } else await up(d.x + (o.x0 || 0), z, 0.42);
  snd.wood();
  w.d = o.fc || -1;
  setPose(w, o.pose || 'up');
  const off = async (x, t = 0.34) => {
    await up(x, 0, t);
    w.y = WALK;
    w.z = 0;
  };
  if (h.lv >= 2) {
    const med = h.lv === 2;
    if (med) {
      await anim(0.6, (k) => (h.a = Math.sin(k * 28) * 0.05 * (1 - k)));
      h.a = 0;
      good(d.x, -10, 44);
    } else await wait(0.45);
    w.prop = PROP(o.p || 'small');
    setPose(w, 'carry');
    await wait(0.2);
    await off(d.x + 42);
    result(id, med ? 'medium' : 'strong');
    await wait(0.35);
    leave(w, d.x + 330, 150, 'carry');
    await wait(0.7);
    return;
  }
  const x0 = w.x;
  let q = 0;
  const R = await danger({
    m: w,
    T: o.T || 1.5,
    p: () => [d.x + (o.px || 0), o.y === undefined ? -z * 0.5 : o.y],
    rr: o.rr || 56,
    word: o.word || (w.L.f ? 'انزلي!' : 'انزل!'),
    f: (dt, k) => {
      h.e = k;
      h.a = Math.sin(clk * 19) * 0.05 * (0.4 + k);
      w.x = w.tx = x0 + Math.sin(clk * 19) * 2.4 * (0.3 + k);
      w.q.lean.s += Math.sin(clk * 15) * 0.16 * k;
      q -= dt;
      if (q < 0) {
        q = 0.23;
        snd[o.s || 'wood']();
      }
    },
  });
  h.a = 0;
  if (R === 'save') {
    h.e = 0;
    w.mood = 'shock';
    setPose(w, 'shock');
    await wait(0.2);
    await off(d.x + 48, 0.3);
    snd.step(0.2);
    w.d = -1;
    setPose(w, 'shrug');
    w.mood = 'calm';
    result(id, 'save');
    await wait(1.05);
    leave(w, d.x + 330, 150);
    await wait(0.35);
  } else {
    h.e = 1;
    w.mood = 'shock';
    w.stun = 2;
    if (o.go === 'break') {
      snd.crack();
      if (o.on) o.on(h, w);
    } else {
      snd.slip();
      const D = o.dir || -1;
      anim(0.6, (k) => (h.px = D * (o.far || 150) * out3(k))).then(() => {
        snd.wood();
        if (o.on) o.on(h, w);
      });
    }
    w.hurt = o.hurt || 'arm';
    setPose(w, 'fallB');
    w.rotT = o.go === 'break' ? -0.4 : -1.5;
    w.vz = o.go === 'break' ? -20 : 70;
    const x1 = w.x;
    anim(0.42, (k) => (w.x = w.tx = lerp(x1, x1 + (o.go === 'break' ? 10 : 26), k)));
    await new Promise((r) => (w.onLand = r));
    w.y = WALK - 4;
    snd.thud();
    boom(0.9);
    dust(w.x, w.y, 10);
    w.rotT = -1.5;
    setPose(w, 'lieB');
    w.mood = 'pain';
    await wait(0.5);
    result(id, 'hit');
    sitUp(w);
    await wait(1.5);
  }
};

/* يرفع حملا أثقل منه */
EVT.lift = async (h, d, o) => {
  const id = h.id,
    D = 1,
    w = place(crew[d.who], d.x + (o.s0 || 250));
  look(d.x + 6, o.z || 1.34, o.cy);
  stand(d.x - 10);
  w.mood = 'focus';
  await go(w, d.x + (o.dx || 40), 150);
  w.d = -1;
  setPose(w, 'heave');
  if (h.lv === 3) {
    await wait(0.4);
    h.take = 1;
    w.prop = PROP(o.p || 'cloth');
    setPose(w, 'carry');
    w.q.sq.s = -2;
    await wait(0.25);
    result(id, 'strong');
    await wait(0.6);
    leave(w, d.x + 340, 135, 'carry');
    await wait(0.6);
    return;
  }
  if (h.lv === 2) {
    await wait(0.35);
    setPose(w, 'pull');
    await anim(0.9, (k) => {
      h.e = k;
      if (Math.random() < 0.1) snd.wood();
    });
    good(d.x, -30, 50);
    result(id, 'medium');
    await wait(0.95);
    setPose(w, 'idle');
    leave(w, d.x + 340, 150);
    await wait(0.35);
    h.e = 1;
    return;
  }
  const R = await danger({
    m: w,
    T: o.T || 1.35,
    p: () => [d.x + (o.px || 0), -46],
    rr: 60,
    word: o.word || (w.L.f ? 'اتركيه!' : 'اتركه!'),
    f: (dt, k) => {
      h.e = k;
      h.py = -((o.up || 10) * k + Math.sin(clk * 36) * 1.5 * k);
      w.q.lean.s += Math.sin(clk * 34) * 0.25;
      if (!o.hit) w.mood = 'pain';
    },
  });
  if (R === 'save') {
    h.py = 0;
    h.e = 0;
    snd.thud();
    shake(0.3);
    w.mood = 'shock';
    setPose(w, 'shock');
    await wait(0.45);
    setPose(w, 'shrug');
    w.mood = 'calm';
    result(id, 'save');
    await wait(1.05);
    leave(w, d.x + 340, 150);
    await wait(0.35);
  } else {
    const y0 = h.py;
    await REACT[o.hit || 'strain'](w, h, d, { ...o, p: null });
    anim(0.16, (k) => (h.py = y0 * (1 - k * k))).then(() => {
      snd.thud();
      shake(0.4);
      dust(d.x, WALK * 0.4, 8);
    });
    result(id, 'hit');
    await wait(1.7);
  }
};
