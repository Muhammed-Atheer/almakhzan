/* ========== 7: المخزن المبرد ========== */
const spike = (g, x, y, w, h) => {
  poly(g, '#CDEBF7', x - w / 2, y, x + w / 2, y, x + w * 0.08, y + h);
  poly(g, '#FFFFFF', x - w / 2, y, x - w * 0.12, y, x + w * 0.04, y + h * 0.86);
  poly(g, '#9CCFE4', x + w * 0.22, y, x + w / 2, y, x + w * 0.08, y + h);
};
const icyCl = (g) => {
  for (const [x, w, h] of [
    [-34, 17, 54],
    [-16, 20, 78],
    [6, 24, 98],
    [27, 18, 70],
    [42, 13, 44],
  ])
    spike(g, x, 0, w, h);
  rr(g, -46, -8, 96, 13, 6, '#E9F6FB');
};
stage('cold', {
  load: 'fish',
  lamps: [180, 790, 1110, 1500, 1990],
  wear: 'cold',
  cat: [2262, 20],
  crew: ['reda', 'saeed', 'salwa', 'yaser', 'mona', 'walid', 'hasan', 'karim', 'jaber'],
  glow: [[783, -242, 40, 0.4, '111,224,255']],
  fine: [
    { at: [449, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [783, -150], r: 32, t: 'خرطوم الحريق ملفوف وجاهز.' },
    { at: [783, -242], r: 32, t: 'الحرارة 18 تحت الصفر. هذا هو المطلوب.' },
    { at: [600, -140], r: 36, t: 'صناديق السمك مستقرة داخل الرف.' },
  ],
  haz: {
    lockin: {
      k: 'cold',
      x: 320,
      tag: [96, -70],
      at: [-56, -120],
      r: 62,
      w: 10,
      who: 'reda',
      near: 'عند غرفة التجميد',
      cx: 40,
      cz: 1.35,
      t: 'باب تجميد لا يفتح من الداخل',
      cue: 'إذا أغلق على عامل فلن يخرج، ولن يسمعه أحد.',
      safe: 'للباب مقبض يفتحه من الداخل.',
      fix: [
        ['ركب مقبضا من الداخل', 9, 3, 'door'],
        ['ركب زر إنذار في الداخل', 4, 2, 'alarm'],
        ['اكتب: لا تغلق الباب', 1, 1, 'note'],
      ],
      out: [
        'أغلق الباب، ففتحه رضا من الداخل.',
        'أغلق الباب، فضغط رضا زر الإنذار.',
        'وضع رضا قدمه قبل أن يغلق الباب.',
        'أغلق الباب على رضا، وظل يطرق دقائق.',
      ],
      wk: { 2: 'أغلقه تيار الهواء، لا إنسان.' },
      ev: [
        async (h, d) => {
          const w = place(crew.reda, d.x + 250);
          look(d.x + 8, 1.3, -118);
          stand(d.x - 30);
          w.mood = 'focus';
          await go(w, d.x + 16, 150);
          w.layer = 'back';
          await lane(w, 2, 0.4);
          w.layer = 'back';
          w.d = -1;
          setPose(w, 'reach');
          const shut1 = async (a, b, t) => {
              await anim(t, (k) => (h.a = lerp(a, b, k * k)));
              if (b >= 1) {
                snd.thud();
                shake(0.5);
              }
            },
            cold = () => {
              h.tk = (dt) => {
                if (Math.random() < dt * 9) haze(d.x + (Math.random() - 0.5) * 120, -6, '#F4FBFF', { w: 20, h: 8, r: 12, vy: -8 });
              };
            };
          cold();
          await wait(0.3);
          if (h.lv >= 2) {
            await shut1(0, 1, 0.8);
            await wait(0.35);
            if (h.lv === 3) {
              snd.metal();
              await anim(0.5, (k) => (h.a = 1 - ease(k)));
            } else {
              snd.beep(2);
              good(d.x + 100, -150, 46);
              const b = place(crew.hasan, d.x + 300);
              await go(b, d.x + 104, 260);
              b.d = -1;
              setPose(b, 'pull');
              await anim(0.5, (k) => (h.a = 1 - ease(k)));
              const q = b.pl;
              wait(1).then(() => {
                if (b.pl === q) leave(b, d.x + 340, 150);
              });
            }
            w.d = 1;
            setPose(w, h.lv === 3 ? 'thumb' : 'idle');
            result('lockin', h.lv === 3 ? 'strong' : 'medium');
            await wait(0.8);
            h.tk = null;
            setPose(w, 'idle');
            await lane(w, WALK, 0.35);
            leave(w, d.x + 340, 150);
            await wait(0.3);
            return;
          }
          const R = await danger({
            m: w,
            T: 1.5,
            p: () => [d.x - 60 + h.a * 60, -120],
            rr: 70,
            word: 'الباب!',
            f: (dt, k) => {
              h.a = 0.9 * k * k;
              if (Math.random() < 0.04) snd.metal();
            },
          });
          if (R === 'save') {
            w.mood = 'shock';
            w.d = -1;
            setPose(w, 'halt');
            const a0 = h.a;
            await anim(0.18, (k) => (h.a = lerp(a0, 0.74, k)));
            snd.wood();
            shake(0.3);
            result('lockin', 'save');
            await wait(0.6);
            await anim(0.5, (k) => (h.a = lerp(0.74, 0, ease(k))));
            w.mood = 'calm';
            h.tk = null;
            await lane(w, WALK, 0.35);
            leave(w, d.x + 340, 190);
            await wait(0.6);
          } else {
            await shut1(h.a, 1, 0.12);
            w.mood = 'shock';
            w.hurt = 'sick';
            h.ice = 1;
            for (let i = 0; i < 4; i++) {
              await wait(0.24);
              snd.wood();
              shake(0.22);
              h.kn = 1;
              anim(0.12, (k) => (h.kn = 1 - k));
            }
            result('lockin', 'hit');
            await wait(0.7);
            const b = place(crew.hasan, d.x + 300);
            await go(b, d.x + 104, 290);
            b.d = -1;
            setPose(b, 'pull');
            snd.metal();
            await anim(0.4, (k) => (h.a = 1 - ease(k)));
            w.mood = 'sad';
            w.d = 1;
            setPose(w, 'cough');
            w.climb = () => {
              w.x = w.tx = d.x + 16 + Math.sin(clk * 46) * 1.6;
            };
            await wait(1.1);
            w.climb = null;
            h.tk = null;
            await wait(0.2);
            gone(b);
          }
        },
        {},
      ],
      W: { 1: ['alarm', 100, -150, 'إنذار'], 2: ['note', 94, -152, 'لا تغلق|الباب', { fs: 11 }] },
      F: { 0: { dx: -66, p: 'reach', s: 'metal' }, 1: { dx: 40 }, 2: { dx: 36 } },
      gl: () => [320, -120, 70, 0.2, '150,214,240'],
      A(g, { s, m, h }) {
        fillV(g, -78, -238, 156, 226, '#12303F', '#2A5A70');
        for (const y of [-168, -104]) box(g, -70, y, 140, 6, '#5C8AA0');
        for (let i = 0; i < 4; i++) {
          foam(g, -66 + i * 34, -168, 31, 28, i % 2 ? '#3E9BD6' : '#D86A4A');
          foam(g, -66 + i * 34, -104, 31, 30, i % 2 ? '#D86A4A' : '#3FA98A');
        }
        for (let i = 0; i < 9; i++) poly(g, '#DFF3FB', -76 + i * 17, -238, -68 + i * 17, -238, -72 + i * 17, -222 + ((i * 7) % 5) * 4);
        radial(g, 0, -20, 90, [
          [0, 'rgba(233,246,251,.45)'],
          [1, 'rgba(233,246,251,0)'],
        ]);
        box(g, -78, -16, 156, 6, '#C9DBE6');
      },
      B(g, { s, m, h }) {
        const a = h.a,
          H = -78,
          w1 = lerp(-58, 156, smooth(a)),
          dy = lerp(18, 0, a),
          P = (u, v) => [H + w1 * u, lerp(-238, -12, v) + (v > 0.5 ? 1 : -0.4) * dy * u];
        poly(g, '#B9CBD6', ...P(0, 0), ...P(1, 0), ...P(1, 1), ...P(0, 1));
        g.strokeStyle = '#8FA6B5';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(...P(0, 0));
        for (const q of [P(1, 0), P(1, 1), P(0, 1), P(0, 0)]) g.lineTo(...q);
        g.stroke();
        if (a < 0.6) {
          poly(g, '#DCE8EE', ...P(0.12, 0.05), ...P(0.88, 0.05), ...P(0.88, 0.95), ...P(0.12, 0.95));
          const [x, y] = P(0.62, 0.52);
          if (s > 0.05) {
            g.globalAlpha = clamp(s * 2, 0, 1);
            line(g, 6, '#FFC21A', ...P(0.62, 0.42), ...P(0.62, 0.62));
            g.globalAlpha = 1;
          } else {
            poly(g, '#8FA6B5', ...P(0.48, 0.44), ...P(0.78, 0.44), ...P(0.78, 0.6), ...P(0.48, 0.6));
            oval(g, ...P(0.63, 0.475), 2, 2.6, '#20303B');
            oval(g, ...P(0.63, 0.565), 2, 2.6, '#20303B');
          }
        } else {
          rr(g, -38, -206, 76, 58, 8, '#28485C');
          rr(g, -33, -201, 66, 48, 6, '#7FC0DE');
          if (h.ice) {
            const k = h.kn || 0;
            oval(g, 4 + k * 3, -176, 13, 14, '#D9A67C');
            rr(g, -12 + k * 2, -194, 30, 9, 4, '#C8452F');
            oval(g, 20 + k * 5, -168, 6, 8, '#2B3340');
          }
          for (const [x, y, r] of [
            [-28, -196, 24],
            [30, -158, 26],
            [28, -198, 18],
          ])
            frost(g, x, y, r, 0.8);
          rr(g, -66, -122, 12, 62, 5, '#5C7485');
          box(g, -78, -24, 156, 12, '#2F7FB5');
        }
      },
    },
    ice: {
      k: 'trip',
      x: 622,
      at: [0, 44],
      r: 56,
      w: 9,
      who: 'saeed',
      near: 'أمام الرف الأول',
      t: 'جليد تحت وحدة التبريد',
      cue: 'ينزل ماؤها على الأرض، ويتجمد كل ليلة.',
      safe: 'الماء ينزل في أنبوبه، والأرض جافة.',
      fix: [
        ['أصلح التصريف واكسر الجليد', 9, 3, 'wrench'],
        ['انثر ملحا وافرش مشاية', 4, 2, 'mat'],
        ['ضع لافتة: أرض زلقة', 1, 1, 'sign'],
      ],
      out: ['الأرض جافة. مر سعيد بصندوق السمك.', 'ثبتت قدم سعيد على المشاية.', 'توقف سعيد على حافة الجليد.', 'انزلق سعيد، وطار السمك.'],
      wk: { 2: 'الجليد شفاف، فظن أن اللافتة قديمة.' },
      ev: ['walk', { p: 'fish', hit: 'slip', hx: 44, over: 1 }],
      W: { 1: ['mat', 0, 46, '', { w: 136 }], 2: ['wet', -74, WALK + 32, 'أرض زلقة'] },
      F: { 0: { dx: 54, p: 'crouch', s: 'work', r: 0.24 } },
      A(g, { s, m, h }) {
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - s;
          g.fillStyle = '#CDEBF7';
          g.fill(P2('M-64 46C-70 32-40 26-18 28C0 20 34 24 48 32C74 34 68 54 40 58C16 68-12 60-32 62C-54 62-62 56-64 46Z'));
          g.fillStyle = '#EAF7FC';
          g.fill(P2('M-48 42C-36 32-10 34 0 32C18 28 38 34 42 40C24 46-2 40-18 46C-32 50-46 48-48 42Z'));
          for (const p of [
            [-30, 52, -12, 44],
            [10, 54, 30, 42],
            [-4, 38, 14, 48],
          ])
            line(g, 1.6, '#9CCFE4', ...p);
          oval(g, -20, 38, 14, 2, '#FFFFFF');
          oval(g, 26, 46, 10, 1.6, '#FFFFFF');
          const t = (clk * 0.8) % 1;
          oval(g, 4, lerp(-376, 36, t * t), 2.4, 4, '#CDEBF7');
          g.restore();
        }
        if (s > 0.2) {
          g.save();
          g.globalAlpha = clamp((s - 0.2) * 2, 0, 1);
          line(g, 7, '#E9F1F5', 96, -384, 96, -4);
          line(g, 2, '#B4C6D1', 99, -384, 99, -4);
          for (const y of [-300, -180, -60]) box(g, 90, y, 12, 5, '#5C7485');
          rr(g, 84, -8, 24, 12, 2, '#5C7485');
          g.restore();
        }
      },
    },
    rolls: {
      k: 'fall',
      x: 944,
      tag: [-68, -70],
      at: [0, -50],
      r: 62,
      w: 9,
      who: 'salwa',
      near: 'أمام الرف الثاني',
      t: 'درج متحرك لا تقف عجلاته',
      cue: 'مكبحه متجمد، وتصعد عليه سلوى كل يوم.',
      safe: 'مكبح الدرج يعمل، والدرج ثابت.',
      fix: [
        ['أذب ثلج المكبح وأصلحه', 6, 3, 'wrench'],
        ['اربطه بالرف بحبل', 3, 2, 'rope'],
        ['اطلب من زميل أن يمسكه', 1, 1, 'two'],
      ],
      out: ['صعدت سلوى، والدرج لم يتحرك.', 'تحرك الدرج قليلا، وشده الحبل.', 'نزلت سلوى قبل أن يبتعد الدرج.', 'ابتعد الدرج، وسقطت سلوى.'],
      wk: { 2: 'ذهب الزميل ليرد على هاتفه.' },
      ev: ['stand', { z: 98, x0: -18, ut: 1.05, p: 'fish', y: -8, yy: 18, far: 120, zm: 1.16, cy: -150 }],
      W: { 1: ['strap', 0, 0, '', { p: [-46, -92, -74, -116, -74, -128], lw: 4 }] },
      F: { 0: { dx: 54, p: 'crouch', s: 'work' }, 1: { dx: -70, p: 'up', s: 'card' }, 2: { dx: 76, p: 'wave', s: 'card' } },
      A(g, { s, m, h }) {
        g.save();
        g.translate(h.px, 16);
        g.rotate(h.a * 0.5);
        oval(g, 0, 3, 62, 6, '#0B101A44');
        const S = [
          [44, -20],
          [24, -40],
          [4, -60],
          [-16, -80],
        ];
        poly(g, '#8C5A1A', -50, -6, 46, -6, 46, -20, -14, -98, -50, -98);
        poly(g, '#2B4A5A', -44, -10, 34, -10, -16, -78, -44, -78);
        for (let i = 0; i < 5; i++) {
          const x = 40 - i * 20,
            y = -18 - i * 20;
          box(g, x - 24, y, 30, 6, '#FFC21A');
          box(g, x - 24, y, 30, 2, '#FFE27A');
        }
        line(g, 5, '#E3B62B', -50, -6, -50, -98);
        for (const x of [-52]) {
          line(g, 4, '#FFC21A', x, -98, x, -146);
          line(g, 4, '#FFC21A', x, -146, -20, -146, 46, -70);
          line(g, 3, '#FFC21A', -18, -98, -18, -146);
          line(g, 3, '#FFC21A', 20, -60, 20, -98);
        }
        for (const x of [-42, 36]) {
          oval(g, x, -1, 8, 8, '#1D2127');
          oval(g, x, -1, 3.5, 3.5, '#8D99A6');
        }
        if (s < 0.6) {
          g.fillStyle = '#DFF3FBEE';
          g.fill(P2('M24-16C22-8 24 4 32 6C42 8 48 0 47-8C44-16 32-20 24-16Z'));
          poly(g, '#FFFFFF', 28, 4, 32, 4, 30, 12);
        } else {
          line(g, 4, '#D8402F', 46, -8, 58, -14);
          oval(g, 58, -14, 4, 4, '#D8402F');
        }
        g.restore();
        if (h.st === 'weak') {
          g.save();
          g.globalAlpha = h.k * (h.e ? 0 : 1);
          g.restore();
        }
      },
    },
    batt: {
      k: 'boom',
      x: 1156,
      tag: [-70, -90],
      at: [0, -60],
      r: 70,
      w: 9,
      who: 'yaser',
      near: 'بعد الرف الثاني',
      cz: 1.35,
      t: 'بطارية تشحن في ركن مغلق',
      cue: 'يخرج منها غاز تشعله شرارة واحدة.',
      safe: 'ركن الشحن مفتوح، وفيه فتحات هواء.',
      fix: [
        ['افتح الركن وانقل الشحن خارجه', 8, 3, 'out'],
        ['ركب مروحة شفط فوقها', 5, 2, 'fan'],
        ['اكتب: ممنوع اللهب', 1, 1, 'note'],
      ],
      out: [
        'المكان مفتوح. فصل ياسر البطارية بأمان.',
        'سحبت المروحة الغاز، وفصل ياسر البطارية.',
        'ابتعد ياسر، وانفجر الغاز بعيدا عنه.',
        'خرجت شرارة من السلك، فانفجر الغاز.',
      ],
      wk: { 2: 'لم يشعل أحد نارا. شرارة السلك تكفي.' },
      ev: [
        'blast',
        {
          dx: 64,
          y: -60,
          R: 280,
          pose: 'crouch',
          f: (h, dt) => {
            if (Math.random() < dt * 20) haze(1156, -90, '#E9F29A', { w: 90, h: 70, r: 13, l: 0.8 });
            if (Math.random() < dt * 10) burst(1170, -40, 2, ['#CFF1FF', '#FFF6C8'], 120, 3);
          },
        },
      ],
      W: { 1: ['fan', 0, -160, '', { r: 22 }], 2: ['note', -34, -94, 'ممنوع|اللهب', { fs: 11 }] },
      F: { 0: { dx: 76, p: 'push', mv: 14, s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' ? [1156, -84, 56, 0.3 + Math.sin(clk * 2) * 0.05, '220,235,110'] : null),
      A(g, { s, m, h }) {
        oval(g, 0, 6, 72, 6, '#0B101A44');
        const q = 1 - ease(s);
        if (q > 0) {
          g.save();
          g.globalAlpha = q;
          rr(g, -66, -142, 132, 146, 3, '#4E5F6B');
          box(g, -58, -134, 116, 138, '#22303A');
          g.restore();
        }
        if (s > 0) {
          g.save();
          g.globalAlpha = s;
          for (const x of [-64, 58]) box(g, x, -142, 6, 146, '#7E9BAD');
          box(g, -66, -146, 132, 7, '#7E9BAD');
          for (let i = 0; i < 4; i++) box(g, -54, -132 + i * 9, 108, 4, '#A9C2D0');
          g.restore();
        }
        if (q > 0.1 && !h.burst)
          for (let i = 0; i < 7; i++) {
            const t = (clk * 0.35 + i * 0.143) % 1;
            oval(
              g,
              -36 + i * 12 + Math.sin(clk * 1.7 + i) * 5,
              -54 - t * 70,
              4 + t * 9,
              4 + t * 8,
              `rgba(226,240,120,${0.42 * q * (1 - t) * (1 - m * 0.6)})`,
            );
          }
        rr(g, -44, -46, 74, 50, 4, h.burst ? '#2B2522' : '#2F6B8F');
        rr(g, -44, -46, 74, 10, 4, h.burst ? '#443A35' : '#5A95B8');
        for (let i = 0; i < 4; i++) {
          rr(g, -38 + i * 17, -52, 12, 8, 2, '#20242B');
          oval(g, -32 + i * 17, -53, 3, 2, '#FFC21A');
        }
        txt(g, '48 فولت', -7, -16, '700 12px ' + F1, '#EAF4FA');
        rr(g, 36, -88, 24, 40, 3, '#E9EEF2');
        box(g, 40, -84, 16, 10, '#5ED19A');
        line(g, 3.5, '#D8402F', 42, -48, 38, -20, 20, -50);
        line(g, 3.5, '#20242B', 52, -48, 50, -12, -24, -52);
      },
    },
    icicle: {
      k: 'fall',
      x: 1290,
      at: [0, -338],
      r: 58,
      w: 9,
      who: 'mona',
      near: 'تحت اسم المخزن',
      t: 'كتل ثلج مدلاة فوق الممر',
      cue: 'بعضها أثقل من 5 كيلو، وأطرافها حادة.',
      safe: 'وحدة التبريد نظيفة من الثلج.',
      fix: [
        ['أزل الثلج وأصلح العزل', 8, 3, 'dust'],
        ['أغلق الممر تحتها بحاجز', 3, 2, 'tape'],
        ['وزع الخوذ على العمال', 2, 1, 'helmet'],
      ],
      out: [
        'مرت منى، ولا ثلج فوقها.',
        'دارت منى حول الحاجز، وسقط الثلج وحده.',
        'ابتعدت منى، وتحطم الثلج مكانها.',
        'سقطت كتلة ثلج على منى.',
      ],
      wk: { 2: 'خففت الخوذة الضربة، وسقط الثلج عليها.' },
      ev: [
        'drop',
        {
          ox: 2,
          oy: -284,
          w: 84,
          h: 92,
          p: 'fish',
          s: 'crack',
          tilt: 0.05,
          va: 0.2,
          gone: 1,
          n: 26,
          cols: ['#DFF3FB', '#CDEBF7', '#FFFFFF'],
          art: (g, x, y) => {
            g.save();
            g.translate(x + 42, y - 92);
            icyCl(g);
            g.restore();
          },
          mid: async (w, h) => {
            await lane(w, 94);
            go(w, 1160, 150, 'carry');
            await wait(0.35);
            h.hide = 1;
            crate(1292, -284, {
              vx: 0,
              vy: 10,
              va: 0.2,
              w: 84,
              h: 92,
              fl: WALK,
              art: (g, x, y) => {
                g.save();
                g.translate(x + 42, y - 92);
                icyCl(g);
                g.restore();
              },
              on: (p) => {
                snd.crash();
                boom(0.7);
                burst(p.x, WALK - 10, 22, ['#DFF3FB', '#FFFFFF'], 240, 7);
                p.w = 0;
              },
            });
            await wait(0.75);
          },
        },
      ],
      W: { 1: ['tape', 0, WALK + 22, '', { w: 150, front: 1 }], 2: ['helm', -92, WALK + 26] },
      F: { 0: { z: 206, x: 50, s: 'crack', r: 0.1 }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        if (h.hide || s >= 1) return;
        g.save();
        g.translate(0, -380);
        g.scale(1, 1 - ease(s) * 0.999);
        g.rotate(h.a);
        icyCl(g);
        const t = (clk * 0.6) % 1;
        if (s <= 0) oval(g, 6, 100 + t * t * 300, 2, 3.5, '#DFF3FB');
        g.restore();
      },
    },
    amm: {
      k: 'gas',
      x: 1590,
      tag: [52, -60],
      at: [0, -132],
      r: 56,
      w: 10,
      who: 'walid',
      near: 'عند مواسير التبريد',
      t: 'غاز تبريد يتسرب من صمام',
      cue: 'رائحته حادة، وحول الصمام ثلج أصفر.',
      safe: 'الصمام محكم، ولا ثلج حوله.',
      fix: [
        ['أغلق الخط وغير الصمام', 8, 3, 'valve'],
        ['ركب جهاز كشف الغاز', 4, 2, 'alarm'],
        ['وزع كمامات قماش', 2, 1, 'mask'],
      ],
      out: ['الخط مغلق، والهواء نظيف.', 'أضاء الجهاز، فابتعد وليد في ثوان.', 'خرج وليد، وعيناه تدمعان.', 'دخل وليد في الغاز، وسقط.'],
      wk: { 2: 'كمامة القماش لا توقف الغاز.' },
      ev: ['gas', { dx: 24, gy: -120, gw: 100, gh: 70, col: '#E6EDA0', n: 30, vy: 10 }],
      W: { 1: ['alarm', 60, -168, 'غاز'], 2: ['mask', -70, 8] },
      F: { 0: { dx: 48, p: 'reach', s: 'metal' } },
      A(g, { s, m, h }) {
        for (const x of [-16, 16]) {
          box(g, x - 7, -474, 14, 480, '#C9DBE6');
          box(g, x - 7, -474, 4, 480, '#FFFFFF');
          box(g, x + 4, -474, 3, 480, '#8FA6B5');
        }
        for (const y of [-380, -250, -36]) for (const x of [-16, 16]) box(g, x - 10, y, 20, 8, '#5C7485');
        rr(g, -28, -148, 56, 26, 4, '#5C7485');
        rr(g, -28, -148, 56, 8, 3, '#8FA6B5');
        g.save();
        g.translate(0, -154);
        g.rotate(lerp(0, 1.57, ease(s)));
        g.strokeStyle = '#D8402F';
        g.lineWidth = 6;
        g.beginPath();
        g.arc(0, 0, 17, 0, TAU);
        g.stroke();
        line(g, 4, '#D8402F', -17, 0, 17, 0);
        line(g, 4, '#D8402F', 0, -17, 0, 17);
        g.restore();
        oval(g, 0, -154, 5, 5, '#59636E');
        if (s < 1) {
          g.save();
          g.globalAlpha = 1 - s;
          for (const [x, y, r] of [
            [-24, -128, 13],
            [-10, -120, 15],
            [8, -122, 14],
            [24, -130, 12],
            [0, -134, 12],
          ])
            oval(g, x, y, r, r * 0.8, '#F2F0B8');
          for (const [x, y, r] of [
            [-20, -132, 7],
            [6, -127, 8],
            [22, -134, 6],
          ])
            oval(g, x, y, r, r * 0.7, '#FFFFFF');
          for (let i = 0; i < 6; i++) {
            const t = (clk * 0.9 + i * 0.167) % 1;
            oval(g, -26 - t * 62, -122 + Math.sin(i * 2.3) * 8 + t * 22, 4 + t * 15, 3 + t * 10, `rgba(238,242,170,${0.5 * (1 - t)})`);
          }
          g.restore();
        }
      },
    },
    panel: {
      k: 'zap',
      x: 1748,
      tag: [52, -70],
      at: [0, -140],
      r: 52,
      w: 9,
      who: 'hasan',
      near: 'تحت آخر وحدة تبريد',
      t: 'لوحة كهرباء يقطر عليها الماء',
      cue: 'يذوب الثلج فوقها، وبابها مفتوح.',
      safe: 'اللوحة مغلقة وجافة.',
      fix: [
        ['حول الماء بعيدا وأغلق اللوحة', 7, 3, 'water'],
        ['ركب فوقها غطاء يمنع الماء', 3, 2, 'cover'],
        ['اكتب: خطر كهرباء', 1, 1, 'note'],
      ],
      out: [
        'اللوحة جافة، وضغط حسن الزر بأمان.',
        'نزل الماء على الغطاء، لا على اللوحة.',
        'سحب حسن يده قبل أن يلمس الزر.',
        'لمس حسن الزر المبلل، فصعقته الكهرباء.',
      ],
      wk: { 2: 'كان لا بد أن يضغط الزر ليعمل.' },
      ev: [
        'use',
        {
          dx: 56,
          pose: 'reach',
          px: 8,
          y: -126,
          hit: 'zap',
          f: (h, dt) => {
            if (Math.random() < dt * 16) {
              burst(1752, -130, 2, ['#CFF1FF', '#FFF6C8'], 150, 3);
              snd.spark();
            }
          },
        },
      ],
      W: { 2: ['note', 0, -214, 'خطر|كهرباء', { fs: 11, bg: '#FFC21A' }] },
      F: { 0: { dx: 54, p: 'up', s: 'metal' }, 1: { dx: 52, p: 'up', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' && (clk * 1.3) % 1 < 0.25 ? [1748, -136, 46, 0.5, '160,220,255'] : null),
      A(g, { s, m, h }) {
        line(g, 5, '#7E9BAD', 0, -190, 0, -384);
        rr(g, -34, -190, 68, 104, 4, '#A9B3BC');
        rr(g, -29, -185, 58, 94, 3, s > 0.5 ? '#BCC5CD' : '#38424D');
        if (s <= 0.5) {
          for (let r = 0; r < 2; r++)
            for (let i = 0; i < 4; i++) {
              rr(g, -23 + i * 12, -178 + r * 30, 9, 22, 2, '#E9EEF2');
              box(g, -21 + i * 12, -172 + r * 30, 5, 8, i === 2 ? '#D8402F' : '#20242B');
            }
          for (const [x, q] of [
            [-14, '#D8402F'],
            [2, '#FFC21A'],
            [14, '#2F6B8F'],
          ])
            line(g, 2.6, q, x, -120, x * 1.2, -104, x * 0.4, -92);
          oval(g, 18, -126, 5, 5, '#3FBF82');
          poly(g, '#C9D0D6', 34, -190, 62, -180, 62, -78, 34, -86);
          poly(g, '#FFC21A', 48, -150, 56, -132, 41, -134);
        } else {
          box(g, 20, -146, 4, 14, '#5E6974');
          poly(g, '#FFC21A', 0, -168, 13, -146, -13, -146);
          box(g, -1.2, -161, 2.5, 8, '#20242B');
          box(g, -1.2, -150.5, 2.5, 2.5, '#20242B');
        }
        if (s < 0.6) {
          for (let i = 0; i < 3; i++) {
            const t = (clk * 1.1 + i * 0.34) % 1,
              y0 = -384,
              y1 = m > 0.5 ? -206 : -176;
            oval(g, -12 + i * 11, lerp(y0, y1, t * t), 2.2, 4, '#7FC8E6');
          }
          if (m < 0.5) {
            g.strokeStyle = '#7FC8E6';
            g.lineWidth = 2.4;
            for (const x of [-18, 4, 22]) {
              g.beginPath();
              g.moveTo(x, -184);
              g.quadraticCurveTo(x + 3, -140, x - 2, -92);
              g.stroke();
            }
            if ((clk * 1.3) % 1 < 0.16)
              for (let i = 0; i < 3; i++) {
                const a = Math.random() * TAU;
                line(g, 2, '#CFF1FF', 4, -134, 4 + Math.cos(a) * 20, -134 + Math.sin(a) * 16);
              }
          }
        }
        if (m > 0) {
          g.save();
          g.translate(0, -200);
          g.scale(out3(m), out3(m));
          poly(g, '#2F7FB5', -48, 8, 48, 8, 40, -8, -40, -8);
          poly(g, '#6DB4E0', -48, 8, -40, -8, 40, -8, 38, -4);
          g.restore();
        }
      },
    },
    fogc: {
      k: 'crash',
      x: 1888,
      tag: [-60, -88],
      at: [46, -110],
      r: 66,
      w: 9,
      who: 'karim',
      near: 'قبل الباب الكبير',
      cx: -20,
      cz: 1.3,
      t: 'ستارة متجمدة تحجب الطريق',
      cue: 'تخرج الرافعة من خلفها، ولا يرى أحد الآخر.',
      safe: 'الستارة شفافة، والطريق خلفها ظاهر.',
      fix: [
        ['أذب ثلجها وركب شرائح شفافة', 7, 3, 'cover'],
        ['ركب ضوءا يعمل مع الرافعة', 4, 2, 'lamp'],
        ['اكتب للسائق: اضغط البوق', 1, 1, 'note'],
      ],
      out: [
        'رأى السائق كريم من خلف الستارة، فتوقف.',
        'أضاء المصباح، فانتظر كريم.',
        'توقفت الرافعة على بعد خطوة من كريم.',
        'خرجت الرافعة من الستارة، وصدمت كريم.',
      ],
      wk: { 2: 'ضغط السائق البوق متأخرا.' },
      ev: [
        'drive',
        {
          wx: -6,
          to: 64,
          mid: () => {
            h1(1888 + 36, -236);
          },
        },
      ],
      W: { 1: ['lamp', 36, -226], 2: ['note', -14, -98, 'للسائق:|اضغط البوق', { fs: 9.5, w: 56 }] },
      F: { 0: { dx: 40, p: 'up', s: 'crack', r: 0.08 } },
      A(g) {
        pallet(g, -46, 2, 84);
        for (let r = 0; r < 3; r++)
          for (let i = 0; i < 2; i++) foam(g, -44 + i * 41, -13 - r * 33, 39, 32, (r + i) % 2 ? '#3E9BD6' : '#D86A4A');
      },
      B(g, { s, m, h }) {
        const X = 66;
        g.save();
        line(g, 7, '#5C7485', X - 26, -246, X + 16, -206);
        const f = 1 - ease(s),
          t = lift2 && h.veh ? clamp(1 - Math.abs(lift2.x - 1960) / 150, 0, 1) : 0;
        for (let i = 0; i < 7; i++) {
          const u = i / 6,
            x = X - 26 + u * 42,
            y0 = -244 + u * 38,
            y1 = 4 + u * 88,
            sw = Math.sin(clk * 1.3 + i) * 1.6 - t * 46;
          g.fillStyle =
            f > 0.05
              ? `rgba(${lerp(200, 232, f) | 0},${lerp(226, 240, f) | 0},${lerp(238, 246, f) | 0},${lerp(0.3, 0.94, f)})`
              : 'rgba(205,232,242,.30)';
          g.beginPath();
          g.moveTo(x - 5, y0);
          g.lineTo(x + 6, y0 + 7);
          g.quadraticCurveTo(x + 6 + sw * 0.4, (y0 + y1) / 2, x + 7 + sw, y1 + 4);
          g.lineTo(x - 4 + sw, y1 - 5);
          g.quadraticCurveTo(x - 5 + sw * 0.4, (y0 + y1) / 2, x - 5, y0);
          g.fill();
          g.strokeStyle = f > 0.05 ? '#FFFFFFAA' : '#FFFFFF66';
          g.lineWidth = 1.2;
          g.stroke();
        }
        if (f > 0.1)
          for (const [a, b, r] of [
            [-14, -190, 24],
            [2, -120, 30],
            [-6, -50, 28],
            [10, 10, 24],
          ])
            frost(g, X + a, b, r, 0.5 * f);
        g.restore();
      },
    },
  },
});
const h1 = (x, y) => {
  snd.beep(2);
  ring(x, y, 46, '#FFB13B', 0.6, 6);
};
