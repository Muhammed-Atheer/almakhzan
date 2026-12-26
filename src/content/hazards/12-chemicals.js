/* ========== 12: مخزن الكيماويات ========== */
const BOTL = {
  front(g, m) {
    const K = m.hn;
    if (!K) return;
    g.save();
    g.translate(K[2] + 1, K[3] - 3);
    g.rotate(m.pose === 'drink' ? 1.15 : -0.1);
    rr(g, -5, -17, 10, 22, 3, '#BFE0EC');
    rr(g, -5, -9, 10, 14, 3, '#8CC9DE');
    rr(g, -3, -22, 6, 6, 1.5, '#2F86C6');
    g.restore();
  },
};
const drumU = (g, x, y, c = ['#2F6B8F', '#214E6B', '#5A95B8'], k) => {
  rr(g, x - 28, y - 78, 56, 78, 5, c[0]);
  box(g, x - 28, y - 78, 12, 78, c[2]);
  box(g, x + 15, y - 78, 13, 78, c[1]);
  for (const a of [-78, -53, -28, -4]) {
    rr(g, x - 30, y + a, 60, 5, 2, c[1]);
  }
  ghs(g, x, y - 40, 0.62, k || 'fire');
};
stage('chem', {
  load: 'can',
  wear: 'chem',
  crew: ['karim', 'walid', 'hasan', 'salwa', 'reda', 'saeed', 'yaser', 'mona', 'jaber'],
  glow: [],
  fine: [
    { at: [2330, -128], r: 32, t: 'الطفاية في مكانها، وطريقها مفتوح.' },
    { at: [1344, -62], r: 44, t: 'خزان مستقيم على منصة سليمة.' },
    { at: [1832, -70], r: 44, t: 'أسطوانات مربوطة بسلسلة.' },
    { at: [1068, -150], r: 44, t: 'براميل مغلقة على حاملها.' },
  ],
  haz: {
    eyew: {
      k: 'burn',
      x: 290,
      tag: [72, -60],
      at: [-4, -50],
      r: 58,
      w: 10,
      who: 'karim',
      near: 'عند دش العين',
      cx: 30,
      t: 'كراتين تسد دش العين',
      cue: 'من يصيب الحمض عينيه يحتاج الماء في 10 ثوان.',
      safe: 'الطريق إلى دش العين مفتوح.',
      fix: [
        ['انقل الكراتين إلى الرف', 6, 3, 'shelf'],
        ['ركب زجاجة غسول أمامها', 3, 2, 'water'],
        ['علق سهما يدل عليه', 1, 1, 'arrow'],
      ],
      out: [
        'وصل كريم إلى الماء، وغسل عينيه فورا.',
        'غسل كريم عينيه من الزجاجة حتى أزيحت الكراتين.',
        'أزاح كريم الكراتين، ووصل إلى الماء في آخر لحظة.',
        'لم يصل كريم إلى الماء، والتهبت عيناه.',
      ],
      wk: { 2: 'دله السهم على مكان لا يصل إليه.' },
      ev: [
        async (h, d) => {
          const w = place(crew.karim, d.x + 300);
          look(d.x + 34, 1.3, -96);
          post(d.x + 30, 1);
          w.mood = 'pain';
          w.arms = 'shocked';
          setPose(w, 'shock');
          w.arms = null;
          w.q.nx.t = 14;
          w.q.ny.t = -26;
          snd.crack();
          burst(d.x + 290, -70, 8, ['#E9E27A', '#fff'], 150, 4);
          const rub = (dt) => {
            if (!w.stun) {
              w.q.nx.t = 14 + Math.sin(clk * 20) * 2;
              w.q.ny.t = -26;
            }
          };
          h.tk = rub;
          await go(w, d.x + (h.lv >= 2 ? (h.lv === 3 ? 8 : 92) : 84), 215);
          h.tk = null;
          w.d = -1;
          const wash = async (x, y, t) => {
            setPose(w, 'stoop');
            w.q.hd.t = 0.35;
            h.tk = (dt) => {
              if (Math.random() < dt * 40)
                fx.push({
                  k: 'puff',
                  x: x + (Math.random() - 0.5) * 8,
                  y: y + Math.random() * 6,
                  vx: 30 + Math.random() * 30,
                  vy: -70 - Math.random() * 40,
                  g: 320,
                  r: 4,
                  col: '#8FD3EE',
                  l: 0.5,
                  L: 0.5,
                  al: 0.8,
                });
              if (Math.random() < dt * 7) snd.spray();
            };
            await wait(t);
            h.tk = null;
          };
          if (h.lv >= 2) {
            const st = h.lv === 3;
            await wash(st ? d.x - 12 : d.x + 62, st ? -150 : -96, 1);
            w.mood = 'calm';
            setPose(w, 'thumb');
            result('eyew', st ? 'strong' : 'medium');
            await wait(0.9);
            setPose(w, 'idle');
            leave(w, d.x + 350, 150);
            await wait(0.35);
            return;
          }
          setPose(w, 'push');
          let q = 0;
          const R = await danger({
            m: w,
            T: 1.55,
            p: () => [d.x + 30, -60],
            rr: 64,
            word: 'ادفعها!',
            f: (dt, k) => {
              w.q.lean.s += Math.sin(clk * 24) * 0.3;
              h.a = Math.sin(clk * 26) * 0.02 * (1 + k);
              q -= dt;
              if (q < 0) {
                q = 0.28;
                snd.wood();
              }
            },
          });
          h.a = 0;
          if (R === 'save') {
            snd.crash();
            boom(0.6);
            h.burst = 1;
            anim(0.5, (k) => (h.e = out3(k))).then(() => {
              for (let i = 0; i < 3; i++) dust(d.x - 70 + i * 30, WALK + 20, 5);
            });
            await wait(0.25);
            await go(w, d.x + 8, 220);
            w.d = -1;
            await wash(d.x - 12, -150, 0.9);
            w.mood = 'calm';
            setPose(w, 'shrug');
            result('eyew', 'save');
            await wait(1.05);
            setPose(w, 'idle');
            leave(w, d.x + 350, 150);
            await wait(0.35);
          } else {
            w.stun = 2;
            w.hurt = 'eye';
            w.stars = 2.6;
            setPose(w, 'sit');
            snd.thud();
            boom(0.5);
            dust(w.x, WALK, 8);
            await wait(0.5);
            result('eyew', 'hit');
            await wait(1.7);
          }
        },
        {},
      ],
      W: { 2: ['arrow', 84, -206, 'غسل العين', { l: 1 }] },
      F: { 0: { dx: 60, p: 'carry', mv: 40, s: 'card' }, 1: { dx: 96, s: 'metal' } },
      A(g, { s, m, h }) {
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.translate(66, 0);
          g.globalAlpha = clamp(m * 2, 0, 1);
          box(g, -3, -74 * q, 6, 76 * q, '#2F9E68');
          rr(g, -15, -112 * q, 30, 40 * q, 4, '#1D8A57');
          rr(g, -6, -108 * q, 12, 30 * q, 3, '#BFE6F5');
          rr(g, -4, -114 * q, 8, 7, 2, '#F4F7FA');
          rr(g, -14, -2, 28, 6, 2, '#1C6B45');
          g.restore();
        }
      },
      B(g, { s, h }) {
        if (!h.on) return;
        const k = ease(s);
        if (k >= 1) return;
        g.save();
        g.globalAlpha = 1 - k;
        const e = h.e || 0,
          P = [
            [-52, 30, 50, 46, 0],
            [2, 34, 52, 44, 2],
            [-40, -16, 48, 40, 1],
            [6, -10, 46, 38, 3],
          ];
        if (h.burst) {
          const Q = [
            [-118, 40, -0.1],
            [-60, 62, 0.06],
            [-150, 66, 0.3],
            [-8, 70, -0.2],
          ];
          P.forEach(([x, y, w, H, c], i) => {
            g.save();
            g.translate(lerp(x, Q[i][0], e), lerp(y, Q[i][1], e) - Math.sin(e * Math.PI) * 24);
            g.rotate(Q[i][2] * e);
            carton(g, 0, 0, w, H, c, { up: 1 });
            g.restore();
          });
        } else
          P.forEach(([x, y, w, H, c], i) => {
            g.save();
            g.translate(x + k * 70 + (i > 1 ? h.a * 500 : h.a * 200), y - k * 40);
            g.rotate(h.a);
            carton(g, 0, 0, w, H, c, i % 2 ? { lab: 1 } : { up: 1 });
            g.restore();
          });
        g.restore();
      },
    },
    bottle: {
      k: 'tox',
      x: 668,
      tag: [-40, -70],
      at: [2, -62],
      r: 46,
      w: 9,
      who: 'walid',
      near: 'بين الرف وخزائن الحريق',
      t: 'زجاجة ماء فيها سائل تنظيف',
      cue: 'لا اسم عليها، ورائحتها نفاذة.',
      safe: 'على كل زجاجة اسم ما فيها.',
      fix: [
        ['أعد السائل إلى عبوته الأصلية', 4, 3, 'bin'],
        ['ألصق عليها: خطر', 2, 2, 'note'],
        ['أبعدها إلى آخر الطاولة', 1, 1, 'arrow'],
      ],
      out: ['شرب وليد من زجاجة عليها اسمه.', 'قرأ وليد الملصق، وترك الزجاجة.', 'أبعد وليد الزجاجة عن فمه.', 'شرب وليد رشفة، فأحرقت حلقه.'],
      wk: { 2: 'وجدها في مكانها الجديد، وظنها ماءه.' },
      ev: [
        'use',
        {
          dx: 44,
          pose: 'reach',
          px: 26,
          y: -104,
          hit: 'sick',
          T: 1.45,
          word: 'لا تشرب!',
          start: (h, w) => {
            h.take = 1;
            w.prop = BOTL;
            w.arms = null;
            setPose(w, 'drink');
          },
          sp: 'drink',
          mid: async (w, h) => {
            setPose(w, 'look');
            w.q.hd.t = 0.3;
            await wait(0.45);
            w.mood = 'shock';
            h.take = 0;
            w.prop = null;
            setPose(w, 'halt');
            snd.wood();
            good(668, -66, 40);
            await wait(0.4);
          },
          after: async (w, h) => {
            h.take = 0;
            snd.wood();
            setPose(w, 'cough');
            await wait(0.4);
          },
        },
      ],
      W: {},
      F: { 0: { dx: 46, s: 'wood' }, 1: { dx: 46, s: 'card' }, 2: { dx: 46, s: 'wood' } },
      A(g, { s, m, w, h }) {
        oval(g, 0, 8, 36, 4, '#0B101A44');
        box(g, -30, -46, 60, 6, '#59636E');
        box(g, -30, -46, 60, 2, '#8D99A6');
        for (const x of [-26, 20]) box(g, x, -40, 6, 48, '#3E474A');
        box(g, -24, -14, 48, 4, '#3E474A');
        const X = lerp(-8, 17, w),
          bt = (x, y, lab, o = {}) => {
            rr(g, x - 9, y - 34, 18, 34, 5, '#CFE8F1');
            rr(g, x - 9, y - (o.lv || 24), 18, o.lv || 24, 4, o.c || '#8CC9DE');
            rr(g, x - 4, y - 41, 8, 8, 2, '#2F86C6');
            box(g, x - 7, y - 31, 3, 24, '#FFFFFF77');
            if (lab === 'x') ghs(g, x, y - 15, 0.42);
            else if (lab) {
              box(g, x - 9, y - 23, 18, 12, '#FFFDF6');
              txt(g, lab, x, y - 14, '800 7.500px ' + F1, '#20242B');
            }
          };
        if (s < 1 && !h.take) {
          g.save();
          g.globalAlpha = h.on ? 1 - s : 0;
          bt(X, -46, m > 0.5 ? 'x' : null, { c: '#A9D3BE' });
          if (m < 0.5 && h.on && s < 0.2)
            for (let i = 0; i < 3; i++) {
              const t = (clk * 0.45 + i * 0.33) % 1;
              g.strokeStyle = `rgba(169,211,190,${0.75 * (1 - t)})`;
              g.lineWidth = 2.2;
              g.beginPath();
              g.moveTo(X - 4 + i * 4, -90 - t * 20);
              g.quadraticCurveTo(X + 2 + i * 4 + Math.sin(clk * 3 + i) * 4, -97 - t * 20, X - 4 + i * 4, -104 - t * 20);
              g.stroke();
            }
          g.restore();
        }
        if ((s > 0.4 || !h.on) && !h.take) {
          g.save();
          g.globalAlpha = h.on ? clamp((s - 0.4) * 3, 0, 1) : 1;
          bt(-8, -46, 'وليد');
          g.restore();
        }
        if (s > 0.4 || !h.on) {
          g.save();
          g.globalAlpha = h.on ? clamp((s - 0.4) * 3, 0, 1) : 1;
          jerry(g, 4, -46, 20, 26, '#E3E8E6', '#B4BDBA');
          txt(g, 'منظف', 12, -54, '800 6.500px ' + F1, '#20242B');
          g.restore();
        }
      },
    },
    weld: {
      k: 'fire',
      x: 860,
      tag: [-96, -150],
      at: [-6, -100],
      r: 62,
      w: 10,
      who: 'hasan',
      near: 'عند خزائن الحريق',
      cx: 60,
      t: 'لحام بجوار خزانة مذيبات مفتوحة',
      cue: 'يطير الشرر إلى مترين، وبخار المذيب يصله.',
      safe: 'الخزانة مغلقة، ولا لحام بجوارها.',
      fix: [
        ['انقل اللحام إلى الورشة', 6, 3, 'out'],
        ['أغلق الخزانة وضع ستارة لحام', 4, 2, 'cover'],
        ['ضع طفاية بجوارها', 3, 1, 'ext'],
      ],
      out: [
        'الخزانة مغلقة، واللحام في الورشة.',
        'أوقفت الستارة الشرر.',
        'أوقف حسن اللحام قبل أن تصل شرارة.',
        'وصلت شرارة إلى المذيبات، فاشتعلت.',
      ],
      wk: { 2: 'أطفأتها الطفاية بعد أن احترقت الخزانة.' },
      ev: [
        'burn',
        {
          sx: -8,
          sy: -86,
          far: 128,
          cx: 44,
          s0: 330,
          pose: 'crouch',
          big: 1.25,
          f: (h, dt, k) => {
            for (let i = 0; i < 2; i++)
              if (Math.random() < dt * 60)
                fx.push({
                  k: 'bit',
                  x: 948,
                  y: -4,
                  vx: -60 - Math.random() * 190,
                  vy: -60 - Math.random() * 220,
                  g: 420,
                  r: 3,
                  a: 0,
                  va: 3,
                  col: Math.random() < 0.5 ? '#FFE27A' : '#FF9A3A',
                  l: 0.6,
                  L: 0.6,
                });
            if (Math.random() < dt * 10) flash(948, -4, 70, '190,225,255', 0.08);
            if (Math.random() < dt * 14) noise(0.05, 0.1, { f: 5200, q: 3 });
          },
          mid: async (w, h) => {
            setPose(w, 'crouch');
            for (let i = 0; i < 14; i++) {
              fx.push({
                k: 'bit',
                x: 962,
                y: -4,
                vx: -40 - Math.random() * 90,
                vy: -90 - Math.random() * 120,
                g: 420,
                r: 3,
                a: 0,
                va: 3,
                col: '#FFC21A',
                l: 0.35,
                L: 0.4,
              });
              if (i % 3 === 0) {
                flash(962, -4, 60, '190,225,255', 0.1);
                noise(0.05, 0.1, { f: 5200, q: 3 });
              }
              await wait(0.06);
            }
            good(930, -70, 50);
          },
        },
      ],
      W: { 2: ['ext', 22, 34] },
      F: { 0: { dx: 110, p: 'push', mv: 34, s: 'metal' }, 1: { dx: 60, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        const op = h.on ? 1 - ease(clamp(Math.max(s, m) * 2, 0, 1)) : 0;
        if (op > 0) {
          box(g, -46, -200, 84, 192, h.burnt ? '#1B1816' : '#3A2E14');
          if (!h.burnt)
            for (const [y, i] of [
              [-140, 0],
              [-78, 1],
              [-14, 2],
            ]) {
              box(g, -46, y, 84, 4, '#B98500');
              for (let j = 0; j < 3; j++) {
                jerry(
                  g,
                  -42 + j * 27,
                  y,
                  23,
                  40,
                  ['#C9402F', '#2F86C6', '#E3E8E6'][(i + j) % 3],
                  ['#8E2A20', '#1D5F92', '#B4BDBA'][(i + j) % 3],
                );
              }
            }
          const X = 38 + 44 * op;
          poly(g, '#F2B705', 38, -206, X, -196, X, 12, 38, -2);
          poly(g, '#B98500', 38, -206, 43, -205, 43, -1, 38, -2);
          if (!h.burnt && h.st !== 'strong')
            for (let i = 0; i < 3; i++) {
              const t = (clk * 0.4 + i * 0.33) % 1;
              g.strokeStyle = `rgba(143,199,222,${0.7 * (1 - t)})`;
              g.lineWidth = 2.6;
              g.beginPath();
              g.moveTo(-30 + i * 24, -70 - t * 20);
              g.quadraticCurveTo(-20 + i * 24 + Math.sin(clk * 2 + i) * 6, -82 - t * 20, -30 + i * 24, -94 - t * 20);
              g.stroke();
            }
        }
        if (h.on && s < 1) {
          g.save();
          g.globalAlpha = 1 - s;
          g.translate(ease(s) * 60, 0);
          oval(g, 150, WALK - 4, 40, 5, '#0B101A44');
          rr(g, 120, -10, 60, 42, 5, '#2F6B8F');
          rr(g, 120, -10, 60, 10, 4, '#5A95B8');
          box(g, 128, 6, 20, 16, '#20242B');
          oval(g, 164, 14, 7, 7, '#F2C119');
          for (const x of [130, 170]) oval(g, x, WALK - 5, 6, 6, '#15181C');
          rr(g, 142, -22, 16, 12, 3, '#20242B');
          g.strokeStyle = '#20242B';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(122, 20);
          g.quadraticCurveTo(108, 44, 96, 30);
          g.quadraticCurveTo(84, 14, 92, 4);
          g.stroke();
          line(g, 5, '#59636E', 92, 4, 86, -8);
          if (!(h.e > 0) && m < 0.5 && (clk * 0.8) % 1 < 0.14)
            radial(g, 86, -10, 16, [
              [0, 'rgba(255,200,90,.9)'],
              [1, 'rgba(255,200,90,0)'],
            ]);
          rr(g, 188, 14, 24, 28, 9, '#38424D');
          rr(g, 192, 20, 16, 9, 2, '#4E9F5B');
          g.restore();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          line(g, 5, '#59636E', 56, WALK + 4, 56, -168);
          line(g, 5, '#59636E', 56, -168, 86, -168);
          for (let i = 0; i < 4; i++) rr(g, 56 + i * 8, -164, 9, 190 * q, 2, i % 2 ? '#C64F10' : '#F26B21');
          g.restore();
        }
      },
      bt(g) {
        box(g, -46, -206, 84, 204, '#1B181677');
      },
    },
    hoist: {
      k: 'fall',
      x: 1237,
      tag: [46, -210],
      at: [0, -262],
      r: 62,
      w: 9,
      who: 'salwa',
      near: 'بعد حامل البراميل',
      cz: 1.2,
      cy: -190,
      t: 'حبل رافعة بدأ ينقطع',
      cue: 'يحمل برميلا وزنه 200 كيلو.',
      safe: 'الحبل جديد، والبرميل على الأرض.',
      fix: [
        ['أنزل البرميل وغير الحبل', 6, 3, 'rope'],
        ['أغلق المكان تحته بحاجز', 3, 2, 'tape'],
        ['اكتب: حمل معلق', 1, 1, 'note'],
      ],
      out: [
        'البرميل على الأرض، ولا شيء معلق.',
        'انقطع الحبل، ووقع البرميل داخل الحاجز.',
        'ابتعدت سلوى، ووقع البرميل مكانها.',
        'وقع البرميل، وضرب كتف سلوى.',
      ],
      wk: { 2: 'علقت الورقة على الحائط، والبرميل فوق رأسها.' },
      ev: [
        'drop',
        {
          ox: 0,
          oy: -150,
          wx: 12,
          w: 56,
          h: 78,
          p: 'can',
          s: 'crack',
          tilt: 0.05,
          va: 0.5,
          rest: 0.05,
          land: 'thud',
          hurt: 'arm',
          cols: ['#2F6B8F', '#5A95B8', '#214E6B'],
          n: 14,
          art: (g, x, y) => drumU(g, x + 28, y),
          on: (h) => {
            h.burst = 1;
          },
          mid: async (w, h) => {
            await lane(w, 94);
            go(w, 1090, 150, 'carry');
            await wait(0.4);
            h.hide = 1;
            h.burst = 1;
            snd.crack();
            await new Promise((r) =>
              crate(1237, -150, {
                vx: 0,
                vy: 10,
                va: 0.3,
                w: 56,
                h: 78,
                fl: WALK - 4,
                rest: 0.03,
                art: (g, x, y) => drumU(g, x + 28, y),
                on: () => {
                  snd.thud();
                  boom(1);
                  dust(1237, WALK, 14);
                  r();
                },
              }),
            );
            await wait(0.35);
          },
        },
      ],
      W: { 1: ['tape', 0, WALK + 26, '', { w: 150, front: 1 }], 2: ['note', 58, -140, 'حمل|معلق', { fs: 12 }] },
      F: { 0: { dx: 54, p: 'pull', s: 'metal' }, 1: { dx: 0 } },
      A(g, { s, m, h }) {
        const k = ease(s),
          by = lerp(-150, WALK * 0.4, k);
        box(g, -44, -474, 88, 12, '#59646A');
        rr(g, -16, -464, 32, 22, 4, '#E3B62B');
        oval(g, 0, -444, 9, 9, '#38424D');
        const top = -442,
          hk = by - 108;
        if (h.burst) {
          line(g, 4, '#C9A878', 0, top, 2 + Math.sin(clk * 4) * 3, -330);
          for (const a of [-6, 0, 7]) line(g, 1.8, '#E9D3A8', 2, -330, a + Math.sin(clk * 5) * 3, -316);
        } else {
          const n = s > 0.5 ? '#4C86B4' : '#C9A878';
          line(g, s > 0.5 ? 5 : 4.5, n, 0, top, 0, hk);
          if (s < 0.5) {
            const y = -300;
            box(g, -5, y - 12, 10, 24, '#5A6B62');
            line(g, 1.7, '#E9D3A8', -1, y - 13, -1, y + 13);
            for (const [a, b, c] of [
              [-2, -12, -13],
              [2, -12, 12],
              [-1, 12, -11],
              [1, 12, 13],
              [0, -12, 7],
            ])
              line(g, 1.7, '#C9A878', a, y + b, c, y + b * 0.35);
            for (let i = 0; i < 8; i++) line(g, 1.2, '#A8865A', -2.5, -430 + i * 15, 2.5, -425 + i * 15);
          }
        }
        if (!h.burst) {
          poly(g, '#38424D', 0, hk, -30, by - 76, -25, by - 76, 0, hk + 8, 25, by - 76, 30, by - 76);
          oval(g, 0, hk, 5, 5, '#59636E');
        }
        if (!h.hide) {
          g.save();
          g.translate(0, by - 78);
          g.rotate(h.a + (s < 0.5 ? Math.sin(clk * 1.2) * 0.025 : 0));
          drumU(g, 0, 78);
          g.restore();
        }
        if (s > 0.9) oval(g, 0, by + 2, 36, 4, '#0B101A33');
      },
    },
    ibct: {
      k: 'burn',
      x: 1488,
      tag: [-30, -150],
      at: [14, -30],
      r: 62,
      w: 9,
      who: 'reda',
      near: 'تحت اسم المخزن',
      t: 'خزان على منصة مكسورة',
      cue: 'فيه ألف لتر صودا كاوية، وقد مال.',
      safe: 'الخزان مستقيم على منصة سليمة.',
      fix: [
        ['انقله إلى منصة سليمة', 9, 3, 'push'],
        ['ادعم المنصة بقائمتين', 4, 2, 'up'],
        ['ضع أمامه أكياس رمل', 3, 1, 'wall'],
      ],
      out: [
        'الخزان مستقيم على منصة جديدة.',
        'مالت المنصة قليلا، ثم حملتها القائمتان.',
        'ابتعد رضا قبل أن ينقلب الخزان.',
        'انقلب الخزان، ووصل السائل إلى ساق رضا.',
      ],
      wk: { 2: 'أوقف الرمل السائل، ولم يوقف الخزان.' },
      ev: [
        'topple',
        {
          dir: 1,
          wx: 112,
          len: 118,
          fc: -1,
          pose: 'clip',
          p: 'clip',
          mx: 30,
          my: -70,
          s: 'wood',
          tf: 0.36,
          cols: ['#E6E2CE', '#BFE6F5', '#A87A45'],
          on: (h) => {
            h.burst = 1;
            snd.spray();
            burst(1600, WALK - 8, 30, ['#CFE6C9', '#E9F6E4', '#FFFFFF'], 300, 6);
            ring(1600, WALK - 4, 90, '#E9F6E4', 0.6, 6);
            anim(1.2, (k) => (h.e = out3(k)));
          },
        },
      ],
      W: {},
      F: { 0: { dx: -86, p: 'push', mv: 14, s: 'wood' }, 1: { dx: 90, p: 'crouch', s: 'metal' }, 2: { dx: 98, p: 'crouch', s: 'wood' } },
      A(g, { s, m, w, h }) {
        if (h.burst) {
          const e = h.e || 0;
          g.fillStyle = '#CFE6C9CC';
          g.beginPath();
          g.ellipse(120, WALK + 4, 30 + e * 120, 6 + e * 13, 0, 0, TAU);
          g.fill();
          oval(g, 100, WALK, 20 + e * 50, 2 + e * 3, '#FFFFFF88');
        }
        const t = 0.085 * (1 - s) * (1 - m),
          a = t + h.a * 1.42;
        g.save();
        if (s < 1 && h.on) {
          for (const x of [-52, -8]) {
            box(g, x, -2, 14, 8, '#8A6236');
          }
          poly(g, '#A87A45', -58, -10, 56, -3, 56, 2, -58, -4);
          if (m < 1) {
            g.save();
            g.globalAlpha = 1 - m;
            poly(g, '#8A6236', 30, 6, 52, -1, 56, 5, 36, 9);
            poly(g, '#C69A62', 22, 0, 44, 8, 42, 11, 20, 4);
            g.restore();
          }
        }
        g.translate(56, 4);
        g.rotate(a);
        g.translate(-56, -4);
        if (s >= 1 || !h.on) ibc(g, -58, 4, '#E6E2CE');
        else {
          const y = 4;
          rr(g, -53, y - 112, 106, 96, 9, '#E6E2CE');
          box(g, -53, y - 70, 106, 46, '#B9D6A855');
          g.strokeStyle = '#9AA7A4';
          g.lineWidth = 3;
          for (let i = 0; i <= 5; i++) {
            g.beginPath();
            g.moveTo(-55 + i * 22, y - 114);
            g.lineTo(-55 + i * 22, y - 14);
            g.stroke();
          }
          for (const k of [-114, -90, -64, -40, -15]) {
            g.beginPath();
            g.moveTo(-56, y + k);
            g.lineTo(56, y + k);
            g.stroke();
          }
          rr(g, -14, y - 124, 28, 12, 3, '#C23B2C');
          rr(g, -20, y - 86, 40, 30, 2, '#F6F1E4');
          box(g, -58, y - 14, 116, 5, '#A87A45');
        }
        ghs(g, 0, -67, 0.72, 'acid');
        g.restore();
        if (m > 0) {
          const q = out3(m);
          g.globalAlpha = clamp(m * 2, 0, 1);
          for (const x of [22, 48]) {
            box(g, x - 4, 8 - 16 * q, 8, 16 * q, '#D8402F');
            rr(g, x - 11, 5, 22, 6, 2, '#8E2A20');
          }
          g.globalAlpha = 1;
        }
        if (w > 0) {
          const q = out3(w);
          g.save();
          g.globalAlpha = clamp(w * 2, 0, 1);
          g.translate(92, 26 + (1 - q) * 14);
          for (const [x, y, i] of [
            [-26, 0, 0],
            [14, 0, 1],
            [-8, -15, 2],
          ])
            sack(g, x, y, 44, i);
          g.restore();
        }
      },
    },
    earth: {
      k: 'boom',
      x: 1660,
      tag: [-60, -116],
      at: [10, -46],
      r: 58,
      w: 10,
      who: 'saeed',
      near: 'قبل الأسطوانات',
      t: 'نقل مذيب بلا سلك تأريض',
      cue: 'السائل يحتك بالمعدن، فتخرج شرارة صغيرة.',
      safe: 'البرميل والوعاء موصولان بالأرض بسلك.',
      fix: [
        ['صل البرميل والوعاء بالأرض', 4, 3, 'plug'],
        ['ركب مروحة تطرد البخار', 3, 2, 'fan'],
        ['اكتب: صب ببطء', 1, 1, 'note'],
      ],
      out: [
        'خرجت الشحنة إلى الأرض، لا إلى البخار.',
        'خرجت شرارة، ولم تجد بخارا يشتعل.',
        'ابتعد سعيد قبل الشرارة.',
        'أشعلت شرارة البخار، ودفع الانفجار سعيد.',
      ],
      wk: { 2: 'صب ببطء، وخرجت الشرارة عند آخر قطرة.' },
      ev: [
        'blast',
        {
          dx: 74,
          px: 22,
          y: -26,
          R: 270,
          pose: 'stoop',
          cols: ['#FF8A3A', '#FFC21A', '#fff'],
          f: (h, dt, k) => {
            if (Math.random() < dt * (4 + k * 18)) {
              burst(1684, -30, 2, ['#CFF1FF', '#FFF6C8'], 110, 3);
              snd.spark();
            }
          },
          on: (h) => {
            h.burst = 1;
            h.fx = 24;
            h.fy = -12;
            anim(0.25, (k) => (h.fire = k * 0.9))
              .then(() => wait(1))
              .then(() => anim(0.9, (k) => (h.fire = 0.9 * (1 - k))));
          },
          mid: async (w, h) => {
            for (let i = 0; i < 4; i++) {
              burst(1684, -30, 2, ['#CFF1FF', '#FFF6C8'], 110, 3);
              snd.spark();
              await wait(0.14);
            }
            good(1684, -30, 44);
            await wait(0.2);
          },
        },
      ],
      W: { 1: ['fan', -46, -158, '', { r: 26 }], 2: ['note', 56, -124, 'صب|ببطء', { fs: 12.5 }] },
      F: { 0: { dx: 72, p: 'crouch', s: 'metal' }, 1: { dx: 4, p: 'up', s: 'metal' } },
      A(g, { s, m, h }) {
        oval(g, -6, 10, 72, 6, '#0B101A44');
        for (const x of [-62, -6]) poly(g, '#4A5358', x, 8, x + 7, 8, x + 13, -32, x + 6, -32);
        box(g, -60, -34, 70, 6, '#59646A');
        rr(g, -62, -92, 76, 58, 12, h.burst ? '#3A3330' : '#A33A2C');
        for (const x of [-50, -26, -2]) box(g, x, -92, 5, 58, h.burst ? '#26211F' : '#7C271D');
        rr(g, -62, -92, 76, 12, 8, h.burst ? '#4A423E' : '#C9604F');
        ghs(g, -24, -62, 0.62, 'fire');
        rr(g, 12, -50, 14, 7, 2, '#C9A640');
        box(g, 22, -54, 4, 12, '#C9A640');
        rr(g, 20, -46, 6, 8, 1, '#8A6E1E');
        if (!h.burst) {
          if (h.on || 1) {
            const t = (clk * 3) % 1;
            line(g, 3, '#BFE0EC', 23, -38, 23, -12);
            oval(g, 23, -34 + t * 20, 2.5, 4, '#E9F6FB');
          }
        }
        poly(g, '#8D99A6', 4, -20, 44, -20, 40, 10, 8, 10);
        poly(g, '#C9D3DA', 4, -20, 14, -20, 16, 10, 8, 10);
        oval(g, 24, -20, 20, 5, '#59636E');
        oval(g, 24, -20, 16, 3.5, '#A9D3E2');
        if (s < 0.5 && h.on && !h.burst) {
          for (let i = 0; i < 3; i++) {
            const t = (clk * 0.4 + i * 0.33) % 1;
            g.strokeStyle = `rgba(191,224,236,${0.8 * (1 - t) * (1 - m * 0.8)})`;
            g.lineWidth = 2.6;
            g.beginPath();
            g.moveTo(10 + i * 14, -26 - t * 22);
            g.quadraticCurveTo(18 + i * 14 + Math.sin(clk * 2 + i) * 6, -38 - t * 22, 10 + i * 14, -50 - t * 22);
            g.stroke();
          }
          if ((clk * 1.1) % 1 < 0.14)
            for (let i = 0; i < 4; i++) {
              const a = Math.random() * TAU;
              line(g, 1.7, '#CFF1FF', 26, -26, 26 + Math.cos(a) * 13, -26 + Math.sin(a) * 10);
            }
        }
        if (s > 0) {
          const q = clamp(s * 1.6, 0, 1);
          g.save();
          g.globalAlpha = clamp(s * 3, 0, 1);
          g.strokeStyle = '#6CC24A';
          g.lineWidth = 4;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(-40, -92);
          g.bezierCurveTo(-40, -120, 64, -116, 66, lerp(-90, 14, q));
          g.stroke();
          g.strokeStyle = '#F2C119';
          g.lineWidth = 1.8;
          g.setLineDash([5, 5]);
          g.beginPath();
          g.moveTo(-40, -92);
          g.bezierCurveTo(-40, -120, 64, -116, 66, lerp(-90, 14, q));
          g.stroke();
          g.setLineDash([]);
          g.strokeStyle = '#6CC24A';
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(42, -14);
          g.quadraticCurveTo(56, -16, 66, -4);
          g.stroke();
          box(g, 63, -6, 6, 20, '#C9824A');
          rr(g, 56, 10, 20, 6, 2, '#59636E');
          for (const [x, y] of [
            [-40, -92],
            [42, -14],
          ])
            rr(g, x - 5, y - 5, 10, 8, 2, '#D8402F');
          g.restore();
        }
      },
    },
    rocket: {
      k: 'crash',
      x: 1996,
      tag: [44, -120],
      at: [0, -70],
      r: 56,
      w: 9,
      who: 'yaser',
      near: 'بعد الأسطوانات المربوطة',
      cz: 1.2,
      cy: -96,
      t: 'أسطوانة غاز واقفة بلا سلسلة',
      cue: 'إذا وقعت وانكسر رأسها انطلقت كالصاروخ.',
      safe: 'الأسطوانة مربوطة، ورأسها مغطى.',
      fix: [
        ['اربطها بسلسلة وغط رأسها', 4, 3, 'lock'],
        ['ضعها على عربة الأسطوانات', 3, 2, 'cart'],
        ['اكتب: لا تلمسها', 1, 1, 'note'],
      ],
      out: [
        'لمسها ياسر، ولم تتحرك.',
        'مالت العربة قليلا، وبقيت الأسطوانة فوقها.',
        'ابتعد ياسر، وانطلقت الأسطوانة وحدها.',
        'وقعت الأسطوانة، وضربت ساقي ياسر.',
      ],
      wk: { 2: 'لمسها طرف العبوة التي يحملها.' },
      ev: [
        async (h, d) => {
          const w = place(crew.yaser, d.x + 280),
            me = d.x - 120;
          look(d.x - 10, 1.12, -96);
          stand(me);
          w.prop = held('can');
          w.mood = 'focus';
          const push = async () => {
            snd.metal();
            w.q.lean.s = 2;
          };
          if (h.lv >= 2) {
            const st = h.lv === 3;
            await go(w, d.x + 40, 130, 'carry');
            await push();
            await anim(0.7, (k) => (h.a = Math.sin(k * 17) * (st ? 0.012 : 0.05) * (1 - k)));
            good(d.x, -90, 54);
            result('rocket', st ? 'strong' : 'medium');
            await wait(0.8);
            await lane(w, 94);
            leave(w, d.x - 330, 140, 'carry');
            await wait(0.7);
            return;
          }
          await go(w, d.x + 42, 130, 'carry');
          await push();
          let q = 0;
          const R = await danger({
            m: w,
            T: 1.45,
            p: () => [d.x + h.a * 70, -90],
            rr: 64,
            f: (dt, k) => {
              h.a = Math.sin(clk * 7) * 0.06 * (1 - k * 0.6) - 0.3 * k * k;
              q -= dt;
              if (q < 0) {
                q = 0.26;
                snd.metal();
              }
            },
          });
          const fly1 = async (kick) => {
            const a0 = h.a;
            await anim(0.24, (k) => (h.a = lerp(a0, -1.5708, k * k)));
            snd.crash();
            boom(0.9);
            dust(d.x - 50, WALK, 10);
            h.burst = 1;
            await wait(0.1);
            snd.spray();
            const t0 = clk;
            let v = 120;
            h.tk = (dt) => {
              v = Math.min(900, v + 1500 * dt);
              h.px -= v * dt;
              h.e = Math.sin(clk * 40) * 3;
              const tail = d.x + h.px + 4;
              for (let i = 0; i < 3; i++)
                fx.push({
                  k: 'puff',
                  x: tail + Math.random() * 10,
                  y: WALK - 14 + (Math.random() - 0.5) * 8,
                  vx: 180 + Math.random() * 120,
                  vy: (Math.random() - 0.5) * 60,
                  g: 0,
                  r: 7,
                  col: '#F4F8FA',
                  l: 0.5,
                  L: 0.5,
                });
              if (Math.random() < dt * 12) snd.spray();
            };
            until(() => d.x + h.px - 110 < av.x + 30).then(() => {
              av.vz = 300;
              av.mood = 'shock';
              setPose(av, 'up');
            });
            await until(() => h.px < -620);
            h.tk = null;
            h.hide = 1;
            snd.crash();
            boom(1.3);
            setPose(av, 'idle');
            av.mood = 'calm';
          };
          if (R === 'save') {
            toss(w, 'can', { vx: 40, vy: -160 });
            w.arms = null;
            w.mood = 'shock';
            const m = go(w, d.x + 170, 300);
            await wait(0.15);
            await fly1();
            await m;
            w.d = -1;
            setPose(w, 'shock');
            result('rocket', 'save');
            await wait(1.1);
            w.mood = 'calm';
            leave(w, d.x + 360, 150);
            await wait(0.35);
          } else {
            const f = fly1();
            await wait(0.2);
            await REACT.knock(w, h, d, { p: 'can', D: 1, dx: 62 });
            await f;
            result('rocket', 'hit');
            await wait(1.6);
          }
        },
        {},
      ],
      W: { 2: ['note', 0, -64, 'لا تلمسها', { fs: 9, w: 44, h: 18 }] },
      F: { 0: { dx: 50, p: 'reach', s: 'metal' }, 1: { dx: 54, p: 'pull', s: 'metal' } },
      A(g, { s, m, h }) {
        if (h.hide) return;
        const C = ['#A33A2C', '#D9705A', '#7C271D', '#F4F1E6'];
        if (s > 0) {
          const q = out3(s);
          g.globalAlpha = clamp(s * 2, 0, 1);
          rr(g, -30, -96, 60, 8, 2, '#59636E');
          for (const x of [-26, 20]) box(g, x, -96, 6, 100, '#59636E');
          g.globalAlpha = 1;
        }
        if (m > 0) {
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          line(g, 5, '#2F6B8F', 26, 4, 34, -120);
          line(g, 5, '#2F6B8F', 34, -120, 46, -124);
          box(g, -20, 6, 48, 5, '#2F6B8F');
          oval(g, 28, 9, 9, 9, '#15181C');
          oval(g, 28, 9, 4, 4, '#8D99A6');
          g.restore();
        }
        g.save();
        if (h.burst) {
          oval(g, h.px - 54, WALK + 2, 60, 5, '#0B101A44');
          g.translate(h.px, WALK - 14 + (h.e || 0) * 0.4);
          g.rotate(-1.5708);
        } else {
          oval(g, 0, 8, 20, 4, '#0B101A44');
          g.translate(h.a < 0 ? -13 : 13, 6);
          g.rotate(h.a);
          g.translate(h.a < 0 ? 13 : -13, 0);
        }
        gasCyl(g, 0, 0, C);
        txt(g, 'غاز', 0, -46, '800 11px ' + F1, '#7C271D');
        if (s > 0.5) {
          const q = (s - 0.5) * 2;
          g.globalAlpha = q;
          g.fillStyle = '#F2C119';
          g.beginPath();
          g.moveTo(-11, -106);
          g.lineTo(-9, -128);
          g.quadraticCurveTo(0, -136, 9, -128);
          g.lineTo(11, -106);
          g.fill();
          g.globalAlpha = 1;
        }
        g.restore();
        if (s > 0.2) {
          g.save();
          g.globalAlpha = clamp((s - 0.2) * 3, 0, 1);
          g.strokeStyle = '#C3CCD4';
          g.lineWidth = 4;
          g.setLineDash([6, 3]);
          g.beginPath();
          g.moveTo(-27, -70);
          g.quadraticCurveTo(0, -56, 26, -70);
          g.stroke();
          g.setLineDash([]);
          rr(g, 18, -76, 12, 12, 2, '#F2C119');
          g.restore();
        }
        if (m > 0.4) {
          g.globalAlpha = (m - 0.4) / 0.6;
          box(g, -15, -84, 46, 5, '#F26B21');
          box(g, -15, -34, 46, 5, '#F26B21');
          g.globalAlpha = 1;
        }
      },
    },
    mixg: {
      k: 'gas',
      x: 2190,
      tag: [-82, -60],
      at: [0, -28],
      r: 58,
      w: 10,
      who: 'mona',
      near: 'قبل الطفاية',
      t: 'حمض بجوار الكلور',
      cue: 'العبوتان تسربان، وإذا اختلطا خرج غاز سام.',
      safe: 'الحمض وحده، والكلور في غرفة أخرى.',
      fix: [
        ['انقل الكلور إلى غرفة أخرى', 6, 3, 'split'],
        ['ضع كل عبوة في حوض', 4, 2, 'bin'],
        ['وزع كمامات ورق', 1, 1, 'mask'],
      ],
      out: [
        'الحمض وحده، ولا شيء يختلط به.',
        'بقي كل سائل في حوضه.',
        'خرجت منى قبل أن يصل إليها الغاز.',
        'اختلط السائلان، وخنق الغاز الأصفر منى.',
      ],
      wk: { 2: 'كمامة الورق توقف الغبار، لا الغاز.' },
      ev: [
        'gas',
        {
          dx: 54,
          gx: 0,
          gy: -26,
          gw: 120,
          gh: 70,
          col: '#C9D24A',
          n: 24,
          pose: 'stoop',
          mid: async (w, h) => {
            setPose(w, 'look');
            good(2190, -24, 60);
            await wait(0.55);
          },
        },
      ],
      W: { 2: ['mask', -106, 26] },
      F: { 0: { dx: 62, p: 'carry', mv: 44, s: 'wood' }, 1: { dx: 66, p: 'crouch', s: 'metal' } },
      gl: (h) => (h.on && h.st !== 'strong' && h.st !== 'medium' ? [2190, -20, 46, 0.26 + Math.sin(clk * 2.2) * 0.05, '200,214,70'] : null),
      A(g, { s, m, h }) {
        const k = ease(s),
          on = h.on;
        oval(g, 0, 10, 80, 6, '#0B101A44');
        const can = (x, y, c, d, t, z) => {
          jerry(g, x - 25, y, 50, 62, c, d);
          rr(g, x - 19, y - 40, 34, 20, 2, '#F6F1E4');
          txt(g, t, x - 2, y - 25.5, '800 13px ' + F1, '#20242B');
          ghs(g, x - 3, y - 9, 0.42, z);
        };
        if (on && s < 1) {
          g.save();
          g.globalAlpha = (1 - k) * (1 - m);
          g.fillStyle = '#D9A53ACC';
          g.beginPath();
          g.ellipse(-26, 14, 40, 7, 0, 0, TAU);
          g.fill();
          g.fillStyle = '#BFE6D2CC';
          g.beginPath();
          g.ellipse(28, 15, 38, 7, 0, 0, TAU);
          g.fill();
          g.fillStyle = '#C9D24A';
          g.beginPath();
          g.ellipse(2, 15, 13, 5, 0, 0, TAU);
          g.fill();
          for (let i = 0; i < 4; i++) {
            const t = (clk * 0.45 + i * 0.25) % 1;
            oval(g, -4 + i * 5 + Math.sin(clk * 2 + i) * 5, 8 - t * 52, 5 + t * 12, 5 + t * 9, `rgba(201,210,74,${0.55 * (1 - t)})`);
          }
          g.restore();
        }
        can(-32, 6, '#C9402F', '#8E2A20', 'حمض', 'acid');
        if (on && s < 1) {
          g.save();
          g.globalAlpha = 1 - k;
          can(32 + k * 60, 6 - k * 30, '#E3E8E6', '#B4BDBA', 'كلور');
          g.restore();
        }
        if (m > 0) {
          const q = out3(m);
          g.save();
          g.globalAlpha = clamp(m * 2, 0, 1);
          for (const x of [-34, 32]) {
            poly(g, '#F2C119', x - 32, -8 * q, x + 32, -8 * q, x + 29, 16, x - 29, 16);
            poly(g, '#B98500', x + 18, -8 * q, x + 32, -8 * q, x + 29, 16, x + 18, 16);
            box(g, x - 34, -10 * q, 68, 4, '#FFE07A');
          }
          g.restore();
        }
      },
    },
  },
});
