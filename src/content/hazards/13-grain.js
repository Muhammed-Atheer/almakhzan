/* ========== 13: مخزن الحبوب ========== */
const wheat = (g, x0, x1, y, h, n = 40, sd = 3) => {
  g.fillStyle = '#E9C76A';
  g.beginPath();
  g.moveTo(x0, y);
  g.quadraticCurveTo(lerp(x0, x1, 0.25), y - h, lerp(x0, x1, 0.5), y - h);
  g.quadraticCurveTo(lerp(x0, x1, 0.76), y - h, x1, y);
  g.closePath();
  g.fill();
  g.fillStyle = '#D3AE4C';
  g.beginPath();
  g.moveTo(lerp(x0, x1, 0.55), y - h);
  g.quadraticCurveTo(lerp(x0, x1, 0.8), y - h * 0.9, x1, y);
  g.lineTo(lerp(x0, x1, 0.62), y);
  g.closePath();
  g.fill();
  const r = rnd(sd);
  for (let i = 0; i < n; i++) oval(g, lerp(x0, x1, 0.12 + r() * 0.76), y - r() * h * 0.7, 2.4, 1.2, r() < 0.5 ? '#B98F2E' : '#FFF0BE');
};
const catRun = (x, v) =>
  new Promise((r) => {
    cat.st = 'go';
    const t0 = clk;
    const f = () => {
      const dx = x - cat.x;
      if (Math.abs(dx) < 6) {
        cat.mv = 0;
        return 1;
      }
      cat.d = Math.sign(dx);
      cat.x += (cat.d * v) / 60;
      cat.tx = cat.x + cat.d * 2;
      cat.walk += v / 1500;
      return clk - t0 > 4;
    };
    until(f).then(() => {
      cat.tx = cat.x;
      r();
    });
  });
