/* ========== 15: ساحة الميناء ========== */
const post15 = (g, x, y = 8, h = 86) => {
  box(g, x - 2.5, y - h, 5, h, '#59636E');
  rr(g, x - 12, y - 3, 24, 5, 2, '#38424D');
};
const crateB = (g, x, y, w = 40, h = 30) => {
  GOODS.crate(g, x, y, w, h * 1.5, 5);
};
stage('port', {
  load: 'box',
  hats: true,
  lampx: [518, 1262, 2046],
  crew: ['saeed', 'jaber', 'karim', 'hasan', 'walid', 'salwa', 'yaser', 'reda', 'mona'],
  glow: [],
  fine: [
    { at: [326, -174], r: 56, t: 'حاويات مرصوصة ومقفلة من الأركان.' },
    { at: [1480, -52], r: 46, t: 'حاوية مغلقة، ولا شيء يستند إلى بابها.' },
    { at: [2046, -150], r: 34, t: 'عمود الكشاف سليم، ولا أسلاك ظاهرة.' },
  ],
  haz: {
    sun: {
      k: 'strain',
      x: 516,
      tag: [-46, -120],
      at: [-8, -66],
      r: 48,
      w: 9,
      who: 'saeed',
      near: 'بين أول حاويتين',
      t: 'عمل تحت الشمس بلا ماء ولا ظل',
      cue: 'الحرارة 44 نهارا، وبراد الماء فارغ.',
      safe: 'مظلة مفتوحة، وبراد ماء ممتلئ.',
      fix: [
        ['انصب مظلة وغير وقت العمل', 6, 3, 'clock'],
        ['املأ براد الماء', 3, 2, 'water'],
        ['اكتب: اشرب ماء', 1, 1, 'note'],
      ],
      out: [
        'عمل سعيد في الظل، في ساعات الصباح.',
        'شرب سعيد ماء باردا كل ربع ساعة.',
        'جلس سعيد في الظل قبل أن يسقط.',
        'أسقطت حرارة الشمس سعيد.',
      ],
      wk: { 2: 'قرأ الورقة، ولم يجد ماء.' },
      ev: [
        'use',
        {
          dx: 70,
          pose: 'heave',
          px: 70,
          y: -110,
          hit: 'sick',
          T: 1.55,
          word: 'اجلس في الظل!',
          start: (h, w) => {
            anim(0.8, (k) => (h.dim = h.lv === 3 ? 0 : k));
          },
          f: (h, dt, k, w) => {
            if (Math.random() < dt * (5 + k * 14))
              fx.push({
                k: 'bit',
                x: w.x - 8 + Math.random() * 18,
                y: -92 - Math.random() * 20,
                vx: (Math.random() - 0.5) * 70,
                vy: -30,
                g: 420,
                r: 4,
                a: 0,
                va: 0,
                col: '#9FD8F0',
                l: 0.6,
                L: 0.6,
              });
            w.q.lean.s += Math.sin(clk * 7) * 0.1 * k;
            w.mood = 'pain';
          },
          on: (h) => wait(1.2).then(() => anim(0.8, (k) => (h.dim = 1 - k))),
          mid: async (w, h) => {
            await wait(0.4);
            w.prop = BOTL;
            w.arms = null;
            setPose(w, 'drink');
            w.mood = 'happy';
            await wait(0.55);
            good(508, -84, 48);
            anim(0.8, (k) => (h.dim = 1 - k));
          },
          after: async (w, h) => {
            anim(0.8, (k) => (h.dim = 1 - k));
            setPose(w, 'sitUp');
            w.stun = 1;
            await wait(0.7);
            w.stun = 0;
            setPose(w, 'idle');
          },
        },
      ],
      W: { 2: ['note', -86, -86, 'اشرب|ماء', { fs: 12.5 }] },
      F: { 0: { dx: 44, p: 'up', s: 'metal' }, 1: { dx: 40, s: 'mop' } },
      A(g, { s, m, h }) {
        const full = h.on ? Math.max(m, s) : 1,
          k = h.on ? ease(s) : 1;
        rr(g, -60, -150, 28, 52, 4, '#20262E');
        rr(g, -56, -146, 20, 20, 2, '#FF7A4A');
        txt(g, '44', -46, -131, '800 13px ' + F1, '#14181D');
        rr(g, -49, -122, 6, 18, 3, '#F4F7FA');
        rr(g, -48, -116, 4, 12, 2, '#E23D2E');
        oval(g, -8, 8, 24, 4, '#0B101A44');
        rr(g, -26, -62, 36, 70, 4, '#E9F0F4');
        rr(g, -26, -62, 10, 70, 4, '#FFFFFF');
        rr(g, -19, -48, 22, 16, 2, '#38424D');
        for (const x of [-14, -3]) rr(g, x, -50, 5, 7, 1, x < -8 ? '#2F86C6' : '#D8402F');
        g.save();
        g.beginPath();
        g.moveTo(-14, -62);
        g.lineTo(-22, -74);
        g.lineTo(-22, -106);
        g.quadraticCurveTo(-8, -114, 6, -106);
        g.lineTo(6, -74);
        g.lineTo(-2, -62);
        g.closePath();
        g.fillStyle = '#CFE8F155';
        g.fill();
        g.save();
        g.clip();
        if (full > 0) box(g, -24, lerp(-60, -104, full), 32, 60, '#5FB3DC');
        g.restore();
        g.strokeStyle = '#8FB4C4';
        g.lineWidth = 2;
        g.stroke();
        g.restore();
        if (full < 0.1) {
          oval(g, 16, 6, 6, 3, '#F4F7FA');
          rr(g, 18, -6, 10, 12, 2, '#F4F7FA');
        }
        if (k < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(34, 8);
          g.rotate(0.1);
          line(g, 3.5, '#8A5A34', 0, 0, 0, -128);
          poly(g, '#D8402F', -7, -118, 7, -118, 4, -42, -4, -42);
          poly(g, '#F6F1E4', -2, -118, 2, -118, 1, -42, -1, -42);
          g.restore();
        }
      },
      B(g, { s, h }) {
        const k = h.on ? ease(s) : 1;
        if (k > 0) {
          g.save();
          g.globalAlpha = clamp(k * 2, 0, 1);
          line(g, 5, '#8A5A34', 56, WALK * 0.6, 56, -190);
          g.translate(56, -190);
          const w = 112 * k + 8;
          g.fillStyle = '#D8402F';
          g.beginPath();
          g.moveTo(-w, 14);
          g.quadraticCurveTo(-w * 0.6, -44, 0, -52);
          g.quadraticCurveTo(w * 0.6, -44, w, 14);
          g.closePath();
          g.fill();
          for (const [a, b] of [
            [-0.62, -0.22],
            [0.22, 0.62],
          ]) {
            g.fillStyle = '#F6F1E4';
            g.beginPath();
            g.moveTo(w * a, 12);
            g.quadraticCurveTo(w * a * 0.66, -38, 0, -52);
            g.quadraticCurveTo(w * b * 0.66, -38, w * b, 12);
            g.closePath();
            g.fill();
          }
          box(g, -w, 11, w * 2, 5, '#8E2A20');
          g.restore();
        }
        if (h.dim > 0) {
          box(g, -900, -620, 1800, 1000, `rgba(255,176,60,${0.2 * h.dim})`);
          radial(g, 120, -420, 250, [
            [0, `rgba(255,244,200,${0.85 * h.dim})`],
            [0.2, `rgba(255,220,130,${0.5 * h.dim})`],
            [1, 'rgba(255,200,90,0)'],
          ]);
        }
      },
    },
    cargo: {
      k: 'fall',
      x: 878,
      tag: [-90, -150],
      at: [2, -56],
      r: 52,
      w: 9,
      who: 'jaber',
      near: 'عند باب الحاوية الخضراء',
      t: 'بضاعة تستند إلى باب الحاوية',
      cue: 'الباب منتفخ، ومن يفتحه تقع عليه.',
      safe: 'الحاوية مفتوحة، وبضاعتها على منصة.',
      fix: [
        ['فكها بحبل من بعيد وأفرغها', 8, 3, 'rope'],
        ['اربط الباب بحزام قبل فتحه', 3, 2, 'lock'],
        ['اكتب: افتحه ببطء', 1, 1, 'note'],
      ],
      out: [
        'البضاعة على المنصة، وجابر يعدها.',
        'فتح جابر الباب شبرا، وأمسكه الحزام.',
        'ابتعد جابر قبل أن ينفتح الباب.',
        'انفتح الباب، ووقعت الصناديق على جابر.',
      ],
      wk: { 2: 'فتحه ببطء، فدفعته الصناديق بسرعة.' },
      ev: [
        'use',
        {
          dx: 60,
          pose: 'pull',
          px: 8,
          y: -58,
          hit: 'knock',
          rr: 62,
          f: (h, dt, k) => {
            if (Math.random() < 0.12) snd.wood();
          },
          on: (h) => {
            h.burst = 1;
            snd.crash();
            for (let i = 0; i < 7; i++)
              crate(884, -30 - i * 14, {
                vx: 60 + i * 26 + Math.random() * 40,
                vy: -60 - i * 26,
                va: 3 + Math.random() * 4,
                w: 36,
                h: 30,
                fl: WALK + 4 + (i % 3) * 8,
                rest: ((i % 5) - 2) * 0.16,
                art: (g, x, y) => carton(g, x, y, 36, 30, i % 4),
                on: (p) => {
                  if (!i) snd.thud();
                  dust(p.x, WALK, 5);
                },
              });
            boom(0.9);
          },
          after: async (w, h) => {
            h.burst = 1;
            snd.crash();
            boom(0.9);
            for (let i = 0; i < 7; i++)
              crate(884, -30 - i * 14, {
                vx: 20 + i * 17,
                vy: -40 - i * 22,
                va: 3 + Math.random() * 3,
                w: 36,
                h: 30,
                fl: WALK + 4 + (i % 3) * 8,
                rest: ((i % 5) - 2) * 0.16,
                art: (g, x, y) => carton(g, x, y, 36, 30, i % 4),
                on: (p) => dust(p.x, WALK, 5),
              });
            await wait(0.8);
          },
          mid: async (w, h) => {
            await anim(0.4, (k) => (h.e = 0.8 * k));
            snd.thud();
            shake(0.3);
            good(886, -58, 50);
            await anim(0.5, (k) => (h.e = 0.8 * (1 - k)));
          },
        },
      ],
      W: { 2: ['note', -68, -70, 'افتحه|ببطء', { fs: 12.5 }] },
      F: { 0: { dx: 96, p: 'pull', mv: 20, s: 'wood' }, 1: { dx: 52, p: 'reach', s: 'metal' } },
      A(g, { s, m, h }) {
        const op = h.burst || s > 0.5 || !h.on,
          k = h.on ? out3(clamp((s - 0.4) / 0.6, 0, 1)) : 1;
        if (op) {
          poly(g, '#14181D', -18, -114, 10, -104, 10, 10, -18, 2);
          poly(g, '#3B7F5B', 10, -104, 46, -92, 46, 26, 10, 10);
          poly(g, '#285C40', 10, -104, 16, -102, 16, 13, 10, 10);
          for (const y of [-70, -30]) line(g, 3, '#8D99A6', 22, y, 42, y + 4);
          if (!h.burst) {
            g.save();
            g.globalAlpha = clamp(k * 2, 0, 1);
            g.translate(96, 16);
            pallet(g, -46, 0, 92);
            for (let r = 0; r < 3; r++)
              for (let i = 0; i < 2; i++) carton(g, -42 + i * 43, -15 - r * 32, 41, 31, (r + i) % 4, i ? { lab: 1 } : {});
            g.restore();
          }
          return;
        }
        const b = 9 + (h.e || 0) * 13 + Math.sin(clk * 22) * (h.e || 0) * 1.5;
        g.fillStyle = '#3B7F5B';
        g.beginPath();
        g.moveTo(-18, -114);
        g.lineTo(10, -104);
        g.quadraticCurveTo(10 + b * 2.2, -48, 10, 10);
        g.lineTo(-18, 2);
        g.closePath();
        g.fill();
        g.strokeStyle = '#285C40';
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(-4, -109);
        g.quadraticCurveTo(-4 + b * 1.7, -50, -4, 6);
        g.stroke();
        for (const u of [0.3, 0.75]) {
          const x = lerp(-18, 10, u);
          g.strokeStyle = '#C9D3DA';
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(x, -108);
          g.quadraticCurveTo(x + b * 1.6, -50, x, 4);
          g.stroke();
        }
        rr(g, -4 + b * 0.9, -54, 16, 6, 2, '#D8402F');
        poly(g, '#C69A62', 12 + b * 0.9, -34, 22 + b, -30, 22 + b, -12, 11 + b * 0.6, -10);
        poly(g, '#95693A', 22 + b, -30, 25 + b, -27, 25 + b, -14, 22 + b, -12);
        if (m < 0.5)
          for (const y of [-78, -24]) {
            g.strokeStyle = '#FF6A58';
            g.lineWidth = 2.4;
            g.beginPath();
            g.moveTo(20 + b, y);
            g.lineTo(32 + b + Math.sin(clk * 6) * 2, y);
            g.moveTo(27 + b, y - 4);
            g.lineTo(32 + b + Math.sin(clk * 6) * 2, y);
            g.lineTo(27 + b, y + 4);
            g.stroke();
          }
        if (m > 0) {
          const q = out3(m);
          for (const y of [-76, -28]) {
            g.strokeStyle = '#F26B21';
            g.lineWidth = 7;
            g.beginPath();
            g.moveTo(-64, y - 2);
            g.lineTo(lerp(-64, -4, q), y);
            if (q > 0.6) g.quadraticCurveTo(8 + b, y + 2, 14 + b * 0.8, y + 6);
            g.stroke();
          }
          rr(g, -40, -82, 18, 12, 2, '#38424D');
          rr(g, -40, -34, 18, 12, 2, '#38424D');
        }
      },
    },
    slipw: {
      k: 'fall',
      x: 1016,
      tag: [-60, -40],
      at: [0, 4],
      r: 60,
      w: 10,
      who: 'karim',
      near: 'بعد الحاوية الخضراء',
      t: 'فتحة قوارب بلا سور',
      cue: 'تصل إلى ممر العمال، وتحتها ماء عميق.',
      safe: 'فوق الفتحة شبك حديد ثابت.',
      fix: [
        ['غطها بشبك حديد', 8, 3, 'net'],
        ['ركب سورا أمامها', 4, 2, 'rail'],
        ['ضع مخروطا أمامها', 1, 1, 'cone'],
      ],
      out: ['مر كريم فوق شبك الحديد.', 'دار كريم حول السور.', 'وقف كريم، ورأس حذائه فوق الماء.', 'سقط كريم في الماء، وأخرجه زملاؤه.'],
      wk: { 2: 'كانت عيناه في الهاتف، ولم ير المخروط.' },
      ev: [
        'walk',
        {
          p: 'phone',
          hit: 'sink',
          hx: 60,
          cut: 32,
          y: 12,
          at: 104,
          dc: '#BFE6F5',
          f: (h, dt, k, w) => {
            w.y += (20 - w.y) * Math.min(1, dt * 2.6);
          },
          after: async (w) => {
            await lane(w, WALK, 0.3);
          },
          on: () =>
            wait(0.22).then(() => {
              splash(1034, 18, 26);
              splash(1000, 14, 16);
              noise(0.7, 0.6, { f: 900, q: 0.6 });
            }),
        },
      ],
      W: { 1: ['rail', 0, 33, '', { w: 176, h: 58 }], 2: ['cone', 88, 30] },
      F: { 0: { dx: 102, p: 'crouch', s: 'metal', e: 'thud' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        const P = [-64, -57, 64, -57, 82, 30, -82, 30];
        poly(g, '#4A535A', -70, -57, 70, -57, 90, 36, -90, 36);
        poly(g, '#1D4560', ...P);
        g.save();
        g.beginPath();
        g.moveTo(-64, -57);
        g.lineTo(64, -57);
        g.lineTo(82, 30);
        g.lineTo(-82, 30);
        g.closePath();
        g.clip();
        for (let i = 0; i < 11; i++) {
          const y = -54 + i * 8.5,
            x = Math.sin(clk * 1.2 + i * 1.7) * 12;
          g.strokeStyle = i % 3 ? '#3F7EA6' : '#9FD3EC';
          g.lineWidth = i % 3 ? 2 : 1.5;
          g.beginPath();
          g.moveTo(-70 + x + ((i * 37) % 60), y);
          g.quadraticCurveTo(-54 + x + ((i * 37) % 60), y - 4, -36 + x + ((i * 37) % 60), y);
          g.stroke();
          g.beginPath();
          g.moveTo(10 - x + ((i * 23) % 50), y + 3);
          g.quadraticCurveTo(24 - x + ((i * 23) % 50), y - 1, 40 - x + ((i * 23) % 50), y + 3);
          g.stroke();
        }
        poly(g, '#0B101A66', -64, -57, 64, -57, 66, -46, -66, -46);
        g.restore();
        for (const x of [-64, -46]) line(g, 3, '#8D99A6', x, 32, x, -2);
        for (let i = 0; i < 3; i++) line(g, 3, '#8D99A6', -64, 28 - i * 11, -46, 28 - i * 11);
        if (s > 0) {
          const q = out3(s);
          g.save();
          g.globalAlpha = clamp(s * 2, 0, 1);
          g.translate(0, (1 - q) * -22);
          poly(g, '#59636E99', -66, -57, 66, -57, 86, 33, -86, 33);
          g.strokeStyle = '#8D99A6';
          g.lineWidth = 3;
          for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            g.beginPath();
            g.moveTo(lerp(-66, 66, u), -57);
            g.lineTo(lerp(-86, 86, u), 33);
            g.stroke();
          }
          g.strokeStyle = '#C9D3DA';
          g.lineWidth = 3;
          for (let i = 0; i <= 8; i++) {
            const u = i / 8,
              x = lerp(66, 86, u);
            g.beginPath();
            g.moveTo(-x, lerp(-57, 33, u));
            g.lineTo(x, lerp(-57, 33, u));
            g.stroke();
          }
          g.restore();
        } else if (m < 0.5 && h.on) {
          g.strokeStyle = '#FF6A58';
          g.lineWidth = 2.2;
          g.setLineDash([6, 6]);
          g.beginPath();
          g.moveTo(-86, 34);
          g.lineTo(86, 34);
          g.stroke();
          g.setLineDash([]);
        }
      },
    },
    hang: {
      k: 'crash',
      x: 1132,
      tag: [-70, -190],
      at: [0, -292],
      r: 78,
      w: 10,
      who: 'hasan',
      near: 'فوق فتحة القوارب',
      cz: 1.12,
      cy: -200,
      t: 'رافعة تنقل حاوية فوق رؤوس العمال',
      cue: 'الريح تهزها، وطريقها يمر فوق الممر.',
      safe: 'طريق الرافعة فوق البحر، لا فوق العمال.',
      fix: [
        ['غير طريق الرافعة إلى البحر', 5, 3, 'arrow'],
        ['ركب صفارة وحاجزا تحتها', 4, 2, 'alarm'],
        ['اكتب: انظر إلى أعلى', 1, 1, 'note'],
      ],
      out: [
        'مرت الحاوية فوق البحر، بعيدا عن حسن.',
        'سمع حسن الصفارة، ووقف خارج الحاجز.',
        'ابتعد حسن، ونزلت الحاوية مكانه.',
        'نزلت الحاوية فجأة، وضرب طرفها كتف حسن.',
      ],
      wk: { 2: 'من ينظر إلى أعلى لا يرى طريقه.' },
      ev: [
        async (h, d) => {
          const w = place(crew.hasan, d.x + 300);
          look(d.x + 2, 1.13, -196);
          stand(d.x - 140);
          w.prop = PROP('clip');
          w.arms = 'clip';
          w.mood = 'down';
          const med = h.lv === 2;
          await go(w, d.x + (med ? 150 : 8), 150, 'clip');
          if (h.lv >= 2) {
            if (med) {
              w.d = -1;
              snd.siren();
              await anim(0.8, (k) => (h.a = Math.sin(k * 9) * 0.05 * (1 - k)));
              good(d.x, -250, 80);
            } else await wait(0.5);
            result('hang', med ? 'medium' : 'strong');
            await wait(0.95);
            if (med) await lane(w, 94);
            leave(w, d.x - 360, 150, 'clip');
            await wait(0.5);
            return;
          }
          let q = 0;
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x, -290 + h.py],
            rr: 84,
            f: (dt, k) => {
              h.a = Math.sin(clk * 5) * 0.05 * (1 + k);
              h.py = 26 * k * k;
              q -= dt;
              if (q < 0) {
                q = 0.24;
                snd.metal();
              }
            },
          });
          const a0 = h.a,
            p0 = h.py;
          if (R === 'save') {
            w.mood = 'shock';
            w.arms = null;
            toss(w, 'clip', { vx: 20, vy: -120 });
            w.prop = null;
            const m = go(w, d.x + 196, 310);
            await wait(0.22);
            await anim(0.46, (k) => {
              h.py = lerp(p0, 262, k * k);
              h.a = lerp(a0, 0, k);
            });
            snd.crash();
            snd.thud();
            boom(1.5);
            for (let i = 0; i < 6; i++) dust(d.x - 100 + i * 40, WALK, 8);
            await m;
            w.d = -1;
            setPose(w, 'shock');
            result('hang', 'save');
            await wait(1.2);
            w.mood = 'calm';
            leave(w, d.x + 380, 150);
            await wait(0.35);
          } else {
            await anim(0.26, (k) => {
              h.py = lerp(p0, 118, k * k);
              h.a = lerp(a0, 0.1, k);
            });
            snd.crack();
            anim(0.7, (k) => (h.a = 0.1 * Math.cos(k * 9) * (1 - k)));
            await REACT.knock(w, h, d, { p: 'clip', D: 1, dx: 74 });
            w.hurt = 'arm';
            result('hang', 'hit');
            await wait(1.7);
          }
        },
        {},
      ],
      W: {},
      F: { 0: { dx: -70, p: 'wave', s: 'radio' }, 1: { dx: 54, p: 'crouch', s: 'metal' }, 2: { dx: -40, p: 'reach', s: 'wood' } },
      A(g, { s, m, w, h }) {
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          post15(g, 104, 4, 96);
          OV.alarm(g, 104, -104, q, '');
          g.restore();
        }
        if (w > 0) {
          g.save();
          g.globalAlpha = clamp(w * 2, 0, 1);
          post15(g, -88, 6, 78);
          paper(g, -88, -82, 52, 34, -0.05, 'انظر إلى|أعلى', { fs: 11.5 });
          g.restore();
        }
      },
      B(g, { s, m, h }) {
        if (m > 0) OV.tape(g, 0, WALK + 26, m, '', { w: 210 });
        const k = h.on ? ease(s) : 1;
        g.save();
        if (k > 0) {
          g.translate(k * 30, -k * 30);
          g.globalAlpha = 1 - k * 0.0;
        }
        if (k >= 1 && !h.on) {
          g.restore();
          return;
        }
        if (k > 0) {
          g.globalAlpha = 1 - clamp((k - 0.5) * 2, 0, 1);
        }
        if (k < 1) {
          g.translate(0, h.py);
          const sw = h.a + Math.sin(clk * 0.9) * 0.018;
          g.translate(0, -560);
          g.rotate(sw * 0.45);
          g.translate(0, 560);
          for (const x of [-26, 26]) line(g, 3, '#20262D', x * 0.35, -1100, x, -372);
          rr(g, -34, -378, 68, 16, 3, '#E3B62B');
          for (const x of [-84, 84]) line(g, 3, '#20262D', x < 0 ? -28 : 28, -364, x, -338);
          container(g, -96, -240, 192, 98, CTN[4]);
          rr(g, -40, -308, 80, 26, 2, CTN[4][0]);
          txt(g, '12 طن', 0, -289, '800 18px ' + F1, '#F6EFDD');
        }
        g.restore();
        if (k < 1 && h.on && s < 0.5) {
          oval(g, 0, WALK + 2, lerp(70, 100, clamp(h.py / 240, 0, 1)), 9, `rgba(8,12,18,${0.24 + 0.2 * clamp(h.py / 240, 0, 1)})`);
        }
      },
    },
    moor: {
      k: 'crash',
      x: 1212,
      tag: [24, -66],
      at: [-44, -40],
      r: 58,
      w: 10,
      who: 'walid',
      near: 'بجوار حاوية الميناء',
      cz: 1.18,
      cy: -120,
      t: 'حبل سفينة مشدود حتى آخره',
      cue: 'خيوطه تتقطع، وإذا انقطع ارتد كالسوط.',
      safe: 'الحبل جديد ومرتخ.',
      fix: [
        ['أرخ الحبل وركب غيره', 7, 3, 'rope'],
        ['ارسم منطقة خطر وأغلقها', 3, 2, 'tape'],
        ['اكتب: انتبه للحبل', 1, 1, 'note'],
      ],
      out: [
        'ربط وليد حبلا جديدا مرتخيا.',
        'انقطع الحبل، وارتد داخل المنطقة المغلقة.',
        'ابتعد وليد قبل أن ينقطع الحبل.',
        'انقطع الحبل، وضرب ساقي وليد.',
      ],
      wk: { 2: 'وقف بعيدا بخطوتين، ووصل إليه الحبل.' },
      ev: [
        'use',
        {
          dx: 64,
          z: 1.18,
          cy: -116,
          cx: 4,
          pose: 'pull',
          px: -44,
          y: -42,
          rr: 66,
          hit: 'knock',
          word: 'ابتعد!',
          f: (h, dt, k) => {
            if (Math.random() < 0.14) snd.wood();
          },
          on: (h) => {
            h.burst = 1;
            snd.crack();
            snd.slip();
            h.a = 0;
            anim(0.7, (k) => (h.a = k));
          },
          after: async (w, h) => {
            h.burst = 1;
            snd.crack();
            snd.slip();
            boom(0.6);
            await anim(0.7, (k) => (h.a = k));
          },
          mid: async (w, h) => {
            setPose(w, 'idle');
            await go(w, 1376, 190);
            w.d = -1;
            h.burst = 1;
            snd.crack();
            snd.slip();
            boom(0.6);
            await anim(0.7, (k) => (h.a = k));
            good(1212, -10, 60);
          },
        },
      ],
      W: {},
      F: { 0: { dx: 52, p: 'pull', s: 'wood' }, 1: { dx: 84, p: 'crouch', s: 'card' }, 2: { dx: 46, p: 'reach', s: 'wood' } },
      A(g, { s, m, w, h }) {
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = 0.85 * clamp(m * 2, 0, 1);
          poly(g, '#D8402F55', -104 * q, 10, 96 * q, 10, 112 * q, 74, -122 * q, 74);
          g.strokeStyle = '#D8402F';
          g.lineWidth = 4;
          g.setLineDash([14, 9]);
          poly(g, null, -104 * q, 10, 96 * q, 10, 112 * q, 74, -122 * q, 74);
          g.stroke();
          g.setLineDash([]);
          g.restore();
        }
        const ex = -116,
          ey = -128,
          bx = 0,
          by = 8,
          E = h.e || 0;
        g.lineCap = 'round';
        if (h.burst) {
          const k = h.a;
          g.strokeStyle = '#C9A878';
          g.lineWidth = 7;
          g.beginPath();
          g.moveTo(bx, by);
          const t = k * 7;
          g.bezierCurveTo(
            bx + 30 * Math.sin(t),
            by - 70 * (1 - k),
            bx + 90 * Math.sin(t + 0.8) * (1.1 - k * 0.4),
            by - 60 * (1 - k) + 20,
            bx + 70 + 70 * Math.sin(t) * (1 - k),
            by + 22,
          );
          g.stroke();
          line(g, 6, '#C9A878', ex, ey, ex + 6, ey + 34);
        } else {
          const sag = s > 0.5 || !h.on ? 46 : 0,
            j = E * Math.sin(clk * 60) * 1.8,
            mx = (ex + bx) / 2 + 4,
            my = (ey + by) / 2 + sag + j,
            c = s > 0.5 || !h.on ? ['#2F6B9C', '#6DA9D6'] : ['#A8865A', '#E3C897'];
          g.strokeStyle = c[0];
          g.lineWidth = 8;
          g.beginPath();
          g.moveTo(ex, ey);
          g.quadraticCurveTo(mx, my + sag * 0.6, bx, by);
          g.stroke();
          g.strokeStyle = c[1];
          g.lineWidth = 2.2;
          g.setLineDash([6, 5]);
          g.beginPath();
          g.moveTo(ex, ey - 1);
          g.quadraticCurveTo(mx, my + sag * 0.6 - 1, bx, by - 1);
          g.stroke();
          g.setLineDash([]);
          if (s < 0.5 && h.on) {
            oval(g, mx, my, 8, 6, '#5A7A8C', 0.8);
            line(g, 2, '#C9A878', mx - 8, my - 9, mx + 8, my + 10);
            for (const [a, b, e, f] of [
              [-9, -8, -20, -2],
              [-8, -10, 2, -20],
              [8, 8, 20, 3],
              [9, 10, 3, 21],
              [0, 0, 13, -9],
            ])
              line(g, 1.8, '#E3C897', mx + a, my + b, mx + e, my + f);
          }
        }
        oval(g, 0, 30, 30, 7, '#0B101A55');
        rr(g, -15, -4, 30, 34, 5, '#20262D');
        rr(g, -15, -4, 9, 34, 4, '#38424D');
        oval(g, 0, -6, 24, 8, '#38424D');
        oval(g, 0, -8, 22, 6.5, '#59636E');
        for (const y of [6, 13]) rr(g, -19, y, 38, 6, 3, s > 0.5 || !h.on ? '#2F6B9C' : '#C9A878');
        if (w > 0) {
          g.save();
          g.globalAlpha = clamp(w * 2, 0, 1);
          post15(g, 64, 12, 74);
          paper(g, 64, -74, 48, 32, 0.05, 'انتبه|للحبل', { fs: 11.5 });
          g.restore();
        }
      },
      B(g, { m }) {
        if (m > 0) OV.tape(g, 6, WALK + 38, m, '', { w: 190 });
      },
    },
    snake: {
      k: 'tox',
      x: 1868,
      tag: [66, -96],
      at: [0, -34],
      r: 58,
      w: 10,
      who: 'salwa',
      near: 'عند الحاوية البرتقالية',
      t: 'ثعبان في حاوية موز',
      cue: 'ترك جلده عند الباب، والباب مفتوح.',
      safe: 'الحاوية مقفلة حتى يفحصها المختص.',
      fix: [
        ['أغلقها واستدع مختصا', 5, 3, 'lock'],
        ['وزع قفازات جلد سميكة', 3, 2, 'glove'],
        ['اكتب: انتبه', 1, 1, 'note'],
      ],
      out: [
        'أخرج المختص الثعبان، ثم دخل العمال.',
        'عض الثعبان القفاز، ولم يصل إلى يد سلوى.',
        'سحبت سلوى يدها قبل أن يلدغها.',
        'لدغ الثعبان يد سلوى، ونقلت إلى المستشفى.',
      ],
      wk: { 2: 'قرأت: انتبه، ولم تعرف من أي شيء.' },
      ev: [
        'use',
        {
          dx: 58,
          pose: 'stoop',
          px: 6,
          y: -46,
          hit: 'cut',
          hs: 'crack',
          rr: 58,
          word: 'أبعدي يدك!',
          f: (h, dt, k) => {
            if (Math.random() < dt * 7) noise(0.1, 0.12, { f: 6200, q: 2 });
          },
          on: (h) => {
            anim(0.1, (k) => (h.a = k))
              .then(() => wait(0.25))
              .then(() =>
                anim(0.5, (k) => {
                  h.a = 1 - k;
                  h.e = 1 - k;
                }),
              );
          },
          mid: async (w, h) => {
            setPose(w, 'stoop');
            await anim(0.5, (k) => (h.e = k));
            snd.crack();
            await anim(0.1, (k) => (h.a = k));
            good(1880, -46, 46);
            w.mood = 'shock';
            w.q.lean.s = -4;
            await wait(0.25);
            await anim(0.4, (k) => {
              h.a = 1 - k;
              h.e = 1 - k;
            });
            await go(w, 1950, 220);
            w.d = -1;
            await wait(0.2);
          },
        },
      ],
      W: { 1: ['glv', -84, 16], 2: ['note', -72, -72, 'انتبه', { fs: 15, w: 48, h: 26 }] },
      F: { 0: { dx: 56, p: 'push', mv: -14, s: 'metal' } },
      gl: (h) => null,
      A(g, { s, m, h }) {
        const k = h.on ? ease(s) : 1;
        box(g, -42, -108, 84, 106, '#0E1216');
        if (k < 1) {
          box(g, -42, -108, 84, 106, '#1A130C');
          for (const [x, y, i] of [
            [-38, -4, 0],
            [4, -4, 1],
            [-20, -44, 2],
            [14, -44, 3],
          ]) {
            box(g, x, y - 32, 36, 32, '#7A5A34');
            box(g, x, y - 32, 36, 3, '#A8824E');
            for (let j = 0; j < 4; j++) {
              g.strokeStyle = (i + j) % 3 ? '#D9B02A' : '#B8921C';
              g.lineWidth = 5;
              g.lineCap = 'round';
              g.beginPath();
              g.arc(x + 7 + j * 7, y - 38, 6, 0.4, 2.5);
              g.stroke();
            }
          }
          const e = h.e || 0,
            a = h.a || 0;
          if (!h.hide) {
            const bl = (clk * 0.7) % 1 < 0.06;
            if (e < 0.05 && !bl) for (const x of [-6, 3]) oval(g, x, -60, 2.2, 2.2, '#D9F25C');
            if (e >= 0.05) {
              g.strokeStyle = '#5F7A3A';
              g.lineWidth = 9;
              g.lineCap = 'round';
              const hx = lerp(-2, 24 + a * 22, e),
                hy = lerp(-58, -50 + a * 4, e);
              g.beginPath();
              g.moveTo(-24, -34);
              g.bezierCurveTo(-30, -74, -4, -30 + Math.sin(clk * 6) * 3, lerp(-6, 6, e), -44);
              g.quadraticCurveTo(lerp(-4, 16, e), -62 - e * 8 * (1 - a), hx, hy);
              g.stroke();
              g.strokeStyle = '#C9B84A';
              g.lineWidth = 2.5;
              g.setLineDash([5, 7]);
              g.stroke();
              g.setLineDash([]);
              oval(g, hx + 4, hy, 9, 6, '#5F7A3A', 0.15);
              oval(g, hx + 7, hy - 2, 1.6, 1.6, '#F2E24A');
              line(g, 1.5, '#D8402F', hx + 12, hy + 1, hx + 19, hy + Math.sin(clk * 20) * 2);
            }
          }
          g.strokeStyle = '#C9BE9A';
          g.lineWidth = 7;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(-30, 8);
          g.bezierCurveTo(-14, -2, -4, 18, 12, 8);
          g.bezierCurveTo(22, 2, 34, 14, 40, 8);
          g.stroke();
          g.strokeStyle = '#8F8460';
          g.lineWidth = 7;
          g.setLineDash([2, 5]);
          g.stroke();
          g.setLineDash([]);
        }
        const X = lerp(42, -42, k);
        if (k < 1) {
          poly(g, '#B97A20', 42, -112, lerp(92, 42, k), -122 + k * 10, lerp(92, 42, k), 14 - k * 12, 42, 2);
          poly(g, '#97641A', 42, -112, 47, -113, 47, 3, 42, 2);
        }
        if (k > 0) {
          g.save();
          g.globalAlpha = clamp(k * 1.5, 0, 1);
          box(g, -44, -112, 88, 114, '#C98A2B');
          for (let i = 0; i < 7; i++) box(g, -38 + i * 12, -106, 5, 102, '#97641A');
          for (const x of [-14, 14]) {
            box(g, x - 2, -110, 4, 110, '#C9D3DA');
          }
          rr(g, -24, -60, 48, 9, 2, '#8D99A6');
          rr(g, -9, -64, 18, 18, 3, '#F2C119');
          if (h.on || 1) {
            rr(g, -22, -100, 44, 28, 2, '#F6F1E4');
            txt(g, 'للفحص', 0, -82, '800 12px ' + F1, '#C23B2C');
          }
          g.restore();
        }
      },
    },
    locks: {
      k: 'fall',
      x: 2220,
      tag: [-120, -110],
      at: [62, -124],
      r: 66,
      w: 10,
      who: 'yaser',
      near: 'فوق الحاوية الحمراء',
      cz: 1.02,
      cy: -176,
      t: 'حاوية عليا بلا أقفال',
      cue: 'مالت عن مكانها، والريح تزيد.',
      safe: 'الحاوية العليا مقفلة من أركانها.',
      fix: [
        ['أعد رصها واقفل أركانها', 9, 3, 'lock'],
        ['اربطها بكابلات من حديد', 4, 2, 'rope'],
        ['اكتب: انتبه وقت الريح', 1, 1, 'note'],
      ],
      out: [
        'الحاوية ثابتة، وياسر يمر بجوارها.',
        'هزتها الريح، وشدتها الكابلات.',
        'ابتعد ياسر، ووقعت الحاوية.',
        'وقعت الحاوية، وضرب طرفها ياسر.',
      ],
      wk: { 2: 'لم يعرف أحد متى تأتي الريح.' },
      ev: [
        'topple',
        {
          dir: 1,
          wx: 292,
          s0: 470,
          len: 296,
          cx: 186,
          sx: 70,
          fc: -1,
          p: 'clip',
          pose: 'clip',
          mx: 92,
          my: -164,
          z: 0.98,
          cy: -150,
          T: 1.5,
          s: 'metal',
          tf: 0.62,
          cols: ['#C98A2B', '#8D99A6', '#E9B460'],
          n: 20,
          on: () => {
            for (let i = 0; i < 5; i++) dust(2440 + i * 16, WALK, 6);
          },
        },
      ],
      W: { 2: ['note', -60, -52, 'انتبه|وقت الريح', { fs: 11, w: 58 }] },
      F: { 0: { z: 190, x: 176, s: 'metal' }, 1: { z: 120, x: 176, s: 'metal' } },
      A(g, { s, m, h }) {
        const k = h.on ? ease(s) : 1,
          a = h.a,
          q = clamp(a / 0.55, 0, 1),
          r = clamp((a - 0.5) / 0.5, 0, 1),
          wb = h.on && a === 0 ? Math.sin(clk * 2.3) * 0.006 * (1 - m) * (1 - k) : 0;
        const x0 = lerp(lerp(-36, 65, smooth(q)), 142, r * r),
          y0 = lerp(-114, -123, r) + Math.sin(r * Math.PI) * 8,
          an = lerp(0, 0.848, r * r) + a * (1 - r) * 0.06 + wb;
        g.save();
        g.translate(lerp(x0, -85, k), y0);
        g.rotate(an * (1 - k));
        container(g, 0, 0, 170, 96, ['#4C7A9C', '#33566F', '#7FAECB']);
        txt(g, 'فارغة', 84, -38, '800 24px ' + F1, '#F6EFDD');
        g.restore();
        for (const x of [-85 + 4, 85 - 4]) {
          if (k > 0.5) {
            rr(g, x - 7, -121, 14, 12, 2, '#F2C119');
            oval(g, x, -115, 3, 3, '#20242B');
          }
        }
        if (h.on && k < 0.3 && a < 0.05 && m < 0.5)
          for (const x of [-30, 128]) {
            g.strokeStyle = '#FF6A58';
            g.lineWidth = 2.4;
            g.setLineDash([4, 4]);
            g.beginPath();
            g.arc(x, -114, 13, 0, TAU);
            g.stroke();
            g.setLineDash([]);
          }
        if (m > 0) {
          const e = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.strokeStyle = '#C9D3DA';
          g.lineWidth = 4;
          for (const [a1, b1, c1, d1] of [
            [-34, -206, -120, -4],
            [132, -206, 148, -4],
          ]) {
            g.beginPath();
            g.moveTo(a1, b1);
            g.lineTo(lerp(a1, c1, e), lerp(b1, d1, e));
            g.stroke();
            rr(g, lerp(a1, c1, 0.7 * e) - 6, lerp(b1, d1, 0.7 * e) - 9, 12, 18, 3, '#F26B21');
          }
          g.restore();
        }
        if (h.on && k < 0.5)
          for (let i = 0; i < 3; i++) {
            const t = (clk * 0.5 + i * 0.33) % 1;
            g.strokeStyle = `rgba(233,242,247,${0.55 * Math.sin(t * Math.PI)})`;
            g.lineWidth = 2.2;
            g.beginPath();
            const x = -190 + t * 330,
              y = -236 + i * 18;
            g.moveTo(x, y);
            g.quadraticCurveTo(x + 24, y - 7, x + 48, y);
            g.stroke();
          }
      },
    },
    reefer: {
      k: 'zap',
      x: 2496,
      tag: [-98, -96],
      at: [-6, 40],
      r: 56,
      w: 9,
      who: 'reda',
      near: 'قبل بوابة الميناء',
      t: 'قابس كهرباء في بركة ماء',
      cue: 'قابس الحاوية المبردة، والتيار فيه.',
      safe: 'القابس معلق، والأرض جافة.',
      fix: [
        ['افصله وارفعه وجفف الماء', 5, 3, 'up'],
        ['ركب قاطعا يفصل وحده', 4, 2, 'bolt'],
        ['اكتب: انتبه للماء', 1, 1, 'note'],
      ],
      out: [
        'القابس معلق، ورضا يمر على أرض جافة.',
        'فصل القاطع التيار قبل أن يصل إلى رضا.',
        'وقف رضا، وقدمه فوق الماء.',
        'وضع رضا قدمه في الماء، فصعقته الكهرباء.',
      ],
      wk: { 2: 'ظن أن الورقة تحذر من الانزلاق فقط.' },
      ev: [
        'walk',
        {
          p: 'box',
          hit: 'zap',
          hx: 44,
          px: -12,
          y: WALK + 2,
          at: 96,
          over: 1,
          f: (h, dt) => {
            if (Math.random() < dt * 9) {
              burst(2484, WALK, 2, ['#CFF1FF', '#FFF6C8'], 130, 3);
              snd.spark();
            }
          },
          mid: (w, h) => {
            burst(2484, WALK, 8, ['#CFF1FF', '#FFF6C8'], 170, 3);
            snd.spark();
            snd.click();
            h.e = 1;
            good(2404, -70, 44);
          },
        },
      ],
      W: {},
      F: { 0: { dx: 58, p: 'crouch', s: 'metal' }, 1: { dx: -60, fc: -1, p: 'reach', s: 'metal' }, 2: { dx: 78, p: 'reach', s: 'wood' } },
      gl: (h) => (h.on && (h.st === 'raw' || h.st === 'weak') && (clk * 1.1) % 1 < 0.16 ? [2484, 36, 44, 0.5, '170,220,255'] : null),
      A(g, { s, m, w, h }) {
        const k = h.on ? ease(s) : 1;
        for (const y of [-104]) {
          rr(g, 46, y, 46, 92, 3, '#8D9CA6');
          for (let i = 0; i < 2; i++) {
            oval(g, 69, -82 + i * 44, 18, 18, '#38424D');
            g.save();
            g.translate(69, -82 + i * 44);
            g.rotate(clk * 7);
            for (let j = 0; j < 4; j++) {
              g.rotate(TAU / 4);
              box(g, -2.5, 2, 5, 14, '#C9D3DA');
            }
            g.restore();
            oval(g, 69, -82 + i * 44, 4, 4, '#59636E');
          }
        }
        txt(g, 'مبردة', -28, -52, '800 26px ' + F1, '#5C8CA0');
        rr(g, -110, -86, 28, 94, 4, '#59636E');
        rr(g, -107, -82, 22, 30, 3, '#2F6B9C');
        oval(g, -96, -67, 7, 7, '#1D4560');
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          rr(g, -107, -46, 22, 30, 3, '#F2C119');
          rr(g, -101, h.e ? -32 : -42, 10, 12, 2, h.e ? '#D8402F' : '#2FBF7A');
          g.restore();
        }
        if (k < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.fillStyle = '#4F8FB8AA';
          g.beginPath();
          g.ellipse(-4, WALK + 4, 72, 14, 0, 0, TAU);
          g.fill();
          g.fillStyle = '#A9D8EE88';
          g.beginPath();
          g.ellipse(-20, WALK, 34, 4, 0, 0, TAU);
          g.fill();
          g.restore();
        }
        g.strokeStyle = '#20262D';
        g.lineWidth = 6;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(-60, -30);
        if (k < 0.5) {
          g.bezierCurveTo(-64, 20, -50, WALK + 12, -26, WALK + 2);
          g.stroke();
          g.save();
          g.translate(-22, WALK);
          g.rotate(0.2);
          rr(g, 0, -8, 24, 15, 4, '#2F6B9C');
          rr(g, 22, -6, 7, 11, 2, '#1D4560');
          for (const y of [-4, 2]) box(g, 28, y, 8, 2.5, '#C9D3DA');
          g.restore();
          if (m < 0.5 && (clk * 1.1) % 1 < 0.16)
            for (let i = 0; i < 4; i++) {
              const a = -Math.random() * Math.PI;
              line(g, 1.9, '#CFF1FF', 14, WALK - 2, 14 + Math.cos(a) * 17, WALK - 2 + Math.sin(a) * 14);
            }
        } else {
          g.quadraticCurveTo(-78, 10, -94, -52);
          g.stroke();
          rr(g, -103, -74, 15, 24, 4, '#2F6B9C');
        }
        if (w > 0) {
          g.save();
          g.globalAlpha = clamp(w * 2, 0, 1);
          post15(g, 62, 12, 76);
          paper(g, 62, -76, 50, 32, -0.05, 'انتبه|للماء', { fs: 11.5 });
          g.restore();
        }
      },
    },
  },
});
