// The final boss songs. Every note is made by the browser: war drums, a galloping bass, a choir, brass and a screaming lead, in a big echoing hall.
// The Shadow King fights in D minor. The Dragon is faster and a step higher, and starts with the wild part. Hurt a boss badly and the band goes all in.
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// one bar each: [bass note, choir chord]
const Gm = [43, [58, 62, 67]], Dm = [38, [57, 62, 65]], Bb = [46, [58, 62, 65]], C = [36, [60, 64, 67]], F = [41, [57, 60, 65]], A = [45, [57, 61, 64]];
const PARTS = {
  intro: { chords: [Dm, Dm, Bb, A], tune: [] },
  // tune: [bar, sixteenth, how many sixteenths, note]
  a: { chords: [Dm, Dm, Bb, C, Dm, Dm, Bb, A], tune: [[0, 0, 6, 74], [0, 6, 2, 69], [0, 8, 4, 74], [0, 12, 4, 76], [1, 0, 6, 77], [1, 6, 2, 76], [1, 8, 8, 74], [2, 0, 6, 77], [2, 6, 2, 74], [2, 8, 4, 77], [2, 12, 4, 79], [3, 0, 12, 76], [3, 12, 4, 72], [4, 0, 6, 81], [4, 6, 2, 79], [4, 8, 4, 77], [4, 12, 4, 76], [5, 0, 6, 77], [5, 6, 2, 76], [5, 8, 8, 74], [6, 0, 6, 82], [6, 6, 2, 81], [6, 8, 4, 79], [6, 12, 4, 77], [7, 0, 8, 76], [7, 8, 8, 73]] },
  b: { chords: [Gm, Dm, Bb, F, Gm, Bb, C, A], tune: [[0, 0, 4, 82], [0, 4, 4, 81], [0, 8, 4, 79], [0, 12, 4, 74], [1, 0, 8, 77], [1, 8, 8, 81], [2, 0, 6, 86], [2, 6, 2, 84], [2, 8, 4, 82], [2, 12, 4, 77], [3, 0, 12, 81], [3, 12, 4, 84], [4, 0, 4, 82], [4, 4, 4, 86], [4, 8, 4, 84], [4, 12, 4, 82], [5, 0, 8, 86], [5, 8, 8, 89], [6, 0, 6, 88], [6, 6, 2, 86], [6, 8, 8, 84], [7, 0, 8, 85], [7, 8, 4, 88], [7, 12, 4, 81]] },
};
const FORM = { king: ["intro", "a", "a2", "b", "a2", "b"], dragon: ["intro", "b", "a2", "b", "a"] };
export const SONG = { PARTS, FORM };

