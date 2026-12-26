/* ========== 4: مخزن الخضار ========== */
const melonA = (g, x, y, r, a = 0) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  oval(g, 0, 0, r * 1.08, r, '#2F7A38');
  g.save();
  g.beginPath();
  g.ellipse(0, 0, r * 1.08, r, 0, 0, TAU);
  g.clip();
  g.strokeStyle = '#8CC66A';
  g.lineWidth = r * 0.16;
  for (const k of [-0.62, -0.2, 0.22, 0.64]) {
    g.beginPath();
    for (let i = 0; i <= 6; i++) g.lineTo(r * k * 1.1 * Math.cos((i - 3) * 0.42) + (i % 2 ? r * 0.07 : -r * 0.07), (r * (i - 3)) / 3);
    g.stroke();
  }
  g.restore();
  oval(g, -r * 0.36, -r * 0.46, r * 0.32, r * 0.17, '#FFFFFF55', -0.5);
  oval(g, 0, -r * 0.96, r * 0.12, r * 0.1, '#5B4A1A');
  g.restore();
};
const BAN = P2('M4-6C-6 2-10 15-4 28C-1 32 4 30 4 26C0 17 2 8 9-2Z'),
  bunch = (g, x, y, s = 1) => {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    for (let i = 0; i < 4; i++) {
      g.save();
      g.translate(-13 + i * 8.5, -2 + Math.abs(i - 1.5) * 1.6);
      g.rotate((i - 1.5) * -0.13);
      g.fillStyle = i % 2 ? '#F6D93E' : '#EBC42A';
      g.fill(BAN);
      g.strokeStyle = '#A97F0E';
      g.lineWidth = 1.3;
      g.stroke(BAN);
      oval(g, 0, 28.5, 3, 2, '#5B4A1A');
      g.restore();
    }
    rr(g, -9, -14, 20, 11, 4, '#8A7228');
    rr(g, -3, -20, 8, 10, 2, '#6E5A24');
    g.restore();
  };
