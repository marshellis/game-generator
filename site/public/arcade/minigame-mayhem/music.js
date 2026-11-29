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
