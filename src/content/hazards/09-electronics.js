/* ========== 9: مخزن الأجهزة ========== */
const mouseA = (g, x, y, d = 1, w = 0) => {
  g.save();
  g.translate(x, y);
  g.scale(d, 1);
  g.strokeStyle = '#C98F8F';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(-12, -3);
  g.quadraticCurveTo(-26, 2, -30, -7 + Math.sin(clk * 5) * 2);
  g.stroke();
  oval(g, -2, -6, 12, 7, '#7E8A96');
  oval(g, 10, -7, 6.5, 5.5, '#8D99A6');
  oval(g, 8, -13, 4, 4, '#7E8A96');
  oval(g, 8, -13, 2.2, 2.2, '#E0A9A9');
  oval(g, 12.5, -8, 1.2, 1.2, '#14181D');
  oval(g, 16.5, -6, 1.5, 1.3, '#C98F8F');
  for (const a of [-7, 0, 6]) line(g, 2, '#6E7883', a, -1, a + Math.sin(w + a) * 2, 2);
  g.restore();
};
const washA = (g, x, y) => {
  rr(g, x - 30, y - 82, 60, 82, 4, '#F4F7FA');
  rr(g, x - 30, y - 82, 60, 14, 3, '#D3DCE3');
  box(g, x + 22, y - 68, 8, 68, '#C9D3DA');
  oval(g, x - 3, y - 34, 20, 20, '#8D99A6');
  oval(g, x - 3, y - 34, 16, 16, '#28485C');
  oval(g, x - 8, y - 39, 6, 4, '#7FC0DE', -0.5);
  for (const a of [-22, -14]) oval(g, x + a, y - 75, 2.6, 2.6, '#59636E');
  rr(g, x + 2, y - 79, 20, 7, 2, '#2B323B');
};
stage('elec', {
  load: 'tv',
  cat: [1000, -337],
  crew: ['jaber', 'mona', 'hasan', 'reda', 'yaser', 'karim', 'saeed', 'walid'],
  glow: [
    [1329, -120, 56, 0.34, '94,209,154'],
    [1395, -120, 56, 0.34, '111,195,232'],
  ],
  fine: [
    { at: [1190, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [1362, -110], r: 40, t: 'أجهزة الخوادم مغلقة، وأضواؤها طبيعية.' },
    { at: [442, -84], r: 32, t: 'صندوق ثابت على السير.' },
    { at: [2074, -120], r: 38, t: 'أجهزة خفيفة داخل الرف.' },
  ],
  haz: {
    mouse: {
      k: 'fire',
      x: 262,
      at: [0, -10],
      r: 50,
      w: 9,
      who: 'jaber',
      near: 'بجوار مخرج الطوارئ',
      t: 'سلك قضمه فأر',
      cue: 'ظهر نحاسه، وهو يلمس الكرتون.',
      safe: 'السلك سليم، والجحر مسدود.',
      fix: [
        ['غير السلك وسد جحر الفأر', 7, 3, 'plug'],
        ['أدخل السلك في أنبوب معدن', 5, 2, 'guard'],
        ['لف السلك بشريط لاصق', 1, 1, 'tape'],
      ],
      out: [
        'السلك جديد، والجحر مسدود.',
        'قضم الفأر المعدن، ولم يصل إلى السلك.',
        'فصل جابر الكهرباء قبل أن يشتعل الكرتون.',
        'خرجت شرارة، واشتعل الكرتون.',
      ],
      wk: { 2: 'قضم الفأر الشريط أيضا.' },
      ev: [
        'burn',
        {
          sx: 24,
          sy: -30,
          far: 132,
          p: 'tea',
          f: (h, dt) => {
            if (Math.random() < dt * 12) {
              burst(286, -14, 2, ['#CFF1FF', '#FFF6C8'], 140, 3);
              snd.spark();
            }
          },
        },
      ],
      W: {},
      F: { 0: { dx: 62, p: 'crouch', s: 'work' }, 1: { dx: 62, p: 'crouch', s: 'metal' }, 2: { dx: 58, p: 'crouch', s: 'card' } },
      gl: (h) => (h.on && h.st !== 'strong' && (clk * 1.1) % 1 < 0.2 ? [270, -10, 40, 0.5, '170,220,255'] : null),
      A(g, { s, m, h }) {
        g.save();
        g.fillStyle = '#0C111C';
        g.beginPath();
        g.moveTo(-62, 2);
        g.lineTo(-62, -10);
        g.arc(-50, -10, 12, Math.PI, 0);
        g.lineTo(-38, 2);
        g.fill();
        if (s > 0.4) {
          g.globalAlpha = clamp((s - 0.4) * 3, 0, 1);
          rr(g, -64, -24, 28, 27, 2, '#8D99A6');
          for (const [x, y] of [
            [-60, -20],
            [-40, -20],
            [-60, -1],
            [-40, -1],
          ])
            oval(g, x, y, 1.6, 1.6, '#38424D');
        }
        g.restore();
        for (const [x, y, w, k] of [
          [30, 6, 50, 2],
          [34, -38, 42, 0],
        ])
          carton(g, x, y, w, 42, h.burnt ? 3 : k, { up: 1 });
        g.lineCap = 'round';
        g.strokeStyle = s > 0.5 ? '#F4F7FA' : '#E8772E';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(-34, -52);
        g.quadraticCurveTo(-30, 4, -8, 5);
        g.stroke();
        g.beginPath();
        g.moveTo(s > 0.5 ? -8 : 10, 5);
        g.quadraticCurveTo(28, 6, 34, 8);
        g.stroke();
        rr(g, -43, -72, 18, 22, 2, '#E9E2D2');
        if (s < 0.5 && m < 0.5) {
          for (let i = 0; i < 4; i++) line(g, 1.8, i % 2 ? '#E8A33C' : '#C9782A', -8, 4 + i * 0.8 - 1, 10, 2 + i * 1.8);
          if (h.st === 'weak' && !h.e) {
            rr(g, -9, 0, 20 * h.k, 11, 2, '#20242B');
          } else if ((clk * 1.1) % 1 < 0.16 || (h.e > 0 && Math.random() < 0.4))
            for (let i = 0; i < 4; i++) {
              const a = Math.random() * TAU;
              line(g, 1.8, '#CFF1FF', 2, 4, 2 + Math.cos(a) * 14, 4 + Math.sin(a) * 11);
            }
        }
        if (m > 0) {
          g.strokeStyle = '#8D99A6';
          g.lineWidth = 10;
          g.beginPath();
          g.moveTo(-26, -4);
          g.quadraticCurveTo(-18, 5, -8, 5);
          g.lineTo(lerp(-8, 28, m), 5);
          g.stroke();
          g.strokeStyle = '#DDE6EC';
          g.lineWidth = 2.5;
          g.beginPath();
          g.moveTo(-10, 2);
          g.lineTo(lerp(-10, 28, m), 2);
          g.stroke();
        }
        if (s < 0.3 && !h.burnt && !(h.fire > 0)) {
          const p = Math.sin(clk * 1.7) > 0.2;
          mouseA(g, -22 + (p ? 0 : 3), 18, 1, clk * 14);
        }
      },
      bt(g) {
        box(g, 30, -80, 50, 86, '#1B181699');
      },
    },
    conv: {
      k: 'cut',
      x: 704,
      tag: [-50, -100],
      at: [2, -58],
      r: 48,
      w: 9,
      who: 'mona',
      near: 'تحت اسم المخزن',
      t: 'بكرة السير الناقل بلا غطاء',
      cue: 'تدور وتسحب كل ما يلمسها.',
      safe: 'على البكرة غطاء معدن.',
      fix: [
        ['أوقف السير وركب الغطاء', 6, 3, 'cover'],
        ['ركب حبل إيقاف بطول السير', 4, 2, 'stop'],
        ['اكتب: اربط كمك', 1, 1, 'note'],
      ],
      out: [
        'رفعت منى الصندوق، والبكرة مغطاة.',
        'شدت منى حبل الإيقاف، فوقف السير.',
        'أبعدت منى يدها قبل أن تصل إلى البكرة.',
        'سحبت البكرة كم منى ويدها.',
      ],
      wk: { 2: 'ربطته، ثم انفك وهي ترفع الصندوق.' },
      ev: [
        'use',
        {
          dx: 54,
          pose: 'reach',
          px: 4,
          y: -58,
          hit: 'cut',
          hs: 'wood',
          f: (h, dt, k, w) => {
            h.a += dt * k * 14;
            w.q.lean.s -= k * 0.34;
          },
        },
      ],
      W: { 2: ['note', -34, -128, 'اربط|كمك', { fs: 11 }] },
      F: { 0: { dx: 54, s: 'metal' }, 1: { dx: 54, p: 'reach', s: 'metal' } },
      A(g, { s, m, h }) {
        const a = (s >= 1 ? 0 : clk * 5 * (1 - s)) + h.a;
        GOODS.elec(g, -60, -66, 56, 42, 1);
        rr(g, -22, -72, 8, 40, 2, '#38424D');
        oval(g, 2, -56, 22, 22, '#20262E');
        oval(g, 2, -56, 19, 19, '#59636E');
        g.save();
        g.translate(2, -56);
        g.rotate(a);
        for (let i = 0; i < 6; i++) {
          g.rotate(TAU / 6);
          box(g, -2, -19, 4, 13, '#A9B3BC');
        }
        g.restore();
        oval(g, 2, -56, 6, 6, '#D8402F');
        line(g, 5, '#2B323B', -30, -77, 4, -78);
        line(g, 5, '#2B323B', -30, -34, 4, -34);
        if (s < 0.5) {
          g.strokeStyle = '#FF6A58';
          g.lineWidth = 2.4;
          g.setLineDash([5, 5]);
          g.lineDashOffset = -clk * 30;
          g.beginPath();
          g.arc(2, -56, 28, -1, 1.9);
          g.stroke();
          g.setLineDash([]);
        }
        if (s > 0) {
          const k = out3(s);
          g.save();
          g.globalAlpha = clamp(s * 3, 0, 1);
          g.translate((1 - k) * 46, 0);
          rr(g, -22, -84, 54, 56, 10, '#F2B705');
          rr(g, -22, -84, 54, 13, 9, '#FFDF6B');
          for (let i = 0; i < 4; i++) rr(g, -12 + i * 9, -64, 4, 24, 2, '#A87C00');
          g.restore();
        }
        if (m > 0) {
          line(g, 3, '#D8402F', -260 * m, -92, 30, -92);
          for (const x of [-250, -120, 28])
            if (x > -260 * m) {
              line(g, 3, '#59636E', x, -92, x, -66);
              oval(g, x, -92, 3.5, 3.5, '#59636E');
            }
          rr(g, 22, -104, 18, 24, 3, '#D8402F');
          oval(g, 31, -92, 5, 5, '#FFB4A6');
        }
      },
    },
    bat: {
      k: 'boom',
      x: 806,
      at: [0, -26],
      r: 50,
      w: 9,
      who: 'hasan',
      near: 'بجوار الرف الأول',
      t: 'بطاريات منتفخة بين الأجهزة',
      cue: 'ساخنة وتزداد انتفاخا، وقد تشتعل فجأة.',
      safe: 'البطاريات سليمة وباردة.',
      fix: [
        ['انقلها إلى صندوق رمل في الخارج', 5, 3, 'out'],
        ['أبعدها عن الأجهزة', 3, 2, 'arrow'],
        ['اكتب: لا تشحنها', 1, 1, 'note'],
      ],
      out: [
        'لا بطاريات منتفخة في المخزن.',
        'اشتعلت بطارية وحدها، بعيدا عن كل شيء.',
        'ابتعد حسن قبل أن تشتعل البطارية.',
        'اشتعلت البطارية في وجه حسن.',
      ],
      wk: { 2: 'لم يشحنها أحد. اشتعلت وحدها.' },
      ev: [
        'blast',
        {
          dx: 52,
          y: -26,
          R: 210,
          pose: 'crouch',
          cols: ['#FF8A3A', '#FFC21A', '#fff'],
          f: (h, dt) => {
            if (Math.random() < dt * 22) smoke(806 + (Math.random() - 0.5) * 40, -30, '#D9D4C6', 7);
          },
          on: (h) => {
            h.fx = 0;
            h.fy = -20;
            anim(0.3, (k) => (h.fire = k * 0.8))
              .then(() => wait(1.3))
              .then(() => anim(1, (k) => (h.fire = 0.8 * (1 - k))));
          },
          mid: async (w, h) => {
            setPose(w, 'look');
            h.fx = -46;
            h.fy = 14;
            h.e = 0.4;
            await wait(0.3);
            snd.fire();
            await anim(0.4, (k) => (h.fire = k * 0.55));
            good(806, -60, 54);
            anim(1.3, (k) => (h.fire = 0.55 * (1 - k)));
            h.e = 0;
          },
        },
      ],
      W: { 2: ['note', 0, -74, 'لا تشحنها', { fs: 11, w: 54, h: 22 }] },
      F: { 0: { dx: 54, p: 'carry', mv: 30, s: 'wood' }, 1: { dx: 52, p: 'crouch', s: 'wood' } },
      gl: (h) => (h.on && h.st !== 'strong' ? [806, -24, 40, 0.3 + Math.sin(clk * 3) * 0.05, '255,120,60'] : null),
      A(g, { s, m, h }) {
        const ok = !h.on,
          k = ok ? 0 : ease(s),
          dx = -46 * m;
        oval(g, 4, 8, 46, 5, '#0B101A44');
        carton(g, 8, 6, 48, 50, 1, { lab: 1 });
        if (k < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          g.translate(dx + k * 50, m * 16 - k * 30);
          poly(g, '#3E9BD6', -40, -26, 14, -26, 10, 6, -36, 6);
          poly(g, '#6DB4E0', -40, -26, -30, -26, -27, 6, -36, 6);
          box(g, -42, -30, 58, 6, '#1D5F92');
          const pu = ok ? 0.72 : 1 + 0.05 * Math.sin(clk * 3) + (h.e || 0) * 0.22;
          for (let i = 0; i < 3; i++) {
            const x = -28 + i * 15,
              q = h.burst ? '#2B2522' : '#C9D0D6';
            g.save();
            g.translate(x, -34);
            g.scale(pu, 1);
            g.fillStyle = q;
            g.beginPath();
            g.moveTo(-6, 10);
            g.quadraticCurveTo(-11, -4, -6, -15);
            g.lineTo(6, -15);
            g.quadraticCurveTo(11, -4, 6, 10);
            g.closePath();
            g.fill();
            box(g, -6, -15, 12, 4, '#D8402F');
            box(g, -2, -18, 4, 4, '#59636E');
            line(g, 1.4, '#8D99A6', -3, -6, -5, 4);
            g.restore();
          }
          if (!h.burst && !ok) {
            radial(g, -13, -34, 26, [
              [0, `rgba(255,120,60,${0.32 + 0.1 * Math.sin(clk * 3)})`],
              [1, 'rgba(255,120,60,0)'],
            ]);
            wisp(g, -14, -52, 2, 0.35, '#E9E2D2');
          }
          g.restore();
        }
      },
    },
    robot: {
      k: 'crash',
      x: 1010,
      tag: [-30, -40],
      at: [0, 12],
      r: 58,
      w: 8,
      who: 'reda',
      near: 'أمام الرف الأول',
      t: 'روبوت نقل يغطي الغبار عينه',
      cue: 'يتحرك وحده، ولا يرى من أمامه.',
      safe: 'عين الروبوت نظيفة، وضوؤه أخضر.',
      fix: [
        ['أوقفه ونظف عينه', 4, 3, 'eye'],
        ['افصل طريقه عن طريق العمال', 6, 2, 'rail'],
        ['ألصق عليه ورقة: انتبه', 1, 1, 'note'],
      ],
      out: [
        'رأى الروبوت رضا، فتوقف وحده.',
        'مر الروبوت في طريقه، ورضا في طريق آخر.',
        'قفز رضا من أمام الروبوت.',
        'صدم الروبوت رضا من الخلف.',
      ],
      wk: { 2: 'كان رضا يعطيه ظهره.' },
      ev: [
        'roll',
        {
          R: 40,
          far: 204,
          p: 'phone',
          pose: 'phone',
          v: 150,
          acc: 110,
          end: 96,
          mid: async (w, h) => {
            const y0 = w.y;
            anim(0.4, (k) => (w.y = lerp(y0, 8, k)));
            await anim(1.1, (k) => (h.px = 230 * ease(k)));
            good(HAZ.robot.x + 230, -20, 46);
          },
        },
      ],
      W: { 1: ['rail', 210, 4, '', { w: 300, h: 44 }], 2: ['note', 6, 8, 'انتبه', { fs: 12, w: 40, h: 20 }] },
      F: { 0: { dx: 58, p: 'crouch', s: 'card' }, 1: { dx: 60 } },
      gl: (h) => [1050 + h.px, 14, 30, 0.5, h.on && h.st !== 'strong' ? '255,90,60' : '94,209,154'],
      A(g, { s, m, h }) {
        const x = h.px,
          y = WALK;
        oval(g, x, y + 2, 54, 6, '#0B101A44');
        for (const a of [-30, 30]) oval(g, x + a, y - 5, 8, 8, '#15181C');
        rr(g, x - 48, y - 34, 96, 30, 9, '#E9EEF2');
        rr(g, x - 48, y - 34, 96, 9, 8, '#FFFFFF');
        box(g, x - 48, y - 14, 96, 5, '#2F7FB5');
        rr(g, x + 34, y - 31, 16, 18, 5, '#20242B');
        const q = s > 0.5;
        oval(g, x + 43, y - 22, 5, 5, q ? '#5ED19A' : '#FF5A3C');
        if (q) oval(g, x + 44, y - 23, 2, 2, '#E9FFF4');
        else {
          g.save();
          g.globalAlpha = 1 - s * 2;
          for (const [a, b, r] of [
            [40, -26, 5],
            [46, -20, 5],
            [41, -17, 4],
            [47, -28, 4],
          ])
            oval(g, x + a, y + b, r, r * 0.7, '#A79C86');
          g.restore();
        }
        rr(g, x - 38, y - 40, 70, 7, 2, '#59636E');
        carton(g, x - 32, y - 40, 54, 40, 2, { lab: 1 });
        const b = Math.sin(clk * (q ? 3 : 8)) > 0;
        oval(g, x - 42, y - 39, 4, 4, b ? (q ? '#5ED19A' : '#FFB13B') : '#59636E');
      },
    },
    gasx: {
      k: 'gas',
      x: 1492,
      tag: [56, -50],
      at: [0, -88],
      r: 58,
      w: 10,
      who: 'yaser',
      near: 'بجوار الخوادم',
      t: 'إطفاء بالغاز وإنذاره مفصول',
      cue: 'إذا عمل طرد الهواء من المكان في ثوان.',
      safe: 'الإنذار موصول، ويسبق الغاز بنصف دقيقة.',
      fix: [
        ['أعد توصيل الإنذار', 6, 3, 'alarm'],
        ['ركب زرا يوقف الغاز', 4, 2, 'stop'],
        ['اكتب: اخرج إذا عمل', 1, 1, 'note'],
      ],
      out: [
        'سمع ياسر الإنذار، وخرج قبل الغاز.',
        'ضغط ياسر الزر، فتوقف الغاز.',
        'خرج ياسر والغاز يملأ المكان.',
        'انطلق الغاز فجأة، وسقط ياسر.',
      ],
      wk: { 2: 'لم يسبق الغاز أي صوت.' },
      ev: [
        'gas',
        {
          dx: 46,
          gy: -120,
          gw: 150,
          gh: 150,
          col: '#EAF4FA',
          n: 40,
          gr: 20,
          mid: async (w, h) => {
            await go(w, 1540, 170);
            w.d = -1;
            setPose(w, 'reach');
            await wait(0.25);
            snd.click();
            h.tk = null;
            good(1520, -96, 46);
            await wait(0.3);
          },
        },
      ],
      W: { 2: ['note', -50, -150, 'اخرج|إذا عمل', { fs: 10.5 }] },
      F: { 0: { dx: 60, p: 'up', s: 'metal' }, 1: { dx: 62, p: 'reach', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' ? null : [1492, -214, 40, 0.4, '94,209,154']),
      A(g, { s, m, h }) {
        for (const x of [-22, 10]) {
          oval(g, x, 6, 18, 4, '#0B101A44');
          rr(g, x - 14, -116, 28, 122, 11, '#D8402F');
          box(g, x - 14, -104, 7, 104, '#F07F6C');
          box(g, x + 7, -104, 7, 104, '#8E2A20');
          rr(g, x - 6, -128, 12, 14, 2, '#C9A640');
          box(g, x - 14, -66, 28, 20, '#F6F1E4');
          txt(g, 'غاز', x, -52, '700 12px ' + F1, '#8E2A20');
        }
        line(g, 6, '#C9A640', -22, -126, -22, -150, 10, -150, 10, -126);
        line(g, 6, '#C9A640', -6, -150, -6, -300, 60, -300);
        poly(g, '#59636E', 52, -306, 70, -306, 78, -290, 44, -290);
        rr(g, 26, -222, 30, 30, 4, '#E9EEF2');
        rr(g, 31, -217, 20, 20, 3, s > 0.5 ? '#2F9E68' : '#5E6974');
        oval(g, 41, -207, 5, 5, s > 0.5 && Math.sin(clk * 4) > 0 ? '#8FF0C8' : '#20242B');
        g.strokeStyle = '#F2C14E';
        g.lineWidth = 3.5;
        g.beginPath();
        g.moveTo(41, -192);
        if (s > 0.5) g.lineTo(41, -150);
        else g.quadraticCurveTo(46, -176, 36, -168);
        g.lineTo(s > 0.5 ? 10 : 36, s > 0.5 ? -150 : -166);
        g.stroke();
        if (s < 0.5) {
          for (const a of [-3, 1]) line(g, 1.8, '#E8A33C', 36 + a, -166, 34 + a * 2, -156);
          line(g, 3.5, '#F2C14E', 12, -150, 26, -152, 30, -146);
          for (const a of [-3, 1]) line(g, 1.8, '#E8A33C', 30, -146 + a, 38, -143 + a * 2);
        }
        if (m > 0) {
          g.save();
          g.translate(54, -100);
          g.scale(out3(m), out3(m));
          rr(g, -15, -15, 30, 30, 4, '#FFC21A');
          oval(g, 0, 0, 11, 11, '#8E2A20');
          oval(g, 0, -1.5, 10, 10, '#E23D2E');
          g.restore();
        }
      },
    },
    ladr: {
      k: 'zap',
      x: 1650,
      tag: [-60, -120],
      at: [-14, -218],
      r: 62,
      w: 10,
      who: 'karim',
      near: 'بعد أسطوانات الغاز',
      cz: 1.3,
      t: 'سلم معدن بجوار سلك مكشوف',
      cue: 'ينقل المعدن الكهرباء إلى من يصعد.',
      safe: 'السلم من ألياف لا تنقل الكهرباء.',
      fix: [
        ['افصل الكهرباء وضع سلم ألياف', 5, 3, 'ladder'],
        ['غط السلك بعازل', 3, 2, 'cover'],
        ['اكتب: لا تلمس السلك', 1, 1, 'note'],
      ],
      out: [
        'صعد كريم على سلم ألياف، ونزل.',
        'لمس السلم العازل، لا السلك.',
        'نزل كريم قبل أن يلمس السلم السلك.',
        'لمس السلم السلك، فصعقت الكهرباء كريم.',
      ],
      wk: { 2: 'لم يلمسه بيده. لمسه السلم.' },
      ev: [
        'climb',
        {
          x0: 22,
          zf: 92,
          zm: 150,
          px: -16,
          y: -214,
          hurt: 'arm',
          f: (h, dt, k) => {
            h.e = k;
            if (Math.random() < dt * 14 * k) {
              burst(1634, -216, 2, ['#CFF1FF', '#FFF6C8'], 150, 3);
              snd.spark();
            }
          },
          on: (h, w) => {
            h.e = 1;
            w.soot = 1;
            for (let i = 0; i < 5; i++)
              wait(i * 0.05).then(() => {
                bolt(1634, -216, w.x, w.y - w.z - 70);
                flash(w.x, w.y - w.z - 70, 110, '190,232,255', 0.14);
              });
          },
        },
      ],
      W: { 2: ['note', 44, -128, 'لا تلمس|السلك', { fs: 11 }] },
      F: { 0: { dx: 60, p: 'reach', s: 'metal' }, 1: { z: 110, x: 40, s: 'card' } },
      gl: (h) => (h.on && h.st !== 'strong' && h.st !== 'medium' && (clk * 0.9) % 1 < 0.22 ? [1634, -214, 54, 0.5, '170,220,255'] : null),
      A(g, { s, m, h }) {
        g.strokeStyle = '#20242B';
        g.lineWidth = 5;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(-150, -196);
        g.quadraticCurveTo(-90, -246, -34, -224);
        g.stroke();
        g.beginPath();
        g.moveTo(6, -216);
        g.quadraticCurveTo(70, -196, 150, -236);
        g.stroke();
        for (const x of [-150, 150]) rr(g, x - 7, (x < 0 ? -196 : -236) - 8, 14, 16, 3, '#59636E');
        if (m < 0.5 && s < 0.5) {
          for (let i = 0; i < 4; i++) line(g, 1.8, i % 2 ? '#E8A33C' : '#C9782A', -34, -225 + i * 1.5, 6, -219 + i * 1.5);
          if ((clk * 0.9) % 1 < 0.16 || h.e > 0.9)
            for (let i = 0; i < 4; i++) {
              const a = Math.random() * TAU;
              line(g, 2, '#CFF1FF', -14, -220, -14 + Math.cos(a) * 17, -220 + Math.sin(a) * 14);
            }
        } else {
          g.strokeStyle = m >= 0.5 ? '#F26B21' : '#20242B';
          g.lineWidth = m >= 0.5 ? 11 : 5;
          g.beginPath();
          g.moveTo(-36, -225);
          g.lineTo(8, -216);
          g.stroke();
        }
        const q = s > 0.5 ? ['#F2C14E', '#C98F1E', '#FFE39A'] : ['#C9D3DA', '#8D99A6', '#FFFFFF'];
        ladderAt(g, { x: 18 + (h.e > 0 && h.e < 1 ? Math.sin(clk * 20) * 1.2 * h.e : 0), col: q });
      },
    },
    washer: {
      k: 'fall',
      x: 1796,
      tag: [-56, -60],
      at: [0, -46],
      r: 56,
      w: 8,
      who: 'saeed',
      near: 'بعد السلم',
      t: 'غسالة على عربة بلا حزام',
      cue: 'وزنها 75 كيلو، ولا شيء يمسكها بالعربة.',
      safe: 'الغسالة على الأرض، وبجوارها رافعة صغيرة.',
      fix: [
        ['انقلها برافعة صغيرة', 6, 3, 'up'],
        ['اربطها بالعربة بحزامين', 2, 2, 'rope'],
        ['اكتب: انقلها ببطء', 1, 1, 'note'],
      ],
      out: [
        'حملت الرافعة الغسالة، وسعيد بجوارها.',
        'مالت الغسالة، وشدها الحزامان.',
        'ابتعد سعيد، ووقعت الغسالة على الأرض.',
        'وقعت الغسالة على سعيد.',
      ],
      wk: { 2: 'سحبها ببطء، ومالت عند أول عتبة.' },
      ev: [
        'topple',
        { dir: 1, wx: 72, len: 92, fc: -1, pose: 'pull', mx: 6, my: -60, s: 'metal', cols: ['#F4F7FA', '#C9D3DA', '#8D99A6'] },
      ],
      W: { 2: ['note', -4, -58, 'ببطء', { fs: 13, w: 42, h: 22 }] },
      F: { 0: { dx: 62, p: 'push', mv: -12, s: 'metal' }, 1: { dx: 58, p: 'reach', s: 'card' } },
      A(g, { s, m, h }) {
        oval(g, 4, 10, 48, 6, '#0B101A44');
        const a = 0.1 * (1 - s) * (1 - m * 0.6) + h.a * 1.38;
        if (s < 0.5) {
          line(g, 5, '#2F6B8F', 36, 8, 44, -112);
          line(g, 5, '#2F6B8F', 44, -112, 56, -116);
          box(g, -30, 4, 68, 6, '#2F6B8F');
          oval(g, 38, 8, 9, 9, '#15181C');
          oval(g, 38, 8, 4, 4, '#8D99A6');
          g.save();
          g.translate(30, 4);
          g.rotate(a);
          washA(g, -30, 0);
          if (m > 0)
            for (const y of [-24, -58]) {
              box(g, -61, y, 62 * m, 6, '#F26B21');
            }
          g.restore();
        } else {
          const k = (s - 0.5) * 2;
          g.save();
          g.globalAlpha = clamp(k * 2, 0, 1);
          rr(g, -40, 0, 80, 10, 3, '#F2B705');
          for (const x of [-30, 30]) oval(g, x, 9, 6, 6, '#15181C');
          washA(g, 0, -2);
          box(g, 44, -120, 6, 128, '#59636E');
          box(g, 40, -124, 14, 8, '#38424D');
          line(g, 5, '#38424D', 47, -116, 66, -104);
          g.restore();
        }
      },
    },
    screen: {
      k: 'fall',
      x: 1936,
      at: [0, -214],
      r: 58,
      w: 8,
      who: 'walid',
      near: 'قبل آخر رف',
      t: 'شاشة كبيرة معلقة من طرف واحد',
      cue: 'فوق مكان يقف فيه العمال كل صباح.',
      safe: 'الشاشة مثبتة من أربعة أطراف.',
      fix: [
        ['ثبتها بأربعة مسامير', 6, 3, 'wrench'],
        ['ركب تحتها رفا يحملها', 4, 2, 'shelf'],
        ['ضع مخروطا تحتها', 1, 1, 'cone'],
      ],
      out: ['الشاشة ثابتة، ووليد يقرأ منها.', 'انخلع المسمار، فاستقرت على الرف.', 'ابتعد وليد، وتحطمت الشاشة.', 'سقطت الشاشة على وليد.'],
      wk: { 2: 'وقف بجوار المخروط ليقرأ الشاشة.' },
      ev: [
        'drop',
        {
          ox: 0,
          oy: -174,
          w: 96,
          h: 64,
          pose: 'look',
          s: 'metal',
          tilt: 0.34,
          va: 0.8,
          cols: ['#20242B', '#6FC3E8', '#C9D0D6'],
          n: 18,
          art: (g, x, y) => {
            rr(g, x, y - 64, 96, 64, 4, '#14181D');
            rr(g, x + 4, y - 60, 88, 54, 2, '#2F6B8F');
          },
        },
      ],
      W: { 2: ['cone', 30, WALK + 14] },
      F: { 0: { z: 80, x: 52, s: 'metal' }, 1: { z: 60, x: 52, s: 'metal' } },
      gl: (h) => (h.hide ? null : [1936, -208, 66, 0.34, '111,195,232']),
      A(g, { s, m, h }) {
        rr(g, -16, -226, 32, 26, 2, '#59636E');
        for (const [x, y] of [
          [-11, -221],
          [11, -221],
          [-11, -205],
          [11, -205],
        ])
          oval(g, x, y, 2, 2, s > 0.6 || (x < 0 && y < -210) ? '#E3C65A' : '#14181D');
        if (m > 0) {
          box(g, -56 * m, -172, 112 * m, 7, '#8D99A6');
          for (const x of [-40, 40]) poly(g, '#59636E', x - 3, -165, x + 3, -165, x + 3, -146);
        }
        if (h.hide) return;
        const a = lerp(m > 0 ? 0.0 : 0.17, 0, s) * (m > 0 ? 1 : 1) + h.a;
        g.save();
        g.translate(-40, -232);
        g.rotate(m > 0.6 ? h.a * 0.2 : a);
        g.translate(40, 0);
        rr(g, -50, -8, 100, 66, 4, '#14181D');
        rr(g, -46, -4, 92, 56, 2, '#1D4E70');
        for (let i = 0; i < 4; i++) rr(g, -38, 4 + i * 11, i % 2 ? 46 : 66, 5, 2, ['#8FE3C4', '#6FC3E8', '#F2C14E', '#6FC3E8'][i]);
        rr(g, 18, 22, 22, 24, 2, '#3FA98A');
        g.restore();
      },
    },
  },
});
