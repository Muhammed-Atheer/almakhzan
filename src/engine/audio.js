/* ========== الصوت: كله مولد في المتصفح ========== */
let AC,
  out,
  muted = false;
const mus = { on: '', step: 0, next: 0, ten: 0, vol: null };
function audioOn() {
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      out = AC.createGain();
      out.gain.value = muted ? 0 : 1.5;
      const k = AC.createDynamicsCompressor();
      k.threshold.value = -9;
      k.ratio.value = 8;
      k.knee.value = 8;
      k.attack.value = 0.002;
      k.release.value = 0.12;
      out.connect(k).connect(AC.destination);
      mus.vol = AC.createGain();
      mus.vol.gain.value = 0.8;
      mus.vol.connect(out);
      mus.echo = AC.createDelay(1);
      mus.echo.delayTime.value = 0.36;
      const fb = AC.createGain();
      fb.gain.value = 0.34;
      mus.echo.connect(fb).connect(mus.echo);
      fb.connect(mus.vol);
    }
    AC.resume();
  } catch (e) {
    AC = null;
  }
}
const tone = (f, d, v, o = {}) => {
  if (!AC) return;
  const s = (o.at || AC.currentTime) + (o.w || 0),
    a = AC.createOscillator(),
    g = AC.createGain();
  a.type = o.ty || 'sine';
  g.gain.value = 0;
  a.frequency.setValueAtTime(f, s);
  if (o.to) a.frequency.exponentialRampToValueAtTime(o.to, s + d);
  g.gain.setValueAtTime(0.0001, s);
  g.gain.linearRampToValueAtTime(v, s + (o.a || 0.004));
  g.gain.exponentialRampToValueAtTime(0.0004, s + d);
  a.connect(g);
  g.connect(o.dst || out);
  if (o.echo) g.connect(mus.echo);
  a.start(s);
  a.stop(s + d + 0.03);
};
let nb;
const noise = (d, v, o = {}) => {
  if (!AC) return;
  if (!nb) {
    nb = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    const q = nb.getChannelData(0);
    for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
  }
  const s = (o.at || AC.currentTime) + (o.w || 0),
    b = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain();
  b.buffer = nb;
  b.loop = true;
  f.type = o.ty || 'bandpass';
  f.frequency.setValueAtTime(o.f || 2000, s);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, s + d);
  f.Q.value = o.q || 1;
  g.gain.value = 0;
  g.gain.setValueAtTime(o.a ? 0.0001 : v, s);
  if (o.a) g.gain.linearRampToValueAtTime(v, s + o.a);
  g.gain.exponentialRampToValueAtTime(0.0004, s + d);
  b.connect(f)
    .connect(g)
    .connect(o.dst || out);
  b.start(s, Math.random() * 0.8);
  b.stop(s + d + 0.03);
};
const snd = {
  tap() {
    tone(340, 0.06, 0.22, { to: 230, ty: 'triangle' });
    noise(0.025, 0.16, { f: 2600 });
  },
  pop() {
    tone(420, 0.08, 0.15, { to: 640, ty: 'triangle' });
  },
  click() {
    noise(0.022, 0.95, { f: 3200, q: 2 });
    tone(1700, 0.022, 0.16, { ty: 'square' });
    noise(0.02, 0.7, { f: 2100, q: 2, w: 0.05 });
  },
  found() {
    tone(392, 0.12, 0.17, { ty: 'triangle' });
    tone(523, 0.14, 0.17, { ty: 'triangle', w: 0.08 });
    tone(784, 0.34, 0.13, { ty: 'triangle', w: 0.16, echo: 1 });
  },
  fine() {
    tone(330, 0.12, 0.13, { ty: 'triangle' });
    tone(294, 0.22, 0.13, { ty: 'triangle', w: 0.1 });
  },
  card() {
    noise(0.045, 0.6, { f: 3000, q: 1.5 });
    tone(700, 0.035, 0.1, { ty: 'triangle' });
  },
  tick(i = 0) {
    tone(i % 2 ? 980 : 1240, 0.03, 0.07, { ty: 'square' });
    noise(0.012, 0.12, { f: 5200 });
  },
  work(i = 0) {
    noise(0.06, 0.46, { f: 700 + Math.random() * 900, q: 2 });
    tone(150 + Math.random() * 70, 0.07, 0.26, { to: 90, ty: 'triangle' });
  },
  mop() {
    noise(0.2, 0.16, { f: 900, to: 1700, q: 1.5, a: 0.08 });
  },
  wood() {
    tone(230, 0.08, 0.36, { to: 130, ty: 'triangle' });
    noise(0.03, 0.42, { f: 1200 });
  },
  metal() {
    tone(900, 0.2, 0.14, { ty: 'triangle' });
    tone(1370, 0.15, 0.1, { ty: 'triangle' });
    noise(0.03, 0.4, { f: 3400, q: 3 });
  },
  done() {
    tone(587, 0.12, 0.14, { ty: 'triangle' });
    tone(880, 0.26, 0.14, { ty: 'triangle', w: 0.09 });
  },
  step(v = 0.1) {
    tone(150, 0.05, v * 1.3, { to: 85, ty: 'triangle' });
    noise(0.022, v, { ty: 'lowpass', f: 900 });
  },
  drip() {
    tone(1150, 0.06, 0.13, { to: 1900, echo: 1 });
  },
  spark() {
    for (let i = 0; i < 4; i++) noise(0.014, 0.2, { f: 5200, q: 2, w: i * 0.022 });
  },
  meow() {
    tone(620, 0.16, 0.1, { to: 900, ty: 'triangle', a: 0.03 });
    tone(900, 0.26, 0.1, { to: 520, ty: 'triangle', w: 0.15, a: 0.02 });
  },
  shutter() {
    for (let i = 0; i < 16; i++) {
      noise(0.05, 0.24, { f: 1100 + Math.random() * 700, q: 2, w: i * 0.07 });
      tone(120 + i * 3, 0.05, 0.1, { ty: 'triangle', w: i * 0.07 });
    }
  },
  roll() {
    for (let i = 0; i < 8; i++) {
      noise(0.05, 0.22, { f: 1100 + Math.random() * 700, q: 2, w: i * 0.045 });
      tone(118 + i * 4, 0.05, 0.09, { ty: 'triangle', w: i * 0.045 });
    }
  },
  xp() {
    tone(988, 0.07, 0.09, { ty: 'triangle' });
    tone(1319, 0.16, 0.09, { ty: 'triangle', w: 0.055 });
  },
  radio() {
    for (let i = 0; i < 4; i++) noise(0.035, 0.3, { f: 1700 + Math.random() * 900, q: 3, w: i * 0.055 });
    tone(1245, 0.07, 0.09, { ty: 'square', w: 0.26 });
    tone(1661, 0.09, 0.08, { ty: 'square', w: 0.35 });
  },
  lamp() {
    tone(110, 0.11, 0.24, { ty: 'square', to: 100 });
    noise(0.03, 0.45, { f: 2600 });
  },
  beep(n = 1) {
    for (let i = 0; i < n; i++) tone(1020, 0.16, 0.13, { ty: 'square', w: i * 0.32 });
  },
  honk() {
    tone(370, 0.22, 0.22, { ty: 'sawtooth' });
    tone(466, 0.22, 0.17, { ty: 'sawtooth' });
  },
  shout() {
    if (!AC || muted) return;
    const s = AC.currentTime;
    for (const [w, d, f] of [
      [0, 0.12, 210],
      [0.13, 0.26, 250],
    ]) {
      const o = AC.createOscillator(),
        g = AC.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, s + w);
      o.frequency.linearRampToValueAtTime(f * 1.12, s + w + d);
      g.gain.setValueAtTime(0.0001, s + w);
      g.gain.linearRampToValueAtTime(1.05, s + w + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, s + w + d);
      for (const F of w ? [760, 1300, 2600] : [520, 1700, 2500]) {
        const q = AC.createBiquadFilter();
        q.type = 'bandpass';
        q.frequency.value = F;
        q.Q.value = 5;
        o.connect(q).connect(g);
      }
      g.connect(out);
      g.connect(mus.echo);
      o.start(s + w);
      o.stop(s + w + d + 0.03);
    }
  },
  brake() {
    noise(0.34, 0.55, { f: 2700, to: 1500, q: 9, a: 0.02 });
    tone(1900, 0.3, 0.045, { to: 1200, ty: 'sawtooth' });
  },
  slip() {
    tone(520, 0.3, 0.16, { to: 1250, ty: 'triangle' });
  },
  thud() {
    tone(120, 0.26, 0.6, { to: 42 });
    noise(0.14, 0.6, { ty: 'lowpass', f: 700 });
  },
  crash() {
    tone(150, 0.22, 0.5, { to: 50 });
    noise(0.26, 0.6, { ty: 'lowpass', f: 1800 });
    for (let i = 0; i < 5; i++) noise(0.05, 0.3, { f: 900 + Math.random() * 2400, w: 0.05 + i * 0.05 });
  },
  bonk() {
    tone(300, 0.24, 0.42, { to: 170, ty: 'triangle' });
    tone(1250, 0.18, 0.12, { ty: 'triangle' });
    noise(0.04, 0.4, { f: 1400 });
  },
  crack() {
    noise(0.05, 0.7, { f: 2300 });
    tone(420, 0.08, 0.3, { to: 150, ty: 'triangle' });
    noise(0.06, 0.5, { f: 1300, w: 0.05 });
  },
  save() {
    tone(659, 0.12, 0.17, { ty: 'triangle' });
    tone(988, 0.34, 0.17, { ty: 'triangle', w: 0.09, echo: 1 });
  },
  bad() {
    tone(196, 0.18, 0.17, { ty: 'triangle', to: 170 });
    tone(139, 0.4, 0.19, { ty: 'triangle', to: 112, w: 0.15 });
  },
  fake() {
    tone(300, 0.13, 0.13, { ty: 'triangle', to: 240 });
    tone(225, 0.24, 0.13, { ty: 'triangle', to: 180, w: 0.12 });
  },
  fire() {
    noise(0.8, 0.34, { ty: 'lowpass', f: 520, a: 0.15 });
  },
  spray() {
    noise(0.9, 0.34, { f: 3600, q: 0.7, a: 0.05 });
  },
  siren() {
    tone(620, 0.42, 0.1, { to: 930, ty: 'triangle' });
    tone(930, 0.42, 0.1, { to: 620, ty: 'triangle', w: 0.42 });
  },
  flip() {
    noise(0.035, 1, { f: 2000, q: 3 });
    tone(420, 0.05, 0.17, { ty: 'square' });
  },
  stamp() {
    tone(170, 0.16, 0.5, { to: 62 });
    noise(0.05, 0.5, { ty: 'lowpass', f: 1500 });
  },
  win() {
    [392, 494, 587, 784, 988].forEach((f, i) => tone(f, 0.5, 0.12, { w: i * 0.09, ty: 'triangle', echo: i === 4 }));
  },
};
/* موسيقى الليل: خطوات حذرة، وتسرع كلما اقتربت السادسة. وموسيقى الصباح: إيقاع عمل */
const mf = (m) => 440 * Math.pow(2, (m - 69) / 12),
  NB = [
    [38, 45],
    [38, 44],
    [36, 43],
    [41, 40],
  ],
  NC = [
    [62, 65, 69],
    [62, 65, 68],
    [60, 63, 67],
    [60, 65, 69],
  ],
  MB = [43, 48, 41, 50],
  MC = [
    [59, 62, 67, 71],
    [60, 64, 67, 72],
    [57, 60, 65, 69],
    [57, 62, 66, 69],
  ];