/** ctx = the page's audio, out = where the music goes. Call tick() often: it always writes the next quarter second. */
export function bossSong(ctx, out) {
  const bus = ctx.createGain(), squash = ctx.createDynamicsCompressor(), hall = ctx.createConvolver(), wet = ctx.createGain(), send = ctx.createGain(), echo = ctx.createDelay(1), again = ctx.createGain(), noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  { const d = noise.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 1073741823.5) - 1; } const n = Math.floor(ctx.sampleRate * 1.9), room = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const r = room.getChannelData(c); for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; r[i] = ((s / 1073741823.5) - 1) * (1 - i / n) ** 3.2; } } hall.buffer = room; }
  squash.threshold.value = -9; squash.ratio.value = 3; squash.attack.value = 0.004; squash.release.value = 0.16; bus.gain.value = 0; bus.connect(squash); squash.connect(out); send.connect(hall); hall.connect(wet); wet.gain.value = 0.5; wet.connect(bus); echo.connect(again); again.gain.value = 0.32; again.connect(echo); echo.connect(send); echo.connect(bus);
  let on = false, kind = "king", hot = false, at = 0, step = 0, part = 0, lift = 0;
  const len = () => 60 / (kind === "dragon" ? 164 : 150) / 4;
  /** One note: some detuned waves through a filter that opens and closes. */
  function note(t, f, dur, vol, { wave = "sawtooth", spread = [0], low = 800, high = 3000, open = 0.02, rise = 0.01, fall = 0.08, q = 0.8, hallK = 0.3, echoK = 0, shake = 0, side = 0 } = {}) {
    const g = ctx.createGain(), k = ctx.createBiquadFilter(), p = ctx.createStereoPanner?.(); k.type = "lowpass"; try { k.frequency.automationRate = "k-rate"; } catch {} k.Q.value = q; // (k-rate: far less work for a slow computer)
    k.frequency.setValueAtTime(low, t); k.frequency.linearRampToValueAtTime(high, t + open); k.frequency.exponentialRampToValueAtTime(low, t + Math.max(open + 0.02, dur));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol / Math.sqrt(spread.length), t + rise); g.gain.setValueAtTime(vol / Math.sqrt(spread.length), Math.max(t + rise, t + dur - fall)); g.gain.linearRampToValueAtTime(0, t + dur + 0.02); k.connect(g); let end = g; if (p) { p.pan.value = side; g.connect(p); end = p; } end.connect(bus);
    if (hallK) { const h = ctx.createGain(); h.gain.value = hallK; end.connect(h); h.connect(send); } if (echoK) { const h = ctx.createGain(); h.gain.value = echoK; end.connect(h); h.connect(echo); }
    let d = null; if (shake) { const v = ctx.createOscillator(); d = ctx.createGain(); v.frequency.value = 5.6; d.gain.setValueAtTime(0, t); d.gain.linearRampToValueAtTime(shake, t + Math.min(0.35, dur)); v.connect(d); v.start(t); v.stop(t + dur + 0.05); }
    for (const c of spread) { const o = ctx.createOscillator(); o.type = wave; o.frequency.value = f; o.detune.value = c; d?.connect(o.detune); o.connect(k); o.start(t); o.stop(t + dur + 0.05); }
  }
  function thump(t, f0, f1, dur, vol, hallK = 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.45); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(bus); if (hallK) { const h = ctx.createGain(); h.gain.value = hallK; g.connect(h); h.connect(send); } o.start(t); o.stop(t + dur + 0.02); }
  function shh(t, type, f, dur, vol, hallK = 0) { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(b); b.connect(g); g.connect(bus); if (hallK) { const h = ctx.createGain(); h.gain.value = hallK; g.connect(h); h.connect(send); } s.start(t, (step % 7) * 0.09); s.stop(t + dur + 0.02); }
  const drum = { kick: (t, v = 1) => { thump(t, 165, 44, 0.24, 0.95 * v); shh(t, "highpass", 2500, 0.018, 0.25 * v); }, snare: (t, v = 1) => { shh(t, "bandpass", 1900, 0.2, 0.75 * v, 0.35); thump(t, 230, 150, 0.12, 0.35 * v); }, hat: (t, v = 1) => shh(t, "highpass", 8000, 0.045, 0.16 * v), crash: (t) => { shh(t, "highpass", 4200, 1.7, 0.42, 0.3); }, war: (t, v = 1) => { thump(t, 120, 52, 0.55, 0.9 * v, 0.6); shh(t, "lowpass", 420, 0.16, 0.4 * v, 0.4); } };
  function play(t, s16) {
    const song = FORM[kind], name = song[part], P = PARTS[name === "a2" ? "a" : name], bar = Math.floor(s16 / 16), s = s16 % 16, up = (kind === "dragon" ? 2 : 0) + lift, L = len(), [root, chord] = P.chords[bar], last = bar === P.chords.length - 1, intro = name === "intro", big = name === "b" || name === "a2";
    if (s16 === 0) { drum.crash(t); hot && drum.war(t); } else if (s16 % 64 === 0) drum.crash(t);
    // choir: long chords, breathing in slowly
    if (s === 0) chord.forEach((n, i) => { note(t, hz(n + up), L * 16.4, 0.085, { spread: [-11, 0, 9], low: 620, high: big ? 1900 : 1300, open: L * 5, rise: 0.09, fall: 0.18, hallK: 0.75, shake: 7, side: (i - 1) * 0.5 }); if (big) note(t, hz(n + up + 12), L * 16.2, 0.03, { spread: [-8, 8], low: 900, high: 2400, open: L * 6, rise: 0.14, fall: 0.2, hallK: 0.9, shake: 9, side: (1 - i) * 0.6 }); });
    if (intro) { // war drums and a climbing bass
      if ([0, 3, 6, 8, 11, 14].includes(s)) drum.war(t, s === 0 ? 0.75 : 0.45); if (s % 8 === 0) note(t, hz(root + up), L * 7, 0.2, { spread: [-6, 6], low: 140, high: 700, open: 0.12, hallK: 0.2 }); if (last && s >= 8) drum.snare(t, 0.35 + (s - 8) * 0.08); if (bar >= 2 && s % 2 === 0) note(t, hz(chord[(s / 2) % 3] + 12 + up), L * 1.5, 0.05 + bar * 0.012, { low: 700, high: 3200, hallK: 0.5, side: s % 4 ? 0.4 : -0.4 }); return;
    }
    // drums: a marching beat, a gallop when the boss is nearly beaten, and a roll into the next part
    if (last && s >= 12) { drum.snare(t, 0.55 + (s - 12) * 0.14); drum.war(t, 0.6); } else { if (s % 4 === 0 || (hot && s % 2 === 0) || (big && (s === 7 || s === 14))) drum.kick(t, s % 4 ? 0.7 : 1); if (s === 4 || s === 12) drum.snare(t); if (s % 2 === 0 || hot) drum.hat(t, s % 4 === 2 ? 1.3 : 0.7); if (bar % 2 === 1 && (s === 10 || s === 11 || s === 14)) drum.war(t, 0.55); }
    // bass: da-dada, da-dada, like a horse
    if (s % 4 !== 1) note(t, hz(root + up + (s === 14 ? 12 : 0)), L * (s % 4 === 0 ? 1.7 : 0.85), 0.34, { spread: [-7, 7], low: 170, high: s % 4 ? 900 : 1500, open: 0.006, fall: 0.03, q: 3, hallK: 0 }); if (s % 8 === 0) thump(t, hz(root + up), hz(root + up) * 0.99, L * 6, 0.22);
    // fast strings run up and down the chord
    { const run = [0, 1, 2, 3, 2, 1, 2, 1], k = run[s % 8], n = (k === 3 ? chord[0] + 12 : chord[k]) + 12 + up; if (s % 2 === 0 || big) note(t, hz(n), L * 0.9, s % 4 === 0 ? 0.062 : 0.042, { spread: [-5, 5], low: 900, high: 3800, open: 0.005, fall: 0.03, hallK: 0.35, side: s % 4 < 2 ? -0.55 : 0.55 }); }
    // brass hits on the strong beats
    if ((s === 0 && bar % 2 === 0) || (big && s === 6 && bar % 4 !== 3)) chord.forEach((n) => note(t, hz(n + up - (big ? 0 : 12)), L * 2.6, 0.085, { spread: [-9, 0, 9], low: 350, high: 3400, open: 0.035, fall: 0.09, hallK: 0.45 }));
    for (const [b, x, d, n] of P.tune) if (b === bar && x === s) {
      const T = L * d * 0.96; note(t, hz(n + up - 12), T, 0.15, { spread: [-8, 0, 8], low: 520, high: 2900, open: 0.05, rise: 0.022, fall: 0.07, hallK: 0.5, shake: 8 }); // brass
      if (big || hot) { note(t, hz(n + up), T, 0.085, { spread: [-6, 6], low: 1500, high: 5200, open: 0.03, rise: 0.012, fall: 0.06, hallK: 0.4, echoK: 0.32, shake: 16, side: 0.12 }); note(t, hz(n + up), T, 0.035, { wave: "square", low: 1200, high: 4200, hallK: 0.3, echoK: 0.2, shake: 16, side: -0.12 }); }
    }
  }
  return {
    get on() { return on; }, get who() { return on ? kind : ""; },
    start(who = "king") { if (on && kind === who) return; on = true; kind = who; hot = false; lift = 0; step = part = 0; at = ctx.currentTime + 0.06; echo.delayTime.value = len() * 3; bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(1, ctx.currentTime); },
    stop() { if (!on) return; on = false; bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.22); },
    /** The boss is nearly beaten: double drums, and the next part jumps a step up. */
    heat(v) { hot = !!v; },
    tick(ahead = 0.25) {
      if (!on) return; if (at < ctx.currentTime - 0.4) at = ctx.currentTime + 0.05;
      while (at < ctx.currentTime + ahead) { play(at, step); at += len(); const P = FORM[kind][part]; if (++step >= PARTS[P === "a2" ? "a" : P].chords.length * 16) { step = 0; part = part + 1 >= FORM[kind].length ? 1 : part + 1; lift = hot ? 2 : 0; } }
    },
  };
}
