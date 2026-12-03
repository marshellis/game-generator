/* Minigame Mayhem — party engine.
 * Spin the wheel, play a random minigame; placings score points (1st 4, 2nd 3, 3rd 2, last 1) and most points takes the party.
 * Minigames live in games/*.js and call MM.register({...}). See games/README.md for the contract.
 */
'use strict';
(function () {
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const MM = (window.MM = { games: [], W: W, H: H });

  // ---------------------------------------------------------------- utilities
  const U = {
    TAU: TAU,
    rand: (a = 0, b = 1) => a + Math.random() * (b - a),
    randi: (a, b) => Math.floor(a + Math.random() * (b - a + 1)),
    choice: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    clamp: (v, a, b) => (v < a ? a : v > b ? b : v),
    lerp: (a, b, t) => a + (b - a) * t,
    dist: (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay),
    angle: (ax, ay, bx, by) => Math.atan2(by - ay, bx - ax),
    easeOutBack: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
    easeInOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    easeOutElastic: (t) => (t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1),
    norm: (x, y) => { const l = Math.hypot(x, y); return l > 1e-6 ? { x: x / l, y: y / l } : { x: 0, y: 0 }; },
    roundRect: (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); },
    hsl: (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`,
  };
  MM.U = U;

  const FONT = '"Arial Black", "Arial Rounded MT Bold", "Segoe UI Black", system-ui, sans-serif';
  MM.FONT = FONT;

  const COLORS = [
    { main: '#ff4d6d', light: '#ffb3c1', dark: '#a4133c', name: 'Red', hue: 350, seed: 0.0 },
    { main: '#3fa7ff', light: '#b8e0ff', dark: '#0b4f9c', name: 'Blue', hue: 210, seed: 1.1 },
    { main: '#4ee07a', light: '#c4f7d2', dark: '#16803b', name: 'Green', hue: 140, seed: 2.3 },
    { main: '#ffcf33', light: '#fff1b8', dark: '#b07d00', name: 'Yellow', hue: 46, seed: 0.7 },
  ];
  MM.COLORS = COLORS;

  // ------------------------------------------------------------------ canvas
  const cv = document.getElementById('game');
  const glCanvas = document.getElementById('game3d');
  const c = cv.getContext('2d');
  let scale = 1;
  function resize() {
    const cw = Math.min(cv.clientWidth || W, (cv.clientHeight || H) * W / H);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.min(1920, Math.round(cw * dpr));
    if (cv.width !== bw) { cv.width = bw; cv.height = Math.round(bw * H / W); }
    scale = cv.width / W;
  }
  window.addEventListener('resize', resize);
  resize();

  let NOW = 0; // seconds, real clock for cosmetic animation

  // ------------------------------------------------------------------- audio
  const audio = (function () {
    let ac = null, master = null, sfxG = null, musG = null, noiseBuf = null;
    let muted = false;
    try { muted = localStorage.getItem('minigame-mayhem:muted') === '1'; } catch (e) { /* ignore */ }
    const last = {};
    let bank = null;
    function ensure() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ac) {
        ac = new AC();
        master = ac.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(ac.destination);
        bank = makeBank(ac, master);
        sfxG = bank.bus;
        musG = ac.createGain(); musG.gain.value = 0.13; musG.connect(master);
        applyVol();
      }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    }
    function tone(f, dur, type = 'square', vol = 0.2, slide = 0, delay = 0, out) {
      if (!ac) return;
      const t = ac.currentTime + delay;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(out || sfxG); o.start(t); o.stop(t + dur + 0.02);
    }

    // ---- sound bank: layered, filtered, randomised synthesis through a small room reverb.
    // Works on any (Offline)AudioContext so it can be rendered and checked headless.
    function makeBank(ctx, dest) {
      const SR = ctx.sampleRate;
      const R = Math.random;
      function noiseBuf(kind, secs = 2) {
        const b = ctx.createBuffer(1, Math.floor(SR * secs), SR), d = b.getChannelData(0);
        let l = 0, b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < d.length; i++) {
          const w = R() * 2 - 1;
          if (kind === 'brown') { l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; }
          else if (kind === 'pink') { b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0527; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
          else d[i] = w;
        }
        return b;
      }
      const NB = { white: noiseBuf('white'), pink: noiseBuf('pink'), brown: noiseBuf('brown') };
      // bus: comp -> dest, with a reverb send
      const bus = ctx.createGain(); bus.gain.value = 0.6;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2;
      bus.connect(comp); comp.connect(dest);
      const verb = ctx.createConvolver();
      const irLen = Math.floor(SR * 1.4), ir = ctx.createBuffer(2, irLen, SR);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < irLen; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / irLen, 3.2) * (i < SR * 0.012 ? i / (SR * 0.012) : 1);
      }
      verb.buffer = ir;
      const send = ctx.createGain(); send.gain.value = 0.22;
      send.connect(verb); verb.connect(comp);
      const dry = ctx.createGain(); dry.connect(bus); dry.connect(send);
      const wetOnly = ctx.createGain(); wetOnly.gain.value = 0.8; wetOnly.connect(send);

      function env(g, t, a, peak, d, hold = 0) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + Math.max(0.001, a));
        if (hold) g.gain.setValueAtTime(Math.max(0.0002, peak), t + a + hold);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d);
      }
      // oscillator voice: {type, f, to, slide, a, d, hold, vol, delay, pan, detune, filter:{type,f,q}}
      function osc(t0, o) {
        const t = t0 + (o.delay || 0);
        const v = ctx.createOscillator(); v.type = o.type || 'sine';
        v.frequency.setValueAtTime(o.f, t);
        if (o.to) v.frequency.exponentialRampToValueAtTime(Math.max(10, o.to), t + (o.slide || (o.a || 0.005) + (o.d || 0.2)));
        if (o.detune) v.detune.value = o.detune;
        const g = ctx.createGain();
        env(g, t, o.a || 0.004, o.vol || 0.3, o.d || 0.2, o.hold || 0);
        let node = v;
        if (o.filter) { const f = ctx.createBiquadFilter(); f.type = o.filter.type || 'lowpass'; f.frequency.setValueAtTime(o.filter.f, t); if (o.filter.to) f.frequency.exponentialRampToValueAtTime(o.filter.to, t + (o.filter.t || 0.2)); f.Q.value = o.filter.q || 0.7; node.connect(f); node = f; }
        if (o.vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = o.vib.rate; lg.gain.value = o.vib.depth; l.connect(lg); lg.connect(v.frequency); l.start(t); l.stop(t + (o.a || 0.004) + (o.hold || 0) + (o.d || 0.2) + 0.05); }
        node.connect(g); g.connect(o.wet ? wetOnly : dry);
        v.start(t); v.stop(t + (o.a || 0.004) + (o.hold || 0) + (o.d || 0.2) + 0.05);
      }
      // noise voice: {color, type, f, to, q, a, d, hold, vol, delay, rate}
      function nz(t0, o) {
        const t = t0 + (o.delay || 0);
        const s = ctx.createBufferSource(); s.buffer = NB[o.color || 'white'];
        s.playbackRate.value = o.rate || 1;
        const off = R() * 1.0;
        const f = ctx.createBiquadFilter(); f.type = o.type || 'lowpass'; f.frequency.setValueAtTime(o.f || 2000, t); f.Q.value = o.q || 0.7;
        if (o.to) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.to), t + (o.slide || (o.a || 0.003) + (o.d || 0.2)));
        const g = ctx.createGain();
        env(g, t, o.a || 0.002, o.vol || 0.3, o.d || 0.2, o.hold || 0);
        s.connect(f); f.connect(g); g.connect(o.wet ? wetOnly : dry);
        s.start(t, off); s.stop(t + (o.a || 0.002) + (o.hold || 0) + (o.d || 0.2) + 0.05);
      }
      // a struck metal/bell: inharmonic partials with their own decays
      function bell(t, f, vol = 0.25, len = 1.2, ratios = [1, 2.0, 2.76, 4.07, 5.4], delay = 0) {
        ratios.forEach((r, i) => osc(t, { f: f * r, a: 0.002, d: len / (1 + i * 0.9), vol: vol / (1 + i * 0.8), delay }));
      }
      function applause(t, dur = 1.6, vol = 0.5, delay = 0) {
        const n = Math.floor(dur * 70);
        for (let i = 0; i < n; i++) {
          const at = delay + Math.pow(R(), 0.8) * dur;
          const fade = 1 - (at - delay) / dur;
          nz(t, { type: 'bandpass', f: 900 + R() * 3200, q: 1.2 + R() * 2, a: 0.001, d: 0.012 + R() * 0.025, vol: vol * (0.3 + R() * 0.7) * (0.35 + 0.65 * fade), delay: at });
        }
      }
      function cheer(t, dur = 1.5, vol = 0.18, delay = 0) {
        // crowd "wooo": several voices gliding up, through vocal-ish formants, plus breathy noise
        for (let i = 0; i < 7; i++) {
          const f = 190 + R() * 220;
          osc(t, { type: 'sawtooth', f, to: f * (1.25 + R() * 0.3), slide: dur * 0.5, a: 0.12 + R() * 0.2, hold: dur * 0.3, d: dur * 0.5, vol: vol * 0.5, delay: delay + R() * 0.15, filter: { type: 'bandpass', f: 700 + R() * 500, q: 3 }, vib: { rate: 5 + R() * 3, depth: f * 0.02 } });
        }
        nz(t, { color: 'pink', type: 'bandpass', f: 1100, q: 0.8, a: 0.2, hold: dur * 0.3, d: dur * 0.6, vol: vol * 1.2, delay });
      }
      const S = {
        blip: (t, r) => { osc(t, { f: 1500 * r, a: 0.001, d: 0.035, vol: 0.18 }); nz(t, { type: 'highpass', f: 5000, d: 0.01, vol: 0.12 }); },
        select: (t, r) => { nz(t, { type: 'bandpass', f: 2600 * r, q: 6, d: 0.03, vol: 0.5 }); osc(t, { type: 'triangle', f: 880 * r, a: 0.002, d: 0.09, vol: 0.18 }); osc(t, { type: 'triangle', f: 1320 * r, a: 0.002, d: 0.12, vol: 0.12, delay: 0.045 }); },
        tick: (t, r) => { nz(t, { type: 'bandpass', f: 3000 * r, q: 4, d: 0.03, vol: 1.0 }); osc(t, { f: 1700 * r, a: 0.001, d: 0.03, vol: 0.3 }); },
        jump: (t, r) => { nz(t, { color: 'pink', type: 'bandpass', f: 500 * r, to: 1800 * r, q: 1.4, a: 0.03, d: 0.16, vol: 0.5 }); osc(t, { f: 160 * r, to: 300 * r, a: 0.01, d: 0.14, vol: 0.12 }); },
        hit: (t, r) => {
          osc(t, { f: 120 * r, to: 42, slide: 0.15, a: 0.002, d: 0.2, vol: 0.9 });
          nz(t, { type: 'lowpass', f: 3000 * r, to: 400, a: 0.001, d: 0.07, vol: 0.7 });
          nz(t, { color: 'brown', type: 'lowpass', f: 900, a: 0.002, d: 0.14, vol: 0.6 });
        },
        coin: (t, r) => { bell(t, 2100 * r, 0.16, 0.45, [1, 2.76, 5.4]); bell(t, 2800 * r, 0.18, 0.7, [1, 2.76, 5.4, 8.9], 0.07); nz(t, { type: 'highpass', f: 6000, d: 0.015, vol: 0.2 }); },
        pop: (t, r) => { nz(t, { type: 'highpass', f: 900 * r, a: 0.0005, d: 0.035, vol: 1.0 }); nz(t, { type: 'lowpass', f: 1500, a: 0.001, d: 0.08, vol: 0.35 }); osc(t, { f: 700 * r, to: 250, a: 0.001, d: 0.05, vol: 0.2 }); },
        boom: (t, r) => {
          osc(t, { f: 75 * r, to: 28, slide: 0.7, a: 0.004, d: 0.9, vol: 1.0 });
          nz(t, { color: 'brown', type: 'lowpass', f: 1600 * r, to: 140, slide: 1.2, a: 0.005, d: 1.4, vol: 1.0 });
          nz(t, { type: 'lowpass', f: 5000, to: 600, a: 0.001, d: 0.25, vol: 0.6 });
          for (let i = 0; i < 18; i++) nz(t, { type: 'highpass', f: 2000 + R() * 3000, a: 0.0005, d: 0.01 + R() * 0.02, vol: 0.15 + R() * 0.3, delay: 0.05 + Math.pow(R(), 1.5) * 0.8 });
          nz(t, { color: 'brown', type: 'lowpass', f: 500, a: 0.05, d: 1.2, vol: 0.5, wet: true });
        },
        zap: (t, r) => {
          for (const f of [95, 190, 287]) osc(t, { type: 'sawtooth', f: f * r, a: 0.003, d: 0.28, vol: 0.12, filter: { type: 'bandpass', f: 1800, q: 1.5 } });
          for (let i = 0; i < 10; i++) nz(t, { type: 'highpass', f: 3500, a: 0.0005, d: 0.008, vol: 0.4 * R(), delay: R() * 0.28 });
        },
        whoosh: (t, r) => {
          nz(t, { color: 'pink', type: 'bandpass', f: 250 * r, to: 2400 * r, slide: 0.18, q: 1.6, a: 0.09, d: 0.22, vol: 0.85 });
          nz(t, { color: 'white', type: 'bandpass', f: 1200 * r, to: 4000, slide: 0.2, q: 3, a: 0.1, d: 0.15, vol: 0.15 });
        },
        splash: (t, r) => {
          nz(t, { type: 'highpass', f: 2500 * r, to: 700, slide: 0.5, a: 0.004, d: 0.55, vol: 0.7 });
          nz(t, { color: 'brown', type: 'lowpass', f: 600, a: 0.005, d: 0.25, vol: 0.5 });
          for (let i = 0; i < 9; i++) { const f = 500 + R() * 900; osc(t, { f, to: f * 2.2, slide: 0.03, a: 0.002, d: 0.04, vol: 0.12, delay: 0.05 + R() * 0.45 }); }
        },
        shoot: (t, r) => {
          nz(t, { type: 'bandpass', f: 1600 * r, q: 1.2, a: 0.001, d: 0.06, vol: 0.9 });
          osc(t, { f: 170 * r, to: 55, a: 0.002, d: 0.12, vol: 0.6 });
          nz(t, { color: 'pink', type: 'bandpass', f: 1500, to: 400, q: 1, a: 0.01, d: 0.18, vol: 0.25, delay: 0.02 });
        },
        count: (t, r) => { osc(t, { f: 880, a: 0.002, d: 0.12, vol: 0.35 }); osc(t, { type: 'triangle', f: 1760, a: 0.002, d: 0.06, vol: 0.1 }); nz(t, { type: 'bandpass', f: 1800, q: 5, d: 0.02, vol: 0.4 }); },
        go: (t, r) => {
          // referee whistle: pea-whistle trill + breath
          osc(t, { f: 2950, a: 0.015, hold: 0.32, d: 0.08, vol: 0.32, vib: { rate: 34, depth: 140 } });
          osc(t, { f: 5900, a: 0.015, hold: 0.32, d: 0.08, vol: 0.05, vib: { rate: 34, depth: 280 } });
          nz(t, { type: 'bandpass', f: 3000, q: 2, a: 0.02, hold: 0.3, d: 0.1, vol: 0.18 });
        },
        good: (t, r) => { bell(t, 1320 * r, 0.18, 0.5, [1, 2.0, 3.0]); bell(t, 1980 * r, 0.18, 0.7, [1, 2.0, 3.0], 0.08); },
        bad: (t, r) => {
          // game-show buzzer
          osc(t, { type: 'sawtooth', f: 110, a: 0.005, hold: 0.3, d: 0.06, vol: 0.22, filter: { type: 'lowpass', f: 1100, q: 2 } });
          osc(t, { type: 'square', f: 116.5, a: 0.005, hold: 0.3, d: 0.06, vol: 0.14, filter: { type: 'lowpass', f: 900 } });
        },
        win: (t, r) => { bell(t, 1568, 0.2, 1.2, [1, 2.0, 2.4, 3.0, 4.5]); applause(t, 1.8, 0.55, 0.05); cheer(t, 1.4, 0.16, 0.05); },
        fanfare: (t, r) => {
          // brass "ta-da": two chord stabs, filter opening like a horn section, then the crowd
          const chord1 = [196, 262, 330, 392], chord2 = [262, 330, 392, 523];
          chord1.forEach((f) => osc(t, { type: 'sawtooth', f, a: 0.03, hold: 0.08, d: 0.12, vol: 0.09, detune: (R() - 0.5) * 14, filter: { type: 'lowpass', f: 600, to: 2600, t: 0.06, q: 1.2 } }));
          chord2.forEach((f) => osc(t, { type: 'sawtooth', f, a: 0.04, hold: 0.5, d: 0.5, vol: 0.1, delay: 0.2, detune: (R() - 0.5) * 14, filter: { type: 'lowpass', f: 700, to: 3200, t: 0.1, q: 1.2 }, vib: { rate: 5.5, depth: 3 } }));
          osc(t, { f: 65, to: 40, a: 0.005, d: 0.5, vol: 0.5, delay: 0.2 });
          applause(t, 2.4, 0.6, 0.3); cheer(t, 1.8, 0.18, 0.3);
        },
        lose: (t, r) => {
          // sad trombone: wah wah wah waaah
          [[311, 0.0, 0.28], [293, 0.32, 0.28], [277, 0.64, 0.28], [262, 0.96, 0.9]].forEach(([f, d, len], i) =>
            osc(t, { type: 'sawtooth', f, a: 0.04, hold: len * 0.6, d: len * 0.4, vol: 0.14, delay: d, filter: { type: 'lowpass', f: 500, to: 1400, t: 0.12, q: 4 }, vib: i === 3 ? { rate: 6, depth: 8 } : null }));
        },
        spin: (t, r) => { S.whoosh(t, r * 0.8); for (let i = 0; i < 8; i++) nz(t, { type: 'bandpass', f: 2600, q: 8, d: 0.02, vol: 0.5, delay: i * 0.035 }); },
        ding: (t, r) => bell(t, 1046 * r, 0.3, 2.0, [1, 2.0, 2.4, 3.01, 4.2, 5.43]),
      };
      return {
        bus,
        play(name, when) { const t = when !== undefined ? when : ctx.currentTime + 0.005; (S[name] || S.blip)(t, 0.93 + R() * 0.14); },
        names: Object.keys(S),
      };
    }

    function play(name) {
      if (!ac || muted || !bank) return;
      const t = performance.now();
      if (last[name] && t - last[name] < 45) return;
      last[name] = t;
      try { bank.play(name); } catch (e) { /* never break the game for a sound */ }
    }
    // headless check: render one sound offline, return peak + length of audible tail
    async function renderTest(name) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const oc = new OAC(2, 44100 * 4, 44100);
      const b = makeBank(oc, oc.destination);
      b.play(name, 0.01);
      const buf = await oc.startRendering();
      const d = buf.getChannelData(0); let peak = 0, lastLoud = 0;
      for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; if (v > 0.01) lastLoud = i; }
      return { name, peak: +peak.toFixed(3), secs: +(lastLoud / 44100).toFixed(2), nan: d.some((v) => Number.isNaN(v)) };
    }
    // ---- music lives in music.js (MM.Music); these just route to it
    let mood = 'menu';
    function music(m) {
      mood = m || mood;
      if (!ensure() || !MM.Music) return;
      MM.Music.start(ac, musG);
      MM.Music.play(mood);
    }
    function setMood(m, o) { mood = m; if (MM.Music && ac) MM.Music.play(m, o); }
    // volume levels 0..3 (off/low/med/high), saved per device
    const LV = [0, 0.45, 0.8, 1.15];
    let vol = { music: 2, sfx: 2 };
    try { const v = JSON.parse(localStorage.getItem('minigame-mayhem:volume') || 'null'); if (v) vol = Object.assign(vol, v); } catch (e) { /* ignore */ }
    function applyVol() { if (musG) musG.gain.value = 0.5 * LV[vol.music]; if (sfxG) sfxG.gain.value = 0.6 * LV[vol.sfx]; }
    function setVol(kind, lv) { vol[kind] = lv; applyVol(); try { localStorage.setItem('minigame-mayhem:volume', JSON.stringify(vol)); } catch (e) { /* ignore */ } }
    function setMuted(v) {
      muted = v;
      try { localStorage.setItem('minigame-mayhem:muted', v ? '1' : '0'); } catch (e) { /* ignore */ }
      if (master) master.gain.value = v ? 0 : 0.7;
    }
    return { ensure, play, renderTest, names: () => (bank ? bank.names : null), music, setMood, setVol, get vol() { return vol; }, intensity: (k) => MM.Music && MM.Music.intensity(k), toggleMute: () => setMuted(!muted), get muted() { return muted; } };
  })();
  MM.audio = audio;

  // ------------------------------------------------------------------- input
  const SCHEMES = [
    { label: 'W A S D + Space', short: 'Space', up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], a: ['Space'] },
    { label: 'Arrows + Enter', short: 'Enter', up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], a: ['Enter', 'NumpadEnter'] },
    { label: 'I J K L + U', short: 'U', up: ['KeyI'], down: ['KeyK'], left: ['KeyJ'], right: ['KeyL'], a: ['KeyU'] },
    { label: 'Numpad 8 4 5 6 + 0', short: 'Num 0', up: ['Numpad8'], down: ['Numpad5', 'Numpad2'], left: ['Numpad4'], right: ['Numpad6'], a: ['Numpad0'] },
  ];
  const GAME_KEYS = new Set();
  SCHEMES.forEach((s) => ['up', 'down', 'left', 'right', 'a'].forEach((k) => s[k].forEach((code) => GAME_KEYS.add(code))));
  const keys = new Set();
  // keys pressed since the last frame: a quick tap counts even if it is released before the game looks
  const taps = new Set();
  let keyListeners = [];
  window.addEventListener('keydown', (e) => {
    if (GAME_KEYS.has(e.code) || e.code === 'Escape') e.preventDefault();
    audio.ensure();
    if (!e.repeat) {
      keys.add(e.code); taps.add(e.code);
      keyListeners.forEach((fn) => fn(e));
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
  const anyKey = (list) => list.some((k) => keys.has(k) || taps.has(k));

  function pads() {
    const list = [];
    try { const gp = navigator.getGamepads ? navigator.getGamepads() : []; for (const p of gp) if (p && p.connected) list.push(p); } catch (e) { /* ignore */ }
    return list;
  }
  function readSlot(slot) {
    const s = SCHEMES[slot];
    let x = (anyKey(s.right) ? 1 : 0) - (anyKey(s.left) ? 1 : 0);
    let y = (anyKey(s.down) ? 1 : 0) - (anyKey(s.up) ? 1 : 0);
    let a = anyKey(s.a);
    const p = pads()[slot];
    if (p) {
      const ax = p.axes[0] || 0, ay = p.axes[1] || 0;
      if (Math.abs(ax) > 0.25) x = ax;
      if (Math.abs(ay) > 0.25) y = ay;
      const b = (i) => p.buttons[i] && p.buttons[i].pressed;
      if (b(14)) x = -1; if (b(15)) x = 1; if (b(12)) y = -1; if (b(13)) y = 1;
      if (b(0) || b(1) || b(2) || b(3) || b(5) || b(7)) a = true;
    }
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    return { x, y, a };
  }
  // edge-detected "action pressed" per slot for menus (keyboard + gamepad)
  const menuPrev = [false, false, false, false];
  const menuDirPrev = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
  function pollMenu() {
    const events = [];
    for (let s = 0; s < 4; s++) {
      const r = readSlot(s);
      if (r.a && !menuPrev[s]) events.push({ slot: s, type: 'a' });
      menuPrev[s] = r.a;
      const dx = Math.abs(r.x) > 0.5 ? Math.sign(r.x) : 0, dy = Math.abs(r.y) > 0.5 ? Math.sign(r.y) : 0;
      if (dx && dx !== menuDirPrev[s].x) events.push({ slot: s, type: 'dir', x: dx, y: 0 });
      if (dy && dy !== menuDirPrev[s].y) events.push({ slot: s, type: 'dir', x: 0, y: dy });
      menuDirPrev[s] = { x: dx, y: dy };
    }
    return events;
  }

  // mouse (logical coords)
  const mouse = { x: -1, y: -1, down: false };
  function toLogical(e) {
    // the canvas may be letterboxed (object-fit: contain) in fullscreen
    const r = cv.getBoundingClientRect();
    const cw = Math.min(r.width, r.height * W / H), ch = cw * H / W;
    const ox = r.left + (r.width - cw) / 2, oy = r.top + (r.height - ch) / 2;
    return { x: (e.clientX - ox) / cw * W, y: (e.clientY - oy) / ch * H };
  }
  cv.addEventListener('pointermove', (e) => { const p = toLogical(e); mouse.x = p.x; mouse.y = p.y; });
  cv.addEventListener('pointerleave', () => { mouse.x = -1; mouse.y = -1; });
  cv.addEventListener('pointerdown', (e) => {
    audio.ensure();
    const p = toLogical(e); mouse.x = p.x; mouse.y = p.y;
    for (let i = ui.hits.length - 1; i >= 0; i--) {
      const b = ui.hits[i];
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { audio.play('select'); b.fn(); return; }
    }
    if (screen && screen.onClick) screen.onClick(p);
  });

  // --------------------------------------------------------------------- FX
  const fx = {
    parts: [], texts: [], rings: [], shakeA: 0, flashA: 0, flashC: '#fff',
    burst(x, y, color, n = 20, o = {}) {
      const sp = o.speed || 320, life = o.life || 0.8, size = o.size || 6;
      for (let i = 0; i < n && this.parts.length < 1800; i++) {
        const a = (o.angle !== undefined ? o.angle + U.rand(-1, 1) * (o.spread || 0.6) : U.rand(0, TAU));
        const v = sp * U.rand(0.3, 1);
        this.parts.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: life * U.rand(0.6, 1.2), max: life,
          size: size * U.rand(0.6, 1.3), color: Array.isArray(color) ? U.choice(color) : color,
          g: o.gravity !== undefined ? o.gravity : 400, drag: o.drag !== undefined ? o.drag : 1.6, shape: o.shape || 'circle',
          rot: U.rand(0, TAU), vr: U.rand(-10, 10), glow: !!o.glow,
        });
      }
    },
    confetti(x, y, n = 80, o = {}) {
      this.burst(x, y, ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c', '#ffffff'], n,
        Object.assign({ speed: 650, life: 2.2, size: 9, gravity: 520, drag: 1.2, shape: 'confetti' }, o));
    },
    sparkle(x, y, color = '#fff', n = 10) { this.burst(x, y, color, n, { speed: 160, life: 0.6, size: 5, gravity: 0, shape: 'star', glow: true }); },
    text(x, y, str, color = '#fff', size = 34) { this.texts.push({ x, y, str, color, size, life: 1.1, max: 1.1 }); },
    ring(x, y, color = '#fff', r = 80, life = 0.5) { this.rings.push({ x, y, color, r, life, max: life }); },
    shake(a) { this.shakeA = Math.max(this.shakeA, a); },
    flash(color = '#fff', a = 0.5) { this.flashC = color; this.flashA = Math.max(this.flashA, a); },
    clear() { this.parts.length = 0; this.texts.length = 0; this.rings.length = 0; this.shakeA = 0; this.flashA = 0; },
    update(dt) {
      for (let i = this.parts.length - 1; i >= 0; i--) {
        const p = this.parts[i];
        p.life -= dt; if (p.life <= 0) { this.parts.splice(i, 1); continue; }
        p.vy += p.g * dt; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      }
      for (let i = this.texts.length - 1; i >= 0; i--) { const t = this.texts[i]; t.life -= dt; t.y -= 60 * dt; if (t.life <= 0) this.texts.splice(i, 1); }
      for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.life -= dt; if (r.life <= 0) this.rings.splice(i, 1); }
      this.shakeA *= Math.exp(-8 * dt); if (this.shakeA < 0.3) this.shakeA = 0;
      this.flashA = Math.max(0, this.flashA - dt * 2.2);
    },
    draw(c) {
      for (const r of this.rings) {
        const k = 1 - r.life / r.max;
        c.globalAlpha = (1 - k) * 0.9; c.strokeStyle = r.color; c.lineWidth = 10 * (1 - k) + 1;
        c.beginPath(); c.arc(r.x, r.y, r.r * U.easeOutCubic(k) + 4, 0, TAU); c.stroke();
      }
      c.globalAlpha = 1;
      for (const p of this.parts) {
        const k = p.life / p.max;
        c.globalAlpha = Math.min(1, k * 1.5);
        c.fillStyle = p.color;
        if (p.shape === 'confetti') {
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(1, Math.cos(p.rot * 2)); c.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); c.restore();
        } else if (p.shape === 'square') {
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size); c.restore();
        } else if (p.shape === 'star') {
          const s = p.size * (0.5 + k);
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
          c.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? s * 0.35 : s; const a = i * Math.PI / 4; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.fill(); c.restore();
        } else {
          c.beginPath(); c.arc(p.x, p.y, p.size * (0.4 + 0.6 * k), 0, TAU); c.fill();
        }
      }
      c.globalAlpha = 1;
      for (const t of this.texts) {
        const k = 1 - t.life / t.max;
        const s = k < 0.15 ? U.easeOutBack(k / 0.15) : 1;
        c.globalAlpha = Math.min(1, t.life / t.max * 2.5);
        text(c, t.str, t.x, t.y, { size: t.size * s, color: t.color });
      }
      c.globalAlpha = 1;
    },
  };
  MM.fx = fx;

  // ---------------------------------------------------------------- drawing
  function text(c, str, x, y, o = {}) {
    const size = o.size || 32;
    c.font = `${o.weight || 900} ${size}px ${o.font || FONT}`;
    c.textAlign = o.align || 'center';
    c.textBaseline = o.baseline || 'middle';
    if (o.stroke !== false) {
      c.lineJoin = 'round';
      c.lineWidth = o.strokeWidth || Math.max(3, size * 0.16);
      c.strokeStyle = o.stroke || 'rgba(10,10,30,0.85)';
      c.strokeText(str, x, y);
    }
    c.fillStyle = o.color || '#fff';
    c.fillText(str, x, y);
  }
  MM.text = text;

  // 2D portrait of a player (matches the 3D cartoon people): shirt shoulders, head, hair style per seat, face by mood
  const SKIN2 = ['#f2c7a5', '#c68e62', '#ffdcc2', '#8d5a3b'], HAIR2 = ['#4a2c1a', '#1d1a22', '#f3c55a', '#c0461f'];
  function blob(c, x, y, r, col, o = {}) {
    if (typeof col === 'number') col = COLORS[col];
    if (col && col.color) col = col.color; // a player object
    const idx = Math.max(0, COLORS.indexOf(col));
    const isBot = o.bot !== undefined ? o.bot : party.slots[idx] === 'bot';
    const sq = o.squash || 0;
    c.save();
    c.translate(x, y);
    if (o.alpha !== undefined) c.globalAlpha *= o.alpha;
    if (o.shadow !== false) { c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.ellipse(0, r * 0.95, r * 0.85, r * 0.22, 0, 0, TAU); c.fill(); }
    if (o.rot) c.rotate(o.rot);
    c.scale(1 + sq, 1 - sq);
    const lw = Math.max(1.5, r * 0.07);
    c.lineJoin = 'round'; c.strokeStyle = '#1a1430'; c.lineWidth = lw;
    // shoulders / shirt
    const sg = c.createLinearGradient(0, r * 0.2, 0, r);
    sg.addColorStop(0, col.light); sg.addColorStop(0.35, col.main); sg.addColorStop(1, col.dark);
    c.fillStyle = sg;
    c.beginPath(); c.moveTo(-r * 0.9, r * 0.98); c.quadraticCurveTo(-r * 0.92, r * 0.36, -r * 0.3, r * 0.3); c.lineTo(r * 0.3, r * 0.3); c.quadraticCurveTo(r * 0.92, r * 0.36, r * 0.9, r * 0.98); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = col.light; c.beginPath(); c.arc(0, r * 0.66, r * 0.15, 0, TAU); c.fill();
    // head
    const hy = -r * 0.18, hr = r * 0.58;
    const skin = SKIN2[idx % 4], hair = HAIR2[idx % 4];
    c.fillStyle = skin;
    for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * hr * 0.98, hy + hr * 0.05, hr * 0.2, hr * 0.26, 0, 0, TAU); c.fill(); c.stroke(); }
    const hg = c.createRadialGradient(-hr * 0.3, hy - hr * 0.3, hr * 0.1, 0, hy, hr * 1.05);
    hg.addColorStop(0, '#ffffff'); hg.addColorStop(0.15, skin); hg.addColorStop(1, shade(skin, -0.15));
    c.fillStyle = hg; c.beginPath(); c.arc(0, hy, hr, 0, TAU); c.fill(); c.stroke();
    // hair styles: 0 spiky, 1 cap, 2 ponytail, 3 curly
    c.fillStyle = hair;
    if (idx === 0) { c.beginPath(); c.moveTo(-hr * 1.0, hy - hr * 0.05); for (let i = 0; i <= 7; i++) { const a = Math.PI + i / 7 * Math.PI; const rr = i % 2 ? hr * 1.32 : hr * 1.0; c.lineTo(Math.cos(a) * rr, hy - hr * 0.1 + Math.sin(a) * rr * 0.95); } c.closePath(); c.fill(); c.stroke(); }
    else if (idx === 1) { c.fillStyle = col.light; c.beginPath(); c.ellipse(0, hy - hr * 0.42, hr * 1.02, hr * 0.62, 0, Math.PI, TAU); c.fill(); c.stroke(); c.fillStyle = col.main; c.beginPath(); c.ellipse(hr * 0.35, hy - hr * 0.44, hr * 0.85, hr * 0.16, -0.05, 0, TAU); c.fill(); c.stroke(); }
    else if (idx === 2) { c.beginPath(); c.ellipse(hr * 0.95, hy + hr * 0.1, hr * 0.3, hr * 0.6, -0.4, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0, hy - hr * 0.35, hr * 1.05, hr * 0.75, 0, Math.PI * 1.02, TAU * 0.99); c.fill(); c.stroke(); c.fillStyle = col.light; c.beginPath(); c.arc(hr * 0.78, hy - hr * 0.42, hr * 0.13, 0, TAU); c.fill(); }
    else { for (let i = 0; i < 9; i++) { const a = Math.PI * 1.05 + i / 8 * Math.PI * 0.9; c.beginPath(); c.arc(Math.cos(a) * hr * 0.85, hy + Math.sin(a) * hr * 0.75 - hr * 0.1, hr * 0.3, 0, TAU); c.fill(); } }
    // face
    const mood = o.mood || 'happy';
    const look = o.look || { x: 0, y: 0 };
    const blink = ((NOW + col.seed) % 3.4) < 0.11;
    c.lineCap = 'round';
    for (const sx of [-1, 1]) {
      const ex = sx * hr * 0.36 + look.x * hr * 0.06, ey = hy + hr * 0.05;
      if (mood === 'dizzy' || mood === 'out') { const e = hr * 0.13; c.lineWidth = lw; c.beginPath(); c.moveTo(ex - e, ey - e); c.lineTo(ex + e, ey + e); c.moveTo(ex + e, ey - e); c.lineTo(ex - e, ey + e); c.stroke(); continue; }
      if (blink) { c.lineWidth = lw; c.beginPath(); c.moveTo(ex - hr * 0.13, ey); c.lineTo(ex + hr * 0.13, ey); c.stroke(); continue; }
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, ey, hr * 0.17, hr * 0.21, 0, 0, TAU); c.fill();
      c.fillStyle = '#16122a'; c.beginPath(); c.arc(ex + look.x * hr * 0.05, ey + hr * 0.02, hr * 0.1, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + look.x * hr * 0.05 - hr * 0.04, ey - hr * 0.03, hr * 0.035, 0, TAU); c.fill();
      c.strokeStyle = hair; c.lineWidth = lw * 1.1; c.beginPath();
      const by = ey - hr * 0.3;
      if (mood === 'angry') { c.moveTo(ex - sx * hr * 0.15, by - hr * 0.06); c.lineTo(ex + sx * hr * 0.15, by + hr * 0.05); }
      else if (mood === 'sad') { c.moveTo(ex - sx * hr * 0.15, by + hr * 0.05); c.lineTo(ex + sx * hr * 0.15, by - hr * 0.04); }
      else { c.moveTo(ex - hr * 0.14, by); c.quadraticCurveTo(ex, by - hr * 0.08, ex + hr * 0.14, by); }
      c.stroke(); c.strokeStyle = '#1a1430';
    }
    c.fillStyle = 'rgba(255,110,140,0.35)'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * hr * 0.55, hy + hr * 0.32, hr * 0.14, hr * 0.08, 0, 0, TAU); c.fill(); }
    c.lineWidth = lw; c.beginPath();
    const my = hy + hr * 0.45;
    if (mood === 'sad' || mood === 'out') c.arc(0, my + hr * 0.18, hr * 0.2, 1.15 * Math.PI, 1.85 * Math.PI);
    else if (mood === 'wow' || mood === 'dizzy') c.ellipse(0, my, hr * 0.09, hr * 0.12, 0, 0, TAU);
    else if (mood === 'grin') { c.moveTo(-hr * 0.26, my - hr * 0.05); c.quadraticCurveTo(0, my + hr * 0.3, hr * 0.26, my - hr * 0.05); c.closePath(); c.fillStyle = '#7a1630'; c.fill(); }
    else c.arc(0, my - hr * 0.08, hr * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
    c.stroke();
    if (isBot) {
      c.strokeStyle = '#c9d1dc'; c.lineWidth = lw; c.beginPath(); c.moveTo(hr * 0.35, hy - hr * 0.85); c.lineTo(hr * 0.45, hy - hr * 1.45); c.stroke();
      c.fillStyle = Math.sin(NOW * 6) > 0 ? '#ff3b3b' : '#ff9a9a'; c.beginPath(); c.arc(hr * 0.45, hy - hr * 1.5, hr * 0.12, 0, TAU); c.fill();
      c.fillStyle = 'rgba(89,227,255,0.35)'; U.roundRect(c, -hr * 0.62, hy - hr * 0.2, hr * 1.24, hr * 0.42, hr * 0.2); c.fill();
      c.strokeStyle = 'rgba(26,168,214,0.9)'; c.lineWidth = lw * 0.6; c.stroke();
    }
    if (o.crown) drawCrown(c, 0, hy - hr * 1.15, r * 0.7);
    c.restore();
  }
  function drawCrown(c, x, y, s) {
    c.save(); c.translate(x, y + Math.sin(NOW * 4) * s * 0.06);
    const g = c.createLinearGradient(0, -s * 0.6, 0, s * 0.1);
    g.addColorStop(0, '#fff4b0'); g.addColorStop(0.5, '#ffd000'); g.addColorStop(1, '#c88a00');
    c.fillStyle = g; c.strokeStyle = '#7a4f00'; c.lineWidth = Math.max(2, s * 0.06);
    c.beginPath();
    c.moveTo(-s * 0.5, 0); c.lineTo(-s * 0.55, -s * 0.5); c.lineTo(-s * 0.25, -s * 0.25); c.lineTo(0, -s * 0.65);
    c.lineTo(s * 0.25, -s * 0.25); c.lineTo(s * 0.55, -s * 0.5); c.lineTo(s * 0.5, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff4d6d'; c.beginPath(); c.arc(0, -s * 0.15, s * 0.08, 0, TAU); c.fill();
    c.restore();
  }
  MM.blob = blob; MM.crown = drawCrown;

  function bgGradient(c, top, bottom) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function vignette(c, a = 0.45) {
    const g = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function menuBackground(c, hue = 265) {
    bgGradient(c, U.hsl(hue, 70, 22), U.hsl(hue + 40, 75, 12));
    // rotating sun rays
    c.save(); c.translate(W / 2, H * 0.55); c.rotate(NOW * 0.08);
    c.fillStyle = 'rgba(255,255,255,0.045)';
    for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1400, i * TAU / 16, i * TAU / 16 + TAU / 32); c.closePath(); c.fill(); }
    c.restore();
    // floating shapes
    for (let i = 0; i < 26; i++) {
      const s = (i * 97.13) % 1, s2 = (i * 41.7) % 1;
      const x = ((s * W + NOW * (20 + s2 * 40)) % (W + 100)) - 50;
      const y = (s2 * H + Math.sin(NOW * 0.7 + i) * 30);
      c.globalAlpha = 0.12 + s2 * 0.12;
      c.fillStyle = COLORS[i % 4].main;
      c.save(); c.translate(x, y); c.rotate(NOW * (s - 0.5) * 2 + i);
      const r = 8 + s * 22;
      if (i % 3 === 0) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }
      else if (i % 3 === 1) c.fillRect(-r, -r, r * 2, r * 2);
      else { c.beginPath(); c.moveTo(0, -r); c.lineTo(r, r); c.lineTo(-r, r); c.closePath(); c.fill(); }
      c.restore();
    }
    c.globalAlpha = 1;
    vignette(c, 0.55);
  }
  MM.bg = bgGradient; MM.vignette = vignette; MM.menuBackground = menuBackground;

  // immediate-mode UI
  const ui = {
    hits: [], next: [],
    begin() { this.next = []; },
    end() { this.hits = this.next; },
    button(x, y, w, h, label, fn, o = {}) {
      const hover = mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
      const focus = o.focus;
      const lift = hover || focus ? -4 : 0;
      c.save();
      c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, x, y + 6, w, h, h * 0.3); c.fill();
      const g = c.createLinearGradient(0, y + lift, 0, y + h + lift);
      const col = o.color || '#ff4d6d';
      g.addColorStop(0, o.light || '#ff8fa3'); g.addColorStop(1, col);
      c.fillStyle = g; U.roundRect(c, x, y + lift, w, h, h * 0.3); c.fill();
      c.lineWidth = focus ? 5 : 3; c.strokeStyle = focus ? '#fff' : 'rgba(255,255,255,0.5)'; c.stroke();
      text(c, label, x + w / 2, y + h / 2 + lift + 1, { size: o.size || h * 0.42 });
      c.restore();
      this.next.push({ x, y, w, h, fn });
      return hover;
    },
    hit(x, y, w, h, fn) { this.next.push({ x, y, w, h, fn }); },
  };
  MM.ui = ui;

  // -------------------------------------------------------------- transitions
  const wipe = { t: 0, phase: 0, then: null, color: '#1b0f3b' };
  function go(fn) {
    if (wipe.phase) return;
    wipe.phase = 1; wipe.t = 0; wipe.then = fn;
    audio.play('whoosh');
  }
  function updateWipe(dt) {
    if (!wipe.phase) return;
    wipe.t += dt / 0.32;
    if (wipe.t >= 1) {
      if (wipe.phase === 1) { wipe.phase = 2; wipe.t = 0; const f = wipe.then; wipe.then = null; f && f(); }
      else { wipe.phase = 0; wipe.t = 0; }
    }
  }
  function drawWipe(c) {
    if (!wipe.phase) return;
    const k = wipe.phase === 1 ? U.easeInOut(wipe.t) : 1 - U.easeInOut(wipe.t);
    const cols = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#1b0f3b'];
    for (let i = 0; i < 5; i++) {
      const kk = U.clamp(k * 1.25 - (wipe.phase === 1 ? i : 4 - i) * 0.06, 0, 1);
      if (kk <= 0) continue;
      const w = (W + 600) * kk;
      c.fillStyle = cols[i];
      c.beginPath();
      c.moveTo(-300, 0); c.lineTo(-300 + w + 300, 0); c.lineTo(-300 + w, H); c.lineTo(-300, H); c.closePath(); c.fill();
    }
  }

  // ------------------------------------------------------------------- state
  const party = {
    slots: ['human', 'bot', 'bot', 'off'], // human | bot | off
    rounds: 10, botLevels: [1, 1, 1, 1], // per seat: 0 easy, 1 normal, 2 hard, 3 expert
    round: 0, wins: [0, 0, 0, 0], // party POINTS per seat (name kept from v1) played: [], history: [], mode: 'party', tiebreak: null, spinner: 0,
  };
  try {
    const saved = JSON.parse(localStorage.getItem('minigame-mayhem:setup') || 'null');
    if (saved && Array.isArray(saved.slots) && saved.slots.length === 4) { party.slots = saved.slots; party.rounds = saved.rounds || 10; party.botLevels = Array.isArray(saved.botLevels) ? saved.botLevels.slice(0, 4) : [0, 1, 2, 3].map(() => saved.botLevel ?? 1); }
  } catch (e) { /* ignore */ }
  function saveSetup() { try { localStorage.setItem('minigame-mayhem:setup', JSON.stringify({ slots: party.slots, rounds: party.rounds, botLevels: party.botLevels })); } catch (e) { /* ignore */ } }
  const BOT_SKILL = [0.3, 0.62, 0.86, 1.0];
  const BOT_LEVELS = [
    { name: 'Easy', color: '#2e9e5b', light: '#6ee7a0' },
    { name: 'Normal', color: '#3d6bd8', light: '#8fb0ff' },
    { name: 'Hard', color: '#e07a00', light: '#ffc46b' },
    { name: 'Expert', color: '#c9184a', light: '#ff8fa3' },
  ];
  const BOT_NAMES = ['Bot Bloop', 'Bot Zippy', 'Bot Wobble', 'Bot Sprocket'];
  function slotName(s) { return party.slots[s] === 'bot' ? BOT_NAMES[s] : 'P' + (s + 1); }
  function levelTag(s) { return party.slots[s] === 'bot' ? ' (' + BOT_LEVELS[party.botLevels[s] ?? 1].name + ')' : ''; }
  function activeSlots() { return [0, 1, 2, 3].filter((s) => party.slots[s] !== 'off'); }

  // SDK (account chip, parent time limits) — optional, the game works without it
  // the site's learning loop + parent rules: one whole party counts as one round (see /arcade/_sdk/rounds.js)
  const rounds = {
    gate() { try { return window.MGRounds ? window.MGRounds.gate() : Promise.resolve(true); } catch (e) { return Promise.resolve(true); } },
    end() { try { window.MGRounds && MGRounds.end(); } catch (e) { /* never break the game */ } },
  };

  // ------------------------------------------------------- minigame context
  function makeCtx(def, slots, opts = {}) {
    const g = {
      W, H, U, TAU, def, t: 0, duration: def.duration || 30, timeLeft: def.duration || 30,
      _cur: null,
      // inside a bot's turn this is THAT bot's skill; elsewhere the average of the bots in the round
      get botSkill() {
        if (this._cur) return this._cur.skill;
        const bots = this.players.filter((p) => p.bot);
        return bots.length ? bots.reduce((a, p) => a + p.skill, 0) / bots.length : 0.62;
      },
      finished: null, state: {}, outOrder: 0,
      players: slots.map((slot, k) => ({
        i: k, slot, color: COLORS[slot], name: opts.names ? opts.names[k] : slotName(slot),
        bot: opts.bots ? opts.bots[k] : party.slots[slot] === 'bot',
        skill: opts.botSkill !== undefined ? opts.botSkill : BOT_SKILL[party.botLevels[slot] ?? 1],
        score: 0, out: false, outAt: 0, x: W / 2, y: H / 2, in: { x: 0, y: 0, a: false, ap: false }, _pa: false,
      })),
      fx, sfx: (n) => audio.play(n), shake: (a) => fx.shake(a), flash: (col, a) => fx.flash(col, a),
      text, blob: (cc, p, x, y, r, o) => blob(cc, x, y, r, p.color, o), crown: drawCrown, bg: bgGradient, vignette,
      alive() { return this.players.filter((p) => !p.out); },
      eliminate(p, o = {}) {
        if (p.out || this.finished) return;
        p.out = true; p.outAt = this.t + (this.outOrder++) * 1e-6;
        if (o.fx !== false) {
          fx.burst(o.x ?? p.x, o.y ?? p.y, [p.color.main, p.color.light, '#fff'], 30, { speed: 420 });
          fx.ring(o.x ?? p.x, o.y ?? p.y, p.color.light, 90);
          fx.text(o.x ?? p.x, (o.y ?? p.y) - 40, 'OUT!', p.color.light, 36);
          fx.shake(10);
        }
        audio.play('boom');
      },
      addScore(p, n = 1, o = {}) {
        if (this.finished) return;
        p.score += n;
        if (o.fx !== false && o.x !== undefined) fx.text(o.x, o.y, (n > 0 ? '+' : '') + n, p.color.light, 30);
      },
      finish(order) { if (!this.finished) this.finished = { order: order || null, t: 0 }; },
      // spread starting spots: ring around a center
      spawnRing(cx = W / 2, cy = H / 2 + 30, r = 220, start = -Math.PI * 0.75) {
        const n = this.players.length;
        return this.players.map((p, k) => ({ x: cx + Math.cos(start + k * TAU / n) * r, y: cy + Math.sin(start + k * TAU / n) * r }));
      },
      // spread evenly along x
      spawnRow(y = H / 2, x0 = 220, x1 = W - 220) {
        const n = this.players.length;
        return this.players.map((p, k) => ({ x: n === 1 ? W / 2 : x0 + (x1 - x0) * k / (n - 1), y }));
      },
      // bot helper: steer toward a point with skill-based wobble; returns {x,y}
      steer(p, tx, ty, wobble = 1) {
        const n = U.norm(tx - p.x, ty - p.y);
        const noise = (1 - (p.bot ? p.skill : this.botSkill)) * 0.9 * wobble;
        const ph = this.t * 2 + p.i * 7.3;
        const a = Math.atan2(n.y, n.x) + Math.sin(ph) * noise;
        const d = U.dist(p.x, p.y, tx, ty);
        const m = d < 6 ? 0 : 1;
        return { x: Math.cos(a) * m, y: Math.sin(a) * m };
      },
      // bot helper: true with per-second probability `rate` (frame-rate independent)
      chance(rate, dt) { return Math.random() < 1 - Math.exp(-rate * dt); },
      // bot helper: reaction delay in seconds that shrinks with skill
      reaction() { return U.lerp(0.55, 0.12, this.botSkill) * U.rand(0.8, 1.3); },
      arena: { x: 40, y: 96, w: W - 80, h: H - 136 },
    };
    if (def.three && MM.W3) MM.W3.extendCtx(g, opts);
    return g;
  }
  MM.makeCtx = makeCtx;

  // Make bots move like people: they see a moment late, turn the stick smoothly instead of snapping,
  // and now and then hesitate. Better bots react faster and hesitate less. (Action presses pass through.)
  function humanize(g, p, r, dt) {
    const h = p._h || (p._h = { q: [], x: 0, y: 0, pause: 0, nextPause: U.rand(2, 6) });
    const sk = p.skill ?? g.botSkill;
    // survival/dodge games punish a late or hesitant stick hard, so bots stay sharper there
    const surv = (g.def.rankBy || 'score') === 'survival';
    const lat = U.lerp(0.17, 0.05, sk) * (surv ? 0.45 : 1);
    h.q.push({ t: g.t, x: +r.x || 0, y: +r.y || 0 });
    let tgt = h.q[0];
    while (h.q.length > 1 && h.q[1].t <= g.t - lat) { h.q.shift(); tgt = h.q[0]; }
    const rate = U.lerp(9, 20, sk), f = 1 - Math.exp(-rate * dt);
    h.x += (tgt.x - h.x) * f; h.y += (tgt.y - h.y) * f;
    const moving = Math.hypot(h.x, h.y) > 0.3;
    if (h.pause > 0) h.pause -= dt;
    else if (moving && sk < 0.95 && !surv) { h.nextPause -= dt; if (h.nextPause <= 0) { h.pause = U.rand(0.12, 0.35) * (1.2 - sk); h.nextPause = U.rand(3, 8) / (1.1 - sk * 0.6); } }
    const m = h.pause > 0 ? 0.2 : 1;
    return { x: h.x * m, y: h.y * m, a: r.a };
  }

  function stepCtx(g, dt, inputFor) {
    if (g.finished) { g.finished.t += dt; if (g.w) MM.W3.animCtx(g, dt); return; }
    for (const p of g.players) {
      let r;
      if (p.out && !g.def.inputWhenOut) r = { x: 0, y: 0, a: false };
      else if (p.bot) {
        g._cur = p;
        try { r = g.def.bot ? (g.def.bot(g, p, dt) || {}) : { x: 0, y: 0, a: false }; } finally { g._cur = null; }
        if (!g.def.botRaw) r = humanize(g, p, r, dt);
      }
      else r = inputFor(p);
      const a = !!r.a;
      p.in = { x: U.clamp(+r.x || 0, -1, 1), y: U.clamp(+r.y || 0, -1, 1), a, ap: a && !p._pa };
      p._pa = a;
    }
    g.t += dt;
    g.timeLeft = Math.max(0, g.duration - g.t);
    g.def.update(g, dt);
    if (!g.finished && (g.def.rankBy || 'score') === 'survival' && !g.def.noAutoEnd && g.players.length > 1 && g.alive().length <= 1) g.finish();
    if (!g.finished && g.t >= g.duration && !g.def.noTimer) g.finish();
    if (g.w) MM.W3.animCtx(g, dt);
  }

  function ranking(g) {
    const ps = g.players;
    const seen = new Set(), groups = [];
    const order = g.finished && g.finished.order;
    if (order) {
      for (const e of order) {
        const grp = (Array.isArray(e) ? e : [e]).map((v) => (typeof v === 'number' ? ps[v] : v)).filter((p) => p && !seen.has(p));
        grp.forEach((p) => seen.add(p));
        if (grp.length) groups.push(grp);
      }
    }
    const rest = ps.filter((p) => !seen.has(p));
    const surv = (g.def.rankBy || 'score') === 'survival';
    const key = (p) => (surv ? [p.out ? 0 : 1, p.out ? p.outAt : 0, p.score] : [p.score, p.out ? 0 : 1, p.out ? p.outAt : 0]);
    const cmp = (a, b) => { const ka = key(a), kb = key(b); for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return kb[i] - ka[i]; return 0; };
    rest.sort(cmp);
    let cur = null;
    for (const p of rest) {
      if (cur && cmp(cur[0], p) === 0) cur.push(p);
      else { cur = [p]; groups.push(cur); }
    }
    return groups;
  }
  MM.ranking = ranking;
  MM._step = (g, dt) => stepCtx(g, dt, () => ({ x: 0, y: 0, a: false }));

  // ----------------------------------------------------------------- screens
  let screen = null;
  function setScreen(s) {
    // free the 3D world of the screen we are leaving (minigame round or hub)
    if (screen && screen !== s && screen.leave) screen.leave();
    screen = s; s.enter && s.enter();
  }

  // ---- TITLE
  const titleScreen = {
    enter() { audio.setMood('menu'); },
    update() {},
    draw(c) {
      menuBackground(c, 262);
      // spinning mini wheel behind the logo
      drawWheelArt(c, W / 2, H * 0.47, 250, NOW * 0.4, demoSegments(), { alpha: 0.35, small: true });
      const word1 = 'MINIGAME', word2 = 'MAYHEM';
      for (let w = 0; w < 2; w++) {
        const word = w ? word2 : word1;
        const size = w ? 128 : 92;
        c.font = `900 ${size}px ${FONT}`;
        const total = c.measureText(word).width;
        let x = W / 2 - total / 2;
        for (let i = 0; i < word.length; i++) {
          const ch = word[i];
          const cw = c.measureText(ch).width;
          const bob = Math.sin(NOW * 4 + i * 0.5 + w * 2) * 10;
          const rot = Math.sin(NOW * 3 + i) * 0.06;
          c.save(); c.translate(x + cw / 2, (w ? 300 : 190) + bob); c.rotate(rot);
          text(c, ch, 0, 6, { size, color: 'rgba(0,0,0,0.35)', stroke: false });
          text(c, ch, 0, 0, { size, color: COLORS[(i + w) % 4].main, strokeWidth: 14, stroke: '#1a0b33' });
          c.restore();
          x += cw;
        }
      }
      text(c, 'Spin the wheel • play the minigame • win the party!', W / 2, 395, { size: 26, color: '#fff' });
      for (let k = 0; k < 4; k++) {
        const x = W / 2 + (k - 1.5) * 120, y = 640 + Math.abs(Math.sin(NOW * 5 + k)) * -26;
        blob(c, x, y, 34, COLORS[k], { squash: Math.sin(NOW * 10 + k) * 0.06, look: { x: Math.sin(NOW + k), y: 0 }, walk: NOW * 8 });
      }
      ui.button(W / 2 - 170, 450, 340, 84, 'PLAY!', () => go(() => setScreen(lobbyScreen)), { focus: Math.sin(NOW * 5) > 0, size: 44 });
      text(c, 'Press Space or Enter', W / 2, 562, { size: 20, color: 'rgba(255,255,255,0.75)', stroke: false });
    },
    onMenu(ev) { if (ev.type === 'a') go(() => setScreen(lobbyScreen)); },
  };

  function demoSegments() {
    if (!MM._demo) MM._demo = U.shuffle(MM.games).slice(0, 10);
    return MM._demo;
  }

  // ---- LOBBY
  const lobbyScreen = {
    enter() { audio.setMood('menu'); this.bounce = [0, 0, 0, 0]; },
    update(dt) { for (let i = 0; i < 4; i++) this.bounce[i] = Math.max(0, this.bounce[i] - dt * 3); },
    cycle(s) {
      const order = ['human', 'bot', 'off'];
      party.slots[s] = order[(order.indexOf(party.slots[s]) + 1) % 3];
      this.bounce[s] = 1; saveSetup();
    },
    canStart() { return activeSlots().length >= 2; },
    start(mode) {
      if (!this.canStart()) { audio.play('bad'); return; }
      const begin = () => {
        party.mode = mode; party.round = 0; party.wins = [0, 0, 0, 0]; party.played = []; party.history = []; party.tiebreak = null;
        party.spinner = activeSlots()[0];
        go(() => setScreen(mode === 'party' ? wheelScreen : practiceScreen));
      };
      if (mode === 'party') rounds.gate().then((ok) => { if (ok !== false) begin(); }, begin); else begin();
    },
    draw(c) {
      menuBackground(c, 230);
      text(c, 'WHO\'S PLAYING?', W / 2, 70, { size: 60, color: '#ffcf33', strokeWidth: 12 });
      text(c, 'Click a card to switch Player / Bot / Off  •  press your action key to join', W / 2, 122, { size: 20, color: '#dfe7ff', stroke: false });
      for (let s = 0; s < 4; s++) {
        const x = 70 + s * 290, y = 150, w = 270, h = 330;
        const kind = party.slots[s];
        const col = COLORS[s];
        const bo = U.easeOutElastic(1 - this.bounce[s]);
        c.save();
        c.globalAlpha = kind === 'off' ? 0.45 : 1;
        c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, x, y + 8, w, h, 28); c.fill();
        const g = c.createLinearGradient(0, y, 0, y + h);
        g.addColorStop(0, kind === 'off' ? '#3a3556' : col.main); g.addColorStop(1, kind === 'off' ? '#211d38' : col.dark);
        c.fillStyle = g; U.roundRect(c, x, y, w, h, 28); c.fill();
        c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,0.6)'; c.stroke();
        text(c, 'P' + (s + 1), x + 36, y + 34, { size: 30 });
        const by = y + 130 - Math.abs(Math.sin(NOW * 3 + s)) * 12 * (kind === 'off' ? 0 : 1);
        if (kind !== 'off') blob(c, x + w / 2, by, 62 * (0.8 + 0.2 * bo), col, { look: { x: Math.sin(NOW + s), y: 0.3 }, mood: kind === 'bot' ? 'grin' : 'happy', walk: NOW * 6 });
        else { c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 5; c.setLineDash([12, 10]); c.beginPath(); c.arc(x + w / 2, y + 130, 60, 0, TAU); c.stroke(); c.setLineDash([]); }
        const label = kind === 'human' ? 'PLAYER' : kind === 'bot' ? 'BOT' : 'OFF';
        text(c, label, x + w / 2, y + 232, { size: 40, color: kind === 'off' ? '#aaa' : '#fff' });
        text(c, kind === 'bot' ? BOT_NAMES[s] : kind === 'human' ? SCHEMES[s].label : 'click to add', x + w / 2, y + (kind === 'bot' ? 266 : 278), { size: 17, color: '#fff', stroke: false });
        if (kind === 'human') text(c, 'or gamepad ' + (s + 1), x + w / 2, y + 302, { size: 14, color: 'rgba(255,255,255,0.8)', stroke: false });
        c.restore();
        ui.hit(x, y, w, h, () => this.cycle(s));
        if (kind === 'bot') {
          // this bot's difficulty: 4 pills along the bottom of the card (drawn after the card hit, so they win the click)
          const lv = party.botLevels[s];
          BOT_LEVELS.forEach((L, i) => {
            const bw = 60, bx = x + 9 + i * (bw + 4), byy = y + 284;
            const on = lv === i;
            c.fillStyle = on ? L.color : 'rgba(0,0,0,0.35)'; U.roundRect(c, bx, byy, bw, 32, 10); c.fill();
            c.lineWidth = on ? 3 : 1.5; c.strokeStyle = on ? '#fff' : 'rgba(255,255,255,0.35)'; c.stroke();
            text(c, L.name, bx + bw / 2, byy + 17, { size: 13, color: on ? '#fff' : 'rgba(255,255,255,0.75)', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
            ui.hit(bx, byy, bw, 32, () => { party.botLevels[s] = i; this.bounce[s] = 0.6; saveSetup(); });
          });
        }
      }
      // options
      text(c, 'Rounds', 200, 530, { size: 22, color: '#dfe7ff', stroke: false });
      [5, 10, 15].forEach((r, i) => ui.button(130 + i * 50 - 8, 552, 46, 46, String(r), () => { party.rounds = r; saveSetup(); }, { size: 18, color: party.rounds === r ? '#ff4d6d' : '#4b3f7a', light: party.rounds === r ? '#ff8fa3' : '#6a5ca8' }));
      text(c, 'Set ALL bots', 1080, 530, { size: 20, color: '#dfe7ff', stroke: false });
      const allSame = [0, 1, 2, 3].filter((s) => party.slots[s] === 'bot').map((s) => party.botLevels[s]);
      const allLv = allSame.length && allSame.every((v) => v === allSame[0]) ? allSame[0] : -1;
      BOT_LEVELS.forEach((L, i) => ui.button(942 + i * 70, 552, 66, 46, L.name, () => { party.botLevels = [i, i, i, i]; saveSetup(); }, { size: 14, color: allLv === i ? L.color : '#4b3f7a', light: allLv === i ? L.light : '#6a5ca8' }));
      // volume
      const VL = ['Off', 'Low', 'Med', 'High'];
      [['music', '🎵 Music', 40], ['sfx', '🔊 Sounds', 950]].forEach(([k, label, x0]) => {
        text(c, label, x0 + 40, 632, { size: 16, color: '#dfe7ff', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
        VL.forEach((l, i) => ui.button(x0 + 86 + i * 52, 614, 48, 36, l, () => { audio.setVol(k, i); audio.ensure(); if (k === 'sfx') audio.play('coin'); }, { size: 13, color: audio.vol[k] === i ? '#2e9e5b' : '#4b3f7a', light: audio.vol[k] === i ? '#6ee7a0' : '#6a5ca8' }));
      });
      const ok = this.canStart();
      ui.button(W / 2 - 200, 520, 400, 80, ok ? 'START PARTY!' : 'Need 2+ players', () => this.start('party'), { size: 34, focus: ok && Math.sin(NOW * 5) > 0, color: ok ? '#ff4d6d' : '#555', light: ok ? '#ff8fa3' : '#777' });
      ui.button(W / 2 - 150, 618, 300, 56, 'Practice a minigame', () => this.start('practice'), { size: 22, color: '#2e9e5b', light: '#6ee7a0' });
      text(c, `${party.rounds} rounds out of ${MM.games.length} minigames — 1st 4 pts · 2nd 3 · 3rd 2 · last 1 — most points wins`, W / 2, 698, { size: 16, color: 'rgba(255,255,255,0.7)', stroke: false });
    },
    onMenu(ev) {
      if (ev.type !== 'a') return;
      const s = ev.slot;
      if (party.slots[s] !== 'human') { party.slots[s] = 'human'; this.bounce[s] = 1; audio.play('pop'); saveSetup(); }
      else this.start('party');
    },
  };

  // ---- WHEEL
  const SEG_COLORS = ['#ff4d6d', '#ff9f1c', '#ffcf33', '#4ee07a', '#2ec4b6', '#3fa7ff', '#7b6cff', '#c77dff', '#ff6fb5', '#f15bb5'];
  function drawWheelArt(c, cx, cy, R, rot, segs, o = {}) {
    const n = segs.length, seg = TAU / n;
    c.save();
    if (o.alpha !== undefined) c.globalAlpha = o.alpha;
    // outer glow + rim
    c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.arc(cx, cy + 14, R + 26, 0, TAU); c.fill();
    const rim = c.createRadialGradient(cx, cy, R * 0.9, cx, cy, R + 26);
    rim.addColorStop(0, '#ffe27a'); rim.addColorStop(0.5, '#ffb703'); rim.addColorStop(1, '#a05a00');
    c.fillStyle = rim; c.beginPath(); c.arc(cx, cy, R + 24, 0, TAU); c.fill();
    for (let i = 0; i < n; i++) {
      const a0 = rot + i * seg, a1 = a0 + seg;
      const col = SEG_COLORS[i % SEG_COLORS.length];
      const g = c.createRadialGradient(cx, cy, R * 0.15, cx, cy, R);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, col); g.addColorStop(1, shade(col, -0.25));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a0, a1); c.closePath(); c.fill();
      if (o.highlight === i) { c.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * Math.sin(NOW * 18)})`; c.fill(); }
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3; c.stroke();
      // label
      c.save(); c.translate(cx, cy); c.rotate(a0 + seg / 2);
      const gm = segs[i];
      c.font = `${Math.round(R * 0.14)}px system-ui, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.save(); c.translate(R * 0.82, 0); c.rotate(Math.PI / 2); c.fillText(gm.emoji, 0, 0); c.restore();
      if (!o.small) {
        const label = gm.name.length > 16 ? gm.name.slice(0, 15) + '…' : gm.name;
        text(c, label, R * 0.44, 0, { size: Math.min(R * 0.075, 22), color: '#fff', strokeWidth: 4 });
      }
      c.restore();
    }
    // bulbs
    const nb = 24;
    for (let i = 0; i < nb; i++) {
      const a = i * TAU / nb + rot * 0.0;
      const on = (Math.floor(NOW * 8) + i) % 2 === 0;
      c.fillStyle = on ? '#fffbe0' : '#ff9e00';
      c.beginPath(); c.arc(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 6, 0, TAU); c.fill();
      if (on) { c.fillStyle = 'rgba(255,250,200,0.25)'; c.beginPath(); c.arc(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 12, 0, TAU); c.fill(); }
    }
    // hub
    const hub = c.createRadialGradient(cx - R * 0.04, cy - R * 0.05, 2, cx, cy, R * 0.16);
    hub.addColorStop(0, '#fff'); hub.addColorStop(0.4, '#ffd23f'); hub.addColorStop(1, '#b36b00');
    c.fillStyle = hub; c.beginPath(); c.arc(cx, cy, R * 0.15, 0, TAU); c.fill();
    c.strokeStyle = '#7a4500'; c.lineWidth = 4; c.stroke();
    if (!o.small) text(c, 'SPIN', cx, cy + 2, { size: R * 0.07, color: '#7a2e00', stroke: false });
    c.restore();
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.round(U.clamp(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt, 0, 255));
    return `rgb(${f(r)},${f(g)},${f(b)})`;
  }
  MM.shade = shade;

  function standings(c, x, y, w, o = {}) {
    const slots = o.slots || activeSlots();
    const n = slots.length, gap = 12, cw = (w - gap * (n - 1)) / n;
    const best = Math.max(...slots.map((s) => party.wins[s]));
    slots.forEach((s, k) => {
      const cx = x + k * (cw + gap);
      c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, cx, y, cw, 64, 18); c.fill();
      c.strokeStyle = COLORS[s].main; c.lineWidth = 3; c.stroke();
      blob(c, cx + 36, y + 32, 22, COLORS[s], { shadow: false, feet: false, crown: best > 0 && party.wins[s] === best, mood: 'happy' });
      text(c, slotName(s), cx + 66, y + 22, { size: 16, align: 'left', stroke: false, color: '#fff' });
      text(c, party.wins[s] + (party.wins[s] === 1 ? ' pt' : ' pts'), cx + 66, y + 44, { size: 20, align: 'left', color: COLORS[s].light, stroke: false });
    });
  }

  const wheel2D = {
    enter() {
      audio.setMood('hub');
      const players = party.tiebreak || activeSlots();
      if (!players.includes(party.spinner)) party.spinner = players[0];
      let pool = MM.games.filter((gm) => !party.played.includes(gm.id));
      if (pool.length === 0) pool = MM.games.slice();
      this.segs = U.shuffle(pool).slice(0, Math.min(10, pool.length));
      while (this.segs.length < 6) this.segs = this.segs.concat(this.segs).slice(0, 6);
      this.rot = U.rand(0, TAU); this.state = 'wait'; this.t = 0; this.pick = -1; this.pointer = 0; this.pv = 0; this.lastSeg = -1;
      this.botAt = U.rand(1.0, 1.8);
    },
    spin() {
      if (this.state !== 'wait') return;
      audio.play('spin');
      const n = this.segs.length, seg = TAU / n;
      this.pick = U.randi(0, n - 1);
      const target0 = -Math.PI / 2 - (this.pick + 0.5) * seg + U.rand(-0.35, 0.35) * seg;
      let target = target0;
      while (target < this.rot + TAU * 5) target += TAU;
      this.from = this.rot; this.to = target; this.dur = U.rand(4.2, 5.2); this.state = 'spin'; this.t = 0;
    },
    update(dt) {
      this.t += dt;
      const n = this.segs.length, seg = TAU / n;
      if (this.state === 'wait') {
        this.rot += dt * 0.25;
        if (party.slots[party.spinner] === 'bot' && this.t > this.botAt) this.spin();
      } else if (this.state === 'spin') {
        const k = Math.min(1, this.t / this.dur);
        const e = 1 - Math.pow(1 - k, 4);
        this.rot = this.from + (this.to - this.from) * e;
        if (k >= 1) {
          this.state = 'land'; this.t = 0; audio.play('ding'); audio.play('win');
          fx.confetti(W / 2, 140, 120); fx.shake(8);
        }
      } else if (this.state === 'land') {
        if (this.t > 2.2) {
          const def = this.segs[this.pick];
          go(() => { introScreen.def = def; setScreen(introScreen); });
          this.state = 'done';
        }
      }
      // pointer ticks
      const under = Math.floor((((-Math.PI / 2 - this.rot) % TAU) + TAU) % TAU / seg);
      if (under !== this.lastSeg) {
        if (this.lastSeg !== -1 && this.state === 'spin') { audio.play('tick'); this.pv = -9; }
        this.lastSeg = under;
      }
      this.pv += (-this.pointer * 220 - this.pv * 14) * dt;
      this.pointer += this.pv * dt;
    },
    draw(c) {
      menuBackground(c, 285);
      const cx = W / 2, cy = 370, R = 255;
      const spinning = this.state === 'spin';
      if (spinning) { c.save(); c.globalAlpha = 0.25; drawWheelArt(c, cx, cy, R, this.rot - 0.08, this.segs, {}); c.restore(); }
      drawWheelArt(c, cx, cy, R, this.rot, this.segs, { highlight: this.state === 'land' || this.state === 'done' ? this.pick : -1 });
      // pointer
      c.save(); c.translate(cx, cy - R - 30); c.rotate(this.pointer * 0.05);
      c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.moveTo(-24, -8); c.lineTo(24, -8); c.lineTo(0, 52); c.closePath(); c.fill();
      const pg = c.createLinearGradient(-24, 0, 24, 0); pg.addColorStop(0, '#ff8fa3'); pg.addColorStop(1, '#c9184a');
      c.fillStyle = pg; c.strokeStyle = '#fff'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-24, -14); c.lineTo(24, -14); c.lineTo(0, 44); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -10, 8, 0, TAU); c.fill();
      c.restore();
      // header
      const round = party.tiebreak ? 'TIEBREAKER!' : `ROUND ${party.round + 1} / ${party.rounds}`;
      if (this.state === 'wait') text(c, round, W / 2, 40, { size: 40, color: '#ffcf33', strokeWidth: 10 });
      const sp = party.spinner;
      if (this.state === 'wait') {
        const human = party.slots[sp] !== 'bot';
        c.save(); c.translate(150, 360);
        blob(c, 0, Math.sin(NOW * 6) * 8, 56, COLORS[sp], { look: { x: 1, y: 0 }, mood: 'grin', walk: NOW * 6 });
        c.restore();
        text(c, slotName(sp) + ' spins!', 150, 450, { size: 30, color: COLORS[sp].light });
        text(c, human ? `Press ${SCHEMES[sp].short}` : 'thinking…', 150, 488, { size: 20, color: '#fff', stroke: false });
        text(c, human ? 'or click the wheel' : '', 150, 512, { size: 16, color: 'rgba(255,255,255,0.7)', stroke: false });
        ui.hit(cx - R, cy - R, R * 2, R * 2, () => this.spin());
      }
      if (this.state === 'land' || this.state === 'done') {
        const def = this.segs[this.pick];
        const k = U.easeOutBack(Math.min(1, this.t / 0.5));
        c.save(); c.translate(W / 2, cy); c.scale(k, k);
        c.fillStyle = 'rgba(15,8,40,0.88)'; U.roundRect(c, -300, -90, 600, 180, 34); c.fill();
        c.strokeStyle = '#ffcf33'; c.lineWidth = 6; c.stroke();
        c.font = `92px system-ui, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(def.emoji, -200, Math.sin(NOW * 6) * 6);
        text(c, def.name, 60, -18, { size: def.name.length > 14 ? 38 : 48, color: '#fff' });
        text(c, def.tag || 'Get ready!', 60, 36, { size: 22, color: '#ffcf33', stroke: false });
        c.restore();
      }
      standings(c, 40, 646, W - 80, { slots: activeSlots() });
    },
    onMenu(ev) { if (ev.type === 'a' && ev.slot === party.spinner && party.slots[ev.slot] !== 'bot') this.spin(); },
  };


  // ---- HUB: Party Plaza, a 3D square the players roam; the spinner walks to the glowing spot and spins the giant wheel
  const SPOT = { x: 0, z: -2.4 };
  function buildHub(g, w) {
    const T = g.T, P = g.props, M = MM.W3.mat;
    w.setSky(U.choice(['day', 'sunset', 'day']));
    w.ground('grass', 260);
    const plaza = new T.Mesh(new T.CylinderGeometry(11.2, 11.2, 0.12, 64), [M('#c9b48f'), new T.MeshStandardMaterial({ map: MM.W3.surfaceTexture('tiles', 6), roughness: 0.8 }), M('#c9b48f')]);
    plaza.position.y = -0.05; plaza.receiveShadow = true; w.scene.add(plaza); w.disposables.push(plaza.geometry);
    const ring = new T.Mesh(new T.TorusGeometry(11.2, 0.25, 8, 64), M('#e9e1d0')); ring.rotation.x = Math.PI / 2; ring.position.y = 0.05; ring.receiveShadow = true; w.scene.add(ring);
    // the wheel
    const wheel = new T.Group(); wheel.position.set(0, 4.7, -7.2); w.scene.add(wheel);
    const spinG = new T.Group(); wheel.add(spinG);
    const wc = document.createElement('canvas'); wc.width = wc.height = 1024;
    const wctx = wc.getContext('2d');
    wctx.fillStyle = '#e0a21c'; wctx.fillRect(0, 0, 1024, 1024);
    drawWheelArt(wctx, 512, 512, 440, 0, hubScreen.segs, { flat3d: true });
    const tex = new T.CanvasTexture(wc); tex.anisotropy = 8;
    const face = new T.Mesh(new T.CircleGeometry(3.62, 72), new T.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.05, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.45 }));
    face.position.z = 0.26; face.material.polygonOffset = true; face.material.polygonOffsetFactor = -2; spinG.add(face);
    const back = MM.W3.mesh(new T.CylinderGeometry(3.5, 3.5, 0.36, 72), M('#d99a1c', { metal: 0.6, rough: 0.35, flat: false })); back.rotation.x = Math.PI / 2; spinG.add(back);
    const rim = MM.W3.mesh(new T.TorusGeometry(3.62, 0.2, 12, 72), M('#ffcc33', { metal: 0.85, rough: 0.25, flat: false, emissive: '#5a3a00', ei: 0.3 })); rim.position.z = 0.1; wheel.add(rim);
    // pegs on the rim (spin with the wheel)
    const n = hubScreen.segs.length;
    for (let i = 0; i < n; i++) { const a = -i * TAU / n; const pg = MM.W3.mesh(new T.CylinderGeometry(0.06, 0.06, 0.3, 8), M('#ffffff', { metal: 0.5, rough: 0.3 })); pg.rotation.x = Math.PI / 2; pg.position.set(Math.cos(a) * 3.33, Math.sin(a) * 3.33, 0.38); spinG.add(pg); }
    // bulbs (static, blinking)
    const bOn = M('#fff6c8', { emissive: '#ffd36b', ei: 1.6, flat: false }), bOff = M('#a86a00', { emissive: '#3a2200', ei: 0.3, flat: false });
    const bulbs = [];
    for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; const b = new T.Mesh(MM.W3.geo('bulb', () => new T.SphereGeometry(0.11, 10, 8)), bOn); b.position.set(Math.cos(a) * 3.95, Math.sin(a) * 3.95, 0.15); wheel.add(b); bulbs.push(b); }
    // hub cap + pointer
    const cap = MM.W3.mesh(new T.CylinderGeometry(0.55, 0.6, 0.5, 24), M('#ffcc33', { metal: 0.8, rough: 0.25, flat: false })); cap.rotation.x = Math.PI / 2; cap.position.z = 0.35; wheel.add(cap);
    const pointer = new T.Group(); pointer.position.set(0, 4.15, 0.45); wheel.add(pointer);
    const pc = MM.W3.mesh(new T.ConeGeometry(0.38, 0.9, 4), M('#ff3b5c', { rough: 0.3 })); pc.rotation.z = Math.PI; pc.position.y = -0.1; pointer.add(pc);
    const pb = MM.W3.mesh(new T.SphereGeometry(0.22, 14, 10), M('#ffffff', { flat: false })); pb.position.y = 0.35; pointer.add(pb);
    // stand
    for (const sx of [-1, 1]) { const leg = MM.W3.mesh(new T.BoxGeometry(0.45, 5.2, 0.45), M('#8a3fd1')); leg.position.set(sx * 2.3, 2.3, -7.5); leg.rotation.z = sx * 0.28; w.scene.add(leg); }
    const base = MM.W3.mesh(new T.CylinderGeometry(3.2, 3.6, 0.5, 32), M('#6c2bb3')); base.position.set(0, 0.25, -7.5); w.scene.add(base);
    // sign
    const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 200; const sx2 = sc.getContext('2d');
    const sg = sx2.createLinearGradient(0, 0, 0, 200); sg.addColorStop(0, '#ff4d6d'); sg.addColorStop(1, '#a4133c'); sx2.fillStyle = sg; U.roundRect(sx2, 6, 6, 1012, 188, 40); sx2.fill(); sx2.lineWidth = 10; sx2.strokeStyle = '#ffe27a'; sx2.stroke();
    text(sx2, 'MINIGAME MAYHEM', 512, 104, { size: 104, color: '#fff', strokeWidth: 14 });
    const stex = new T.CanvasTexture(sc);
    const sign = new T.Mesh(new T.PlaneGeometry(7, 1.37), new T.MeshStandardMaterial({ map: stex, roughness: 0.6, emissive: '#3a0010', emissiveIntensity: 0.3 })); sign.position.set(0, 9.6, -7.4); w.scene.add(sign);
    // spin spot
    const spotM = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, depthWrite: false });
    const spot = new T.Mesh(new T.RingGeometry(0.75, 1.0, 40), spotM); spot.rotation.x = -Math.PI / 2; spot.position.set(SPOT.x, 0.04, SPOT.z); w.scene.add(spot);
    const spotFill = new T.Mesh(new T.CircleGeometry(0.75, 40), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.25, depthWrite: false })); spotFill.rotation.x = -Math.PI / 2; spotFill.position.set(SPOT.x, 0.035, SPOT.z); w.scene.add(spotFill);
    const arrow = MM.W3.mesh(new T.ConeGeometry(0.3, 0.6, 4), new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.3 })); arrow.rotation.z = Math.PI; w.scene.add(arrow);
    // decorations: lamp ring with bunting, balloons, stalls, bleachers, trees, flowers, houses
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 0.12 + i / 9 * Math.PI * 0.76 + Math.PI; // back half arc
      const x = Math.cos(a) * 12, z = Math.sin(a) * 12;
      if (Math.abs(x) < 4.5 && z < -8) continue;
      const lp = P.lamp({ color: ['#ffd56b', '#ff9ec7', '#9fe3ff'][i % 3] }); lp.position.set(x, 0, z); w.scene.add(lp);
      const bl = P.balloon(); bl.position.set(x + 0.3, 0, z); w.scene.add(bl);
    }
    for (const side of [-1, 1]) {
      const br = P.bleachers(7, 3); br.position.set(side * 8.5, 0, -11.5); br.rotation.y = -side * 0.35; w.scene.add(br);
      for (let k = 0; k < 2; k++) { const st = P.house({ w: 2.2, d: 1.8, h: 1.6, color: ['#fff1d6', '#ffd6e0'][k], roof: ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33'][(k + (side > 0 ? 2 : 0)) % 4] }); st.position.set(side * (13.5 + k * 0.5), 0, 1 - k * 5); st.rotation.y = -side * Math.PI / 2; w.scene.add(st); }
      const fl = P.flag(side > 0 ? '#3fa7ff' : '#ff4d6d'); fl.position.set(side * 4, 0, -9); fl.scale.setScalar(1.6); w.scene.add(fl);
    }
    const bunt1 = P.bunting(10); bunt1.position.set(-6.5, 2.4, -6.5); bunt1.rotation.y = 0.5; w.scene.add(bunt1);
    const bunt2 = P.bunting(10); bunt2.position.set(6.5, 2.4, -6.5); bunt2.rotation.y = -0.5; w.scene.add(bunt2);
    w.scatter(() => U.choice([P.tree, P.tree, P.pine])(), 34, 16, 34);
    w.scatter(() => P.flowers(10, 1.2), 14, 12, 18);
    w.scatter(() => P.house(), 8, 26, 34);
    w.clouds(7, 16);
    w.cam.fixed = { pos: [0, 9.5, 17.5], look: [0, 3.4, -3] };
    hubScreen.parts = { wheel, spinG, bulbs, bOn, bOff, pointer, spot, spotM, spotFill, arrow, face };
    g.floorAt = () => 0;
  }
  const HUB = {
    id: 'hub', name: 'Party Plaza', three: true, noTimer: true, duration: 1e6,
    maps: [{ name: 'Party Plaza', build: buildHub }],
    init(g) {
      g.spawnCircle(0, 3.2, 3.2, 0);
      const solids = [{ x: 0, z: -7.4, r: 3.4 }, { x: -8.5, z: -11, r: 3 }, { x: 8.5, z: -11, r: 3 }];
      g.state.solids = solids;
    },
    update(g, dt) {
      const H = hubScreen;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        const locked = H.state !== 'wait';
        if (locked) { p.in = { x: 0, y: 0, a: false, ap: false }; }
        g.move(p, dt, { speed: 6.5 });
        g.physics(p, dt);
        g.bound(p, { cx: 0, cz: 0, r: 10.6 });
        g.solid(p, g.state.solids);
        const atSpot = Math.hypot(p.x - SPOT.x, p.z - SPOT.z) < 1.0;
        p.mood = p.slot === party.spinner && atSpot ? 'grin' : 'happy';
        if (p.in.ap) {
          if (p.slot === party.spinner && atSpot && H.state === 'wait') H.spin();
          else g.jump(p, 9);
        }
      }
      g.collide(0.5, 0.2);
      // face the wheel while it spins
      if (H.state !== 'wait') for (const p of g.players) p.face = Math.atan2(0 - p.x, -7 - p.z);
      else for (const p of g.players) p.face = undefined;
    },
    bot(g, p, dt) {
      const H = hubScreen;
      if (p.slot === party.spinner && H.state === 'wait' && g.t > 0.8) {
        const d = Math.hypot(p.x - SPOT.x, p.z - SPOT.z);
        if (d < 0.6) return { x: 0, y: 0, a: g.chance(2.5, dt) };
        return g.steer(p, SPOT.x, SPOT.z, 0.3);
      }
      p.wT = (p.wT || 0) - dt;
      if (p.wT <= 0 || !p.wx) { p.wT = U.rand(1.5, 3.5); const a = U.rand(0, TAU), r = U.rand(1, 8); p.wx = Math.cos(a) * r; p.wz = Math.sin(a) * r * 0.7 + 2; }
      const mv = Math.hypot(p.x - p.wx, p.z - p.wz) > 0.5 ? g.steer(p, p.wx, p.wz, 0.5) : { x: 0, y: 0 };
      mv.x *= 0.6; mv.y *= 0.6;
      return Object.assign(mv, { a: g.chance(0.25, dt) });
    },
  };
  const hubScreen = {
    enter() {
      if (!(MM.W3 && MM.W3.ok())) { this.fallback = true; wheel2D.enter(); return; }
      this.fallback = false;
      audio.setMood('hub');
      const players = party.tiebreak || activeSlots();
      if (!players.includes(party.spinner)) party.spinner = players[0];
      let pool = MM.games.filter((gm) => !party.played.includes(gm.id));
      if (pool.length === 0) pool = MM.games.slice();
      this.segs = U.shuffle(pool).slice(0, Math.min(10, pool.length));
      while (this.segs.length < 6) this.segs = this.segs.concat(this.segs).slice(0, 6);
      this.state = 'wait'; this.t = 0; this.pick = -1; this.rot = U.rand(0, TAU); this.lastSeg = -1; this.pv = 0; this.pointer = 0;
      this.g = makeCtx(HUB, activeSlots(), { map: 0 });
      HUB.init(this.g);
      this.parts.spinG.rotation.z = this.rot;
      this.g.w.update(0); MM.W3.animCtx(this.g, 0); this.g.w.snapCamera();
    },
    spin() {
      if (this.fallback) return wheel2D.spin();
      if (this.state !== 'wait') return;
      audio.play('spin');
      const n = this.segs.length, seg = TAU / n;
      this.pick = U.randi(0, n - 1);
      let target = Math.PI / 2 + (this.pick + 0.5) * seg + U.rand(-0.35, 0.35) * seg;
      while (target < this.rot + TAU * 5) target += TAU;
      this.from = this.rot; this.to = target; this.dur = U.rand(4.4, 5.4); this.state = 'spin'; this.t = 0;
      this.g.w.cam.fixed = { pos: [0, 5.9, 5.2], look: [0, 4.9, -7] }; this.g.w.cam.smooth = 2.2;
    },
    update(dt) {
      if (this.fallback) return wheel2D.update(dt);
      this.t += dt;
      const g = this.g, P = this.parts, n = this.segs.length, seg = TAU / n;
      stepCtx(g, dt, (p) => readSlot(p.slot));
      if (this.state === 'wait') {
        this.rot += dt * 0.15;
      } else if (this.state === 'spin') {
        const k = Math.min(1, this.t / this.dur);
        this.rot = this.from + (this.to - this.from) * (1 - Math.pow(1 - k, 4));
        if (k >= 1) {
          this.state = 'land'; this.t = 0; audio.play('ding'); audio.play('win');
          g.w.fx.confetti(0, 5, -6.5, 140); g.shake(6);
          // highlight wedge on the winning segment
          const T = g.T;
          const wedge = new T.Mesh(new T.CircleGeometry(3.1, 24, -(this.pick + 1) * seg, seg), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false }));
          wedge.position.z = 0.28; P.spinG.add(wedge); P.wedge = wedge;
        }
      } else if (this.state === 'land') {
        if (P.wedge) P.wedge.material.opacity = 0.25 + 0.3 * Math.abs(Math.sin(this.t * 12));
        if (this.t > 2.4) { const def = this.segs[this.pick]; go(() => { introScreen.def = def; setScreen(introScreen); }); this.state = 'done'; }
      }
      P.spinG.rotation.z = this.rot;
      const under = Math.floor(((((this.rot - Math.PI / 2) % TAU) + TAU) % TAU) / seg);
      if (under !== this.lastSeg) { if (this.lastSeg !== -1 && this.state === 'spin') { audio.play('tick'); this.pv = 7; } this.lastSeg = under; }
      this.pv += (-this.pointer * 260 - this.pv * 12) * dt; this.pointer += this.pv * dt;
      P.pointer.rotation.z = this.pointer * 0.08;
      const blink = Math.floor(NOW * (this.state === 'spin' ? 14 : 5));
      P.bulbs.forEach((b, i) => (b.material = (i + blink) % 2 ? P.bOn : P.bOff));
      // spot + arrow follow the spinner's colour
      const sp = g.players.find((p) => p.slot === party.spinner);
      const col = COLORS[party.spinner];
      P.spotM.color.set(col.main); P.spotFill.material.color.set(col.light);
      P.spot.scale.setScalar(1 + Math.sin(NOW * 5) * 0.08);
      P.spot.visible = P.spotFill.visible = this.state === 'wait';
      if (sp) { P.arrow.position.set(sp.x, 2.0 + Math.sin(NOW * 6) * 0.15 + (sp.y || 0), sp.z); P.arrow.rotation.y = NOW * 3; P.arrow.material.color.set(col.main); P.arrow.material.emissive.set(col.main); }
      P.arrow.visible = this.state === 'wait';
    },
    draw(c) {
      if (this.fallback) return wheel2D.draw(c);
      const round = party.tiebreak ? 'TIEBREAKER!' : `ROUND ${party.round + 1} / ${party.rounds}`;
      if (this.state === 'wait') text(c, round, W / 2, 40, { size: 40, color: '#ffcf33', strokeWidth: 10 });
      const sp = party.spinner;
      if (this.state === 'wait') {
        const human = party.slots[sp] !== 'bot';
        const msg = human ? `${slotName(sp)}: walk to the glowing circle and press ${SCHEMES[sp].short} to spin!` : `${slotName(sp)} is going to spin the wheel…`;
        c.fillStyle = 'rgba(15,8,40,0.75)'; U.roundRect(c, W / 2 - 380, 72, 760, 44, 16); c.fill();
        c.strokeStyle = COLORS[sp].main; c.lineWidth = 3; c.stroke();
        text(c, msg, W / 2, 95, { size: 20, color: COLORS[sp].light, stroke: false, font: 'system-ui, sans-serif', weight: 800 });
        if (human && this.t > 1.5) text(c, 'everyone can run around and jump while you wait', W / 2, 130, { size: 14, color: 'rgba(255,255,255,0.8)' });
        ui.hit(W / 2 - 230, 120, 460, 330, () => { if (party.slots[sp] !== 'bot') this.spin(); });
      }
      if (this.state === 'land' || this.state === 'done') {
        const def = this.segs[this.pick];
        const k = U.easeOutBack(Math.min(1, this.t / 0.5));
        c.save(); c.translate(W / 2, 560); c.scale(k, k);
        c.fillStyle = 'rgba(15,8,40,0.9)'; U.roundRect(c, -300, -80, 600, 160, 34); c.fill();
        c.strokeStyle = '#ffcf33'; c.lineWidth = 6; c.stroke();
        c.font = `84px system-ui, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(def.emoji, -200, Math.sin(NOW * 6) * 6);
        text(c, def.name, 60, -16, { size: def.name.length > 14 ? 36 : 46, color: '#fff' });
        text(c, def.tag || 'Get ready!', 60, 34, { size: 21, color: '#ffcf33', stroke: false });
        c.restore();
      }
      if (this.state === 'wait') standings(c, 40, 646, W - 80, { slots: activeSlots() });
    },
    onMenu(ev) { if (this.fallback) return wheel2D.onMenu(ev); },
    world3() { return !this.fallback && this.g && this.g.w; },
    leave() { if (this.g && this.g.w) { this.g.w.dispose(); this.g.w = null; } },
  };
  const wheelScreen = hubScreen;

  // ---- INTRO (how to play)
  const introScreen = {
    def: null,
    enter() {
      this.t = 0; audio.setMood('intro');
      const maps = this.def.maps || [];
      this.mapIndex = maps.length ? U.randi(0, maps.length - 1) : undefined;
    },
    update(dt) { this.t += dt; if (this.t > 6) this.begin(); },
    begin() { if (this.t < 0.7 || wipe.phase) return; const def = this.def; go(() => { playScreen.def = def; setScreen(playScreen); }); },
    draw(c) {
      const def = this.def;
      menuBackground(c, (def.hue !== undefined ? def.hue : 200));
      const k = U.easeOutBack(Math.min(1, this.t / 0.45));
      c.save(); c.translate(W / 2, H / 2 - 10); c.scale(k, k);
      c.fillStyle = 'rgba(0,0,0,0.4)'; U.roundRect(c, -470, -250 + 12, 940, 500, 40); c.fill();
      const g = c.createLinearGradient(0, -250, 0, 250); g.addColorStop(0, '#2b1d63'); g.addColorStop(1, '#160d38');
      c.fillStyle = g; U.roundRect(c, -470, -250, 940, 500, 40); c.fill();
      c.strokeStyle = '#ffcf33'; c.lineWidth = 6; c.stroke();
      c.font = `110px system-ui, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.save(); c.translate(0, -150 + Math.sin(NOW * 5) * 8); c.rotate(Math.sin(NOW * 3) * 0.1); c.fillText(def.emoji, 0, 0); c.restore();
      text(c, def.name, 0, -50, { size: 58, color: '#fff', strokeWidth: 10 });
      const mp = def.maps && def.maps[this.mapIndex];
      if (mp) { c.fillStyle = 'rgba(255,207,51,0.18)'; U.roundRect(c, 250, -238, 200, 40, 14); c.fill(); text(c, '🗺 ' + mp.name, 350, -218, { size: 18, color: '#ffe27a', stroke: false, font: 'system-ui, sans-serif', weight: 800 }); }
      wrapText(c, def.desc || '', 0, 20, 820, 30, { size: 26, color: '#e8e4ff', stroke: false });
      c.fillStyle = 'rgba(255,255,255,0.08)'; U.roundRect(c, -400, 100, 800, 110, 22); c.fill();
      text(c, '🎮  ' + (def.controls || 'Move + Action'), 0, 132, { size: 24, color: '#9fe3ff', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
      text(c, '🏆  ' + (def.goal || 'Score the most to win!'), 0, 178, { size: 24, color: '#ffe27a', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
      c.restore();
      const left = Math.max(0, 6 - this.t);
      c.fillStyle = 'rgba(255,255,255,0.2)'; U.roundRect(c, W / 2 - 200, 670, 400, 12, 6); c.fill();
      c.fillStyle = '#ffcf33'; U.roundRect(c, W / 2 - 200, 670, 400 * (1 - left / 6), 12, 6); c.fill();
      text(c, 'Press action to start', W / 2, 650, { size: 18, color: 'rgba(255,255,255,0.8)', stroke: false });
    },
    onMenu(ev) { if (ev.type === 'a' && party.slots[ev.slot] === 'human') this.begin(); },
    onClick() { this.begin(); },
  };
  function wrapText(c, str, x, y, maxW, lh, o) {
    c.font = `${o.weight || 700} ${o.size}px ${o.font || 'system-ui, sans-serif'}`;
    const words = str.split(' '); const lines = []; let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line);
    lines.forEach((l, i) => text(c, l, x, y + (i - (lines.length - 1) / 2) * lh, Object.assign({ weight: 700, font: 'system-ui, sans-serif' }, o)));
  }
  MM.wrapText = wrapText;

  // ---- PLAY
  const playScreen = {
    def: null, g: null,
    enter() {
      fx.clear();
      const slots = party.tiebreak || activeSlots();
      this.g = makeCtx(this.def, slots, { map: introScreen.def === this.def ? introScreen.mapIndex : undefined });
      this.def.init(this.g);
      if (this.g.w) { this.g.w.update(0); MM.W3.animCtx(this.g, 0); this.g.w.snapCamera(); }
      this.count = 3.6; this.lastCount = 4; this.paused = false; this.err = null;
      audio.setMood(this.def.music || 'action', { seed: this.def.id });
    },
    update(dt) {
      const g = this.g;
      if (this.paused || this.err) return;
      if (this.count > 0) {
        if (g.w) MM.W3.animCtx(g, dt);
        this.count -= dt;
        const n = Math.ceil(this.count - 0.6);
        if (n !== this.lastCount && n >= 0) { this.lastCount = n; audio.play(n > 0 ? 'count' : 'go'); }
        return;
      }
      try {
        stepCtx(g, dt, (p) => readSlot(p.slot));
        audio.intensity(!this.def.noTimer && g.timeLeft < 10 ? 1 : 0);
      } catch (e) {
        console.error(e); this.err = e;
        g.finish();
      }
      if (g.finished && g.finished.t > 1.3) {
        const groups = ranking(g);
        resultScreen.prepare(this.def, g, groups);
        go(() => setScreen(resultScreen));
        g.finished.t = -999;
      }
    },
    draw(c) {
      const g = this.g;
      c.save();
      if (fx.shakeA && !g.w) c.translate(U.rand(-1, 1) * fx.shakeA, U.rand(-1, 1) * fx.shakeA);
      try { if (this.def.draw) this.def.draw(g, c); } catch (e) { if (!this.err) { console.error(e); this.err = e; g.finish(); } }
      fx.draw(c);
      c.restore();
      if (fx.flashA > 0) { c.globalAlpha = fx.flashA; c.fillStyle = fx.flashC; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      drawHud(c, g, this.def);
      if (this.count > 0) {
        const n = Math.ceil(this.count - 0.6);
        const frac = (this.count - 0.6) - Math.floor(this.count - 0.6);
        const s = n > 0 ? 1 + frac * 0.6 : 1 + (1 - this.count / 0.6) * 0.5;
        c.fillStyle = 'rgba(10,5,30,0.35)'; c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, H / 2); c.scale(s, s);
        text(c, n > 0 ? String(n) : 'GO!', 0, 0, { size: 150, color: n > 0 ? '#fff' : '#4ee07a', strokeWidth: 18 });
        c.restore();
        if (n > 0) text(c, this.def.goal || '', W / 2, H / 2 + 130, { size: 28, color: '#ffe27a' });
      }
      if (g.finished && g.finished.t >= 0) {
        const k = U.easeOutBack(Math.min(1, g.finished.t / 0.4));
        c.fillStyle = `rgba(10,5,30,${Math.min(0.5, g.finished.t)})`; c.fillRect(0, 0, W, H);
        c.save(); c.translate(W / 2, H / 2); c.scale(k, k); c.rotate(-0.05);
        text(c, this.err ? 'OOPS!' : 'FINISH!', 0, 0, { size: 130, color: '#ffcf33', strokeWidth: 18 });
        c.restore();
        if (g.finished.t < 0.05 && !this._fin) { this._fin = true; audio.play('fanfare'); }
      } else this._fin = false;
      if (this.paused) {
        c.fillStyle = 'rgba(10,5,30,0.7)'; c.fillRect(0, 0, W, H);
        text(c, 'PAUSED', W / 2, 250, { size: 90, color: '#fff' });
        ui.button(W / 2 - 160, 340, 320, 70, 'Resume', () => { this.paused = false; }, { size: 30, color: '#2e9e5b', light: '#6ee7a0' });
        ui.button(W / 2 - 160, 430, 320, 70, 'Quit to menu', () => { this.paused = false; if (party.mode === 'party') rounds.end(); go(() => setScreen(lobbyScreen)); }, { size: 26 });
      }
    },
    onKey(e) { if (e.code === 'Escape' || e.code === 'KeyP') this.paused = !this.paused; },
    world3() { return this.g && this.g.w; },
    leave() { if (this.g && this.g.w) { this.g.w.dispose(); this.g.w = null; } },
  };

  function drawHud(c, g, def) {
    // timer
    if (!def.noTimer) {
      const k = g.timeLeft / g.duration;
      const cx = W / 2, cy = 42, r = 30;
      c.fillStyle = 'rgba(10,5,30,0.7)'; c.beginPath(); c.arc(cx, cy, r + 6, 0, TAU); c.fill();
      c.strokeStyle = g.timeLeft < 5 ? (Math.sin(NOW * 20) > 0 ? '#ff4d6d' : '#fff') : '#ffcf33';
      c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.stroke();
      text(c, String(Math.ceil(g.timeLeft)), cx, cy + 2, { size: 26, color: '#fff', stroke: false });
    }
    // player chips
    const n = g.players.length;
    g.players.forEach((p, k) => {
      const left = k < Math.ceil(n / 2);
      const idx = left ? k : k - Math.ceil(n / 2);
      const w = 200, h = 50;
      const x = left ? 20 + idx * (w + 12) : W - 20 - w - (Math.floor(n / 2) - 1 - idx) * (w + 12);
      const y = 16;
      c.globalAlpha = p.out ? 0.5 : 1;
      c.fillStyle = 'rgba(10,5,30,0.7)'; U.roundRect(c, x, y, w, h, 16); c.fill();
      c.strokeStyle = p.color.main; c.lineWidth = 3; c.stroke();
      blob(c, x + 28, y + 25, 17, p.color, { shadow: false, feet: false, mood: p.out ? 'out' : 'happy' });
      text(c, p.name + (p.bot && !g.def._test ? levelTag(p.slot) : ''), x + 52, y + 17, { size: 13, align: 'left', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
      const sc = def.hudText ? def.hudText(g, p) : (p.out ? 'OUT' : (def.rankBy === 'survival' ? 'ALIVE' : String(Math.round(p.score))));
      text(c, sc, x + 52, y + 36, { size: 18, align: 'left', color: p.color.light, stroke: false });
      c.globalAlpha = 1;
    });
  }

  // placing points: 1st 4, 2nd 3, 3rd 2, last place 1. Ties share the better place; with 2-3 players last still gets 1.
  const PLACE_POINTS = [4, 3, 2, 1];
  function placePoints(groups) {
    const gain = {}; let place = 0;
    groups.forEach((grp, gi) => {
      const last = gi === groups.length - 1 && gi > 0;
      const pts = last && grp.length === 1 ? 1 : PLACE_POINTS[Math.min(place, 3)];
      grp.forEach((p) => { gain[p.slot] = pts; });
      place += grp.length;
    });
    return gain;
  }
  MM.placePoints = placePoints;

  // ---- RESULT
  const resultScreen = {
    prepare(def, g, groups) {
      this.def = def; this.g = g; this.groups = groups; this.t = 0;
      this.winners = groups[0].map((p) => p.slot);
      this.gain = placePoints(groups);
      if (party.mode === 'party') {
        for (const s in this.gain) party.wins[s] += this.gain[s];
        if (!party.tiebreak) { party.round++; party.played.push(def.id); }
        else party.played.push(def.id);
        party.history.push({ id: def.id, winners: this.winners });
      }
    },
    enter() { this.t = 0; audio.play('win'); fx.clear(); fx.confetti(W / 2, 200, 160); audio.setMood('results'); },
    update(dt) {
      this.t += dt;
      if (this.t > 0.6 && Math.random() < dt * 3) fx.confetti(U.rand(200, W - 200), U.rand(100, 300), 30, { speed: 400 });
      fx.update(dt);
      if (party.slots.every((s) => s !== 'human') && this.t > 5) this.next();
    },
    next() {
      if (this.t < 1.0 || wipe.phase) return;
      if (party.mode === 'practice') { go(() => setScreen(practiceScreen)); return; }
      // advance the spinner to the next participant
      const ring = party.tiebreak || activeSlots();
      party.spinner = ring[(ring.indexOf(party.spinner) + 1) % ring.length];
      if (party.round >= party.rounds) {
        const ring2 = activeSlots();
        const best = Math.max(...ring2.map((s) => party.wins[s]));
        const top = ring2.filter((s) => party.wins[s] === best);
        if (top.length > 1) { party.tiebreak = top; party.spinner = top[0]; go(() => setScreen(tieScreen)); }
        else { party.tiebreak = null; go(() => setScreen(finalScreen)); }
      } else go(() => setScreen(wheelScreen));
    },
    draw(c) {
      menuBackground(c, 150);
      const tw = this.winners.length > 1;
      text(c, tw ? 'IT\'S A TIE!' : slotName(this.winners[0]) + ' WINS!', W / 2, 70, { size: 64, color: tw ? '#ffcf33' : COLORS[this.winners[0]].light, strokeWidth: 12 });
      text(c, this.def.emoji + '  ' + this.def.name, W / 2, 124, { size: 24, color: '#fff', stroke: false, font: 'system-ui, sans-serif' });
      // podium of this minigame
      let place = 1;
      const rows = [];
      this.groups.forEach((grp) => { grp.forEach((p) => rows.push({ p, place })); place += grp.length; });
      rows.forEach((r, k) => {
        const appear = U.easeOutBack(U.clamp((this.t - 0.15 * k) / 0.4, 0, 1));
        const y = 180 + k * 92;
        const x = 140;
        c.save(); c.translate(x + (1 - appear) * -400, y);
        c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, 0, 0, 520, 78, 22); c.fill();
        c.strokeStyle = r.p.color.main; c.lineWidth = 4; c.stroke();
        text(c, ['', '1st', '2nd', '3rd', '4th'][r.place], 56, 40, { size: 30, color: r.place === 1 ? '#ffcf33' : '#ddd' });
        const win = r.place === 1;
        blob(c, 160, 38 - (win ? Math.abs(Math.sin(NOW * 6)) * 12 : 0), 28, r.p.color, { crown: win, mood: win ? 'grin' : 'sad', shadow: false, feet: false });
        const sc = (this.def.rankBy !== 'survival' || this.def.hudText) ? String(this.def.hudText ? this.def.hudText(this.g, r.p) : Math.round(r.p.score)) : '';
        text(c, r.p.name, 210, sc ? 28 : 40, { size: sc ? 24 : 28, align: 'left', color: '#fff', stroke: false });
        if (sc) text(c, sc, 210, 56, { size: 17, align: 'left', color: r.p.color.light, stroke: false, font: 'system-ui, sans-serif', weight: 800 });
        const pts = this.gain[r.p.slot];
        c.fillStyle = ['', '#ffcf33', '#cfd8e6', '#e8a36b', '#8f86c0'][r.place] || '#8f86c0'; U.roundRect(c, 438, 14, 70, 50, 14); c.fill();
        text(c, '+' + pts, 473, 40, { size: 28, color: '#fff', strokeWidth: 5 });
        c.restore();
      });
      // standings
      if (party.mode === 'party') {
        const ring = activeSlots();
        const best = Math.max(1, ...ring.map((s) => party.wins[s]));
        text(c, party.tiebreak ? 'TIEBREAKER' : `ROUND ${party.round} / ${party.rounds}`, 950, 170, { size: 30, color: '#ffcf33' });
        ring.forEach((s, k) => {
          const bx = 760 + k * 100, base = 600, maxH = 300;
          const target = party.wins[s] / Math.max(best, 8) * maxH;
          const grow = U.easeOutCubic(U.clamp((this.t - 0.5) / 0.8, 0, 1));
          const h = Math.max(10, target * grow);
          const isNew = this.winners.includes(s);
          const gained = (this.gain && this.gain[s]) || 0;
          const g2 = c.createLinearGradient(0, base - h, 0, base);
          g2.addColorStop(0, COLORS[s].light); g2.addColorStop(1, COLORS[s].dark);
          c.fillStyle = g2; U.roundRect(c, bx, base - h, 70, h, 14); c.fill();
          if (isNew && this.t > 1.2) { c.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(NOW * 10)})`; c.lineWidth = 4; c.stroke(); }
          text(c, String(party.wins[s]), bx + 35, base - h - 26, { size: 30, color: '#fff' });
          blob(c, bx + 35, base + 40, 24, COLORS[s], { shadow: false, feet: false, crown: party.wins[s] === best && best > 0 });
          if (gained && this.t > 1.2) text(c, '+' + gained, bx + 35, base - h - 62 - (isNew ? Math.sin(NOW * 5) * 4 : 0), { size: 24, color: isNew ? '#4ee07a' : '#cfd8e6' });
        });
      }
      fx.draw(c);
      if (this.t > 1.0) ui.button(W / 2 - 150, 640, 300, 60, party.mode === 'practice' ? 'Back' : party.round >= party.rounds ? 'Final results!' : 'Next spin!', () => this.next(), { size: 26, focus: Math.sin(NOW * 5) > 0 });
    },
    onMenu(ev) { if (ev.type === 'a') this.next(); },
  };

  // ---- TIE
  const tieScreen = {
    enter() { this.t = 0; audio.play('zap'); fx.flash('#fff', 0.6); },
    update(dt) { this.t += dt; fx.update(dt); if (this.t > 3.2) { go(() => setScreen(wheelScreen)); this.t = -99; } },
    draw(c) {
      menuBackground(c, 0);
      const s = 1 + Math.sin(NOW * 10) * 0.04;
      c.save(); c.translate(W / 2, 220); c.scale(s, s); c.rotate(Math.sin(NOW * 3) * 0.04);
      text(c, 'TIEBREAKER!', 0, 0, { size: 110, color: '#ff4d6d', strokeWidth: 16 });
      c.restore();
      text(c, 'Tied on ' + party.wins[party.tiebreak[0]] + ' points — one more minigame decides it!', W / 2, 330, { size: 28, color: '#fff' });
      party.tiebreak.forEach((s2, k) => {
        const x = W / 2 + (k - (party.tiebreak.length - 1) / 2) * 200;
        blob(c, x, 480 + Math.sin(NOW * 7 + k) * 10, 60, COLORS[s2], { mood: 'angry', look: { x: k ? -1 : 1, y: 0 } });
        text(c, slotName(s2), x, 580, { size: 28, color: COLORS[s2].light });
      });
      fx.draw(c);
    },
  };

  // ---- FINAL
  const finalScreen = {
    enter() {
      this.t = 0; audio.setMood('final'); audio.play('fanfare'); fx.clear();
      const ring = activeSlots();
      this.order = ring.slice().sort((a, b) => party.wins[b] - party.wins[a]);
      rounds.end();
      try {
        const k = 'minigame-mayhem:champs';
        const rec = JSON.parse(localStorage.getItem(k) || '{}');
        const who = slotName(this.order[0]);
        rec[who] = (rec[who] || 0) + 1; localStorage.setItem(k, JSON.stringify(rec));
      } catch (e) { /* ignore */ }
      this.w = null;
      if (MM.W3 && MM.W3.ok()) try { this.build3D(); } catch (e) { console.error(e); this.w = null; }
    },
    // 3D celebration stage: podium blocks, the players standing on them (champion dancing), spotlights, fireworks
    build3D() {
      const W3 = MM.W3, T = window.THREE;
      const w = this.w = W3.createWorld({ sky: 'night' });
      w.setSky('night');
      w.ground('carpet', 120, { tile: 3 });
      const stage = W3.mesh(new T.CylinderGeometry(9, 9.4, 0.4, 48), W3.mat('#3a2a6a')); stage.position.y = 0.2; w.scene.add(stage);
      const heights = [2.0, 1.4, 0.95, 0.5], xs = [0, -2.7, 2.7, 5.2];
      const cols = ['#ffcc33', '#d9e1ec', '#e8a36b', '#8f86c0'];
      this.figs = [];
      this.order.forEach((slot, k) => {
        const h = heights[k];
        const blk = W3.mesh(new T.BoxGeometry(2.2, h, 2), W3.mat(cols[k], { metal: k < 3 ? 0.5 : 0, rough: 0.35 }));
        blk.position.set(xs[k], 0.4 + h / 2, 0); w.scene.add(blk);
        const place = 1 + this.order.filter((o) => party.wins[o] > party.wins[slot]).length;
        const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d');
        text(cx, String(place), 64, 70, { size: 100, color: '#ffffff', strokeWidth: 12 });
        const num = new T.Mesh(new T.PlaneGeometry(1.2, 1.2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true }));
        num.position.set(xs[k], 0.4 + h / 2, 1.01); w.scene.add(num);
        const obj = W3.makeCharacter(COLORS[slot]); w.scene.add(obj);
        const fake = { slot, x: xs[k], y: 0.4 + h + 3 + k, z: 0, vx: 0, vz: 0, vy: 0, bot: party.slots[slot] === 'bot', score: 0, face: 0, crown: place === 1, celebrate: place === 1 ? 'win' : null, mood: place === 1 ? 'grin' : k === this.order.length - 1 ? 'sad' : 'happy', grounded: false, _phys: true, top: 0.4 + h, delay: (this.order.length - k) * 0.35 };
        this.figs.push({ obj, p: fake });
      });
      // crowd + lights
      for (const side of [-1, 1]) { const b = W3.props.bleachers(10, 4); b.position.set(side * 11, 0, -4); b.rotation.y = side * -0.6; w.scene.add(b); }
      const back = W3.props.bunting(16); back.position.set(0, 5.5, -3); w.scene.add(back);
      this.spots = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33'].map((c2, i) => { const l = new T.SpotLight(c2, 1.4, 30, 0.35, 0.6); l.position.set(-8 + i * 5.3, 12, 6); l.target.position.set(0, 1, 0); w.scene.add(l); w.scene.add(l.target); return l; });
      w.cam.fixed = { pos: [0.6, 4.6, 11.5], look: [0.6, 2.4, 0] }; w.snapCamera();
    },
    leave() { if (this.w) { this.w.dispose(); this.w = null; } },
    world3() { return this.w; },
    update(dt) {
      this.t += dt; fx.update(dt);
      if (this.w) {
        const w = this.w;
        for (const f of this.figs) {
          const p = f.p;
          if (this.t > p.delay) {
            p.vy -= 30 * dt; p.y += p.vy * dt;
            if (p.y <= p.top) { if (!p.landed) { p.landed = true; p.squash = 0.4; w.fx.burst(p.x, p.top, 0, ['#ffffff', COLORS[p.slot].light], 14, { speed: 4, life: 0.5, size: 0.12 }); audio.play('hit'); } p.y = p.top; p.vy = 0; p.grounded = true; }
            // champion keeps hopping
            if (p.crown && p.landed && p.grounded && Math.random() < dt * 1.2) { p.vy = 7; p.grounded = false; }
          }
          p.squash = (p.squash || 0) * Math.exp(-10 * dt);
          MM.W3.poseCharacter(f.obj, p, dt, w.t);
          f.obj.visible = this.t > p.delay - 0.05;
        }
        this.spots.forEach((l, i) => { l.target.position.set(Math.sin(this.t * 0.9 + i * 1.7) * 4, 1, Math.cos(this.t * 0.7 + i) * 2); });
        if (Math.random() < dt * 2.2) {
          const x = U.rand(-9, 9), y = U.rand(7, 11), z = U.rand(-8, -3);
          w.fx.burst(x, y, z, [U.choice(COLORS).main, U.choice(COLORS).light, '#ffffff'], 50, { speed: 7, life: 1.4, size: 0.14, gravity: 3, up: 0.5 });
          audio.play('pop');
        }
        if (this.t > 1.6 && Math.random() < dt * 1.5) w.fx.confetti(U.rand(-3, 3), 7, 1, 30);
        w.update(dt); w.frame([], dt);
        return;
      }
      if (Math.random() < dt * 2.5) {
        const x = U.rand(150, W - 150), y = U.rand(80, 300);
        fx.burst(x, y, [U.choice(COLORS).main, U.choice(COLORS).light, '#fff'], 60, { speed: 380, life: 1.4, gravity: 120, size: 5, glow: true });
        fx.ring(x, y, '#fff', 60, 0.4); audio.play('pop');
      }
    },
    draw(c) {
      const champ = this.order[0];
      if (this.w) {
        text(c, 'PARTY CHAMPION', W / 2, 62, { size: 58, color: '#ffcf33', strokeWidth: 12 });
        text(c, slotName(champ) + ' wins with ' + party.wins[champ] + ' points!', W / 2, 116, { size: 28, color: COLORS[champ].light });
        for (const f of this.figs) {
          if (!f.p.landed) continue;
          const sc = this.w.toScreen(f.p.x, f.p.top + 2.1, 0);
          text(c, slotName(f.p.slot) + ' · ' + party.wins[f.p.slot] + ' pts', sc.x, sc.y, { size: 20, color: COLORS[f.p.slot].light });
        }
        fx.draw(c);
        if (this.t > 2) {
          ui.button(W / 2 - 330, 660, 300, 52, 'Play again!', () => lobbyScreen.start('party'), { size: 24, focus: Math.sin(NOW * 5) > 0 });
          ui.button(W / 2 + 30, 660, 300, 52, 'Change players', () => go(() => setScreen(lobbyScreen)), { size: 22, color: '#3d6bd8', light: '#8fb0ff' });
        }
        return;
      }
      menuBackground(c, 45);
      text(c, 'PARTY CHAMPION', W / 2, 62, { size: 58, color: '#ffcf33', strokeWidth: 12 });
      text(c, slotName(champ) + ' wins with ' + party.wins[champ] + ' points!', W / 2, 116, { size: 28, color: COLORS[champ].light });
      // podium
      const spots = [{ x: W / 2, h: 220 }, { x: W / 2 - 260, h: 150 }, { x: W / 2 + 260, h: 100 }, { x: W / 2 + 470, h: 50 }];
      this.order.forEach((s, k) => {
        const sp = spots[k]; const base = 640;
        const rise = U.easeOutBack(U.clamp((this.t - (3 - k) * 0.35) / 0.6, 0, 1));
        const h = sp.h * rise;
        const g = c.createLinearGradient(0, base - h, 0, base);
        g.addColorStop(0, k === 0 ? '#ffe27a' : k === 1 ? '#e0e6f0' : k === 2 ? '#e8a36b' : '#7d75a8');
        g.addColorStop(1, k === 0 ? '#c08a00' : k === 1 ? '#8a93a6' : k === 2 ? '#8b4a1c' : '#3d3566');
        c.fillStyle = g; U.roundRect(c, sp.x - 100, base - h, 200, h + 40, 18); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 4; c.stroke();
        if (rise > 0.3) {
          const place = 1 + this.order.filter((o) => party.wins[o] > party.wins[s]).length;
          text(c, String(place), sp.x, base - h + 50, { size: 54, color: '#fff' });
          const jump = k === 0 ? Math.abs(Math.sin(NOW * 5)) * 30 : 0;
          blob(c, sp.x, base - h - 60 - jump, k === 0 ? 64 : 48, COLORS[s], { crown: k === 0, mood: k === 0 ? 'grin' : k === 3 ? 'sad' : 'happy', squash: k === 0 ? -Math.cos(NOW * 10) * 0.05 : 0 });
          text(c, slotName(s) + ' — ' + party.wins[s] + ' pts', sp.x, base - h - (k === 0 ? 160 : 135) - (k === 0 ? Math.abs(Math.sin(NOW * 5)) * 30 : 0), { size: 22, color: COLORS[s].light });
        }
      });
      fx.draw(c);
      if (this.t > 2) {
        ui.button(W / 2 - 330, 660, 300, 52, 'Play again!', () => lobbyScreen.start('party'), { size: 24, focus: Math.sin(NOW * 5) > 0 });
        ui.button(W / 2 + 30, 660, 300, 52, 'Change players', () => go(() => setScreen(lobbyScreen)), { size: 22, color: '#3d6bd8', light: '#8fb0ff' });
      }
    },
    onMenu(ev) { if (ev.type === 'a' && this.t > 2.5) lobbyScreen.start('party'); },
  };

  // ---- PRACTICE picker
  const practiceScreen = {
    enter() { audio.setMood('menu'); this.sel = this.sel || 0; },
    update() {},
    pick(i) { const def = MM.games[i]; this.sel = i; go(() => { introScreen.def = def; setScreen(introScreen); }); },
    draw(c) {
      menuBackground(c, 170);
      text(c, 'PRACTICE', W / 2, 46, { size: 48, color: '#4ee07a', strokeWidth: 10 });
      const cols = 10, tw = 116, th = 104, gap = 6;
      const x0 = (W - (cols * tw + (cols - 1) * gap)) / 2, y0 = 86;
      MM.games.forEach((gm, i) => {
        const cx = x0 + (i % cols) * (tw + gap), cy = y0 + Math.floor(i / cols) * (th + gap);
        const hover = mouse.x >= cx && mouse.x <= cx + tw && mouse.y >= cy && mouse.y <= cy + th;
        const sel = i === this.sel;
        c.fillStyle = sel || hover ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.35)';
        U.roundRect(c, cx, cy, tw, th, 16); c.fill();
        if (sel) { c.strokeStyle = '#ffcf33'; c.lineWidth = 4; c.stroke(); }
        c.font = `40px system-ui, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(gm.emoji, cx + tw / 2, cy + 40 + (sel ? Math.sin(NOW * 6) * 4 : 0));
        const nm = gm.name.length > 15 ? gm.name.slice(0, 14) + '…' : gm.name;
        text(c, nm, cx + tw / 2, cy + 84, { size: 12, color: '#fff', stroke: false, font: 'system-ui, sans-serif', weight: 800 });
        ui.hit(cx, cy, tw, th, () => this.pick(i));
      });
      ui.button(30, 20, 130, 46, '← Back', () => go(() => setScreen(lobbyScreen)), { size: 20, color: '#4b3f7a', light: '#6a5ca8' });
      const gm = MM.games[this.sel];
      if (gm) text(c, gm.emoji + ' ' + gm.name + ' — ' + (gm.tag || ''), W / 2, 670, { size: 22, color: '#fff', stroke: false, font: 'system-ui, sans-serif' });
    },
    onMenu(ev) {
      const n = MM.games.length;
      if (ev.type === 'dir') { this.sel = (this.sel + ev.x + ev.y * 10 + n) % n; audio.play('tick'); }
      if (ev.type === 'a') this.pick(this.sel);
    },
  };

  function toggleFullscreen() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else (document.getElementById('stage') || cv).requestFullscreen(); } catch (e) { /* ignore */ }
  }
  keyListeners.push((e) => {
    if (e.code === 'KeyM') audio.toggleMute();
    if (screen && screen.onKey) screen.onKey(e);
  });

  // -------------------------------------------------------------------- loop
  let lastT = performance.now();
  function frame(tms) {
    try { frameBody(tms); } catch (e) { console.error(e); }
    requestAnimationFrame(frame);
  }
  function frameBody(tms) {
    const dt = Math.min(1 / 30, Math.max(0, (tms - lastT) / 1000));
    lastT = tms; NOW = tms / 1000;
    resize();
    const evs = pollMenu();
    if (screen && !wipe.phase) {
      for (const ev of evs) { if (screen.onMenu) screen.onMenu(ev); }
    }
    const steps = Math.max(1, Math.round(MM._speed || 1));
    for (let i = 0; i < steps; i++) {
      if (screen) screen.update(dt);
      if (screen !== playScreen && screen !== resultScreen && screen !== tieScreen && screen !== finalScreen) fx.update(dt);
      else if (screen === playScreen && playScreen.count <= 0 && !playScreen.paused) fx.update(dt);
      updateWipe(dt);
    }
    const w3 = screen && screen.world3 && screen.world3();
    if (glCanvas) glCanvas.style.visibility = w3 ? 'visible' : 'hidden';
    if (w3) w3.render();
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.globalAlpha = 1; c.setLineDash([]);
    c.clearRect(0, 0, W, H);
    ui.begin();
    if (screen) screen.draw(c);
    if (screen !== playScreen && screen !== resultScreen && screen !== tieScreen && screen !== finalScreen) fx.draw(c);
    ui.end();
    // mute icon
    text(c, audio.muted ? '🔇' : '🔊', W - 26, H - 22, { size: 20, stroke: false, font: 'system-ui, "Segoe UI Emoji", sans-serif' });
    ui.hits.push({ x: W - 50, y: H - 46, w: 50, h: 46, fn: () => audio.toggleMute() });
    if (document.fullscreenEnabled) {
      text(c, '⛶', W - 66, H - 22, { size: 24, stroke: false, color: 'rgba(255,255,255,0.8)', font: 'system-ui, sans-serif' });
      ui.hits.push({ x: W - 90, y: H - 46, w: 40, h: 46, fn: toggleFullscreen });
    }
    drawWipe(c);
    taps.clear();
    // slow computer? measure while a 3D scene is on screen and turn the detail down
    if (w3 && MM.W3 && MM.W3.adapt) MM.W3.adapt(dt);
  }

  MM.register = function (def) {
    const need = def.three ? ['id', 'name', 'emoji', 'init', 'update', 'maps'] : ['id', 'name', 'emoji', 'init', 'update', 'draw'];
    for (const k of need) if (!def[k]) { console.error('Minigame missing', k, def.id || def.name); return; }
    if (MM.games.some((g) => g.id === def.id)) { console.error('Duplicate minigame id', def.id); return; }
    MM.games.push(def);
  };

  // headless self-test used by tests: runs every minigame with bots at fixed dt
  MM.selfTest = function (opts = {}) {
    const report = [];
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const oc = off.getContext('2d');
    const list = opts.only ? MM.games.filter((g) => opts.only.includes(g.id)) : MM.games;
    for (const def of list) {
      for (const n of opts.sizes || [4, 2, 3]) {
        const slots = [0, 1, 2, 3].slice(0, n);
        const humanIdx = opts.human ? 0 : -1;
        const g = makeCtx(def, slots, { bots: slots.map((s, k) => k !== humanIdx), botSkill: opts.skill ?? 0.65, names: slots.map((s) => 'P' + (s + 1)) });
        const r = { id: def.id, n, ok: true, error: null, endedBy: null, t: 0, winners: null, msPerFrame: 0 };
        const t0 = performance.now();
        let frames = 0;
        try {
          def.init(g);
          if (g.w) g.w.render(); else def.draw(g, oc);
          const maxFrames = Math.ceil(((def.duration || 30) + 20) * 60);
          let rnd = { x: 0, y: 0, a: false };
          while (!g.finished && frames < maxFrames) {
            if (frames % 20 === 0) rnd = { x: U.rand(-1, 1), y: U.rand(-1, 1), a: Math.random() < 0.5 };
            stepCtx(g, 1 / 60, () => rnd);
            fx.update(1 / 60);
            if (g.w) { if (frames % 90 === 0) g.w.render(); if (def.draw && frames % 12 === 0) def.draw(g, oc); }
            else if (frames % 12 === 0) { def.draw(g, oc); fx.draw(oc); }
            frames++;
          }
          r.t = +g.t.toFixed(2);
          r.endedBy = g.finished ? (g.t >= g.duration - 1e-6 && !def.noTimer ? 'time' : 'game') : 'NEVER';
          if (!g.finished) r.ok = false;
          const groups = ranking(g);
          r.winners = groups[0].map((p) => p.i);
          r.scores = g.players.map((p) => +(+p.score).toFixed(1));
          r.outs = g.players.filter((p) => p.out).length;
          if (groups.flat().length !== g.players.length) { r.ok = false; r.error = 'ranking lost players'; }
        } catch (e) { r.ok = false; r.error = String(e && e.stack || e).slice(0, 400); }
        r.msPerFrame = +((performance.now() - t0) / Math.max(1, frames)).toFixed(3);
        if (g.w) { r.map = g.map ? g.map.name : '-'; g.w.dispose(); }
        report.push(r);
        fx.clear();
      }
    }
    return report;
  };

  MM.start = function () {
    MM.games.sort((a, b) => a.name.localeCompare(b.name));
    if (MM.W3 && glCanvas) MM.W3.init(glCanvas);
    setScreen(titleScreen);
    requestAnimationFrame(frame);
    // play music once the browser allows audio
    const kick = () => { audio.music(); window.removeEventListener('pointerdown', kick); window.removeEventListener('keydown', kick); };
    window.addEventListener('pointerdown', kick); window.addEventListener('keydown', kick);
  };
  MM._debug = { party, setScreen, current: () => screen, screens: { titleScreen, lobbyScreen, wheelScreen, introScreen, playScreen, resultScreen, finalScreen, practiceScreen, tieScreen }, go };
})();
