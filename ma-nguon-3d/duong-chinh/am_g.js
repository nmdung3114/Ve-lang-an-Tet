var AM = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // am.js
  var am_exports = {};
  __export(am_exports, {
    taoAm: () => taoAm
  });
  var taoAm = (ac, ra) => {
    const on = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), z = on.getChannelData(0);
    let q = 0;
    for (let i = 0; i < z.length; i++) {
      q = q * 0.97 + (Math.random() * 2 - 1) * 0.03;
      z[i] = q * 7;
    }
    const tr = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), y = tr.getChannelData(0);
    for (let i = 0; i < y.length; i++) y[i] = Math.random() * 2 - 1;
    const nen = (b, f, qq, g, type = "lowpass") => {
      const s = ac.createBufferSource();
      s.buffer = b;
      s.loop = true;
      const l = ac.createBiquadFilter();
      l.type = type;
      l.frequency.value = f;
      l.Q.value = qq;
      const v = ac.createGain();
      v.gain.value = g;
      s.connect(l).connect(v).connect(ra);
      s.start();
      return v;
    };
    const gio = nen(on, 420, 0.4, 0.05), dong = nen(tr, 620, 1.1, 0, "bandpass"), dong2 = nen(tr, 1500, 2.2, 0, "bandpass"), nuoc = nen(on, 900, 0.6, 0), de = nen(tr, 4700, 26, 0, "bandpass");
    const lfo = (p, t, b) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = t;
      g.gain.value = b;
      o.connect(g).connect(p);
      o.start();
      return g;
    };
    const dl = lfo(dong.gain, 1.7, 0), dl2 = lfo(dong2.gain, 3.1, 0), el = lfo(de.gain, 17, 0);
    const nho = {};
    const day = (f) => {
      const k = Math.round(f);
      if (nho[k]) return nho[k];
      const n = Math.round(ac.sampleRate * 2.2), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), N = Math.round(ac.sampleRate / f), r = new Float32Array(N);
      for (let i = 0; i < N; i++) r[i] = Math.random() * 2 - 1;
      for (let i = 0; i < n; i++) {
        const j = i % N, m = (j + 1) % N;
        d[i] = r[j] * Math.min(1, (n - i) / 4e3);
        r[j] = (r[j] * 0.5 + r[m] * 0.5) * 0.9965;
      }
      return nho[k] = b;
    };
    const gay = (f, t, v) => {
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = day(f);
      g.gain.value = v;
      s.connect(g).connect(ra);
      s.start(t);
    };
    const trong = (t, v, f = 78) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(f * 1.7, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(8e-4, t + 0.75);
      o.connect(g).connect(ra);
      o.start(t);
      o.stop(t + 0.8);
    };
    const chieng = (t, v) => [1, 1.48, 2.03, 2.71, 3.4].forEach((m, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = 168 * m;
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(v / (i + 1.4), t + 0.03);
      g.gain.exponentialRampToValueAtTime(4e-4, t + 3.4 - i * 0.4);
      o.connect(g).connect(ra);
      o.start(t);
      o.stop(t + 3.6);
    });
    const chim = (t, v) => {
      for (let k = 0; k < 2 + Math.random() * 3; k++) {
        const o = ac.createOscillator(), g = ac.createGain(), b = 2600 + Math.random() * 1500, u = t + k * 0.14;
        o.frequency.setValueAtTime(b, u);
        o.frequency.exponentialRampToValueAtTime(b * 1.35, u + 0.05);
        o.frequency.exponentialRampToValueAtTime(b * 0.9, u + 0.1);
        g.gain.setValueAtTime(1e-4, u);
        g.gain.linearRampToValueAtTime(v, u + 0.02);
        g.gain.exponentialRampToValueAtTime(2e-4, u + 0.11);
        o.connect(g).connect(ra);
        o.start(u);
        o.stop(u + 0.13);
      }
    };
    const TH = [293.7, 329.6, 392, 440, 493.9, 587.3, 659.3, 784];
    let vt = 3, tn = 0, tt = 0, tc = 0;
    return (moi) => {
      const t = ac.currentTime, s = (p, v) => p.setTargetAtTime(v, t, 0.5);
      s(gio.gain, 0.05);
      s(dong.gain, 0.034 * moi.cho);
      s(dong2.gain, 0.012 * moi.cho);
      s(dl.gain, 0.014 * moi.cho);
      s(dl2.gain, 7e-3 * moi.cho);
      s(nuoc.gain, 0.035 * moi.nuoc);
      s(de.gain, moi.dem ? 0.012 : 0);
      s(el.gain, moi.dem ? 0.012 : 0);
      if (tn < t) tn = t + 0.1;
      while (tn < t + 0.8) {
        const cau = Math.random();
        if (cau < 0.72) {
          gay(TH[vt], tn, 0.1);
          if (Math.random() < 0.22) gay(TH[vt] / 2, tn, 0.07);
          vt = Math.max(0, Math.min(7, vt + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0]));
        }
        tn += [0.32, 0.32, 0.64, 0.48, 0.96][Math.random() * 5 | 0];
      }
      if (moi.den > 0.05) {
        if (tt < t) tt = t + 0.1;
        while (tt < t + 0.8) {
          const v = 0.3 * moi.den;
          [[0, 1], [0.75, 0.55], [1.125, 0.55], [1.5, 0.9], [2.25, 0.5], [2.6, 0.4], [2.8, 0.4]].forEach(([a, b]) => trong(tt + a, v * b));
          chieng(tt, 0.07 * moi.den);
          tt += 3.6;
        }
      }
      if (!moi.dem && tc < t) {
        chim(t + 0.05, 0.018 * (1 - moi.cho * 0.7));
        tc = t + 1.2 + Math.random() * 4;
      }
    };
  };
  return __toCommonJS(am_exports);
})();
