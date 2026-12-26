/* ========== 11: مخزن الأدوية ========== */
const pillB = (g, x, y, t, n, c = '#4C86B4', band) => {
  rr(g, x, y - 40, 46, 40, 2, '#F4F8FA');
  box(g, x, y - 40, 46, 11, c);
  box(g, x + 38, y - 40, 8, 40, '#0001');
  txt(g, t, x + 22, y - 17, '700 8px ' + F1, '#1E3A4C');
  txt(g, n, x + 22, y - 4.5, '800 14px ' + F1, '#1E3A4C');
  oval(g, x + 8, y - 34.5, 3, 3, '#FFFFFF');
  if (band) {
    box(g, x, y - 29, 46, 4, band);
    box(g, x, y - 3, 46, 3, band);
  }
};
const flaskA = (g, x, y, a = 0, c = '#7A4B22') => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  rr(g, -10, -34, 20, 34, 4, c);
  rr(g, -10, -34, 6, 34, 3, '#FFFFFF22');
  rr(g, -5, -42, 10, 10, 2, '#20242B');
  box(g, -8, -24, 16, 15, '#F6F1E4');
  ghs(g, 0, -17, 0.34, 'acid');
  g.restore();
};
const mobU = (g, x, o = {}) => {
  oval(g, x + 27, WALK * 0.5 + 2, 34, 5, '#0B101A44');
  rr(g, x, -206, 54, 206 + WALK * 0.5 - 6, 4, '#E9F0F4');
  box(g, x, -206, 54, 9, '#3FA98A');
  box(g, x + 46, -197, 8, 190, '#C6D6DC');
  rr(g, x + 7, -188, 36, 24, 2, '#FFFFFF');
  txt(g, o.t || 'أ', x + 25, -170, '800 17px ' + F1, '#2B8A70');
  g.save();
  g.translate(x + 25, -106);
  g.rotate(o.a || 0);
  g.strokeStyle = '#2B323B';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(0, 0, 19, 0, TAU);
  g.stroke();
  for (let i = 0; i < 3; i++) {
    g.rotate(TAU / 3);
    box(g, -2, 0, 4, 19, '#2B323B');
  }
  oval(g, 0, 0, 5, 5, '#F26B21');
  oval(g, 0, 19, 4, 4, '#F26B21');
  g.restore();
  for (const a of [12, 42]) oval(g, x + a, WALK * 0.5 - 4, 6, 6, '#38424D');
};
stage('pharma', {
  load: 'med',
  wear: 'lab',
  crew: ['salwa', 'saeed', 'mona', 'jaber', 'karim', 'hanaa', 'yaser', 'hasan', 'reda'],
  glow: [],
  fine: [
    { at: [1240, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [940, -126], r: 40, t: 'باب الثلاجة مغلق، وحرارتها مضبوطة.' },
    { at: [1408, -130], r: 40, t: 'علب الدواء مرتبة داخل الرف.' },
  ],
  haz: {
    sharps: {
      k: 'cut',
      x: 262,
      tag: [58, -90],
      at: [-2, -92],
      r: 48,
      w: 9,
      who: 'salwa',
      near: 'بجوار مخرج الطوارئ',
      t: 'صندوق إبر ممتلئ فوق آخره',
      cue: 'إبر مستعملة تبرز من فتحته.',
      safe: 'صندوق الإبر جديد، ونصفه فارغ.',
      fix: [
        ['أغلقه وضع صندوقا جديدا', 4, 3, 'bin'],
        ['ركب عليه غطاء بفتحة ضيقة', 3, 2, 'cover'],
        ['اكتب: لا تضغط الإبر', 1, 1, 'note'],
      ],
      out: [
        'وضعت سلوى الإبرة في صندوق جديد.',
        'أبعد الغطاء يد سلوى عن الإبر.',
        'أبعدت سلوى يدها قبل أن تلمس الإبر.',
        'ضغطت سلوى الإبر، فدخلت واحدة في إصبعها.',
      ],
      wk: { 2: 'ضغطتها لأن الصندوق لم يتسع لإبرتها.' },
      ev: [
        'use',
        {
          dx: 46,
          pose: 'reach',
          px: -2,
          y: -96,
          hit: 'cut',
          hs: 'crack',
          f: (h, dt, k, w) => {
            w.q.lean.s += k * 0.1;
          },
        },
      ],
      W: { 2: ['note', -36, -150, 'لا تضغط|الإبر', { fs: 10.5, w: 52 }] },
      F: { 0: { dx: 48, s: 'wood' }, 1: { dx: 48, s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 0, 6, 44, 5, '#0B101A44');
        for (const x of [-32, 30]) box(g, x, -60, 4, 62, '#A8BAC2');
        box(g, -40, -64, 80, 6, '#DDE6EA');
        box(g, -40, -64, 80, 2, '#FFFFFF');
        box(g, -36, -22, 72, 4, '#C6D6DC');
        for (const x of [-30, 32]) oval(g, x, 4, 5, 5, '#38424D');
        const q = out3(s),
          bx = (x, y, c, d) => {
            poly(g, c, x - 22, y - 44, x + 22, y - 44, x + 19, y, x - 19, y);
            poly(g, d, x + 8, y - 44, x + 22, y - 44, x + 19, y, x + 8, y);
            ghs(g, x - 4, y - 18, 0.6);
          };
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - clamp((s - 0.5) * 2, 0, 1);
          bx(-2, -64, '#F2C119', '#C99A0C');
          if (m < 0.7 && s < 0.3) {
            const N = [
              [-14, -1.9],
              [-7, -1.35],
              [0, -1.75],
              [7, -1.2],
              [13, -1.55],
              [-3, -2.2],
              [16, -0.95],
            ];
            for (const [a, r] of N) {
              const x = a - 2,
                y = -108;
              line(g, 2.2, '#C9D3DA', x, y, x + Math.cos(r) * 22, y + Math.sin(r) * 22);
              line(g, 1.1, '#8D99A6', x + Math.cos(r) * 22, y + Math.sin(r) * 22, x + Math.cos(r) * 31, y + Math.sin(r) * 31);
              oval(g, x, y - 1, 3.2, 3.2, ['#E27D60', '#4C86B4', '#3FA98A'][Math.abs(a) % 3]);
            }
          }
          rr(g, -26, -112, 48, 7, 2, '#D8402F');
          if (m > 0 || s > 0.3) {
            const k = m > 0 ? out3(m) : clamp((s - 0.3) * 3, 0, 1);
            g.globalAlpha *= clamp(k * 2, 0, 1);
            rr(g, -27, -124 - (1 - k) * 16, 50, 14, 4, '#D8402F');
            rr(g, -8, -122 - (1 - k) * 16, 12, 4, 2, '#5B1A12');
          }
          g.restore();
        }
        if (s > 0.5) {
          const k = (s - 0.5) * 2;
          g.save();
          g.globalAlpha = k;
          bx(-2, -64, '#F2C119', '#C99A0C');
          box(g, -20, -92, 36, 2, '#C99A0C');
          rr(g, -26, -112, 48, 7, 2, '#2F9E68');
          rr(g, -14, -118, 24, 7, 2, '#2F9E68');
          if (h.on) {
            g.translate(0, 42);
            g.scale(0.8, 0.8);
            bx(0, -30, '#F2C119', '#C99A0C');
            rr(g, -24, -80, 48, 10, 3, '#D8402F');
          }
          g.restore();
        }
      },
    },
    merc: {
      k: 'tox',
      x: 536,
      tag: [-66, -6],
      at: [0, 46],
      r: 52,
      w: 9,
      who: 'saeed',
      near: 'أمام رف الدواء الأول',
      t: 'زئبق من ميزان حرارة مكسور',
      cue: 'كراته الفضية تتبخر، وبخارها سام.',
      safe: 'لا زئبق على الأرض.',
      fix: [
        ['اجمعه في علبة محكمة وشغل التهوية', 7, 3, 'bin'],
        ['غطه بمسحوق يمنع بخاره', 3, 2, 'cover'],
        ['اكنسه بالمكنسة', 2, 1, 'mop'],
      ],
      out: [
        'الأرض نظيفة، والزئبق في علبته.',
        'رأى سعيد المسحوق الأصفر، فدار حوله.',
        'سحب سعيد يده قبل أن يلمس الزئبق.',
        'لمس سعيد الزئبق وتنفس بخاره، فشعر بغثيان.',
      ],
      wk: { 2: 'كسرته المكنسة إلى كرات أصغر وأكثر.' },
      ev: [
        'use',
        {
          dx: 46,
          pose: 'crouch',
          px: 0,
          y: WALK - 4,
          hit: 'sick',
          f: (h, dt, k) => {
            if (Math.random() < dt * 10) haze(536, WALK - 10, '#C9D3DA', { w: 70, h: 6, r: 7, vy: -30 });
          },
          mid: async (w, h) => {
            setPose(w, 'look');
            w.q.hd.t = 0.3;
            good(536, WALK, 54);
            await wait(0.35);
            await lane(w, 94);
            w.d = -1;
          },
        },
      ],
      W: {},
      F: {
        0: { dx: 58, p: 'crouch', s: 'work' },
        1: { dx: 58, p: 'crouch', s: 'card' },
        2: { dx: 52, p: 'mop', pr: MOP, sw: -44, s: 'mop' },
      },
      A(g, { s, m, w, h }) {
        const y = WALK + 8,
          B = [
            [-34, 0, 5.5],
            [-22, 7, 3.6],
            [-12, -6, 7],
            [0, 4, 5],
            [8, -9, 3.4],
            [17, 2, 6.8],
            [29, -5, 4.2],
            [38, 7, 3],
            [-5, 12, 3.2],
            [24, 12, 4.6],
            [-45, 9, 2.8],
          ],
          bead = (x, z, r) => {
            oval(g, x, z + r * 0.75, r * 1.25, r * 0.5, '#0B101A55');
            oval(g, x, z, r, r * 0.92, '#4F5C68');
            oval(g, x - r * 0.14, z - r * 0.16, r * 0.8, r * 0.68, '#9FAEBB');
            oval(g, x - r * 0.2, z - r * 0.26, r * 0.56, r * 0.44, '#DCE5EC');
            oval(g, x - r * 0.35, z - r * 0.4, r * 0.28, r * 0.24, '#FFFFFF');
          };
        if (s < 1 && h.on) {
          g.save();
          g.globalAlpha = 1 - clamp(s * 1.5, 0, 1);
          poly(g, '#7E95A2', -72, y + 10, -37, y - 9, -32, y - 2, -67, y + 17);
          poly(g, '#F4F8FA', -71, y + 10, -38, y - 7, -35, y - 3, -68, y + 14);
          line(g, 2.6, '#D8402F', -65, y + 10, -42, y - 3);
          for (let i = 0; i < 4; i++) line(g, 1.2, '#38424D', -62 + i * 6, y + 5 - i * 3.3, -60 + i * 6, y + 8 - i * 3.3);
          for (const [a, b] of [
            [-26, 16],
            [-34, 20],
            [-15, 19],
          ])
            poly(g, '#7E95A2', a, y + b, a + 8, y + b - 4, a + 9, y + b + 3);
          if (m < 0.6)
            B.forEach(([a, b, r], i) => {
              const e = w;
              if (e > 0) {
                for (let j = 0; j < 3; j++)
                  bead(lerp(a, a * 1.7 + (j - 1) * 13, e), y + lerp(b, b * 1.5 + (j - 1) * 6, e), lerp(r, r * 0.5, e));
              } else bead(a, y + b, r);
            });
          if (m < 0.6)
            for (let i = 0; i < 3; i++) {
              const t = (clk * 0.4 + i * 0.33) % 1;
              g.strokeStyle = `rgba(141,153,166,${0.5 * (1 - t)})`;
              g.lineWidth = 2;
              g.beginPath();
              g.moveTo(-16 + i * 16, y - 8 - t * 26);
              g.quadraticCurveTo(-10 + i * 16 + Math.sin(clk * 2 + i) * 5, y - 18 - t * 26, -16 + i * 16, y - 28 - t * 26);
              g.stroke();
            }
          g.restore();
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.fillStyle = '#E9C93A';
          g.beginPath();
          g.ellipse(-3, y + 2, 46 * out3(m), 14 * out3(m), 0, 0, TAU);
          g.fill();
          for (let i = 0; i < 26; i++)
            oval(g, -3 + Math.cos(i * 2.4) * (10 + i * 1.4), y + 2 + Math.sin(i * 2.4) * (3 + i * 0.36), 2, 1.3, '#C7A41E');
          g.restore();
        }
        if (s > 0.4 && h.on) {
          const k = out3((s - 0.4) / 0.6);
          g.save();
          g.globalAlpha = clamp(k * 2, 0, 1);
          g.translate(60, 10 - (1 - k) * 14);
          rr(g, -19, -30, 38, 32, 4, '#F2C119');
          rr(g, -21, -37, 42, 9, 3, '#20242B');
          txt(g, 'زئبق', 0, -10, '800 13px ' + F1, '#20242B');
          g.restore();
        }
      },
    },
    spill: {
      k: 'fire',
      x: 752,
      tag: [-86, -74],
      at: [0, -8],
      r: 56,
      w: 10,
      who: 'mona',
      near: 'بجوار الثلاجة',
      cx: 40,
      t: 'مطهر سريع الاشتعال مسكوب',
      cue: 'يصل بخاره إلى محرك الثلاجة، وفيه شرارة.',
      safe: 'زجاجة المطهر مغلقة وواقفة.',
      fix: [
        ['امسحه وشغل التهوية', 5, 3, 'mop'],
        ['افصل كهرباء الثلاجة', 2, 2, 'plug'],
        ['ضع طفاية بجواره', 3, 1, 'ext'],
      ],
      out: [
        'الأرض جافة، ولا أبخرة.',
        'لا شرارة في المحرك، وجف المطهر وحده.',
        'فصلت منى الكهرباء قبل أن يشتعل البخار.',
        'أشعلت شرارة المحرك بخار المطهر.',
      ],
      wk: { 2: 'أطفأتها الطفاية بعد أن احترق جانب الثلاجة.' },
      ev: [
        'burn',
        {
          sx: 62,
          sy: -14,
          far: 186,
          cx: 80,
          p: 'clip',
          pose: 'clip',
          big: 1.05,
          f: (h, dt) => {
            if (Math.random() < dt * 9) {
              burst(830, -20, 2, ['#CFF1FF', '#FFF6C8'], 130, 3);
              snd.spark();
            }
          },
        },
      ],
      W: { 2: ['ext', -66, 12] },
      F: { 0: { dx: -54, fc: 1, p: 'mop', pr: MOP, sw: 36, s: 'mop' }, 1: { dx: 30, fc: 1, p: 'reach', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' && h.st !== 'medium' && (clk * 1.2) % 1 < 0.18 ? [832, -20, 44, 0.5, '170,220,255'] : null),
      A(g, { s, m, h }) {
        const live = h.on && m < 0.5;
        rr(g, 80, -46, 14, 40, 2, '#59636E');
        for (let i = 0; i < 5; i++) box(g, 82, -42 + i * 7, 10, 3, '#20242B');
        if (live && s < 0.5 && (clk * 1.2) % 1 < 0.16)
          for (let i = 0; i < 4; i++) {
            const a = Math.PI + (Math.random() - 0.5) * 2;
            line(g, 1.8, '#CFF1FF', 80, -20, 80 + Math.cos(a) * 16, -20 + Math.sin(a) * 13);
          }
        rr(g, 28, -128, 20, 24, 3, '#E9EEF2');
        oval(g, 34, -116, 2, 2, '#38424D');
        oval(g, 42, -116, 2, 2, '#38424D');
        g.strokeStyle = '#38424D';
        g.lineWidth = 3.5;
        g.beginPath();
        if (m > 0.5) {
          g.moveTo(84, -40);
          g.quadraticCurveTo(70, -70, 58, -34);
          g.quadraticCurveTo(52, -14, 44, -30);
          g.stroke();
          rr(g, 37, -42, 13, 11, 2, '#38424D');
          line(g, 2, '#C9D3DA', 40, -42, 40, -48);
          line(g, 2, '#C9D3DA', 47, -42, 47, -48);
        } else {
          g.moveTo(84, -40);
          g.quadraticCurveTo(60, -60, 38, -106);
          g.stroke();
          rr(g, 31, -118, 14, 14, 2, '#38424D');
        }
        if (s < 1 && h.on) {
          g.save();
          g.globalAlpha = (1 - s) * 0.9;
          g.fillStyle = '#8FC7DE';
          g.beginPath();
          g.moveTo(-40, 10);
          g.quadraticCurveTo(-20, 0, 10, 2);
          g.quadraticCurveTo(50, 0, 80, 4);
          g.quadraticCurveTo(84, 14, 40, 17);
          g.quadraticCurveTo(-10, 22, -40, 10);
          g.fill();
          oval(g, 10, 7, 28, 2.5, '#FFFFFF77');
          if (m < 0.6)
            for (let i = 0; i < 4; i++) {
              const t = (clk * 0.35 + i * 0.25) % 1;
              g.strokeStyle = `rgba(143,199,222,${0.75 * (1 - t)})`;
              g.lineWidth = 3;
              g.beginPath();
              g.moveTo(-10 + i * 22, -2 - t * 30);
              g.quadraticCurveTo(-2 + i * 22 + Math.sin(clk * 2 + i) * 6, -12 - t * 30, -10 + i * 22, -22 - t * 30);
              g.stroke();
            }
          g.restore();
        }
        const up = !h.on ? 1 : ease(s);
        g.save();
        g.translate(lerp(-46, -52, up), lerp(10, 6, up));
        g.rotate(lerp(1.57, 0, up));
        rr(g, -15, -54, 30, 54, 5, '#F4F8FA');
        rr(g, 6, -54, 9, 54, 4, '#C6D6DC');
        rr(g, -8, -64, 16, 12, 2, '#D8402F');
        box(g, -15, -38, 30, 22, '#CFE9E2');
        ghs(g, 0, -27, 0.55, 'fire');
        g.restore();
      },
      bt(g) {
        box(g, 78, -96, 22, 92, '#1B181699');
      },
    },
    twins: {
      k: 'tox',
      nh: 1,
      x: 1115,
      tag: [84, -78],
      at: [0, -88],
      r: 52,
      w: 9,
      who: 'jaber',
      near: 'تحت اسم المخزن',
      t: 'علبتا دواء متشابهتان',
      cue: 'دواء س 10 بجوار دواء س 100. الفرق صفر واحد.',
      safe: 'العلبتان بعيدتان، ولكل واحدة لون.',
      fix: [
        ['افصلهما، وركب قارئ رموز', 6, 3, 'split'],
        ['ضع على كل علبة لونا', 2, 2, 'tape'],
        ['اكتب: انتبه للرقم', 1, 1, 'note'],
      ],
      out: [
        'قرأ الجهاز الرمز، وخرج الدواء الصحيح.',
        'لاحظ جابر اللون، فأعاد العلبة.',
        'أعاد جابر العلبة قبل أن تخرج.',
        'خرج دواء أقوى 10 مرات، واتصل المستشفى في اللحظة الأخيرة.',
      ],
      wk: { 2: 'قرأ الاسم، ولم يقرأ الرقم.' },
      ev: [
        'use',
        {
          dx: 50,
          pose: 'reach',
          px: 26,
          y: -88,
          hit: 'mix',
          take: 'med',
          T: 1.5,
          keep: 'med',
          word: 'اقرأ الرقم!',
          ok: async (w, h) => {
            setPose(w, 'reach');
            snd.beep(1);
            good(1115, -92, 40);
            await wait(0.7);
          },
          after: async (w, h) => {
            setPose(w, 'look');
            await wait(0.25);
          },
        },
      ],
      W: { 2: ['note', -2, -140, 'انتبه|للرقم', { fs: 11.5 }] },
      F: { 0: { dx: 56, s: 'wood' }, 1: { dx: 50, s: 'card' } },
      A(g, { s, m, h }) {
        const k = ease(s),
          c = '#4C86B4';
        for (let i = 0; i < 2; i++)
          pillB(g, -52 - k * 18, -66 - i * 41, 'دواء س', '10', s > 0.5 ? '#3FA98A' : c, m > 0.4 ? '#3FA98A' : null);
        for (let i = 0; i < 2; i++)
          pillB(g, -3 + k * 24, -66 - i * 41, 'دواء س', '100', s > 0.5 ? '#D8402F' : c, m > 0.4 ? '#D8402F' : null);
        if (s > 0.4) {
          const q = out3((s - 0.4) / 0.6);
          g.save();
          g.globalAlpha = clamp(q * 2, 0, 1);
          g.translate(-1, -66);
          rr(g, -17, -9, 34, 9, 2, '#38424D');
          box(g, -3, -34 * q, 6, 28, '#59636E');
          rr(g, -13, -50 * q, 26, 18, 4, '#20242B');
          line(g, 2, `rgba(255,80,60,${0.5 + 0.5 * Math.sin(clk * 7)})`, -9, -41 * q, 9, -41 * q);
          g.restore();
        }
      },
    },
    mob: {
      k: 'crash',
      x: 1652,
      tag: [104, -70],
      at: [0, -110],
      r: 64,
      w: 10,
      who: 'karim',
      near: 'تحت علامة الصيدلية',
      cz: 1.25,
      cy: -130,
      t: 'رفوف متحركة بلا قفل',
      cue: 'تغلقها منى بالعجلة، ولا ترى من في الداخل.',
      safe: 'القفل يمنع حركة الرفوف.',
      fix: [
        ['أصلح قفل الممر', 7, 3, 'lock'],
        ['ضع وتدا في السكة', 2, 2, 'wedge'],
        ['اكتب: تأكد من الممر', 1, 1, 'note'],
      ],
      out: [
        'أدارت منى العجلة، ولم يتحرك الرف المقفل.',
        'تحرك الرف شبرا، وأوقفه الوتد.',
        'خرج كريم قبل أن يغلق الرف.',
        'أغلق الرف على كريم، وأصاب ذراعه.',
      ],
      wk: { 2: 'نظرت منى إلى الورقة، لا إلى الممر.' },
      ev: [
        async (h, d) => {
          const w = place(crew.karim, d.x + 250);
          look(d.x + 20, 1.24, -126);
          stand(d.x - 104);
          w.mood = 'focus';
          await go(w, d.x + 2, 165);
          w.layer = 'back';
          await lane(w, 2, 0.35);
          w.layer = 'back';
          w.d = -1;
          setPose(w, 'reach');
          const m = place(crew.mona, d.x + 300);
          await go(m, d.x + 142, 190);
          m.d = -1;
          setPose(m, 'reach');
          m.mood = 'focus';
          const turn = (dt, k) => {
            h.a -= dt * (2 + k * 6);
            m.q.ny.t = -6 + Math.sin(clk * 9) * 9;
            m.q.nx.t = 36 + Math.cos(clk * 9) * 5;
          };
          if (h.lv >= 2) {
            const st = h.lv === 3;
            let q = 0;
            await anim(st ? 0.5 : 0.8, (k) => {
              h.px = st ? Math.sin(k * 30) * 1.5 * (1 - k) : -15 * Math.min(1, k * 1.6);
              turn(1 / 60, 0.3);
            });
            good(st ? d.x + 62 : d.x - 34, WALK * 0.5, 42);
            setPose(m, 'shrug');
            result('mob', st ? 'strong' : 'medium');
            await wait(0.8);
            anim(0.4, (k) => (h.px *= 1 - k));
            setPose(w, 'idle');
            w.d = 1;
            await lane(w, WALK, 0.35);
            const a = m.pl;
            wait(0.5).then(() => {
              if (m.pl === a) leave(m, d.x + 360, 150);
            });
            leave(w, d.x - 330, 150);
            await wait(0.5);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x + 20 + h.px * 0.5, -110],
            rr: 66,
            word: 'اخرج!',
            f: (dt, k) => {
              h.px = -34 * k * k - 6 * k;
              turn(dt, k);
              if (Math.random() < 0.12) snd.metal();
            },
          });
          if (R === 'save') {
            setPose(m, 'shock');
            m.mood = 'shock';
            snd.brake();
            w.mood = 'shock';
            setPose(w, 'shock');
            await lane(w, WALK + 12, 0.22);
            await go(w, d.x - 86, 260);
            w.d = 1;
            setPose(w, 'shock');
            result('mob', 'save');
            await wait(0.9);
            w.mood = 'calm';
            anim(0.5, (k) => (h.px *= 1 - k * 0.3));
            setPose(m, 'idle');
            const a = m.pl;
            wait(0.4).then(() => {
              if (m.pl === a) leave(m, d.x + 360, 150);
            });
            await lane(w, WALK);
            leave(w, d.x - 330, 150);
            await wait(0.5);
          } else {
            const p0 = h.px;
            w.mood = 'shock';
            setPose(w, 'shock');
            await anim(0.14, (k) => (h.px = lerp(p0, -52, k)));
            snd.thud();
            snd.crack();
            boom(1.1);
            w.mood = 'pain';
            burst(d.x - 20, -90, 9, ['#FFD23F', '#fff'], 190, 6);
            setPose(m, 'shock');
            m.mood = 'shock';
            await wait(0.5);
            result('mob', 'hit');
            await anim(0.6, (k) => {
              h.px = lerp(-52, 0, ease(k));
              h.a += 0.05;
            });
            w.hurt = 'arm';
            w.stars = 2;
            w.stun = 0;
            w.arms = null;
            await lane(w, WALK, 0.4);
            w.d = 1;
            setPose(w, 'sling');
            m.mood = 'sad';
            await wait(1.3);
          }
        },
        {},
      ],
      W: { 2: ['note', -66, -136, 'تأكد|من الممر', { fs: 10.5, front: 1 }] },
      F: { 0: { dx: 98, p: 'reach', s: 'metal' }, 1: { dx: 20, p: 'crouch', s: 'wood' } },
      A(g, { s, m, h }) {
        box(g, -104, WALK * 0.5 - 1, 212, 4, '#8D99A6');
        box(g, -104, WALK * 0.5 - 1, 212, 1.5, '#F4F8FA');
        box(g, -38, -200, 76, 200, '#A8BAC2');
        for (let i = 0; i < 4; i++) {
          box(g, -38, -160 + i * 44, 76, 4, '#7C909A');
          GOODS.med(g, -34, -160 + i * 44, 72, 30, i);
        }
        box(g, -38, -200, 76, 200, '#0B101A38');
      },
      B(g, { s, m, h }) {
        mobU(g, -92, { t: 'أ' });
        mobU(g, 38 + h.px, { t: 'ب', a: h.a });
        if (s > 0) {
          const k = out3(s);
          g.save();
          g.globalAlpha = clamp(s * 2, 0, 1);
          rr(g, 30, WALK * 0.5 - 14 * k, 66, 12, 3, '#D8402F');
          rr(g, 52, WALK * 0.5 - 26 * k, 20, 16, 3, '#F2C119');
          g.strokeStyle = '#8D99A6';
          g.lineWidth = 3.5;
          g.beginPath();
          g.arc(62, WALK * 0.5 - 26 * k, 6.5, Math.PI, 0);
          g.stroke();
          oval(g, 65, -150, 6, 6, '#2FBF7A');
          g.restore();
        }
        if (m > 0) {
          const x = lerp(40, 14, out3(m));
          g.globalAlpha = clamp(m * 2, 0, 1);
          poly(g, '#F2C119', x, WALK * 0.5 + 2, x + 28, WALK * 0.5 + 2, x + 28, WALK * 0.5 - 20);
          poly(g, '#B98500', x + 10, WALK * 0.5, x + 25, WALK * 0.5, x + 25, WALK * 0.5 - 11);
          g.globalAlpha = 1;
        }
      },
    },
    uv: {
      k: 'burn',
      x: 1862,
      tag: [-66, -150],
      at: [-4, -96],
      r: 58,
      w: 10,
      who: 'hanaa',
      near: 'بعد الرفوف المتحركة',
      t: 'لمبة تعقيم بابها مفتوح',
      cue: 'ضوؤها البنفسجي يحرق العين والجلد في دقائق.',
      safe: 'تنطفئ اللمبة حين يفتح الباب.',
      fix: [
        ['صلها بالباب لتنطفئ حين يفتح', 6, 3, 'plug'],
        ['علق أمامها ستارة سميكة', 3, 2, 'cover'],
        ['اكتب: لا تنظر إليها', 1, 1, 'note'],
      ],
      out: [
        'فتحت هناء الباب، فانطفأت اللمبة.',
        'عملت هناء بجوار الستارة، ولم يصل إليها الضوء.',
        'أبعدت هناء وجهها عن الضوء.',
        'التهبت عينا هناء من ضوء اللمبة.',
      ],
      wk: { 2: 'الضوء لا يؤلم وقت النظر. يؤلم بعد ساعات.' },
      ev: [
        'use',
        {
          dx: 56,
          pose: 'stoop',
          px: -6,
          y: -100,
          hit: 'eye',
          rr: 62,
          T: 1.5,
          word: 'ابعدي وجهك!',
          f: (h, dt, k) => {
            h.e = k;
          },
        },
      ],
      W: { 2: ['note', 30, -214, 'لا تنظر|إليها', { fs: 11 }] },
      F: { 0: { dx: 60, p: 'reach', s: 'metal' }, 1: { dx: 60, p: 'up', s: 'card' } },
      gl: (h) =>
        h.on && h.st !== 'strong'
          ? [1856, -100, h.st === 'medium' ? 40 : 104, h.st === 'medium' ? 0.22 : 0.62 + Math.sin(clk * 20) * 0.03, '150,90,255']
          : null,
      A(g, { s, m, h }) {
        const on = h.on && s < 0.5;
        oval(g, 6, 6, 72, 6, '#0B101A44');
        rr(g, -54, -196, 100, 198, 5, '#C6D6DC');
        rr(g, -54, -196, 100, 8, 4, '#F4F8FA');
        rr(g, -46, -186, 84, 180, 3, on ? '#3B2A6E' : '#33404A');
        if (on)
          radial(g, -4, -96, 86, [
            [0, 'rgba(160,110,255,.85)'],
            [1, 'rgba(90,50,190,0)'],
          ]);
        for (const y of [-126, -66]) {
          box(g, -46, y, 84, 4, '#8D99A6');
          for (let i = 0; i < 3; i++)
            rr(g, -38 + i * 26, y - 24, 18, 24, 3, on ? ['#A98BFF', '#8F6BF0', '#B79CFF'][i] : ['#DDE9EE', '#C6D6DC', '#E9F0F4'][i]);
        }
        for (const x of [-26, 14]) {
          rr(g, x, -180, 7, 46, 3, on ? '#E9DDFF' : '#8D99A6');
          if (on) rr(g, x + 2, -178, 3, 42, 1.5, '#FFFFFF');
        }
        poly(g, '#DDE6EA', 46, -196, 82, -184, 82, 14, 46, 2);
        poly(g, '#B5C6CD', 46, -196, 51, -194, 51, 4, 46, 2);
        rr(g, 70, -98, 5, 30, 2, '#59636E');
        if (on && m < 0.5) {
          g.save();
          g.globalAlpha = 0.3 + (h.e || 0) * 0.25;
          poly(g, '#8F6BF0', 40, -184, 150, -160, 150, 30, 40, -8);
          g.restore();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          box(g, -50, -190, 92, 5, '#59636E');
          for (let i = 0; i < 8; i++) box(g, -49 + i * 11.3, -186, 11, 178 * q, i % 2 ? '#3F4A78' : '#4C5A92');
          g.restore();
        }
        if (s > 0.4) {
          rr(g, 30, -206, 18, 12, 2, '#2B323B');
          oval(g, 39, -200, 3.5, 3.5, '#5ED19A');
          line(g, 2.5, '#2B323B', 46, -200, 56, -190);
        }
      },
    },
    acid: {
      k: 'burn',
      x: 2050,
      tag: [60, -250],
      at: [0, -226],
      r: 56,
      w: 9,
      who: 'yaser',
      near: 'بعد لمبة التعقيم',
      t: 'زجاجات حمض فوق مستوى العين',
      cue: 'واحدة منها عند الحافة، وغطاؤها مرتخ.',
      safe: 'زجاجات الحمض على رف منخفض.',
      fix: [
        ['أنزلها إلى رف منخفض', 4, 3, 'down'],
        ['ضعها في صينية لها حافة', 3, 2, 'shelf'],
        ['وزع نظارات واقية', 2, 1, 'gog'],
      ],
      out: [
        'أخذ ياسر الزجاجة من رف منخفض.',
        'مالت الزجاجة، وأمسكتها حافة الصينية.',
        'ابتعد ياسر، وانكسرت الزجاجة على الأرض.',
        'وقعت الزجاجة، ووصل الحمض إلى كتف ياسر.',
      ],
      wk: { 2: 'حمت النظارة عينيه، لا كتفه.' },
      ev: [
        'drop',
        {
          ox: -46,
          oy: -206,
          wx: -24,
          w: 20,
          h: 42,
          pose: 'up',
          s: 'wood',
          tilt: 0.42,
          va: 3,
          land: 'crack',
          gone: 1,
          hurt: 'arm',
          n: 20,
          cols: ['#7A4B22', '#E9E27A', '#DDE9EE'],
          art: (g, x, y) => flaskA(g, x + 10, y),
          on: (h, w) => {},
          mid: async (w, h) => {
            await anim(0.7, (k) => (h.a = 0.42 * Math.min(1, k * 1.5)));
            snd.metal();
            good(2006, -220, 46);
            await wait(0.2);
            anim(0.5, (k) => (h.a = 0.42 * (1 - k)));
          },
        },
      ],
      W: { 2: ['gog', -70, 14] },
      F: { 0: { dx: 46, p: 'up', s: 'wood' }, 1: { dx: 46, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        box(g, -52, -206, 104, 7, '#E9F0F4');
        box(g, -52, -200, 104, 3, '#A8BAC2');
        for (const x of [-40, 36]) poly(g, '#8E9CA6', x, -197, x + 5, -197, x + 5, -176);
        const k = ease(s);
        if (s > 0 || !h.on) {
          g.save();
          g.globalAlpha = h.on ? clamp(s * 2, 0, 1) : 1;
          box(g, -50, -62, 100, 6, '#E9F0F4');
          for (const x of [-46, 40]) box(g, x, -56, 5, 58, '#A8BAC2');
          box(g, -46, -20, 92, 4, '#C6D6DC');
          g.restore();
        }
        const Y = lerp(-206, -62, k);
        if (!h.hide) {
          g.save();
          g.translate(lerp(-46, -30, k), Y);
          g.rotate(h.a);
          flaskA(g, 0, 0, -0.16 * (1 - k) * (1 - m));
          g.restore();
          if (h.on && k < 0.3 && m < 0.5) {
            const t = (clk * 0.8) % 1;
            oval(g, -58, -240 + t * t * 60, 2, 3.2, '#C9B53A');
          }
        }
        flaskA(g, 4, Y);
        flaskA(g, 34, Y, 0, '#5B6B3A');
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          poly(g, '#3FA98A', -62, -206, 56, -206, 58, -226 + (1 - q) * 14, -64, -226 + (1 - q) * 14);
          poly(g, '#66C4A8', -64, -226 + (1 - q) * 14, 58, -226 + (1 - q) * 14, 58, -222 + (1 - q) * 14, -64, -222 + (1 - q) * 14);
          g.restore();
        }
      },
    },
    steam: {
      k: 'boom',
      x: 2236,
      tag: [-78, -90],
      at: [0, -76],
      r: 66,
      w: 11,
      who: 'hasan',
      near: 'قبل باب المخزن',
      t: 'باب جهاز التعقيم غير محكم',
      cue: 'خلفه بخار مضغوط، يتسرب من حافته.',
      safe: 'الباب محكم، والضغط صفر.',
      fix: [
        ['أفرغ الضغط وغير إطار الباب', 8, 3, 'valve'],
        ['ركب صمام أمان', 4, 2, 'guard'],
        ['اكتب: افتحه ببطء', 1, 1, 'note'],
      ],
      out: [
        'فتح حسن الجهاز، وهو بارد بلا ضغط.',
        'زاد الضغط، فخرج البخار من صمام الأمان.',
        'ابتعد حسن قبل أن ينفتح الباب.',
        'انفتح الباب بقوة، ودفع البخار حسن.',
      ],
      wk: { 2: 'لمسه ببطء، فانفتح الباب وحده.' },
      ev: [
        'blast',
        {
          dx: 84,
          y: -76,
          R: 240,
          fc: '244,250,252',
          pose: 'reach',
          sm: '#F4F8FA',
          cols: ['#FFFFFF', '#DDE9EE', '#8D99A6'],
          f: (h, dt, k) => {
            if (Math.random() < dt * (10 + k * 24)) haze(2236 + 30, -70, '#F4F8FA', { w: 20, h: 60, r: 9, vx: 60, vy: -20 });
          },
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 16; i++) haze(2260, -76, '#F4F8FA', { w: 70, h: 70, r: 18, vx: 70, v: 120, vy: -40 });
          },
          mid: async (w, h) => {
            snd.spray();
            for (let i = 0; i < 12; i++) {
              haze(2196, -190, '#F4F8FA', { w: 10, h: 20, r: 10, vy: -110 });
              await wait(0.05);
            }
            good(2196, -168, 44);
            await wait(0.25);
          },
        },
      ],
      W: { 2: ['note', 0, -196, 'افتحه|ببطء', { fs: 11.5 }] },
      F: { 0: { dx: 86, p: 'pull', s: 'metal' }, 1: { dx: -40, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 0, 8, 80, 7, '#0B101A44');
        rr(g, -66, -142, 132, 140, 16, '#C9D3DA');
        rr(g, -66, -142, 132, 14, 10, '#F4F8FA');
        box(g, -66, -30, 132, 6, '#8D99A6');
        for (const x of [-52, 40]) box(g, x, -4, 12, 12, '#59636E');
        rr(g, -60, -168, 38, 22, 4, '#2B323B');
        rr(g, -56, -164, 30, 14, 2, s > 0.5 ? '#5ED19A' : '#FF8A5C');
        txt(g, s > 0.5 ? '0' : '3.2', -41, -152.5, '800 12px ' + F1, '#14181D');
        if (h.burst) {
          oval(g, 0, -76, 46, 46, '#59636E');
          oval(g, 0, -76, 40, 40, '#1D2127');
          g.save();
          g.translate(60, -70);
          g.scale(0.42, 1);
          oval(g, 0, 0, 46, 46, '#8D99A6');
          oval(g, 0, 0, 38, 38, '#B9C4CC');
          g.restore();
          for (let i = 0; i < 3; i++) {
            const t = (clk * 0.8 + i * 0.33) % 1;
            oval(g, 14 + t * 40, -76 - t * 20, 10 + t * 16, 9 + t * 12, `rgba(244,248,250,${0.5 * (1 - t)})`);
          }
          return;
        }
        oval(g, 0, -76, 48, 48, '#59636E');
        oval(g, 0, -76, 44, 44, s > 0.5 ? '#3FA98A' : '#A33A2C');
        oval(g, 0, -76, 40, 40, '#B9C4CC');
        oval(g, -8, -84, 26, 24, '#D3DCE3');
        g.save();
        g.translate(0, -76);
        g.rotate(lerp(0.35, 0, s) + (h.e || 0) * Math.sin(clk * 40) * 0.05);
        g.strokeStyle = '#2B323B';
        g.lineWidth = 5.5;
        g.beginPath();
        g.arc(0, 0, 20, 0, TAU);
        g.stroke();
        for (let i = 0; i < 4; i++) {
          g.rotate(TAU / 4);
          box(g, -2.5, 0, 5, 28, '#2B323B');
        }
        oval(g, 0, 0, 6, 6, '#F26B21');
        g.restore();
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.translate(-40, -168);
          g.scale(q, q);
          box(g, -4, -26, 8, 28, '#C9A640');
          rr(g, -10, -34, 20, 12, 3, '#D8402F');
          line(g, 4, '#C9A640', 4, -16, 18, -22);
          g.restore();
        }
        if (h.on && s < 0.5) {
          const n = 2 + (h.e || 0) * 4;
          for (let i = 0; i < n; i++) {
            const t = (clk * 1.1 + i * 0.27) % 1,
              a = -0.5 + i * 0.45;
            oval(
              g,
              Math.cos(a) * (46 + t * 34),
              -76 + Math.sin(a) * (46 + t * 30) - t * 10,
              4 + t * 9,
              4 + t * 7,
              `rgba(244,248,250,${0.75 * (1 - t)})`,
            );
          }
        }
      },
    },
  },
});
