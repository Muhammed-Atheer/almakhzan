/* ---------- الصور 1 إلى 17 ---------- */
Object.assign(VG, {
  first: {
    T: 4,
    men: [['saeed', 178]],
    init(v) {
      vWalk(v.m[0], -250, 96, 'box');
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (!ok && m.x < 62)
        vOnce(v, 'f', () => {
          vToss(v, m, 'box');
          vFallF(v, m);
        });
    },
    draw(g, v, ok) {
      vShelf(g, -156, -96, 104);
      carton(g, -150, -96, 36, 30, 0);
      if (ok) carton(g, -106, -96, 46, 38, 2);
      else {
        oval(g, 14, 3, 34, 5, '#0B101A33');
        carton(g, -12, 5, 52, 38, 2);
        box(g, 12, -52, 3, 20, '#8A6236');
        paper(g, 14, -60, 54, 26, 0.05, 'انتبه', { fs: 14, tape: 0 });
      }
      vMen(g, v);
    },
  },
  way: {
    T: 4.2,
    bg: 1,
    men: [['karim', 178]],
    init(v, ok) {
      vWalk(v.m[0], ok ? -116 : -260, 92, 'sack');
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (!ok && m.x < 44)
        vOnce(v, 'f', () => {
          vToss(v, m, 'sack');
          vFallF(v, m);
          v.f.b = v.t;
        });
      if (ok && m.x < -112) m.alpha = Math.max(0, m.alpha - dt * 3);
    },
    draw(g, v, ok) {
      rr(g, -156, -152, 80, 152, 3, '#4E5964');
      rr(g, -150, -146, 68, 146, 2, ok && v.m[0].x < -40 ? '#CDE9F5' : '#2F7A5B');
      if (!(ok && v.m[0].x < -40)) {
        box(g, -150, -146, 68, 4, '#4C9A79');
        box(g, -146, -80, 60, 6, '#D5DBDF');
      }
      rr(g, -152, -186, 72, 28, 4, '#17A262');
      txt(g, 'مخرج', -116, -166, '800 18px ' + F1, '#F4FFF8');
      if (ok) {
        vBroom(g, 72, -18, 0.03);
        vPail(g, 108, -0, 0);
        line(g, 3, '#59636E', 62, -124, 84, -124);
      } else {
        carton(g, -152, 3, 48, 40, 1);
        carton(g, -106, 5, 40, 32, 3);
        carton(g, -142, -37, 40, 30, 0);
        const k = v.f.b ? Math.min(1, (v.t - v.f.b) * 4) : 0;
        vPail(g, lerp(20, -4, k), 4, -k * 1.45);
        g.save();
        g.translate(-8, 0);
        g.rotate(1.52);
        vBroom(g, 0, -40, 0);
        g.restore();
      }
      vMen(g, v);
    },
  },
  above: {
    T: 4,
    bg: 2,
    men: [['reda', 178]],
    init(v, ok) {
      vWalk(v.m[0], ok ? -30 : -250, 88);
      v.o = { x: 22, y: -176, vy: 0, a: 0 };
    },
    step(v, dt, ok) {
      const m = v.m[0],
        o = v.o;
      if (ok) {
        if (m.x < -29) vHappy(m);
        return;
      }
      if (m.x < 96 && !o.go) o.a = Math.sin(v.t * 30) * 0.1;
      if (m.x < 30 && !o.go) {
        o.go = 1;
        m.tx = m.x;
        m.mood = 'shock';
      }
      if (o.go && !o.hit) {
        o.vy += 900 * dt;
        o.y += o.vy * dt;
        o.a -= dt * 1.5;
        if (o.y > -140) {
          o.hit = 1;
          vSnd(v, 'bonk');
          vBits(v, m.x, -146, 12, ['#FFD23F', '#fff']);
          m.hurt = 'head';
          vFallB(v, m, { v: 90, dx: 60 });
          o.vy = -150;
          o.vx = -90;
          o.va = -9;
        }
      } else if (o.hit && !o.on) vDrop(v, o, dt, 2);
    },
    draw(g, v, ok) {
      vShelf(g, -70, -172, 104);
      const can = (x, y, a) => {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        rr(g, -13, -28, 26, 28, 3, '#A9B3BC');
        box(g, -13, -22, 26, 14, '#D8402F');
        box(g, -13, -28, 8, 28, '#FFFFFF44');
        g.strokeStyle = '#59636E';
        g.lineWidth = 2;
        g.beginPath();
        g.arc(0, -27, 12, Math.PI, 0);
        g.stroke();
        g.restore();
      };
      if (ok) {
        for (const x of [-134, -104]) can(x, 0, 0);
      } else {
        can(-44, -172, 0);
        can(v.o.x, v.o.y, v.o.a);
      }
      vMen(g, v);
    },
  },
  heat: {
    T: 4,
    bg: 1,
    men: [['hasan', -78, 1]],
    init(v) {
      v.m[0].prop = CLIPB;
      v.m[0].arms = 'clip';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) return;
      v.k = clamp((v.t - 1) / 1.3, 0, 1);
      if (v.t > 1.5)
        vOnce(v, 's', () => {
          m.prop = null;
          m.arms = null;
          m.mood = 'shock';
          setPose(m, 'shock');
          vSnd(v, 'fire');
          m.tx = -112;
          m.v = 90;
          m.d = 1;
        });
      if (v.k > 0.2 && Math.random() < dt * 16) vPuff(v, 86, -150, '#4A4440', { w: 50, vy: -40, r: 12 });
    },
    draw(g, v, ok) {
      rr(g, 44, -186, 108, 130, 3, '#7A5130');
      box(g, 52, -178, 92, 114, '#BFE3F5');
      box(g, 96, -178, 4, 114, '#7A5130');
      box(g, 52, -122, 92, 4, '#7A5130');
      box(g, 34, -196, 128, 5, '#59636E');
      const k = ok ? 0 : v.k || 0;
      for (const [x, q] of [
        [40, 1],
        [128, 0],
      ]) {
        const c0 = q ? mixC('#C8452F', '#3A2A24', k) : '#C8452F';
        g.fillStyle = c0;
        g.beginPath();
        g.moveTo(x, -192);
        g.lineTo(x + 28, -192);
        g.quadraticCurveTo(x + 22, -120, x + 30, -46);
        g.lineTo(x - 4, -46);
        g.quadraticCurveTo(x + 4, -110, x, -192);
        g.fill();
        for (const a of [8, 17]) line(g, 2, '#0002', x + a, -190, x + a - 1, -50);
      }
      const tx = ok ? -24 : 14;
      vTable(g, tx - 22, 44, 60);
      vCandle(g, tx + (ok ? 0 : 16), -60);
      if (k > 0) fireAt(g, 54, -74, k * 1.2);
      vMen(g, v);
    },
  },
  guard: {
    T: 3.6,
    bg: 2,
    men: [['hanaa', 112]],
    init(v) {
      vWalk(v.m[0], 53, 78);
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (v.t > 0.9 && !v.f.a) {
        v.f.a = 1;
        setPose(m, 'reach');
      }
      if (v.t > 1.5)
        vOnce(v, 'b', () => {
          if (ok) {
            vSnd(v, 'metal');
            vRing(v, 10, -112, 26, '#2F9E68');
          } else {
            vSnd(v, 'crack');
            vBits(v, 8, -112, 10, ['#FFD23F', '#fff']);
            m.hurt = 'hand';
            m.mood = 'pain';
            setPose(m, 'ouch');
            m.vz = 130;
            m.stun = 1;
            m.sx = 70;
          }
        });
      if (v.t > 1.85 && m.sx) m.sx = 0;
      if (ok && v.t > 1.9) vHappy(m);
    },
    draw(g, v, ok) {
      vTable(g, -74, 96, 58);
      rr(g, -46, -66, 48, 9, 4, '#38424D');
      box(g, -26, -86, 7, 22, '#59636E');
      const x = -22,
        y = -114;
      g.save();
      g.translate(x, y);
      if (ok) {
        oval(g, 0, 0, 35, 35, '#59636E');
        oval(g, 0, 0, 31.5, 31.5, '#C9D4DB');
      }
      g.save();
      g.rotate(v.t * 22);
      for (let i = 0; i < 4; i++) {
        g.rotate(TAU / 4);
        g.fillStyle = ok ? '#6E8796' : '#8FA6B5';
        g.beginPath();
        g.moveTo(0, 0);
        g.quadraticCurveTo(16, -26, 27, -9);
        g.quadraticCurveTo(16, 2, 0, 0);
        g.fill();
      }
      g.restore();
      if (ok) {
        g.strokeStyle = '#38424D';
        g.lineWidth = 2;
        for (const r of [12, 22, 33]) {
          g.beginPath();
          g.arc(0, 0, r, 0, TAU);
          g.stroke();
        }
        for (let i = 0; i < 12; i++) {
          const a = (i * TAU) / 12;
          line(g, 1.6, '#38424D', Math.cos(a) * 8, Math.sin(a) * 8, Math.cos(a) * 33, Math.sin(a) * 33);
        }
      } else {
        g.strokeStyle = '#D83A2C88';
        g.lineWidth = 2;
        for (const r of [30, 36]) {
          g.beginPath();
          g.arc(0, 0, r, v.t * 9, v.t * 9 + 1.2);
          g.stroke();
        }
      }
      oval(g, 0, 0, 6, 6, '#F26B21');
      g.restore();
      vMen(g, v);
    },
  },
  climb: {
    T: 4,
    men: (v) => [['reda', v ? 12 : 6]],
    init(v) {
      const m = v.m[0];
      m.z = v.z = 42;
      m.d = -1;
      setPose(m, 'reach', 1);
      v.h = 42;
      v.b = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 1.1)
          vOnce(v, 'g', () => {
            m.prop = held('small');
            m.arms = 'carry';
            vSnd(v, 'wood');
          });
        if (v.t > 1.7) v.z = Math.max(0, v.z - 60 * dt);
        m.z = v.z;
        m.vz = 0;
        if (v.t < 2.6) m.x = m.tx = 12 + (42 - v.z) * 0.5;
        if (v.t > 2.6) vOnce(v, 'w', () => vWalk(m, 230, 96));
      } else {
        if (!v.f.c) {
          m.x = m.tx = 6 + Math.sin(v.t * 17) * 2.6;
          m.q.lean.s += Math.sin(v.t * 13) * 0.3;
          m.z = v.h;
          m.vz = 0;
        }
        if (v.t > 1.5)
          vOnce(v, 'c', () => {
            vSnd(v, 'crack');
            m.d = -1;
            vFallB(v, m, { v: 60, dx: 70 });
          });
        if (v.f.c) v.h = Math.max(12, v.h - 190 * dt);
      }
    },
    draw(g, v, ok) {
      vShelf(g, -158, -124, 104);
      if (!(ok && v.f.g)) carton(g, -96, -124, 38, 30, 0);
      carton(g, -150, -124, 46, 40, 1);
      if (ok) vLad(g, 0, 86);
      else {
        const h = v.h / 2,
          w = 52 + (42 - v.h) * 0.5;
        carton(g, 2 - w / 2, 2, w, h, 1);
        carton(g, 6 - w / 2, 2 - h, w - 6, h, 2);
      }
      vMen(g, v);
    },
  },
  steady: {
    T: 3.8,
    bg: 3,
    men: [['walid', -76, -1]],
    init(v) {
      v.m[0].prop = CLIPB;
      v.m[0].arms = 'clip';
      v.m[0].mood = 'down';
      v.x = 112;
      v.s = 0;
      v.r = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 1.3)
          vOnce(v, 'd', () => {
            m.d = 1;
            m.mood = 'calm';
            m.prop = null;
            vHappy(m);
          });
        return;
      }
      if (v.t > 0.45 && !v.f.h) {
        v.s = Math.min(190, v.s + 150 * dt);
        v.x -= v.s * dt;
        v.r -= (v.s * dt) / 25;
      }
      if (v.x < m.x + 42)
        vOnce(v, 'h', () => {
          vSnd(v, 'bonk');
          vBits(v, m.x + 22, -40, 10, ['#FFD23F', '#fff']);
          m.hurt = 'leg';
          vFallF(v, m, { dx: 90 });
        });
    },
    draw(g, v, ok) {
      const yy = (x) => (x > -20 ? -(x + 20) * 0.24 : 0);
      poly(g, '#8B8472', -20, 0, 190, -50, 190, 4, -20, 4);
      poly(g, '#A79F8A', -20, 0, 190, -50, 190, -46, -20, 4);
      const x = v.x,
        y = yy(x) - 25,
        R = 25;
      if (ok)
        for (const s of [-1, 1])
          poly(g, '#E3B62B', x + s * 19, yy(x + s * 19) + 1, x + s * 44, yy(x + s * 44) + 1, x + s * 20, yy(x + s * 19) - 19);
      g.save();
      g.translate(x, y);
      oval(g, 0, 0, R, R, '#214E6B');
      oval(g, 0, 0, R - 3, R - 3, '#2F6B8F');
      oval(g, 0, 0, R - 9, R - 9, '#5A95B8');
      oval(g, 0, 0, R - 11, R - 11, '#2F6B8F');
      g.rotate(v.r);
      oval(g, 9, -9, 3.6, 3.6, '#20242B');
      line(g, 2, '#5A95B8', -12, 10, -4, 14);
      g.restore();
      vMen(g, v);
    },
  },
  lift: {
    T: 4,
    bg: 1,
    men: (ok) =>
      ok
        ? [
            ['jaber', 118],
            ['walid', -10, 1],
          ]
        : [['jaber', 46]],
    init(v, ok) {
      v.c = 54;
      v.y = 0;
      if (ok) for (const m of v.m) m.arms = 'carry';
      else setPose(v.m[0], 'heave', 1);
    },
    step(v, dt, ok) {
      if (ok) {
        v.c -= 34 * dt;
        v.y = -46;
        const [a, b] = v.m;
        a.x = a.tx = v.c + 64;
        b.x = b.tx = v.c - 64;
        for (const m of v.m) {
          m.w = 1;
          m.va = 34;
          m.ph += dt * 0.62 * (m.d < 0 ? 1 : -1);
        }
        return;
      }
      const m = v.m[0];
      if (v.t < 1.5) {
        v.y = -6 * clamp(v.t / 1.2, 0, 1) - Math.abs(Math.sin(v.t * 22)) * 1.6;
        m.mood = 'pain';
        m.q.lean.s += Math.sin(v.t * 30) * 0.2;
      } else
        vOnce(v, 'a', () => {
          vSnd(v, 'thud');
          v.y = 0;
          m.stun = 2;
          m.hurt = 'back';
          setPose(m, 'ache');
          m.stars = 2.4;
          m.sx = 26;
        });
      if (v.t > 1.9) m.sx = 0;
    },
    draw(g, v, ok) {
      const x = ok ? v.c : -10;
      oval(g, x, 3, 44, 5, '#0B101A33');
      if (ok) vMen(g, v);
      carton(g, x - 39, v.y + 2, 78, 60, 1, { lab: 1 });
      box(g, x - 39, v.y - 24, 78, 5, '#59636E');
      if (!ok) {
        txt(g, '80 كجم', x - 6, v.y - 42, '800 13px ' + F1, '#5C3B1A');
        vMen(g, v);
      }
    },
  },
  see: {
    T: 4,
    bg: 2,
    men: [
      ['yaser', 186],
      ['salwa', -34, -1],
    ],
    init(v, ok) {
      const a = v.m[0];
      vWalk(a, ok ? 62 : -250, 86);
      a.arms = 'carry';
      a.prop = ok
        ? held('box')
        : {
            mid(g, m) {
              const K = m.hf || [0, 0, 29, -92];
              carton(g, K[2] - 17, K[3] + 12, 46, 38, 1);
              carton(g, K[2] - 14, K[3] - 26, 42, 36, 2);
              carton(g, K[2] - 16, K[3] - 62, 44, 32, 0);
            },
          };
      const b = v.m[1];
      b.prop = CLIPB;
      b.arms = 'clip';
      b.mood = 'down';
    },
    step(v, dt, ok) {
      const [a, b] = v.m;
      if (ok) {
        if (v.t > 1.5)
          vOnce(v, 'w', () => {
            b.d = 1;
            b.mood = 'calm';
            b.prop = null;
            b.arms = null;
            setPose(b, 'wave');
            vSnd(v, 'pop');
          });
        if (v.t > 2.5) vOnce(v, 'l', () => vWalk(b, -240, 100));
        return;
      }
      if (a.x < b.x + 58)
        vOnce(v, 'h', () => {
          vSnd(v, 'bonk');
          a.prop = null;
          a.arms = null;
          a.tx = a.x;
          a.stun = 1;
          a.mood = 'shock';
          setPose(a, 'shock');
          for (let i = 0; i < 3; i++)
            v.fl.push({
              x: a.x - 26,
              y: -62 - i * 32,
              vx: -70 - i * 46,
              vy: -120 - i * 30,
              a: 0,
              va: -4 - i,
              w: 40,
              h: 32,
              fl: 4,
              art: (g, x, y) => carton(g, x, y, 40, 32, i),
            });
          b.hurt = 'leg';
          vFallF(v, b, { dx: 96 });
        });
    },
    draw(g, v) {
      vMen(g, v);
    },
  },
  water: {
    T: 3.8,
    men: [['yaser', 66]],
    init(v) {
      const m = v.m[0];
      setPose(m, 'stoop', 1);
      m.mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      v.k = ok ? 0 : clamp((v.t - 0.8) / 0.35, 0, 1);
      if (!ok && v.t > 1.5) {
        vOnce(v, 'z0', () => {
          vZap(v, m, -6, -66);
        });
      }
      if (ok && v.t > 2) vHappy(m);
    },
    draw(g, v, ok) {
      vTable(g, -120, 136, 60);
      /* جهاز */ rr(g, -76, -108, 58, 42, 4, '#2B323B');
      rr(g, -72, -104, 50, 34, 2, v.zp || v.f.zap ? '#38424D' : '#8FD3EE');
      poly(g, '#59636E', -82, -60, -8, -60, -14, -66, -76, -66);
      /* وصلة */ rr(g, -10, -67, 24, 8, 2, '#F4F1E6');
      oval(g, -4, -63, 1.5, 1.5, '#20242B');
      oval(g, 6, -63, 1.5, 1.5, '#20242B');
      line(g, 2.5, '#20242B', 14, -62, 24, -40, 24, -2);
      const cup = (x, y, a) => {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        rr(g, -8, -20, 16, 20, 2, '#F4F1E6');
        g.strokeStyle = '#F4F1E6';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(9, -11, 5, -1.3, 1.3);
        g.stroke();
        box(g, -8, -20, 16, 4, '#6E4522');
        g.restore();
      };
      if (ok) {
        vTable(g, 112, 40, 48);
        cup(132, -48, 0);
      } else {
        const k = v.k;
        if (k > 0) {
          g.globalAlpha = k;
          oval(g, -16 + k * 10, -60, 34 * k, 3.5, '#7FC0DEDD');
          g.globalAlpha = 1;
          for (let i = 0; i < 3; i++) oval(g, 14 + i * 2, -54 + ((v.t * 70 + i * 18) % 54), 1.8, 3, '#7FC0DE');
        }
        cup(-94, -60, 0);
        cup(-24 - 0, -60, k * 1.5);
      }
      vMen(g, v);
    },
  },
  air: {
    T: 4.2,
    bg: 3,
    men: [['mona', 22]],
    init(v) {
      const m = v.m[0];
      m.arms = 'shut';
      m.mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (Math.random() < dt * (ok ? 16 : 26))
        vPuff(v, -40, -20, '#A574D0', { w: 90, h: 20, vy: -30, r: 15, l: ok ? 1 : 2.4, vx: ok ? 150 : 10, al: 0.38 });
      if (!ok) {
        if (v.t > 1.4)
          vOnce(v, 'c', () => {
            m.arms = null;
            m.mood = 'pain';
            setPose(m, 'cough');
          });
        if (v.t > 1.4 && v.t < 2.3) m.q.lean.s += Math.sin(v.t * 19) * 0.5;
        if (v.t > 2.3)
          vOnce(v, 'd', () => {
            vDizzy(m);
            vSnd(v, 'thud');
          });
      } else m.q.lean.s += Math.sin(v.t * 5) * 0.05;
    },
    draw(g, v, ok) {
      box(g, -170, -206, 150, 206, '#5A95B855');
      const wx = 84;
      rr(g, wx - 6, -160, 72, 86, 3, '#7A5130');
      if (ok) {
        const q = g.createLinearGradient(0, -154, 0, -80);
        q.addColorStop(0, '#8CC6EA');
        q.addColorStop(1, '#E8F3F5');
        g.fillStyle = q;
        g.fillRect(wx, -154, 60, 74);
        poly(g, '#BFE3EECC', wx, -154, wx - 16, -162, wx - 16, -70, wx, -80);
        poly(g, '#BFE3EECC', wx + 60, -154, wx + 76, -162, wx + 76, -70, wx + 60, -80);
        for (let i = 0; i < 3; i++) {
          const x = (v.t * 70 + i * 36) % 90;
          line(g, 2.5, '#FFFFFFBB', wx + 10 + x * 0.4, -140 + i * 22, wx + 30 + x * 0.4, -140 + i * 22);
        }
      } else {
        box(g, wx, -154, 60, 74, '#7E9FB2');
        box(g, wx + 28, -154, 4, 74, '#7A5130');
        box(g, wx, -119, 60, 4, '#7A5130');
      }
      for (const [x, c0] of [
        [-96, '#5A95B8'],
        [-58, '#E27D60'],
      ]) {
        rr(g, x - 14, -26, 28, 28, 3, '#A9B3BC');
        box(g, x - 14, -20, 28, 10, c0);
        oval(g, x, -26, 13, 3.5, c0);
      }
      vMen(g, v);
      const K = v.m[0].hn;
      if (K && (ok || v.t < 1.4)) {
        g.save();
        g.translate(v.m[0].x - K[2] * 0.94, K[3]);
        rr(g, -13, -4, 14, 5, 2, '#8A5A34');
        box(g, -19, -6, 7, 9, '#5A95B8');
        g.restore();
      }
    },
  },
  edge: {
    T: 3.8,
    bg: 2,
    men: [['karim', 172]],
    init(v, ok) {
      const m = v.m[0];
      m.y = -44;
      vWalk(m, ok ? 34 : -240, 84, 'phone');
      m.mood = 'down';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (m.x < 36)
          vOnce(v, 'h', () => {
            m.arms = null;
            m.prop = null;
            m.mood = 'shock';
            setPose(m, 'halt');
            vSnd(v, 'metal');
          });
        if (v.t > 2.4) vHappy(m);
        return;
      }
      if (m.x < 4)
        vOnce(v, 'f', () => {
          m.y = 0;
          m.z = 44;
          vFallF(v, m, { v: 40, dx: 120 });
        });
    },
    draw(g, v, ok) {
      box(g, -4, -44, 220, 48, '#8D8877');
      box(g, -4, -44, 220, 4, '#B5AF9C');
      box(g, -4, -44, 5, 48, '#6E695B');
      for (let i = 0; i < 4; i++) poly(g, '#6E695B44', 20 + i * 44, -36, 40 + i * 44, -36, 32 + i * 44, -4, 12 + i * 44, -4);
      const rail = () => {
        box(g, 1, -100, 6, 58, '#D99500');
        box(g, 1, -100, 6, 3, '#FFE27A');
        for (const y of [-100, -74]) {
          poly(g, '#FFC21A', 3, y, 30, y - 7, 30, y - 1, 3, y + 6);
        }
        box(g, 26, -106, 5, 60, '#D99500');
      };
      if (ok) rail();
      vMen(g, v);
    },
  },
  ppe: {
    T: 3.8,
    bg: 1,
    men: (ok) => [['hasan', ok ? 52 : 0, -1, 1]],
    init(v, ok) {
      v.o = { x: 0, y: -168, vy: 0, a: 0 };
      if (!ok) {
        v.m[0].prop = CLIPB;
        v.m[0].arms = 'clip';
        v.m[0].mood = 'down';
      }
    },
    step(v, dt, ok) {
      const m = v.m[0],
        o = v.o;
      if (ok) {
        if (v.t > 1.2) vHappy(m);
        return;
      }
      if (v.t > 0.9 && !o.hit) {
        o.vy += 800 * dt;
        o.y += o.vy * dt;
        if (o.y > -146) {
          o.hit = 1;
          vSnd(v, 'bonk');
          vBits(v, 0, -150, 14, ['#FFD23F', '#fff', '#FFC21A']);
          vDizzy(m);
          m.hurt = null;
          o.vy = -130;
          o.vx = 88;
          o.va = 3;
        }
      } else if (o.hit && !o.on) vDrop(v, o, dt, 2);
    },
    draw(g, v, ok) {
      box(g, -170, -204, 340, 9, '#59636E');
      const cr = (x, y, a) => {
          g.save();
          g.translate(x, y);
          g.rotate(a);
          carton(g, -33, 0, 66, 42, 1, { lab: 1 });
          box(g, -33, -24, 66, 4, '#59636E');
          g.restore();
        },
        o = v.o;
      const hy = ok ? -150 : o.hit || v.t > 0.9 ? -186 : -186;
      line(g, 3, '#38424D', ok ? -84 : 0, -196, ok ? -84 : 0, hy - 6);
      g.strokeStyle = '#38424D';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(ok ? -84 : 0, hy, 7, -1.5, 2.8);
      g.stroke();
      if (ok) {
        oval(g, -84, 3, 40, 5, '#0B101A33');
        cr(-84, 2, 0);
      } else {
        if (!o.hit && v.t <= 0.9) for (const s of [-1, 1]) line(g, 2, '#38424D', 0, -182, s * 28, o.y - 42);
        cr(o.x, o.y, o.a);
      }
      vMen(g, v);
    },
  },
  tense: {
    T: 4,
    bg: 3,
    men: [['walid', 44]],
    init(v) {
      setPose(v.m[0], 'reach', 1);
      v.m[0].mood = 'focus';
      v.sag = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        v.sag = 44 * smooth(clamp((v.t - 0.3) / 1, 0, 1));
        if (v.t > 1.9)
          vOnce(v, 'c', () => {
            vSnd(v, 'card');
          });
        if (v.t > 2.3) vHappy(m);
        return;
      }
      if (v.t > 1.2)
        vOnce(v, 'c', () => {
          vSnd(v, 'crack');
          v.w = v.t;
          vBits(v, -6, -104, 8, ['#FFD23F', '#fff']);
          m.hurt = 'arm';
          m.mood = 'pain';
          vFallB(v, m, { v: 150, dx: 70 });
        });
    },
    draw(g, v, ok) {
      for (const x of [-136, 130]) {
        box(g, x - 6, -128, 12, 130, '#59636E');
        box(g, x - 6, -128, 4, 130, '#8D99A6');
        box(g, x - 13, -4, 26, 6, '#38424D');
      }
      const Y = -106,
        c0 = v.f.c,
        rope = (p) => {
          g.strokeStyle = '#7A5A2C';
          g.lineWidth = 6;
          g.lineCap = 'round';
          g.beginPath();
          p();
          g.stroke();
          g.strokeStyle = '#E3C28A';
          g.lineWidth = 3;
          g.stroke();
        };
      if (!c0)
        rope(() => {
          g.moveTo(-130, Y);
          g.quadraticCurveTo(-3, Y + v.sag * 1.9 + (ok ? 0 : Math.sin(v.t * 60) * 1.2), 124, Y);
        });
      else if (ok) {
        const k = out3(clamp((v.t - 1.9) * 3, 0, 1));
        rope(() => {
          g.moveTo(-130, Y);
          g.quadraticCurveTo(-120, Y + 60 * k, -98 + (1 - k) * 80, lerp(Y + v.sag * 0.9, -6, k));
        });
        rope(() => {
          g.moveTo(124, Y);
          g.quadraticCurveTo(116, Y + 60 * k, 96 - (1 - k) * 80, lerp(Y + v.sag * 0.9, -6, k));
        });
      } else {
        const k = clamp((v.t - v.w) * 5, 0, 1),
          j = Math.sin(v.t * 26) * 14 * Math.max(0, 1 - (v.t - v.w));
        rope(() => {
          g.moveTo(-130, Y);
          g.bezierCurveTo(-170, Y - 50 * k + j, -90, Y - 70 * k, -120 + (1 - k) * 110, Y + 30 * k + j);
        });
        rope(() => {
          g.moveTo(124, Y);
          g.bezierCurveTo(150, Y - 60 * k - j, 40, Y - 74 * k, 58 - (1 - k) * 50, Y + 22 * k - j);
        });
      }
      vMen(g, v);
      const K = v.m[0].hn;
      if (K && !v.m[0].stun && v.m[0].pose === 'reach') {
        const x = 44 - K[2] * 0.97,
          y = K[3],
          o = 0.28 + Math.sin(v.t * 8) * 0.12;
        for (const s of [-1, 1]) {
          g.save();
          g.translate(x - 6, y);
          g.rotate(Math.PI + s * o);
          rr(g, -2, -2, 22, 4, 1.5, '#C9D0D6');
          oval(g, -5, s * 3, 4.5, 4.5, '#D8402F');
          g.restore();
        }
      }
    },
  },
  load: {
    T: 4,
    men: [['hasan', 118]],
    init(v) {
      v.s = 4;
      v.m[0].prop = CLIPB;
      v.m[0].arms = 'clip';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 1.2) {
          m.prop = null;
          vHappy(m);
        }
        return;
      }
      v.s = 4 + 18 * clamp(v.t / 1.5, 0, 1) + (v.t < 1.5 ? Math.sin(v.t * 40) * 0.8 : 0);
      if (v.t > 1.5)
        vOnce(v, 'f', () => {
          vSnd(v, 'crash');
          m.prop = null;
          m.arms = null;
          m.mood = 'shock';
          setPose(m, 'shock');
          m.vz = 120;
          m.sx = 50;
          for (let i = 0; i < 6; i++)
            v.fl.push({
              x: -98 + (i % 3) * 44,
              y: -98 - ((i / 3) | 0) * 34,
              vx: (i % 3) * 42 - 20,
              vy: -30 - i * 16,
              a: 0,
              va: (i % 2 ? 1 : -1) * (1 + i * 0.4),
              w: 42,
              h: 34,
              fl: 4 - ((i / 3) | 0) * 22,
              art: (g, x, y) => carton(g, x, y, 42, 34, i),
            });
          for (let i = 0; i < 8; i++) vPuff(v, -60, -6, '#FFFFFF', { w: 140, r: 12, l: 0.8 });
        });
      if (v.t > 1.85) m.sx = 0;
    },
    draw(g, v, ok) {
      for (const x of [-136, 28]) {
        box(g, x, -160, 9, 162, '#2F628C');
        box(g, x, -160, 3, 162, '#4C86B4');
        box(g, x - 3, -4, 15, 6, '#234C6E');
      }
      const b = v.f.f,
        n = ok ? 2 : 6;
      if (!b) {
        g.strokeStyle = '#E8772E';
        g.lineWidth = 11;
        g.lineCap = 'butt';
        g.beginPath();
        g.moveTo(-134, -92);
        g.quadraticCurveTo(-50, -92 + (ok ? 0 : v.s * 2), 35, -92);
        g.stroke();
        for (let i = 0; i < n; i++) {
          const c0 = ok ? -104 + i * 52 : -114 + (i % 3) * 44,
            sg = ok ? 0 : v.s * (1 - Math.pow((c0 + 71) / 92, 2));
          carton(g, c0, -98 + sg - (ok ? 0 : ((i / 3) | 0) * 34), ok ? 44 : 42, 34, i);
        }
      } else {
        for (const s of [0, 1]) {
          g.save();
          g.translate(s ? 32 : -132, -92);
          g.rotate(s ? -0.95 : 0.95);
          box(g, s ? -78 : 0, -5, 78, 11, '#E8772E');
          g.restore();
        }
      }
      if (ok) {
        carton(g, -116, 2, 46, 38, 3);
        carton(g, -66, 2, 46, 38, 2);
        carton(g, -18, 2, 40, 32, 0);
      }
      rr(g, -76, ok ? -90 : -150 - 0, 56, 18, 2, '#FFC21A');
      txt(g, '300 كجم', -48, ok ? -77 : -137, '700 12.500px ' + F1, '#20242B');
      vMen(g, v);
    },
  },
  mark: {
    T: 3.8,
    bg: 1,
    men: [['mona', 178]],
    init(v, ok) {
      vWalk(v.m[0], -250, 96, 'clip');
      v.m[0].mood = ok ? 'calm' : 'down';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        m.y = -20 * smooth(clamp((16 - m.x) / 26, 0, 1));
        return;
      }
      if (m.x < 24)
        vOnce(v, 'f', () => {
          vToss(v, m, 'small', {
            w: 18,
            h: 24,
            art: (g, x, y) => {
              rr(g, x, y - 24, 18, 24, 2, '#8A5A34');
              box(g, x + 2, y - 21, 14, 19, '#FBF8EE');
            },
          });
          m.y = 0;
          m.hurt = 'leg';
          vFallF(v, m, { v: 210, dx: 110 });
          m.y = -18;
        });
    },
    draw(g, v, ok) {
      box(g, -230, -20, 230, 60, ok ? '#A08C6C' : '#9A8666');
      box(g, -230, -20, 230, 2, '#FFFFFF22');
      box(g, -5, -20, 5, 22, '#0000002E');
      if (ok) {
        g.save();
        g.beginPath();
        g.rect(-26, -20, 26, 9);
        g.rect(-7, -20, 8, 22);
        g.clip();
        box(g, -30, -22, 34, 30, '#FFC21A');
        for (let i = 0; i < 7; i++) poly(g, '#20242B', -34 + i * 9, 10, -29 + i * 9, 10, -18 + i * 9, -24, -23 + i * 9, -24);
        g.restore();
        rr(g, 46, -150, 38, 34, 3, '#FFC21A');
        poly(g, '#20242B', 65, -146, 79, -121, 51, -121);
        box(g, 63.5, -139, 3, 10, '#FFC21A');
        box(g, 63.5, -126, 3, 3, '#FFC21A');
      }
      vMen(g, v);
    },
  },
  out: {
    T: 4,
    bg: 2,
    men: [['hanaa', -52, 1]],
    init(v, ok) {
      setPose(v.m[0], 'reach', 1);
      v.k = 0;
      if (!ok) v.m[0].mood = 'shock';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        v.k = smooth(clamp((v.t - 0.7) / 0.7, 0, 1));
        if (v.t > 1.5)
          vOnce(v, 'g', () => {
            m.mood = 'happy';
            setPose(m, 'idle');
            vWalk(m, 34, 80);
            vSnd(v, 'metal');
          });
        if (m.x > 30) {
          m.sc = Math.max(0.8, m.sc - dt * 0.4);
          m.alpha = Math.max(0, m.alpha - dt * 1.6);
        }
        return;
      }
      const q = (v.t * 3.2) % 1;
      m.q.nx.t = q < 0.5 ? 44 : 30;
      m.q.lean.t = q < 0.5 ? 0.18 : 0.02;
      if (q < 0.12 && !v.f['q' + ((v.t * 3.2) | 0)]) {
        v.f['q' + ((v.t * 3.2) | 0)] = 1;
        vSnd(v, 'wood');
        v.j = 1;
        vRing(v, 4, -112, 18, '#D83A2C');
      }
      v.j = Math.max(0, (v.j || 0) - dt * 7);
    },
    draw(g, v, ok) {
      box(g, -180, -206, 360, 210, '#5E6C7ACC');
      for (let x = -170; x < 180; x += 40) box(g, x, -206, 2, 206, '#0002');
      rr(g, -6, -176, 96, 178, 3, '#38424D');
      const k = v.k,
        q = g.createLinearGradient(0, -170, 0, 0);
      q.addColorStop(0, '#BFE3F5');
      q.addColorStop(1, '#FFF3D2');
      g.fillStyle = q;
      g.fillRect(0, -170, 84, 170);
      if (ok) vMenIn(g, v, (m) => m.x > 4);
      const w = 84 * (1 - k * 0.8),
        j = ok ? 0 : Math.sin(v.t * 70) * 1.6 * (v.j || 0);
      poly(g, '#A9B3BC', 84 + j, -170, 84 - w + j, -170 - k * 8, 84 - w + j, k * 9, 84 + j, 0);
      poly(g, '#C9D3DA', 84 - w + 4 + j, -164 - k * 7, 84 - w + 9 + j, -164 - k * 7, 84 - w + 9 + j, k * 7 - 4, 84 - w + 4 + j, k * 7 - 4);
      if (ok) {
        rr(g, 84 - w + 9, -100, 7, 34, 3, '#FFC21A');
        rr(g, 84 - w + 9, -88, 20 * (1 - k * 0.6), 8, 3, '#D99500');
      } else {
        g.setLineDash([5, 4]);
        g.strokeStyle = '#D83A2C';
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(16 + j, -86, 11, 0, TAU);
        g.stroke();
        g.setLineDash([]);
        line(g, 2.5, '#D83A2C', 10 + j, -92, 22 + j, -80);
        line(g, 2.5, '#D83A2C', 22 + j, -92, 10 + j, -80);
      }
      vMenIn(g, v, (m) => !(ok && m.x > 4));
    },
  },
});
const vMenIn = (g, v, f) => v.m.filter(f).forEach((m) => drawMan(g, m));