const sackB = (g, x, y, k = 1) => {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.fillStyle = '#C9A46A';
  g.fill(P2('M-24 0C-32-20-28-44-10-56L10-56C28-44 32-20 24 0Q0 6-24 0Z'));
  g.fillStyle = '#A8844C';
  g.fill(P2('M10-56C28-44 32-20 24 0Q16 3 8 3C18-14 18-40 4-56Z'));
  box(g, -11, -60, 22, 6, '#8A5A34');
  poly(g, '#C9A46A', -11, -60, 11, -60, 17, -72, -17, -72);
  txt(g, 'بطاطس', -1, -22, '700 13px ' + F1, '#6E4A1E');
  g.restore();
};
stage('fruit', {
  load: 'veg',
  cat: [1212, -337],
  crew: ['mona', 'reda', 'karim', 'salwa', 'saeed', 'walid', 'yaser', 'hanaa'],
  fine: [
    { at: [806, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [1366, -144], r: 32, t: 'لوحة الكهرباء مغلقة وجافة.' },
    { at: [946, -30], r: 38, t: 'أكياس على الأرض. لا يمكن أن تسقط على أحد.' },
    { at: [390, -88], r: 32, t: 'قفص فاكهة عادي، ليس فيه شيء حاد.' },
  ],
  haz: {
    tap: {
      k: 'zap',
      x: 316,
      tag: [-20, -40],
      at: [2, 18],
      r: 52,
      w: 9,
      who: 'yaser',
      near: 'بجوار حوض الغسيل',
      t: 'خرطوم يصب فوق وصلة كهرباء',
      cue: 'الوصلة على الأرض، والماء صنع حولها بركة.',
      safe: 'الأرض جافة، والوصلة معلقة على الجدار.',
      fix: [
        ['أغلق الماء وعلق الوصلة على الجدار', 8, 3, 'wall'],
        ['ضع الوصلة في علبة ضد الماء', 4, 2, 'box'],
        ['اكتب: لا تلمس الوصلة', 1, 1, 'note'],
      ],
      out: [
        'الأرض جافة، والوصلة على الجدار.',
        'الماء حول العلبة، والوصلة جافة داخلها.',
        'توقف ياسر قبل أن يدوس في الماء.',
        'داس ياسر في الماء، فصعقته الكهرباء.',
      ],
      wk: { 2: 'لم يلمسها بيده. لمست قدمه الماء.' },
      ev: [
        'walk',
        {
          p: 'veg',
          hit: 'zap',
          hx: 46,
          px: 4,
          y: 22,
          over: 1,
          f: (h, dt) => {
            if (Math.random() < dt * 12) burst(320, 20, 2, ['#CFF1FF', '#FFF6C8'], 130, 3);
          },
        },
      ],
      W: { 2: ['note', 24, -194, 'لا تلمس|الوصلة', { fs: 10 }] },
      F: { 0: { dx: 54, p: 'reach', s: 'work' }, 1: { dx: 46, p: 'crouch', s: 'wood' } },
      A(g, { s, m, h }) {
        const w = 1 - s;
        g.strokeStyle = '#2F9E68';
        g.lineWidth = 7;
        g.lineCap = 'round';
        g.beginPath();
        if (s < 0.5) {
          g.moveTo(-46, -112);
          g.bezierCurveTo(-34, -60, -52, -10, -30, 6);
          g.quadraticCurveTo(-14, 14, -2, 2);
          g.stroke();
        } else {
          for (const r of [15, 10]) {
            g.beginPath();
            g.arc(-52, -134, r, 0, TAU);
            g.stroke();
          }
        }
        if (w > 0.02) {
          g.save();
          g.globalAlpha = w;
          oval(g, 4, 38, 56, 15, '#5FA8C8AA');
          oval(g, -4, 35, 40, 9, '#A9DCF0AA');
          oval(g, 18, 40, 18, 3, '#FFFFFFAA');
          g.strokeStyle = '#BFE6F5';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(-1, 3);
          g.quadraticCurveTo(6, 8, 6, 24);
          g.stroke();
          const t = (clk * 1.4) % 1;
          g.strokeStyle = `rgba(255,255,255,${0.7 * (1 - t)})`;
          g.lineWidth = 1.6;
          g.beginPath();
          g.ellipse(8, 32, 8 + t * 30, 2 + t * 8, 0, 0, TAU);
          g.stroke();
          g.restore();
        }
        const x = lerp(14, 22, ease(s)),
          y = lerp(24, -108, ease(s));
        g.strokeStyle = '#E8772E';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(24, -150);
        if (s < 0.5) g.bezierCurveTo(30, -90, 46, -6, x + 18, y);
        else g.lineTo(x + 10, y - 6);
        g.stroke();
        rr(g, 14, -166, 20, 24, 3, '#E9E2D2');
        g.save();
        g.translate(x, y);
        if (s < 0.5) g.rotate(-0.12);
        rr(g, -20, -9, 40, 16, 4, '#20242B');
        for (const a of [-11, 1, 12]) {
          rr(g, a - 4, -6, 8, 9, 2, '#F4F1E6');
          oval(g, a, -1.5, 1.6, 1.6, '#20242B');
        }
        rr(g, -15, -20, 13, 13, 3, '#D8402F');
        g.restore();
        if (w > 0.3 && m < 0.5 && (clk * 1.7) % 1 < 0.18)
          for (let i = 0; i < 4; i++) {
            const a = Math.random() * TAU;
            line(g, 2, '#CFF1FF', x, y, x + Math.cos(a) * 17, y + Math.sin(a) * 12);
          }
        if (m > 0) {
          g.save();
          g.translate(x, y + 2);
          g.scale(out3(m), out3(m));
          rr(g, -28, -26, 56, 34, 6, '#9FD8E877');
          g.strokeStyle = '#FFC21A';
          g.lineWidth = 3.5;
          g.stroke();
          rr(g, -30, -30, 60, 8, 3, '#FFC21A');
          g.restore();
        }
      },
    },
    knife: {
      k: 'cut',
      x: 454,
      tag: [48, -128],
      at: [2, -96],
      r: 44,
      w: 8,
      who: 'salwa',
      near: 'على طاولة الفرز',
      t: 'سكين داخل صندوق خس',
      cue: 'نسيها أحدهم، ومقبضها وحده ظاهر.',
      safe: 'السكين في غمدها على الجدار.',
      fix: [
        ['أعد السكين إلى غمدها', 2, 3, 'lock'],
        ['استبدلها بسكين نصلها يرتد', 5, 2, 'guard'],
        ['وزع قفازات قماش', 2, 1, 'glove'],
      ],
      out: [
        'أدخلت سلوى يدها بين الخس بأمان.',
        'لمستها يد سلوى، فارتد النصل إلى الداخل.',
        'سحبت سلوى يدها قبل أن تصل إلى النصل.',
        'جرحت السكين كف سلوى.',
      ],
      wk: { 2: 'القفاز القماش لا يوقف النصل.' },
      ev: [
        'use',
        {
          dx: 52,
          pose: 'stoop',
          px: 4,
          y: -92,
          hit: 'cut',
          keep: 'veg',
          f: (h, dt, k, w) => {
            w.q.lean.s -= k * 0.2;
          },
        },
      ],
      W: { 2: ['glv', -70, 8] },
      F: { 0: { dx: 48, p: 'reach', s: 'card' }, 1: { dx: 48, s: 'metal' } },
      A(g, { s, m, h }) {
        for (let i = 0; i < 5; i++) {
          const x = -24 + i * 12,
            y = -94 - (i % 2) * 5;
          oval(g, x, y, 12, 10, i % 2 ? '#8CC152' : '#6FA83E');
          g.strokeStyle = '#C9E59A';
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(x, y + 7);
          g.quadraticCurveTo(x - 2, y, x - 6, y - 5);
          g.moveTo(x, y + 4);
          g.quadraticCurveTo(x + 3, y - 1, x + 7, y - 4);
          g.stroke();
        }
        const k = ease(s);
        g.save();
        g.translate(lerp(6, 34, k), lerp(-96, -152, k));
        g.rotate(lerp(0.42, Math.PI, k));
        if (m > 0 || (s > 0.5 && !h.on)) {
          rr(g, -4, -23, 8, 24, 3, m > 0 ? '#FFC21A' : '#20242B');
        } else rr(g, -4, -23, 8, 24, 3, '#20242B');
        for (const y of [-17, -8]) oval(g, 0, y, 1.3, 1.3, '#C9D0D6');
        if (s < 0.6 && m < 0.5) poly(g, '#DDE6EC', -3.5, 1, 3.5, 1, 3, 11, -3.5, 14);
        g.restore();
        if (s > 0.5) {
          const q = (s - 0.5) * 2;
          g.save();
          g.globalAlpha = q;
          rr(g, 28, -154, 12, 34, 3, '#8A5A34');
          rr(g, 28, -154, 4, 34, 2, '#B98A54');
          rr(g, 18, -158, 32, 5, 2, '#59636E');
          g.restore();
        }
        box(g, -34, -92, 68, 26, '#C69A62');
        for (let r = 0; r < 3; r++) box(g, -34, -92 + r * 9, 68, 1.8, '#8A6236');
        for (const x of [-34, 30]) box(g, x, -92, 4, 26, '#A87A45');
      },
    },
    jack: {
      k: 'trip',
      x: 640,
      tag: [-62, -28],
      at: [8, 36],
      r: 58,
      w: 8,
      who: 'saeed',
      near: 'أمام الرف الأول',
      t: 'عربة رفع يدوية وسط الممر',
      cue: 'شوكتها على الأرض بعرض الطريق.',
      safe: 'العربة واقفة بجوار الرف.',
      fix: [
        ['أعدها إلى مكانها بجوار الرف', 3, 3, 'push'],
        ['ضع حولها حاجزا', 4, 2, 'tape'],
        ['ضع مخروطا بجوارها', 1, 1, 'cone'],
      ],
      out: ['الممر خال. مر سعيد بفاكهته.', 'دار سعيد حول الحاجز.', 'توقف سعيد وشوكة العربة أمام قدمه.', 'تعثر سعيد في شوكة العربة.'],
      wk: { 2: 'دار حول المخروط، وتعثر في طرف الشوكة.' },
      ev: ['walk', { p: 'veg', hit: 'trip', hx: 70, at: 94, px: 40 }],
      W: { 1: ['tape', 10, WALK + 32, '', { w: 172, front: 1 }], 2: ['cone', -62, WALK + 30] },
      F: { 0: { dx: -62, p: 'pull', mv: -10, s: 'metal' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        const k = ease(s),
          y = lerp(WALK + 12, 8, k),
          x = lerp(0, 20, k);
        oval(g, x + 10, y + 3, 72, 6, '#0B101A44');
        poly(g, '#C9900F', x - 26, y - 7, x + 74, y - 7, x + 80, y - 2, x + 74, y, x - 26, y);
        box(g, x - 26, y - 8, 100, 3, '#FFD23F');
        for (const a of [58, -22]) oval(g, x + a, y - 1, 5, 5, '#1D2127');
        rr(g, x - 42, y - 34, 20, 34, 4, '#E3A512');
        rr(g, x - 42, y - 34, 20, 8, 3, '#FFD23F');
        oval(g, x - 36, y - 3, 7, 7, '#1D2127');
        oval(g, x - 36, y - 3, 3, 3, '#8D99A6');
        g.save();
        g.translate(x - 34, y - 30);
        g.rotate(lerp(-0.62, 0.05, k));
        line(g, 6, '#38424D', 0, 0, 0, -74);
        rr(g, -14, -88, 28, 17, 5, '#38424D');
        rr(g, -9, -84, 18, 9, 3, '#E9EEF2');
        line(g, 3, '#D8402F', -3, -72, 8, -64);
        g.restore();
      },
    },
    peel: {
      k: 'trip',
      x: 834,
      tag: [-54, 4],
      at: [0, 44],
      r: 46,
      w: 8,
      who: 'mona',
      near: 'بين الرف والأكياس',
      t: 'قشر موز على بلاط مبلول',
      cue: 'في منتصف الطريق بين الرف والباب.',
      safe: 'البلاط نظيف وجاف.',
      fix: [
        ['اكنس الأرض وجففها', 6, 3, 'mop'],
        ['حول الطريق بحاجز', 3, 2, 'tape'],
        ['ضع لافتة: أرض زلقة', 1, 1, 'sign'],
      ],
      out: ['البلاط جاف. مرت منى بقفص الفاكهة.', 'دارت منى حول الحاجز.', 'توقفت منى وقدمها فوق القشرة.', 'انزلقت منى، وتناثرت الفاكهة.'],
      wk: { 2: 'رأت اللافتة، ولم تر القشرة.' },
      ev: ['walk', { p: 'veg', hit: 'slip', hx: 32 }],
      W: { 1: ['tape', 0, WALK + 30, '', { w: 118, front: 1 }], 2: ['wet', -64, WALK + 34, 'أرض زلقة'] },
      F: { 0: { dx: 38, p: 'mop', pr: MOP, sw: -44, s: 'mop' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        if (s >= 1) return;
        g.save();
        g.globalAlpha = 1 - s;
        oval(g, 2, 46, 46, 11, '#8FB9C666');
        oval(g, -8, 43, 24, 4, '#FFFFFF55');
        for (const [x, y, q, a] of [
          [-30, 50, '#C1272D', 0.4],
          [31, 41, '#7FB23A', -0.3],
          [36, 53, '#C1272D', 0.1],
        ]) {
          oval(g, x, y, 9, 4.5, q, a);
          oval(g, x - 2, y - 1, 3, 1.3, '#FFFFFF66', a);
        }
        g.translate(0, 38);
        for (const [a, l] of [
          [2.75, 30],
          [0.3, 31],
          [1.25, 17],
          [-1.2, 13],
        ]) {
          g.save();
          g.rotate(a);
          g.fillStyle = '#E9C22A';
          g.fill(P2(`M-3-6Q${l * 0.5}-13 ${l} 0Q${l * 0.5} 4-3 6Z`));
          g.fillStyle = '#F7E9A8';
          g.fill(P2(`M0-2Q${l * 0.5}-7 ${l * 0.9} 0Q${l * 0.5} 1 0 3Z`));
          oval(g, l - 1, 0, 2.6, 2, '#5B4A1A');
          g.restore();
        }
        oval(g, 0, -3, 5, 5.5, '#C9A21E');
        box(g, -2, -13, 4, 8, '#8A7018');
        g.restore();
      },
    },
    hook: {
      k: 'fall',
      x: 1042,
      at: [0, -232],
      r: 56,
      w: 9,
      who: 'reda',
      near: 'بعد الأكياس',
      t: 'كيس بطاطس على خطاف مفتوح',
      cue: '30 كيلو فوق رؤوس العمال، والخطاف بلا قفل.',
      safe: 'الكيس على ميزان فوق الأرض.',
      fix: [
        ['أنزله على ميزان أرضي', 5, 3, 'down'],
        ['ركب خطافا له قفل', 3, 2, 'hook'],
        ['اكتب: لا تقف تحته', 1, 1, 'note'],
      ],
      out: ['مر رضا، والكيس على الأرض.', 'اهتز الكيس، وأمسكه قفل الخطاف.', 'ابتعد رضا، وسقط الكيس مكانه.', 'سقط الكيس على رضا.'],
      wk: { 2: 'كان تحت الكيس وهو يقرأ الورقة.' },
      ev: [
        'drop',
        {
          ox: 0,
          oy: -196,
          w: 52,
          h: 66,
          p: 'clip',
          s: 'metal',
          tilt: 0.16,
          va: 0.4,
          land: 'thud',
          cols: ['#C9A46A', '#A8844C', '#D9B878'],
          art: (g, x, y) => sackB(g, x + 26, y),
        },
      ],
      W: { 2: ['note', -34, -128, 'لا تقف|تحته', { fs: 10.5 }] },
      F: { 0: { dx: 48, p: 'up', s: 'metal' }, 1: { z: 128, x: 46, s: 'metal' } },
      A(g, { s, m, h }) {
        line(g, 3, '#59636E', 0, -474, 0, -330);
        g.save();
        g.translate(0, -330);
        rr(g, -5, -8, 10, 14, 3, '#38424D');
        oval(g, 0, 22, 25, 25, '#C9D0D6');
        oval(g, 0, 22, 21, 21, '#FBFAF3');
        for (let i = 0; i < 9; i++) {
          const a = -2.35 + i * 0.59;
          line(
            g,
            1.6,
            '#20242B',
            Math.cos(a - 1.57) * 16,
            22 + Math.sin(a - 1.57) * 16,
            Math.cos(a - 1.57) * 20,
            22 + Math.sin(a - 1.57) * 20,
          );
        }
        const v = s > 0.4 || h.hide ? -2.35 : 1.1;
        line(g, 2.6, '#D8402F', 0, 22, Math.cos(v - 1.57) * 15, 22 + Math.sin(v - 1.57) * 15);
        oval(g, 0, 22, 3, 3, '#20242B');
        line(g, 4, '#59636E', 0, 47, 0, 58);
        g.strokeStyle = '#59636E';
        g.lineWidth = 5;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(0, 67, 9, -1.5, 2.5);
        g.stroke();
        if (m > 0) {
          line(g, 3.5, '#FFC21A', -8, 72, lerp(-8, 3, m), lerp(76, 58, m));
        }
        g.restore();
        if (!h.hide) {
          const k = ease(s);
          g.save();
          if (s <= 0.02) {
            g.translate(0, -262);
            g.rotate(h.a);
            g.translate(0, 66);
            sackB(g, 0, 0);
          } else {
            g.translate(lerp(0, -34, 0), lerp(-196, -10, k));
            sackB(g, 0, 0);
          }
          g.restore();
        }
        if (s > 0.3) {
          g.save();
          g.globalAlpha = clamp((s - 0.3) * 2.5, 0, 1);
          oval(g, 0, 12, 46, 5, '#0B101A44');
          rr(g, -40, -9, 80, 14, 3, '#59636E');
          rr(g, -40, -9, 80, 5, 2, '#A9B3BC');
          box(g, 38, -70, 5, 66, '#59636E');
          rr(g, 28, -88, 26, 20, 3, '#20242B');
          box(g, 31, -85, 20, 10, '#8FE3C4');
          g.restore();
        }
      },
    },
    melon: {
      k: 'crash',
      x: 1186,
      tag: [-36, -94],
      at: [0, -34],
      r: 60,
      w: 8,
      who: 'karim',
      near: 'أمام الرف الثاني',
      t: 'عربة بطيخ على منحدر',
      cue: '200 كيلو بلا مكبح، وأسفلها ممر العمال.',
      safe: 'العربة على أرض مستوية، ومكبحها مشدود.',
      fix: [
        ['أنزلها إلى أرض مستوية', 5, 3, 'down'],
        ['ضع وتدا أمام عجلاتها', 2, 2, 'wedge'],
        ['اربطها بحبل رفيع', 2, 1, 'rope'],
      ],
      out: [
        'العربة على أرض مستوية، ولم تتحرك.',
        'دفعها الوزن، وأوقفها الوتد.',
        'قفز كريم، ومر البطيخ بجواره.',
        'صدمت العربة كريم، وتدحرج البطيخ.',
      ],
      wk: { 2: 'انقطع الحبل تحت هذا الوزن.' },
      ev: [
        'roll',
        {
          R: 38,
          far: 200,
          v: 190,
          acc: 170,
          pose: 'crouch',
          at: 118,
          end: 120,
          on: (h) => {
            h.burst = 1;
            for (let i = 0; i < 5; i++)
              crate(HAZ.melon.x + h.px - 20 + i * 10, -40 - i * 9, {
                w: 30,
                h: 27,
                art: (g, x, y) => melonA(g, x + 15, y - 13, 13),
                vx: 60 + i * 46,
                vy: -170 - i * 30,
                va: 4 + i,
                fl: WALK + 6 + i * 9,
              });
          },
        },
      ],
      W: {},
      F: {
        0: { dx: -58, p: 'push', mv: 60, s: 'wood', e: 'thud' },
        1: { dx: 64, p: 'crouch', s: 'wood' },
        2: { dx: -56, p: 'crouch', s: 'work' },
      },
      A(g, { s, m, h }) {
        const k = ease(s),
          px = s > 0 ? k * 96 : h.px,
          q = clamp(1 - px / 86, 0, 1),
          gy = WALK + 10,
          y = gy - 36 * q - (px < 86 ? 0 : 0),
          a = px < 86 ? 0.36 * Math.min(1, q * 4) : 0;
        poly(g, '#8A6236', -80, gy, -80, gy - 40, -44, gy - 40, 74, gy);
        poly(g, '#B98A54', -80, gy - 40, -44, gy - 40, -44, gy - 35, -80, gy - 35);
        poly(g, '#A87A45', -44, gy - 40, 74, gy, 66, gy, -44, gy - 34);
        for (const x of [-62, -30, 6]) line(g, 1.5, '#6E4A26', x, gy, x, gy - 34 + Math.max(0, (x + 44) * 0.32));
        if (h.st === 'weak') {
          const sl = h.px > 8 ? 1 : 0;
          g.strokeStyle = '#E8DDC2';
          g.lineWidth = 2.6;
          g.beginPath();
          g.moveTo(-78, gy - 44);
          g.quadraticCurveTo(-60, gy - 50 + sl * 30, sl ? -52 : -36 + px, sl ? gy - 34 : y - 22);
          g.globalAlpha = Math.max(h.k, 0.01);
          g.stroke();
          g.globalAlpha = 1;
        }
        g.save();
        g.translate(px, y);
        g.rotate(a);
        oval(g, 0, 1, 40, 4, '#0B101A33');
        box(g, -38, -22, 76, 7, '#2F6B8F');
        box(g, -38, -22, 76, 2, '#5A95B8');
        line(g, 4, '#59636E', -36, -20, -46, -82);
        for (const x of [-25, 25]) {
          oval(g, x, -8, 8, 8, '#1D2127');
          oval(g, x, -8, 3.5, 3.5, '#C9CDD0');
        }
        if (!h.burst) {
          for (const [x, z] of [
            [-24, -37],
            [1, -38],
            [26, -37],
            [-12, -61],
            [14, -61],
            [1, -83],
          ])
            melonA(g, x, z, 15);
        }
        g.restore();
        if (m > 0) poly(g, '#FFC21A', 34 + (1 - m) * 40, gy + 2, 64 + (1 - m) * 40, gy + 2, 36 + (1 - m) * 40, gy - 18);
      },
    },
    gasb: {
      k: 'gas',
      x: 1492,
      tag: [-78, -60],
      at: [0, -84],
      r: 78,
      w: 9,
      who: 'walid',
      near: 'بجوار الباب الكبير',
      cz: 1.35,
      t: 'غرفة موز بلا تهوية',
      cue: 'غاز الإنضاج يملؤها، وهواؤها قليل.',
      safe: 'المروحة تعمل، والهواء داخلها نظيف.',
      fix: [
        ['شغل مروحتها وافتح فتحاتها', 7, 3, 'fan'],
        ['ركب جهاز قياس الهواء عند الباب', 4, 2, 'alarm'],
        ['اكتب: لا تدخل', 1, 1, 'note'],
      ],
      out: ['دخل وليد، والهواء نظيف.', 'أضاء الجهاز أحمر، فلم يدخل وليد.', 'خرج وليد قبل أن يفقد وعيه.', 'دخل وليد، وسقط بعد ثوان.'],
      wk: { 2: 'دخل ليحضر صندوقا واحدا ويخرج.' },
      ev: ['gas', { in: 1, dx: 18, gy: -60, gw: 130, gh: 110, col: '#D9CF5A', n: 20, word: 'اخرج!', cx: 0 }],
      W: { 1: ['alarm', -104, -96, 'غاز'], 2: ['note', 52, -86, 'لا تدخل', { fs: 12, w: 50, h: 24 }] },
      F: { 0: { dx: 104, p: 'up', s: 'metal' }, 1: { dx: -40 } },
      A(g, { s, m, h }) {
        rr(g, -92, -208, 184, 212, 4, '#4E6B3C');
        rr(g, -92, -208, 184, 8, 3, '#76995F');
        rr(g, -82, -196, 164, 198, 2, '#1E2C1B');
        fillV(g, -82, -196, 164, 198, '#2C4026', '#1A2617');
        for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) bunch(g, -60 + i * 40, -172 + r * 54, 0.92);
        const n = 1 - s;
        if (n > 0.02) {
          g.fillStyle = `rgba(217,207,90,${0.34 * n})`;
          g.fillRect(-82, -196, 164, 198);
          for (let i = 0; i < 5; i++) {
            const t = (clk * 0.12 + i * 0.2) % 1;
            oval(g, -60 + i * 30 + Math.sin(clk * 0.7 + i * 2) * 12, -10 - t * 160, 34, 15, `rgba(233,224,120,${0.2 * n * (1 - t)})`);
          }
        }
        g.strokeStyle = '#76995F';
        g.lineWidth = 5;
        g.strokeRect(-82, -196, 164, 198);
        line(g, 5, '#76995F', 0, -196, 0, 2);
        poly(g, '#FFFFFF1C', -70, -20, -50, -20, -10, -190, -30, -190);
        for (const x of [-9, 9]) rr(g, x - 2.5, -106, 5, 34, 2, '#C9D0D6');
        rr(g, -36, -236, 72, 24, 4, '#F2C14E');
        txt(g, 'غرفة الموز', 0, -218.5, '800 15px ' + F1, '#34502A');
        g.save();
        g.translate(68, -224);
        oval(g, 0, 0, 17, 17, '#34502A');
        oval(g, 0, 0, 14, 14, '#14200F');
        g.rotate(s > 0.4 ? clk * 13 * s : 0.3);
        for (let i = 0; i < 4; i++) {
          g.rotate(TAU / 4);
          g.fillStyle = '#A9B3BC';
          g.beginPath();
          g.ellipse(7, 0, 6.5, 3, 0.5, 0, TAU);
          g.fill();
        }
        g.restore();
      },
    },
  },
});
