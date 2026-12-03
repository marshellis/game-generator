/* Minigame Mayhem (Unity edition) — sound effects + music, shared with the web edition.
 * Unity calls these through Assets/Plugins/Mayhem.jslib: MMAudio.sfx(name), .music(mood, seed), .intensity(k), .vol(kind, level). */
'use strict';
window.MM = window.MM || {};
(function () {
  const U = { rand: (a = 0, b = 1) => a + Math.random() * (b - a) };
  const TAU = Math.PI * 2;
  function text() {}
  let ac = null, master = null, sfxG = null, musG = null, bank = null;
  const last = {};
  const LV = [0, 0.45, 0.8, 1.15];
  let vol = { music: 2, sfx: 2 };
  try { const v = JSON.parse(localStorage.getItem('minigame-mayhem:volume') || 'null'); if (v) vol = Object.assign(vol, v); } catch (e) {}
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


  function applyVol() { if (musG) musG.gain.value = 0.5 * LV[vol.music]; if (sfxG) sfxG.gain.value = 0.6 * LV[vol.sfx]; }
  function ensure() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ac) {
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0.7; master.connect(ac.destination);
      bank = makeBank(ac, master); sfxG = bank.bus;
      musG = ac.createGain(); musG.connect(master);
      applyVol();
      if (MM.Music) MM.Music.start(ac, musG);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  let pendingMood = null;
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { ensure(); if (pendingMood && MM.Music) { MM.Music.play(pendingMood[0], { seed: pendingMood[1] }); } }, { passive: true }));
  window.MMAudio = {
    sfx(name) { if (!ac || !bank) return; const t = performance.now(); if (last[name] && t - last[name] < 45) return; last[name] = t; try { bank.play(name); } catch (e) {} },
    music(mood, seed) { pendingMood = [mood, seed || '']; if (ac && MM.Music) MM.Music.play(mood, { seed: seed || '' }); },
    intensity(k) { if (MM.Music) MM.Music.intensity(k); },
    vol(kind, lv) { vol[kind] = lv; applyVol(); try { localStorage.setItem('minigame-mayhem:volume', JSON.stringify(vol)); } catch (e) {} },
    getVol(kind) { return vol[kind]; },
  };
})();
/* Minigame Mayhem — music engine.
 * Real-instrument-style synthesis (drum kit, bass, chord pads, electric keys, marimba, lead with delay),
 * one song STYLE per mood, and a fresh melody per minigame (seeded from its id), so it never loops the same tune.
 * MM.Music.start(ctx, outNode) · .play(mood, {seed}) · .intensity(0|1) (last 10 s of a round: busier + brighter)
 * Moods: menu, hub, intro, results, final, and minigame styles action, race, chill, funky, spooky, epic.
 */
