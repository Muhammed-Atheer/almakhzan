/* ========== 5: مخزن الأخشاب ========== */
const WD2 = ['#C69A62', '#D9B07A', '#B98A54', '#CFA26C'],
  beamEnd = (g, x, y, w, i) => {
    box(g, x, y - w, w - 1.5, w - 1.5, WD2[i % 4]);
    box(g, x, y - w, w - 1.5, 2.5, '#FFFFFF44');
    for (const r of [0.34, 0.2, 0.08]) {
      g.strokeStyle = '#8A623688';
      g.lineWidth = 1.4;
      g.beginPath();
      g.arc(x + w / 2, y - w / 2, w * r, 0, TAU);
      g.stroke();
    }
  };
const plankS = (g, x, y, w, h = 9, i = 0) => {
  box(g, x, y - h, w, h, WD2[i % 4]);
  box(g, x, y - h, w, 2.2, '#FFFFFF44');
  box(g, x, y - 1.6, w, 1.6, '#8A623699');
  for (const e of [x, x + w - 4]) box(g, e, y - h, 4, h, '#A97E4A');
};
const LONG = (a, b) => ({
  front(g, m, J) {
    plankS(g, a, J.sy - 12, b - a, 9, 1);
    oval(g, J.sx + 17, J.sy - 34 + 22, 4.5, 4.5, SKIN[m.L.s][0]);
  },
});
stage('wood', {
  load: 'box',
  cat: [1120, -291],
  crew: ['saeed', 'karim', 'jaber', 'walid', 'mona', 'yaser', 'reda', 'hanaa', 'hasan'],
  fine: [
    { at: [1350, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [890, -64], r: 36, t: 'ألواح مستقرة داخل حاملها.' },
    { at: [362, -190], r: 32, t: 'صناديق بعيدة عن الحافة.' },
  ],
  haz: {
    saw: {
      k: 'cut',
      x: 238,
      tag: [-50, -104],
      at: [0, -84],
      r: 50,
      w: 9,
      who: 'karim',
      near: 'بجوار مخرج الطوارئ',
      t: 'منشار دائري بلا غطاء',
      cue: 'نصله مكشوف، واليد تدفع الخشب نحوه.',
      safe: 'الغطاء فوق النصل، والمنشار مفصول.',
      fix: [
        ['افصله وركب غطاء النصل', 5, 3, 'cover'],
        ['ضع عصا تدفع الخشب بدل اليد', 2, 2, 'push'],
        ['اكتب: انتبه لأصابعك', 1, 1, 'note'],
      ],
      out: [
        'قطع كريم اللوح، والغطاء فوق النصل.',
        'دفع كريم الخشب بالعصا، ويده بعيدة.',
        'رفع كريم يده قبل أن تصل إلى النصل.',
        'لمس النصل طرف إصبعه.',
      ],
      wk: { 2: 'كان ينظر إلى خط القطع.' },
      ev: [
        'use',
        {
          dx: 66,
          pose: 'stoop',
          px: 2,
          y: -84,
          hit: 'cut',
          hs: 'crack',
          f: (h, dt, k) => {
            h.e = k;
            if (Math.random() < dt * 50)
              fx.push({
                k: 'bit',
                x: HAZ.saw.x + 6,
                y: -80,
                vx: -60 - Math.random() * 90,
                vy: -60 - Math.random() * 60,
                g: 520,
                r: 2.5,
                a: 0,
                va: 4,
                col: '#E3C28A',
                l: 0.4,
                L: 0.4,
              });
            if (Math.random() < 0.2) noise(0.05, 0.1, { f: 3200, q: 3 });
          },
        },
      ],
      W: { 2: ['note', -6, -138, 'انتبه|لأصابعك', { fs: 10.5 }] },
      F: { 0: { dx: 62, s: 'metal' }, 1: { dx: 62, s: 'wood' } },
      A(g, { s, m, h }) {
        oval(g, 0, 6, 60, 6, '#0B101A44');
        rr(g, -50, -56, 100, 60, 4, '#3F6B5B');
        rr(g, -50, -56, 14, 60, 4, '#5A8C78');
        box(g, -44, -4, 88, 6, '#2A4A3F');
        rr(g, 30, -44, 14, 18, 2, '#20242B');
        oval(g, 37, -38, 3, 3, '#3FBF82');
        oval(g, 37, -31, 3, 3, '#D8402F');
        rr(g, -60, -66, 120, 11, 2, '#A9B3BC');
        box(g, -60, -66, 120, 3, '#DDE6EC');
        const a = h.ev2 || clk * (s > 0.9 ? 0 : 1.2) + (h.e || 0) * clk * 14,
          R = 27;
        g.save();
        g.beginPath();
        g.rect(-40, -110, 80, 44);
        g.clip();
        g.translate(0, -68);
        g.rotate(a);
        g.fillStyle = '#C9D3DA';
        g.beginPath();
        for (let i = 0; i < 36; i++) {
          const r = i % 2 ? R : R - 4.5;
          g.lineTo(Math.cos((i * TAU) / 36) * r, Math.sin((i * TAU) / 36) * r);
        }
        g.fill();
        oval(g, 0, 0, 17, 17, '#AEBAC3');
        oval(g, 0, 0, 5, 5, '#59636E');
        for (let i = 0; i < 4; i++) {
          const b = (i * TAU) / 4;
          oval(g, Math.cos(b) * 12, Math.sin(b) * 12, 2, 2, '#7E8A96');
        }
        g.restore();
        plankS(g, 14, -66, 60, 8, 1);
        if (s > 0) {
          const k = out3(s);
          g.save();
          g.translate(0, (1 - k) * -50);
          g.globalAlpha = clamp(s * 3, 0, 1);
          g.fillStyle = '#F2B705';
          g.beginPath();
          g.moveTo(-34, -67);
          g.quadraticCurveTo(-34, -101, 0, -101);
          g.quadraticCurveTo(34, -101, 34, -67);
          g.closePath();
          g.fill();
          box(g, -34, -70, 68, 3, '#B98500');
          poly(g, '#FFFFFF44', -24, -76, -14, -94, -4, -97, -14, -76);
          g.restore();
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = m;
          g.translate(60, -70);
          g.rotate(-0.35);
          rr(g, -40, -4, 64, 8, 3, '#D8402F');
          rr(g, 16, -13, 10, 16, 3, '#D8402F');
          g.restore();
        }
      },
    },
    dustw: {
      k: 'fire',
      x: 470,
      at: [0, -26],
      r: 56,
      w: 10,
      who: 'jaber',
      near: 'تحت السطح العلوي',
      t: 'نشارة تغطي محركا ساخنا',
      cue: 'المحرك يعمل تحتها منذ ساعات.',
      safe: 'المحرك نظيف، وحوله مساحة خالية.',
      fix: [
        ['اكنس النشارة ونظف المحرك', 8, 3, 'dust'],
        ['ركب فوقه خرطوم شفط', 5, 2, 'fan'],
        ['ضع طفاية بجواره', 3, 1, 'ext'],
      ],
      out: [
        'المحرك نظيف وبارد.',
        'سحب الخرطوم النشارة قبل أن تسخن.',
        'أوقف جابر المحرك والدخان يخرج منه.',
        'اشتعلت النشارة، ووصلت النار إلى الألواح.',
      ],
      wk: { 2: 'أطفأتها الطفاية بعد أن احترق المحرك.' },
      ev: ['burn', { sx: 0, sy: -34, far: 118, p: 'tea', big: 1.15 }],
      W: { 2: ['ext', -58, 10] },
      F: { 0: { dx: 52, p: 'mop', pr: MOP, sw: -40, s: 'mop' }, 1: { dx: 50, p: 'up', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' ? [470, -24, 56, 0.42 + Math.sin(clk * 3.3) * 0.06, '255,116,40'] : null),
      A(g, { s, m, h }) {
        oval(g, 0, 6, 66, 7, '#0B101A44');
        rr(g, -34, -42, 62, 44, 8, h.burnt ? '#33302E' : '#4C7FA0');
        for (let i = 0; i < 7; i++) box(g, -28 + i * 8, -42, 3, 42, h.burnt ? '#1F1D1C' : '#386380');
        rr(g, 26, -34, 14, 28, 3, '#38424D');
        box(g, 38, -23, 16, 6, '#A9B3BC');
        rr(g, -14, -52, 26, 12, 3, '#38424D');
        const k = 1 - ease(s),
          mm = 1 - m * 0.72;
        if (k > 0 && !h.burnt) {
          g.save();
          g.translate(0, 4);
          g.scale(1, k * mm);
          g.fillStyle = '#D9B878';
          g.beginPath();
          g.moveTo(-70, 2);
          g.quadraticCurveTo(-46, -24, -26, -44);
          g.quadraticCurveTo(-6, -60, 14, -48);
          g.quadraticCurveTo(40, -30, 70, 2);
          g.fill();
          g.fillStyle = '#C09E5E';
          g.beginPath();
          g.moveTo(-8, -52);
          g.quadraticCurveTo(30, -44, 70, 2);
          g.lineTo(24, 2);
          g.quadraticCurveTo(20, -28, -8, -52);
          g.fill();
          const q = 0.5 + 0.5 * Math.sin(clk * 3);
          for (const [x, y, r] of [
            [-18, -30, 13],
            [14, -28, 11],
            [0, -42, 8],
          ])
            radial(g, x, y, r + 3, [
              [0, `rgba(255,110,40,${0.55 + 0.25 * q})`],
              [1, 'rgba(255,110,40,0)'],
            ]);
          const rn = rnd(9);
          for (let i = 0; i < 46; i++) oval(g, -60 + rn() * 120, -rn() * 22, 2, 1, rn() < 0.5 ? '#F0D9A4' : '#A07F42');
          g.restore();
          wisp(g, -8, -50 * mm, 3, 0.42, '#D9D4C6');
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          g.strokeStyle = '#59636E';
          g.lineWidth = 17;
          g.beginPath();
          g.moveTo(54, -158);
          g.quadraticCurveTo(58, -96, 14, -74);
          g.stroke();
          g.strokeStyle = '#7E8A96';
          g.lineWidth = 2;
          for (let i = 0; i < 7; i++) {
            const t = i / 7,
              x = lerp(54, 20, t * t),
              y = lerp(-154, -80, t);
            g.beginPath();
            g.moveTo(x - 8, y);
            g.lineTo(x + 8, y + 3);
            g.stroke();
          }
          poly(g, '#38424D', -6, -62, 30, -62, 24, -78, 2, -78);
          g.restore();
        }
      },
    },
    mezz: {
      k: 'fall',
      x: 620,
      at: [6, -198],
      r: 54,
      w: 10,
      who: 'saeed',
      near: 'فوق السطح العلوي',
      cz: 1.25,
      cy: -190,
      t: 'سطح علوي بلا سور',
      cue: 'يسحب سعيد الصناديق هناك ماشيا إلى الخلف.',
      safe: 'حول السطح سور كامل.',
      fix: [
        ['أنزل البضاعة إلى الأرض', 10, 3, 'down'],
        ['ركب سورا على الحافة', 5, 2, 'rail'],
        ['ارسم خطا أصفر عند الحافة', 2, 1, 'tape'],
      ],
      out: ['البضاعة على الأرض، ولا يصعد أحد.', 'لمس ظهر سعيد السور، فتوقف.', 'توقف سعيد وكعبه على الحافة.', 'خطا سعيد إلى الخلف، وسقط.'],
      wk: { 2: 'كان ظهره للخط.' },
      ev: [
        async (h, d) => {
          const top = -172,
            edge = d.x + 28;
          look(d.x - 6, 1.2, -176);
          stand(d.x - 60);
          if (h.lv === 3) {
            const w = place(crew.saeed, d.x + 290);
            await go(w, d.x + 92, 150);
            w.d = -1;
            setPose(w, 'heave');
            await wait(0.4);
            h.take = 1;
            w.prop = held('box');
            setPose(w, 'carry');
            result('mezz', 'strong');
            await wait(0.7);
            leave(w, d.x + 360, 135, 'carry');
            await wait(0.6);
            return;
          }
          const w = place(crew.saeed, d.x - 132, top, -1);
          w.layer = 'back';
          w.prop = held('box');
          w.arms = 'pull';
          w.mood = 'focus';
          h.take = 1;
          const v = h.lv ? 44 : 54;
          w.climb = (dt) => {
            w.x = w.tx += v * dt;
            w.w = 0.75;
            w.ph -= (v * dt) / 66;
          };
          if (h.lv === 2) {
            await until(() => w.x > edge - 22);
            w.climb = null;
            w.q.lean.s = 2;
            good(edge - 6, top - 40, 44);
            w.mood = 'shock';
            await wait(0.2);
            result('mezz', 'medium');
            await wait(0.8);
            w.mood = 'calm';
            w.arms = 'carry';
            go(w, d.x - 190, 110, 'carry');
            await wait(0.6);
            gone(w);
            return;
          }
          const R = await danger({ m: w, dist: () => edge + 4 - w.x, at: 88, hit: 2, p: () => [edge, top - 6], rr: 58 });
          w.climb = null;
          if (R === 'save') {
            w.mood = 'shock';
            w.q.lean.s = 4;
            setPose(w, 'halt');
            w.arms = 'pull';
            await wait(0.55);
            result('mezz', 'save');
            await wait(0.9);
            w.mood = 'calm';
            go(w, d.x - 190, 110, 'carry');
            await wait(0.7);
            gone(w);
          } else {
            w.stun = 2;
            w.arms = null;
            w.mood = 'shock';
            toss(w, 'box', { vx: -40, vy: -120, fl: top + 2 });
            w.prop = null;
            setPose(w, 'fallB');
            w.layer = 'mid';
            snd.slip();
            const x0 = w.x;
            w.rotT = -1.3;
            w.d = -1;
            await anim(0.5, (k) => {
              w.x = w.tx = x0 + k * 42;
              w.y = lerp(top, WALK - 4, k * k);
            });
            snd.thud();
            boom(1.3);
            dust(w.x + 20, WALK, 14);
            setPose(w, 'lieB');
            w.rotT = -1.5;
            w.mood = 'pain';
            w.hurt = 'leg';
            await wait(0.6);
            result('mezz', 'hit');
            sitUp(w);
            await wait(1.6);
          }
        },
        {},
      ],
      W: {},
      F: {
        0: {
          f: async (h, D) => {
            await step(av, HAZ.mezz.x + 74, 240);
            face(av, -1);
            setPose(av, 'up');
            await anim(D - 0.6, (k) => {
              h.k = k;
              if (Math.random() < 0.12) snd.wood();
            });
            snd.thud();
          },
        },
        1: {
          f: async (h, D) => {
            await step(av, HAZ.mezz.x + 52, 240);
            face(av, -1);
            av.y = 12;
            setPose(av, 'climb');
            HELP = HAZ.mezz.x + 58;
            await anim(0.6, (k) => (av.z = k * 120));
            setPose(av, 'reach');
            await anim(D - 1.3, (k) => {
              h.k = k;
              if (Math.random() < 0.16) snd.metal();
            });
            await anim(0.4, (k) => (av.z = 120 * (1 - k)));
            HELP = 0;
            av.z = 0;
            av.y = WALK;
          },
        },
        2: {
          f: async (h, D) => {
            await step(av, HAZ.mezz.x + 52, 240);
            face(av, -1);
            av.y = 12;
            setPose(av, 'climb');
            HELP = HAZ.mezz.x + 58;
            await anim(0.6, (k) => (av.z = k * 120));
            setPose(av, 'reach');
            await anim(0.5, (k) => (h.k = k));
            snd.card();
            await anim(0.4, (k) => (av.z = 120 * (1 - k)));
            HELP = 0;
            av.z = 0;
            av.y = WALK;
          },
        },
      },
      A(g, { s, m, h }) {
        const k = ease(s),
          low = h.on ? k : 0,
          B = [
            [-62, -172, 2],
            [-18, -172, 0],
          ];
        B.forEach(([x, y, c], i) => {
          if (h.take && i === 1) return;
          carton(g, lerp(x, 68 + i * 46, low), lerp(y, 8, low) - Math.sin(low * Math.PI) * 30, 42, 40, c, { up: 1 });
        });
        const r = Math.max(m, h.on ? 0 : 1);
        if (r > 0) {
          for (const x of [-292, -190, -88, 14, 24]) box(g, x, -172 - 52 * r, 5, 52 * r, '#D99500');
          for (const q of [1, 0.52]) {
            box(g, -294, -172 - 52 * q * r, 324, 5.5, '#FFC21A');
            box(g, -294, -172 - 52 * q * r, 324, 2, '#FFE27A');
          }
        }
        if (h.st === 'weak') {
          box(g, 28 - 46 * h.k, -173, 46 * h.k, 7, '#FFC21A');
          for (let i = 0; i < 4 * h.k; i++)
            poly(g, '#20242B', 26 - i * 11, -166, 20 - i * 11, -166, 24 - i * 11, -173, 30 - i * 11 > 28 ? 28 : 30 - i * 11, -173);
        }
      },
    },
    logs: {
      k: 'fall',
      x: 726,
      tag: [-46, -112],
      at: [0, -44],
      r: 56,
      w: 8,
      who: 'walid',
      near: 'بين السطح والحوامل',
      t: 'كومة خشب بلا مساند',
      cue: 'يسحب وليد دائما القطعة السفلى.',
      safe: 'الخشب داخل حامل له جوانب حديد.',
      fix: [
        ['انقله إلى حامل له جوانب', 9, 3, 'shelf'],
        ['ثبت جانبيه بأوتاد', 4, 2, 'wedge'],
        ['اكتب: اسحب من الأعلى', 1, 1, 'note'],
      ],
      out: [
        'سحب وليد قطعة، والباقي في مكانه.',
        'تحركت الكومة، وأوقفتها الأوتاد.',
        'ترك وليد القطعة قبل أن تنهار الكومة.',
        'انهارت الكومة على قدم وليد.',
      ],
      wk: { 2: 'القطعة التي يريدها كانت في الأسفل.' },
      ev: [
        'use',
        {
          dx: 76,
          pose: 'pull',
          px: 20,
          y: -30,
          hit: 'knock',
          rr: 64,
          T: 1.35,
          f: (h, dt, k) => {
            if (Math.random() < 0.1) snd.wood();
          },
          on: (h) => {
            h.burst = 1;
            snd.crash();
            for (let i = 0; i < 4; i++) dust(HAZ.logs.x + 20 + i * 16, WALK, 5);
          },
        },
      ],
      W: { 2: ['note', 0, -128, 'اسحب من|الأعلى', { fs: 10.5 }] },
      F: { 0: { dx: 66, p: 'reach', s: 'wood', r: 0.22 }, 1: { dx: 66, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, 4, 10, 62, 7, '#0B101A44');
        const R = [5, 4, 3, 2],
          W0 = 22,
          k = ease(s),
          e = h.burst ? 0 : h.e || 0;
        if (h.burst) {
          const P = [
            [-52, 8, 0.1],
            [-30, 8, 0],
            [-8, 8, 0.3],
            [14, 8, 0.1],
            [37, 18, 0.7],
            [60, 30, 0.2],
            [84, 40, 0.9],
            [30, -12, 0.4],
            [4, -13, 0.1],
            [-22, -13, 0],
            [58, 8, 0.5],
            [86, 18, 0.3],
            [108, 34, 0.6],
            [12, -34, 0.2],
          ];
          P.forEach(([x, y, a], i) => {
            g.save();
            g.translate(x, y);
            g.rotate(a);
            beamEnd(g, -11, 0, W0, i);
            g.restore();
          });
          return;
        }
        let n = 0;
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < R[r]; i++) {
            const x = (-R[r] * W0) / 2 + i * W0 + (r % 2) * 1.5,
              sh = e * (r === 0 ? (i === 4 ? 16 : 0) : r * 3.5 + i * 1.5);
            g.save();
            g.translate(x + sh + 11, 8 - r * W0 + e * (i > 2 ? 3 : 0));
            g.rotate(e * 0.05 * (r + i - 2));
            beamEnd(g, -11, 0, W0, n++);
            g.restore();
          }
        if (k > 0) {
          g.globalAlpha = clamp(k * 2, 0, 1);
          for (const x of [-64, 58]) {
            box(g, x, 8 - 104 * k, 8, 104 * k, '#4A5058');
            box(g, x, 8 - 104 * k, 3, 104 * k, '#737B85');
          }
          box(g, -66, 8, 134, 5, '#30353B');
          g.globalAlpha = 1;
        }
        if (m > 0)
          for (const d of [-1, 1]) {
            const x = d * (60 + (1 - m) * 30);
            poly(g, '#FFC21A', x, 10, x + d * 24, 10, x, -26);
            poly(g, '#B98500', x + d * 4, 8, x + d * 16, 8, x + d * 4, -12);
          }
      },
    },
    nailb: {
      k: 'cut',
      x: 934,
      at: [0, 46],
      r: 48,
      w: 8,
      who: 'hanaa',
      near: 'أمام حوامل الألواح',
      t: 'لوح بمسامير إلى أعلى',
      cue: 'سقط من صندوق، ورؤوس المسامير ظاهرة.',
      safe: 'الأرض خالية، واللوح في السلة.',
      fix: [
        ['اخلع المسامير وارفع اللوح', 3, 3, 'wrench'],
        ['اثن المسامير بالمطرقة', 2, 2, 'down'],
        ['ضع مخروطا بجواره', 1, 1, 'cone'],
      ],
      out: [
        'الأرض خالية. مرت هناء بصندوقها.',
        'داست هناء على اللوح، والمسامير مثنية.',
        'توقفت هناء وقدمها فوق المسمار.',
        'داست هناء على المسمار.',
      ],
      wk: { 2: 'الصندوق حجب عنها الأرض كلها.' },
      ev: ['walk', { p: 'box', hit: 'step', hx: 28, over: 1 }],
      W: { 2: ['cone', -62, WALK + 30] },
      F: { 0: { dx: 30, p: 'crouch', s: 'work' }, 1: { dx: 34, p: 'crouch', s: 'work', r: 0.24 } },
      A(g, { s, m, h }) {
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - s;
          g.translate(0, 46);
          g.rotate(-0.05);
          oval(g, 0, 7, 56, 5, '#0B101A44');
          poly(g, '#B98A54', -54, 0, 46, -8, 56, 2, -46, 11);
          poly(g, '#D9B07A', -54, 0, 46, -8, 48, -5, -52, 3);
          poly(g, '#8A6236', -46, 11, 56, 2, 56, 6, -46, 15);
          for (let i = 0; i < 6; i++) {
            const x = -38 + i * 16,
              y = 2 - i * 1.3;
            if (m < 0.5) {
              line(g, 3, '#8D99A6', x, y, x + 1, y - 19);
              poly(g, '#DDE6EC', x - 1, y - 17, x + 3, y - 17, x + 1.5, y - 25);
            } else {
              line(g, 3, '#8D99A6', x, y, x + 10, y - 3);
            }
          }
          g.restore();
        } else if (h.on) {
        }
        g.save();
        g.translate(66, 6);
        if (s > 0.4) {
          const q = (s - 0.4) / 0.6;
          g.globalAlpha = q;
          poly(g, '#6E7883', -17, -32, 17, -32, 14, 3, -14, 3);
          rr(g, -19, -36, 38, 6, 3, '#A9B3BC');
          g.save();
          g.translate(0, -34);
          g.rotate(-1.2);
          plankS(g, -8, 4, 46, 8, 2);
          g.restore();
        }
        g.restore();
      },
    },
    board: {
      k: 'crash',
      x: 1236,
      tag: [-44, -160],
      at: [32, -92],
      r: 54,
      w: 8,
      who: 'mona',
      near: 'عند طرف الحوامل',
      t: 'ألواح بارزة في الممر',
      cue: 'أطرافها على ارتفاع الرأس.',
      safe: 'الألواح كلها داخل الحامل.',
      fix: [
        ['ادفعها إلى الداخل واربطها', 5, 3, 'push'],
        ['غط أطرافها بإسفنج', 2, 2, 'cover'],
        ['علق عليها راية حمراء', 1, 1, 'sign'],
      ],
      out: ['مرت منى، والممر خال.', 'لمس رأسها الإسفنج، وأكملت طريقها.', 'انحنت منى قبل اللوح بلحظة.', 'اصطدم رأس منى بطرف اللوح.'],
      wk: { 2: 'كانت تقرأ قائمتها، فلم تر الراية.' },
      ev: ['walk', { p: 'clip', hit: 'bonk', hx: 86, px: 66, y: -92, over: 1, rr: 56, cx: 20 }],
      W: {},
      F: { 0: { dx: 96, p: 'push', mv: -60, s: 'wood' }, 1: { dx: 96, p: 'reach', s: 'card' }, 2: { dx: 96, p: 'reach', s: 'card' } },
      A(g, { s, m, h }) {
        const k = ease(s) * 96 + (h.hitK || 0) * Math.sin(clk * 40) * 3;
        for (let i = 0; i < 4; i++) {
          const y = -82 - i * 9.5,
            x = -70 - k + i * 5,
            w = 130 - (i % 2) * 8;
          plankS(g, x, y, w, 9, i);
          if (m > 0) rr(g, x + w - 9, y - 11, 16 * m, 13, 4, '#F26B21');
        }
        if (h.st === 'weak') {
          g.save();
          g.globalAlpha = h.k;
          poly(g, '#D8402F', 48, -82, 62, -82, 60 + Math.sin(clk * 3) * 3, -52, 46 + Math.sin(clk * 3) * 3, -54);
          g.restore();
        }
        if (s > 0.5) {
          box(g, -52, -124, 5, 46, '#F26B21');
        }
      },
    },
    turnb: {
      k: 'crash',
      x: 1490,
      at: [0, -48],
      r: 70,
      w: 8,
      who: 'reda',
      near: 'تحت اسم المخزن',
      cz: 1.3,
      t: 'لوح طوله 4 أمتار لعامل واحد',
      cue: 'حين يستدير به، يدور طرفه في الممر كله.',
      safe: 'اللوح مقطوع إلى نصفين.',
      fix: [
        ['اقطعه إلى نصفين', 6, 3, 'split'],
        ['اجعل عاملين يحملانه', 3, 2, 'two'],
        ['علق راية على طرفه', 1, 1, 'sign'],
      ],
      out: [
        'حمل ياسر نصف لوح، واستدار بسهولة.',
        'استدار العاملان معا ببطء.',
        'انحنى رضا، ومر اللوح فوق رأسه.',
        'استدار ياسر، فضرب اللوح رأس رضا.',
      ],
      wk: { 2: 'تحرك طرف اللوح أسرع من رضا.' },
      ev: [
        async (h, d) => {
          const y = place(crew.yaser, d.x - 60, WALK, -1),
            w = place(crew.reda, d.x + 260);
          h.take = 1;
          look(d.x + 34, 1.18, -118);
          stand(d.x - 150);
          const hf = h.lv === 3;
          y.prop = hf ? LONG(-26, 74) : LONG(-48, 176);
          y.arms = 'chain';
          y.mood = 'focus';
          w.prop = CLIPB;
          w.mood = 'down';
          await go(w, d.x + 92, 150, 'clip');
          if (h.lv === 2) {
            const b = place(crew.hasan, d.x - 206, WALK - 4, 1);
            b.arms = 'chain';
            await wait(0.2);
            y.tn.k = 30;
            y.d = 1;
            y.prop = LONG(-150, 40);
            b.d = 1;
            good(d.x - 60, -80, 60);
            await wait(0.7);
            result('turnb', 'medium');
            await wait(0.9);
            leave(y, d.x + 320, 120, 'chain');
            leave(b, d.x + 180, 120, 'chain');
            await wait(0.4);
            h.take = 1;
            return;
          }
          if (hf) {
            await wait(0.3);
            y.d = 1;
            await wait(0.5);
            result('turnb', 'strong');
            await wait(0.6);
            leave(y, d.x + 340, 130, 'chain');
            leave(w, d.x + 360, 130, 'clip');
            await wait(0.5);
            return;
          }
          y.tn.k = 7;
          y.tn.d = 5.2;
          y.d = 1;
          const R = await danger({ m: w, T: 1.35, p: () => [d.x - 60 + y.tn.v * 150, -84], rr: 52, word: 'انحن!' });
          y.tn.k = 300;
          y.tn.d = 26;
          if (R === 'save') {
            cut(w);
            w.arms = null;
            w.prop = null;
            setPose(w, 'duck');
            w.mood = 'shock';
            await wait(0.55);
            setPose(y, 'shock');
            y.arms = 'chain';
            result('turnb', 'save');
            await wait(0.9);
            setPose(w, 'idle');
            w.mood = 'calm';
            leave(w, d.x + 360, 160);
            y.d = -1;
            await wait(0.5);
            leave(y, d.x - 330, 120, 'chain');
          } else {
            await wait(0.1);
            await REACT.bonk(w, h, { x: d.x + 92 }, { y: -90, p: 'clip' });
            y.mood = 'shock';
            result('turnb', 'hit');
            await wait(1.6);
            gone(y);
          }
        },
        {},
      ],
      W: {},
      F: { 0: { dx: 0, p: 'stoop', s: 'wood', r: 0.3 }, 1: { dx: 120, p: 'wave', s: 'card' }, 2: { dx: 112, p: 'reach', s: 'card' } },
      A(g, { s, m, h }) {
        for (const x of [-74, 74]) {
          poly(g, '#6E4522', x - 16, 8, x - 11, 8, x + 2, -38, x - 2, -38);
          poly(g, '#6E4522', x + 16, 8, x + 11, 8, x - 2, -38, x + 2, -38);
          box(g, x - 17, -40, 34, 6, '#8A5A34');
        }
        if (h.take) return;
        const k = ease(s);
        if (s > 0) {
          plankS(g, -116 - k * 4, -40, 115, 10, 1);
          plankS(g, 1 + k * 4, -40 - k * 0, 115, 10, 1);
          poly(g, '#F4E1BE', -1 - k * 4, -50, -1 - k * 4, -40, -5 - k * 4, -45);
        } else plankS(g, -116, -40, 232, 10, 1);
        if (m > 0) {
          for (const x of [-104, 104]) {
            g.save();
            g.globalAlpha = m;
            oval(g, x, -64, 10, 10, '#2F9E68');
            g.strokeStyle = '#F4FFF8';
            g.lineWidth = 2;
            oval(g, x, -67, 2.6, 2.6, '#F4FFF8');
            g.beginPath();
            g.arc(x, -58, 4.5, Math.PI, 0);
            g.stroke();
            g.restore();
          }
        }
        if (h.st === 'weak') {
          g.globalAlpha = h.k;
          poly(g, '#D8402F', 102, -40, 116, -40, 114 + Math.sin(clk * 3) * 3, -12, 100 + Math.sin(clk * 3) * 3, -14);
          g.globalAlpha = 1;
        }
      },
    },
    glue: {
      k: 'gas',
      x: 1722,
      at: [0, -26],
      r: 54,
      w: 8,
      who: 'hasan',
      near: 'بجوار الباب الكبير',
      t: 'علب غراء مفتوحة بلا تهوية',
      cue: 'بخارها ثقيل، ولا نافذة بجوارها.',
      safe: 'العلب مغلقة وبطاقاتها ظاهرة.',
      fix: [
        ['أغلق العلب وانقلها إلى الخارج', 4, 3, 'out'],
        ['ركب مروحة شفط فوقها', 6, 2, 'fan'],
        ['وزع كمامات ورق', 1, 1, 'mask'],
      ],
      out: [
        'العلب مغلقة، والهواء نظيف.',
        'سحبت المروحة البخار، وأكمل حسن عمله.',
        'خرج حسن قبل أن يدور رأسه.',
        'دار رأس حسن، وجلس على الأرض.',
      ],
      wk: { 2: 'كمامة الورق تمنع الغبار، لا البخار.' },
      ev: [
        'gas',
        {
          dx: 30,
          pose: 'crouch',
          gy: -54,
          gw: 90,
          gh: 50,
          col: '#E3B77A',
          n: 22,
          mid: async (w, h) => {
            await go(w, HAZ.glue.x + 46, 140);
            w.d = -1;
            setPose(w, 'crouch');
            good(HAZ.glue.x, -130, 56);
            await wait(0.4);
          },
        },
      ],
      W: { 1: ['fan', 0, -132, '', { r: 26 }], 2: ['mask', -86, 8] },
      F: { 0: { dx: 46, p: 'crouch', s: 'metal' } },
      A(g, { s, m, h }) {
        const C = [
            ['#E9EEF2', '#3B7F5B'],
            ['#E9EEF2', '#C8502F'],
            ['#E9EEF2', '#2F6B8F'],
            ['#E9EEF2', '#C8502F'],
          ],
          P = [
            [-38, 8],
            [-4, 8],
            [30, 8],
            [12, -28],
          ];
        P.forEach(([x, y], i) => {
          oval(g, x, y, 17, 4, '#0B101A44');
          poly(g, '#C9D0D6', x - 15, y - 32, x + 15, y - 32, x + 14, y, x - 14, y);
          box(g, x - 14.5, y - 24, 29, 14, C[i][1]);
          box(g, x - 14.5, y - 22, 29, 2, '#FFFFFF55');
          const op = 1 - clamp(s * 1.5 - i * 0.12, 0, 1);
          if (op > 0.4) {
            oval(g, x, y - 32, 15, 4.5, '#8D99A6');
            oval(g, x, y - 32, 13, 3.5, '#D98F3A');
            oval(g, x - 3, y - 33, 5, 1.2, '#FFE0A8');
          } else {
            rr(g, x - 16, y - 36, 32, 6, 2, '#A9B3BC');
            box(g, x - 16, y - 36, 32, 2, '#DDE6EC');
          }
        });
        if (s < 0.5) {
          poly(g, '#C9D0D6', -70, 8, -58, 8, -60, 4, -72, 4);
          oval(g, -66, 9, 14, 3, '#A9B3BC');
          wisp(g, -38, -28, 3, 0.5, '#F0CF96');
          wisp(g, 8, -64, 3, 0.5, '#F0CF96');
          wisp(g, 32, -28, 2, 0.4, '#F0CF96');
        }
      },
    },
  },
});