function musicTick() {
  if (!AC || !mus.on || muted) return;
  if (mus.next < AC.currentTime - 0.3) mus.next = AC.currentTime + 0.05;
  while (mus.next < AC.currentTime + 0.12) {
    const st = mus.step % 16,
      bar = Math.floor(mus.step / 16),
      at = mus.next,
      V = mus.vol,
      T = mus.ten;
    let bpm;
    if (mus.on === 'night') {
      bpm = lerp(84, 118, T);
      const b = NB[bar % 4],
        ch = NC[bar % 4];
      if ([0, 3, 8, 11].includes(st)) tone(mf(b[st > 7 ? 1 : 0]), 0.24, 0.19, { at, ty: 'triangle', dst: V });
      if (st === 4 || st === 12) noise(0.03, 0.07, { at, f: 2500, q: 3, dst: V });
      if ([2, 6, 7, 10, 14].includes(st) && (st * 7 + bar * 3) % 5 < 3)
        tone(mf(ch[(st + bar) % 3] + 12), 0.16, 0.045, { at, ty: 'triangle', dst: V, echo: 1 });
      if (st % 4 === 2) noise(0.015, 0.016 + 0.02 * T, { at, ty: 'highpass', f: 7600, dst: V });
      if (T > 0.55 && st % 4 === 0) tone(58, 0.16, 0.15 * T, { at, to: 42, dst: V });
    } else {
      bpm = 104 + 26 * T;
      const ch = MC[bar % 4];
      if (st % 8 === 0 || st === 6 || st === 14) tone(mf(MB[bar % 4] - (st === 14 ? 5 : 0)), 0.24, 0.17, { at, ty: 'triangle', dst: V });
      if ([2, 5, 8, 11, 14].includes(st)) for (const n of ch) tone(mf(n), 0.13, 0.024, { at, ty: 'triangle', dst: V });
      if (st === 4 || st === 12) noise(0.06, 0.07, { at, f: 1900, dst: V });
      if (st % 2 === 0) noise(0.016, 0.022, { at, ty: 'highpass', f: 7000, dst: V });
      if (bar % 2 && [0, 3, 6, 10].includes(st)) tone(mf(ch[(st + bar) % 4] + 12), 0.2, 0.036, { at, ty: 'triangle', dst: V, echo: 1 });
      if (T > 0.5 && st % 4 === 0) tone(60, 0.15, 0.2 * T, { at, to: 44, dst: V });
    }
    mus.next += 60 / bpm / 4;
    mus.step++;
  }
}
const setMute = (v) => {
  muted = v;
  if (out) out.gain.setTargetAtTime(v ? 0 : 1.5, AC.currentTime, 0.03);
};