'use strict';
(function () {
  const MM = window.MM;
  let ac = null, out = null, bus = null, delay = null, delayFb = null, padDuck = null;
  let track = null, timer = null, intensity = 0, curMood = null;

  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  function rng(seedStr) {
    let h = 1779033703;
    for (let i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }

  // ------------------------------------------------------------ graph
  function build() {
    bus = ac.createGain(); bus.gain.value = 1;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3.5; comp.attack.value = 0.01; comp.release.value = 0.25; comp.knee.value = 8;
    bus.connect(comp); comp.connect(out);
    // tempo delay for leads/keys
    delay = ac.createDelay(1.5); delayFb = ac.createGain(); delayFb.gain.value = 0.32;
    const dFilt = ac.createBiquadFilter(); dFilt.type = 'lowpass'; dFilt.frequency.value = 2600;
    const dOut = ac.createGain(); dOut.gain.value = 0.35;
    delay.connect(dFilt); dFilt.connect(delayFb); delayFb.connect(delay); dFilt.connect(dOut); dOut.connect(bus);
    // pads go through a ducking gain that the kick pumps (party "sidechain" feel)
    padDuck = ac.createGain(); padDuck.gain.value = 1; padDuck.connect(bus);
  }
  let noiseB = null;
  function noise() {
    if (!noiseB) { noiseB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(); s.buffer = noiseB; return s;
  }
  function env(g, t, a, peak, d, sustain = 0, hold = 0) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    if (hold) g.gain.setValueAtTime(Math.max(0.0002, sustain || peak), t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d);
  }

  // ------------------------------------------------------------ instruments
  const I = {
    kick(t, v = 1) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(155, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      env(g, t, 0.002, 0.95 * v, 0.32); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.4);
      const c = noise(), cf = ac.createBiquadFilter(), cg = ac.createGain(); cf.type = 'highpass'; cf.frequency.value = 3000;
      env(cg, t, 0.001, 0.18 * v, 0.012); c.connect(cf); cf.connect(cg); cg.connect(bus); c.start(t); c.stop(t + 0.03);
      // duck the pads
      padDuck.gain.cancelScheduledValues(t); padDuck.gain.setValueAtTime(0.35, t); padDuck.gain.linearRampToValueAtTime(1, t + 0.22);
    },
    snare(t, v = 1) {
      const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
      env(g, t, 0.001, 0.5 * v, 0.17); n.connect(f); f.connect(g); g.connect(bus); n.start(t); n.stop(t + 0.22);
      const o = ac.createOscillator(), og = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(160, t + 0.08);
      env(og, t, 0.001, 0.35 * v, 0.09); o.connect(og); og.connect(bus); o.start(t); o.stop(t + 0.12);
    },
    clap(t, v = 1) {
      for (let i = 0; i < 3; i++) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 1.4; const tt = t + i * 0.011; env(g, tt, 0.001, 0.4 * v, i === 2 ? 0.16 : 0.012); n.connect(f); f.connect(g); g.connect(bus); n.start(tt); n.stop(tt + 0.2); }
    },
    hat(t, v = 1, open = false) {
      const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'highpass'; f.frequency.value = 7500;
      env(g, t, 0.001, 0.16 * v, open ? 0.2 : 0.035); n.connect(f); f.connect(g); g.connect(bus); n.start(t); n.stop(t + 0.25);
    },
    shaker(t, v = 1) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 6000; f.Q.value = 2; env(g, t, 0.012, 0.08 * v, 0.05); n.connect(f); f.connect(g); g.connect(bus); n.start(t); n.stop(t + 0.1); },
    tom(t, note, v = 1) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(midi(note), t); o.frequency.exponentialRampToValueAtTime(midi(note) * 0.6, t + 0.25); env(g, t, 0.002, 0.5 * v, 0.28); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.35); },
    crash(t, v = 1) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'highpass'; f.frequency.value = 4500; env(g, t, 0.002, 0.22 * v, 1.4); n.connect(f); f.connect(g); g.connect(bus); n.start(t); n.stop(t + 1.5); },
    bass(t, note, len, v = 1, kind = 'synth') {
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = kind === 'synth' ? 6 : 1;
      const g = ac.createGain();
      const top = kind === 'synth' ? 1600 : 700;
      f.frequency.setValueAtTime(top, t); f.frequency.exponentialRampToValueAtTime(kind === 'synth' ? 260 : 300, t + Math.min(0.25, len));
      env(g, t, 0.004, 0.42 * v, Math.max(0.05, len * 0.6), 0.3 * v, len * 0.4);
      const oscs = kind === 'synth' ? [['sawtooth', -7], ['sawtooth', 7], ['sine', 0, -12]] : [['triangle', 0], ['sine', 0, -12]];
      for (const [type, det, oct] of oscs) { const o = ac.createOscillator(); o.type = type; o.frequency.value = midi(note + (oct || 0)); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + len + 0.1); }
      f.connect(g); g.connect(bus);
    },
    pad(t, notes, len, v = 1, bright = 1) {
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900 * bright; f.Q.value = 0.5;
      const g = ac.createGain(); env(g, t, Math.min(0.35, len * 0.3), 0.07 * v, len * 0.5, 0.06 * v, len * 0.35);
      for (const n of notes) for (const det of [-9, 9]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = midi(n); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + len + 0.1); }
      f.connect(g); g.connect(padDuck);
    },
    keys(t, notes, len, v = 1) {
      // electric piano: sine + soft bell partial, fast decay, a little tremolo
      for (const n of notes) {
        const g = ac.createGain(); env(g, t, 0.003, 0.11 * v, Math.max(0.25, len));
        const o1 = ac.createOscillator(); o1.frequency.value = midi(n); o1.connect(g);
        const o2 = ac.createOscillator(), g2 = ac.createGain(); o2.frequency.value = midi(n) * 4; env(g2, t, 0.002, 0.035 * v, 0.12); o2.connect(g2); g2.connect(g);
        g.connect(bus); const s = ac.createGain(); s.gain.value = 0.25; g.connect(s); s.connect(delay);
        o1.start(t); o2.start(t); o1.stop(t + len + 0.4); o2.stop(t + 0.3);
      }
    },
    marimba(t, n, v = 1) {
      const g = ac.createGain(); env(g, t, 0.002, 0.22 * v, 0.35);
      const o = ac.createOscillator(); o.frequency.value = midi(n); o.connect(g);
      const o2 = ac.createOscillator(), g2 = ac.createGain(); o2.frequency.value = midi(n) * 3.98; env(g2, t, 0.001, 0.06 * v, 0.05); o2.connect(g2); g2.connect(g);
      g.connect(bus); const s = ac.createGain(); s.gain.value = 0.2; g.connect(s); s.connect(delay);
      o.start(t); o2.start(t); o.stop(t + 0.45); o2.stop(t + 0.1);
    },
    lead(t, n, len, v = 1, tone = 'saw') {
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(1200, t); f.frequency.linearRampToValueAtTime(3200, t + 0.05); f.frequency.exponentialRampToValueAtTime(1500, t + len);
      const g = ac.createGain(); env(g, t, 0.01, 0.075 * v, Math.max(0.06, len * 0.5), 0.06 * v, len * 0.5);
      const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.5; vg.gain.value = len > 0.3 ? 6 : 0;
      vib.connect(vg);
      for (const [type, det] of tone === 'saw' ? [['sawtooth', -6], ['square', 6]] : [['square', 0], ['triangle', 1200]]) { const o = ac.createOscillator(); o.type = type; o.frequency.value = midi(n); o.detune.value = det; vg.connect(o.detune); o.connect(f); o.start(t); o.stop(t + len + 0.15); }
      vib.start(t); vib.stop(t + len + 0.15);
      f.connect(g); g.connect(bus); const s = ac.createGain(); s.gain.value = 0.45; g.connect(s); s.connect(delay);
    },
    riser(t, len, v = 1) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(6000, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12 * v, t + len); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.05); n.connect(f); f.connect(g); g.connect(bus); n.start(t); n.stop(t + len + 0.1); },
  };

  // ------------------------------------------------------------ styles
  // chords as scale degrees (0-based) of a 7-note scale; drums as 16-step strings: K kick, S snare, C clap, h hat, o open hat, x shaker
  const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10], DORIAN = [0, 2, 3, 5, 7, 9, 10];
  const STYLES = {
    menu: { bpm: 112, root: 50, scale: MAJOR, progs: [[0, 5, 3, 4], [0, 3, 5, 4]], drums: { K: 'K---K---K---K---', S: '----C-------C---', h: '--h---h---h---h-', x: 'x-x-x-x-x-x-x-x-' }, bass: 'funk', chords: 'keys', melody: 'marimba', density: 0.45, swing: 0.08 },
    hub: { bpm: 118, root: 53, scale: MAJOR, progs: [[0, 4, 5, 3], [3, 4, 0, 5]], drums: { K: 'K-----K-K-------', S: '----C-------C---', h: 'h-h-h-h-h-h-h-h-', o: '--------------o-' }, bass: 'bounce', chords: 'pad+keys', melody: 'marimba', density: 0.6, swing: 0.06 },
    intro: { bpm: 118, root: 53, scale: MAJOR, progs: [[0, 0, 4, 4]], drums: { K: 'K---K---K---K---', h: '--h---h---h---h-' }, bass: 'root8', chords: 'pad', melody: null, riser: true, density: 0 },
    results: { bpm: 104, root: 48, scale: MAJOR, progs: [[0, 3, 4, 0]], drums: { K: 'K-------K-------', S: '----C-------C---', x: 'x-x-x-x-x-x-x-x-' }, bass: 'root', chords: 'keys', melody: 'marimba', density: 0.35, swing: 0.1 },
    final: { bpm: 124, root: 50, scale: MAJOR, progs: [[0, 4, 5, 3], [3, 4, 5, 4]], drums: { K: 'K---K---K---K---', S: '----S-------S---', C: '----C-------C---', h: '--h---h---h---h-', o: '--o---o---o---o-' }, bass: 'octave', chords: 'pad', melody: 'lead', density: 0.7, crash: true },
    action: { bpm: 132, root: 45, scale: MINOR, progs: [[0, 5, 2, 6], [0, 3, 6, 4]], drums: { K: 'K---K---K---K---', S: '----S-------S---', h: 'h-h-h-h-h-h-h-h-', o: '------o-------o-' }, bass: 'drive', chords: 'pad', melody: 'lead', density: 0.6 },
    race: { bpm: 158, root: 47, scale: MINOR, progs: [[0, 5, 6, 4], [0, 6, 5, 6]], drums: { K: 'K-----K---K-----', S: '----S-------S--S', h: 'hhhhhhhhhhhhhhhh' }, bass: 'reese', chords: 'pad', melody: 'lead', density: 0.55 },
    chill: { bpm: 96, root: 48, scale: DORIAN, progs: [[0, 3, 1, 4], [5, 4, 0, 3]], drums: { K: 'K-------K-K-----', S: '----S-------S---', h: 'h-h-h-h-h-h-h-h-' }, bass: 'root', chords: 'keys', melody: 'marimba', density: 0.4, swing: 0.16 },
    funky: { bpm: 116, root: 52, scale: DORIAN, progs: [[0, 3, 0, 4], [0, 1, 3, 4]], drums: { K: 'K--K--K---K-----', S: '----C-------C---', h: 'h-hhh-hhh-hhh-hh', o: '------o-------o-' }, bass: 'funk', chords: 'keys', melody: 'lead2', density: 0.55, swing: 0.1 },
    spooky: { bpm: 100, root: 45, scale: MINOR, progs: [[0, 5, 3, 4], [0, 0, 5, 4]], drums: { K: 'K-------K-------', S: '--------S-------', h: '--h---h---h---h-', x: 'x---x---x---x---' }, bass: 'root', chords: 'pad', melody: 'marimba', density: 0.35 },
    epic: { bpm: 138, root: 45, scale: MINOR, progs: [[0, 5, 6, 4], [5, 6, 4, 0]], drums: { K: 'K---K---K---K-K-', S: '----S-------S---', h: 'h-h-h-h-h-h-h-h-', o: '--o---o---o---o-' }, bass: 'octave', chords: 'pad', melody: 'lead', density: 0.65, crash: true },
  };
  MM.MUSIC_STYLES = Object.keys(STYLES);

  function chordNotes(S, deg, octave = 0) {
    const sc = S.scale, root = S.root + 12 + octave;
    return [0, 2, 4].map((k) => { const d = deg + k; return root + sc[d % 7] + 12 * Math.floor(d / 7); });
  }
  function scaleNote(S, deg) { const sc = S.scale; const o = Math.floor(deg / 7); return S.root + 24 + sc[((deg % 7) + 7) % 7] + 12 * o; }

  function makeTrack(mood, seed) {
    const S = STYLES[mood] || STYLES.action;
    const R = rng(mood + ':' + (seed || 'x'));
    const prog = S.progs[Math.floor(R() * S.progs.length)];
    // melody: two 2-bar phrases (A, B) of 16ths with rests, built from chord tones + passing notes
    function phrase() {
      const notes = [];
      let deg = 4 + Math.floor(R() * 3);
      for (let i = 0; i < 32; i++) {
        const strong = i % 4 === 0;
        if (R() < (strong ? S.density + 0.25 : S.density * 0.55)) {
          deg += Math.round((R() - 0.5) * 4);
          deg = Math.max(0, Math.min(11, deg));
          let len = R() < 0.3 ? 2 : R() < 0.15 ? 4 : 1;
          notes.push({ step: i, deg, len });
        }
      }
      return notes;
    }
    const A = phrase(), B = phrase();
    return { S, prog, A, B, step: 0, bar: 0, rootShift: Math.floor(R() * 3) - 1, sectionLen: 8, mood };
  }

  function schedStep(tr, t, stepDur) {
    const S = tr.S, st = tr.step % 16, bar = tr.bar;
    const chordDeg = tr.prog[bar % 4];
    const section = Math.floor(bar / tr.sectionLen) % 4; // 0 intro-ish, 1 main, 2 break, 3 main+
    const thin = section === 0 && S.melody, brk = section === 2;
    const sw = (st % 2 === 1 ? (S.swing || 0) * stepDur * 2 : 0);
    const tt = t + sw;
    const D = S.drums;
    const hot = intensity > 0;
    // drums
    if (D.K && D.K[st] === 'K' && !(brk && st % 8 !== 0)) I.kick(tt, hot ? 1.05 : 1);
    if (D.S && D.S[st] === 'S' && !thin) I.snare(tt, 0.9);
    if (D.C && D.C[st] === 'C' && !thin) I.clap(tt, 0.8);
    if (D.S && D.S[st] === 'C' && !thin) I.clap(tt, 0.9);
    if (D.h && (D.h[st] === 'h' || (hot && st % 2 === 1))) I.hat(tt, st % 4 === 0 ? 0.9 : 0.6);
    if (D.o && D.o[st] === 'o' && !brk) I.hat(tt, 0.7, true);
    if (D.x && D.x[st] === 'x') I.shaker(tt, 1);
    if (S.crash && st === 0 && bar % 8 === 0 && bar > 0) I.crash(tt, 0.8);
    if (hot && st >= 12 && bar % 2 === 1) I.tom(tt, 50 - (st - 12) * 3, 0.6);
    if (S.riser && st === 0 && bar % 2 === 0) I.riser(tt, stepDur * 32, 1);
    // bass
    const root = S.root + S.scale[chordDeg % 7] - 12 + (chordDeg >= 7 ? 12 : 0);
    const bl = stepDur;
    switch (S.bass) {
      case 'funk': if ([0, 3, 6, 10, 11, 14].includes(st)) I.bass(tt, root + (st === 11 ? 12 : st === 14 ? 7 : 0), bl * (st === 0 ? 2 : 1), 0.9, 'synth'); break;
      case 'bounce': if (st % 4 === 0 || st === 6 || st === 14) I.bass(tt, root + (st === 6 ? 12 : 0), bl * 1.5, 0.85, 'round'); break;
      case 'drive': if (st % 2 === 0) I.bass(tt, root + (st % 8 === 6 ? 12 : 0), bl * 1.6, 0.85, 'synth'); break;
      case 'reese': if (st % 4 === 0 || st === 10) I.bass(tt, root, bl * 3, 0.95, 'synth'); break;
      case 'octave': if (st % 2 === 0) I.bass(tt, root + (st % 4 === 2 ? 12 : 0), bl * 1.4, 0.85, 'synth'); break;
      case 'root8': if (st % 2 === 0) I.bass(tt, root, bl * 1.5, 0.7, 'round'); break;
      default: if (st === 0 || st === 8 || (st === 14 && bar % 2)) I.bass(tt, root, bl * 4, 0.85, 'round');
    }
    // chords
    const notes = chordNotes(S, chordDeg);
    if (S.chords.includes('pad') && st === 0) I.pad(tt, notes, stepDur * 16, 1, hot ? 1.8 : brk ? 0.6 : 1);
    if (S.chords.includes('keys') && (st === 0 || st === 6 || st === 10 || (st === 3 && bar % 2))) I.keys(tt, notes, stepDur * 3, st === 0 ? 1 : 0.75);
    // melody
    if (S.melody && !thin && !(brk && bar % 2 === 0)) {
      const ph = (Math.floor(bar / 2) % 4 === 2) ? tr.B : tr.A;
      const local = (bar % 2) * 16 + st;
      for (const n of ph) if (n.step === local) {
        const note = scaleNote(S, n.deg + (Math.floor(bar / 4) % 2 && ph === tr.A ? 2 : 0));
        if (S.melody === 'marimba') I.marimba(tt, note, 0.9);
        else I.lead(tt, note, stepDur * n.len * 0.95, 1, S.melody === 'lead2' ? 'square' : 'saw');
      }
    }
    tr.step++;
    if (tr.step % 16 === 0) tr.bar++;
  }

  let nextT = 0;
  function tick() {
    if (!ac || !track) return;
    const bpm = track.S.bpm * (intensity ? 1.06 : 1);
    const stepDur = 60 / bpm / 4;
    if (nextT < ac.currentTime) nextT = ac.currentTime + 0.05;
    while (nextT < ac.currentTime + 0.2) { schedStep(track, nextT, stepDur); nextT += stepDur; }
  }

  MM.Music = {
    start(ctx, outNode) {
      if (ac) return;
      ac = ctx; out = outNode; build();
      timer = setInterval(tick, 40);
    },
    play(mood, o = {}) {
      if (!ac) return;
      const key = mood + ':' + (o.seed || '');
      if (curMood === key) return;
      curMood = key; intensity = 0;
      // short fade so tracks don't clash, then start on the next beat
      const t = ac.currentTime;
      bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(0.0001, t + 0.15);
      bus.gain.linearRampToValueAtTime(1, t + 0.4);
      track = makeTrack(mood, o.seed);
      nextT = t + 0.2;
    },
    intensity(k) { intensity = k ? 1 : 0; },
    get mood() { return curMood; },
    // headless check: render N seconds of a style offline; returns peak/rms
    async renderTest(mood, secs = 6, seed = 'test') {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const oc = new OAC(2, 44100 * secs, 44100);
      const save = { ac, out, bus, delay, delayFb, padDuck, track, intensity, noiseB };
      ac = oc; out = oc.destination; noiseB = null; build(); intensity = 0;
      track = makeTrack(mood, seed);
      const stepDur = 60 / track.S.bpm / 4;
      for (let t = 0.05; t < secs - 0.5; t += stepDur) schedStep(track, t, stepDur);
      const buf = await oc.startRendering();
      ({ ac, out, bus, delay, delayFb, padDuck, track, intensity, noiseB } = save);
      const d = buf.getChannelData(0); let peak = 0, sum = 0;
      for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; sum += d[i] * d[i]; }
      return { mood, peak: +peak.toFixed(3), rms: +Math.sqrt(sum / d.length).toFixed(3) };
    },
  };
})();
