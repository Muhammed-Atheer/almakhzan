/* ========== 14: مستودع الوقود ========== */
const DIM = (g, h) => {
  if (h.dim > 0) box(g, -900, -620, 1800, 1000, `rgba(9,15,32,${0.5 * h.dim})`);
};
const tankT = (g) => {
  rr(g, -18, -70, 164, 72, 34, '#C9D3DA');
  rr(g, -18, -70, 164, 22, 20, '#F4F8FA');
  rr(g, -18, -22, 164, 24, 20, '#8D99A6');
  for (const x of [20, 66, 110]) box(g, x, -69, 3.5, 70, '#8D99A6');
  rr(g, 48, -79, 34, 11, 3, '#59636E');
  ghs(g, 88, -34, 0.9, 'fire');
};
stage('fuel', {
  load: 'can',
  wear: 'fuel',
  hats: true,
  crew: ['saeed', 'mona', 'reda', 'hasan', 'karim', 'salwa', 'walid', 'yaser', 'jaber'],
  glow: [],
  fine: [
    { at: [1278, -84], r: 42, t: 'المضخة جافة، ولا تسرب تحتها.' },
    { at: [676, -190], r: 56, t: 'الخزان مغلق، ولا رائحة وقود حوله.' },
  ],
  haz: {
    teaf: {
      k: 'fire',
      x: 452,
      tag: [-62, -70],
      at: [-4, -46],
      r: 52,
      w: 9,
      who: 'saeed',
      near: 'قبل الخزان الأول',
      t: 'موقد شاي بجوار الخزان',
      cue: 'شعلته صغيرة، وبخار الوقود يزحف على الأرض.',
      safe: 'لا نار قريبة من الخزانات.',
      fix: [
        ['انقله إلى غرفة الاستراحة', 4, 3, 'out'],
        ['أطفئه وأغلق أنبوبته', 2, 2, 'valve'],
        ['ضع طفاية بجواره', 3, 1, 'ext'],
      ],
      out: [
        'يشرب سعيد الشاي في غرفة الاستراحة.',
        'وجد سعيد الموقد مطفأ، وأنبوبته مغلقة.',
        'أطفأ سعيد الموقد قبل أن يصل إليه البخار.',
        'وصل بخار الوقود إلى الموقد، فاشتعل المكان.',
      ],
      wk: { 2: 'أطفأتها الطفاية بعد أن احترق ما حولها.' },
      ev: [
        'burn',
        {
          sx: 0,
          sy: -42,
          far: 122,
          p: 'tea',
          pose: 'drink',
          big: 1.35,
          f: (h, dt, k) => {
            if (Math.random() < dt * 26) haze(560 - k * 80, WALK - 26, '#BFD3C0', { w: 60, h: 12, r: 10, vy: -6, vx: -70 });
          },
          on: (h) => flash(470, -40, 280, '255,180,90', 0.4),
        },
      ],
      W: { 2: ['ext', -62, 14] },
      F: { 0: { dx: 50, p: 'carry', mv: 40, s: 'metal' }, 1: { dx: 50, p: 'crouch', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' && h.st !== 'medium' ? [448, -50, 62, 0.55 + Math.sin(clk * 9) * 0.05, '255,170,80'] : null),
      A(g, { s, m, h }) {
        const k = ease(s);
        oval(g, 0, 8, 44, 5, '#0B101A44');
        rr(g, -34, -34, 68, 40, 3, h.burnt ? '#1B1816' : '#8A6236');
        for (let i = 0; i < 3; i++) box(g, -34, -28 + i * 12, 68, 2, '#6E4A26');
        for (const x of [-34, 28]) box(g, x, -34, 6, 40, h.burnt ? '#120F0E' : '#A87A45');
        if (!h.on) return;
        g.save();
        g.globalAlpha = 1 - k;
        g.translate(k * 40, -k * 20);
        rr(g, 18, -62, 18, 28, 6, '#3E8FC4');
        rr(g, 22, -68, 10, 8, 2, '#8E2A20');
        g.strokeStyle = '#F2A93B';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(22, -52);
        g.quadraticCurveTo(10, -40, 4, -40);
        g.stroke();
        rr(g, -26, -42, 40, 7, 2, '#38424D');
        for (const x of [-24, 8]) box(g, x, -50, 4, 9, '#38424D');
        if (m < 0.5 && !h.burnt)
          for (let i = 0; i < 5; i++) {
            const x = -18 + i * 6,
              f = 6 + Math.sin(clk * 15 + i * 2) * 2;
            poly(g, '#5FB6FF', x - 2.5, -42, x, -42 - f, x + 2.5, -42);
            poly(g, '#FFE27A', x - 1.2, -42, x, -42 - f * 0.55, x + 1.2, -42);
          }
        g.save();
        g.translate(-6, -50);
        poly(g, '#C9D3DA', -17, 0, -13, -22, 13, -22, 17, 0);
        poly(g, '#8D99A6', 6, 0, 5, -22, 13, -22, 17, 0);
        rr(g, -11, -27, 22, 6, 3, '#8D99A6');
        oval(g, 0, -29, 3, 3, '#38424D');
        poly(g, '#C9D3DA', -15, -8, -27, -20, -23, -22, -13, -15);
        g.strokeStyle = '#38424D';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(1, -25, 12, 3.5, 5.9);
        g.stroke();
        g.restore();
        if (m < 0.5 && !h.burnt)
          for (let i = 0; i < 3; i++) {
            const t = (clk * 0.6 + i * 0.33) % 1;
            oval(g, -34 - t * 6, -72 - t * 28, 3 + t * 6, 3 + t * 5, `rgba(240,246,250,${0.6 * (1 - t)})`);
          }
        if (m > 0) {
          g.globalAlpha = clamp(m * 2, 0, 1);
          rr(g, 17, -78 * 1, 20, 10, 3, '#D8402F');
          line(g, 3, '#D8402F', 15, -75, 39, -75);
        }
        g.restore();
      },
      bt(g) {
        box(g, -34, -36, 68, 42, '#1B181688');
      },
    },
    rod: {
      k: 'zap',
      x: 938,
      tag: [-52, -96],
      at: [0, -86],
      r: 54,
      w: 10,
      who: 'mona',
      near: 'بعد الخزان الأول',
      cz: 1.16,
      cy: -170,
      t: 'سلك مانع الصواعق مقطوع',
      cue: 'إذا ضربت صاعقة السقف قفزت إلى أقرب شيء.',
      safe: 'السلك متصل من السقف حتى الأرض.',
      fix: [
        ['صل السلك بالأرض', 6, 3, 'plug'],
        ['أغلق ما حوله بحاجز', 3, 2, 'tape'],
        ['اكتب: انتبه من الرعد', 1, 1, 'note'],
      ],
      out: [
        'نزلت الصاعقة في السلك إلى الأرض.',
        'ضربت الصاعقة داخل الحاجز، ومنى خارجه.',
        'ابتعدت منى قبل الصاعقة.',
        'قفزت الصاعقة من السلك المقطوع إلى منى.',
      ],
      wk: { 2: 'من يسمع الرعد يكون قد تأخر.' },
      ev: [
        async (h, d) => {
          const w = place(crew.mona, d.x + 300);
          look(d.x + 6, 1.16, -170);
          stand(d.x - 112);
          w.prop = TEA;
          w.mood = 'calm';
          anim(1, (k) => (h.dim = k));
          const rum = () => noise(1.5, 0.42, { ty: 'lowpass', f: 170, a: 0.3 });
          rum();
          const strike = async (s) => {
              h.e = 1;
              snd.spark();
              for (let i = 0; i < 7; i++) {
                bolt(d.x + (Math.random() - 0.5) * 90, -640, d.x, -474);
                bolt(d.x, -474, d.x + 2, -112);
                if (s === 1) bolt(d.x + 2, -112, d.x, 2);
                else if (s === 2) {
                  bolt(d.x, -112, d.x + (Math.random() - 0.5) * 70, WALK - 4);
                }
                if (i % 2 === 0) flash(d.x, -270, 520, '205,228,255', 0.18);
                await wait(0.05);
              }
              snd.crash();
              noise(1.6, 0.85, { ty: 'lowpass', f: 260 });
              boom(1.3);
              h.e = 0;
            },
            clear = () => anim(1.2, (k) => (h.dim = 1 - k));
          if (h.lv >= 2) {
            const st = h.lv === 3;
            await go(w, d.x + (st ? 44 : 122), 140);
            w.d = -1;
            await wait(0.4);
            await strike(st ? 1 : 2);
            w.mood = 'shock';
            setPose(w, 'shock');
            good(d.x, st ? -60 : WALK, 54);
            result('rod', st ? 'strong' : 'medium');
            await wait(0.8);
            clear();
            w.mood = 'calm';
            setPose(w, 'idle');
            leave(w, d.x + 350, 150);
            await wait(0.5);
            return;
          }
          await go(w, d.x + 42, 130);
          w.d = -1;
          const R = await danger({
            m: w,
            T: 1.55,
            p: () => [d.x, -100],
            rr: 62,
            word: 'ابتعدي!',
            f: (dt, k) => {
              if (Math.random() < dt * (5 + k * 26)) {
                burst(d.x, -104, 2, ['#CFF1FF', '#FFF6C8'], 150, 3);
                snd.spark();
              }
              if (Math.random() < dt * 2.5) {
                flash(d.x, -420, 300, '205,228,255', 0.14);
              }
            },
          });
          if (R === 'save') {
            w.mood = 'shock';
            const m = go(w, d.x + 190, 300);
            await wait(0.34);
            await strike(2);
            await m;
            w.d = -1;
            setPose(w, 'shock');
            result('rod', 'save');
            await wait(1);
            clear();
            w.mood = 'calm';
            leave(w, d.x + 380, 150);
            await wait(0.4);
          } else {
            const f = strike(0);
            w.prop = null;
            await REACT.zap(w, h, d, { px: 0, y: -108 });
            await f;
            clear();
            result('rod', 'hit');
            await wait(1.7);
          }
        },
        {},
      ],
      W: { 1: ['tape', 0, WALK + 20, '', { w: 150, front: 1 }], 2: ['note', 46, -132, 'انتبه من|الرعد', { fs: 11 }] },
      F: { 0: { dx: 48, p: 'crouch', s: 'metal' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        box(g, -3.5, -480, 7, 366, '#C9824A');
        box(g, -3.5, -480, 2, 366, '#F0B27A');
        for (const y of [-430, -330, -230, -140]) rr(g, -9, y, 18, 8, 2, '#59636E');
        const ok = s > 0.5 || !h.on;
        if (ok) {
          box(g, -3.5, -116, 7, 122, '#C9824A');
          box(g, -3.5, -116, 2, 122, '#F0B27A');
          if (h.on) {
            rr(g, -9, -104, 18, 22, 3, '#C9D3DA');
            for (const y of [-99, -88]) oval(g, 0, y, 2, 2, '#38424D');
          }
        } else {
          poly(g, '#C9824A', -3.5, -114, 3.5, -114, 8, -106, 2, -108, -1, -103);
          g.save();
          g.translate(0, -58);
          g.rotate(-0.3);
          box(g, -3.5, 0, 7, 62, '#C9824A');
          poly(g, '#C9824A', -3.5, 0, 3.5, 0, 0, -7);
          g.restore();
          if (!(h.e > 0) && m < 0.5) {
            g.strokeStyle = '#FF6A58';
            g.lineWidth = 2.2;
            g.setLineDash([4, 5]);
            g.beginPath();
            g.moveTo(0, -102);
            g.lineTo(3, -64);
            g.stroke();
            g.setLineDash([]);
          }
        }
        rr(g, -20, 4, 40, 8, 2, '#59636E');
        rr(g, 14, -92, 34, 26, 3, '#F2C119');
        poly(g, '#20242B', 32, -89, 25, -78, 31, -78, 28, -69, 38, -81, 32, -81);
      },
      B(g, { h }) {
        DIM(g, h);
      },
    },
    stopb: {
      k: 'fire',
      x: 1174,
      tag: [-60, -70],
      at: [2, -118],
      r: 54,
      w: 10,
      who: 'reda',
      near: 'بين المضختين',
      cz: 1.22,
      t: 'زر الإيقاف مخفي خلف ملصق',
      cue: 'إذا انكسر خرطوم المضخة فلن يجده أحد.',
      safe: 'زر الإيقاف ظاهر، وفوقه لمبة.',
      fix: [
        ['انزع الملصق وركب لمبة فوقه', 3, 3, 'lamp'],
        ['قص الملصق حول الزر', 2, 2, 'split'],
        ['أخبر العمال بمكانه', 1, 1, 'horn'],
      ],
      out: [
        'ضغط رضا الزر في ثانية، فتوقف الوقود.',
        'رأى رضا الزر في وسط الملصق، وضغطه.',
        'وجد رضا الزر خلف الملصق، وضغطه.',
        'لم يجد رضا الزر، وانتشر الوقود واشتعل.',
      ],
      wk: { 2: 'نسي مكانه حين خاف.' },
      ev: [
        async (h, d) => {
          const sx = d.x + 134,
            sy = -62,
            w = place(crew.reda, d.x + 330);
          look(d.x + 36, 1.2, -100);
          stand(d.x - 100);
          const leak = (dt) => {
            for (let i = 0; i < 2; i++)
              if (Math.random() < dt * 46)
                fx.push({
                  k: 'bit',
                  x: sx,
                  y: sy,
                  vx: -30 - Math.random() * 120,
                  vy: -60 - Math.random() * 110,
                  g: 620,
                  r: 4.5,
                  a: 0,
                  va: 3,
                  col: Math.random() < 0.6 ? '#E3B04A' : '#F7DFA0',
                  l: 0.7,
                  L: 0.7,
                });
            h.e = Math.min(1, h.e + dt * 0.42);
            if (Math.random() < dt * 5) snd.spray();
          };
          h.tk = leak;
          snd.spray();
          snd.crack();
          w.mood = 'shock';
          await go(w, d.x + 48, 225);
          w.d = -1;
          const press = async () => {
            setPose(w, 'reach');
            w.q.ny.t = -16;
            await wait(0.18);
            snd.stamp();
            h.tk = null;
            h.btn = 1;
            good(d.x + 2, -118, 50);
            w.mood = 'calm';
          };
          if (h.lv >= 2) {
            const st = h.lv === 3;
            if (!st) {
              setPose(w, 'look');
              await wait(0.4);
            }
            await press();
            await wait(0.3);
            result('stopb', st ? 'strong' : 'medium');
            await wait(0.8);
            setPose(w, 'idle');
            leave(w, d.x + 360, 150);
            await wait(0.4);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.65,
            p: () => [d.x + 2, -118],
            rr: 60,
            word: 'خلف الملصق!',
            f: (dt, k) => {
              const q = Math.floor(clk * 3.5) % 3;
              setPose(w, ['look', 'shrug', 'reach'][q]);
              w.q.hd.t = Math.sin(clk * 8) * 0.4;
            },
          });
          if (R === 'save') {
            h.st = 'strong';
            h.fix = null;
            anim(0.3, (k) => (h.k = k));
            snd.card();
            await wait(0.2);
            await press();
            await wait(0.25);
            result('stopb', 'save');
            await wait(1);
            setPose(w, 'idle');
            leave(w, d.x + 360, 150);
            await wait(0.35);
          } else {
            h.fx = 74;
            h.fy = WALK - 14;
            flash(d.x + 74, 20, 300, '255,180,90', 0.4);
            snd.fire();
            anim(0.4, (k) => (h.fire = 1.5 * k));
            h.tk = null;
            boom(1);
            w.d = 1;
            await REACT.knock(w, h, d, { D: -1, dx: 60 });
            w.soot = 1;
            result('stopb', 'hit');
            await wait(0.6);
            snd.spray();
            await anim(1.1, (k) => {
              h.fire = 1.5 * (1 - k);
              for (let i = 0; i < 2; i++) haze(d.x + 74, -30, '#F4F8FA', { w: 110, h: 60, r: 14, vy: 30 });
            });
            h.fire = 0;
            h.burnt = 1;
            await wait(0.3);
          }
        },
        {},
      ],
      W: {},
      F: { 0: { dx: 48, p: 'up', s: 'card' }, 1: { dx: 46, s: 'card' }, 2: { dx: 50, p: 'wave', s: 'pop' } },
      A(g, { s, m, h }) {
        if (h.e > 0) {
          g.fillStyle = '#E3B04A99';
          g.beginPath();
          g.ellipse(84, WALK - 4, 20 + h.e * 74, 4 + h.e * 9, 0, 0, TAU);
          g.fill();
        }
        rr(g, -24, -150, 52, 64, 4, '#F2C119');
        rr(g, -24, -150, 52, 8, 3, '#FFE07A');
        txt(g, 'إيقاف', 2, -131, '800 13px ' + F1, '#20242B');
        oval(g, 2, -108, 16, 16, '#8E2A20');
        oval(g, 2, -110 - (h.btn ? -2 : 0), 14, 14, '#E23D2E');
        oval(g, -2, -115, 5, 3.5, '#FF8A7A', -0.4);
        const k = h.on ? ease(s) : 1;
        if (k < 1) {
          g.save();
          g.translate(0, -168);
          g.rotate(k * 0.9);
          g.translate(0, k * 150);
          g.globalAlpha = 1 - clamp((k - 0.6) * 2.5, 0, 1);
          g.beginPath();
          g.rect(-44, 0, 92, 118);
          if (m > 0.3) g.arc(2, 60, 20, 0, TAU, true);
          g.clip();
          box(g, -44, 0, 92, 118, '#FFF6E0');
          box(g, -39, 5, 82, 72, '#7FCBE8');
          oval(g, 24, 22, 9, 9, '#FFD24A');
          box(g, -39, 48, 82, 29, '#3E9BD6');
          poly(g, '#F2D9A0', -39, 77, -39, 62, -6, 68, 43, 58, 43, 77);
          poly(g, '#D8402F', -22, 60, -22, 36, -8, 60);
          line(g, 2.5, '#8A5A34', -22, 34, -22, 64);
          line(g, 3, '#8A5A34', 20, 66, 26, 42);
          for (const a of [-2.6, -2, -1.2, -0.5]) {
            g.strokeStyle = '#2F9E68';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(26, 42);
            g.quadraticCurveTo(26 + Math.cos(a) * 12, 42 + Math.sin(a) * 13, 26 + Math.cos(a) * 17, 46 + Math.sin(a) * 8);
            g.stroke();
          }
          txt(g, 'رحلة الصيف', 2, 94, '800 14px ' + F1, '#1D5F92');
          txt(g, 'سجل اسمك', 2, 108, '700 10px ' + F1, '#59636E');
          g.restore();
          if (m < 0.3 && k === 0) {
            for (const [x, y] of [
              [-40, -164],
              [42, -164],
            ])
              box(g, x - 5, y - 3, 10, 6, '#E9D9A8CC');
            g.save();
            g.globalAlpha = 0.9;
            poly(g, '#E23D2E', 36, -50, 48, -50, 48, -60);
            g.restore();
          }
        }
        if (m > 0.3) {
          g.strokeStyle = '#C9B48A';
          g.lineWidth = 2;
          g.setLineDash([3, 3]);
          g.beginPath();
          g.arc(2, -108, 20, 0, TAU);
          g.stroke();
          g.setLineDash([]);
        }
        if (s > 0.4 || !h.on) {
          const q = h.on ? out3((s - 0.4) / 0.6) : 1;
          OV.lamp(g, 2, -156, q);
        }
        if (h.st === 'weak') {
          g.globalAlpha = h.k;
          g.globalAlpha = 1;
        }
      },
    },
    exw: {
      k: 'fire',
      x: 1404,
      tag: [70, -120],
      at: [28, -110],
      r: 50,
      w: 10,
      who: 'hasan',
      near: 'بعد المضخة الثانية',
      t: 'طفاية ماء بجوار الوقود',
      cue: 'الماء ينشر نار الوقود، ولا يطفئها.',
      safe: 'طفاية رغوة، تصلح لنار الوقود.',
      fix: [
        ['ضع مكانها طفاية رغوة', 4, 3, 'ext'],
        ['علق بجوارها بطانية حريق', 2, 2, 'cover'],
        ['اكتب عليها: ماء', 1, 1, 'note'],
      ],
      out: [
        'أطفأت الرغوة النار في ثوان.',
        'غطى حسن النار بالبطانية، فانطفأت.',
        'ترك حسن الماء، وأغلق الغطاء على النار.',
        'رش حسن الماء، فانتشرت النار.',
      ],
      wk: { 2: 'أخذها بسرعة، ولم يقرأ.' },
      ev: [
        async (h, d) => {
          const w = place(crew.hasan, d.x + 290);
          h.fx = -34;
          h.fy = -40;
          look(d.x + 8, 1.28, -90);
          stand(d.x - 104);
          snd.fire();
          anim(0.5, (k) => (h.fire = 0.42 * k));
          w.mood = 'shock';
          await go(w, d.x + 58, 240);
          w.d = -1;
          const spray = async (t, col, to, wd) => {
            const f0 = h.fire;
            snd.spray();
            await anim(t, (k) => {
              h.fire = lerp(f0, to, k);
              for (let i = 0; i < 2; i++)
                fx.push({
                  k: 'puff',
                  x: w.x - 44,
                  y: -60 + Math.random() * 8,
                  vx: -150 - Math.random() * 70,
                  vy: -20 + Math.random() * 50,
                  g: wd ? 300 : 60,
                  r: wd ? 5 : 8,
                  al: 0.7,
                  col,
                  l: 0.5,
                  L: 0.6,
                });
            });
          };
          if (h.lv === 3) {
            h.take = 1;
            w.prop = held('ext');
            w.prop = null;
            setPose(w, 'reach');
            await wait(0.2);
            await spray(0.8, '#F4F8FA', 0);
            good(d.x - 34, -50, 50);
            w.mood = 'happy';
            result('exw', 'strong');
            await wait(0.6);
            h.take = 0;
            await thumbs(w, d.x + 350);
            return;
          }
          if (h.lv === 2) {
            h.take = 2;
            await go(w, d.x + 14, 200);
            setPose(w, 'reach');
            snd.card();
            await anim(0.35, (k) => {
              h.cov = k;
              h.fire = 0.42 * (1 - k);
            });
            h.fire = 0;
            good(d.x - 34, -40, 50);
            w.mood = 'calm';
            result('exw', 'medium');
            await wait(0.9);
            setPose(w, 'idle');
            leave(w, d.x + 350, 150);
            await wait(0.35);
            return;
          }
          h.take = 1;
          setPose(w, 'reach');
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x - 34, -52],
            rr: 58,
            word: 'لا ترش الماء!',
            f: (dt, k) => {
              h.fire = 0.42 + 0.26 * k;
              w.q.ny.t = -6 + Math.sin(clk * 11) * 3;
            },
          });
          if (R === 'save') {
            h.take = 0;
            snd.metal();
            await go(w, d.x + 12, 240);
            setPose(w, 'crouch');
            await anim(0.3, (k) => {
              h.lid = k;
              h.fire = 0.6 * (1 - k);
            });
            h.fire = 0;
            snd.metal();
            good(d.x - 34, -42, 46);
            w.mood = 'calm';
            setPose(w, 'shrug');
            result('exw', 'save');
            await wait(1.05);
            leave(w, d.x + 350, 150);
            await wait(0.35);
          } else {
            await spray(0.34, '#7FC8EA', 0.9, 1);
            h.take = 0;
            flash(d.x - 20, -70, 340, '255,180,90', 0.4);
            snd.fire();
            boom(1.2);
            anim(0.25, (k) => (h.fire = 0.9 + 1 * k));
            for (let i = 0; i < 16; i++)
              fx.push({
                k: 'bit',
                x: d.x - 34,
                y: -50,
                vx: -160 + Math.random() * 340,
                vy: -160 - Math.random() * 200,
                g: 520,
                r: 7,
                a: 0,
                va: 5,
                col: i % 2 ? '#FF8A3A' : '#FFC21A',
                l: 0.8,
                L: 0.8,
              });
            w.soot = 1;
            await REACT.knock(w, h, d, { D: 1, dx: 66 });
            result('exw', 'hit');
            await wait(0.5);
            await anim(1, (k) => {
              h.fire = 1.9 * (1 - k);
              haze(d.x - 24, -40, '#F4F8FA', { w: 110, h: 60, r: 14, vy: 30 });
            });
            h.fire = 0;
            h.burnt = 1;
            await wait(0.3);
          }
        },
        {},
      ],
      W: { 2: ['note', 28, -66, 'ماء', { fs: 13, w: 34, h: 20 }] },
      F: { 0: { dx: 60, p: 'reach', s: 'metal' }, 1: { dx: 98, p: 'up', s: 'card' } },
      A(g, { s, m, h }) {
        oval(g, -34, 6, 32, 5, '#0B101A44');
        poly(g, '#59636E', -58, -36, -10, -36, -16, 6, -52, 6);
        poly(g, '#7E8A96', -58, -36, -44, -36, -42, 6, -52, 6);
        oval(g, -34, -36, 24, 6, '#38424D');
        oval(g, -34, -36, 20, 4.5, h.burnt ? '#14100E' : '#A8751E');
        txt(g, 'وقود', -33, -10, '800 12px ' + F1, '#F2C119');
        rr(g, 12, -174, 32, 26, 3, '#D13B2E');
        g.fillStyle = '#fff';
        g.fill(P2('M23-153v-13h7v13zM24-168h4v-4h-4z'));
        const c = s > 0.5 || !h.on ? ['#D13B2E', '#E8695C', '#F6F1E4', 'رغوة'] : ['#2F7FC4', '#6DB4E0', '#F4F8FA', 'ماء'];
        if (h.take !== 1) {
          g.save();
          if (s > 0 && s < 1) g.globalAlpha = Math.abs(s - 0.5) * 2;
          rr(g, 16, -136, 24, 58, 8, c[0]);
          rr(g, 16, -136, 8, 58, 6, c[1]);
          box(g, 23, -146, 10, 11, '#2A2F36');
          line(g, 3.5, '#2A2F36', 30, -144, 44, -138);
          line(g, 3.5, '#2A2F36', 37, -141, 43, -100);
          rr(g, 18, -118, 20, 18, 1.5, c[2]);
          if (c[3] === 'رغوة') txt(g, 'رغوة', 28, -105.5, '800 8.500px ' + F1, '#8E2A20');
          else {
            g.fillStyle = '#2F7FC4';
            g.beginPath();
            g.moveTo(28, -115);
            g.quadraticCurveTo(35, -107, 28, -103.5);
            g.quadraticCurveTo(21, -107, 28, -115);
            g.fill();
          }
          g.restore();
        }
        if (m > 0 && h.take !== 2) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          rr(g, 60, -158, 36, 46 * q, 4, '#D8402F');
          rr(g, 64, -150, 28, 12, 2, '#F6F1E4');
          txt(g, 'بطانية', 78, -141, '800 8.500px ' + F1, '#8E2A20');
          for (const x of [68, 88]) box(g, x - 2, -112, 4, 16 * q, '#F6F1E4');
          g.restore();
        }
        if (h.cov > 0) {
          g.save();
          g.globalAlpha = clamp(h.cov * 2, 0, 1);
          g.fillStyle = '#E9E2D2';
          g.beginPath();
          g.moveTo(-66, -20);
          g.quadraticCurveTo(-60, -46, -34, -48);
          g.quadraticCurveTo(-8, -46, -2, -20);
          g.quadraticCurveTo(-18, -14, -34, -18);
          g.quadraticCurveTo(-50, -14, -66, -20);
          g.fill();
          line(g, 1.6, '#C9BFA8', -50, -38, -54, -20);
          line(g, 1.6, '#C9BFA8', -20, -40, -14, -20);
          g.restore();
        }
        if (h.lid > 0) {
          g.save();
          g.globalAlpha = clamp(h.lid * 2, 0, 1);
          g.translate(-34, -38 - (1 - h.lid) * 18);
          oval(g, 0, 0, 27, 7, '#8D99A6');
          oval(g, 0, -2, 24, 5, '#B9C4CC');
          rr(g, -6, -9, 12, 6, 2, '#38424D');
          g.restore();
        }
      },
    },
    vent: {
      k: 'boom',
      x: 1722,
      tag: [62, -330],
      at: [0, -366],
      r: 62,
      w: 11,
      who: 'karim',
      near: 'فوق الخزان الأصفر',
      cz: 1.02,
      cy: -216,
      t: 'عش يسد فتحة تنفيس الخزان',
      cue: 'يزيد الضغط داخل الخزان، ولا يجد مخرجا.',
      safe: 'فتحة التنفيس نظيفة، وعليها شبك.',
      fix: [
        ['انقل العش وركب شبكا', 6, 3, 'net'],
        ['افتح صمام التنفيس الثاني', 3, 2, 'valve'],
        ['اكتب: راقب الضغط', 1, 1, 'note'],
      ],
      out: [
        'يخرج البخار من الفتحة، والعش في مكان آمن.',
        'خرج الضغط من الصمام الثاني.',
        'ابتعد كريم قبل أن ينفتح سقف الخزان.',
        'انفتح سقف الخزان، ودفع الضغط كريم.',
      ],
      wk: { 2: 'كان يقرأ المقياس حين انفتح السقف.' },
      ev: [
        'blast',
        {
          dx: -122,
          sd: -1,
          s0: -300,
          px: 0,
          y: -346,
          z: 1.02,
          cy: -216,
          R: 430,
          pose: 'up',
          p: 'clip',
          rr: 78,
          cols: ['#F2B705', '#FFE07A', '#8A6236'],
          sm: '#D9D4C6',
          f: (h, dt, k) => {
            if (Math.random() < dt * 8) snd.metal();
          },
          on: (h) => {
            h.burst = 1;
            crate(1700, -352, {
              vx: -90,
              vy: -420,
              va: 5,
              w: 96,
              h: 16,
              fl: WALK + 6,
              rest: 0.05,
              art: (g, x, y) => {
                oval(g, x + 48, y - 8, 48, 9, '#A87C00');
                oval(g, x + 48, y - 10, 46, 8, '#F2B705');
              },
              on: (p) => {
                snd.crash();
                dust(p.x + 40, WALK, 8);
              },
            });
            for (let i = 0; i < 12; i++) haze(1722, -370, '#E9E2D2', { w: 120, h: 40, r: 18, vy: -120, v: 120 });
            h.fly = 0.01;
            anim(2, (k) => (h.fly = k));
          },
          mid: async (w, h) => {
            snd.spray();
            for (let i = 0; i < 12; i++) {
              haze(1822, -392, '#E9EEF2', { w: 12, h: 10, r: 10, vy: -90 });
              await wait(0.05);
            }
            good(1822, -372, 46);
            await wait(0.25);
          },
        },
      ],
      W: { 2: ['note', -186, -190, 'راقب|الضغط', { fs: 12 }] },
      F: { 0: { z: 230, x: 46, s: 'metal' }, 1: { z: 230, x: 126, s: 'metal' } },
      A(g, { s, m, h }) {
        const k = ease(s),
          bird = (x, y, f) => {
            g.save();
            g.translate(x, y);
            if (f > 0) {
              const w = Math.sin(clk * 26) * 9;
              poly(g, '#59636E', -3, 0, -16, -7 - w, 2, -2);
              poly(g, '#59636E', 3, 0, 16, -7 - w, -2, -2);
              oval(g, 0, 0, 7, 4.5, '#7E8A96');
            } else {
              oval(g, 0, 0, 8, 6, '#7E8A96');
              oval(g, 6, -6 + Math.sin(clk * 5) * 0.8, 4.5, 4.5, '#8D99A6');
              poly(g, '#F2A93B', 10, -7, 15, -5, 10, -4);
              oval(g, 7.5, -7, 1.1, 1.1, '#14181D');
              poly(g, '#59636E', -6, -3, -15, -6, -7, 2);
            }
            g.restore();
          },
          nest = (x, y) => {
            g.save();
            g.translate(x, y);
            oval(g, 0, 0, 26, 10, '#6E4A26');
            for (let i = 0; i < 16; i++) {
              const a = i * 2.4;
              line(
                g,
                2,
                i % 3 ? '#A87A45' : '#4E3218',
                Math.cos(a) * 22 - 6,
                Math.sin(a) * 6 - 2,
                Math.cos(a) * 22 + 9,
                Math.sin(a) * 6 + 2,
              );
            }
            oval(g, 0, -5, 18, 4, '#3A2614');
            for (const e of [-7, 1, 8]) oval(g, e, -7, 4, 4.5, '#E9E2D2');
            g.restore();
          };
        if (h.burst) {
          oval(g, 0, -332, 150, 12, '#20242B');
          oval(g, -60, -334, 60, 7, '#0B0E12');
        }
        rr(g, -9, -352, 18, 26, 2, '#8D99A6');
        box(g, -9, -352, 6, 26, '#C9D3DA');
        rr(g, -14, -330, 28, 7, 2, '#59636E');
        if (!h.burst) {
          if (k < 1 && h.on) {
            nest(0, -354);
            if (!(h.fly > 0)) bird(-2, -370, 0);
          }
          if (s > 0.4 || !h.on) {
            const q = h.on ? out3((s - 0.4) / 0.6) : 1;
            g.save();
            g.globalAlpha = clamp(q * 2, 0, 1);
            poly(g, '#C9D3DA', -18, -354, 18, -354, 12, -370, -12, -370);
            for (let i = -2; i < 3; i++) line(g, 1.6, '#59636E', i * 6, -370, i * 7, -354);
            rr(g, -19, -374, 38, 6, 3, '#59636E');
            g.restore();
            if (h.on) {
              g.save();
              g.globalAlpha = clamp(q * 2, 0, 1);
              box(g, -176, -352, 60, 5, '#8A6236');
              poly(g, '#6E4A26', -170, -347, -164, -347, -164, -331);
              nest(-146, -358);
              bird(-148, -374, 0);
              g.restore();
            }
            if (h.on)
              for (let i = 0; i < 2; i++) {
                const t = (clk * 0.4 + i * 0.5) % 1;
                oval(g, 0, -378 - t * 34, 5 + t * 8, 4 + t * 7, `rgba(233,238,242,${0.5 * (1 - t)})`);
              }
          }
        }
        if (h.fly > 0)
          for (const [a, b] of [
            [-1, 0.7],
            [0.8, 1],
          ])
            bird(a * h.fly * 240, -376 - h.fly * b * 150, 1);
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.translate(100, 0);
          rr(g, -7, -350 - 22 * q, 14, 24 + 22 * q, 2, '#8D99A6');
          rr(g, -16, -344, 32, 7, 2, '#D8402F');
          line(g, 4, '#D8402F', 0, -341, 0, -356);
          g.restore();
        }
        const p = s > 0.5 || !h.on ? 0.28 : m > 0.5 ? 0.4 : 0.86 + (h.e || 0) * 0.12;
        oval(g, -150, -236, 25, 25, '#38424D');
        oval(g, -150, -236, 21, 21, '#F4F7FA');
        g.lineWidth = 4;
        g.strokeStyle = '#5ED19A';
        g.beginPath();
        g.arc(-150, -236, 16, 2.4, 5);
        g.stroke();
        g.strokeStyle = '#D8402F';
        g.beginPath();
        g.arc(-150, -236, 16, 5.4, 7);
        g.stroke();
        const a = lerp(2.4, 7, p) + Math.sin(clk * 14) * (p > 0.7 ? 0.04 : 0);
        line(g, 2.8, '#20242B', -150, -236, -150 + Math.cos(a) * 14, -236 + Math.sin(a) * 14);
        oval(g, -150, -236, 3, 3, '#20242B');
      },
    },
    floorp: {
      k: 'trip',
      x: 2020,
      tag: [-52, -26],
      at: [0, 34],
      r: 52,
      w: 8,
      who: 'salwa',
      near: 'بين الخزانين',
      t: 'ماسورة تقطع الممر',
      cue: 'لونها من لون الأرض، وارتفاعها شبر.',
      safe: 'الماسورة في مجرى تحت غطاء.',
      fix: [
        ['أنزلها في مجرى مغطى', 9, 3, 'down'],
        ['ركب فوقها جسرا صغيرا', 4, 2, 'ramp'],
        ['ادهنها بالأصفر', 2, 1, 'tape'],
      ],
      out: [
        'مرت سلوى، والأرض مستوية.',
        'صعدت سلوى الجسر ونزلت.',
        'وقفت سلوى قبل الماسورة بخطوة.',
        'تعثرت سلوى في الماسورة، ووقعت بالعبوة.',
      ],
      wk: { 2: 'كانت العبوة تحجب الأرض عنها.' },
      ev: [
        'walk',
        {
          p: 'can',
          hit: 'trip',
          hx: 28,
          y: 36,
          over: 1,
          mid: (w, h) => {
            w.climb = () => {
              const u = (w.x - 2020) / 86;
              w.z = Math.abs(u) < 1 ? 30 * Math.min(1, (1 - Math.abs(u)) * 2.2) : 0;
            };
          },
        },
      ],
      W: {},
      F: {
        0: { dx: 62, p: 'crouch', s: 'metal', e: 'thud' },
        1: { dx: 70, p: 'crouch', s: 'metal' },
        2: { dx: 54, p: 'crouch', s: 'mop' },
      },
      A(g, { s, m, w, h }) {
        const k = ease(s);
        if (k < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(0, k * 14);
          const P = (a, b, c0, c1, c2) => {
            poly(g, '#0B101A55', 18 + a, 12, 34 + a, 12, 10 + a, 112, -12 + a, 112);
            poly(g, c0, 6 + a, 0, 26 + a, 0, 2 + a, 108, -22 + a, 108);
            poly(g, c1, 6 + a, 0, 12 + a, 0, -14 + a, 108, -22 + a, 108);
            poly(g, c2, 21 + a, 0, 26 + a, 0, 2 + a, 108, -4 + a, 108);
          };
          P(0, 0, '#6C7681', '#9CA7B2', '#434C56');
          for (const y of [30, 76]) {
            const x = 16 - y * 0.22;
            poly(g, '#4A525C', x - 15, y, x + 15, y, x + 13, y + 9, x - 17, y + 9);
            poly(g, '#7E8893', x - 15, y, x + 15, y, x + 14.5, y + 3, x - 15.5, y + 3);
            for (const e of [-10, 0, 9]) oval(g, x + e, y + 5, 1.8, 1.5, '#20262D');
          }
          if (w > 0) {
            g.globalAlpha *= w;
            for (let i = 0; i < 4; i++) {
              const y = 4 + i * 27,
                x = 16 - y * 0.22;
              poly(g, '#F2C119', x - 10, y, x + 10, y, x + 7, y + 13, x - 13, y + 13);
            }
          }
          g.restore();
        }
        if (s > 0 || !h.on) {
          const q = h.on ? out3(s) : 1;
          g.save();
          g.globalAlpha = h.on ? clamp(s * 3, 0, 1) : 1;
          poly(g, '#59636E', 2, 0, 32, 0, 8, 108, -28, 108);
          poly(g, '#7E8A96', 4, 1, 30, 1, 6, 105, -26, 105);
          for (let i = 0; i < 8; i++) {
            const y = 6 + i * 13,
              x = 17 - y * 0.24;
            line(g, 1.8, '#59636E', x - 12, y, x + 12, y);
          }
          g.restore();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.translate(0, (1 - q) * -20);
          poly(g, '#0B101A44', -92, 48, 92, 48, 84, 56, -100, 56);
          poly(g, '#8D99A6', -92, 46, -44, 16, 44, 16, 92, 46);
          poly(g, '#B9C4CC', -86, 34, -40, 6, 40, 6, 86, 34, 92, 46, 44, 16, -44, 16, -92, 46);
          for (let i = 0; i < 4; i++) {
            const u = i / 4;
            line(g, 2, '#59636E', -88 + u * 46, 40 - u * 28, -92 + u * 48, 45 - u * 29);
            line(g, 2, '#59636E', 88 - u * 46, 40 - u * 28, 92 - u * 48, 45 - u * 29);
          }
          for (const x of [-42, 42]) {
            box(g, x - 3, -46, 6, 54, '#D99500');
          }
          box(g, -45, -48, 90, 5, '#F2C119');
          box(g, -45, -24, 90, 4, '#F2C119');
          g.restore();
        }
      },
    },
    tankin: {
      k: 'gas',
      x: 2206,
      tag: [70, -86],
      at: [0, -34],
      r: 58,
      w: 11,
      who: 'walid',
      near: 'عند فتحة الخزان الأبيض',
      t: 'خزان فارغ مليء بالغاز',
      cue: 'يبدو آمنا، وهواؤه لا يكفي دقيقة.',
      safe: 'فتحة الخزان مغلقة ومقفلة.',
      fix: [
        ['اطرد الغاز بمروحة وافحص الهواء', 9, 3, 'fan'],
        ['أغلق الفتحة بقفل', 3, 2, 'lock'],
        ['اكتب: لا تدخل وحدك', 1, 1, 'note'],
      ],
      out: [
        'قاس وليد الهواء، ثم دخل وخرج سالما.',
        'وجد وليد الفتحة مقفلة، فطلب تصريحا.',
        'أخرج وليد رأسه قبل أن يدخل.',
        'دخل وليد ففقد الوعي، ولحقه زميله فسقط.',
      ],
      wk: { 2: 'دخل معه زميل، فسقط الاثنان.' },
      ev: [
        async (h, d) => {
          const w = place(crew.walid, d.x + 270);
          look(d.x + 14, 1.3, -92);
          stand(d.x - 92);
          w.mood = 'focus';
          await go(w, d.x + 52, 150);
          w.d = -1;
          const hz = (n) => (dt) => {
            if (Math.random() < dt * n) haze(d.x, -34, '#C6CF9A', { w: 40, h: 30, r: 10, vy: -12 });
          };
          const inn = async (m, t = 0.5) => {
              m.layer = 'back';
              setPose(m, 'stoop');
              const x0 = m.x,
                y0 = m.y;
              await anim(t, (k) => {
                m.x = m.tx = lerp(x0, d.x + 4, ease(k));
                m.y = lerp(y0, -2, ease(k));
                m.sc = 1 - 0.3 * k;
                m.alpha = 1 - clamp((k - 0.55) * 2.3, 0, 1);
              });
            },
            out = async (m) => {
              m.x = m.tx = d.x + 4;
              m.y = -2;
              await anim(0.45, (k) => {
                m.x = m.tx = lerp(d.x + 4, d.x + 56, ease(k));
                m.y = lerp(-2, WALK, ease(k));
                m.sc = 0.7 + 0.3 * k;
                m.alpha = clamp(k * 2.3, 0, 1);
              });
              m.layer = 'mid';
              m.sc = 1;
              m.alpha = 1;
            };
          if (h.lv === 3) {
            setPose(w, 'reach');
            snd.beep(1);
            good(d.x, -40, 46);
            await wait(0.5);
            await inn(w);
            await wait(0.35);
            await out(w);
            result('tankin', 'strong');
            await wait(0.4);
            await thumbs(w, d.x + 340);
            return;
          }
          if (h.lv === 2) {
            setPose(w, 'reach');
            for (let i = 0; i < 2; i++) {
              w.q.lean.s = -3;
              snd.metal();
              await wait(0.22);
            }
            good(d.x, -36, 46);
            setPose(w, 'shrug');
            result('tankin', 'medium');
            await wait(0.95);
            setPose(w, 'idle');
            leave(w, d.x + 340, 150);
            await wait(0.35);
            return;
          }
          h.tk = hz(9);
          setPose(w, 'stoop');
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x, -36],
            rr: 62,
            word: 'لا تدخل!',
            f: (dt, k) => {
              w.x = w.tx = d.x + 52 - 20 * k;
              w.q.lean.s += k * 0.2;
            },
          });
          if (R === 'save') {
            w.mood = 'shock';
            await go(w, d.x + 104, 260);
            w.d = -1;
            setPose(w, 'cough');
            w.mood = 'pain';
            await wait(0.35);
            result('tankin', 'save');
            await wait(0.8);
            w.mood = 'calm';
            setPose(w, 'idle');
            h.tk = null;
            leave(w, d.x + 340, 150);
            await wait(0.35);
          } else {
            await inn(w, 0.42);
            snd.thud();
            boom(0.5);
            await wait(0.45);
            const b = place(crew.jaber, d.x + 300);
            b.mood = 'shock';
            await go(b, d.x + 50, 330);
            b.d = -1;
            setPose(b, 'stoop');
            h.tk = hz(18);
            await wait(0.3);
            await REACT.sick(b, h, d, {});
            w.hurt = 'sick';
            result('tankin', 'hit');
            await wait(1.6);
            h.tk = null;
          }
        },
        {},
      ],
      W: { 2: ['note', -2, -104, 'لا تدخل|وحدك', { fs: 12 }] },
      F: { 0: { dx: 64, p: 'crouch', s: 'metal' }, 1: { dx: 54, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        const shut0 = !h.on ? 1 : out3(m);
        oval(g, 0, 8, 54, 5, '#0B101A44');
        oval(g, 0, -34, 38, 38, '#59636E');
        oval(g, 0, -34, 33, 33, '#8D99A6');
        oval(g, 0, -34, 29, 29, '#0E1216');
        oval(g, 5, -30, 23, 24, '#1D242B');
        for (let i = 0; i < 8; i++) {
          const a = (i * TAU) / 8;
          oval(g, Math.cos(a) * 35, -34 + Math.sin(a) * 35, 2.4, 2.4, '#20262D');
        }
        if (h.on && s < 0.5 && m < 0.5)
          for (let i = 0; i < 3; i++) {
            const t = (clk * 0.32 + i * 0.33) % 1;
            oval(g, -6 + i * 7 + Math.sin(clk + i) * 4, -34 - t * 46, 7 + t * 10, 6 + t * 8, `rgba(198,207,154,${0.45 * (1 - t)})`);
          }
        g.save();
        g.translate(lerp(-66, 0, shut0), lerp(-20, -34, shut0));
        g.scale(lerp(0.62, 1, shut0), 1);
        oval(g, 0, 0, 33, 33, '#A9B3BC');
        oval(g, -4, -4, 26, 26, '#C9D3DA');
        for (let i = 0; i < 4; i++) {
          g.rotate(TAU / 4);
          box(g, -2.5, -18, 5, 18, '#59636E');
        }
        oval(g, 0, 0, 6, 6, '#59636E');
        g.restore();
        if (shut0 > 0.7) {
          g.globalAlpha = (shut0 - 0.7) / 0.3;
          rr(g, 22, -24, 18, 16, 3, '#F2C119');
          g.strokeStyle = '#8D99A6';
          g.lineWidth = 3.5;
          g.beginPath();
          g.arc(31, -24, 6, Math.PI, 0);
          g.stroke();
          g.globalAlpha = 1;
        }
        if (s > 0 && h.on) {
          const q = out3(s);
          g.save();
          g.globalAlpha = clamp(s * 2, 0, 1);
          g.strokeStyle = '#F2C119';
          g.lineWidth = 17;
          g.beginPath();
          g.moveTo(-6, -30);
          g.quadraticCurveTo(-46, -30, -72, -8);
          g.stroke();
          g.strokeStyle = '#C99A0C';
          g.lineWidth = 2;
          for (let i = 0; i < 6; i++) {
            const t = i / 6,
              x = lerp(-10, -68, t),
              y = -31 + t * t * 24;
            g.beginPath();
            g.moveTo(x - 2, y - 8);
            g.lineTo(x + 2, y + 8);
            g.stroke();
          }
          g.translate(-92, -6);
          OV.fan(g, 0, 0, q, '', { r: 18 });
          g.restore();
          g.save();
          g.globalAlpha = clamp(s * 2, 0, 1);
          rr(g, 44, -92, 26, 40, 4, '#20262E');
          rr(g, 48, -87, 18, 14, 2, '#5ED19A');
          txt(g, '21', 57, -76, '800 11px ' + F1, '#14181D');
          for (let i = 0; i < 4; i++) oval(g, 52 + (i % 2) * 10, -66 + (i >> 1) * 7, 2.4, 2.4, '#8D99A6');
          g.restore();
        }
      },
    },
    hosec: {
      k: 'crash',
      x: 2470,
      tag: [-130, -112],
      at: [-160, -12],
      r: 62,
      w: 10,
      who: 'yaser',
      near: 'قبل باب المستودع',
      cz: 1.06,
      t: 'خرطوم موصول بشاحنة ستتحرك',
      cue: 'لا شيء يخبر السائق أن الخرطوم موصول.',
      safe: 'الخرطوم مفصول وملفوف في مكانه.',
      fix: [
        ['ركب قفلا يمنع تشغيلها', 6, 3, 'lock'],
        ['ضع حاجزا أمامها', 3, 2, 'wall'],
        ['اكتب: تأكد من الخرطوم', 1, 1, 'note'],
      ],
      out: [
        'لم تعمل الشاحنة حتى فصل ياسر الخرطوم.',
        'توقفت الشاحنة عند الحاجز، والخرطوم مرتخ.',
        'توقفت الشاحنة، والخرطوم مشدود.',
        'تحركت الشاحنة، فانخلع الخرطوم وضرب ياسر.',
      ],
      wk: { 2: 'كانت الورقة خلف الشاحنة، لا أمام السائق.' },
      ev: [
        async (h, d) => {
          const w = place(crew.yaser, d.x - 330, WALK, 1);
          look(d.x - 70, 1.04, -112);
          stand(d.x - 262);
          w.prop = PROP('clip');
          w.arms = 'clip';
          w.mood = 'down';
          await go(w, d.x - 150, 150, 'clip');
          w.d = 1;
          let q = 0;
          const eng = (n) => (dt) => {
            q -= dt;
            if (q < 0) {
              q = 0.12;
              noise(0.12, 0.16 * n, { ty: 'lowpass', f: 150 });
            }
            if (Math.random() < dt * 9) haze(d.x - 124 + h.px, WALK - 22, '#8D8A84', { w: 8, h: 6, r: 7, vx: -40, vy: -14 });
          };
          h.tk = eng(1);
          await wait(0.35);
          if (h.lv === 3) {
            await anim(0.7, (k) => (h.px = Math.sin(k * 50) * 1.4));
            h.px = 0;
            snd.beep(3);
            good(d.x + 70, -90, 44);
            await wait(0.3);
            w.arms = null;
            w.prop = null;
            setPose(w, 'crouch');
            await wait(0.35);
            await anim(0.3, (k) => (h.e = k));
            snd.metal();
            setPose(w, 'thumb');
            result('hosec', 'strong');
            await wait(0.55);
            h.tk = eng(1.3);
            anim(1.5, (k) => (h.px = 520 * k * k));
            await wait(0.8);
            setPose(w, 'idle');
            leave(w, d.x - 380, 150);
            await wait(0.6);
            h.tk = null;
            return;
          }
          if (h.lv === 2) {
            await anim(0.5, (k) => (h.px = 16 * ease(k)));
            snd.brake();
            good(d.x + 150, -40, 54);
            result('hosec', 'medium');
            await wait(0.95);
            h.tk = null;
            leave(w, d.x - 380, 150, 'clip');
            await wait(0.35);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.6,
            p: () => [d.x - 160 + h.px * 0.5, -14],
            rr: 64,
            word: 'توقف!',
            f: (dt, k) => {
              h.px = 46 * k * k + 8 * k;
              if (Math.random() < 0.08) snd.metal();
            },
          });
          if (R === 'save') {
            snd.brake();
            h.tk = null;
            w.mood = 'shock';
            w.arms = null;
            setPose(w, 'halt');
            result('hosec', 'save');
            await wait(0.9);
            const p0 = h.px;
            await anim(0.6, (k) => (h.px = p0 * (1 - ease(k))));
            w.mood = 'calm';
            setPose(w, 'crouch');
            await anim(0.3, (k) => (h.e = k));
            setPose(w, 'idle');
            leave(w, d.x - 380, 150);
            await wait(0.35);
          } else {
            h.burst = 1;
            snd.crack();
            snd.spray();
            const p0 = h.px;
            h.tk = (dt) => {
              for (let i = 0; i < 2; i++)
                if (Math.random() < dt * 50)
                  fx.push({
                    k: 'bit',
                    x: d.x - 188,
                    y: -30,
                    vx: 60 + Math.random() * 150,
                    vy: -60 - Math.random() * 120,
                    g: 600,
                    r: 4.5,
                    a: 0,
                    va: 3,
                    col: Math.random() < 0.6 ? '#E3B04A' : '#F7DFA0',
                    l: 0.7,
                    L: 0.7,
                  });
            };
            anim(0.7, (k) => (h.px = lerp(p0, 150, out3(k)))).then(() => snd.brake());
            await REACT.knock(w, h, d, { p: 'clip', D: -1, dx: 62 });
            result('hosec', 'hit');
            await wait(0.9);
            h.tk = null;
            await wait(0.7);
          }
        },
        {},
      ],
      W: { 2: ['note', -60, -58, 'تأكد من|الخرطوم', { fs: 10.5 }] },
      F: { 0: { dx: 96, p: 'reach', s: 'metal' }, 1: { dx: 168, p: 'crouch', s: 'metal' }, 2: { dx: -20 } },
      A(g, { s, m, h }) {
        const off = !h.on || h.e > 0.9;
        g.save();
        g.translate(h.px, 0);
        lorry(g, 0, {
          k: 1,
          c: ['#B5432F', '#D9705A', '#8A2E1E'],
          t: ['#59636E', '#7E8A96', '#38424D', '#2B323B'],
          roll: h.px,
          top: tankT,
        });
        rr(g, -136, -6, 16, 14, 3, '#59636E');
        oval(g, -137, 1, 6, 7, '#20262D');
        if (s > 0) {
          g.globalAlpha = clamp(s * 2, 0, 1);
          rr(g, 66, -46, 22, 20, 3, '#20262E');
          oval(g, 77, -36, 5.5, 5.5, h.e > 0.9 ? '#5ED19A' : Math.sin(clk * 8) > 0 ? '#FF5A3C' : '#8E2A20');
          g.globalAlpha = 1;
        }
        g.restore();
        rr(g, -214, -42, 22, 24, 3, '#D8402F');
        rr(g, -196, -37, 10, 14, 2, '#8D99A6');
        line(g, 4, '#8E2A20', -204, -42, -204, -54);
        line(g, 4, '#8E2A20', -212, -54, -196, -54);
        const X = -138 + h.px;
        g.lineCap = 'round';
        if (off) {
          for (const [r, c] of [
            [17, '#20242B'],
            [11, '#38424D'],
          ]) {
            g.strokeStyle = c;
            g.lineWidth = 6;
            g.beginPath();
            g.arc(-184, 4, r, 0, TAU);
            g.stroke();
          }
          rr(g, -170, 8, 14, 9, 2, '#C9A640');
        } else if (h.burst) {
          const a = Math.sin(clk * 17) * 0.5;
          g.strokeStyle = '#20242B';
          g.lineWidth = 8;
          g.beginPath();
          g.moveTo(-188, -30);
          g.bezierCurveTo(-160, -20, -140, 34 + a * 30, -112, 20 - a * 44);
          g.stroke();
          line(g, 8, '#20242B', X, 1, X - 22, 14);
        } else {
          const sag = Math.max(-8, 42 - h.px * 0.9);
          g.strokeStyle = '#0B101A44';
          g.lineWidth = 8;
          g.beginPath();
          g.moveTo(-188, -20);
          g.quadraticCurveTo((X - 188) / 2, sag + 26, X - 2, 8);
          g.stroke();
          g.strokeStyle = h.px > 30 ? '#5A2A22' : '#20242B';
          g.beginPath();
          g.moveTo(-188, -30);
          g.bezierCurveTo(-176, sag + 2, X - 30, sag + 16, X, 2);
          g.stroke();
          g.strokeStyle = '#59636E';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(-187, -32);
          g.bezierCurveTo(-175, sag - 1, X - 30, sag + 13, X, -1);
          g.stroke();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          for (const y of [-6, WALK + 4]) rr(g, 154, y - 54 * q, 11, 56 * q, 3, '#59636E');
          for (let i = 0; i < 5; i++)
            poly(
              g,
              i % 2 ? '#F6F1E4' : '#D8402F',
              152,
              (-48 + i * 17) * 1,
              168,
              (-52 + i * 17) * 1,
              168,
              (-35 + i * 17) * 1,
              152,
              (-31 + i * 17) * 1,
            );
          g.restore();
        }
      },
    },
  },
});
