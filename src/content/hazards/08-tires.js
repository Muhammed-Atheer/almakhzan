/* ========== 8: مخزن الإطارات ========== */
const tyreA = (g, x, y, R, a = 0, o = {}) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  oval(g, 0, 0, R, R, '#15181C');
  g.strokeStyle = '#2F353C';
  g.lineWidth = R * 0.1;
  g.setLineDash([R * 0.13, R * 0.1]);
  g.beginPath();
  g.arc(0, 0, R * 0.94, 0, TAU);
  g.stroke();
  g.setLineDash([]);
  oval(g, 0, 0, R * 0.84, R * 0.84, '#23282E');
  g.strokeStyle = '#3A414A';
  g.lineWidth = 1.6;
  for (const r of [0.76, 0.66]) {
    g.beginPath();
    g.arc(0, 0, R * r, 0, TAU);
    g.stroke();
  }
  oval(g, 0, 0, R * 0.54, R * 0.54, '#A9B3BC');
  oval(g, 0, 0, R * 0.44, R * 0.44, '#7E8A96');
  for (let i = 0; i < 6; i++) {
    const q = (i * TAU) / 6;
    oval(g, Math.cos(q) * R * 0.3, Math.sin(q) * R * 0.3, R * 0.05, R * 0.05, '#38424D');
  }
  oval(g, 0, 0, R * 0.14, R * 0.14, '#38424D');
  poly(g, '#F2B705', -R * 0.05, -R * 0.8, R * 0.05, -R * 0.8, R * 0.03, -R * 0.6, -R * 0.03, -R * 0.6);
  g.restore();
};
const carA = (g, x, y, c = '#3E8FC4', d = '#2A6A96') => {
  g.save();
  g.translate(x, y);
  g.fillStyle = c;
  g.fill(P2('M-86-14C-88-30-84-40-70-43L-46-46C-36-64-22-72-2-72L22-72C38-72 50-62 58-47L78-43C88-40 90-28 88-14Z'));
  g.fillStyle = d;
  g.fill(P2('M-88-22L89-22L88-12L-86-12Z'));
  g.fillStyle = '#CFE6F0';
  g.fill(P2('M-38-47C-30-60-20-66-5-66L-3-66L-3-47Z'));
  g.fill(P2('M4-66L20-66C32-66 41-58 48-47L4-47Z'));
  poly(g, '#FFFFFF66', -28, -47, -18, -47, -8, -64, -14, -65);
  line(g, 1.6, d, 0, -68, 0, -16);
  rr(g, 6, -40, 11, 3, 1, d);
  rr(g, -34, -40, 11, 3, 1, d);
  rr(g, 80, -37, 8, 8, 3, '#FFF3D2');
  rr(g, -87, -37, 7, 8, 3, '#D8402F');
  for (const a of [-52, 52]) {
    oval(g, a, -13, 18, 18, '#15181C');
    oval(g, a, -13, 10, 10, '#A9B3BC');
    oval(g, a, -13, 4, 4, '#38424D');
  }
  box(g, -32, -11, 64, 4, '#20242B');
  g.restore();
};
stage('tyre', {
  load: 'tyre',
  cat: [1000, -337],
  crew: ['salwa', 'karim', 'hasan', 'saeed', 'reda', 'yaser', 'walid', 'mona'],
  glow: [],
  fine: [
    { at: [808, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [1560, -144], r: 32, t: 'لوحة الكهرباء مغلقة وجافة.' },
    { at: [620, -160], r: 36, t: 'العدة معلقة ومرتبة على اللوحة.' },
    { at: [1000, -160], r: 40, t: 'إطارات صغيرة ثابتة داخل الرف.' },
  ],
  haz: {
    fumes: {
      k: 'gas',
      x: 248,
      tag: [-54, -70],
      at: [0, -36],
      r: 54,
      w: 10,
      who: 'salwa',
      near: 'بجوار مخرج الطوارئ',
      t: 'مولد يعمل داخل المخزن',
      cue: 'عادمه لا رائحة له، ومن يتنفسه ينام ولا يشعر.',
      safe: 'المولد مطفأ.',
      fix: [
        ['أطفئه وانقله إلى الخارج', 4, 3, 'out'],
        ['مد أنبوب عادمه إلى الخارج', 5, 2, 'up'],
        ['اكتب: لا تقف هنا', 1, 1, 'note'],
      ],
      out: [
        'المولد متوقف، والهواء نظيف.',
        'خرج العادم من الأنبوب إلى الخارج.',
        'خرجت سلوى وهي تشعر بدوار.',
        'جلست سلوى بجوار المولد، ونامت.',
      ],
      wk: { 2: 'لم تشم شيئا، فبقيت.' },
      ev: ['gas', { dx: 50, gx: 18, gy: -40, gw: 110, gh: 60, col: '#A9AFB5', n: 18, pose: 'phone', p: 'phone' }],
      W: { 2: ['note', -8, -104, 'لا تقف|هنا', { fs: 11 }] },
      F: { 0: { dx: 56, p: 'push', mv: -12, s: 'metal' }, 1: { dx: 58, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        const j = s < 0.5 ? Math.sin(clk * 44) * 0.9 : 0;
        g.save();
        g.translate(0, 8 + j);
        oval(g, 0, 1, 46, 5, '#0B101A44');
        g.strokeStyle = '#D8402F';
        g.lineWidth = 5;
        g.strokeRect(-40, -58, 80, 54);
        rr(g, -34, -50, 42, 40, 4, '#38424D');
        for (let i = 0; i < 5; i++) box(g, -30 + i * 7.5, -44, 4, 22, '#59636E');
        rr(g, 8, -46, 26, 34, 3, '#F2B705');
        rr(g, 12, -42, 18, 11, 2, '#20242B');
        oval(g, 17, -24, 3, 3, s < 0.5 ? '#5ED19A' : '#5E6974');
        oval(g, 26, -24, 3, 3, '#D8402F');
        rr(g, -26, -64, 44, 12, 4, '#D8402F');
        rr(g, -26, -64, 44, 4, 3, '#F07F6C');
        rr(g, 34, -34, 18, 9, 3, '#59636E');
        g.restore();
        if (s < 0.5 && m < 0.6)
          for (let i = 0; i < 5; i++) {
            const t = (clk * 0.8 + i * 0.2) % 1;
            oval(g, 54 + t * 30, -24 - t * 46, 5 + t * 12, 4 + t * 10, `rgba(170,178,186,${0.42 * (1 - t)})`);
          }
        if (m > 0) {
          g.strokeStyle = '#8D99A6';
          g.lineWidth = 11;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(50, -22);
          g.lineTo(62, -22);
          if (m > 0.15) g.lineTo(62, lerp(-22, -470, (m - 0.15) / 0.85));
          g.stroke();
          g.strokeStyle = '#C9D0D6';
          g.lineWidth = 2.6;
          g.beginPath();
          g.moveTo(59, -24);
          g.lineTo(59, lerp(-24, -470, m));
          g.stroke();
        }
      },
    },
    airg: {
      k: 'cut',
      x: 478,
      at: [0, -6],
      r: 50,
      w: 8,
      who: 'karim',
      near: 'بجوار ضاغط الهواء',
      t: 'وصلة هواء مضغوط مرتخية',
      cue: 'إذا انفلت الخرطوم ضرب يمينا ويسارا.',
      safe: 'الوصلة محكمة، والخرطوم ملفوف.',
      fix: [
        ['أغلق الهواء وغير الوصلة', 5, 3, 'valve'],
        ['ركب سلك أمان بين الطرفين', 2, 2, 'rope'],
        ['لف الوصلة بشريط', 1, 1, 'tape'],
      ],
      out: [
        'الوصلة جديدة، ونفخ كريم الإطار.',
        'انفلت الخرطوم، وأمسكه سلك الأمان.',
        'ابتعد كريم، وظل الخرطوم يضرب الأرض.',
        'انفلت الخرطوم، وضرب ساق كريم.',
      ],
      wk: { 2: 'تمزق الشريط من أول ضغطة.' },
      ev: [
        'use',
        {
          dx: 60,
          pose: 'crouch',
          px: 0,
          y: -10,
          hit: 'step',
          f: (h, dt, k) => {
            if (Math.random() < dt * 22)
              fx.push({ k: 'puff', x: 478, y: -8, vx: (Math.random() - 0.5) * 160, vy: -60, g: 0, r: 5, col: '#F4F8FA', l: 0.35, L: 0.4 });
          },
          on: (h) => {
            h.burst = 1;
            snd.spray();
          },
          after: async (w, h) => {
            h.burst = 1;
            snd.spray();
            shake(0.3);
            await wait(0.6);
          },
        },
      ],
      W: {},
      F: { 0: { dx: 54, p: 'crouch', s: 'metal' }, 1: { dx: 54, p: 'crouch', s: 'metal' }, 2: { dx: 54, p: 'crouch', s: 'card' } },
      A(g, { s, m, h }) {
        g.lineCap = 'round';
        const w = h.burst ? 1 : 0,
          B = '#E8772E';
        g.strokeStyle = '#0B101A33';
        g.lineWidth = 8;
        g.beginPath();
        g.moveTo(-62, -30);
        g.quadraticCurveTo(-40, 14, -12, 2);
        g.stroke();
        g.strokeStyle = B;
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(-62, -32);
        g.quadraticCurveTo(-42, 10, -12, 0);
        g.stroke();
        if (w) {
          const a = Math.sin(clk * 31),
            b = Math.sin(clk * 23 + 1);
          g.strokeStyle = B;
          g.lineWidth = 6;
          g.beginPath();
          g.moveTo(-12, 0);
          g.bezierCurveTo(10, -10 + a * 30, 30 + b * 20, -60, 20 + a * 46, -70 + b * 34);
          g.stroke();
          for (let i = 0; i < 3; i++)
            oval(g, 20 + a * 46 + (Math.random() - 0.5) * 20, -74 + b * 34 + (Math.random() - 0.5) * 14, 8, 6, '#F4F8FA88');
          rr(g, -16, -6, 12, 11, 2, '#C9A640');
          return;
        }
        g.strokeStyle = B;
        g.beginPath();
        g.moveTo(8, 0);
        g.bezierCurveTo(40, -2, 70, 20, 52, 30);
        g.bezierCurveTo(30, 38, 20, 20, 44, 16);
        g.bezierCurveTo(70, 12, 92, 24, 84, 32);
        g.stroke();
        const gap = s > 0.5 ? 0 : 4;
        rr(g, -16 - gap, -7, 13, 13, 2.5, s > 0.5 ? '#8D99A6' : '#C9A640');
        rr(g, -2 + gap, -7, 13, 13, 2.5, s > 0.5 ? '#8D99A6' : '#C9A640');
        if (gap)
          for (let i = 0; i < 4; i++) {
            const t = (clk * 2.3 + i * 0.25) % 1;
            line(g, 1.8, `rgba(244,248,250,${0.8 * (1 - t)})`, -2 + (i - 1.5) * 3, -10 - t * 4, -2 + (i - 1.5) * (7 + t * 8), -14 - t * 20);
          }
        if (m > 0) {
          g.strokeStyle = '#C9D3DA';
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(-34, -2);
          g.quadraticCurveTo(-4, -34 * m, 30, -2);
          g.stroke();
          oval(g, -34, -2, 4, 5, '#59636E');
          oval(g, 30, -2, 4, 5, '#59636E');
        }
        if (h.st === 'weak') for (let i = 0; i < 4; i++) rr(g, -14 + i * 6, -9, 5, 17 * h.k, 1, '#20242B');
      },
    },
    grind: {
      k: 'cut',
      x: 660,
      tag: [-54, -116],
      at: [0, -92],
      r: 46,
      w: 9,
      who: 'hasan',
      near: 'على طاولة العدة',
      t: 'حجر جلخ مشروخ',
      cue: 'يدور 3000 لفة في الدقيقة، والشرخ واضح فيه.',
      safe: 'الحجر سليم، وأمامه واق شفاف.',
      fix: [
        ['ركب حجرا جديدا', 7, 3, 'wrench'],
        ['ركب أمامه واقيا شفافا', 3, 2, 'guard'],
        ['وزع نظارات واقية', 2, 1, 'gog'],
      ],
      out: [
        'حجر جديد يدور بلا اهتزاز.',
        'انكسر الحجر، ووقفت القطعة عند الواقي.',
        'ابتعد حسن قبل أن ينكسر الحجر.',
        'انكسر الحجر، وأصابت قطعة منه يد حسن.',
      ],
      wk: { 2: 'حمت النظارة عينيه، لا يده.' },
      ev: [
        'use',
        {
          dx: 58,
          pose: 'stoop',
          p: 'tool1',
          px: 14,
          y: -88,
          hit: 'cut',
          hs: 'crack',
          f: (h, dt, k) => {
            h.a += dt * (20 + k * 30);
            if (Math.random() < dt * 40)
              fx.push({
                k: 'bit',
                x: 674,
                y: -86,
                vx: 60 + Math.random() * 120,
                vy: -50 - Math.random() * 70,
                g: 500,
                r: 2.6,
                a: 0,
                va: 4,
                col: Math.random() < 0.5 ? '#FFC21A' : '#FF8A3A',
                l: 0.4,
                L: 0.4,
              });
            if (Math.random() < 0.16) noise(0.04, 0.1, { f: 4200, q: 4 });
          },
          on: (h) => {
            h.burst = 1;
            burst(660, -90, 12, ['#C9876A', '#A5654A'], 260, 7);
          },
        },
      ],
      W: { 2: ['gog', -86, 8] },
      F: { 0: { dx: 54, s: 'metal' }, 1: { dx: 54, s: 'metal' } },
      A(g, { s, m, h }) {
        rr(g, -26, -74, 56, 8, 2, '#38424D');
        rr(g, -16, -106, 34, 34, 6, '#2F6B8F');
        rr(g, -16, -106, 34, 9, 5, '#5A95B8');
        for (const [x, r, c] of [
          [-24, 18, '#8D99A6'],
          [27, 21, '#C9876A'],
        ]) {
          if (x > 0 && h.burst) {
            poly(g, '#C9876A', 27, -90, 40, -104, 46, -92, 38, -80);
            continue;
          }
          g.save();
          g.translate(x, -90);
          if (x > 0) g.rotate(h.a);
          oval(g, 0, 0, r, r, c);
          oval(g, 0, 0, r * 0.92, r * 0.92, mixC(c, '#FFFFFF', 0.14));
          oval(g, 0, 0, 6, 6, '#38424D');
          if (x > 0 && s < 0.6) {
            g.strokeStyle = '#3A2018';
            g.lineWidth = 2.6;
            g.beginPath();
            g.moveTo(3, -4);
            g.lineTo(8, -9);
            g.lineTo(7, -13);
            g.lineTo(14, -17);
            g.moveTo(-4, 4);
            g.lineTo(-9, 9);
            g.lineTo(-8, 14);
            g.stroke();
          }
          g.restore();
        }
        box(g, 44, -88, 14, 5, '#59636E');
        if (m > 0) {
          g.save();
          g.globalAlpha = m;
          rr(g, 44, -122, 6, 50, 2, '#FFC21A');
          rr(g, 18, -124, 40, 8, 3, '#FFC21A');
          rr(g, 46, -116, 12, 42, 2, '#9FD8E888');
          g.restore();
        }
      },
    },
    creeper: {
      k: 'trip',
      x: 846,
      at: [0, 44],
      r: 52,
      w: 8,
      who: 'saeed',
      near: 'أمام رف الإطارات',
      t: 'لوح بعجلات منسي في الممر',
      cue: 'يستلقي عليه من يعمل تحت السيارات.',
      safe: 'اللوح معلق على الجدار.',
      fix: [
        ['علقه على الجدار', 2, 3, 'up'],
        ['ضع حوله حاجزا', 3, 2, 'tape'],
        ['ضع مخروطا فوقه', 1, 1, 'cone'],
      ],
      out: ['الممر خال. مر سعيد بالإطار.', 'دار سعيد حول الحاجز.', 'توقف سعيد وقدمه فوق اللوح.', 'داس سعيد على اللوح، فانطلق من تحته.'],
      wk: { 2: 'حجب الإطار المخروط واللوح معا.' },
      ev: [
        'walk',
        {
          p: 'tyre',
          hit: 'slip',
          hx: 46,
          on: (h) => {
            anim(0.8, (k) => (h.px = -170 * out3(k))).then(() => snd.wood());
          },
        },
      ],
      W: { 1: ['tape', 0, WALK + 30, '', { w: 150, front: 1 }], 2: ['cone', 0, 38] },
      F: { 0: { dx: 40, p: 'up', s: 'wood' }, 1: { dx: 0 }, 2: { dx: 44 } },
      A(g, { s, m, h }) {
        const k = ease(s);
        g.save();
        if (k > 0) g.translate(lerp(0, 54, k), lerp(48, -120, k));
        else g.translate(h.px, 48);
        g.rotate(k * 1.57);
        if (k < 0.1) oval(g, 0, 8, 54, 5, '#0B101A44');
        for (const x of [-42, -14, 14, 42]) oval(g, x, 4, 5, 5, '#15181C');
        rr(g, -54, -8, 108, 10, 4, '#D8402F');
        rr(g, -54, -8, 108, 4, 3, '#F07F6C');
        rr(g, -50, -15, 28, 8, 4, '#20242B');
        for (let i = 0; i < 3; i++) rr(g, -12 + i * 20, -11, 14, 4, 2, '#20242B');
        g.restore();
      },
    },
    tyrew: {
      k: 'crash',
      x: 1064,
      tag: [-40, -110],
      at: [0, -18],
      r: 62,
      w: 8,
      who: 'reda',
      near: 'بين الرف ورافعة السيارات',
      t: 'إطار شاحنة واقف بلا سند',
      cue: 'وزنه 90 كيلو، ودفعة خفيفة تحركه.',
      safe: 'الإطار نائم على جانبه.',
      fix: [
        ['ضعه على جانبه', 4, 3, 'down'],
        ['اربطه بالرف بسلسلة', 3, 2, 'rope'],
        ['اكتب: لا تلمسه', 1, 1, 'note'],
      ],
      out: [
        'الإطار نائم على جانبه، ولا يتحرك.',
        'تحرك الإطار قليلا، وشدته السلسلة.',
        'قفز رضا جانبا، ومر الإطار.',
        'دفع الإطار رضا من الخلف.',
      ],
      wk: { 2: 'لم يلمسه أحد. اهتزت الأرض حين مرت الرافعة.' },
      ev: ['roll', { dir: -1, R: 54, far: 210, p: 'clip', pose: 'idle', v: 176, end: 110 }],
      W: {
        1: ['strap', 0, 0, '', { p: [-52, -20, -86, -46, -86, -60], lw: 4 }],
        2: ['note', 0, -16, 'لا تلمسه', { fs: 10, w: 50, h: 20 }],
      },
      F: { 0: { p: 'push', mv: 10, s: 'wood', e: 'thud' }, 1: { dx: -70, p: 'reach', s: 'metal' } },
      A(g, { s, m, h }) {
        const k = ease(s);
        if (k < 0.5) {
          oval(g, h.px, WALK + 2, 46, 6, '#0B101A44');
          g.save();
          g.translate(h.px, WALK - 54);
          g.scale(1, 1 - k * 1.5);
          tyreA(g, 0, 0, 54, h.px / 54);
          g.restore();
        } else {
          const q = (k - 0.5) * 2;
          oval(g, 0, WALK + 3, 62, 8, '#0B101A44');
          g.save();
          g.translate(0, WALK);
          g.scale(1, lerp(0.4, 1, out3(q)));
          rr(g, -56, -30, 112, 32, 12, '#15181C');
          for (let i = 0; i < 14; i++) box(g, -52 + i * 8, -26, 4, 24, '#2F353C');
          oval(g, 0, -30, 56, 13, '#23282E');
          oval(g, 0, -30, 31, 7.5, '#7E8A96');
          oval(g, 0, -30, 20, 5, '#38424D');
          g.restore();
        }
      },
    },
    carl: {
      k: 'fall',
      x: 1290,
      at: [0, -176],
      r: 80,
      w: 10,
      who: 'yaser',
      near: 'عند رافعة السيارات',
      cz: 1.25,
      cy: -150,
      t: 'سيارة مرفوعة بلا قفل أمان',
      cue: 'لا يمسكها إلا ضغط الزيت، وهو ينقص.',
      safe: 'السيارة على الأرض.',
      fix: [
        ['أنزلها إلى الأرض', 3, 3, 'down'],
        ['اقفل الرافعة وضع حاملين', 4, 2, 'lock'],
        ['اكتب: لا تقف تحتها', 1, 1, 'note'],
      ],
      out: [
        'السيارة على الأرض، وياسر يعمل بجوارها.',
        'نقص الضغط، وثبتت السيارة على الحاملين.',
        'خرج ياسر، ونزلت السيارة وحدها.',
        'نزلت السيارة، وعلقت ساق ياسر تحتها.',
      ],
      wk: { 2: 'دخل تحتها دقيقة واحدة فقط.' },
      ev: [
        async (h, d) => {
          const w = place(crew.yaser, d.x + 300);
          look(d.x + 6, 1.16, -130);
          stand(d.x - 120);
          w.prop = SPN;
          w.mood = 'focus';
          if (h.lv === 3) {
            await go(w, d.x + 112, 150);
            w.d = -1;
            setPose(w, 'stoop');
            await wait(0.6);
            result('carl', 'strong');
            await wait(0.6);
            await thumbs(w, d.x + 360);
            return;
          }
          await go(w, d.x + 4, 140);
          w.d = 1;
          setPose(w, 'up');
          let q = 0;
          const creak = (dt, k) => {
            q -= dt;
            if (q < 0) {
              q = 0.22;
              snd.metal();
              for (const s of [-86, 86])
                if (Math.random() < 0.5)
                  fx.push({ k: 'puff', x: d.x + s, y: -150, vx: 0, vy: 30, g: 60, r: 4, col: '#6A4C2A', l: 0.4, L: 0.5 });
            }
          };
          if (h.lv === 2) {
            await anim(0.7, (k) => {
              h.py = 8 * Math.min(1, k * 2);
            });
            snd.thud();
            good(d.x, -90, 64);
            result('carl', 'medium');
            await wait(0.95);
            setPose(w, 'idle');
            leave(w, d.x + 340, 150);
            await wait(0.3);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.45,
            p: () => [d.x, -130 + h.py],
            rr: 84,
            word: 'اخرج!',
            f: (dt, k) => {
              h.py = 30 * k * k + Math.sin(clk * 40) * 1.2 * k;
              creak(dt, k);
            },
          });
          if (R === 'save') {
            w.mood = 'shock';
            w.prop = null;
            const m = go(w, d.x + 178, 320);
            await wait(0.24);
            const p0 = h.py;
            await anim(0.42, (k) => (h.py = lerp(p0, 150, k * k)));
            snd.crash();
            boom(1.3);
            dust(d.x - 60, WALK, 12);
            dust(d.x + 60, WALK, 12);
            await m;
            w.d = -1;
            setPose(w, 'shock');
            result('carl', 'save');
            await wait(1.2);
            w.mood = 'calm';
            leave(w, d.x + 360, 150);
            await wait(0.35);
          } else {
            w.mood = 'shock';
            w.prop = null;
            const p0 = h.py,
              x0 = w.x;
            w.stun = 2;
            setPose(w, 'fallB');
            anim(0.3, (k) => {
              w.x = w.tx = lerp(x0, d.x + 94, k);
            });
            w.d = -1;
            w.rotT = -1.4;
            w.vz = 90;
            await anim(0.4, (k) => (h.py = lerp(p0, 142, k * k)));
            snd.crash();
            boom(1.4);
            dust(d.x - 60, WALK, 12);
            dust(d.x + 60, WALK, 12);
            w.hurt = 'leg';
            setPose(w, 'lieB');
            w.mood = 'pain';
            await wait(0.7);
            w.rotT = 0;
            setPose(w, 'sit');
            w.mood = 'dizzy';
            w.stars = 2.6;
            result('carl', 'hit');
            await wait(1.7);
          }
        },
        {},
      ],
      W: { 2: ['note', -100, -150, 'لا تقف|تحتها', { fs: 11 }] },
      F: { 0: { dx: -128, p: 'reach', s: 'metal' }, 1: { dx: -128, p: 'crouch', s: 'metal' }, 2: { dx: -140 } },
      A(g, { s, m, h }) {
        const y = lerp(-128 + h.py, 8, ease(s));
        for (const x of [-104, 92]) {
          box(g, x - 8, -2, 28, 8, '#38424D');
          box(g, x, -236, 14, 238, '#F2B705');
          box(g, x, -236, 5, 238, '#FFDF6B');
          box(g, x + 10, -236, 4, 238, '#B98500');
          for (let i = 0; i < 9; i++) box(g, x + 5, -222 + i * 24, 4, 10, '#7A5A00');
        }
        box(g, -108, -246, 216, 12, '#F2B705');
        box(g, -108, -246, 216, 4, '#FFDF6B');
        const a = Math.min(y + 2, -2);
        for (const [x, d] of [
          [-92, 1],
          [94, -1],
        ])
          poly(g, '#38424D', x, a - 12, x + d * 46, a - 6, x + d * 46, a + 1, x, a + 4);
        if (m > 0)
          for (const x of [-34, 34]) {
            g.globalAlpha = m;
            poly(g, '#D8402F', x - 16, 8, x - 11, 8, x - 3, -104, x - 6, -104);
            poly(g, '#D8402F', x + 16, 8, x + 11, 8, x + 3, -104, x + 6, -104);
            box(g, x - 10, -114, 20, 10, '#8E2A20');
            g.globalAlpha = 1;
          }
        if (s < 0.5 && m < 0.5) {
          const t = (clk * 0.7) % 1;
          oval(g, -88, lerp(-150, 4, t * t), 2, 3.5, '#3A2A18');
        }
      },
      B(g, { s, h }) {
        const y = lerp(-128 + h.py, 8, ease(s));
        carA(g, 0, y + 2);
      },
    },
    pump: {
      k: 'boom',
      x: 1480,
      tag: [70, -110],
      at: [0, -44],
      r: 62,
      w: 10,
      who: 'walid',
      near: 'بعد رافعة السيارات',
      cz: 1.35,
      t: 'إطار ينفخ خارج قفص الأمان',
      cue: 'يزيد ضغطه منذ ربع ساعة، ولا أحد يراقبه.',
      safe: 'الإطار داخل القفص.',
      fix: [
        ['انقله إلى داخل القفص', 6, 3, 'guard'],
        ['انفخه بخرطوم طويل من بعيد', 3, 2, 'arrow'],
        ['اكتب: راقب الضغط', 1, 1, 'note'],
      ],
      out: [
        'نفخ وليد الإطار داخل القفص.',
        'وقف وليد بعيدا، وعينه على المقياس.',
        'ابتعد وليد قبل أن ينفجر الإطار.',
        'انفجر الإطار، وألقى وليد على الأرض.',
      ],
      wk: { 2: 'كان يراقب المقياس، ووجهه أمام الإطار.' },
      ev: [
        'blast',
        {
          dx: 76,
          y: -34,
          R: 300,
          pose: 'crouch',
          cols: ['#23282E', '#3A414A', '#fff'],
          sm: '#D9D4C6',
          on: (h) => (h.burst = 1),
          mid: async (w, h) => {
            const q = w.pl;
            setPose(w, 'idle');
            await go(w, 1640, 190);
            w.d = -1;
            setPose(w, 'reach');
            good(1640, -90, 44);
            await wait(0.3);
          },
        },
      ],
      W: { 2: ['note', 0, -126, 'راقب|الضغط', { fs: 11 }] },
      F: { 0: { dx: 80, p: 'push', mv: -10, s: 'metal' }, 1: { dx: 84, p: 'pull', mv: 40, s: 'metal' } },
      A(g, { s, m, h }) {
        const R = 46 * (1 + (h.e || 0) * 0.1),
          j = (h.e || 0) * Math.sin(clk * 60) * 1.6;
        oval(g, 0, WALK * 0.3 + 2, 58, 7, '#0B101A44');
        if (h.burst) {
          tyreA(g, -10, WALK * 0.3 - 14, 40, 0.4);
          for (const [x, y, a] of [
            [52, 6, 0.4],
            [-60, 10, 1.2],
            [24, 22, 2.3],
          ]) {
            g.save();
            g.translate(x, y);
            g.rotate(a);
            rr(g, -18, -6, 36, 12, 5, '#23282E');
            g.restore();
          }
        } else tyreA(g, j, WALK * 0.3 - R, R);
        g.strokeStyle = '#E8772E';
        g.lineWidth = 5;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(16, -20);
        g.bezierCurveTo(50, -10, 56 + m * 60, 26, 96 + m * 70, 18);
        g.stroke();
        rr(g, 54 + m * 96, -70, 26, 60, 4, '#59636E');
        oval(g, 67 + m * 96, -54, 13, 13, '#F4F7FA');
        g.strokeStyle = '#D8402F';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(67 + m * 96, -54, 10, -0.6, 0.7);
        g.stroke();
        const a = lerp(-2.2, 0.55, s > 0.5 ? 0.35 : 0.82 + (h.e || 0) * 0.18 + Math.sin(clk * 9) * 0.02);
        line(g, 2.2, '#20242B', 67 + m * 96, -54, 67 + m * 96 + Math.cos(a) * 9, -54 + Math.sin(a) * 9);
        if (s > 0) {
          const k = out3(s);
          g.save();
          g.translate(0, (1 - k) * -160);
          g.globalAlpha = clamp(s * 3, 0, 1);
          g.strokeStyle = '#F2B705';
          g.lineWidth = 7;
          for (const x of [-56, -20, 20, 56]) {
            g.beginPath();
            g.moveTo(x, WALK * 0.3 + 4);
            g.lineTo(x, -96);
            g.stroke();
          }
          for (const y of [-96, -46, WALK * 0.3 + 2]) {
            g.beginPath();
            g.moveTo(-60, y);
            g.lineTo(60, y);
            g.stroke();
          }
          g.restore();
        }
      },
    },
    rag: {
      k: 'fire',
      x: 1690,
      at: [-6, -26],
      r: 52,
      w: 9,
      who: 'mona',
      near: 'تحت اسم المخزن',
      t: 'كومة خرق مشبعة بالزيت',
      cue: 'تسخن من داخلها، وقد تشتعل بلا نار.',
      safe: 'الخرق في حاوية معدن مغلقة.',
      fix: [
        ['انقلها إلى حاوية معدن مغلقة', 4, 3, 'bin'],
        ['افردها بعيدا عن بعضها', 2, 2, 'split'],
        ['ضع طفاية بجوارها', 3, 1, 'ext'],
      ],
      out: [
        'الخرق في الحاوية، ولا هواء يصل إليها.',
        'بردت الخرق، ومرت منى بجوارها.',
        'أبعدت منى الخرق قبل أن تشتعل.',
        'اشتعلت الخرق وحدها، ثم الصندوق.',
      ],
      wk: { 2: 'أطفأتها الطفاية بعد أن احترق الصندوق.' },
      ev: ['burn', { sx: -6, sy: -30, far: 116, p: 'phone', pose: 'phone', big: 1.05 }],
      W: { 2: ['ext', -66, 10] },
      F: { 0: { dx: 52, p: 'crouch', s: 'metal' }, 1: { dx: 48, p: 'crouch', s: 'card' } },
      gl: (h) => ((h.on && h.st === 'raw') || h.st === 'weak' ? [1684, -20, 46, 0.34 + Math.sin(clk * 2.6) * 0.06, '255,110,40'] : null),
      A(g, { s, m, h }) {
        GOODS.crate && 0;
        carton(g, 30, 6, 44, 46, 3, { up: 1 });
        oval(g, -6, 9, 50, 6, '#0B101A44');
        const Q = ['#6E5A48', '#8A3A2E', '#4C5A66', '#7A6A3A', '#5B4A5E'];
        if (s < 0.6 && !h.burnt) {
          const n = 9;
          for (let i = 0; i < n; i++) {
            const x = -34 + i * 7.5,
              y = 6 - ((i * 5) % 4) * 9,
              X = lerp(x, -70 + i * 17, m),
              Y = lerp(y, 14 + ((i * 7) % 3) * 12, m);
            g.save();
            g.globalAlpha = 1 - clamp(s * 1.7, 0, 1);
            g.translate(X, Y);
            g.rotate(((i * 37) % 10) / 10 - 0.5);
            g.fillStyle = Q[i % 5];
            g.fill(P2('M-15 0C-18-10-6-13 2-9C10-14 19-8 15 1C10 9-10 8-15 0Z'));
            oval(g, 2, -3, 6, 3, '#15161B88');
            g.restore();
          }
          if (m < 0.5) {
            const q = 0.5 + 0.5 * Math.sin(clk * 2.6);
            radial(g, -6, -14, 22, [
              [0, `rgba(255,110,40,${0.35 + 0.25 * q})`],
              [1, 'rgba(255,110,40,0)'],
            ]);
            wisp(g, -10, -30, 3, 0.45, '#C9C4BA');
          }
        }
        if (s > 0.3) {
          const k = (s - 0.3) / 0.7;
          g.save();
          g.globalAlpha = clamp(k * 2, 0, 1);
          rr(g, -34, -44, 46, 52, 5, '#D8402F');
          rr(g, -34, -44, 10, 52, 5, '#F07F6C');
          box(g, -34, -14, 46, 4, '#8E2A20');
          rr(g, -38, -52 - (1 - k) * 16, 54, 11, 4, '#8E2A20');
          rr(g, -18, -57 - (1 - k) * 16, 18, 6, 3, '#59636E');
          ghs(g, -11, -27, 0.55, 'fire');
          g.restore();
        }
      },
      bt(g) {
        for (let i = 0; i < 7; i++) oval(g, -34 + i * 9, 4 - (i % 3) * 5, 11, 6, '#1B1816');
        box(g, 30, -40, 44, 46, '#1B181699');
      },
    },
  },
});
