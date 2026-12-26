/* ========== أدوات ========== */
const $ = (s) => document.querySelector(s),
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t,
  esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]),
  mix = (a) =>
    a
      .map((v) => [Math.random(), v])
      .sort((x, y) => x[0] - y[0])
      .map((v) => v[1]);
const TAU = Math.PI * 2,
  rad = (d) => (d * Math.PI) / 180;
const sp = (v = 0, k = 120, d = 15) => ({ v, t: v, s: 0, k, d });
const spring = (q, dt) => {
  q.s += ((q.t - q.v) * q.k - q.s * q.d) * dt;
  q.v += q.s * dt;
};
/* نابض هادئ: يصل بلا اهتزاز، w سرعته */
const glide = (q, w, dt) => {
  q.s += ((q.t - q.v) * w * w - 2 * w * q.s) * dt;
  q.v += q.s * dt;
};
/* اقتراب تدريجي بسرعة قصوى: يبدأ ببطء ويقف ببطء */
const damp = (x, t, v, T, max, dt) => {
  const w = 2 / T,
    e = w * dt,
    k = 1 / (1 + e + 0.48 * e * e + 0.235 * e * e * e),
    m = max * T,
    c = clamp(x - t, -m, m),
    q = (v + w * c) * dt;
  let n = x - c + (c + q) * k;
  v = (v - w * q) * k;
  if (t - x > 0 === n > t) {
    n = t;
    v = 0;
  }
  return [n, v];
};
const P2 = (d) => new Path2D(d);
{
  const K = CanvasRenderingContext2D.prototype;
  K.roundRect =
    K.roundRect ||
    function (x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
    };
}
const limb = (c, x1, y1, x2, y2, r1, r2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  c.beginPath();
  c.arc(x1, y1, r1, a + Math.PI / 2, a - Math.PI / 2);
  c.arc(x2, y2, r2, a - Math.PI / 2, a + Math.PI / 2);
  c.closePath();
};
const rr = (c, x, y, w, h, r, f) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
};
const box = (c, x, y, w, h, f) => {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
};
const poly = (c, f, ...p) => {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
};
const line = (c, w, col, ...p) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
};
const oval = (c, x, y, a, b, f, r = 0) => {
  c.beginPath();
  c.ellipse(x, y, a, b, r, 0, TAU);
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  mixC = (a, b, t) => {
    const A = hex(a),
      B = hex(b);
    return (
      '#' +
      A.map((v, i) =>
        Math.round(lerp(v, B[i], t))
          .toString(16)
          .padStart(2, '0'),
      ).join('')
    );
  };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  out3 = (t) => 1 - Math.pow(1 - t, 3),
  smooth = (t) => t * t * (3 - 2 * t);
/* طرف من عظمتين: نحدد مكان اليد أو القدم، والمفصل يتحسب */
const ik = (sx, sy, tx, ty, l1, l2, b) => {
  let dx = tx - sx,
    dy = ty - sy,
    d = Math.hypot(dx, dy) || 1;
  const m = (l1 + l2) * 0.998,
    g = d > m ? m / d : 1;
  dx *= g;
  dy *= g;
  d = Math.max(Math.abs(l1 - l2) + 2, d * g);
  const e = Math.atan2(dy, dx) + b * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [sx + Math.cos(e) * l1, sy + Math.sin(e) * l1, sx + dx, sy + dy];
};
