/* ========== 10: مخزن البناء ========== */
const pipeE = (g, x, y, r = 25) => {
  oval(g, x, y, r, r, '#6E7883');
  oval(g, x, y, r - 1.5, r - 1.5, '#B9C4CC');
  oval(g, x, y, r * 0.68, r * 0.68, '#4A5560');
  oval(g, x + r * 0.1, y + r * 0.08, r * 0.56, r * 0.56, '#20272E');
  g.strokeStyle = '#E9EFF3';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(x, y, r * 0.84, 2.7, 4.6);
  g.stroke();
};
const lorry = (g, a, o = {}) => {
  const Q = o.c || ['#D9772B', '#F29A52', '#A8551A'],
    T = o.t || ['#C98A2B', '#E9B460', '#97641A', '#6E4710'];
  oval(g, 0, WALK - 10, 150, 8, '#0B101A55');
  g.save();
  g.translate(0, WALK - 12);
  g.scale(o.k || 1.14, o.k || 1.14);
  box(g, -126, -34, 236, 12, '#2B323B');
  g.save();
  g.translate(-112, -36);
  g.rotate(-a);
  poly(g, T[0], -8, 0, 142, 0, 142, -52, 128, -58, -2, -58, -14, -50);
  poly(g, T[1], -14, -50, -2, -58, 128, -58, 142, -52, 142, -47, -13, -45);
  for (let i = 0; i < 6; i++) box(g, 4 + i * 24, -46, 6, 46, T[2]);
  box(g, -8, -4, 150, 5, T[3]);
  if (o.top) o.top(g);
  else if (!o.empty) {
    g.fillStyle = '#D9B878';
    g.beginPath();
    g.moveTo(2, -57);
    g.quadraticCurveTo(60, -86, 122, -57);
    g.fill();
  }
  g.restore();
  if (a > 0.05) {
    const x = 20,
      y = -36 - Math.sin(a) * Math.min(132, 132);
    line(g, 9, '#59636E', x - 6, -30, -112 + Math.cos(a) * 112 + Math.sin(a) * 2, -36 - Math.sin(a) * 112);
    line(g, 5, '#C9D3DA', x - 6, -30, -112 + Math.cos(a) * 112 + Math.sin(a) * 2, -36 - Math.sin(a) * 112);
  }
  poly(g, Q[0], 52, -24, 52, -104, 92, -104, 112, -68, 132, -62, 134, -24);
  poly(g, Q[1], 52, -104, 92, -104, 94, -99, 52, -99);
  poly(g, '#BFE3EE', 64, -96, 88, -96, 104, -68, 64, -68);
  poly(g, '#FFFFFF88', 70, -70, 78, -70, 88, -94, 82, -94);
  line(g, 2, Q[2], 62, -62, 62, -26);
  rr(g, 68, -58, 12, 4, 1.5, Q[2]);
  rr(g, 124, -46, 11, 10, 3, '#FFF3D2');
  box(g, 48, -24, 90, 8, '#38424D');
  for (const x of [-88, -46, 96]) {
    oval(g, x, -8, 20, 20, '#15181C');
    oval(g, x, -8, 11, 11, '#A9B3BC');
    oval(g, x, -8, 4, 4, '#38424D');
    if (o.roll !== undefined) {
      g.save();
      g.translate(x, -8);
      g.rotate(o.roll / 20);
      box(g, -1.5, -10, 3, 20, '#59636E');
      g.restore();
    }
  }
  g.restore();
};
stage('build', {
  load: 'brick',
  hats: true,
  cat: [1010, -337],
  crew: ['jaber', 'reda', 'saeed', 'karim', 'walid', 'hasan', 'mona', 'yaser'],
  glow: [],
  fine: [
    { at: [1914, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [250, -34], r: 40, t: 'طوب مرصوص على الأرض، لا فوق أحد.' },
    { at: [1003, -150], r: 40, t: 'علب الدهان مغلقة داخل الرف.' },
  ],
  haz: {
    cem: {
      k: 'gas',
      x: 440,
      at: [-4, -30],
      r: 56,
      w: 9,
      who: 'jaber',
      near: 'بعد كومة الطوب',
      t: 'أكياس أسمنت ممزقة',
      cue: 'غبارها ناعم، ويدخل الصدر مع كل نفس.',
      safe: 'الأكياس داخل حاوية مغلقة.',
      fix: [
        ['انقلها إلى حاوية مغلقة', 8, 3, 'bin'],
        ['غطها بغطاء بلاستيك', 3, 2, 'cover'],
        ['وزع كمامات ورق', 1, 1, 'mask'],
      ],
      out: [
        'الأسمنت في حاوية مغلقة، والهواء نظيف.',
        'هز الهواء الغطاء، ولم يخرج الغبار.',
        'خرج جابر يسعل، ثم تنفس هواء نظيفا.',
        'دخل الغبار صدر جابر، فجلس يسعل.',
      ],
      wk: { 2: 'دخل الغبار من جانبي الكمامة.' },
      ev: [
        'gas',
        {
          dx: 54,
          gx: 0,
          gy: -46,
          gw: 120,
          gh: 70,
          col: '#DCD8CE',
          n: 22,
          pose: 'stoop',
          mid: async (w, h) => {
            setPose(w, 'reach');
            for (let i = 0; i < 5; i++) {
              haze(440, -10, '#DCD8CE', { w: 120, h: 10, r: 8, vy: -6 });
              await wait(0.12);
            }
            good(440, -30, 60);
            await wait(0.2);
          },
        },
      ],
      W: { 2: ['mask', -104, 14] },
      F: { 0: { dx: 60, p: 'crouch', s: 'wood' }, 1: { dx: 60, s: 'card' } },
      A(g, { s, m, h }) {
        oval(g, 0, 9, 72, 7, '#0B101A44');
        if (s < 0.6) {
          g.save();
          g.globalAlpha = 1 - clamp(s * 1.7, 0, 1);
          g.fillStyle = '#DCD8CE';
          g.beginPath();
          g.moveTo(-82, 12);
          g.quadraticCurveTo(-56, 2, -40, -2);
          g.lineTo(44, -2);
          g.quadraticCurveTo(66, 4, 86, 12);
          g.quadraticCurveTo(0, 24, -82, 12);
          g.fill();
          sack(g, -58, 6, 56, 0);
          sack(g, 4, 6, 56, 1);
          sack(g, -30, -14, 56, 2);
          for (const [x, y] of [
            [-34, -8],
            [30, -6],
            [2, -28],
          ]) {
            poly(g, '#4A4640', x - 12, y, x - 2, y - 6, x + 10, y - 2, x + 4, y + 4);
            poly(g, '#EFEBE1', x - 9, y + 1, x, y - 3, x + 8, y, x + 12, y + 10, x - 6, y + 12);
          }
          if (m < 0.5 && s < 0.1)
            for (let i = 0; i < 4; i++) {
              const t = (clk * 0.35 + i * 0.25) % 1;
              oval(g, -20 + i * 18 + Math.sin(clk + i) * 6, -20 - t * 44, 9 + t * 12, 7 + t * 9, `rgba(220,216,206,${0.4 * (1 - t)})`);
            }
          g.restore();
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.fillStyle = '#4C9FCF';
          g.beginPath();
          g.moveTo(-84, 12);
          g.quadraticCurveTo(-62, -16, -40, -24);
          g.quadraticCurveTo(-4, -52 + Math.sin(clk * 2) * 1.5, 34, -26);
          g.quadraticCurveTo(66, -14, 84, 12);
          g.closePath();
          g.fill();
          g.strokeStyle = '#8CCBEA';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(-40, -22);
          g.quadraticCurveTo(-34, -4, -46, 10);
          g.moveTo(10, -37);
          g.quadraticCurveTo(16, -10, 8, 11);
          g.moveTo(46, -20);
          g.quadraticCurveTo(44, -4, 56, 11);
          g.stroke();
          for (const x of [-66, 66]) rr(g, x - 9, 2, 18, 12, 2, '#B5533C');
          g.restore();
        }
        if (s > 0.3) {
          const k = out3((s - 0.3) / 0.7);
          g.save();
          g.globalAlpha = clamp(k * 2, 0, 1);
          g.translate(0, (1 - k) * -30);
          rr(g, -60, -62, 120, 72, 5, '#3B7F5B');
          box(g, -60, -62, 120, 8, '#66AB86');
          for (let i = 0; i < 5; i++) box(g, -48 + i * 24, -50, 5, 56, '#285C40');
          rr(g, -66, -72, 132, 14, 4, '#285C40');
          txt(g, 'أسمنت', 0, -22, '800 20px ' + F1, '#F4FFF8');
          g.restore();
        }
      },
    },
    scaf: {
      k: 'fall',
      x: 662,
      tag: [-104, -60],
      at: [-10, -22],
      r: 60,
      w: 9,
      who: 'reda',
      near: 'قبل رف الدهانات',
      cz: 1.25,
      cy: -150,
      t: 'سقالة عجلاتها حرة',
      cue: 'تتحرك تحت من يصعد عليها.',
      safe: 'العجلات مقفلة، وللسقالة سور.',
      fix: [
        ['اقفل العجلات وركب سورا', 8, 3, 'lock'],
        ['اربطها بالجدار', 4, 2, 'rope'],
        ['اكتب: اصعد ببطء', 1, 1, 'note'],
      ],
      out: [
        'صعد رضا على سقالة ثابتة، ونزل.',
        'تحركت السقالة قليلا، وشدها الحبل.',
        'نزل رضا قبل أن تنزلق السقالة.',
        'انزلقت السقالة، وسقط رضا من فوقها.',
      ],
      wk: { 2: 'صعد ببطء، وتحركت السقالة مع أول درجة.' },
      ev: [
        'climb',
        {
          x0: 84,
          sl: 0.02,
          zf: 86,
          zm: 150,
          px: 0,
          y: -16,
          cx: 8,
          p: 'brick',
          hurt: 'arm',
          f: (h, dt, k) => {
            h.px = -k * k * 26 + Math.sin(clk * 22) * 1.5 * k;
            if (Math.random() < dt * 5) snd.wood();
          },
          on: (h) => {
            const a = h.px;
            anim(0.7, (k) => (h.px = lerp(a, -128, out3(k))));
            snd.slip();
          },
          mid: async (w, h) => {
            await anim(0.5, (k) => (h.px = -Math.sin(k * Math.PI) * 8));
            good(610, -150, 46);
            await wait(0.2);
          },
        },
      ],
      W: { 1: ['strap', -70, -152, '', { p: [4, 0, -26, -14, -44, -14], lw: 5 }], 2: ['note', 6, -88, 'اصعد|ببطء', { fs: 11.5 }] },
      F: { 0: { dx: 96, p: 'crouch', s: 'metal' }, 1: { z: 60, x: -112, s: 'metal' } },
      A(g, { s, m, h }) {
        const x0 = h.px,
          L = [-70, 70];
        if (m > 0) {
          g.globalAlpha = clamp(m * 2, 0, 1);
          rr(g, -122, -176, 14, 20, 3, '#59636E');
          oval(g, -115, -166, 3.5, 3.5, '#C9D3DA');
          g.globalAlpha = 1;
        }
        oval(g, x0, WALK * 0.35 + 2, 96, 7, '#0B101A44');
        g.save();
        g.translate(x0, WALK * 0.35);
        for (const x of L) {
          box(g, x - 4, -206, 8, 196, '#E3B62B');
          box(g, x - 4, -206, 3, 196, '#FFE07A');
        }
        for (const y of [-20, -100, -204]) box(g, -70, y, 140, 6, '#C99A1C');
        line(g, 4, '#C99A1C', -68, -22, 68, -98);
        line(g, 4, '#C99A1C', 68, -104, -68, -160);
        for (let i = 0; i < 9; i++) box(g, 58, -34 - i * 19, 26, 4, '#A9B3BC');
        box(g, 80, -206, 5, 196, '#8D99A6');
        poly(g, '#B98A54', -84, -164, 84, -164, 84, -155, -84, -155);
        box(g, -84, -164, 168, 3, '#D9AE7A');
        for (const x of [-40, 2, 44]) box(g, x, -164, 1.6, 9, '#8A6236');
        rr(g, -44, -190, 34, 26, 3, '#D8402F');
        box(g, -44, -190, 34, 6, '#F07F6C');
        line(g, 3, '#59636E', -40, -190, -27, -202, -14, -190);
        const r = x0 / 9;
        for (const x of L) {
          const f = x < 0 ? -1 : 1;
          poly(g, '#59636E', x - 9, -12, x + 9, -12, x + 5, 0, x - 5, 0);
          oval(g, x, 2, 11, 11, '#15181C');
          oval(g, x, 2, 5, 5, '#A9B3BC');
          g.save();
          g.translate(x, 2);
          g.rotate(r);
          box(g, -1.2, -9, 2.4, 18, '#59636E');
          g.restore();
          if (s > 0.3) {
            const k = clamp((s - 0.3) * 2, 0, 1);
            g.globalAlpha = k;
            rr(g, x - 14, -9, 28, 8, 2, '#D8402F');
            line(g, 5, '#D8402F', x + f * 12, -6, x + f * 22, 8);
            g.globalAlpha = 1;
          } else if (h.st !== 'medium') {
            g.strokeStyle = '#FF6A58';
            g.lineWidth = 2.2;
            g.setLineDash([4, 4]);
            g.beginPath();
            g.arc(x, 2, 17, 2.4, 5.2);
            g.stroke();
            g.setLineDash([]);
          }
        }
        if (s > 0) {
          const k = out3(s);
          for (const x of [-80, -26, 28, 80]) box(g, x - 2.5, -164 - 52 * k, 5, 52 * k, '#FFC21A');
          for (const y of [-52, -28]) box(g, -82, -164 + y * k, 164, 5, '#FFC21A');
        }
        g.restore();
      },
    },
    rebar: {
      k: 'cut',
      x: 842,
      tag: [-34, -24],
      at: [34, 20],
      r: 50,
      w: 8,
      who: 'saeed',
      near: 'أمام رف الدهانات',
      t: 'أسياخ حديد أطرافها مكشوفة',
      cue: 'أطرافها حادة، وفي ارتفاع الساق.',
      safe: 'الأطراف مثنية إلى الداخل.',
      fix: [
        ['اثن الأطراف إلى الداخل', 7, 3, 'wrench'],
        ['ضع غطاء على كل طرف', 3, 2, 'cover'],
        ['اربط عليها شريطا أحمر', 1, 1, 'tape'],
      ],
      out: [
        'مر سعيد بجوار أطراف مثنية.',
        'رأى سعيد الأغطية البرتقالية، فدار حولها.',
        'وقف سعيد قبل طرف السيخ بخطوة.',
        'جرحت أطراف الأسياخ ساق سعيد.',
      ],
      wk: { 2: 'حجب الطوب عنه الشريط والأسياخ.' },
      ev: ['walk', { p: 'brick', hit: 'step', hx: 66, y: 22 }],
      W: {},
      F: { 0: { dx: 96, p: 'pull', s: 'metal' }, 1: { dx: 92, p: 'crouch', s: 'wood' }, 2: { dx: 92, p: 'crouch', s: 'card' } },
      A(g, { s, m, h }) {
        oval(g, -6, WALK - 2, 96, 7, '#0B101A44');
        for (const x of [-66, 8]) {
          rr(g, x, WALK - 14, 26, 13, 2, '#8A5A34');
          box(g, x, WALK - 14, 26, 3, '#B9824E');
        }
        const N = [
          [0, -20, 52],
          [1, -26, 60],
          [2, -32, 48],
          [3, -24, 56],
          [4, -37, 54],
          [5, -30, 62],
        ];
        for (const [i, y, l] of N) {
          const Y = WALK + y,
            c = i % 2 ? '#A8674A' : '#8C5239';
          line(g, 5.5, '#4A2A1E', -88 + i * 3, Y + 1, l, Y + 1);
          line(g, 4, c, -88 + i * 3, Y, l, Y);
          for (let x = -80 + i * 3; x < l - 4; x += 9) line(g, 1.2, '#C98A6A', x, Y - 2, x + 3, Y + 2);
          if (s > 0) {
            const k = ease(s);
            g.strokeStyle = c;
            g.lineWidth = 4;
            g.lineCap = 'round';
            g.beginPath();
            g.moveTo(l, Y);
            g.quadraticCurveTo(l + 12 * k, Y, l + 12 * k, Y - 7 * k);
            g.quadraticCurveTo(l + 12 * k, Y - 15 * k, l - 10 * k, Y - 14 * k);
            g.stroke();
            g.lineCap = 'butt';
          } else if (m > 0) {
            g.globalAlpha = m;
            rr(g, l - 5, Y - 4, 13, 8, 3, '#F26B21');
            rr(g, l + 6, Y - 8, 6, 16, 3, '#F26B21');
            rr(g, l + 6, Y - 8, 3, 16, 2, '#FF9A5A');
            g.globalAlpha = 1;
          } else {
            poly(g, '#E9D3C6', l - 2, Y - 2.5, l + 7, Y, l - 2, Y + 2.5);
          }
        }
        line(g, 3, '#38424D', -40, WALK - 42, -40, WALK - 16);
        line(g, 3, '#38424D', 24, WALK - 42, 24, WALK - 16);
        if (h.st === 'weak') {
          g.globalAlpha = h.k;
          poly(g, '#D8402F', 36, WALK - 42, 43, WALK - 42, 43, WALK - 16, 36, WALK - 16);
          poly(g, '#D8402F', 38, WALK - 16, 44, WALK - 16, 48 + Math.sin(clk * 3) * 2, WALK + 4, 40, WALK);
          g.globalAlpha = 1;
        }
      },
    },
    trench: {
      k: 'fall',
      x: 1230,
      at: [0, 46],
      r: 62,
      w: 9,
      who: 'karim',
      near: 'أمام كومة الرمل',
      t: 'لوح خشب واحد فوق خندق',
      cue: 'عرضه قدم واحدة، ولا شيء يثبته.',
      safe: 'فوق الخندق لوح حديد ثابت.',
      fix: [
        ['غط الخندق بلوح حديد', 8, 3, 'plate'],
        ['ضع جسرا له سور', 5, 2, 'rail'],
        ['ضع مخروطا قبله', 1, 1, 'cone'],
      ],
      out: [
        'مر كريم بالطوب فوق لوح الحديد.',
        'عبر كريم على جسر عريض له سور.',
        'وقف كريم قبل أن يضع قدمه على اللوح.',
        'انقلب اللوح، ووقع كريم في الخندق.',
      ],
      wk: { 2: 'دار حول المخروط، ثم مشى على اللوح.' },
      ev: [
        'walk',
        {
          p: 'brick',
          hit: 'sink',
          hx: 38,
          cut: 70,
          at: 104,
          over: 1,
          on: (h) => {
            anim(0.5, (k) => (h.a = out3(k) * 1.1));
          },
          mid: (w, h) => {
            good(1230, WALK - 50, 54);
          },
        },
      ],
      W: { 2: ['cone', 92, WALK + 8] },
      F: { 0: { dx: 92, p: 'crouch', s: 'metal', e: 'thud' }, 1: { dx: 92, p: 'crouch', s: 'wood' } },
      A(g, { s, m, h }) {
        if (s < 1) {
          poly(g, '#6B5238', -70, 72, -52, 24, 54, 24, 74, 72);
          poly(g, '#17110B', -62, 68, -46, 29, 48, 29, 65, 68);
          poly(g, '#2E2216', -46, 29, 48, 29, 53, 40, -50, 40);
          poly(g, '#4A3826', -62, 68, -58, 58, 61, 58, 65, 68);
          for (let i = 0; i < 9; i++) oval(g, -66 + i * 17, 71 + (i % 2) * 3, 7, 3, '#8A6D4B');
        }
        if (m < 0.5 && s < 0.9) {
          g.save();
          g.translate(0, 46 + h.a * 20);
          g.rotate(h.a * 0.55);
          g.globalAlpha = 1 - s;
          poly(g, '#8A6236', -84, 10, -80, -5, 80, -5, 84, 10);
          poly(g, '#C69A62', -84, 6, -80, -8, 80, -8, 84, 6);
          line(g, 1.4, '#9A7040', -78, -1, 80, -1);
          line(g, 1.4, '#9A7040', -50, -5, 30, -5);
          g.restore();
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          const k = out3(m);
          poly(g, '#59636E', -88, 74, -70, 22, 70, 22, 90, 74);
          poly(g, '#8D99A6', -88, 68, -70, 18, 70, 18, 90, 68);
          for (let i = 0; i < 8; i++) line(g, 1.6, '#B9C4CC', -68 + i * 19, 20, -74 + i * 22, 67);
          for (const x of [-72, 0, 72]) box(g, x - 3, 18 - 54 * k, 6, 54 * k, '#D99500');
          for (const q of [54, 30]) box(g, -74, 18 - q * k, 148, 5, '#FFC21A');
          g.restore();
        }
        if (s > 0) {
          g.save();
          g.globalAlpha = clamp(s * 3, 0, 1);
          OV.plate(g, 0, 49, s, '', { w: 142 });
          g.restore();
        }
      },
      B(g, { m }) {
        if (m > 0) {
          const k = out3(m);
          for (const x of [-90, 0, 92]) box(g, x - 3, 72 - 54 * k, 6, 54 * k, '#D99500');
          for (const q of [54, 30]) box(g, -92, 72 - q * k, 186, 5, '#FFC21A');
        }
      },
    },
    ledge: {
      k: 'fall',
      x: 1446,
      at: [-10, -186],
      r: 60,
      w: 9,
      who: 'walid',
      near: 'بين الخندق والمواسير',
      cz: 1.3,
      t: 'طوب على حافة السقالة',
      cue: 'يقع مع أي هزة، وتحته ممر العمال.',
      safe: 'لا شيء على حافة السقالة.',
      fix: [
        ['أنزل الطوب إلى الأرض', 6, 3, 'down'],
        ['علق شبكة تحت الحافة', 4, 2, 'net'],
        ['اكتب: انتبه فوقك', 1, 1, 'note'],
      ],
      out: [
        'مر وليد، ولا شيء فوقه.',
        'وقعت طوبتان، وأمسكتهما الشبكة.',
        'ابتعد وليد، ووقع الطوب مكانه.',
        'وقع الطوب على خوذة وليد، ثم على كتفه.',
      ],
      wk: { 2: 'وقف ليقرأ الورقة، فوقع الطوب عليه.' },
      ev: [
        'drop',
        {
          ox: -32,
          oy: -166,
          wx: -6,
          w: 46,
          h: 26,
          p: 'clip',
          tilt: 0.34,
          land: 'crash',
          cols: ['#C4654C', '#E08A72', '#B5533C'],
          art: LOAD.brick[2],
          mid: async (w, h) => {
            h.hide = 1;
            for (let i = 0; i < 2; i++)
              crate(1420 + i * 22, -176, {
                vx: 0,
                vy: 10,
                va: 2 - i * 4,
                w: 22,
                h: 12,
                fl: -104 - i * 3,
                rest: 0.2 - i * 0.4,
                art: (g, x, y) => {
                  box(g, x, y - 12, 22, 12, '#C4654C');
                  box(g, x, y - 12, 22, 2.5, '#E08A72');
                },
                on: () => {
                  h.e = 1;
                  snd.metal();
                  anim(0.5, (k) => (h.e = 1 - k));
                },
              });
            await wait(0.55);
            good(1440, -104, 56);
            await wait(0.2);
          },
        },
      ],
      W: { 1: ['net', 0, -116, '', { w: 150, s: 20 }], 2: ['note', 62, -96, 'انتبه|فوقك', { fs: 11 }] },
      F: { 0: { z: 118, x: 86, s: 'wood' }, 1: { z: 60, x: 86, s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 0, 8, 100, 6, '#0B101A44');
        for (const x of [-76, 76]) {
          box(g, x - 4, -236, 8, 240, '#8D99A6');
          box(g, x - 4, -236, 3, 240, '#D3DCE3');
          rr(g, x - 12, 0, 24, 6, 2, '#38424D');
        }
        line(g, 4, '#6E7883', -74, -6, 74, -96);
        line(g, 4, '#6E7883', 74, -6, -74, -96);
        box(g, -76, -98, 152, 5, '#6E7883');
        box(g, -76, -238, 152, 5, '#6E7883');
        poly(g, '#B98A54', -96, -166, 96, -166, 96, -156, -96, -156);
        box(g, -96, -166, 192, 3, '#D9AE7A');
        const br = (x, y) => {
          box(g, x, y - 12, 22, 12, '#C4654C');
          box(g, x, y - 12, 22, 2.5, '#E08A72');
        };
        const k = ease(s);
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          for (let r = 0; r < 3; r++) for (let i = 0; i < 3 - (r > 1); i++) br(-2 + i * 24 + (r % 2) * 6, -166 - r * 13);
          g.restore();
        } else for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) br(-30 + i * 24, 4 - r * 13);
        if (!h.hide && s < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(-32, -166);
          g.rotate(-0.1 + h.a);
          LOAD.brick[2](g, -46, 0);
          g.restore();
        }
      },
    },
    pipes: {
      k: 'crash',
      x: 1660,
      tag: [-52, -124],
      at: [14, -34],
      r: 60,
      w: 8,
      who: 'hasan',
      near: 'تحت اسم المخزن',
      t: 'مواسير بلا حواجز',
      cue: 'وزن كل ماسورة 120 كيلو، ولا شيء يوقفها.',
      safe: 'المواسير بين عمودين من حديد.',
      fix: [
        ['انقلها إلى حامل بأعمدة', 9, 3, 'shelf'],
        ['ضع أوتادا على الجانبين', 3, 2, 'wedge'],
        ['اكتب: لا تقترب', 1, 1, 'note'],
      ],
      out: [
        'المواسير ثابتة بين الأعمدة.',
        'تحركت ماسورة، وأوقفها الوتد.',
        'قفز حسن جانبا، ومرت الماسورة.',
        'تدحرجت ماسورة، وضربت ساقي حسن.',
      ],
      wk: { 2: 'لم يقترب منها. هي التي وصلت إليه.' },
      ev: ['roll', { dir: -1, R: 26, far: 200, p: 'phone', pose: 'phone', v: 190, acc: 150, end: 96 }],
      W: { 2: ['note', 0, -128, 'لا تقترب', { fs: 12, w: 52, h: 22 }] },
      F: { 0: { dx: -96, p: 'push', mv: 14, s: 'metal' }, 1: { dx: -104, p: 'crouch', s: 'wood' } },
      A(g, { s, m, h }) {
        const f = clamp(Math.abs(h.px) / 70, 0, 1),
          b = f * f,
          Y = WALK - 26;
        oval(g, 0, WALK + 1, 96, 7, '#0B101A44');
        const P = [
          [0, 0],
          [52, 0],
          [-26 + 0, -45],
          [26, -45],
          [0, -90],
        ];
        pipeE(g, h.px - 52, Y, 26);
        if (Math.abs(h.px) > 2) {
          g.save();
          g.translate(h.px - 52, Y);
          g.rotate(h.px / 26);
          line(g, 3, '#20272E', 12, 0, 22, 0);
          g.restore();
        }
        P.forEach(([x, y], i) => {
          let X = x,
            Z = y;
          if (i === 2) {
            X = lerp(-26, -52, b);
            Z = lerp(-45, 0, b);
          }
          if (i === 4) {
            X = lerp(0, -1, b);
            Z = lerp(-90, -45, b) + (b > 0 && b < 1 ? -6 * Math.sin(b * Math.PI) : 0);
          }
          pipeE(g, X, Y + Z, 26);
        });
        if (s > 0) {
          const k = out3(s);
          for (const x of [-88, 80]) {
            box(g, x, WALK - 128 * k, 9, 128 * k, '#D9772B');
            box(g, x, WALK - 128 * k, 3, 128 * k, '#F29A52');
          }
          rr(g, -94, WALK - 2, 190, 7, 2, '#A8551A');
        }
        if (m > 0)
          for (const d of [-1, 1]) {
            const x = d * (66 + (1 - m) * 34);
            poly(g, '#FFC21A', x, WALK + 2, x + d * 34, WALK + 2, x, WALK - 30);
            poly(g, '#B98500', x + d * 5, WALK, x + d * 22, WALK, x + d * 5, WALK - 16);
          }
      },
    },
    lime: {
      k: 'burn',
      x: 1836,
      tag: [-46, -70],
      at: [0, -16],
      r: 52,
      w: 9,
      who: 'mona',
      near: 'قبل الطفاية',
      t: 'جير حي بجوار الماء',
      cue: 'إذا لمسه الماء غلى، وأحرق الجلد.',
      safe: 'الجير بعيد عن الماء، في برميل مغلق.',
      fix: [
        ['انقله إلى مخزن جاف', 6, 3, 'out'],
        ['ضعه في برميل مغلق', 4, 2, 'cover'],
        ['اكتب: أبعد الماء عنه', 1, 1, 'note'],
      ],
      out: [
        'لا جير هنا، والماء على الأرض وحده.',
        'وصل الماء إلى البرميل، ولم يدخله.',
        'ابتعدت منى قبل أن يغلي الجير.',
        'وصل الماء إلى الجير، فغلى وأحرق يد منى.',
      ],
      wk: { 2: 'لم يقربه أحد. وصل الماء من الماسورة.' },
      ev: [
        'use',
        {
          dx: 54,
          pose: 'crouch',
          px: 0,
          y: -20,
          hit: 'burnt',
          col: '#F4F8FA',
          T: 1.5,
          f: (h, dt, k) => {
            h.e = k;
            if (Math.random() < dt * (8 + k * 26)) haze(1836 + (Math.random() - 0.5) * 60, -14, '#F4F8FA', { w: 20, h: 8, r: 11, vy: -60 });
          },
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 14; i++) haze(1836, -20, '#F4F8FA', { w: 70, h: 30, r: 16, vy: -90, v: 90 });
            burst(1836, -16, 14, ['#F4F8FA', '#DCD8CE'], 260, 6);
          },
        },
      ],
      W: { 2: ['note', -10, -92, 'أبعد|الماء', { fs: 12 }] },
      F: { 0: { dx: 58, p: 'carry', mv: 40, s: 'wood' }, 1: { dx: 58, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        const off = !h.on,
          w = clamp(0.35 + (h.e || 0) * 0.65 + (m > 0 ? 0.65 * m : 0), 0, 1),
          dr = h.on;
        if (off) m = 1;
        box(g, 44, -196, 8, 150, '#8D99A6');
        box(g, 44, -196, 3, 150, '#D3DCE3');
        rr(g, 40, -128, 16, 14, 3, '#59636E');
        if (dr) {
          const t = (clk * 1.3) % 1;
          oval(g, 49, -112 + t * t * 118, 2.6, 4, '#7FC0DE');
          oval(g, 52 - w * 34, 10, 30 + w * 40, 6 + w * 2.5, '#6FB2D299');
          oval(g, 46 - w * 30, 9, 16 + w * 16, 3, '#CDEBF788');
        }
        const k = ease(s);
        if (m < 0.5 && s < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(k * 30, -k * 14);
          g.fillStyle = '#F4F6F4';
          g.beginPath();
          g.moveTo(-62, 10);
          g.quadraticCurveTo(-30, -14, -6, -16);
          g.quadraticCurveTo(26, -10, 40, 10);
          g.fill();
          g.fillStyle = '#D9DEDC';
          g.beginPath();
          g.moveTo(0, -15);
          g.quadraticCurveTo(26, -10, 40, 10);
          g.lineTo(8, 10);
          g.fill();
          rr(g, -52, -34, 48, 34, 6, '#C9A878');
          poly(g, '#A8865A', -52, -32, -28, -46, -8, -36, -6, -28, -52, -24);
          poly(g, '#F4F6F4', -48, -33, -28, -42, -10, -34, -28, -30);
          txt(g, 'جير', -28, -10, '800 15px ' + F1, '#5A4326');
          if ((h.e || 0) > 0)
            for (let i = 0; i < 5; i++)
              oval(g, -40 + i * 16, 2 - Math.abs(Math.sin(clk * 11 + i * 2)) * 12 * h.e, 4 + 3 * h.e, 4 + 3 * h.e, '#FFFFFF');
          g.restore();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.translate(off ? -34 : -18, 0);
          rr(g, -26, -58, 52, 66, 6, '#2F6B8F');
          box(g, -26, -58, 12, 64, '#5A95B8');
          for (const y of [-40, -18]) box(g, -27, y, 54, 4, '#214E6B');
          rr(g, -29, -64 - (1 - q) * 22, 58, 10, 4, '#214E6B');
          txt(g, 'جير', 2, -22, '800 16px ' + F1, '#F4F8FA');
          g.restore();
        }
      },
    },
    tip: {
      k: 'zap',
      x: 2096,
      tag: [-96, -150],
      at: [0, -140],
      r: 74,
      w: 11,
      who: 'yaser',
      near: 'قبل باب المخزن',
      cz: 1.2,
      cy: -150,
      t: 'قلاب مرفوع تحت سلك كهرباء',
      cue: 'بين الصندوق والسلك أقل من متر.',
      safe: 'صندوق القلاب منخفض، والسلك بعيد عنه.',
      fix: [
        ['أنزل الصندوق وانقله إلى الساحة', 6, 3, 'out'],
        ['ركب عارضة تمنع رفعه', 4, 2, 'guard'],
        ['اكتب: انتبه للسلك', 1, 1, 'note'],
      ],
      out: [
        'أفرغ السائق الرمل في الساحة، بعيدا عن السلك.',
        'ارتفع الصندوق، وأوقفته العارضة.',
        'وقف الصندوق قبل السلك بشبر.',
        'لمس الصندوق السلك، وكانت يد ياسر على القلاب.',
      ],
      wk: { 2: 'كان السائق ينظر إلى الرمل، لا إلى السلك.' },
      ev: [
        'use',
        {
          dx: 160,
          z: 1.18,
          cy: -136,
          cx: 20,
          pose: 'reach',
          px: 124,
          y: -46,
          rr: 70,
          hit: 'zap',
          word: 'توقف!',
          f: (h, dt, k) => {
            if (Math.random() < 0.1) snd.metal();
          },
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 8; i++)
              wait(i * 0.055).then(() => {
                bolt(2094, -196, 2100, -178);
                burst(2098, -186, 4, ['#CFF1FF', '#FFF6C8'], 200, 3);
              });
            wait(0.8).then(() => anim(0.6, (k) => (h.a = 1 - k)));
          },
        },
      ],
      W: { 2: ['note', 96, -126, 'انتبه|للسلك', { fs: 11 }] },
      F: { 0: { dx: 158, p: 'reach', s: 'metal' }, 1: { z: 100, x: 44, s: 'metal' } },
      A(g, { s, m, h }) {
        g.strokeStyle = '#15181C';
        g.lineWidth = 4.5;
        g.beginPath();
        g.moveTo(-180, -250);
        g.quadraticCurveTo(0, -140, 176, -250);
        g.stroke();
        for (const x of [-180, 176]) {
          box(g, x - 4, -300, 8, 48, '#59636E');
          rr(g, x - 9, -260, 18, 12, 3, '#8A5A34');
        }
        const e = h.burst ? 1 : h.e || 0,
          a = lerp(lerp(0.62, 1.06, e), 0.04, ease(s)) * (h.burst ? 1 - (h.a || 0) * 0.35 : 1) * (m > 0 ? lerp(1, 0.9, m) : 1);
        lorry(g, a);
        if (m > 0) {
          const k = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          for (const x of [-150, 150]) box(g, x - 5, WALK - 214 * k, 10, 214 * k, '#F2B705');
          box(g, -156, WALK - 220 * k, 312, 12, '#F2B705');
          for (let i = 0; i < 13; i++)
            poly(
              g,
              '#20242B',
              -150 + i * 24,
              WALK - 208 * k,
              -142 + i * 24,
              WALK - 220 * k,
              -130 + i * 24,
              WALK - 220 * k,
              -138 + i * 24,
              WALK - 208 * k,
            );
          g.restore();
        }
        if (h.on && h.st !== 'strong' && m < 0.5 && !h.burst) {
          const q = 0.5 + 0.5 * Math.sin(clk * 5);
          g.strokeStyle = `rgba(255,106,88,${0.4 + 0.5 * q})`;
          g.lineWidth = 2.4;
          g.setLineDash([5, 5]);
          g.beginPath();
          g.moveTo(-4, -194);
          g.lineTo(0, -150 - e * 36);
          g.stroke();
          g.setLineDash([]);
        }
      },
    },
  },
});
