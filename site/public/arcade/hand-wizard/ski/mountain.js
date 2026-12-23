// Finger Ski: the mountains and the way skis move. Pure maths, tested in site/test/finger-ski.test.ts.
// s = metres down the run, x = metres to the side, h = height above the snow. The run is drawn along -z.
export const HALF = 11, EDGE = 17, G = 15; // half the groomed snow, where the forest stops you, how hard you fall
export const dice = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

export const RUNS = [
  { id: "bunny", name: "Bunny Hill", about: "Wide and friendly. Learn your moves.", len: 750, drop: 0.17, wind: 9, top: 15, help: 0.95, every: 34, danger: 0.25, par: 62, seed: 11, sky: [0x2f7fd8, 0x9fd4ff, 0xeaf7ff], sun: 0xfff2d8, snow: 0xf6fbff, shade: 0x9cc0ee, tree: 0x2f6f4a },
  { id: "pine", name: "Sunset Pines", about: "Faster, with logs, rocks and big ramps.", len: 1150, drop: 0.24, wind: 14, top: 19, help: 0.8, every: 28, danger: 0.6, par: 74, seed: 29, sky: [0x3b2f7a, 0xff8f6b, 0xffd9a0], sun: 0xffb070, snow: 0xffeadf, shade: 0xb08ad0, tree: 0x2a4f52 },
  { id: "thunder", name: "Avalanche Peak", about: "The mountain is chasing you!", len: 1500, drop: 0.32, wind: 17, top: 22, help: 0.7, every: 25, danger: 0.85, par: 88, seed: 47, sky: [0x0b1640, 0x3f5fae, 0xb9d3ff], sun: 0xcfe0ff, snow: 0xdfeaff, shade: 0x6f8fd6, tree: 0x1f3f55, chase: 15.2 },
];
export const PRACTICE = { id: "practice", name: "Practice", len: 4000, drop: 0.14, wind: 0, top: 11, help: 1, every: 0, danger: 0, par: 0, seed: 5, sky: RUNS[0].sky, sun: RUNS[0].sun, snow: RUNS[0].snow, shade: RUNS[0].shade, tree: RUNS[0].tree };

/** Middle of the run at s. It starts and ends straight. */
export function middle(run, s) { const k = smooth(40, 160, s) * (1 - smooth(run.len - 130, run.len - 40, s)); return k * run.wind * (Math.sin(s / 61 + run.seed) + 0.55 * Math.sin(s / 34 + run.seed * 2)); }
export const slant = (run, s) => (middle(run, s + 1) - middle(run, s - 1)) / 2;
/** Height of the snow. Rolls down the run, with banks at the sides and lumps in the forest. */
export function ground(run, s, x) {
  const u = Math.abs(x - middle(run, s)), flat = smooth(run.len - 20, run.len + 50, s); let y = -run.drop * (s - flat * Math.max(0, s - run.len) * 0.75) + Math.sin(s / 19 + run.seed) * 0.7 + Math.sin(s / 47) * 1.5;
  y += smooth(HALF - 1, EDGE + 8, u) * 5 + Math.max(0, u - EDGE) * 0.22; if (u > HALF) y += (Math.sin(x * 0.9 + s * 0.37) + Math.sin(s * 0.71 - x * 0.31)) * 0.28 * smooth(HALF, HALF + 5, u); return y;
}

/** What is on the run. There is always a way past everything, and nothing sits just after a ramp where you land. */
export function build(run) {
  const r = dice(run.seed * 7919), things = [], rr = (a, b) => a + (b - a) * r(); if (!run.every) return things; let side = r() < 0.5 ? -1 : 1, quiet = 0, n = 0;
  const put = (kind, s, u, more = {}) => things.push({ kind, s, u, x: middle(run, s) + u, ...more }), first = 70;
  for (let s = first; s < run.len - 60; s += run.every, n++) {
    if (n % 6 === 4) { const u = rr(-3, 3); put("ramp", s, u, { w: 3.1 }); for (let i = 0; i < 6; i++) put("star", s + 7 + i * 4.2, u, { h: 1.6 + 8 * ((i + 1) / 7) * (1 - (i + 1) / 7) * 1.1 }); quiet = s + run.top * 3.2; continue; }
    side = r() < 0.72 ? -side : side; const u = side * rr(2, n < 3 ? 3.5 : 6.6), w = run.danger < 0.4 ? 3.4 : 2.8; put("gate", s, u, { w, n: things.filter((q) => q.kind === "gate").length }); if (s < quiet) continue;
    const mid = s + run.every / 2; if (r() < run.danger) { const k = r(); if (k < 0.3) put("log", mid, rr(-2, 2), { w: 3.6 }); else if (k < 0.65) { put("rock", mid, u * -0.6 + rr(-1.5, 1.5), { w: 1 }); if (r() < 0.5) put("rock", mid + 2, u > 0 ? -8 : 8, { w: 1 }); } else put("tree", mid, u > 0 ? rr(-8, -3.5) : rr(3.5, 8), { w: 0.75 }); }
    else if (r() < 0.5) put("snowman", mid, rr(-5, 5), { w: 1 }); else for (let i = 0; i < 4; i++) put("star", mid - 5 + i * 3.4, u * 0.4, { h: 0.9 });
  }
  return things.sort((a, b) => a.s - b.s);
}