stage('grain', {
  load: 'sack',
  cat: [470, 14],
  crew: ['saeed', 'mona', 'karim', 'reda', 'walid', 'hasan', 'yaser', 'jaber', 'salwa'],
  glow: [],
  fine: [
    { at: [1078, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [450, -270], r: 60, t: 'صومعة مغلقة، وقمحها جاف.' },
  ],
  haz: {
    ratp: {
      k: 'tox',
      nh: 1,
      x: 252,
      tag: [62, -70],
      at: [0, -2],
      r: 52,
      w: 9,
      who: 'saeed',
      near: 'بجوار مخرج الطوارئ',
      t: 'سم فئران مكشوف',
      cue: 'في طبق على الأرض، بجوار القمح.',
      safe: 'السم داخل علبة مقفلة لا يفتحها إلا الفأر.',
      fix: [
        ['ضعه في علبة طعم مقفلة', 3, 3, 'lock'],
        ['ارفعه فوق الأكياس', 2, 2, 'up'],
        ['اكتب عليه: سم', 1, 1, 'note'],
      ],
      out: [
        'شم القط العلبة المقفلة، ومشى.',
        'نظر القط إلى أعلى، ولم يصل إليه.',
        'هرب القط قبل أن يلعق السم.',
        'لعق القط السم، ونقله سعيد إلى الطبيب البيطري، وشفي.',
      ],
      wk: { 2: 'القط لا يقرأ.' },
      ev: [
        async (h, d) => {
          const w = place(crew.saeed, d.x + 280);
          look(d.x + 30, 1.42, -66);
          stand(d.x - 66);
          w.prop = PROP('clip');
          w.arms = 'clip';
          w.mood = 'down';
          cat.x = cat.tx = Math.min(cat.x, d.x + 210);
          cat.y = 26;
          cat.st = 'go';
          cat.d = -1;
          go(w, d.x + 136, 120, 'clip');
          await catRun(d.x + 34, 92);
          cat.d = -1;
          if (h.lv >= 2) {
            const st = h.lv === 3;
            cat.st = 'sit';
            await wait(0.35);
            cat.paw = 1;
            await wait(0.35);
            cat.paw = 0;
            if (!st) {
              snd.tick();
            }
            good(d.x + (st ? 0 : -28), st ? -4 : -70, 40);
            result('ratp', st ? 'strong' : 'medium');
            await wait(0.8);
            cat.st = 'go';
            catRun(d.x + 300, 70);
            w.arms = null;
            w.prop = null;
            leave(w, d.x + 340, 130);
            await wait(0.6);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x + 4, 4],
            rr: 56,
            word: 'القط!',
            f: (dt, k) => {
              cat.paw = 0.5 + 0.5 * Math.sin(clk * 7);
              cat.x = cat.tx = d.x + 34 - k * 8;
            },
          });
          cat.paw = 0;
          if (R === 'save') {
            cat.y = 22;
            snd.pop();
            w.arms = null;
            w.prop = null;
            w.mood = 'shock';
            setPose(w, 'shock');
            await catRun(d.x + 300, 330);
            result('ratp', 'save');
            await wait(0.7);
            w.mood = 'calm';
            setPose(w, 'idle');
            await go(w, d.x + 50, 170);
            setPose(w, 'crouch');
            h.st = 'strong';
            h.fix = null;
            await anim(0.4, (k) => (h.k = k));
            await wait(0.2);
            setPose(w, 'idle');
            leave(w, d.x + 340, 150);
            await wait(0.3);
          } else {
            cat.st = 'sit';
            snd.tick();
            await wait(0.25);
            snd.tick();
            await wait(0.3);
            cat.st = 'sleep';
            h.e = 1;
            ring(cat.x, cat.y - 10, 44, '#C9D24A', 0.6, 5);
            snd.thud();
            w.arms = null;
            w.prop = null;
            w.mood = 'shock';
            setPose(w, 'shock');
            await wait(0.3);
            await go(w, d.x + 66, 280);
            w.d = -1;
            setPose(w, 'crouch');
            w.mood = 'sad';
            result('ratp', 'hit');
            await wait(1.7);
            h.e = 0;
          }
        },
        {},
      ],
      W: { 2: ['note', 4, -44, 'سم', { fs: 15, w: 36, h: 24, col: '#C23B2C' }] },
      F: { 0: { dx: 50, p: 'crouch', s: 'wood' }, 1: { dx: -60, fc: 1, p: 'reach', s: 'wood' } },
      A(g, { s, m, h }) {
        for (const [x, y, i] of [
          [-66, 6, 0],
          [-62, -11, 1],
          [-68, -28, 2],
        ])
          sack(g, x, y, 48, i);
        const k = ease(s),
          px = lerp(8, -40, m),
          py = lerp(18, -43, m) - Math.sin(m * Math.PI) * 24;
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(px, py);
          oval(g, 0, 4, 28, 5, '#0B101A33');
          poly(g, '#B9C4CC', -24, -3, 24, -3, 17, 6, -17, 6);
          oval(g, 0, -3, 24, 5.5, '#DDE6EA');
          for (let i = 0; i < 16; i++) oval(g, -15 + ((i * 7) % 31), -4 - ((i * 5) % 3), 2.6, 1.9, i % 3 ? '#C8506A' : '#5FAE6A');
          g.restore();
          if (m < 0.5) {
            g.save();
            g.globalAlpha = 1 - k;
            g.translate(44, 16);
            g.rotate(1.48);
            rr(g, -13, -32, 26, 32, 2, '#F2C119');
            box(g, -13, -32, 26, 8, '#20242B');
            txt(g, 'سم', 0, -10, '800 13px ' + F1, '#20242B');
            g.restore();
          }
        }
        if (s > 0.3 || !h.on) {
          const q = h.on ? out3((s - 0.3) / 0.7) : 1;
          g.save();
          g.globalAlpha = clamp(q * 2, 0, 1);
          g.translate(8, 20);
          rr(g, -32, -22, 64, 24, 4, '#20262E');
          rr(g, -32, -22, 64, 7, 4, '#3E4853');
          oval(g, -22, -5, 6, 6, '#0B0E12');
          txt(g, 'سم فئران', 6, -4, '800 9.500px ' + F1, '#F2C119');
          rr(g, 22, -15, 8, 8, 2, '#F2C119');
          g.restore();
        }
      },
    },
    wetg: {
      k: 'gas',
      x: 718,
      tag: [-66, -120],
      at: [0, -176],
      r: 62,
      w: 10,
      who: 'mona',
      near: 'عند الصومعة الثانية',
      cz: 1.3,
      cy: -130,
      t: 'قمح مبلول يسخن داخل الصومعة',
      cue: 'يتخمر، ويخرج منه غاز يطرد الهواء.',
      safe: 'حرارة القمح 22، وفتحة الصومعة مغلقة.',
      fix: [
        ['أفرغ القمح المبلول وجففه', 9, 3, 'out'],
        ['شغل تهوية الصومعة', 4, 2, 'fan'],
        ['اكتب: لا تفتحها', 1, 1, 'note'],
      ],
      out: [
        'القمح جاف، ولا غاز في الصومعة.',
        'سحبت التهوية الغاز قبل أن تفتحها منى.',
        'أبعدت منى رأسها، وتنفست هواء نظيفا.',
        'فتحت منى الصومعة، وتنفست الغاز، فسقطت.',
      ],
      wk: { 2: 'فتحتها لحظة واحدة لترى سبب الرائحة.' },
      ev: ['gas', { dx: 36, gx: 0, gy: -168, gw: 70, gh: 60, col: '#E3D8BC', n: 20, vy: 10, pose: 'up', f: 0 }],
      W: { 1: ['fan', 66, -330, '', { r: 26 }], 2: ['note', 58, -206, 'لا تفتحها', { fs: 11, w: 54, h: 22 }] },
      F: { 0: { dx: 58, p: 'pull', s: 'metal' }, 1: { z: 170, x: 44, s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' ? [718, -176, 42, 0.24 + Math.sin(clk * 2) * 0.05, '255,150,70'] : null),
      A(g, { s, m, h }) {
        rr(g, -30, -204, 60, 56, 5, '#59636E');
        rr(g, -26, -200, 52, 48, 4, h.on && s < 0.5 ? '#6A4C2A' : '#B9C4CC');
        if (s < 0.5 && h.on) {
          rr(g, -26, -200, 52, 48, 4, '#3A2A18');
          wheat(g, -26, 26, -153, 24, 18, 5);
          g.save();
          g.translate(-26, -152);
          g.transform(1, 0, -0.1, 1, 0, 0);
          poly(g, '#C9D3DA', -4, -48, -22, -40, -22, 8, -4, 0);
          poly(g, '#8D99A6', -4, -48, -7, -47, -7, 1, -4, 0);
          g.restore();
          if (m < 0.5)
            for (let i = 0; i < 4; i++) {
              const t = (clk * 0.35 + i * 0.25) % 1;
              oval(g, -14 + i * 9 + Math.sin(clk + i) * 5, -196 - t * 54, 6 + t * 13, 5 + t * 10, `rgba(227,216,188,${0.5 * (1 - t)})`);
            }
        } else {
          rr(g, -22, -196, 44, 40, 3, '#D3DCE3');
          rr(g, 8, -182, 10, 14, 2, '#38424D');
        }
        const q = s > 0.5 || !h.on;
        rr(g, -82, -226, 36, 52, 4, '#20262E');
        rr(g, -77, -221, 26, 22, 2, q ? '#5ED19A' : '#FF7A4A');
        txt(g, q ? '22' : '61', -64, -204.5, '800 15px ' + F1, '#14181D');
        for (let i = 0; i < 3; i++) oval(g, -73 + i * 9, -188, 2.6, 2.6, i === (q ? 0 : 2) ? (q ? '#5ED19A' : '#FF5A3C') : '#3E4853');
      },
    },
    auger: {
      k: 'cut',
      x: 952,
      tag: [-72, -20],
      at: [0, 42],
      r: 58,
      w: 9,
      who: 'karim',
      near: 'بعد الصومعة الثانية',
      t: 'بريمة حبوب مكشوفة في الأرض',
      cue: 'تدور ببطء، وتسحب ما يدخلها.',
      safe: 'البريمة تحت غطاء حديد.',
      fix: [
        ['أوقفها وركب غطاء حديد', 7, 3, 'cover'],
        ['ضع حولها سورا', 4, 2, 'rail'],
        ['اكتب: انتبه لقدمك', 1, 1, 'note'],
      ],
      out: ['مر كريم فوق غطاء الحديد.', 'دار كريم حول السور.', 'وقف كريم، وطرف حذائه فوق البريمة.', 'سحبت البريمة حذاء كريم، وجرحت قدمه.'],
      wk: { 2: 'كان الكيس يحجب عنه الأرض والورقة.' },
      ev: [
        'walk',
        {
          p: 'sack',
          hit: 'step',
          hx: 52,
          y: 44,
          on: () => {
            burst(980, 44, 8, ['#3A3028', '#E9C76A'], 180, 5);
          },
        },
      ],
      W: { 1: ['rail', 0, WALK + 34, '', { w: 196, h: 56, front: 1 }], 2: ['note', 62, -40, 'انتبه|لقدمك', { fs: 11 }] },
      F: { 0: { dx: 96, p: 'crouch', s: 'metal', e: 'thud' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        if (s < 1) {
          poly(g, '#59636E', -92, 66, -80, 26, 80, 26, 94, 66);
          poly(g, '#15181C', -84, 62, -74, 30, 74, 30, 86, 62);
          g.save();
          g.beginPath();
          g.moveTo(-84, 62);
          g.lineTo(-74, 30);
          g.lineTo(74, 30);
          g.lineTo(86, 62);
          g.closePath();
          g.clip();
          for (let i = 0; i < 30; i++) oval(g, -80 + ((i * 37 + clk * 26 * (h.on ? 1 : 0)) % 160), 36 + ((i * 13) % 24), 3, 1.5, '#C9A23A');
          const t = h.on && s < 0.3 ? (clk * 34) % 26 : 0;
          box(g, -90, 43, 180, 5, '#8D99A6');
          for (let x = -104 + t; x < 104; x += 26) {
            g.strokeStyle = '#C9D3DA';
            g.lineWidth = 6;
            g.beginPath();
            g.ellipse(x, 46, 7, 17, 0.35, -1.5, 1.7);
            g.stroke();
            g.strokeStyle = '#7E8A96';
            g.lineWidth = 5;
            g.beginPath();
            g.ellipse(x, 46, 7, 17, 0.35, 1.7, 4.7);
            g.stroke();
          }
          g.restore();
          if (m < 0.5 && s < 0.2) {
            g.strokeStyle = '#FF6A58';
            g.lineWidth = 2.2;
            g.setLineDash([6, 6]);
            g.lineDashOffset = -clk * 22;
            poly(g, null, -92, 66, -80, 26, 80, 26, 94, 66);
            g.stroke();
            g.setLineDash([]);
          }
        }
        if (s > 0) {
          g.save();
          g.globalAlpha = clamp(s * 3, 0, 1);
          OV.plate(g, 0, 46, s, '', { w: 178 });
          g.restore();
        }
      },
    },
    pit: {
      k: 'gas',
      x: 1274,
      tag: [-136, -128],
      at: [0, -66],
      r: 66,
      w: 11,
      who: 'reda',
      near: 'بعد الطفاية',
      cz: 1.22,
      cy: -110,
      t: 'فتحة قمح بلا شبك',
      cue: 'ينزل القمح من أسفلها، ويسحب من يقف فوقه.',
      safe: 'فوق الفتحة شبك حديد.',
      fix: [
        ['أوقف السحب وركب شبكا', 8, 3, 'net'],
        ['علق حبل أمان فوقها', 4, 2, 'rope'],
        ['اكتب: لا تمش على القمح', 1, 1, 'note'],
      ],
      out: [
        'وقف رضا فوق الشبك، ولم ينزل.',
        'نزل القمح تحت رضا، وشده الحبل.',
        'قفز رضا قبل أن يسحبه القمح.',
        'سحب القمح رضا حتى صدره، وأخرجه زملاؤه بصعوبة.',
      ],
      wk: { 2: 'وقف فوقه لحظة ليحرك كتلة متماسكة.' },
      ev: [
        async (h, d) => {
          const top = -66,
            w = place(crew.reda, d.x + 310);
          look(d.x + 4, 1.18, -118);
          stand(d.x - 176);
          w.mood = 'focus';
          const on = async (X, Z, T, y) => {
            const x0 = w.x,
              z0 = w.z,
              y0 = w.y;
            setPose(w, 'climb');
            await anim(T, (k) => {
              w.x = w.tx = lerp(x0, X, k);
              w.y = lerp(y0, y, k);
              w.z = lerp(z0, Z, ease(k)) + Math.sin(k * Math.PI) * 16;
            });
          };
          await go(w, d.x + 176, 160);
          w.d = -1;
          await on(d.x + 40, 74, 0.55, 8);
          w.cut = undefined;
          const flow = (n) => (dt) => {
            h.a += dt * n;
          };
          if (h.lv === 3) {
            setPose(w, 'mop');
            w.prop = MOP;
            await wait(0.5);
            result('pit', 'strong');
            await wait(0.7);
            w.prop = null;
            w.d = 1;
            await on(d.x + 176, 0, 0.5, WALK);
            leave(w, d.x + 360, 150);
            await wait(0.3);
            return;
          }
          h.tk = flow(1);
          w.cut = top + 2;
          setPose(w, 'mop');
          w.prop = MOP;
          await wait(0.3);
          if (h.lv === 2) {
            await anim(0.7, (k) => (w.z = 74 - 20 * k));
            w.prop = null;
            w.mood = 'shock';
            setPose(w, 'up');
            w.q.nx.t = 2;
            h.e = 1;
            good(d.x + 40, -150, 50);
            await wait(0.4);
            result('pit', 'medium');
            await anim(0.6, (k) => (w.z = 54 + 22 * k));
            h.tk = null;
            w.mood = 'calm';
            await wait(0.4);
            w.cut = undefined;
            h.e = 0;
            w.d = 1;
            await on(d.x + 176, 0, 0.5, WALK);
            leave(w, d.x + 360, 150);
            await wait(0.3);
            return;
          }
          w.prop = null;
          let q = 0;
          const R = await danger({
            m: w,
            T: 1.7,
            p: () => [d.x + 40, top - 10],
            rr: 74,
            word: 'اخرج!',
            f: (dt, k) => {
              w.z = 74 - 40 * k;
              w.mood = 'shock';
              setPose(w, k > 0.35 ? 'up' : 'shock');
              w.x = w.tx = d.x + 40 + Math.sin(clk * 12) * 2.2;
              q -= dt;
              if (q < 0) {
                q = 0.12;
                noise(0.12, 0.1, { f: 1600, q: 1 });
              }
              h.a += dt * 2 * k;
            },
          });
          if (R === 'save') {
            h.tk = null;
            w.cut = undefined;
            burst(d.x + 40, top, 14, ['#E9C76A', '#B98F2E'], 200, 5);
            w.d = 1;
            await on(d.x + 182, 0, 0.46, WALK);
            snd.step(0.2);
            w.d = -1;
            setPose(w, 'shock');
            result('pit', 'save');
            await wait(1.05);
            w.mood = 'calm';
            leave(w, d.x + 360, 150);
            await wait(0.35);
          } else {
            const z0 = w.z;
            setPose(w, 'up');
            await anim(0.7, (k) => {
              w.z = lerp(z0, -34, ease(k));
              h.a += 0.03;
            });
            h.tk = null;
            snd.thud();
            boom(0.8);
            w.mood = 'pain';
            w.stars = 2.6;
            await wait(0.25);
            result('pit', 'hit');
            const b = place(crew.jaber, d.x + 330);
            b.mood = 'shock';
            await go(b, d.x + 176, 330);
            b.d = -1;
            setPose(b, 'pull');
            await wait(0.5);
            w.hurt = 'sick';
            await anim(0.8, (k) => (w.z = lerp(-34, 8, ease(k))));
            await wait(0.4);
          }
        },
        {},
      ],
      W: { 2: ['note', 92, -112, 'لا تمش|على القمح', { fs: 10.5, w: 54 }] },
      F: { 0: { dx: 178, fc: -1, p: 'reach', s: 'metal' }, 1: { dx: 178, fc: -1, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 0, 6, 170, 7, '#0B101A44');
        box(g, -150, -52, 300, 54, '#4A4F55');
        wheat(g, -142, 142, -46, 38, 60, 11);
        if (s < 0.5 && h.on) {
          const a = (clk * 0.6 + h.a) % 1;
          g.strokeStyle = '#A87C24';
          g.lineWidth = 2.4;
          for (let i = 0; i < 4; i++) {
            const t = (a + i * 0.25) % 1,
              r = 1 - t;
            g.globalAlpha = 0.75 * Math.sin(t * Math.PI);
            g.beginPath();
            g.ellipse(40, -68 + t * 7, 62 * r + 5, 12 * r + 1.5, 0, 0, TAU);
            g.stroke();
          }
          g.globalAlpha = 1;
          oval(g, 40, -62, 9, 3, '#8A641A');
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          box(g, -20, -474, 120, 8, '#59636E');
          rr(g, 30, -468, 20, 16, 3, '#F2C119');
          line(g, 4, '#F26B21', 40, -452, 40, lerp(-452, h.e ? -150 : -124, q));
          oval(g, 40, h.e ? -150 : -120, 7, 9, h.e ? '#F26B2100' : '#38424D');
          g.restore();
        }
      },
      B(g, { s, h }) {
        poly(g, '#6E7883', -156, -50, 156, -50, 150, WALK * 0.35, -150, WALK * 0.35);
        box(g, -158, -54, 316, 7, '#A9B3BC');
        box(g, -158, -54, 316, 2.5, '#DDE6EA');
        for (let i = 0; i < 7; i++) box(g, -132 + i * 44, -44, 4, 52, '#59636E');
        rr(g, -34, -34, 68, 26, 3, '#F2C119');
        txt(g, 'قمح', 0, -15, '800 17px ' + F1, '#20242B');
        if (s > 0) {
          const q = out3(s);
          g.save();
          g.globalAlpha = clamp(s * 2, 0, 1);
          g.translate(0, (1 - q) * -40);
          poly(g, '#59636E00', -150, -58, 150, -58, 132, -76, -132, -76);
          g.strokeStyle = '#4A5560';
          g.lineWidth = 3;
          for (let i = 0; i <= 15; i++) {
            const u = i / 15;
            g.beginPath();
            g.moveTo(lerp(-154, 154, u), -56);
            g.lineTo(lerp(-134, 134, u), -76);
            g.stroke();
          }
          g.lineWidth = 5;
          g.strokeStyle = '#7E8A96';
          for (const [a, y] of [
            [154, -56],
            [144, -66],
            [134, -76],
          ]) {
            g.beginPath();
            g.moveTo(-a, y);
            g.lineTo(a, y);
            g.stroke();
          }
          g.restore();
        }
      },
    },
    dustl: {
      k: 'boom',
      x: 1532,
      tag: [58, -250],
      at: [0, -236],
      r: 62,
      w: 11,
      who: 'walid',
      near: 'بعد فتحة القمح',
      cz: 1.2,
      cy: -150,
      t: 'غبار قمح حول لمبة مكشوفة',
      cue: 'الغبار المعلق في الهواء ينفجر كالغاز.',
      safe: 'الهواء نظيف، واللمبة داخل غطاء محكم.',
      fix: [
        ['اشفط الغبار وركب لمبة محكمة', 8, 3, 'fan'],
        ['أطفئ اللمبة حتى يهبط الغبار', 3, 2, 'lamp'],
        ['اكتب: ممنوع التدخين', 1, 1, 'note'],
      ],
      out: [
        'الهواء نظيف، واللمبة محكمة.',
        'تحرك الغبار، ولا شيء يشعله.',
        'ابتعد وليد قبل أن يشتعل الغبار.',
        'اشتعل الغبار في لحظة، ودفع الانفجار وليد.',
      ],
      wk: { 2: 'لم يدخن أحد. حرارة اللمبة تكفي.' },
      ev: [
        'blast',
        {
          dx: 40,
          px: 0,
          y: -214,
          R: 420,
          pose: 'mop',
          cols: ['#FF8A3A', '#FFC21A', '#E9C76A'],
          rr: 74,
          start: 0,
          f: (h, dt, k) => {
            if (Math.random() < dt * 34) haze(1532, -40 - k * 150, '#E9CF8E', { w: 130, h: 40, r: 13, vy: -60 });
          },
          on: (h) => {
            h.burst = 1;
            flash(1532, -150, 460, '255,170,80', 0.5);
          },
          mid: async (w, h) => {
            for (let i = 0; i < 10; i++) {
              haze(1532, -40, '#E9CF8E', { w: 120, h: 30, r: 12, vy: -40 });
              await wait(0.06);
            }
            good(1532, -230, 50);
            await wait(0.2);
          },
        },
      ],
      W: { 2: ['note', -60, -128, 'ممنوع|التدخين', { fs: 11.5 }] },
      F: { 0: { z: 96, x: 44, s: 'metal' }, 1: { dx: 62, p: 'reach', s: 'wood' } },
      gl: (h) => ((h.on && (h.st === 'strong' || h.st === 'medium')) || h.burst ? null : [1532, -232, 86, 0.66, '255,206,110']),
      A(g, { s, m, h }) {
        const k = ease(s),
          lit = !h.burst && m < 0.5;
        line(g, 3.5, '#20242B', 0, -474, 0, -262);
        if (h.on && s < 0.5) {
          rr(g, -6, -266, 12, 16, 3, '#38424D');
          if (!h.burst) {
            oval(g, 0, -240, 11, 13, lit ? '#FFF0B8' : '#8D99A6');
            if (lit)
              radial(g, 0, -240, 46, [
                [0, 'rgba(255,220,130,.75)'],
                [1, 'rgba(255,200,90,0)'],
              ]);
            line(g, 1.5, lit ? '#FF9A3A' : '#59636E', -4, -240, -1, -246, 2, -240, 5, -246);
          } else poly(g, '#8D99A6', -6, -250, 6, -250, 2, -240, -3, -243);
        } else {
          poly(g, '#38424D', -10, -266, 10, -266, 20, -246, -20, -246);
          rr(g, -17, -246, 34, 24, 8, '#FFF0B8');
          g.strokeStyle = '#38424D';
          g.lineWidth = 2.5;
          for (const x of [-8, 0, 8]) {
            g.beginPath();
            g.moveTo(x, -246);
            g.lineTo(x, -222);
            g.stroke();
          }
          rr(g, -19, -224, 38, 5, 2, '#38424D');
          radial(g, 0, -232, 44, [
            [0, 'rgba(255,220,130,.5)'],
            [1, 'rgba(255,200,90,0)'],
          ]);
        }
        if (h.on && k < 1 && !h.burst) {
          g.save();
          g.globalAlpha = (1 - k) * (1 - m * 0.7);
          for (let i = 0; i < 9; i++) {
            const a = i * 2.399 + clk * 0.12,
              r = 22 + i * 7;
            oval(g, Math.cos(a) * r * 1.1, -222 + m * 110 + Math.sin(a) * r * 0.62, 26, 17, 'rgba(233,207,142,.20)');
          }
          for (let i = 0; i < 34; i++) {
            const a = i * 1.7 + clk * 0.25,
              r = 14 + ((i * 13) % 72);
            oval(g, Math.cos(a) * r * 1.2, -216 + m * 120 + Math.sin(a * 1.3) * r * 0.8, 1.7, 1.3, '#FFE9B0');
          }
          g.restore();
        }
        if (k < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          wheat(g, -74, -14, 12, 13, 12, 4);
          wheat(g, 10, 82, 13, 16, 14, 8);
          g.restore();
        }
        if (s > 0.4 && h.on) {
          g.save();
          g.globalAlpha = clamp((s - 0.4) * 2, 0, 1);
          line(g, 13, '#59636E', 46, -474, 46, -292);
          poly(g, '#38424D', 34, -292, 58, -292, 68, -272, 24, -272);
          g.restore();
        }
      },
    },
    sacks: {
      k: 'fall',
      x: 1668,
      tag: [-72, -150],
      at: [12, -120],
      r: 66,
      w: 9,
      who: 'hasan',
      near: 'قبل الصومعة الأخيرة',
      cz: 1.23,
      t: 'جبل أكياس مائل',
      cue: 'قاعدته ضيقة، ووزن كل كيس 50 كيلو.',
      safe: 'الأكياس على منصات، وارتفاعها متر ونصف.',
      fix: [
        ['أعد رصها على منصات', 10, 3, 'down'],
        ['اربطها بشبكة قوية', 4, 2, 'net'],
        ['اكتب: خذ من الأعلى', 1, 1, 'note'],
      ],
      out: [
        'أخذ حسن كيسا، والباقي في مكانه.',
        'تحركت الأكياس، وأمسكتها الشبكة.',
        'ابتعد حسن، وانهار الجبل كله.',
        'انهارت الأكياس على ساقي حسن.',
      ],
      wk: { 2: 'لم يلمسها أحد. مالت وحدها.' },
      ev: [
        'topple',
        {
          dir: 1,
          wx: 92,
          len: 136,
          fc: -1,
          pose: 'reach',
          mx: 26,
          my: -130,
          s: 'wood',
          tf: 0.36,
          n: 24,
          cols: ['#E9D3A8', '#C9A878', '#E9C76A'],
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 6; i++) dust(1700 + i * 22, WALK, 5);
          },
        },
      ],
      W: { 2: ['note', -6, -206, 'خذ من|الأعلى', { fs: 12 }] },
      F: { 0: { dx: 86, p: 'reach', s: 'wood', r: 0.2 }, 1: { dx: 84, p: 'reach', s: 'card' } },
      A(g, { s, m, h }) {
        const k = ease(s);
        oval(g, 6, 8, 72, 6, '#0B101A44');
        if (h.burst) {
          [
            [-44, 6, 0],
            [2, 8, 1],
            [46, 10, 2],
            [92, 14, 0],
            [134, 20, 1],
            [18, -10, 2],
            [66, -8, 1],
            [110, 2, 0],
            [40, -26, 0],
            [88, -20, 2],
            [150, 34, 2],
            [60, 36, 1],
          ].forEach(([x, y, i], j) => {
            g.save();
            g.translate(x, y);
            g.rotate((((j * 7) % 5) - 2) * 0.1);
            sack(g, -24, 0, 50, i);
            g.restore();
          });
          return;
        }
        if (s > 0.5 || !h.on) {
          const q = h.on ? (s - 0.5) * 2 : 1;
          g.save();
          g.globalAlpha = q;
          pallet(g, -66, 4, 134);
          for (let r = 0; r < 5; r++)
            for (let i = 0; i < 3 - (r > 3 ? 1 : 0); i++) sack(g, -68 + i * 45 + (r % 2) * 3 + (r > 3 ? 20 : 0), -11 - r * 17, 46, r + i);
          g.restore();
          if (h.on && q < 1);
          else return;
        }
        g.save();
        g.globalAlpha = 1 - clamp((s - 0.3) * 3, 0, 1);
        const a = h.a,
          N = 11;
        for (let r = 0; r < N; r++) {
          const u = r / N,
            ln = (u * u * 30 + a * u * 150) * (1 - m * 0.5),
            dy = a * u * u * 96,
            n = r < 2 ? 1 : r < 8 ? 2 : r < 10 ? 2 : 1;
          for (let i = 0; i < n; i++) {
            g.save();
            g.translate(-n * 23 + i * 46 + ln + (((r * 7) % 5) - 2) * 2, 6 - r * 17 + dy);
            g.rotate(u * 0.05 + a * u * 0.9);
            sack(g, 0, 0, 48, (r + i * 2) % 3);
            g.restore();
          }
        }
        if (m > 0) {
          const q = out3(m);
          g.globalAlpha *= clamp(m * 2, 0, 1);
          g.strokeStyle = '#F26B21';
          g.lineWidth = 2.2;
          for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            g.beginPath();
            g.moveTo(-58 + u * 116, 8);
            g.quadraticCurveTo(-60 + u * 128, -90, -46 + u * 124, lerp(8, -186, q));
            g.stroke();
          }
          for (let j = 0; j <= 8; j++) {
            const y = lerp(8, -186, (j / 8) * q);
            g.beginPath();
            g.moveTo(-58 + j * 1.5, y);
            g.lineTo(58 + j * 2.5, y);
            g.stroke();
          }
        }
        g.restore();
      },
    },
    silad: {
      k: 'fall',
      x: 2008,
      tag: [84, -190],
      at: [6, -190],
      r: 62,
      w: 9,
      who: 'yaser',
      near: 'على جانب الصومعة الأخيرة',
      cz: 1.18,
      cy: -176,
      t: 'سلم صومعة بلا قفص أمان',
      cue: 'ارتفاعه 9 أمتار، وعلى درجاته حبوب.',
      safe: 'حول السلم قفص يمنع السقوط.',
      fix: [
        ['نظفه وركب حوله قفصا', 9, 3, 'guard'],
        ['علق حزام أمان بخطاف', 4, 2, 'hook'],
        ['اكتب: تمسك جيدا', 1, 1, 'note'],
      ],
      out: [
        'صعد ياسر داخل القفص، ونزل.',
        'انزلقت قدم ياسر، وأمسكه الحزام.',
        'نزل ياسر قبل أن تنزلق قدمه.',
        'انزلقت قدم ياسر، وسقط من السلم.',
      ],
      wk: { 2: 'تمسك بيد واحدة، وفي الأخرى عينة قمح.' },
      ev: [
        'climb',
        {
          x0: 30,
          sl: 0,
          zf: 126,
          zm: 176,
          px: 12,
          y: -120,
          cy: -176,
          z: 1.12,
          p: 'sack',
          at: 60,
          fx: 52,
          hurt: 'leg',
          f: (h, dt) => {
            if (Math.random() < dt * 12)
              fx.push({
                k: 'bit',
                x: 2022,
                y: -110 - Math.random() * 40,
                vx: (Math.random() - 0.3) * 60,
                vy: 20,
                g: 500,
                r: 3,
                a: 0,
                va: 3,
                col: '#E9C76A',
                l: 0.7,
                L: 0.8,
              });
          },
          on: (h) => burst(2020, -118, 12, ['#E9C76A', '#B98F2E'], 180, 4),
          mid: async (w, h) => {
            w.mood = 'shock';
            snd.slip();
            const z = w.z;
            await anim(0.16, (k) => (w.z = z - 26 * k));
            setPose(w, 'hang');
            good(2036, -w.z - 96, 48);
            await anim(0.5, (k) => (w.x = w.tx = 2038 + Math.sin(k * 9) * 6 * (1 - k)));
            await wait(0.2);
            w.mood = 'calm';
            setPose(w, 'climb');
            await anim(0.25, (k) => (w.z = z - 26 + 26 * k));
          },
        },
      ],
      W: { 2: ['note', 54, -108, 'تمسك|جيدا', { fs: 12 }] },
      F: { 0: { z: 150, x: 40, s: 'metal' }, 1: { z: 120, x: 40, s: 'metal' } },
      A(g, { s, m, h }) {
        for (const x of [2, 24]) box(g, x, -452, 4, 462, '#8D99A6');
        box(g, 2, -452, 1.5, 462, '#DDE6EA');
        for (let i = 0; i < 24; i++) {
          box(g, 2, -440 + i * 19, 26, 3.5, '#C9D3DA');
          if (s < 0.5 && h.on && i % 2 === 0 && i > 4) for (let j = 0; j < 4; j++) oval(g, 6 + j * 6, -441 + i * 19, 2.2, 1.2, '#E9C76A');
        }
        for (const y of [-420, -300, -180, -60]) box(g, -12, y, 16, 5, '#59636E');
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          line(g, 3, '#F26B21', 32, -452, 32, lerp(-452, -20, q));
          rr(g, 25, -460, 14, 12, 3, '#38424D');
          rr(g, 26, -170 * q, 12, 18, 3, '#F26B21');
          g.restore();
        }
      },
      B(g, { s }) {
        if (s <= 0) return;
        const q = out3(s);
        g.save();
        g.globalAlpha = clamp(s * 2, 0, 1);
        g.strokeStyle = '#F2C119';
        g.lineWidth = 4;
        for (let i = 0; i < 7; i++) {
          const y = lerp(-446, -446 + i * 52, q);
          g.beginPath();
          g.moveTo(26, y);
          g.quadraticCurveTo(66, y + 2, 64, y + 16);
          g.stroke();
        }
        for (const x of [48, 64]) {
          g.beginPath();
          g.moveTo(x, -438);
          g.lineTo(x, lerp(-438, -118, q));
          g.stroke();
        }
        g.restore();
      },
    },
    dockt: {
      k: 'crash',
      x: 2310,
      tag: [-150, -86],
      at: [-104, 14],
      r: 66,
      w: 9,
      who: 'jaber',
      near: 'قبل باب المخزن',
      cz: 1.15,
      t: 'شاحنة واقفة بلا مصدات',
      cue: 'الأرض مائلة، والفرامل وحدها لا تكفي.',
      safe: 'أمام العجلات مصدات.',
      fix: [
        ['ضع مصدتين تحت العجلات', 3, 3, 'wedge'],
        ['ركب خلفها حاجزا ثابتا', 5, 2, 'wall'],
        ['اكتب: شد الفرامل', 1, 1, 'note'],
      ],
      out: [
        'الشاحنة ثابتة، وجابر يعمل خلفها.',
        'تحركت الشاحنة شبرا، وأوقفها الحاجز.',
        'قفز جابر جانبا، ومرت الشاحنة.',
        'تحركت الشاحنة وحدها، ودفعت جابر.',
      ],
      wk: { 2: 'شد السائق الفرامل، ثم ارتخت وحدها.' },
      ev: [
        'roll',
        {
          dir: -1,
          R: 140,
          far: 272,
          z: 1.08,
          cy: -100,
          p: 'clip',
          pose: 'clip',
          v: 120,
          acc: 86,
          end: 44,
          at: 112,
          mid: async (w, h) => {
            await anim(0.6, (k) => (h.px = -16 * Math.min(1, k * 1.5)));
            snd.thud();
            boom(0.4);
            good(2154, 0, 54);
            await wait(0.2);
            anim(0.4, (k) => (h.px = -16 * (1 - k)));
          },
        },
      ],
      W: { 2: ['note', -40, -26, 'شد|الفرامل', { fs: 11 }] },
      F: { 0: { dx: -190, fc: 1, p: 'crouch', s: 'wood' }, 1: { dx: -206, fc: 1, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        g.save();
        g.translate(h.px, 0);
        lorry(g, 0, {
          c: ['#2F6B8F', '#5A95B8', '#214E6B'],
          t: ['#9A6638', '#C58F58', '#6E4522', '#4A2F18'],
          roll: h.px,
          top: (g) => {
            for (let r = 0; r < 2; r++) for (let i = 0; i < 3 - r; i++) sack(g, 2 + i * 44 + r * 20, -54 - r * 17, 46, r + i);
          },
        });
        g.restore();
        if (s > 0) {
          const q = out3(s);
          g.globalAlpha = clamp(s * 2, 0, 1);
          for (const x of [-128, -20]) {
            const X = x - (1 - q) * 24 * (x < -60 ? 1 : -1);
            if (x < -60) {
              poly(g, '#F2C119', X - 26, WALK + 1, X + 4, WALK + 1, X + 4, WALK - 22);
              poly(g, '#B98500', X - 14, WALK - 1, X + 1, WALK - 1, X + 1, WALK - 13);
            } else {
              poly(g, '#F2C119', X - 6, WALK + 1, X + 24, WALK + 1, X - 6, WALK - 22);
              poly(g, '#B98500', X - 3, WALK - 1, X + 12, WALK - 1, X - 3, WALK - 13);
            }
          }
          g.globalAlpha = 1;
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          for (const x of [-168])
            for (const y of [-14, WALK - 2]) {
              rr(g, x - 6, y - 52 * q, 14, 56 * q, 3, '#F2C119');
              for (let i = 0; i < 3; i++) box(g, x - 6, y - 44 * q + i * 18 * q, 14, 7, '#20242B');
            }
          box(g, -172, -60 * q, 10, 34, '#59636E');
          g.restore();
        }
      },
    },
  },
});
