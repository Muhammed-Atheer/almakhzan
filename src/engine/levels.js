/* ========== القواعد ========== */
const LEFT = [1, 0.7, 0.12, 0]; /* ما يبقى من الخطر حسب قوة الحل */
/* 15 مستوى، وكل واحد أصعب من الذي قبله: أخطار أكثر، ووقت أضيق، ومهلة أقصر للإنذار */
const MAXL = 15,
  dayK = (d) => (d - 1) / (MAXL - 1),
  hazN = (d) => (d < 6 ? 6 : d < 11 ? 7 : 8),
  slack = (d) => (RP ? 1 : (0.94 - 0.4 * dayK(d)) * (WEAR.horn ? 1.3 : 1));
/* في كل مخزن خطر واحد على الأقل لكل تعليمة جديدة، ثم من النوع الذي أخطأ فيه أمس */
const pickSet = (top, n = 6, rnd = Math.random) => {
  const sh = (a) =>
      a
        .map((v) => [rnd(), v])
        .sort((x, y) => x[0] - y[0])
        .map((v) => v[1]),
    B = (NEWR[LVL] || []).map((r) => sh(IDS.filter((i) => RUO[i] === r))[0]).filter(Boolean),
    A = sh(IDS.filter((i) => HAZ[i].k === top && !B.includes(i))).slice(0, 3),
    L = [...B, ...A, ...sh(IDS.filter((i) => !A.includes(i) && !B.includes(i)))].slice(0, n);
  return IDS.filter((i) => L.includes(i));
};
/* دقائق الحل: تزيد مع حجم المخزن، وتقل بالحزام والقفاز */
const cost = (i, f) => {
    const q = HAZ[i].fix[f];
    return Math.max(1, Math.round(q[1] * MF * (WEAR.belt ? 0.86 : 1) * (WEAR.gloves && q[2] === 3 ? 0.86 : 1)));
  },
  base = (i, f) => Math.max(1, Math.round(HAZ[i].fix[f][1] * MF));
const strongCost = (L) =>
    L.reduce(
      (a, i) =>
        a +
        base(
          i,
          HAZ[i].fix.findIndex((f) => f[2] === 3),
        ),
      0,
    ),
  midCost = (L) =>
    L.reduce((a, i) => {
      const m = HAZ[i].fix.findIndex((f) => f[2] === 2);
      return a + base(i, m < 0 ? 0 : m);
    }, 0);
/* وقت البحث يزيد مع عرض المخزن، ووقت الإصلاح لا يكفي لأقوى حل في كل مكان */
const budget = (L, d = 1) => {
  const k = dayK(d),
    m = midCost(L),
    s = strongCost(L);
  return m * lerp(0.98, 0.8, k) + (s - m) * lerp(0.34, 0.16, k) + (9 + ((WW - 1760) / 1240) * 3.5) * MF;
};
/* وقت الليل الظاهر يزيد دقيقتين في كل مستوى، ودقائق الحلول تكبر معه */
const goal = (d) => 44 + 2 * d;
/* كل حادث يأخذ من وقت الجولة التالية */
const penOf = (hits) => Math.round(Math.min(4, hits) * 2 * MF);
function Night(set, day = 1, pen = 0) {
  MF = 1;
  MF = goal(day) / budget(set, day);
  const B = Math.round(clamp(goal(day) + (WEAR.watch ? 4 * MF : 0) - pen, 16 * MF, 100)),
    N = { set, day, pen, tot: B, t: 0, found: [], ok: new Set(), done: {}, cost: {}, wrong: 0, search: 0 };
  N.left = () => N.tot - N.t;
  N.tick = (dt) => {
    const m = (dt / 6) * MF * (WEAR.boots ? 0.78 : 1);
    N.t = Math.min(N.tot, N.t + m);
    N.search += m;
  };
  N.find = (i) => {
    if (!N.found.includes(i)) N.found.push(i);
  };
  N.lose = day < 6 ? 1 : 2;
  N.miss = () => {
    N.wrong++;
    N.t = Math.min(N.tot, N.t + N.lose);
    N.search += N.lose;
  };
  N.can = (i, f) => cost(i, f) <= N.left() + 0.001;
  N.fix = (i, f) => {
    N.done[i] = f;
    N.cost[i] = cost(i, f);
  };
  N.lv = (i) => (N.done[i] === undefined ? 0 : HAZ[i].fix[N.done[i]][2]);
  return N;
}
/* أقل خطر ممكن في الوقت الذي بقي للإصلاح */
function bestRisk(ids, min) {
  let best = 1e9;
  const go = (k, t, r) => {
    if (r >= best) return;
    if (k === ids.length) {
      best = r;
      return;
    }
    const h = HAZ[ids[k]];
    h.fix.forEach((f, j) => {
      const q = cost(ids[k], j);
      if (q <= t + 0.001) go(k + 1, t - q, r + h.w * LEFT[f[2]]);
    });
    go(k + 1, t, r + h.w);
  };
  go(0, min, 0);
  return best;
}
function measure(N, M) {
  const lim = (v) => Math.round(clamp(v, 0.03, 1) * 100),
    ids = N.set,
    f = N.found,
    W = f.reduce((a, i) => a + HAZ[i].w, 0),
    risk = f.reduce((a, i) => a + HAZ[i].w * LEFT[N.lv(i)], 0),
    min = N.tot - N.search,
    best = f.length ? bestRisk(f, min) : 0,
    fx = f.filter((i) => N.lv(i)),
    n = M.save + M.hit;
  return {
    spot: lim(f.length / ids.length - 0.04 * N.wrong),
    pri: f.length > 1 ? lim(W - best < 0.01 ? 1 : 1 - (risk - best) / (W - best)) : null,
    ctl: fx.length ? lim(fx.reduce((a, i) => a + [0, 0.25, 0.85, 1][N.lv(i)], 0) / fx.length) : null,
    act: n ? lim(M.save / n - 0.12 * M.fake) : M.fake ? lim(1 - 0.2 * M.fake) : null,
  };
}
/* الخبرة من القرارات، والمكافأة من نتيجة الوردية */
const XPF = 10,
  XPS = 8,
  XPL = [0, 3, 8, 12],
  xpPri = (p) => (p === null ? 0 : Math.round(p * 0.2));
const payOf = (M, streak) => {
    const ok = M.log.length - M.hit;
    return { base: 20, ok: ok * 10, safe: M.hit ? 0 : 30, run: M.hit ? 0 : Math.min(6, Math.max(0, streak - 1)) * 5 };
  },
  paySum = (p) => p.base + p.ok + p.safe + p.run;
/* المستويات */
const LVS = [0, 160, 420, 800, 1300, 1900],
  LVN = ['مبتدئ', 'متيقظ', 'متمرس', 'محترف', 'خبير', 'قدوة'];
const lvAt = (i) => (i < LVS.length ? LVS[i] : LVS[LVS.length - 1] + (i - LVS.length + 1) * 600),
  lvOf = (x) => {
    let i = 0;
    while (x >= lvAt(i + 1)) i++;
    return i;
  },
  lvName = (i) => LVN[Math.min(i, LVN.length - 1)];
