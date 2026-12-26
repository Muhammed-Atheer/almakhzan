/* ---------- المخازن: لكل واحد رسامه ---------- */
const PAINT = {
  goods: paintGoods,
  /* 2: الورق والكتب، طوب قديم وخشب */
  paper(g, L, R, W0, rn) {
    wBrick(g, L, R, -480, 0, ['#8E5A44', '#7C4A37', '#9C6750', '#6E4030', '#5B352799'], rn);
    dado(g, L, R, -84, ['#4A3A30', '#3A2D25'], ['#C9A25E', '#E9CB8E']);
    for (let x = L; x < R; x += 88) {
      box(g, x, -78, 2, 78, '#2C221C');
      rr(g, x + 12, -66, 64, 50, 2, '#52423600');
    }
    cBeams(g, L, R, ['#241A14', '#3A2A20', '#5C4230', '#3F2C1F', '#8A6648']);
    for (const x of [205, 690, 1175]) if (x < W0 - 420) winArch(g, x - 46, -452, 92, 150, ['#3A2A20', '#C9B08A']);
    floorWood(g, L, R, ['#5E452F', '#8A6646', '#6E5038', '#4A3423'], rn);
    box(g, L, 15, R - L, 3, '#C9A25E');
    box(g, L, 80, R - L, 4, '#C9A25E');
    wayOut(g);
    sign(g, 'الورق', 985, -232, ['#F6EAD0', '#4A2C1F'], { wear: '#8E5A44', mw: 330 });
    box(g, 850, -196, 270, 5, '#C9A25E');
    safeExt(g, 196);
    rackFull(g, 372, 236, RK.wood, ['ream', 'book', 'book', 'box'], 'ورق');
    rackFull(g, 1170, 236, RK.wood, ['ream', 'book', ['roll', 52], 'book'], 'كتب');
    /* مكتب وفوقه أوراق */ bench(g, 636, 120);
    rr(g, 664, -112, 56, 38, 3, '#2B323B');
    rr(g, 668, -108, 48, 30, 2, '#6FA8C4');
    box(g, 688, -74, 8, 8, '#2B323B');
    GOODS.ream(g, 726, -66, 24, 34, 1);
    for (let i = 0; i < 4; i++) rr(g, 640 + i * 3, -70 - i * 2.5, 22, 2.4, 1, '#F6F1E4');
  },
  /* 3: الملابس، جدران فاتحة وحمالات تمشي في السقف */
  cloth(g, L, R, W0, rn) {
    wPanel(g, L, R, -480, 0, ['#E9D8CB', '#DCC3B2', '#C9AC98', '#F6ECE3'], 160);
    dado(g, L, R, -104, ['#3F7F82', '#2F6669'], ['#F0E4CC', '#FFFFFF']);
    for (let x = L; x < R; x += 54) box(g, x, -98, 1.5, 98, '#28595C88');
    cGrid(g, L, R, ['#3A3036', '#5A4A52', '#2C2429', '#8A7480', '#C9B4BE']);
    for (let x = 232; x < W0 - 360; x += 250) winRound(g, x, -404, 37, ['#8A7480', '#fff']);
    floorBase(g, L, R, ['#8B7F78', '#C4B8AE', '#8E827A', '#6E635C'], rn, '#E27D60');
    wayOut(g);
    sign(g, 'الملابس', 1310, -226, ['#2F6669', '#C9AC98'], { mw: 440 });
    /* سكة الملابس المعلقة */ box(g, 430, -352, 640, 6, '#6E7883');
    box(g, 430, -352, 640, 2, '#B9C4CC');
    for (const x of [440, 650, 860, 1060]) box(g, x, -470, 5, 118, '#6E7883');
    for (let x = 452, k = 0; x < 1050; x += 27, k++) {
      if (k % 9 > 6 || (x > 676 && x < 846)) continue;
      const q = PAL.cloth[(k * 3) % 7];
      line(g, 2, '#6E7883', x + 8, -348, x + 8, -338);
      poly(g, q, x - 4, -326, x + 8, -338, x + 20, -326, x + 18, -258 - (k % 3) * 8, x - 2, -258 - (k % 3) * 8);
      box(g, x + 12, -328, 5, 64 - (k % 3) * 8, '#0001');
      if (k % 2) poly(g, q, x - 4, -326, x - 9, -296, x - 3, -294, x + 1, -316);
    }
    safeExt(g, 1432);
    rackFull(g, 468, 230, RK.teal, ['fold', 'fold', ['fold', 40], null], 'قطن');
    rackFull(g, 836, 150, RK.teal, ['fold', 'fold', null, null]);
    /* طاولة كي، وماكينتا خياطة */ bench(g, 252, 170, ['#F0E4CC', '#FFFFFF', '#B5A37C']);
    for (const x of [1240, 1330]) {
      bench(g, x, 80, ['#B98A54', '#D9B07A', '#7A5130']);
      rr(g, x + 16, -98, 46, 14, 4, '#2B323B');
      rr(g, x + 50, -98, 12, 32, 3, '#2B323B');
      rr(g, x + 16, -74, 34, 8, 2, '#3E4853');
      oval(g, x + 18, -91, 7, 7, '#C9D0D6');
      rr(g, x + 4, -78, 18, 12, 2, PAL.cloth[((x / 90) | 0) % 7]);
    }
  },
  /* 4: الخضار والفاكهة */
  fruit(g, L, R, W0, rn) {
    wTile(g, L, R, -480, 0, ['#EDF1E4', '#DDE5CF', '#C6D0B4'], 36);
    dado(g, L, R, -120, ['#6E9A3F', '#58802F'], ['#F2C14E', '#FFE39A']);
    for (let x = L; x < R; x += 72) box(g, x, -114, 1.5, 114, '#4A6E2688');
    cTruss(g, L, R, ['#2B3A26', '#3F5437', '#6B8A58', '#7FA068', '#B5D09A']);
    for (let x = 196; x < W0 - 420; x += 260) winRect(g, x, -448, 150, 56, ['#58802F', '#C9D8B0'], 4);
    floorTile(g, L, R, ['#8A5A3E', '#C08058', '#93614A', '#7A4C34'], rn, '#F2C14E');
    wayOut(g);
    sign(g, 'الخضار', 1524, -230, ['#3F6B22', '#C6D0B4'], { mw: 320 });
    rackFull(g, 520, 240, RK.green, ['crate', ['crate', 70], ['crate', 66], 'sack'], 'طازج');
    rackFull(g, 1090, 240, RK.green, ['crate', ['crate', 70], ['crate', 66], ['crate', 54]], 'طازج');
    /* حوض غسيل وبكرة، وطاولة فرز، وميزان */ rr(g, 204, -96, 92, 30, 5, '#C9D0D6');
    rr(g, 210, -92, 80, 18, 4, '#8D99A6');
    box(g, 216, -66, 10, 66, '#8D99A6');
    box(g, 274, -66, 10, 66, '#8D99A6');
    line(g, 5, '#8D99A6', 250, -96, 250, -124, 270, -124, 270, -114);
    bench(g, 352, 136, ['#D9DEE2', '#FFFFFF', '#8D99A6']);
    GOODS.crate(g, 358, -66, 64, 48, 2);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 2 - (r > 1); i++) sack(g, 900 + i * 46 + r * 8, -r * 17, 46, r + i);
    safeExt(g, 806);
    safeBox(g, 1366);
  },
  /* 5: الأخشاب */
  wood(g, L, R, W0, rn) {
    wPlank(g, L, R, -480, 0, ['#A9774A', '#8F6038', '#6E4726', '#C99A68'], rn, 30);
    cBeams(g, L, R, ['#2A1C11', '#432E1D', '#7A5130', '#553518', '#B98A54'], 190);
    for (let x = 470; x < W0 - 460; x += 330) winRect(g, x, -446, 130, 60, ['#553518', '#C58F58'], 3);
    floorWood(g, L, R, ['#6B5236', '#A68658', '#80653F', '#5A4329'], rn);
    for (let i = 0; i < 50; i++) oval(g, L + rn() * (R - L), 10 + rn() * 90, 10 + rn() * 34, 2 + rn() * 3, '#E3C28A44');
    box(g, L, 15, R - L, 4, '#E9B51E');
    box(g, L, 80, R - L, 5, '#E9B51E');
    wayOut(g);
    sign(g, 'الأخشاب', 1500, -226, ['#F4E1BE', '#4A2F18'], { wear: '#A9774A' });
    /* سطح علوي على أعمدة */ box(g, 318, -172, 330, 16, '#7A5130');
    box(g, 318, -172, 330, 4, '#C58F58');
    box(g, 318, -158, 330, 3, '#4A2F18');
    for (const x of [330, 480, 628]) box(g, x, -156, 12, 156, '#6E4522');
    for (let i = 0; i < 4; i++) carton(g, 332 + i * 44, -172, 40, 36 - (i % 2) * 8, i);
    /* حوامل ألواح */ safeExt(g, 1350);
    for (const [x, w] of [
      [800, 180],
      [1040, 160],
    ]) {
      for (const k of [x, x + w - 10]) {
        box(g, k, -300, 10, 300, '#4A5058');
        for (const y of [-60, -130, -200, -270]) box(g, k - 8, y, 26, 7, '#737B85');
      }
      for (const [y, n] of [
        [-60, 3],
        [-130, 4],
        [-200, 3],
        [-270, 2],
      ])
        for (let r = 0; r < n; r++) {
          box(g, x - 26 + r * 4, y - (r + 1) * 10, w + 52 - r * 9, 9, ['#C69A62', '#D9B07A', '#B98A54', '#CFA26C'][((r + y / 70) | 0) & 3]);
          box(g, x - 26 + r * 4, y - (r + 1) * 10, w + 52 - r * 9, 2, '#FFFFFF33');
        }
    }
  },
  /* 6: الزجاج والسيراميك */
  glass(g, L, R, W0, rn) {
    wPanel(g, L, R, -480, 0, ['#9FC0C4', '#C6DADA', '#84A5A9', '#E3F0F0'], 128);
    dado(g, L, R, -76, ['#4E6A78', '#3D5561'], ['#E2574A', '#FF8E80']);
    cTruss(g, L, R, ['#26343B', '#38494F', '#5E7780', '#6F8A93', '#B5CDD4']);
    for (let x = 210; x < W0 - 380; x += 230) {
      winRect(g, x, -450, 170, 130, ['#5E7780', '#C6DADA'], 3);
    }
    floorTile(g, L, R, ['#8FA0A6', '#D3DBDC', '#98A9AF', '#7F9299'], rn, '#E2574A');
    wayOut(g);
    sign(g, 'الزجاج', 1286, -206, ['#E2574A', '#84A5A9'], { mw: 290 });
    safeExt(g, 1394);
    safeBox(g, 1137);
    rackFull(g, 566, 232, RK.white, ['box', 'vase', ['vase', 70], 'box'], 'قابل للكسر');
    rackFull(g, 880, 232, RK.white, ['box', 'pane', ['vase', 70], 'box'], 'قابل للكسر');
    /* حامل ألواح زجاج */ poly(g, '#7A5130', 352, 0, 364, 0, 448, -150, 438, -150);
    poly(g, '#7A5130', 536, 0, 524, 0, 440, -150, 450, -150);
    box(g, 346, -12, 196, 10, '#9A6638');
    for (let i = 0; i < 3; i++) {
      pallet(g, 1160 + i * 4, 0, 96);
    }
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 3; i++) {
        box(g, 1164 + i * 31, -15 - (r + 1) * 17, 30, 16, ['#E9E2D2', '#CFE0E2', '#E2B49A'][(r + i) % 3]);
        box(g, 1164 + i * 31, -15 - (r + 1) * 17, 30, 3, '#FFFFFF77');
      }
  },
  /* 8: الإطارات وقطع الغيار */
  tyre(g, L, R, W0, rn) {
    wMetal(g, L, R, -480, 0, ['#8E3A2E', '#742C22', '#7E3328', '#A84F42'], 30);
    dado(g, L, R, -96, ['#33383F', '#25292F'], ['#F2B705', '#FFDF6B']);
    for (let x = L; x < R; x += 40) poly(g, '#F2B70522', x, -90, x + 14, -90, x + 34, 0, x + 20, 0);
    cTruss(g, L, R, ['#1D2025', '#2C3036', '#4A5058', '#59616B', '#9AA3AE']);
    for (let x = 320; x < W0 - 420; x += 300) winRect(g, x, -448, 160, 52, ['#33383F', '#9AA3AE'], 4);
    floorBase(g, L, R, ['#4A4D50', '#74777A', '#54575A', '#2E3134'], rn, '#F2B705');
    for (let i = 0; i < 14; i++) oval(g, L + rn() * (R - L), 30 + rn() * 60, 20 + rn() * 40, 4 + rn() * 5, '#1D202544');
    wayOut(g);
    sign(g, 'الإطارات', 1740, -226, ['#F6EFDD', '#4E1D15'], { wear: '#8E3A2E' });
    rackFull(
      g,
      880,
      240,
      RK.red,
      [
        ['tyre', 84],
        ['tyre', 82],
        ['tyre', 82],
        ['tyre', 70],
      ],
      'إطارات',
    );
    /* ضاغط هواء، وطاولة عدة، ولوحة مفاتيح */ rr(g, 352, -62, 74, 40, 18, '#2F6B8F');
    rr(g, 358, -58, 62, 8, 4, '#5A95B8');
    rr(g, 366, -88, 34, 28, 4, '#C9402F');
    oval(g, 414, -70, 8, 8, '#F4F1E6');
    for (const x of [366, 412]) oval(g, x, -10, 9, 9, '#20242B');
    box(g, 362, -24, 56, 5, '#33383F');
    bench(g, 570, 180, ['#59616B', '#9AA3AE', '#33383F']);
    rr(g, 588, -214, 144, 112, 4, '#2C3036');
    for (let i = 0; i < 7; i++) {
      line(g, 4, ['#C9D0D6', '#F2B705', '#E2574A'][i % 3], 604 + i * 19, -196, 604 + i * 19, -150 - (i % 3) * 14);
      rr(g, 599 + i * 19, -202, 10, 10, 3, '#C9D0D6');
    }
    rr(g, 676, -92, 40, 26, 3, '#C9402F');
    box(g, 690, -98, 12, 6, '#8E2A20');
    safeExt(g, 808);
    safeBox(g, 1560);
  },
  /* 9: الأجهزة الإلكترونية */
  elec(g, L, R, W0, rn) {
    wPanel(g, L, R, -480, 0, ['#33405E', '#465679', '#28334C', '#6175A0'], 140);
    for (let x = L; x < R; x += 140) {
      box(g, x + 30, -300, 80, 3, '#6FC3E8AA');
    }
    dado(g, L, R, -70, ['#20283B', '#182033'], ['#6FC3E8', '#C6EEFF']);
    cGrid(g, L, R, ['#141A28', '#202A40', '#0F1420', '#465679', '#8FA5CF']);
    for (let x = L + 70; x < R; x += 280) {
      box(g, x, -478, 150, 8, '#DDF4FF');
      box(g, x, -478, 150, 3, '#FFFFFF');
    }
    floorTile(g, L, R, ['#4E5872', '#8691AE', '#56607A', '#424B63'], rn, '#6FC3E8');
    wayOut(g);
    sign(g, 'الأجهزة', 545, -226, ['#C6EEFF', '#1C253A'], { mw: 590 });
    rackFull(g, 880, 240, RK.blue, ['elec', 'elec', 'elec', 'elec'], 'حساس');
    rackFull(g, 1990, 170, RK.blue, ['elec', 'elec', ['box', 70], null]);
    safeExt(g, 1190);
    /* سير ناقل */ box(g, 392, -60, 320, 10, '#2B323B');
    for (let x = 402; x < 712; x += 20) oval(g, x, -55, 6, 6, '#8D99A6');
    box(g, 392, -66, 320, 6, '#3E4853');
    for (const x of [404, 548, 692]) box(g, x, -50, 10, 50, '#59636E');
    for (const [x, k] of [
      [412, 0],
      [640, 2],
    ])
      GOODS.elec(g, x, -66, 62, 46, k);
    /* خزائن خوادم */ for (const x of [1300, 1366]) {
      rr(g, x, -200, 58, 200, 3, '#182033');
      for (let i = 0; i < 8; i++) {
        box(g, x + 6, -190 + i * 22, 46, 16, '#2B3853');
        for (let j = 0; j < 4; j++) oval(g, x + 13 + j * 9, -182 + i * 22, 2, 2, ['#5ED19A', '#6FC3E8', '#5ED19A', '#F2C14E'][(i + j) % 4]);
      }
    }
  },
  /* 10: مواد البناء */
  build(g, L, R, W0, rn) {
    wBrick(g, L, R, -480, 0, ['#A7A39B', '#8F8B84', '#B5B1A9', '#99958D', '#7B777088'], rn, 96, 46);
    dado(g, L, R, -64, ['#D9772B', '#B85F1C'], ['#20242B', '#4A5058']);
    cTruss(g, L, R, ['#2C2A27', '#403D39', '#6E6A63', '#7F7A72', '#C4BFB5']);
    for (let x = 250; x < W0 - 500; x += 420) winRect(g, x, -444, 190, 70, ['#5E5A54', '#C4BFB5'], 4);
    floorBase(g, L, R, ['#6E675C', '#A39B8C', '#7C7567', '#4F4A41'], rn, '#D9772B');
    for (let i = 0; i < 60; i++) oval(g, L + rn() * (R - L), 12 + rn() * 100, 8 + rn() * 30, 1.5 + rn() * 3, '#D3CCBE55');
    wayOut(g);
    sign(g, 'البناء', 1720, -226, ['#D9772B', '#6B6860'], { wear: '#A7A39B', mw: 400 });
    rackFull(g, 908, 190, RK.org, ['pail', 'pail', ['pail', 60], 'box'], 'دهانات');
    safeExt(g, 1914);
    /* طوب، وكومة رمل */
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 5 - (r > 2); i++) {
        box(g, 186 + i * 26 + (r % 2) * 9, -(r + 1) * 17, 25, 16, r % 2 ? '#B5533C' : '#C4654C');
        box(g, 186 + i * 26 + (r % 2) * 9, -(r + 1) * 17, 25, 3, '#FFFFFF22');
      }
    g.save();
    g.translate(0, 0);
    g.fillStyle = '#D9B878';
    g.beginPath();
    g.moveTo(1130, 2);
    g.quadraticCurveTo(1190, -86, 1220, -88);
    g.quadraticCurveTo(1256, -84, 1330, 2);
    g.fill();
    g.fillStyle = '#C09E5E';
    g.beginPath();
    g.moveTo(1240, -82);
    g.quadraticCurveTo(1270, -60, 1330, 2);
    g.lineTo(1270, 2);
    g.quadraticCurveTo(1262, -40, 1240, -82);
    g.fill();
    for (let i = 0; i < 40; i++) oval(g, 1150 + rn() * 160, -4 - rn() * 40, 2, 1.5, '#8F7440');
    line(g, 5, '#8A5A34', 1262, -150, 1236, -60);
    poly(g, '#8D99A6', 1226, -66, 1244, -62, 1240, -34, 1228, -30, 1220, -40);
    g.restore();
  },
  /* 11: الأدوية */
  pharma(g, L, R, W0, rn) {
    wTile(g, L, R, -480, 0, ['#F4F8FA', '#DDE8EC', '#C6D6DC'], 48);
    dado(g, L, R, -108, ['#CFE9E2', '#B5D9CF'], ['#3FA98A', '#8BDCC2']);
    cGrid(g, L, R, ['#DDE6EA', '#F4F8FA', '#B9C8CF', '#A8BAC2', '#FFFFFF'], 150);
    for (let x = L + 60; x < R; x += 300) {
      box(g, x, -480, 170, 9, '#FFFFFF');
      box(g, x, -472, 170, 2, '#B9C8CF');
    }
    floorTile(g, L, R, ['#A8BAC2', '#EAF1F3', '#B5C6CD', '#A3B6BE'], rn, '#3FA98A');
    wayOut(g);
    sign(g, 'الأدوية', 1090, -232, ['#2B8A70', '#C6D6DC'], { mw: 350 });
    safeExt(g, 1240);
    g.save();
    g.translate(1700, -268);
    rr(g, -13, -40, 26, 80, 5, '#3FA98A');
    rr(g, -40, -13, 80, 26, 5, '#3FA98A');
    g.restore();
    rackFull(g, 420, 236, RK.white, ['med', 'med', 'flask', 'med'], 'دواء');
    rackFull(g, 1290, 236, RK.white, ['med', 'flask', 'med', 'med'], 'دواء');
    /* ثلاجتان وخزانة أدوية */ for (const x of [836, 908]) {
      rr(g, x, -208, 66, 206, 5, '#E9F0F4');
      rr(g, x + 6, -200, 54, 150, 4, '#28485C');
      rr(g, x + 8, -198, 50, 146, 3, '#A9DCEC');
      for (const y of [-162, -126, -90]) {
        box(g, x + 8, y, 50, 2.5, '#5C8CA0');
        GOODS.med(g, x + 11, y, 46, 26, (x / 9) | 0);
      }
      poly(g, '#FFFFFF66', x + 12, -56, x + 20, -56, x + 44, -196, x + 34, -196);
      rr(g, x + 56, -140, 4, 40, 2, '#8D99A6');
    }
    bench(g, 1040, 150, ['#FFFFFF', '#FFFFFF', '#A8BAC2']);
  },
  /* 13: الحبوب */
  grain(g, L, R, W0, rn) {
    wMetal(g, L, R, -480, 0, ['#C9BFA5', '#AFA486', '#A3987A', '#E3DAC2'], 40);
    dado(g, L, R, -58, ['#8A5A2C', '#70461F'], ['#E9B51E', '#FFE07A']);
    cTruss(g, L, R, ['#33291B', '#4A3C28', '#7A6643', '#8F784F', '#D3BE93']);
    for (let x = 560; x < W0 - 520; x += 520) winRound(g, x, -412, 40, ['#7A6643', '#fff']);
    floorBase(g, L, R, ['#7A6A4E', '#B09E78', '#87775A', '#574A34'], rn, '#E9B51E');
    for (let i = 0; i < 140; i++) oval(g, L + rn() * (R - L), 8 + rn() * 110, 2.6, 1.3, '#E9C76A');
    wayOut(g);
    sign(g, 'الحبوب', 2228, -226, ['#6E4310', '#A3987A'], { wear: '#C9BFA5' });
    /* صوامع */ for (const [x, w] of [
      [330, 240],
      [620, 190],
      [1770, 230],
    ]) {
      fillV(g, x, -440, w, 300, '#D9DEE2', '#A9B3BC');
      g.fillStyle = (() => {
        const q = g.createLinearGradient(x, 0, x + w, 0);
        q.addColorStop(0, '#8D99A6');
        q.addColorStop(0.28, '#F4F7F9');
        q.addColorStop(0.7, '#B9C4CC');
        q.addColorStop(1, '#76828E');
        return q;
      })();
      g.fillRect(x, -440, w, 300);
      poly(g, '#8D99A6', x, -140, x + w, -140, x + w * 0.62, -72, x + w * 0.38, -72);
      poly(g, '#C9D3DA', x + w * 0.2, -140, x + w * 0.45, -140, x + w * 0.48, -72, x + w * 0.42, -72);
      for (let y = -420; y < -150; y += 38) {
        box(g, x, y, w, 3, '#7E8A96');
        box(g, x, y + 3, w, 1.5, '#FFFFFF77');
      }
      for (const k of [x + 10, x + w - 22]) box(g, k, -140, 12, 140, '#6E7883');
      rr(g, x + w * 0.4, -74, w * 0.2, 14, 3, '#59636E');
    }
    safeExt(g, 1078);
  },
  /* 14: الوقود */
  fuel(g, L, R, W0, rn) {
    fillV(g, L, -480, R - L, 480, '#5B6670', '#7E8A94');
    for (let x = L; x < R; x += 190) {
      box(g, x, -480, 12, 480, '#48525B');
      box(g, x + 12, -480, 3, 480, '#9AA7B2');
    }
    for (let y = -430; y < 0; y += 110) box(g, L, y, R - L, 3, '#4F5A6377');
    dado(g, L, R, -46, ['#2B323B', '#20262E'], ['#D8402F', '#F07F6C']);
    cTruss(g, L, R, ['#14181D', '#22282F', '#3E4853', '#4A5058', '#8D99A6']);
    for (const [y, c, l, d] of [
      [-392, '#D8402F', '#F07F6C', '#93291C'],
      [-366, '#C9D0D6', '#FFFFFF', '#8D99A6'],
    ]) {
      box(g, L, y, R - L, 15, c);
      box(g, L, y, R - L, 4, l);
      box(g, L, y + 11, R - L, 4, d);
      for (let x = L + 90; x < R; x += 230) rr(g, x, y - 3, 12, 21, 2, d);
    }
    floorBase(g, L, R, ['#33383F', '#5C636B', '#3E444B', '#1D2127'], rn, '#D8402F');
    for (let i = 0; i < 10; i++) oval(g, L + rn() * (R - L), 30 + rn() * 60, 30 + rn() * 50, 5 + rn() * 5, '#14181D55');
    wayOut(g);
    /* خزانات كبيرة */ for (const [x, w, c, t] of [
      [560, 300, ['#E9EEF2', '#8D99A6'], ''],
      [1500, 460, ['#F2B705', '#A87C00'], 'الوقود'],
      [2080, 250, ['#E9EEF2', '#8D99A6'], ''],
    ]) {
      g.fillStyle = (() => {
        const q = g.createLinearGradient(x, 0, x + w, 0);
        q.addColorStop(0, c[1]);
        q.addColorStop(0.25, c[0]);
        q.addColorStop(0.6, c[0]);
        q.addColorStop(1, c[1]);
        return q;
      })();
      rr(g, x, -330, w, 330, 16);
      g.fill();
      oval(g, x + w / 2, -330, w / 2, 15, mixC(c[0], '#FFFFFF', 0.35));
      for (const y of [-250, -90]) {
        box(g, x, y, w, 4, '#0002');
        box(g, x, y + 4, w, 1.5, '#FFFFFF55');
      }
      if (t) sign(g, t, x + w / 2, -134, ['#20242B', '#F2B705'], { s: 112 });
      else ghs(g, x + w / 2, -190, 2, 'fire');
      const k = x + w - 26;
      for (const a of [k, k + 16]) box(g, a, -330, 3, 330, '#48525B');
      for (let y = -320; y < 0; y += 20) box(g, k, y, 19, 2.5, '#48525B');
    }
    /* مضختان */ for (const x of [1040, 1250]) {
      rr(g, x, -150, 56, 150, 6, '#D8402F');
      rr(g, x + 6, -142, 44, 40, 4, '#20242B');
      rr(g, x + 9, -139, 38, 16, 2, '#8FE3C4');
      box(g, x + 9, -118, 38, 3, '#59636E');
      box(g, x + 9, -111, 26, 3, '#59636E');
      g.strokeStyle = '#20242B';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(x + 56, -90);
      g.quadraticCurveTo(x + 88, -70, x + 74, -24);
      g.quadraticCurveTo(x + 66, -2, x + 58, -40);
      g.stroke();
      rr(g, x + 52, -104, 14, 24, 3, '#4A5058');
      rr(g, x - 6, -8, 68, 10, 3, '#59636E');
    }
  },
  cold: paintCold,
  chem: paintChem,
  port: paintPort,
};
/* المخازن بالترتيب: كل واحد أعرض من الذي قبله */
const STAGES = [
  ['goods', 'مخزن البضائع', 1760],
  ['paper', 'مخزن الورق', 1860],
  ['cloth', 'مخزن الملابس', 1950],
  ['fruit', 'مخزن الخضار', 2040],
  ['wood', 'مخزن الأخشاب', 2130],
  ['glass', 'مخزن الزجاج', 2230],
  ['cold', 'المخزن المبرد', 2320],
  ['tyre', 'مخزن الإطارات', 2420],
  ['elec', 'مخزن الأجهزة', 2510],
  ['build', 'مخزن البناء', 2600],
  ['pharma', 'مخزن الأدوية', 2680],
  ['chem', 'مخزن الكيماويات', 2760],
  ['grain', 'مخزن الحبوب', 2840],
  ['fuel', 'مستودع الوقود', 2920],
  ['port', 'ساحة الميناء', 3000],
].map(([id, n, w]) => ({ id, n, w }));