export const newSkier = () => ({ s: 0, x: 0, h: 0, vh: 0, v: 0, turn: 0, air: false, airT: 0, crash: 0, safe: 0, boost: 0, spin: 0, spinning: 0, spins: 0, edge: 0, side: 0, time: 0 });
export const TURN = 0.92; // the sharpest angle across the hill
/** One small step in time. go = { steer, crouch, plough, jump: 0..1, push: 0..1 }. Returns what happened, for sounds and points. */
export function ski(p, go, run, dt) {
  const did = []; p.time += dt; p.safe = Math.max(0, p.safe - dt); p.boost = Math.max(0, p.boost - dt * 0.55); if (p.crash > 0) { p.crash = Math.max(0, p.crash - dt); go = { steer: 0 }; }
  const u = p.x - middle(run, p.s), deep = !p.air && Math.abs(u) > HALF + 0.6; p.edge = deep ? 1 : 0;
  // turning: slower skis turn tighter, and a snowplough holds on best of all
  const want = (go.steer || 0) * TURN * (go.crouch ? 0.72 : 1), quick = p.air ? 1.2 : go.plough ? 11 : 9.5 - Math.min(2.5, p.v / 12); p.turn += (want - p.turn) * (1 - Math.exp(-dt * quick));
  if (go.push && !p.air && !p.crash) { p.boost = Math.min(1, p.boost + 0.34 * go.push + 0.08); p.v += 2.4 * go.push * clamp(1.5 - p.v / (run.top * 1.4), 0.15, 1); did.push("push"); }
  if (!p.air) { let top = run.top * (go.crouch ? 1.22 : 1) * (1 + p.boost * 0.24) * (1 - 0.34 * (1 - Math.cos(p.turn)) * 2); if (go.plough) top = Math.min(top, run.top * 0.38); if (deep) top = Math.min(top, run.top * 0.45); if (p.crash) top = 2.5; p.v += (top - p.v) * (1 - Math.exp(-dt * (p.v > top ? (go.plough || p.crash || deep ? 2.1 : 0.8) : 0.62))); }
  const ds = p.v * Math.cos(p.turn) * dt; p.side = p.v * Math.sin(p.turn); p.x += p.side * dt + slant(run, p.s) * run.help * ds; p.s += ds;
  const now = p.x - middle(run, p.s); if (Math.abs(now) > EDGE) { p.x -= Math.sign(now) * (Math.abs(now) - EDGE); if (Math.sign(p.turn) === Math.sign(now)) p.turn *= Math.exp(-dt * 6); }
  if (go.jump && !p.air && !p.crash) { launch(p, 4.6 + 3 * go.jump); did.push("jump"); }
  if (p.air) { p.airT += dt; p.vh -= G * dt; p.h += p.vh * dt; if (!p.spinning && Math.abs(go.steer || 0) > 0.55 && p.airT > 0.12 && timeLeft(p) > SPIN * 0.85) { p.spinning = Math.sign(go.steer); did.push("spin"); } if (p.spinning) { p.spin += dt / SPIN; if (p.spin >= 1) { p.spin = 0; p.spinning = 0; p.spins++; did.push("spun"); } }
    if (p.h <= 0 && p.vh < 0) { const messy = !!p.spinning && p.spin < 0.8; if (p.spinning && !messy) p.spins++; p.landed = { spins: p.spins, air: p.airT, messy }; Object.assign(p, { h: 0, vh: 0, air: false, spin: 0, spinning: 0, spins: 0, airT: 0 }); did.push("land"); } }
  return did;
}
export const SPIN = 0.62; // seconds for one whole turn in the air
const timeLeft = (p) => (p.vh + Math.sqrt(Math.max(0, p.vh * p.vh + 2 * G * p.h))) / G;
export function launch(p, up) { p.air = true; p.airT = 0; p.vh = up; p.h = Math.max(p.h, 0.02); p.spins = 0; p.spin = 0; p.spinning = 0; }
/** Does the skier, going from s0 to p.s, meet this thing? "hit", "over" (jumped it), "in" / "out" for gates, or null. */
export function meet(o, s0, p) {
  if (o.done || o.s > p.s || o.s <= s0) return null; const d = Math.abs(p.x - o.x);
  if (o.kind === "gate") return d < o.w ? "in" : "out"; if (o.kind === "ramp") return !p.air && d < o.w ? "hit" : null; if (o.kind === "star") return d < 1.7 && Math.abs(p.h + 0.9 - o.h) < 1.9 ? "hit" : null;
  if (d > o.w + 0.45) return null; return p.h > { log: 0.55, rock: 0.85, snowman: 1.8, tree: 5 }[o.kind] ? "over" : "hit";
}
