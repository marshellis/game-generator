// Every sound is made by the browser on the spot: no audio files.
import { bossSong } from "./bossmusic.js";
let ctx = null, out, sfx, music, noiseBuf, timer = 0, step = 0, nextAt = 0, mood = 0, muted = false;
try { muted = localStorage.getItem("hand-wizard:mute") === "1"; } catch {}
export const isMuted = () => muted;
export function toggleMute() { muted = !muted; try { localStorage.setItem("hand-wizard:mute", muted ? "1" : "0"); } catch {} if (out) out.gain.value = muted ? 0 : 0.8; return muted; }
export function wake() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = muted ? 0 : 0.8;
    const comp = ctx.createDynamicsCompressor(); out.connect(comp); comp.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.gain.value = 0.55; sfx.connect(out);
    music = ctx.createGain(); music.gain.value = 0.2; music.connect(out);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
}
export const quiet = (q) => { if (music) music.gain.setTargetAtTime(q ? 0.05 : 0.2, ctx.currentTime, 0.3); };
export function tone(f0, f1, len, vol = 0.3, type = "sine", at = 0, to = sfx) {
  if (!ctx) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g); g.connect(to); o.start(t); o.stop(t + len + 0.03);
}
export function hiss(f0, f1, len, vol = 0.3, at = 0, q = 1) {
  if (!ctx) return; const t = ctx.currentTime + at, s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; s.loop = true; b.type = "bandpass"; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(b); b.connect(g); g.connect(sfx); s.start(t, Math.random() * 0.5); s.stop(t + len);
}
export const play = {
  fire() { hiss(900, 260, 0.22, 0.35); tone(420, 130, 0.18, 0.16, "triangle"); },
  hit() { hiss(1600, 300, 0.12, 0.3); tone(190, 80, 0.12, 0.25, "square"); },
  die() { tone(520, 90, 0.35, 0.22, "sawtooth"); hiss(700, 150, 0.35, 0.35); tone(900, 1500, 0.12, 0.1, "sine", 0.08); },
  shieldUp() { tone(300, 620, 0.22, 0.16, "sine"); tone(450, 930, 0.25, 0.09, "sine", 0.03); },
  block() { tone(880, 660, 0.3, 0.25, "triangle"); tone(1320, 990, 0.35, 0.12, "sine"); hiss(3000, 1200, 0.1, 0.2); },
  reflect() { [660, 990, 1320].forEach((f, i) => tone(f, f * 1.3, 0.25, 0.22, "triangle", i * 0.05)); },
  crack() { hiss(2500, 500, 0.4, 0.5); tone(300, 70, 0.4, 0.3, "square"); },
  ice() { [1200, 1600, 2100, 2800].forEach((f, i) => tone(f, f * 0.7, 0.5, 0.12, "sine", i * 0.05)); hiss(6000, 1800, 0.7, 0.25); },
  meteor() { tone(900, 60, 0.95, 0.25, "sawtooth"); hiss(400, 1400, 0.9, 0.3); },
  bolt() { hiss(5000, 700, 0.35, 0.7); tone(1800, 90, 0.3, 0.3, "sawtooth"); tone(70, 35, 0.6, 0.5, "sine", 0.05); },
  web() { hiss(2600, 700, 0.16, 0.3); tone(900, 260, 0.13, 0.12, "sine"); },
  gun() { hiss(2200, 90, 0.42, 0.95, 0, 0.5); tone(210, 34, 0.38, 0.8, "sawtooth"); tone(1500, 120, 0.12, 0.3, "square"); },
  bullseye() { [1047, 1568].forEach((f, i) => tone(f, f, 0.3, 0.22, "triangle", i * 0.07)); },
  wind() { hiss(300, 1500, 1.1, 0.6, 0, 2); hiss(1500, 250, 1.2, 0.5, 1, 2); },
  charge() { tone(110, 700, 0.6, 0.25, "sawtooth"); tone(165, 1050, 0.6, 0.15, "sine"); },
  beam() { tone(95, 70, 1.8, 0.5, "sawtooth"); tone(380, 300, 1.8, 0.18, "square"); hiss(1200, 500, 1.8, 0.5); },
  blade() { hiss(5200, 900, 0.26, 0.5, 0, 3); tone(1900, 500, 0.24, 0.16, "triangle"); },
  punch() { hiss(300, 1600, 0.45, 0.6); tone(70, 190, 0.4, 0.5, "sawtooth"); },
  thud() { tone(150, 32, 0.42, 0.75, "sine"); hiss(1100, 120, 0.25, 0.6); },
  geyser() { tone(48, 120, 0.5, 0.5, "sawtooth"); hiss(200, 1800, 0.9, 0.6, 0.2); },
  stars() { [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tone(f, f * 1.2, 0.3, 0.12, "triangle", i * 0.05)); },
  swords() { [2200, 1700, 2500].forEach((f, i) => tone(f, f * 0.95, 0.5, 0.1, "triangle", i * 0.09)); hiss(6000, 2500, 0.4, 0.3); },
  hole() { tone(220, 32, 2.4, 0.5, "sawtooth"); tone(330, 40, 2.4, 0.3, "sine"); hiss(1800, 120, 2.4, 0.4, 0, 2); },
  rock() { [[82, 123, 165], [98, 147, 196], [110, 165, 220]].forEach((c, i) => c.forEach((f) => { tone(f, f, i > 1 ? 0.9 : 0.24, 0.24, "sawtooth", i * 0.24); tone(f * 2.01, f * 2, i > 1 ? 0.8 : 0.2, 0.08, "square", i * 0.24); })); },
  blizzard() { hiss(900, 3200, 1.6, 0.5, 0, 2); hiss(3000, 700, 2, 0.45, 1.5, 2); [2093, 2637, 3136].forEach((f, i) => tone(f, f * 0.8, 0.7, 0.07, "sine", i * 0.1)); },
  storm() { tone(58, 30, 1.7, 0.7, "sawtooth"); hiss(260, 70, 1.9, 0.7, 0, 0.6); },
  unlock() { [262, 392, 523, 659, 784, 1047].forEach((f, i) => { tone(f, f, 0.9 - i * 0.05, 0.2, "triangle", i * 0.11); tone(f * 2, f * 2, 0.5, 0.07, "sine", i * 0.11); }); },
  boom() { tone(120, 28, 1.1, 0.75, "sine"); hiss(900, 60, 1.2, 0.8, 0, 0.5); },
  hurt() { tone(220, 70, 0.32, 0.4, "sawtooth"); hiss(500, 120, 0.25, 0.4); },
  shot() { tone(240, 520, 0.3, 0.14, "sawtooth"); },
  ready() { [523, 784, 1047].forEach((f, i) => tone(f, f, 0.3, 0.16, "triangle", i * 0.08)); },
  pick() { [392, 523, 659, 784].forEach((f, i) => tone(f, f, 0.35, 0.18, "triangle", i * 0.07)); },
  wave() { [196, 294, 392].forEach((f, i) => tone(f, f, 0.7, 0.16, "sawtooth", i * 0.14)); },
  roar() { tone(110, 45, 1.3, 0.5, "sawtooth"); tone(83, 38, 1.4, 0.4, "square"); hiss(300, 90, 1.3, 0.6, 0, 0.7); },
  paddle(k = 0.5) { tone(760 + k * 260, 420, 0.06, 0.45 + k * 0.3, "triangle"); hiss(2600, 1200, 0.035, 0.3 + k * 0.4); if (k > 0.6) tone(170, 60, 0.14, k * 0.5, "sine"); },
  table() { tone(1250, 980, 0.045, 0.36, "triangle"); hiss(3800, 2400, 0.02, 0.18); },
  nope() { tone(200, 150, 0.2, 0.14, "square"); },
  evolve() { [294, 370, 440, 587, 740, 880, 1175].forEach((f, i) => { tone(f, f * 1.01, 1.1 - i * 0.09, 0.17, "sawtooth", i * 0.06); tone(f * 2, f * 2, 0.6, 0.08, "sine", i * 0.06 + 0.02); }); hiss(500, 7000, 0.7, 0.3); tone(90, 40, 0.8, 0.5, "sine", 0.42); },
  bossDown() { [[294, 370, 440], [330, 415, 494], [392, 494, 587], [440, 554, 659, 880]].forEach((c, i) => c.forEach((f) => tone(f, f, i > 2 ? 1.8 : 0.3, 0.14, "sawtooth", i * 0.2))); },
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.5, 0.2, "triangle", i * 0.14)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, f * 0.97, 0.6, 0.2, "triangle", i * 0.22)); },
};
// Music: a small minor-key loop that gets busier in a fight (mood 1) and heavier with a boss (mood 2).
const SONGS = { dark: [[57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67], [52, 56, 59, 64]], sky: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]], cup: [[62, 66, 69, 74], [67, 71, 74, 79], [69, 73, 76, 81], [67, 71, 74, 79]], club: [[60, 63, 67, 70], [56, 60, 63, 68], [58, 62, 65, 70], [55, 59, 62, 67]], dojo: [[57, 60, 64, 67], [55, 60, 62, 67], [52, 57, 60, 64], [55, 57, 62, 67]] };
let CH = SONGS.dark; export function song(name) { CH = SONGS[name] || SONGS.dark; }
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
let boss = null;
/** 0 = calm, 1 = fight, 2 = heavy. With a boss name ("king" or "dragon") its own final boss song takes over. */
export function setMood(m, who = null) { mood = m; if (!ctx) return; if (who) { if (!boss) { const loud = ctx.createGain(); loud.gain.value = 1.6; loud.connect(music); boss = bossSong(ctx, loud); } boss.start(who); } else if (boss?.on) { boss.stop(); nextAt = ctx.currentTime + 0.5; step = 0; } }
export const bossPlaying = () => boss?.who || "";
export const bossHeat = (hot) => boss?.heat(hot);
export function startMusic() {
  if (timer || !ctx) return; nextAt = ctx.currentTime + 0.1;
  timer = setInterval(() => {
    if (ctx.state !== "running") return; if (boss?.on) { boss.tick(); return; }
    if (nextAt < ctx.currentTime - 0.5) nextAt = ctx.currentTime + 0.05;
    while (nextAt < ctx.currentTime + 0.25) {
      const at = nextAt - ctx.currentTime, bar = Math.floor(step / 16) % 4, s = step % 16, c = CH[bar];
      if (s === 0) for (const n of c.slice(0, 3)) tone(hz(n), hz(n), 2.1, 0.13, "triangle", at, music);
      if (s % (mood ? 2 : 4) === 0) tone(hz(c[(s / 2) % 4 | 0] + 12), hz(c[(s / 2) % 4 | 0] + 12), 0.4, 0.2, "sine", at, music);
      if (mood && s % 4 === 0) tone(hz(c[0] - 24), hz(c[0] - 24), 0.32, 0.55, mood > 1 ? "sawtooth" : "triangle", at, music);
      if (mood && (s === 0 || s === 8 || (mood > 1 && s === 10))) tone(130, 40, 0.18, 0.9, "sine", at, music);
      nextAt += mood > 1 ? 0.118 : 0.135; step++;
    }
  }, 80);
}
// A running engine: call often with how fast (0 to 1.4), or null to switch it off.
let motor = null;
export function engine(speed) {
  if (!ctx) return; if (speed == null) { if (motor) { motor.g.gain.setTargetAtTime(0, ctx.currentTime, 0.1); const m = motor; motor = null; setTimeout(() => m.o.forEach((o) => o.stop()), 500); } return; }
  if (!motor) { const g = ctx.createGain(), f = ctx.createBiquadFilter(); g.gain.value = 0; f.type = "lowpass"; f.connect(g); g.connect(out); motor = { g, f, o: [["sawtooth", 1], ["square", 0.5]].map(([type, k]) => { const o = ctx.createOscillator(); o.type = type; o.k = k; o.connect(f); o.start(); return o; }) }; }
  const t = ctx.currentTime, hz = 48 + speed * 120; motor.o.forEach((o) => o.frequency.setTargetAtTime(hz * o.k, t, 0.06)); motor.f.frequency.setTargetAtTime(240 + speed * 700, t, 0.08); motor.g.gain.setTargetAtTime(0.035 + speed * 0.03, t, 0.1);
}
// Skis on snow: call often with how fast (0 to 1.3) and how hard you are turning, or null to switch it off.
let snow = null;
export function glide(speed, carve = 0) {
  if (!ctx) return; if (speed == null) { if (snow) { snow.g.gain.setTargetAtTime(0, ctx.currentTime, 0.1); const m = snow; snow = null; setTimeout(() => m.s.stop(), 600); } return; }
  if (!snow) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = "bandpass"; f.Q.value = 0.6; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(out); s.start(); snow = { s, f, g }; }
  const t = ctx.currentTime; snow.f.frequency.setTargetAtTime(500 + speed * 900 + carve * 1500, t, 0.07); snow.g.gain.setTargetAtTime(speed * (0.05 + carve * 0.13), t, 0.07);
}
