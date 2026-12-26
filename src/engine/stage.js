/* ========== المستويات: مخزن مختلف في كل واحد ========== */
const STG = { goods: { haz: HAZ0, fine: FINE0, glow: [[1019, -158, 26, 0.25, '255,194,26']] } };
let ST = null,
  LVL = 1,
  MF = 1;
/* s: المخزن. كل خطر له مكان x، وat موضعه بالنسبة له */
const stage = (id, q) => {
  for (const k in q.haz) {
    const d = q.haz[k];
    d.at = [d.x + d.at[0], d.at[1]];
    d.r = d.r || 52;
    d.w = d.w || 8;
  }
  for (const f of q.fine) if (!f.r) f.r = 36;
  STG[id] = q;
};
function setStage(n, q) {
  LVL = n ? clamp(n, 1, STAGES.length) : 0;
  const s = LVL ? STAGES[LVL - 1] : TRN;
  ST = { fine: [], glow: [], cat: null, wear: null, ...STG[s.id], ...s };
  Object.defineProperty(ST, 'n', { get: () => s.n });
  WW = s.w;
  RX = WW - 1760;
  DOORX = [1444 + RX, 1592 + RX];
  DX = 1518 + RX;
  MF = 1 + Math.max(0, LVL - 1) * 0.05;
  HAZ = ST.haz;
  FINE = ST.fine;
  IDS = Object.keys(HAZ).sort((a, b) => HAZ[b].at[0] - HAZ[a].at[0]);
  const c0 = Math.round((WW - 300) / 380);
  LAMPX =
    ST.lampx ||
    ST.lamps ||
    (s.id === 'goods' ? [215, 672, 1050, 1400, 1690] : [...Array(c0)].map((_, i) => Math.round(210 + (i * (WW - 330)) / (c0 - 1))));
  lamps = LAMPX.map(() => ({ on: 0, a: sp(0, 9, 0.7) }));
  if (W && !q) paintWall();
}
/* زي العمال حسب المكان: معطف في المبرد، وخوذة في البناء، ورداء أبيض في الأدوية */
const WEARS = {
  cold: (L, i) => ({
    top: [
      ['#2F4E73', '#213853'],
      ['#7A3B32', '#5B2A23'],
      ['#3D5B49', '#2B4234'],
    ][i % 3],
    bean: [
      ['#C8452F', '#9C3222', '#F4F1E6'],
      ['#2F6B8F', '#214E6B', '#F4F1E6'],
      ['#E0A33A', '#A87420', '#F4F1E6'],
    ][i % 3],
    cap: null,
    scarf: [
      ['#E0A33A', '#A87420'],
      ['#C8452F', '#8E2A20'],
      ['#3FA7A0', '#2A7772'],
    ][i % 3],
    glove: '#2B3340',
    glove2: '#1F2630',
  }),
  lab: (L, i) => ({
    top: ['#F4F8FA', '#C5D3DB'],
    vest: null,
    pant: ['#5F8FA0', '#466E7D'],
    bean: ['#BFE3EC', '#93C4D1'],
    cap: null,
    glove: '#7FB9DC',
    glove2: '#5C97BB',
    hij: L.hij ? ['#E8F3F6', '#C3DCE4', '#9DC0CB'] : undefined,
  }),
  helm: () => ({}),
  chem: (L, i) => ({ top: ['#D9A53A', '#A97C22'], pant: ['#D9A53A', '#A97C22'], glove: '#2F7F5C', glove2: '#1F5A41' }),
  fuel: (L, i) => ({ top: ['#2F6B9C', '#1F4C73'], pant: ['#2F6B9C', '#1F4C73'] }),
};
