/* ========== 6: مخزن الزجاج ========== */
const sheet = (g, x, y, w, h, a = 1) => {
  g.save();
  g.globalAlpha *= a;
  box(g, x, y - h, w, h, '#A9D9E6CC');
  g.strokeStyle = '#F4FBFD';
  g.lineWidth = 2.5;
  g.strokeRect(x, y - h, w, h);
  poly(g, '#FFFFFF77', x + w * 0.12, y - 4, x + w * 0.34, y - 4, x + w * 0.86, y - h + 4, x + w * 0.64, y - h + 4);
  g.restore();
};
const shards = (g, x, y, n = 9, s = 1) => {
  const rn = rnd(17);
  for (let i = 0; i < n; i++) {
    const a = x + (rn() - 0.5) * 92 * s,
      b = y + (rn() - 0.5) * 20 * s,
      r = (6 + rn() * 11) * s,
      t = rn() * TAU;
    poly(
      g,
      i % 3 ? '#BFE3EE' : '#E8F6FA',
      a + Math.cos(t) * r,
      b + Math.sin(t) * r * 0.5,
      a + Math.cos(t + 2.2) * r * 0.8,
      b + Math.sin(t + 2.2) * r * 0.42,
      a + Math.cos(t + 3.9) * r * 0.7,
      b + Math.sin(t + 3.9) * r * 0.4,
    );
  }
};
stage('glass', {
  load: 'glass',
  cat: [968, -337],
  crew: ['karim', 'hanaa', 'jaber', 'saeed', 'reda', 'walid', 'mona', 'hasan'],
  fine: [
    { at: [1394, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [1137, -144], r: 32, t: 'لوحة الكهرباء مغلقة، ولا شيء أمامها.' },
    { at: [682, -150], r: 38, t: 'قطع خفيفة داخل الرف، والعارضة مستقيمة.' },
    { at: [444, -60], r: 38, t: 'حامل الزجاج فارغ وثابت.' },
  ],
  haz: {
    pane: {
      k: 'fall',
      x: 246,
      tag: [-44, -52],
      at: [8, -88],
      r: 62,
      w: 9,
      who: 'karim',
      near: 'بجوار مخرج الطوارئ',
      t: 'ألواح زجاج واقفة بلا حامل',
      cue: 'تكاد تكون عمودية، ودفعة صغيرة تكفي.',
      safe: 'الألواح مائلة على حاملها ومربوطة.',
      fix: [
        ['انقلها إلى حامل الزجاج', 8, 3, 'shelf'],
        ['اربطها بالجدار بحزام', 3, 2, 'rope'],
        ['اكتب: لا تقترب', 1, 1, 'note'],
      ],
      out: ['أخذ كريم لوحا من الحامل بهدوء.', 'اهتزت الألواح، وشدها الحزام.', 'قفز كريم بعيدا، وتحطم الزجاج.', 'وقعت الألواح على كريم.'],
      wk: { 2: 'اقترب ليأخذ لوحا منها.' },
      ev: [
        'topple',
        {
          dir: 1,
          wx: 88,
          len: 150,
          fc: -1,
          pose: 'reach',
          mx: 26,
          my: -100,
          s: 'metal',
          n: 26,
          cols: ['#DDF1F7', '#A9D9E6', '#FFFFFF'],
          on: (h) => (h.burst = 1),
        },
      ],
      W: {
        1: ['strap', 0, 0, '', { p: [-22, -128, 34, -116, 38, -108, -22, -110], b: [8, -120] }],
        2: ['note', -26, -70, 'لا تقترب', { fs: 11, w: 50, h: 24 }],
      },
      F: { 0: { dx: 60, p: 'pull', mv: 60, s: 'metal' } },
      A(g, { s, m, h }) {
        const k = ease(s);
        rr(g, -26, -6, 20, 12, 2, '#7A5130');
        if (h.burst) {
          shards(g, 76, 26, 16, 1.7);
          shards(g, 60, 40, 10, 1.3);
          return;
        }
        for (let i = 0; i < 5; i++) {
          const a = lerp(lerp(0.045 + i * 0.008, 1.5, h.a), 0, 0),
            x0 = lerp(-8 + i * 7, 196, k),
            y0 = lerp(6, -6, k);
          if (k < 0.5) {
            g.save();
            g.globalAlpha = 1 - k * 2;
            g.translate(-8 + i * 7, 6);
            g.rotate(a);
            const H = 184 - i * 5;
            box(g, 0, -H, 4.5, H, '#A9D9E6');
            box(g, 0, -H, 1.5, H, '#F4FBFD');
            g.restore();
          }
        }
        if (k < 0.5 && h.a < 0.35) {
          g.globalAlpha = (1 - k * 2) * 0.55 * (1 - h.a * 2.5);
          poly(g, '#A9D9E6', -6, 6, 24, 6, 38, -176, 8, -180);
          poly(g, '#FFFFFF', 0, 2, 8, 2, 24, -170, 16, -172);
          g.globalAlpha = 1;
        }
        if (k > 0.5) {
          const q = (k - 0.5) * 2;
          g.save();
          g.translate(198, 0);
          g.globalAlpha = q;
          for (const d of [-1, 1])
            for (let i = 0; i < 3; i++) {
              g.save();
              g.translate(d * (84 - i * 8), -12);
              g.rotate(d * -0.52);
              box(g, -2, -150, 4, 150, '#A9D9E6');
              box(g, -2, -150, 1.5, 150, '#F4FBFD');
              g.restore();
            }
          g.restore();
        }
      },
    },
    binb: {
      k: 'cut',
      x: 622,
      tag: [46, -66],
      at: [0, 2],
      r: 48,
      w: 8,
      who: 'hanaa',
      near: 'أمام الرف الأول',
      t: 'زجاج مكسور في كيس قمامة',
      cue: 'الكيس رقيق، وهناء ستحمله بيدها.',
      safe: 'الزجاج في صندوق صلب عليه اسمه.',
      fix: [
        ['انقله إلى صندوق صلب', 4, 3, 'box'],
        ['ضع الكيس داخل دلو', 2, 2, 'bin'],
        ['اكتب عليه: زجاج', 1, 1, 'note'],
      ],
      out: [
        'حملت هناء صندوقا صلبا.',
        'حملت هناء الدلو، ولم يصل إليها الزجاج.',
        'تركت هناء الكيس قبل أن يلمس ساقها.',
        'خرج الزجاج من الكيس، وجرح ساقها.',
      ],
      wk: { 2: 'قرأتها، ولم تجد وعاء غيره.' },
      ev: ['lift', { p: 'box', dx: 42, hit: 'step', up: 26 }],
      W: { 2: ['note', 0, -6, 'زجاج', { fs: 12, w: 40, h: 20 }] },
      F: { 0: { dx: 46, p: 'crouch', s: 'wood' }, 1: { dx: 46, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 0, WALK + 2, 34, 6, '#0B101A44');
        if (s >= 0.5) {
          if (h.take) return;
          const q = (s - 0.5) * 2;
          g.save();
          g.globalAlpha = q;
          carton(g, -30, WALK, 60, 48, 3);
          box(g, -30, WALK - 30, 60, 14, '#D8402F');
          txt(g, 'زجاج مكسور', 0, WALK - 19.5, '700 10.500px ' + F1, '#fff');
          g.restore();
          return;
        }
        g.save();
        g.globalAlpha = 1 - s * 2;
        g.translate(0, WALK + (h.py || 0));
        if (m > 0) {
          poly(g, '#2F6B8F', -34, -34 * m, 34, -34 * m, 28, 2, -28, 2);
        }
        g.fillStyle = '#23282F';
        g.fill(P2('M-28 0C-38-18-32-44-12-54L12-54C32-44 38-18 28 0Q0 6-28 0Z'));
        g.fillStyle = '#39414B';
        g.fill(P2('M-22-8C-30-22-24-40-10-50C-16-34-16-18-14-4Z'));
        poly(g, '#23282F', -12, -54, 12, -54, 20, -68, 6, -62, 0, -70, -8, -62, -19, -68);
        box(g, -11, -57, 22, 5, '#F2C14E');
        for (const [x, y, a, z] of [
          [28, -26, 0.2, 1],
          [-31, -18, 2.9, 0.9],
          [24, -8, 0.7, 0.8],
          [-20, -42, 3.8, 0.9],
        ]) {
          g.save();
          g.translate(x, y);
          g.rotate(a);
          g.scale(z, z);
          poly(g, '#BFE3EE', -5, -6, 17, 0, -5, 6);
          poly(g, '#F4FBFD', -5, -6, 17, 0, -3, -1);
          g.restore();
        }
        if (m > 0) {
          poly(g, '#2F6B8F', -34, -24 * m, 34, -24 * m, 28, 3, -28, 3);
          poly(g, '#5A95B8', -34, -24 * m, -24, -24 * m, -20, 3, -28, 3);
          rr(g, -37, -29 * m, 74, 7, 3, '#5A95B8');
        }
        g.restore();
      },
    },
    suction: {
      k: 'fall',
      x: 840,
      at: [0, -262],
      r: 60,
      w: 9,
      who: 'jaber',
      near: 'بين الرفين',
      t: 'رافعة زجاج بممص مشقوق',
      cue: 'لوح معلق فوق الطريق منذ أمس.',
      safe: 'الرافعة فارغة، وممصاتها سليمة.',
      fix: [
        ['أنزل اللوح وغير الممص', 6, 3, 'down'],
        ['اربط اللوح بحزام أمان', 3, 2, 'rope'],
        ['ضع مخروطا تحته', 1, 1, 'cone'],
      ],
      out: [
        'مر جابر، ولا شيء فوقه.',
        'انفلت الممص، وأمسك الحزام اللوح.',
        'ابتعد جابر، وتحطم اللوح على الأرض.',
        'انفلت الممص، وسقط اللوح على جابر.',
      ],
      wk: { 2: 'دار حول المخروط، واللوح أعرض منه.' },
      ev: [
        'drop',
        {
          ox: 0,
          oy: -206,
          w: 78,
          h: 104,
          p: 'clip',
          s: 'metal',
          tilt: 0.1,
          va: 0.3,
          gone: 1,
          n: 30,
          cols: ['#DDF1F7', '#A9D9E6', '#FFFFFF'],
          art: (g, x, y) => sheet(g, x, y, 78, 104),
        },
      ],
      W: { 2: ['cone', -4, WALK + 16] },
      F: { 0: { dx: 48, p: 'up', s: 'metal' }, 1: { z: 150, x: 52, s: 'metal' } },
      A(g, { s, m, h }) {
        line(g, 4, '#59636E', 0, -474, 0, -356);
        rr(g, -46, -366, 92, 12, 4, '#F2B705');
        box(g, -46, -366, 92, 4, '#FFDF6B');
        for (const x of [-30, 30]) {
          line(g, 4, '#38424D', x, -354, x, -338);
          oval(g, x, -332, 14, 7, '#20242B');
          oval(g, x, -334, 10, 4, '#3E4853');
        }
        if (s < 0.6) {
          g.strokeStyle = '#FF6A58';
          g.lineWidth = 2.4;
          g.beginPath();
          g.moveTo(22, -337);
          g.lineTo(28, -332);
          g.lineTo(26, -329);
          g.lineTo(35, -326);
          g.stroke();
        }
        if (!h.hide && s < 1) {
          const k = ease(s);
          g.save();
          g.translate(-30, -326);
          g.rotate(h.a + (s < 0.05 ? 0.05 : 0));
          g.translate(30, 0);
          g.globalAlpha = 1;
          sheet(g, -39, lerp(120, 322, k), 78, lerp(104, 104, k));
          if (m > 0) {
            g.strokeStyle = '#F26B21';
            g.lineWidth = 6;
            g.beginPath();
            g.moveTo(-24, -34);
            g.lineTo(-24, lerp(-34, 122, m));
            if (m > 0.9) {
              g.lineTo(24, 122);
              g.lineTo(24, -34);
            }
            g.stroke();
          }
          g.restore();
        } else if (s >= 1 && h.on) {
          sheet(g, -39, 2, 78, 104);
        }
      },
    },
    strapc: {
      k: 'cut',
      x: 1208,
      tag: [56, -50],
      at: [4, -58],
      r: 50,
      w: 8,
      who: 'saeed',
      near: 'على منصة السيراميك',
      t: 'شريط حديد مشدود حول السيراميك',
      cue: 'إذا قطعه أحد وهو مشدود ارتد مثل السوط.',
      safe: 'حول السيراميك شريط بلاستيك مرن.',
      fix: [
        ['استبدله بشريط بلاستيك', 5, 3, 'split'],
        ['ضع أداة ترخيه قبل القطع', 3, 2, 'wrench'],
        ['وزع نظارات واقية', 2, 1, 'gog'],
      ],
      out: [
        'قطع سعيد شريط البلاستيك، ولم يرتد.',
        'أرخى سعيد الشريط أولا، ثم قطعه.',
        'أبعد سعيد وجهه، وارتد الشريط في الهواء.',
        'ارتد الشريط، وجرح يد سعيد.',
      ],
      wk: { 2: 'حمت النظارة عينيه، لا يده.' },
      ev: [
        'use',
        {
          dx: 66,
          p: 'tool1',
          pose: 'reach',
          px: 30,
          y: -60,
          hit: 'cut',
          hs: 'crack',
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 3; i++) bolt(1240, -60, 1290 + i * 14, -120 + i * 40, 0.12);
          },
          after: async (w, h) => {
            h.burst = 1;
            snd.crack();
            for (let i = 0; i < 2; i++) bolt(1240, -60, 1262, -150 + i * 20, 0.14);
          },
        },
      ],
      W: { 2: ['gog', -82, 8] },
      F: { 0: { dx: 62, s: 'metal' }, 1: { dx: 62, p: 'reach', s: 'metal' } },
      A(g, { s, m, h }) {
        const c = mixC('#C3CCD4', '#2F9E68', s),
          t = h.e || 0;
        if (!h.burst) {
          for (const x of [-30, 18]) {
            box(g, x - t * 2, -86, 9, 74, c);
            box(g, x - t * 2, -86, 3, 74, s > 0.5 ? '#8FE0B4' : '#F4F7FA');
          }
          box(g, -46, -56, 96, 8, c);
          box(g, -46, -56, 96, 2.5, s > 0.5 ? '#8FE0B4' : '#F4F7FA');
          rr(g, 20, -60, 18, 16, 2, s > 0.5 ? '#1C6B45' : '#59636E');
          if (s < 0.5) {
            const q = 0.5 + 0.5 * Math.sin(clk * 5);
            line(g, 2, `rgba(255,106,88,${0.4 + 0.5 * q})`, -44, -60, 50, -60);
          }
        } else {
          g.strokeStyle = '#C3CCD4';
          g.lineWidth = 5;
          g.beginPath();
          g.moveTo(20, -50);
          g.bezierCurveTo(50, -96, 84, -60, 70, -20);
          g.bezierCurveTo(62, 0, 90, 14, 104, 4);
          g.stroke();
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = m;
          g.translate(30, -70);
          g.rotate(0.5);
          rr(g, -4, -30, 8, 34, 3, '#D8402F');
          rr(g, -10, -2, 20, 10, 3, '#38424D');
          g.restore();
        }
      },
    },
    hole: {
      k: 'fall',
      x: 1326,
      at: [0, 48],
      r: 54,
      w: 10,
      who: 'reda',
      near: 'تحت اسم المخزن',
      t: 'فتحة في الأرض فوقها كرتون',
      cue: 'تبدو أرضا عادية لمن يمر.',
      safe: 'الفتحة تحت غطاء حديد مثبت.',
      fix: [
        ['غطها بلوح حديد مثبت', 7, 3, 'plate'],
        ['ضع حولها سورا', 4, 2, 'rail'],
        ['اكتب على الكرتون: فتحة', 1, 1, 'note'],
      ],
      out: ['مر رضا فوق غطاء الحديد.', 'دار رضا حول السور.', 'توقف رضا، والكرتون ينثني تحت قدمه.', 'انثنى الكرتون، وسقط رضا في الفتحة.'],
      wk: { 2: 'كان يحمل لوحا، فلم ير الأرض.' },
      ev: ['walk', { p: 'glass', hit: 'sink', hx: 34, cut: 68, at: 102, on: (h) => (h.burst = 1) }],
      W: { 1: ['rail', 0, WALK + 30, '', { w: 150, h: 58, front: 1 }], 2: ['note', -2, 46, 'فتحة', { fs: 12, w: 42, h: 18, a: 0.05 }] },
      F: { 0: { dx: 58, p: 'crouch', s: 'metal', e: 'thud' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        const P = [-58, 66, -44, 30, 46, 30, 60, 66];
        if (s < 1) {
          poly(g, '#59636E', -64, 69, -47, 27, 49, 27, 66, 69);
          poly(g, '#0C1116', ...P);
          poly(g, '#1F272F', -44, 30, 46, 30, 49, 38, -47, 38);
        }
        if (!h.burst && s < 1) {
          g.save();
          g.globalAlpha = 1 - s;
          const t = h.e || 0;
          poly(g, '#C08F5A', -62, 63, -50, 29, 44, 26, 64, 62);
          poly(g, '#D7AE7B', -62, 63, -50, 29, -46, 29, -57, 63);
          line(g, 1.6, '#95693A', -56, 46, 54, 44);
          line(g, 1.6, '#95693A', -4, 28, -1, 62);
          for (const [a, b] of [
            [-34, 38],
            [28, 55],
          ]) {
            poly(g, '#95693A66', a, b, a + 14, b - 1, a + 13, b + 5, a - 1, b + 6);
          }
          g.restore();
        } else if (h.burst) {
          poly(g, '#C08F5A', -62, 63, -52, 32, -30, 31, -24, 58, -34, 66);
          poly(g, '#C08F5A', 36, 28, 46, 28, 64, 62, 48, 66, 40, 46);
          poly(g, '#D7AE7B', -30, 31, -24, 58, -18, 72, -26, 44);
        }
        if (s > 0) {
          g.save();
          g.globalAlpha = clamp(s * 3, 0, 1);
          OV.plate(g, 0, 49, s, '', { w: 122 });
          g.restore();
        }
      },
    },
    shelf: {
      k: 'fall',
      x: 1500,
      tag: [-76, -70],
      at: [0, -104],
      r: 66,
      w: 9,
      who: 'walid',
      near: 'بعد الطفاية',
      cz: 1.35,
      t: 'رف محمل فوق طاقته',
      cue: 'طاقته 300 كيلو، وعليه 900. وعارضته انحنت.',
      safe: 'حمولة الرف أقل من طاقته.',
      fix: [
        ['أنزل السيراميك إلى الأرض', 9, 3, 'down'],
        ['ركب دعامة تحت العارضة', 4, 2, 'up'],
        ['اكتب: لا تضف شيئا', 1, 1, 'note'],
      ],
      out: [
        'الرف مستقيم، ووليد يرتب القطع.',
        'انحنت العارضة أكثر، ثم حملتها الدعامة.',
        'ابتعد وليد، وانهار الرف كله.',
        'انهار الرف، وأصاب وليد.',
      ],
      wk: { 2: 'لم يضف أحد شيئا. انهار وحده.' },
      ev: [
        'topple',
        {
          dir: 1,
          wx: 88,
          len: 112,
          fc: -1,
          pose: 'reach',
          mx: 0,
          my: -110,
          s: 'metal',
          tf: 0.32,
          n: 26,
          cols: ['#E9E2D2', '#CFE0E2', '#E2B49A'],
          on: (h) => (h.burst = 1),
        },
      ],
      W: { 2: ['note', 0, -186, 'لا تضف|شيئا', { fs: 10.5 }] },
      F: { 0: { dx: 84, p: 'reach', s: 'wood', r: 0.2 }, 1: { dx: 50, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        const k = ease(s),
          C = ['#E9E2D2', '#CFE0E2', '#E2B49A'];
        oval(g, 0, 6, 80, 7, '#0B101A44');
        if (h.burst) {
          for (const [x, a] of [
            [-62, -0.5],
            [60, 0.9],
          ]) {
            g.save();
            g.translate(x, 4);
            g.rotate(a);
            box(g, -4, -120, 8, 120, '#8D99A6');
            g.restore();
          }
          const rn = rnd(5);
          for (let i = 0; i < 34; i++) {
            const x = -60 + rn() * 170,
              y = 8 - rn() * 44 * Math.max(0.1, 1 - Math.abs(x - 20) / 110);
            g.save();
            g.translate(x, y);
            g.rotate(rn() * 3);
            box(g, -13, -8, 26, 15, C[i % 3]);
            g.restore();
          }
          g.save();
          g.translate(-30, -10);
          g.rotate(0.32);
          box(g, 0, 0, 120, 8, '#E2574A');
          g.restore();
          return;
        }
        for (const x of [-68, 60]) {
          box(g, x, -176, 8, 180, '#8D99A6');
          box(g, x, -176, 3, 180, '#C9D0D6');
        }
        [
          [-168, 1],
          [-92, 1],
        ].forEach(([y, o], r) => {
          const bend = (1 - k) * (1 - m * 0.7) * (17 + h.a * 90);
          const Y = (t) => y + Math.sin(t * Math.PI) * bend;
          g.strokeStyle = '#E2574A';
          g.lineWidth = 9;
          g.beginPath();
          for (let i = 0; i <= 10; i++) g.lineTo(-62 + i * 12.4, Y(i / 10));
          g.stroke();
          g.strokeStyle = '#FF8E80';
          g.lineWidth = 2;
          g.beginPath();
          for (let i = 0; i <= 10; i++) g.lineTo(-62 + i * 12.4, Y(i / 10) - 3.5);
          g.stroke();
          for (let i = 0; i < 4; i++)
            for (let j = 0; j < 4; j++) {
              const keep = j < 1,
                q = keep ? 0 : k;
              if (q >= 1) continue;
              const t = (i + 0.5) / 4,
                x = -60 + i * 30,
                yy = Y(t) - 5 - j * 16;
              g.save();
              g.globalAlpha = 1 - q;
              g.translate(x + 15, yy);
              g.rotate(Math.cos(t * Math.PI) * bend * 0.008);
              box(g, -14.5, -15, 29, 14.5, C[(i + j + r) % 3]);
              box(g, -14.5, -15, 29, 3, '#FFFFFF88');
              g.restore();
            }
        });
        if (k > 0.4) {
          const q = (k - 0.4) / 0.6;
          for (let i = 0; i < 8; i++) {
            g.globalAlpha = clamp(q * 2 - i * 0.1, 0, 1);
            const x = 76 + (i % 2) * 31,
              y = 8 - (i >> 1) * 16;
            box(g, x, y - 15, 30, 14.5, C[i % 3]);
            box(g, x, y - 15, 30, 3, '#FFFFFF88');
          }
          g.globalAlpha = 1;
        }
        if (m > 0) {
          box(g, -5, -80 * m + 4, 10, 80 * m, '#FFC21A');
          box(g, -14, -82 * m + 4, 28, 6, '#B98500');
          box(g, -14, 0, 28, 6, '#B98500');
        }
      },
    },
    gdoor: {
      k: 'crash',
      x: 1690,
      tag: [-52, -150],
      at: [14, -84],
      r: 62,
      w: 8,
      who: 'mona',
      near: 'قبل الباب الكبير',
      cz: 1.35,
      t: 'حاجز زجاج بلا علامات',
      cue: 'نظيف جدا، ولا يراه من يمشي مسرعا.',
      safe: 'على الزجاج شريطان ملونان.',
      fix: [
        ['أزله من طريق العمال', 8, 3, 'out'],
        ['الصق عليه شريطين ملونين', 2, 2, 'tape'],
        ['علق ورقة بجواره: انتبه', 1, 1, 'note'],
      ],
      out: ['مرت منى، والطريق مفتوح.', 'رأت منى الشريطين، ودارت حوله.', 'توقفت منى والزجاج أمام وجهها.', 'اصطدم رأس منى بالزجاج.'],
      wk: { 2: 'رأت الورقة، ولم تر الزجاج.' },
      ev: ['walk', { p: 'clip', hit: 'bonk', hx: 44, px: 26, y: -88, rr: 58, at: 98 }],
      W: { 2: ['note', -26, -96, 'انتبه', { fs: 12, w: 42, h: 22 }] },
      F: { 0: { dx: 54, p: 'push', mv: -30, s: 'metal' }, 1: { dx: 62, p: 'reach', s: 'card' } },
      B(g, { s, m, h }) {
        const k = h.on ? ease(s) : 0,
          t = (h.hitK || 0) * Math.sin(clk * 50) * 2;
        g.save();
        g.globalAlpha = 1;
        g.translate(t, 0);
        if (k >= 1) {
          g.restore();
          return;
        }
        g.translate(0, -k * 250);
        const P = (u, v) => [lerp(0, 34, u), lerp(6, 92, u) - lerp(196, 232, u) * v];
        poly(g, '#BFE3EE30', ...P(0, 0), ...P(1, 0), ...P(1, 1), ...P(0, 1));
        poly(g, '#FFFFFF4A', ...P(0.18, 0.05), ...P(0.42, 0.05), ...P(0.62, 0.95), ...P(0.38, 0.95));
        poly(g, '#FFFFFF38', ...P(0.7, 0.05), ...P(0.8, 0.05), ...P(0.95, 0.8), ...P(0.86, 0.9));
        g.lineWidth = 4;
        g.strokeStyle = '#8D99A6';
        for (const v of [0, 1]) {
          g.beginPath();
          g.moveTo(...P(0, v));
          g.lineTo(...P(1, v));
          g.stroke();
        }
        g.lineWidth = 2.2;
        g.strokeStyle = '#C9E3EA';
        for (const u of [0, 1]) {
          g.beginPath();
          g.moveTo(...P(u, 0));
          g.lineTo(...P(u, 1));
          g.stroke();
        }
        const mk = Math.max(m, h.on ? 0 : 1);
        if (mk > 0)
          for (const [v, q] of [
            [0.36, '#E2574A'],
            [0.56, '#FFC21A'],
          ]) {
            const e = mk;
            poly(g, q, ...P(0, v), ...P(e, v), ...P(e, v + 0.055), ...P(0, v + 0.055));
          }
        g.restore();
      },
    },
    kiln: {
      k: 'burn',
      x: 1812,
      tag: [-62, -60],
      at: [0, -74],
      r: 58,
      w: 8,
      who: 'hasan',
      near: 'بجوار الباب الكبير',
      t: 'فرن سيراميك ساخن بلا حاجز',
      cue: 'بابه 300 درجة، وطريق العمال يلاصقه.',
      safe: 'الفرن مطفأ وبارد.',
      fix: [
        ['أطفئه واتركه يبرد', 3, 3, 'stop'],
        ['ركب أمامه حاجزا من الشبك', 5, 2, 'net'],
        ['اكتب: ساخن', 1, 1, 'note'],
      ],
      out: [
        'الفرن بارد، وحسن ينظف بابه.',
        'لمس حسن الشبك، لا الباب.',
        'رفع حسن يده قبل أن تلمس الباب.',
        'أسند حسن يده إلى الباب، فاحترقت.',
      ],
      wk: { 2: 'قرأها بعد أن أسند يده.' },
      ev: [
        'use',
        {
          dx: 64,
          p: 'clip',
          pose: 'reach',
          px: 22,
          y: -80,
          hit: 'burnt',
          f: (h, dt) => {
            if (Math.random() < dt * 9) smoke(1830, -120, '#E9EEF2', 6);
          },
        },
      ],
      W: { 2: ['note', 4, -172, 'ساخن', { fs: 13, w: 46, h: 22, bg: '#FFC21A' }] },
      F: { 0: { dx: -60, p: 'reach', s: 'click' }, 1: { dx: 62, s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' ? [1812, -74, 86, 0.55 + Math.sin(clk * 2.7) * 0.05, '255,110,40'] : null),
      A(g, { s, m, h }) {
        const q = 1 - s;
        oval(g, 0, 6, 60, 6, '#0B101A44');
        rr(g, -52, -152, 104, 156, 5, '#59636E');
        rr(g, -52, -152, 104, 12, 4, '#7E8A96');
        box(g, -52, -10, 104, 14, '#38424D');
        for (let i = 0; i < 4; i++) rr(g, -38 + i * 20, -148, 12, 4, 2, '#38424D');
        rr(g, -38, -126, 76, 104, 6, '#38424D');
        rr(g, -32, -120, 64, 92, 4, mixC('#4A4E55', '#8E3A1E', q));
        rr(g, -22, -106, 44, 40, 4, mixC('#2B2F35', '#FF7A2E', q));
        if (q > 0.05) {
          radial(g, 0, -86, 34, [
            [0, `rgba(255,226,150,${0.8 * q})`],
            [1, 'rgba(255,140,50,0)'],
          ]);
          radial(g, 0, -76, 82, [
            [0, `rgba(255,120,50,${0.34 * q})`],
            [1, 'rgba(255,120,50,0)'],
          ]);
          wisp(g, -14, -150, 2, 0.4 * q, '#FFD9B0');
          wisp(g, 16, -150, 2, 0.4 * q, '#FFD9B0');
        }
        rr(g, 24, -84, 7, 28, 3, '#C9D0D6');
        rr(g, -48, -50, 14, 24, 2, '#20242B');
        oval(g, -41, -43, 3, 3, q > 0.5 ? '#FF4B36' : '#5E6974');
        oval(g, -41, -34, 3, 3, q > 0.5 ? '#5E6974' : '#5ED19A');
        line(g, 8, '#59636E', 30, -152, 30, -300, 30, -474);
        if (m > 0) {
          g.save();
          g.globalAlpha = m;
          g.strokeStyle = '#FFC21A';
          g.lineWidth = 3.5;
          g.strokeRect(-58, -134, 116, 138);
          g.lineWidth = 1.2;
          for (let x = -58; x < 58; x += 10) {
            line(g, 1.2, '#FFC21A', x, -134, x, 4);
          }
          for (let y = -134; y < 4; y += 10) line(g, 1.2, '#FFC21A', -58, y, 58, y);
          g.restore();
        }
      },
    },
  },
});
