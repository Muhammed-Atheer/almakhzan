/* ---------- الصور 18 إلى 34 ---------- */
Object.assign(VG, {
  spark: {
    T: 4,
    bg: 2,
    men: [['hasan', 116]],
    init(v, ok) {
      vWalk(v.m[0], ok ? 86 : 58, 86);
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (!v.f.b && Math.random() < dt * (ok && v.t > 1.3 ? 7 : 20))
        vPuff(v, -112 + (ok ? 0 : Math.random() * 140), -14, '#C6CF6A', {
          w: 50,
          h: 16,
          vy: -9,
          r: 14,
          l: 1.7,
          vx: ok && v.t > 1.3 ? 110 : 16,
          al: 0.4,
        });
      if (ok) {
        if (v.t > 0.9)
          vOnce(v, 'r', () => {
            setPose(m, 'reach');
            vSnd(v, 'metal');
          });
        v.k = smooth(clamp((v.t - 1) / 0.5, 0, 1));
        if (v.t > 2.3) vHappy(m);
        return;
      }
      if (v.t > 0.9) vOnce(v, 'r', () => setPose(m, 'reach'));
      if (v.t > 1.65)
        vOnce(v, 'b', () => {
          vSnd(v, 'crash');
          v.b = v.t;
          vRing(v, 0, -90, 170, '#FFE3A6');
          vBits(v, 10, -90, 18, ['#FFC21A', '#F26B21', '#fff'], 260);
          m.soot = 1;
          m.hurt = 'arm';
          vFallB(v, m, { v: 190, dx: 90 });
        });
    },
    draw(g, v, ok) {
      const k = v.k || 0;
      gasCyl(g, -118, 2, ['#C9402F', '#E8695C', '#8E2A20', '#A9331F']);
      if (ok) {
        rr(g, 8, -176, 64, 84, 3, '#7A5130');
        const q = g.createLinearGradient(0, -170, 0, -98);
        q.addColorStop(0, '#8CC6EA');
        q.addColorStop(1, '#E8F3F5');
        g.fillStyle = q;
        g.fillRect(14, -170, 52, 72);
        const w = 52 * (1 - k * 0.78);
        box(g, 14, -170, w, 72, '#7E9FB2');
        box(g, 14 + w - 4, -170, 4, 72, '#7A5130');
      } else {
        rr(g, 6, -128, 18, 28, 3, '#F4F1E6');
        box(g, 11, v.f.b ? -122 : -114, 8, 10, '#59636E');
        rr(g, 2, -176, 60, 76, 3, '#0000');
      }
      vMen(g, v);
      if (v.b && v.t - v.b < 0.5) {
        const t = 1 - (v.t - v.b) / 0.5;
        radial(g, 0, -70, 210, [
          [0, `rgba(255,244,204,${0.95 * t})`],
          [0.4, `rgba(255,170,60,${0.7 * t})`],
          [1, 'rgba(255,120,40,0)'],
        ]);
      }
    },
  },
  press: {
    T: 4,
    bg: 1,
    men: [['salwa', 72]],
    init(v) {
      v.m[0].mood = 'focus';
      v.o = { x: -30, y: -104, vy: 0, a: 0 };
    },
    step(v, dt, ok) {
      const m = v.m[0],
        o = v.o;
      if (ok) {
        if (v.t > 0.4) vOnce(v, 'r', () => setPose(m, 'reach'));
        if (v.t > 0.8 && v.t < 2.1 && Math.random() < dt * 40)
          vPuff(v, -30, -122, '#FFFFFF', { w: 6, h: 4, vy: -120, r: 8, l: 0.7, al: 0.7 });
        if (v.t > 0.8) vOnce(v, 's', () => vSnd(v, 'spray'));
        v.k = smooth(clamp((v.t - 2.3) / 0.4, 0, 1));
        if (v.t > 2.8) vHappy(m);
        return;
      }
      if (v.t > 0.5) vOnce(v, 'r', () => setPose(m, 'reach'));
      if (v.t > 1.3)
        vOnce(v, 'b', () => {
          vSnd(v, 'crash');
          o.go = 1;
          o.vy = -420;
          o.vx = 26;
          o.va = 5;
          for (let i = 0; i < 14; i++)
            vPuff(v, -30, -104, '#FFFFFF', {
              w: 50,
              h: 20,
              vy: -90 - Math.random() * 70,
              vx: (Math.random() - 0.4) * 120,
              r: 16,
              l: 1,
              al: 0.75,
            });
          vRing(v, -30, -104, 90, '#FFFFFF');
          m.hurt = 'eye';
          vFallB(v, m, { v: 150, dx: 70 });
        });
      if (o.go && !o.on) vDrop(v, o, dt, 2);
    },
    draw(g, v, ok) {
      vTable(g, -96, 120, 62);
      rr(g, -66, -74, 72, 12, 3, '#38424D');
      for (let i = 0; i < 3; i++) oval(g, -48 + i * 18, -68, 5, 2.5, '#4FA8FF');
      rr(g, -62, -106, 64, 34, 5, '#A9B3BC');
      rr(g, -62, -106, 18, 34, 5, '#D9DEE2');
      for (const s of [-1, 1]) rr(g, -30 + s * 38 - 7, -98, 14, 7, 3, '#38424D');
      const lid = (x, y, a) => {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        rr(g, -34, -10, 68, 10, 4, '#8D99A6');
        rr(g, -34, -10, 68, 4, 2, '#D9DEE2');
        rr(g, -10, -18, 20, 9, 3, '#38424D');
        oval(g, 0, -20, 4, 4, '#D8402F');
        g.restore();
      };
      if (ok) lid(-30 - 0 + v.k * 52, -104 - v.k * 20, v.k * 0.5);
      else lid(v.o.x, v.o.y, v.o.a);
      vMen(g, v);
    },
  },
  prop: {
    T: 4,
    bg: 3,
    men: [['yaser', 52]],
    init(v) {
      setPose(v.m[0], 'stoop', 1);
      v.m[0].mood = 'focus';
      v.a = 1;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        m.q.nx.t = 32 + Math.sin(v.t * 9) * 5;
        if (v.t > 2.3) vHappy(m);
        return;
      }
      if (v.t < 1.3) v.a = 1 - Math.abs(Math.sin(v.t * 11)) * 0.02;
      else if (v.a > 0.34) {
        v.a = Math.max(0.34, v.a - dt * 4.5);
        if (v.a <= 0.34)
          vOnce(v, 'h', () => {
            vSnd(v, 'bonk');
            vBits(v, m.x - 24, -126, 12, ['#FFD23F', '#fff']);
            m.hurt = 'head';
            m.mood = 'pain';
            v.w = v.t;
          });
      }
      if (v.w && v.t > v.w + 0.35) vOnce(v, 'f', () => vFallB(v, m, { v: 110, dx: 80 }));
    },
    draw(g, v, ok) {
      /* مقدمة سيارة */ g.fillStyle = '#2F7FB5';
      g.beginPath();
      g.moveTo(-190, -14);
      g.lineTo(-190, -92);
      g.lineTo(-108, -92);
      g.lineTo(6, -78);
      g.quadraticCurveTo(20, -74, 20, -54);
      g.lineTo(20, -14);
      g.closePath();
      g.fill();
      box(g, -190, -30, 210, 14, '#1F5C86');
      box(g, -106, -88, 104, 12, '#20303C');
      for (let i = 0; i < 3; i++) rr(g, -92 + i * 30, -96, 22, 12, 3, ['#59636E', '#D8402F', '#59636E'][i]);
      rr(g, 6, -66, 15, 16, 4, '#FFF3C4');
      rr(g, -2, -24, 28, 9, 4, '#38424D');
      for (const x of [-60]) {
        oval(g, x, -14, 24, 24, '#1D2127');
        oval(g, x, -14, 12, 12, '#A9B3BC');
      }
      poly(g, '#7E9FB2', -190, -94, -114, -94, -160, -150, -190, -150);
      line(g, 5, '#1F5C86', -112, -92, -162, -154);
      const a = -1.02 * v.a,
        ex = -108 + Math.cos(a) * 118,
        ey = -92 + Math.sin(a) * 118;
      if (ok) {
        line(g, 6, '#FFC21A', -14, -80, -108 + Math.cos(a) * 88, -92 + Math.sin(a) * 88);
        oval(g, -14, -80, 4, 4, '#D99500');
      }
      g.save();
      g.translate(-108, -92);
      g.rotate(a);
      rr(g, 0, -6, 120, 9, 4, '#3E95CC');
      box(g, 4, -6, 112, 3, '#8CC6EA');
      g.restore();
      vMen(g, v);
    },
  },
  power: {
    T: 4,
    men: [['karim', 14]],
    init(v) {
      setPose(v.m[0], 'stoop', 1);
      v.m[0].prop = SPN;
      v.m[0].mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        m.q.nx.t = 33 + Math.sin(v.t * 8) * 3;
        if (v.t > 2.4) vHappy(m);
        return;
      }
      if (v.t > 1.2) vZap(v, m, -46, -78);
      if (v.t < 1.2 && Math.random() < dt * 9) vBits(v, -46, -78, 1, ['#CFF1FF', '#FFF6C8'], 90);
    },
    draw(g, v, ok) {
      /* لوحة القاطع */ g.save();
      g.translate(-6, 26);
      rr(g, 92, -176, 58, 84, 4, '#A9B3BC');
      rr(g, 97, -171, 48, 74, 3, '#D9DEE2');
      rr(g, 110, -160, 22, 46, 3, '#38424D');
      const on = !ok;
      rr(g, 113, on ? -158 : -137, 16, 20, 3, on ? '#D8402F' : '#2F9E68');
      rr(g, 103, -110, 36, 11, 2, on ? '#D8402F' : '#2F9E68');
      txt(g, on ? 'موصول' : 'مفصول', 121, -101.5, '700 9.500px ' + F1, '#fff');
      if (ok) {
        rr(g, 124, -134, 18, 16, 3, '#FFC21A');
        g.strokeStyle = '#C98F00';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(133, -134, 6, Math.PI, 0);
        g.stroke();
      }
      g.restore();
      line(g, 3, '#59636E', 115, -150, 115, -196);
      line(g, 3, '#59636E', 115, -196, -46, -196);
      line(g, 3, '#59636E', -46, -196, -46, -96);
      rr(g, -62, -96, 32, 36, 3, '#E5E9EC');
      rr(g, -57, -91, 22, 26, 2, '#38424D');
      for (const [q, x] of [
        ['#D8402F', -52],
        ['#2F7FB5', -46],
        ['#E3B62B', -40],
      ]) {
        g.strokeStyle = q;
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(-46, -82);
        g.quadraticCurveTo(x - 4, -70, x + 8, -72);
        g.stroke();
      }
      rr(g, -96, -22, 40, 24, 3, '#C9402F');
      rr(g, -84, -28, 16, 7, 3, '#38424D');
      vMen(g, v);
    },
  },
  alarm: {
    T: 4.2,
    bg: 2,
    men: [['reda', 34]],
    init(v) {
      const m = v.m[0];
      setPose(m, 'phone', 1);
      m.d = 1;
      m.tn.v = 1;
      m.mood = 'down';
      m.prop = PHN;
      v.g = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      v.g = clamp(v.t / 3, 0, 1);
      if (Math.random() < dt * 26)
        vPuff(v, -140 + Math.random() * 30, -30, '#4A4A50', { w: 40, h: 20, vy: -46, vx: 46, r: 19, l: 2.6, al: 0.5 });
      if (ok) {
        if (v.t > 0.9)
          vOnce(v, 'r', () => {
            m.prop = null;
            m.mood = 'shock';
            setPose(m, 'shock');
            vSnd(v, 'siren');
          });
        if (v.t > 1.5) vOnce(v, 'g', () => vWalk(m, 250, 190));
        return;
      }
      if (v.t > 2.3)
        vOnce(v, 'c', () => {
          m.prop = null;
          m.mood = 'pain';
          setPose(m, 'cough');
        });
      if (v.t > 3.1)
        vOnce(v, 'd', () => {
          vDizzy(m);
          vSnd(v, 'thud');
        });
    },
    draw(g, v, ok) {
      box(g, -170, -206, 340, 8, '#8D99A6');
      carton(g, -160, 2, 54, 44, 1);
      fireAt(g, -132, -36, 0.55 + 0.15 * Math.sin(v.t * 6));
      const on = ok && v.t > 0.8,
        b = on && Math.sin(v.t * 22) > 0;
      rr(g, -26, -198, 52, 12, 3, '#F4F7F9');
      rr(g, -18, -188, 36, 10, 5, '#D9DEE2');
      oval(g, 0, -180, 4, 4, b ? '#FF4B36' : '#8E2A20');
      if (on)
        for (let i = 0; i < 3; i++) {
          const r = (v.t * 1.6 + i / 3) % 1;
          g.strokeStyle = `rgba(255,75,54,${0.9 * (1 - r)})`;
          g.lineWidth = 4;
          g.beginPath();
          g.arc(0, -184, 14 + r * 56, 0.35, Math.PI - 0.35);
          g.stroke();
        }
      if (!ok) {
        g.fillStyle = '#C9A46A';
        g.beginPath();
        g.moveTo(-32, -200);
        g.lineTo(32, -200);
        g.quadraticCurveTo(34, -168, 14, -166);
        g.lineTo(-14, -166);
        g.quadraticCurveTo(-34, -168, -32, -200);
        g.fill();
        g.strokeStyle = '#8A6A3A';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-20, -172);
        g.quadraticCurveTo(0, -178, 20, -172);
        g.stroke();
        line(g, 4, '#E9D9A8', -34, -190, 34, -186);
      }
      vMen(g, v);
    },
  },
  dust: {
    T: 4,
    bg: 1,
    men: [['saeed', 46]],
    init(v) {
      setPose(v.m[0], 'mop', 1);
      v.m[0].mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (!v.f.c) {
        const s = Math.sin(v.t * (ok ? 3 : 7));
        m.q.nx.t = 24 + s * 8;
        m.q.fx.t = 14 + s * 8;
        v.s = s;
      }
      if (ok) {
        v.c = clamp(v.t / 3, 0, 1);
        if (v.t > 3.1) vHappy(m);
        return;
      }
      if (!v.f.c && Math.random() < dt * 34)
        vPuff(v, -6 + v.s * 16, -8, '#B79E72', { w: 40, h: 10, vy: -54, vx: 20, r: 17, l: 1.7, al: 0.5 });
      if (v.t > 2)
        vOnce(v, 'c', () => {
          m.mood = 'pain';
          setPose(m, 'cough');
        });
      if (v.f.c) m.q.lean.s += Math.sin(v.t * 19) * 0.5;
    },
    draw(g, v, ok) {
      const k = ok ? 1 - (v.c || 0) : 1;
      for (let i = 0; i < 9; i++) {
        const x = -150 + i * 18;
        if (ok && x > -150 + 150 * k) continue;
        oval(g, x, 3, 12, 3.5, '#C9AE7E');
      }
      const m = v.m[0],
        K = m.hn;
      if (ok) {
        /* مكنسة كهربائية */ rr(g, 96, -46, 50, 40, 10, '#C9402F');
        rr(g, 96, -46, 50, 14, 8, '#E8695C');
        for (const x of [106, 136]) oval(g, x, -3, 6, 6, '#20242B');
      }
      vMen(g, v);
      if (K && !v.f.c && m.pose === 'mop') {
        const hx = m.x - K[2] * 0.99,
          hy = K[3],
          ex = hx - 34,
          ey = 0;
        line(g, 4, ok ? '#59636E' : '#C69A62', hx + 13, hy - 30, ex, ey - 8);
        if (ok) {
          rr(g, ex - 20, -9, 36, 9, 3, '#38424D');
          g.strokeStyle = '#38424D';
          g.lineWidth = 6;
          g.beginPath();
          g.moveTo(hx + 13, hy - 30);
          g.bezierCurveTo(hx + 50, hy - 70, 108, -110, 112, -44);
          g.stroke();
        } else {
          poly(g, '#D8402F', ex - 4, -14, ex + 6, -14, ex + 15, -7, ex - 15, -7);
          poly(g, '#E9C76A', ex - 15, -7, ex + 15, -7, ex + 19, 4, ex - 19, 4);
        }
      }
    },
  },
  apart: {
    T: 4.2,
    bg: 3,
    men: (ok) => [['walid', ok ? 0 : 62]],
    init(v, ok) {
      if (ok) return;
      setPose(v.m[0], 'reach', 1);
      v.m[0].mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 0.8) vHappy(m);
        return;
      }
      v.a = smooth(clamp((v.t - 0.3) / 0.4, 0, 1));
      if (v.t > 0.9 && Math.random() < dt * 30) vPuff(v, -14, -94, '#7CC04A', { w: 44, h: 10, vy: -46, r: 16, l: 1.7, vx: 20, al: 0.5 });
      if (v.t > 1.9)
        vOnce(v, 'c', () => {
          m.mood = 'pain';
          setPose(m, 'cough');
          v.x = 1;
        });
      if (v.t > 2.9)
        vOnce(v, 'd', () => {
          vDizzy(m);
          vSnd(v, 'thud');
        });
    },
    draw(g, v, ok) {
      const bot = (x, y, c0, a = 0) => {
        g.save();
        g.translate(x, y);
        g.rotate(a);
        rr(g, -10, -30, 20, 30, 4, c0);
        rr(g, -4, -39, 8, 10, 2, '#F4F1E6');
        box(g, -10, -22, 20, 11, '#F4F1E6');
        g.restore();
      };
      if (ok) {
        for (const [x, c0, c1] of [
          [-152, '#5A95B8', '#2F6B8F'],
          [82, '#E2574A', '#A33A2C'],
        ]) {
          rr(g, x, -150, 72, 152, 4, c1);
          rr(g, x + 5, -145, 62, 142, 3, '#E9EEF2');
          for (const y of [-100, -52]) box(g, x + 5, y, 62, 4, c1);
          for (const y of [-100, -52, -4]) for (const i of [0, 1, 2]) bot(x + 17 + i * 19, y, c0);
        }
        g.setLineDash([7, 6]);
        line(g, 3, '#2F9E68', -72, -40, -34, -40);
        line(g, 3, '#2F9E68', 38, -40, 76, -40);
        g.setLineDash([]);
      } else {
        vTable(g, -90, 112, 54);
        poly(g, '#C9D3DA', -46, -88, 18, -88, 10, -54, -38, -54);
        oval(g, -14, -88, 32, 6, '#A33A2C');
        oval(g, -14, -87, 26, 4, v.t > 0.9 ? '#7CC04A' : '#E2574A');
        bot(-72, -54, '#E2574A');
        const a = v.a || 0;
        if (!v.x) bot(lerp(20, 4, a), lerp(-116, -112, a), '#5A95B8', -a * 1.9);
        else bot(34, 2, '#5A95B8', -1.57);
        if (a > 0.8 && !v.x) line(g, 4, '#5A95B8', -14, -112, -14, -90);
      }
      vMen(g, v);
    },
  },
  spill: {
    T: 4.2,
    men: [['salwa', 72]],
    init(v) {
      setPose(v.m[0], 'mop', 1);
      v.m[0].mood = 'focus';
      v.r = 34;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (!v.f.f && !v.f.h) {
        const s = Math.sin(v.t * 5);
        m.q.nx.t = 24 + s * 8;
        m.q.fx.t = 14 + s * 8;
        v.s = s;
      }
      if (ok) {
        v.k = clamp((v.t - 0.2) / 0.7, 0, 1);
        v.r = 34 * (1 - clamp((v.t - 1.2) / 1.7, 0, 1));
        if (v.t > 3.1) vOnce(v, 'h', () => vHappy(m));
        return;
      }
      v.r = 34 + clamp(v.t / 2.1, 0, 1) * 62;
      if (v.t > 2.2)
        vOnce(v, 'f', () => {
          vSnd(v, 'slip');
          vFallB(v, m, { v: 190, dx: -60 });
        });
    },
    draw(g, v, ok) {
      const R = v.r;
      if (R > 1) {
        oval(g, -6, 8, R, R * 0.22, '#3A2E5C');
        oval(g, -6 - R * 0.2, 6, R * 0.4, R * 0.05, '#8E7FC0');
        if (ok) {
          const rn = rnd(5);
          for (let i = 0; i < 60 * v.k; i++) {
            const a = rn() * TAU,
              q = Math.sqrt(rn());
            oval(g, -6 + Math.cos(a) * q * R, 8 + Math.sin(a) * q * R * 0.22, 2.4, 1.7, i % 2 ? '#E9C76A' : '#C99A3A');
          }
        }
      }
      if (ok) {
        rr(g, -146, -54, 48, 56, 4, '#D8402F');
        rr(g, -150, -62, 56, 11, 4, '#A33A2C');
        rr(g, -130, -68, 16, 8, 3, '#A33A2C');
        rr(g, -140, -38, 36, 20, 2, '#F4F1E6');
        poly(g, '#20242B', -122, -36, -113, -21, -131, -21);
      } else vPail(g, 130, 2, 0);
      vMen(g, v);
      const m = v.m[0],
        K = m.hn;
      if (K && m.pose === 'mop') {
        const hx = m.x - K[2] * 0.96,
          hy = K[3],
          ex = hx - 32;
        line(g, 4, '#C69A62', hx + 12, hy - 30, ex, -8);
        if (ok) {
          poly(g, '#8D99A6', ex - 22, 2, ex + 8, 2, ex + 12, -12, ex - 14, -12);
        } else {
          oval(g, ex, 2, 17, 6, '#E4E9EB');
          oval(g, ex, 4, 17, 4, '#6A5C8E');
        }
      }
    },
  },
  label: {
    T: 4.4,
    bg: 1,
    men: [['hasan', 56]],
    init(v) {
      v.m[0].mood = 'calm';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (v.t > 0.4)
        vOnce(v, 'r', () => {
          setPose(m, 'reach');
          vSnd(v, 'pop');
        });
      v.p = clamp((v.t - 0.7) / 0.5, 0, 1);
      if (v.t > 1.5)
        vOnce(v, 't', () => {
          v.c = 1;
          m.prop = TEA;
          setPose(m, 'drink');
        });
      if (v.t > 2.4)
        vOnce(v, 'd', () => {
          if (ok) {
            m.prop = null;
            vHappy(m);
          } else {
            m.mood = 'pain';
            setPose(m, 'cough');
            m.prop = null;
            vBits(v, m.x - 22, -128, 14, ['#A8441E', '#D9A67C'], 150);
            vSnd(v, 'slip');
            m.q.lean.s = 4;
          }
        });
    },
    draw(g, v, ok) {
      vTable(g, -122, 140, 62);
      const jar = (x, t, c0) => {
        rr(g, x - 19, -104, 38, 42, 5, '#DCEBF0');
        rr(g, x - 15, -94, 30, 31, 3, '#FFFFFF');
        rr(g, x - 19, -112, 38, 11, 3, '#59636E');
        if (ok) {
          rr(g, x - 17, -90, 34, 18, 2, c0);
          txt(g, t, x, -76.5, '800 13px ' + F1, '#fff');
        }
      };
      jar(-90, 'سكر', '#2F9E68');
      jar(-46, 'ملح', '#D8402F');
      if (!v.c) {
        rr(g, -10, -80, 18, 18, 3, '#E9F1F2');
        box(g, -9, -76, 16, 13, '#A8441E');
        for (let i = 0; i < 2; i++) {
          g.strokeStyle = '#FFFFFFAA';
          g.lineWidth = 2;
          g.beginPath();
          const y = -84 - ((v.t * 14 + i * 9) % 18);
          g.moveTo(-5 + i * 7, y);
          g.quadraticCurveTo(-1 + i * 7, y - 5, -5 + i * 7, y - 10);
          g.stroke();
        }
      }
      const p = v.p || 0;
      if (p > 0 && p < 1) {
        const x = lerp(ok ? -90 : -46, -1, p),
          y = -104 - Math.sin(p * Math.PI) * 28;
        g.save();
        g.translate(x, y);
        g.rotate(-0.4);
        rr(g, 0, -2, 26, 3.5, 1.5, '#A9B3BC');
        oval(g, 0, 0, 7, 4, '#A9B3BC');
        oval(g, 0, -2, 5, 3, '#fff');
        g.restore();
      }
      vMen(g, v);
    },
  },
  wash: {
    T: 4.2,
    bg: 2,
    men: [['yaser', 34]],
    init(v) {
      setPose(v.m[0], 'ouch', 1);
      v.m[0].mood = 'pain';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      const K = m.hn;
      if (!v.f.w && K && Math.random() < dt * 22)
        vPuff(v, m.x + m.d * K[2] * 1.04, K[3], '#8CC63F', { w: 8, h: 6, vy: -34, r: 8, l: 0.8, al: 0.6 });
      if (v.t > 0.6)
        vOnce(v, 'g', () => {
          m.mood = 'shock';
          vWalk(m, ok ? -52 : 20, ok ? 190 : 150);
          m.arms = 'ouch';
        });
      if (ok) {
        if (v.t > 1.3)
          vOnce(v, 'w', () => {
            m.arms = null;
            setPose(m, 'reach');
            m.mood = 'calm';
            v.w = 1;
            vSnd(v, 'mop');
          });
        if (v.t > 3) vHappy(m);
        return;
      }
      if (v.t > 1.2)
        vOnce(v, 'b', () => {
          setPose(m, 'shock');
          m.arms = null;
          m.mood = 'shock';
        });
      if (v.t > 1.9)
        vOnce(v, 'c', () => {
          vWalk(m, 120, 200);
          m.arms = 'ouch';
        });
      if (v.t > 2.9)
        vOnce(v, 'd', () => {
          m.arms = null;
          m.hurt = 'hand';
          m.mood = 'pain';
          setPose(m, 'ouch');
        });
    },
    draw(g, v, ok) {
      /* حوض */ rr(g, -148, -84, 62, 20, 5, '#F4F7F9');
      rr(g, -144, -82, 54, 7, 3, '#A9B3BC');
      box(g, -124, -64, 14, 66, '#C9D3DA');
      line(g, 6, '#8D99A6', -140, -84, -140, -126);
      line(g, 6, '#8D99A6', -140, -126, -112, -126);
      line(g, 6, '#8D99A6', -112, -126, -112, -116);
      oval(g, -140, -130, 7, 4, '#2F7FB5');
      if (v.w) {
        g.globalAlpha = 0.8;
        box(g, -115, -116, 7, 34, '#7FC0DE');
        g.globalAlpha = 1;
        if (Math.random() < 0.4) vPuff(v, -112, -84, '#BFE6F5', { w: 20, h: 4, vy: -30, r: 5, l: 0.4, al: 0.7 });
      }
      rr(g, -152, -190, 66, 34, 4, '#17A262');
      g.strokeStyle = '#F4FFF8';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(-119, -184);
      g.quadraticCurveTo(-108, -170, -119, -163);
      g.quadraticCurveTo(-130, -170, -119, -184);
      g.stroke();
      if (!ok) {
        carton(g, -84, 3, 50, 44, 1);
        carton(g, -78, -41, 42, 36, 2);
        carton(g, -34, 5, 36, 34, 0);
      }
      vMen(g, v);
    },
  },
  ground: {
    T: 4,
    bg: 3,
    men: [['jaber', 38]],
    init(v) {
      setPose(v.m[0], 'crouch', 1);
      v.m[0].mood = 'focus';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 2.5) vHappy(m);
        return;
      }
      if (v.t > 1.4)
        vOnce(v, 's', () => {
          vSnd(v, 'spark');
          v.b = v.t;
          vBits(v, -62, -44, 10, ['#CFF1FF', '#FFF6C8'], 170);
        });
      if (v.t > 1.65)
        vOnce(v, 'f', () => {
          vSnd(v, 'fire');
          m.mood = 'shock';
          setPose(m, 'shock');
          m.vz = 130;
          m.sx = 70;
        });
      if (v.t > 2) m.sx = 0;
      v.k = clamp((v.t - 1.6) / 0.6, 0, 1);
    },
    draw(g, v, ok) {
      /* برميل على حامل */ poly(g, '#59636E', -152, 2, -140, 2, -128, -40, -140, -40);
      poly(g, '#59636E', -84, 2, -72, 2, -84, -40, -96, -40);
      rr(g, -158, -92, 88, 56, 10, '#C9402F');
      rr(g, -158, -92, 88, 14, 8, '#E8695C');
      for (const x of [-134, -98]) box(g, x, -92, 5, 56, '#8E2A20');
      rr(g, -72, -62, 14, 8, 2, '#C9A640');
      box(g, -62, -56, 6, 8, '#C9A640');
      if (!(v.k > 0.2)) {
        line(g, 3, '#E9C76A', -59, -48, -59, -20);
      }
      rr(g, -78, -24, 38, 26, 3, '#A9B3BC');
      rr(g, -78, -24, 10, 26, 3, '#D9DEE2');
      oval(g, -59, -24, 18, 3.5, '#59636E');
      if (ok) {
        for (const [w, c0] of [
          [5, '#2F9E68'],
          [2, '#FFC21A'],
        ]) {
          g.strokeStyle = c0;
          g.lineWidth = w;
          if (w === 2) g.setLineDash([6, 6]);
          g.beginPath();
          g.moveTo(-146, -66);
          g.bezierCurveTo(-176, -40, -166, 10, -120, 12);
          g.lineTo(-20, 12);
          g.moveTo(-46, -14);
          g.quadraticCurveTo(-34, -4, -20, 12);
          g.stroke();
          g.setLineDash([]);
        }
        box(g, -23, 2, 6, 24, '#C9A640');
        line(g, 3, '#38424D', -32, 28, -8, 28);
        line(g, 3, '#38424D', -27, 33, -13, 33);
      } else if (v.b && v.t - v.b < 0.3) vBolt(g, -60, -54, -58, -24);
      if (v.k > 0) fireAt(g, -60, -22, v.k * 1.3);
      vMen(g, v);
    },
  },
  sink: {
    T: 4.2,
    bg: 1,
    men: (ok) => [['karim', ok ? 124 : -22]],
    init(v, ok) {
      const m = v.m[0];
      if (ok) {
        setPose(m, 'reach', 1);
        m.mood = 'focus';
        return;
      }
      m.y = -46;
      m.cut = -44;
      m.mood = 'calm';
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        m.q.nx.t = 40 + Math.sin(v.t * 4) * 7;
        if (v.t > 2.8) vHappy(m);
        return;
      }
      if (v.t > 0.6) {
        m.y = Math.min(24, m.y + 24 * dt);
        m.mood = 'shock';
        if (!v.f.u) {
          v.f.u = 1;
          setPose(m, 'float');
          vSnd(v, 'mop');
        }
        m.q.ny.t = -34 + Math.sin(v.t * 9) * 12;
        m.q.fy.t = -30 - Math.sin(v.t * 9) * 12;
        m.q.lean.t = Math.sin(v.t * 5) * 0.12;
      }
    },
    draw(g, v, ok) {
      const G = () => {
        g.fillStyle = '#E3B95C';
        g.beginPath();
        g.moveTo(-190, 4);
        g.lineTo(-190, -52);
        g.quadraticCurveTo(-110, -62, -62, -52);
        g.quadraticCurveTo(-22, ok ? -40 : -36, 20, -52);
        g.quadraticCurveTo(48, -58, 66, -50);
        g.lineTo(66, 4);
        g.closePath();
        g.fill();
        const rn = rnd(9);
        for (let i = 0; i < 120; i++) {
          const x = -180 + rn() * 240,
            y = -46 + rn() * 46;
          oval(
            g,
            x + (Math.abs(x + 22) < 60 ? (-22 - x) * ((v.t * 0.35 + i * 0.07) % 1) * 0.4 : 0),
            y,
            2.7,
            1.5,
            i % 3 ? '#C9993A' : '#F6DC93',
          );
        }
      };
      vMenIn(g, v, () => !ok);
      G();
      box(g, 66, -60, 8, 64, '#8D99A6');
      box(g, 66, -60, 3, 64, '#C9D3DA');
      if (ok) {
        for (const x of [84, 150]) box(g, x, -66, 6, 68, '#D99500');
        for (const y of [-66, -38]) box(g, 80, y, 80, 6, '#FFC21A');
      }
      vMenIn(g, v, () => ok);
      if (ok) {
        const K = v.m[0].hn;
        if (K && v.m[0].pose === 'reach') {
          const x = 124 - K[2] * 0.98;
          line(g, 5, '#C69A62', x + 34, K[3] - 16, x - 92 + Math.sin(v.t * 4) * 7, -46);
        }
      }
      poly(g, '#C9993A', -40, 4, -4, 4, -14, 14, -30, 14);
    },
  },
  tie: {
    T: 4,
    bg: 2,
    men: [['yaser', 6]],
    init(v) {
      const m = v.m[0];
      m.z = 44;
      setPose(m, 'climb', 1);
      v.a = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (v.t < 1.3) {
        m.z = 44;
        m.vz = 0;
        m.q.ny.t = -28 + Math.sin(v.t * 6) * 8;
        return;
      }
      vOnce(v, 's', () => {
        vSnd(v, 'slip');
        m.mood = 'shock';
        if (!ok) {
          m.hurt = 'leg';
          vFallB(v, m, { v: 20, dx: 86 });
        } else {
          m.stun = 1;
          setPose(m, 'float');
          v.w = v.t;
        }
      });
      if (ok) {
        const q = v.t - v.w,
          e = Math.exp(-q * 1.5);
        v.a = Math.sin(q * 7) * 0.3 * e;
        m.z = 44 - 14 * (1 - Math.exp(-q * 12));
        m.vz = 0;
        m.x = m.tx = 26 + Math.sin(q * 7) * 16 * e;
        m.rotT = -0.22 * e;
        if (q > 1.5)
          vOnce(v, 'h', () => {
            m.mood = 'happy';
            setPose(m, 'thumb');
          });
      }
    },
    draw(g, v, ok) {
      box(g, -170, -206, 340, 10, '#59636E');
      for (const x of [-34, -6]) box(g, x, -206, 6, 208, x < -20 ? '#8D99A6' : '#A9B3BC');
      for (let y = -190; y < 0; y += 21) box(g, -32, y, 30, 5, '#C9D3DA');
      const m = v.m[0];
      if (ok) {
        const J = manJoints(m),
          x = m.x,
          y = -m.z + J.Hy;
        oval(g, 18, -196, 6, 6, '#F26B21');
        g.strokeStyle = '#F26B21';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(18, -196);
        if (v.t < 1.3) g.quadraticCurveTo(44, -150, x + 3, y - 4);
        else g.lineTo(x + 3, y - 6);
        g.stroke();
      }
      vMen(g, v);
      if (ok) {
        const J = manJoints(m);
        g.save();
        g.translate(m.x, -m.z + J.Hy);
        rr(g, -12, -9, 25, 8, 3, '#F26B21');
        rr(g, -4, -10, 9, 10, 2, '#38424D');
        g.restore();
      }
    },
  },
  ext: {
    T: 4,
    men: [['hanaa', 76]],
    init(v, ok) {
      const m = v.m[0];
      m.mood = 'focus';
      v.k = 0.75;
      setPose(m, ok ? 'reach' : 'carry', 1);
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 0.7 && v.t < 2.3) {
          if (Math.random() < dt * 60) vPuff(v, m.x - 46, -104, '#FFFFFF', { w: 6, h: 6, vx: -190, vy: 24, r: 9, l: 0.55, al: 0.85 });
          vOnce(v, 's', () => vSnd(v, 'spray'));
          v.k = 0.75 * (1 - clamp((v.t - 0.9) / 1.1, 0, 1));
        }
        if (v.t > 2.6) vHappy(m);
        return;
      }
      if (v.t > 0.7 && v.t < 1.2) {
        vOnce(v, 'w', () => {
          setPose(m, 'reach');
          vSnd(v, 'mop');
        });
        if (Math.random() < dt * 70)
          vP(v, {
            k: 1,
            x: m.x - 42,
            y: -104,
            vx: -190 - Math.random() * 60,
            vy: -40 + Math.random() * 30,
            g: 420,
            r: 6,
            col: Math.random() < 0.5 ? '#7FC0DE' : '#BFE6F5',
            l: 0.6,
          });
      }
      if (v.t > 1.3) {
        v.k = lerp(0.75, 2.3, smooth(clamp((v.t - 1.3) / 0.5, 0, 1)));
        vOnce(v, 'b', () => {
          vSnd(v, 'fire');
          vRing(v, -62, -96, 120, '#FFB52E');
          m.mood = 'shock';
          setPose(m, 'shock');
          m.soot = 1;
          m.vz = 140;
          m.sx = 60;
        });
      }
      if (v.t > 1.7) m.sx = 0;
    },
    draw(g, v, ok) {
      vTable(g, -128, 130, 60);
      rr(g, -98, -70, 72, 10, 3, '#38424D');
      poly(g, '#20242B', -94, -88, -30, -88, -36, -70, -88, -70);
      box(g, -32, -86, 34, 5, '#20242B');
      if (v.k > 0.02) fireAt(g, -62, -86, v.k);
      else for (let i = 0; i < 6; i++) oval(g, -86 + i * 10, -88, 8, 5, '#FFFFFF');
      vMen(g, v);
      const m = v.m[0],
        K = m.hn;
      if (K) {
        const x = m.x - K[2] * 0.95,
          y = K[3];
        if (ok && m.pose === 'reach') {
          rr(g, x + 4, y - 4, 17, 46, 6, '#D13B2E');
          rr(g, x + 4, y - 4, 6, 46, 5, '#E8695C');
          box(g, x + 6, y - 12, 12, 9, '#2A2F36');
          poly(g, '#2A2F36', x + 6, y - 10, x - 14, y - 7, x - 14, y - 1, x + 6, y - 5);
        } else if (!ok && v.t < 1.3) vPail(g, x - 6, y + 14, v.t > 0.7 ? -1.2 : 0, '#5A95B8');
      }
    },
  },
  link: {
    T: 4,
    bg: 3,
    men: [],
    init(v) {
      v.x = 6;
      v.s = 0;
    },
    step(v, dt, ok) {
      if (v.t > 0.7) {
        v.s = Math.min(ok ? 130 : 120, v.s + 130 * dt);
        v.x += v.s * dt;
      }
      if (!ok && v.x > 62)
        vOnce(v, 'b', () => {
          vSnd(v, 'crack');
          vSnd(v, 'spark');
          v.b = v.t;
          vBits(v, -84, -62, 16, ['#CFF1FF', '#FFF6C8', '#FFC21A'], 230);
        });
      if (!ok && v.b && v.t - v.b < 1.2 && Math.random() < dt * 24) vBits(v, -92, -60, 1, ['#CFF1FF', '#FFF6C8'], 120);
    },
    draw(g, v, ok) {
      const x = v.x,
        b = v.b ? out3(clamp((v.t - v.b) * 3, 0, 1)) : 0,
        ey = -52;
      /* عمود الشحن */ g.save();
      g.translate(-122, 2);
      g.rotate(b * 0.42);
      rr(g, -17, -96, 34, 96, 5, '#E9EEF2');
      rr(g, -17, -96, 10, 96, 5, '#fff');
      rr(g, -11, -86, 22, 20, 3, '#20303C');
      poly(g, ok ? '#5ED19A' : '#FFC21A', 2, -84, -6, -74, 0, -74, -3, -68, 6, -79, 0, -79);
      g.restore();
      const cab = (p) => {
        g.lineCap = 'round';
        for (const [w, q] of [
          [7, '#20242B'],
          [2.5, '#59636E'],
        ]) {
          g.strokeStyle = q;
          g.lineWidth = w;
          g.beginPath();
          p();
          g.stroke();
        }
      };
      if (ok) {
        cab(() => {
          g.moveTo(-108, -56);
          g.bezierCurveTo(-80, -60, -84, -8, -104, -14);
          g.bezierCurveTo(-120, -18, -112, -44, -102, -44);
        });
        rr(g, -110, -50, 14, 10, 3, '#F26B21');
      } else if (!v.b)
        cab(() => {
          g.moveTo(-108, -56);
          const s = clamp((62 - x) / 56, 0, 1);
          g.quadraticCurveTo((x - 160) / 2, -52 + s * 62, x - 52, ey);
        });
      else {
        cab(() => {
          g.moveTo(-94, -52);
          g.quadraticCurveTo(-70, -30, -62, -4);
        });
        cab(() => {
          g.moveTo(x - 52, ey);
          g.quadraticCurveTo(x - 72, -20, x - 88, 2);
        });
      }
      /* عربة نقل */ const j = Math.sin(v.t * 36) * (v.s > 4 ? 0.7 : 0);
      oval(g, x + 20, 3, 84, 6, '#0B101A33');
      rr(g, x - 54, -92 + j, 108, 74, 6, '#F4F7F9');
      rr(g, x - 54, -40 + j, 108, 22, 4, '#2F7FB5');
      poly(g, '#F4F7F9', x + 50, -86 + j, x + 76, -86 + j, x + 98, -54 + j, x + 98, -18 + j, x + 50, -18 + j);
      poly(g, '#7FB9DC', x + 58, -80 + j, x + 74, -80 + j, x + 90, -54 + j, x + 58, -54 + j);
      rr(g, x + 88, -38 + j, 12, 9, 2, '#FFF3C4');
      for (const w of [x - 28, x + 66]) {
        oval(g, w, -14, 15, 15, '#1D2127');
        oval(g, w, -14, 7, 7, '#A9B3BC');
        const a = x / 15;
        line(g, 2.5, '#59636E', w - Math.cos(a) * 6, -14 - Math.sin(a) * 6, w + Math.cos(a) * 6, -14 + Math.sin(a) * 6);
      }
      rr(g, x - 58, ey - 8 + j, 10, 14, 2, '#38424D');
    },
  },
  sun: {
    T: 4.2,
    sky: 1,
    bg: 1,
    men: (ok) => [['saeed', ok ? -10 : 12]],
    init(v, ok) {
      const m = v.m[0];
      m.helm = true;
      if (ok) {
        setPose(m, 'sitUp', 1);
        m.mood = 'calm';
      } else {
        setPose(m, 'mop', 1);
        m.mood = 'pain';
      }
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        if (v.t > 0.9)
          vOnce(v, 'd', () => {
            m.q.nx.t = 15;
            m.q.ny.t = -19;
            m.q.hd.t = -0.24;
            v.b = 1;
          });
        if (v.t > 2.5)
          vOnce(v, 'h', () => {
            m.mood = 'happy';
            m.q.nx.t = 17;
            m.q.ny.t = 18;
            m.q.hd.t = 0;
          });
        return;
      }
      if (!v.f.d) {
        const s = Math.sin(v.t * 4);
        m.q.nx.t = 24 + s * 7;
        m.q.lean.t = 0.3 + s * 0.1;
        if (Math.random() < dt * 9)
          vP(v, { k: 1, x: m.x - 14, y: -136, vx: -20 - Math.random() * 40, vy: -50, g: 420, r: 4, col: '#7FC0DE', l: 0.7 });
      }
      if (v.t > 2)
        vOnce(v, 'd', () => {
          vDizzy(m);
          vSnd(v, 'thud');
        });
    },
    draw(g, v, ok) {
      g.save();
      g.translate(76, -148);
      g.rotate(v.t * 0.35);
      for (let i = 0; i < 12; i++) {
        g.rotate(TAU / 12);
        poly(g, '#FFC21A', -5, -34, 5, -34, 0, -54 - Math.sin(v.t * 5 + i) * 4);
      }
      g.restore();
      oval(g, 76, -148, 30, 30, '#FFC21A');
      oval(g, 76, -148, 24, 24, '#FFE27A');
      if (ok) {
        line(g, 7, '#8A5A34', 26, 2, 26, -168);
        for (let i = 0; i < 6; i++) {
          g.fillStyle = i % 2 ? '#F4F1E6' : '#D8402F';
          g.beginPath();
          g.moveTo(26, -190);
          g.lineTo(-84 + i * 36.7, -140);
          g.quadraticCurveTo(-66 + i * 36.7, -130, -47 + i * 36.7, -140);
          g.closePath();
          g.fill();
        }
        oval(g, -14, 6, 96, 9, '#0B101A2E');
        rr(g, -120, -46, 34, 48, 5, '#2F7FB5');
        rr(g, -120, -46, 34, 12, 4, '#F4F7F9');
        rr(g, -110, -14, 8, 6, 2, '#D8402F');
      } else {
        poly(g, '#C09E5E', -150, 4, -40, 4, -70, -34, -110, -36);
      }
      vMen(g, v);
      const m = v.m[0],
        K = m.hn;
      if (K) {
        const x = m.x - K[2] * 1.04,
          y = K[3];
        if (ok) {
          g.save();
          g.translate(x, y);
          g.rotate(v.b && !v.f.h ? -1.9 : -0.1);
          rr(g, -5, -17, 11, 24, 3, '#BFE6F5');
          rr(g, -5, -8, 11, 15, 3, '#5FA8D8');
          rr(g, -3, -22, 7, 6, 2, '#2F7FB5');
          g.restore();
        } else if (!v.f.d) {
          line(g, 4.5, '#C69A62', x + 16, y - 34, x - 22, y + 26);
          poly(g, '#8D99A6', x - 32, y + 24, x - 14, y + 22, x - 20, y + 44, x - 34, y + 42);
        }
      }
    },
  },
  hand: {
    T: 4,
    bg: 2,
    men: [['mona', 54]],
    init(v, ok) {
      setPose(v.m[0], 'stoop', 1);
      v.m[0].mood = 'focus';
      v.k = 0;
    },
    step(v, dt, ok) {
      const m = v.m[0];
      if (ok) {
        v.k = smooth(clamp((v.t - 0.4) / 0.6, 0, 1));
        if (v.t > 0.5) vOnce(v, 'l', () => vSnd(v, 'wood'));
        if (v.t > 2.6) vHappy(m);
        return;
      }
      if (v.t > 0.3 && v.t < 1.5) {
        m.q.nx.t = 40;
        m.q.ny.t = 36;
      }
      if (v.t > 1.35)
        vOnce(v, 's', () => {
          vSnd(v, 'metal');
          vSnd(v, 'crack');
          vBits(v, -4, -60, 10, ['#FFD23F', '#fff']);
          m.hurt = 'hand';
          m.mood = 'pain';
          setPose(m, 'ouch');
          m.vz = 170;
          m.sx = 64;
          v.s = 1;
        });
      if (v.t > 1.75) m.sx = 0;
    },
    draw(g, v, ok) {
      const trap = (x, y, shut) => {
        box(g, x - 17, y - 5, 34, 5, '#C69A62');
        g.strokeStyle = '#59636E';
        g.lineWidth = 3;
        g.beginPath();
        if (shut) {
          g.moveTo(x - 15, y - 5);
          g.lineTo(x - 14, y - 12);
          g.lineTo(x + 1, y - 12);
        } else {
          g.arc(x - 2, y - 5, 13, Math.PI, Math.PI * 1.85);
        }
        g.stroke();
        poly(g, '#FFC21A', x + 3, y - 5, x + 14, y - 5, x + 14, y - 12);
      };
      vTable(g, -104, 116, 34);
      if (ok) {
        const k = v.k;
        box(g, -90, -86, 88, 52, '#8A6236');
        box(g, -85, -82, 78, 46, mixC('#1A1410', '#E9C48A', k));
        if (k > 0.3) trap(-46, -38, 0);
        if (k > 0.3) {
          g.globalAlpha = (k - 0.3) * 0.8;
          poly(g, '#FFE9A8', 6, -128, -84, -82, -8, -38, 14, -122);
          g.globalAlpha = 1;
        }
        g.save();
        g.translate(-90, -86);
        g.rotate(-k * 1.9);
        box(g, 0, -7, 90, 8, '#B98A54');
        g.restore();
      } else {
        carton(g, -90, -34, 88, 52, 1);
        oval(g, -20, -60, 17, 15, '#1A1410');
        g.strokeStyle = '#8A5E33';
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(-20, -60, 17, 15, 0, 0, TAU);
        g.stroke();
        txt(g, '؟', -62, -48, '800 30px ' + F1, '#5C3B1A');
        if (v.s) trap(24, 2, 1);
      }
      vMen(g, v);
      if (ok && v.t < 2.6) {
        const K = v.m[0].hn;
        if (K) {
          const x = 54 - K[2] * 0.94;
          g.save();
          g.translate(x, K[3]);
          g.rotate(0.42);
          rr(g, -20, -4, 22, 8, 3, '#1D2127');
          rr(g, -25, -6, 7, 12, 2, '#38424D');
          g.restore();
        }
      }
    },
  },
});
