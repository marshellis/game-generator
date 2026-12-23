// Finger Ski: the mountains and the way skis move. Pure maths, tested in site/test/finger-ski.test.ts.
// s = metres down the run, x = metres to the side, h = height above the snow. The run is drawn along -z.
export const HALF = 11, EDGE = 17, G = 15; // half the groomed snow, where the forest stops you, how hard you fall
export const dice = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

export const RUNS = [
  { id: "bunny", name: "Bunny Hill", about: "Wide and friendly. Learn your moves.", len: 750, drop: 0.17, wind: 9, top: 15, help: 0.95, every: 34, danger: 0.25, par: 62, seed: 11, sky: [0x2f7fd8, 0x9fd4ff, 0xeaf7ff], sun: 0xfff2d8, snow: 0xf6fbff, shade: 0x9cc0ee, tree: 0x2f6f4a },
  { id: "pine", name: "Sunset Pines", about: "Faster, with logs, rocks and big ramps.", len: 1150, drop: 0.24, wind: 14, top: 19, help: 0.8, every: 28, danger: 0.6, par: 74, seed: 29, sky: [0x3b2f7a, 0xff8f6b, 0xffd9a0], sun: 0xffb070, snow: 0xffeadf, shade: 0xb08ad0, tree: 0x2a4f52 },
  { id: "thunder", name: "Avalanche Peak", about: "The mountain is chasing you!", len: 1500, drop: 0.32, wind: 17, top: 22, help: 0.7, every: 25, danger: 0.85, par: 88, seed: 47, sky: [0x0b1640, 0x3f5fae, 0xb9d3ff], sun: 0xcfe0ff, snow: 0xdfeaff, shade: 0x6f8fd6, tree: 0x1f3f55, chase: 15.2 },
  { id: "moguls", bumps: true, name: "Mogul Madness", about: "Weave through the bumps, or pop off them!", len: 880, drop: 0.27, wind: 3, top: 12.5, help: 1, every: 10, danger: 0, par: 80, seed: 83, sky: [0x1558c0, 0x7cc4ff, 0xe2f3ff], sun: 0xfff9f0, snow: 0xffffff, shade: 0x5f8ae0, tree: 0x2b6a50 },
  { id: "park", free: true, name: "Trick Park", about: "Kickers and rails. No clock, just tricks!", len: 1120, drop: 0.24, wind: 4, top: 18.5, help: 1, every: 72, danger: 0, par: 0, seed: 63, sky: [0x1f6fd0, 0x7fd0ff, 0xe4f6ff], sun: 0xfffaf0, snow: 0xfafdff, shade: 0xa4b8f0, tree: 0x2c7a5a },
  { id: "pipe", free: true, pipe: true, name: "Moonlight Pipe", about: "Ride up the walls and fly off the top.", len: 820, drop: 0.2, wind: 0, top: 17, help: 1, every: 24, danger: 0, par: 0, seed: 71, sky: [0x0a0c34, 0x4a2f8a, 0xb48ae0], sun: 0xd8d0ff, snow: 0xe6e2ff, shade: 0x7a6cd0, tree: 0x20385a },
];
export const PRACTICE = { id: "practice", name: "Practice", len: 4000, drop: 0.14, wind: 0, top: 11, help: 1, every: 0, danger: 0, par: 0, seed: 5, sky: RUNS[0].sky, sun: RUNS[0].sun, snow: RUNS[0].snow, shade: RUNS[0].shade, tree: RUNS[0].tree };

/** Middle of the run at s. It starts and ends straight. */
export function middle(run, s) { const k = smooth(40, 160, s) * (1 - smooth(run.len - 130, run.len - 40, s)); return k * run.wind * (Math.sin(s / 61 + run.seed) + 0.55 * Math.sin(s / 34 + run.seed * 2)); }
/** The halfpipe: flat in the middle, then a curved wall up to the lip. It opens at the top and closes at the bottom of the run. */
export const LIP = 10.6, WALL = 4.9; const cut = (run, s) => smooth(18, 60, s) * (1 - smooth(run.len - 70, run.len - 30, s));
export const wall = (run, s, u) => { const t = clamp((Math.abs(u) - 4.2) / 6.6, 0, 0.97); return run.pipe ? cut(run, s) * (WALL / 0.757) * (1 - Math.sqrt(1 - t * t)) : 0; };
/** Moguls: rows of round bumps, every other row shifted half a gap, so there is always a way through but never a straight one. */
export const ROW = 10, GAP = 6, BUMP = 0.85, FIRST = 70; const inBumps = (run, s) => s >= FIRST && s <= run.len - 50 && !(s > 290 && s < 385) && !(s > 595 && s < 690), KICKS = [320, 625];
const lump = (run, k, c) => c * GAP + (k & 1 ? GAP / 2 : 0) + Math.sin(k * 12.9 + c * 4.1 + run.seed) * 0.25;
export function bump(run, s, x) {
  if (!run.bumps) return 0; const k = Math.round((s - FIRST) / ROW), at = FIRST + k * ROW, ds = Math.abs(s - at) / 4.2; if (ds >= 1 || !inBumps(run, at)) return 0;
  const u = x - middle(run, s), cu = lump(run, k, Math.round((u - (k & 1 ? GAP / 2 : 0)) / GAP)), du = Math.abs(u - cu) / 2.7; return du >= 1 || Math.abs(cu) > 12.7 ? 0 : BUMP * (Math.cos((ds * Math.PI) / 2) * Math.cos((du * Math.PI) / 2)) ** 2;
}
export const slant = (run, s) => (middle(run, s + 1) - middle(run, s - 1)) / 2;
/** Height of the snow. Rolls down the run, with banks at the sides and lumps in the forest. */
export const ground = (run, s, x) => smoothGround(run, s, x) + bump(run, s, x);
/** The same without moguls: the camera rides on this, so it does not bob over every bump. */
export function smoothGround(run, s, x) {
  const u = Math.abs(x - middle(run, s)), flat = smooth(run.len - 20, run.len + 50, s); let y = -run.drop * (s - flat * Math.max(0, s - run.len) * 0.75) + Math.sin(s / 19 + run.seed) * 0.7 + Math.sin(s / 47) * 1.5;
  if (run.pipe) return y + wall(run, s, u) + Math.max(0, u - EDGE) * 0.1;
  y += smooth(HALF - 1, EDGE + 8, u) * 5 + Math.max(0, u - EDGE) * 0.22; if (u > HALF) y += (Math.sin(x * 0.9 + s * 0.37) + Math.sin(s * 0.71 - x * 0.31)) * 0.28 * smooth(HALF, HALF + 5, u); return y;
}

/** What is on the run. There is always a way past everything, and nothing sits just after a ramp where you land. */
export function build(run) {
  const r = dice(run.seed * 7919), things = [], rr = (a, b) => a + (b - a) * r(); if (!run.every) return things; let side = r() < 0.5 ? -1 : 1, quiet = 0, n = 0; if (run.free) return freestyle(run, r, rr); if (run.bumps) return moguls(run, r);
  const put = (kind, s, u, more = {}) => things.push({ kind, s, u, x: middle(run, s) + u, ...more }), first = 70;
  for (let s = first; s < run.len - 60; s += run.every, n++) {
    if (n % 6 === 4) { const u = rr(-3, 3); put("ramp", s, u, { w: 3.1 }); for (let i = 0; i < 6; i++) put("star", s + 7 + i * 4.2, u, { h: 1.6 + 8 * ((i + 1) / 7) * (1 - (i + 1) / 7) * 1.1 }); quiet = s + run.top * 3.2; continue; }
    side = r() < 0.72 ? -side : side; const u = side * rr(2, n < 3 ? 3.5 : 6.6), w = run.danger < 0.4 ? 3.4 : 2.8; put("gate", s, u, { w, n: things.filter((q) => q.kind === "gate").length }); if (s < quiet) continue;
    const mid = s + run.every / 2; if (r() < run.danger) { const k = r(); if (k < 0.3) put("log", mid, rr(-2, 2), { w: 3.6 }); else if (k < 0.65) { put("rock", mid, u * -0.6 + rr(-1.5, 1.5), { w: 1 }); if (r() < 0.5) put("rock", mid + 2, u > 0 ? -8 : 8, { w: 1 }); } else put("tree", mid, u > 0 ? rr(-8, -3.5) : rr(3.5, 8), { w: 0.75 }); }
    else if (r() < 0.5) put("snowman", mid, rr(-5, 5), { w: 1 }); else for (let i = 0; i < 4; i++) put("star", mid - 5 + i * 3.4, u * 0.4, { h: 0.9 });
  }
  return things.sort((a, b) => a.s - b.s);
}

/** A row of moguls is one thing to get past. Stars mark the line that weaves between the bumps. */
function moguls(run, r) {
  const T = [], put = (kind, s, u, more = {}) => T.push({ kind, s, u, x: middle(run, s) + u, ...more }); let gap = 1, way = 1; // gaps sit 3 metres apart, on odd places in one row and even places in the next
  for (let k = 0, s = FIRST; s <= run.len - 50; k++, s += ROW) { if (!inBumps(run, s)) { gap = k & 1 ? 1 : 0; continue; }
    if (((gap & 1) === 1) === ((k & 1) === 1)) gap += 1; put("row", s, 0, { w: 1.85, gap: gap * 3, at: [-2, -1, 0, 1, 2].map((c) => lump(run, k, c)).filter((c) => Math.abs(c) < 12.7) }); put("star", s, gap * 3, { h: 0.9 });
    if (r() < 0.75) way = -way; if (Math.abs(gap + way) > 2) way = -way; gap += way; }
  for (const s of KICKS) kicker(run, put, s, 0, 1.5); return T.sort((a, b) => a.s - b.s);
}
/** A jump with stars along the way you fly. */
function kicker(run, put, s, u, size) { const up = lift(run.top, size), h0 = TIP * size, air = (up + Math.sqrt(up * up + 2 * G * h0)) / G; put("ramp", s, u, { w: 3.1 * size, size }); for (let k = 1; k < 7; k++) { const t = (air * k) / 7; put("star", s + run.top * t, u, { h: 0.9 + h0 + up * t - (G / 2) * t * t }); } }

/** The trick park and the halfpipe. Every feature is wide, and there is always room to land before the next one. */
function freestyle(run, r, rr) {
  const T = [], put = (kind, s, u, more = {}) => T.push({ kind, s, u, x: middle(run, s) + u, ...more });
  if (run.pipe) { let e = 1; for (let s = 84; s < run.len - 90; s += run.every, e = -e) for (const [d, h] of [[0, 2.2], [4, 3.2], [8, 3.4]]) put("star", s + d, e * (LIP - 0.7), { h }); return T; }
  const PLAN = ["kick", "rails", "kick2", "rail", "kick3", "rails", "kick2", "long", "kick3"]; let i = 0;
  for (let s = 75; s < run.len - 85; s += run.every, i++) { const what = PLAN[i % PLAN.length];
    if (what.startsWith("kick")) kicker(run, put, s, rr(-2, 2), { kick: 1, kick2: 1.3, kick3: 1.65 }[what]);
    else for (const u of what === "rails" ? [-5, 5] : [rr(-2, 2)]) { put("rail", s, u, { w: 1.7, long: what === "long" ? 30 : 18 }); for (let k = 1; k < 4; k++) put("star", s + k * 5, u, { h: 1.9 }); }
  }
  return T.sort((a, b) => a.s - b.s);
}
export const TIP = 1.4, RUNUP = 5.2; // how high and how long a ramp is (times its size)
/** How fast a ramp throws you up. */
export const lift = (v, size = 1) => 6 + v * 0.14 + (size - 1) * 6.2;

export const newSkier = () => ({ s: 0, x: 0, h: 0, vh: 0, v: 0, turn: 0, air: false, airT: 0, crash: 0, safe: 0, boost: 0, trick: null, done: [], grab: 0, grabs: 0, eagle: 0, open: true, flick: 0, daffy: 0, daffies: 0, truck: 0, lays: 0, hop: false, grace: 0, lip: 0, rail: null, bal: 0, railT: 0, edge: 0, side: 0, time: 0 });
export const TURN = 0.92; // the sharpest angle across the hill
/** One small step in time. go = { steer, crouch, plough, jump: 0..1, push: 0..1 }. Returns what happened, for sounds and points. */
export function ski(p, go, run, dt) {
  const did = []; p.time += dt; p.safe = Math.max(0, p.safe - dt); p.boost = Math.max(0, p.boost - dt * 0.55); p.grace = Math.max(0, p.grace - dt); if (p.rail) return grind(p, go, dt, did); if (p.crash > 0) { p.crash = Math.max(0, p.crash - dt); go = { steer: 0 }; }
  const u = p.x - middle(run, p.s), deep = !p.air && Math.abs(u) > HALF + 0.6; p.edge = deep ? 1 : 0;
  // turning: slower skis turn tighter, and a snowplough holds on best of all
  const want = (go.steer || 0) * TURN * (go.crouch ? 0.72 : 1), quick = p.hop ? 6 : p.air ? 1.2 : go.plough ? 11 : 9.5 - Math.min(2.5, p.v / 12); p.turn += (want - p.turn) * (1 - Math.exp(-dt * quick));
  if (go.push && !p.air && !p.crash) { p.boost = Math.min(1, p.boost + 0.34 * go.push + 0.08); p.v += 2.4 * go.push * clamp(1.5 - p.v / (run.top * 1.4), 0.15, 1); did.push("push"); }
  if (!p.air) { let top = run.top * (go.crouch ? 1.22 : 1) * (1 + p.boost * 0.24) * (1 - 0.34 * (1 - Math.cos(p.turn)) * 2); if (go.plough) top = Math.min(top, run.top * 0.38); if (deep) top = Math.min(top, run.top * 0.45); if (p.crash) top = 2.5; p.v += (top - p.v) * (1 - Math.exp(-dt * (p.v > top ? (go.plough || p.crash || deep ? 2.1 : 0.8) : 0.62))); }
  const ds = p.v * Math.cos(p.turn) * dt; p.side = p.lip ? -p.lip * 0.9 : p.v * Math.sin(p.turn); if (run.pipe && !p.air) { const u0 = p.x - middle(run, p.s); p.side -= ((wall(run, p.s, u0 + 0.3) - wall(run, p.s, u0 - 0.3)) / 0.6) * 2.4; } /* walls pull you back down */ p.x += p.side * dt + slant(run, p.s) * run.help * ds; p.s += ds;
  const now = p.x - middle(run, p.s);
  if (run.pipe && Math.abs(now) >= LIP) { const e = Math.sign(now); p.x = middle(run, p.s) + e * LIP; if (!p.air && !p.crash && p.side * e > 1.2 && cut(run, p.s) > 0.8) { launch(p, 6.6 + Math.min(4.6, p.side * e * 0.55), go); p.lip = e; did.push("lip"); } }
  if (Math.abs(now) > EDGE) { p.x -= Math.sign(now) * (Math.abs(now) - EDGE); if (Math.sign(p.turn) === Math.sign(now)) p.turn *= Math.exp(-dt * 6); }
  if (go.jump && !p.air && !p.crash) { const pop = bump(run, p.s, p.x) > 0.25; launch(p, pop ? 8.6 + 2.4 * go.jump : 4.6 + 3 * go.jump, go); did.push(pop ? "pop" : "jump"); } // snapping straight on top of a mogul throws you high
  if (p.air) { p.airT += dt; p.vh -= G * dt; p.h += p.vh * dt; tricks(p, go, dt, did);
    if (p.h <= 0 && p.vh < 0) { const t = p.trick, messy = !!t && t.k < 0.8; if (t && !messy) finished(p, t); p.landed = { ...sum(p), spins: p.done.length, air: p.airT, messy, bail: messy && t.kind !== "spin", lip: p.lip }; if (p.lip) p.turn = -p.lip * 0.5; Object.assign(p, { h: 0, vh: 0, airT: 0 }, GROUNDED(), { grace: 0.3 }); if (p.landed.bail) { p.crash = 0.9; p.safe = 2.4; } did.push("land"); } }
  return did;
}
const GROUNDED = () => ({ air: false, trick: null, done: [], grab: 0, grabs: 0, eagle: 0, daffy: 0, daffies: 0, truck: 0, lays: 0, hop: false, lip: 0, rail: null, flick: 0 });
export const fall = (p) => Object.assign(p, { h: 0, vh: 0 }, GROUNDED());

// ---------- tricks ----------
export const SPIN = 0.62, TIME = { spin: SPIN, back: 0.8, front: 0.8, cork: 0.86, misty: 0.9, loop: 0.82 }; // seconds for one whole turn
const timeLeft = (p) => (p.vh + Math.sqrt(Math.max(0, p.vh * p.vh + 2 * G * p.h))) / G;
const finished = (p, t) => { p.done.push(t.kind); if (t.lay > 0.12) p.lays++; };
const ADD = { spin: ["cork", "misty", "loop"], back: ["cork", "front", "misty"], front: ["misty"], cork: ["misty"] }; // what a trick can turn into when you add a second move just after the first
/** In the air: lean = spin, bend = backflip, bend and lean = cork, spread and lean = Lincoln loop, spread = spread eagle, pole flick = grab.
 *  A pole flick first changes the flip: then bend = front flip, then bend and lean = misty. Two flicks = truck driver, a flick while spread = daffy.
 *  Spreading in the middle of a backflip makes it a layout. Keep holding to go round again. */
function tricks(p, go, dt, did) {
  if (p.hop) return; const lean = Math.abs(go.steer || 0) > 0.5 ? Math.sign(go.steer) : 0; if (!go.crouch) p.open = true; const bend = go.crouch && p.open; // a crouch you brought from the ground is not a flip: open first
  p.flick = Math.max(0, p.flick - dt); if (go.push) { p.flick = 0.45; if (!bend) { did.push("grab"); if (go.plough && !p.trick) { p.daffy = 0.75; p.daffies++; p.eagle = 0; } else { if (p.grab > 0 && !p.truck) p.truck = 1; else p.grabs++; p.grab = 0.9; } } } p.grab = Math.max(0, p.grab - dt); p.daffy = Math.max(0, p.daffy - dt);
  const flicked = p.flick > 0 && !p.daffies, kind = bend ? (lean ? (flicked ? "misty" : "cork") : flicked ? "front" : "back") : lean ? (go.plough ? "loop" : "spin") : null; let t = p.trick;
  const used = (k) => { if ((k === "front" || k === "misty") && p.grabs) { p.grabs--; p.grab = 0; } if (k === "loop") p.eagle = 0; }; // the flick or spread was the start of this trick, not one of its own
  if (t && t.k < 0.42 && kind) { const next = t.kind === "front" && kind === "cork" ? "misty" : kind; if (ADD[t.kind]?.includes(next)) { used(next); t.kind = next; t.dir = lean || t.dir; } }
  if (!t && kind && p.airT > 0.08 && timeLeft(p) > TIME[kind] * 0.5) { used(kind); t = p.trick = { kind, dir: lean || 1, k: 0, lay: 0 }; did.push("spin"); }
  if (t) { if (t.kind === "back" && go.plough) t.lay += dt; const need = (1 - t.k) / Math.max(0.05, timeLeft(p)); t.k += dt * clamp(need, 1 / TIME[t.kind], 1.3 / TIME[t.kind]); if (t.k >= 1) { finished(p, t); p.trick = null; did.push("spun"); } }
  else if (go.plough && !p.lays && !p.daffies && !p.done.includes("loop")) p.eagle += dt;
}
const WORTH = { spin: 300, back: 500, front: 550, cork: 800, loop: 700, misty: 950 }, TIMES = ["", "", "Double ", "Triple ", "Quad "];
/** Name and points of everything done in one jump. */
export function sum({ done, grabs, eagle, daffies = 0, truck = 0, lays = 0 }) {
  const n = {}; for (const k of done) n[k] = (n[k] || 0) + 1; const names = [], big = (k) => TIMES[Math.min(4, n[k])]; let points = 0;
  if (n.cork) names.push("Cork " + n.cork * 360); if (n.misty) names.push(big("misty") + "Misty"); if (n.loop) names.push(big("loop") + "Lincoln loop"); if (n.back) names.push(big("back") + (lays ? "Layout backflip" : "Backflip")); points += lays * 300; if (n.front) names.push(big("front") + "Front flip"); if (n.spin) names.push(n.spin * 360 + " spin"); for (const k in n) points += WORTH[k] * n[k] * (1 + (n[k] - 1) * 0.5);
  if (eagle > 0.22) { names.push("Spread eagle"); points += 200 + Math.round(eagle * 20) * 10; } if (daffies) { names.push("Daffy"); points += 350; } if (truck) { names.push("Truck driver"); points += 450; } else if (grabs) { names.push("Grab"); points += 200; } if (names.length > 1) points *= 1 + (names.length - 1) * 0.25;
  return { name: names.join(" + "), points: Math.round(points / 10) * 10 };
}
export function launch(p, up, go = {}) { Object.assign(p, GROUNDED(), { air: true, airT: 0, vh: up, h: Math.max(p.h, 0.02), open: !go.crouch }); }

/** Hit a mogul standing up: it bounces you and slows you down. Too small for a trick. */
export function bounce(p) { launch(p, 3.1); p.hop = true; p.v *= 0.86; }

/** Sliding along a rail: you wobble, so lean the other way to stay on. Snap your fingers to jump off. */
export const RAIL = 0.72;
export function board(p, o) { fall(p); Object.assign(p, { rail: o, bal: 0, railT: 0, h: RAIL, x: o.x, turn: 0 }); }
function grind(p, go, dt, did) {
  p.railT += dt; p.v += (Math.max(12, p.v * 0.97) - p.v) * dt; p.s += p.v * dt; p.x = p.rail.x; p.side = 0; p.bal += (p.bal * 1.1 + Math.sin(p.railT * 2.3 + p.rail.s) * 0.4 + (go.steer || 0) * 2.2) * dt;
  const off = p.s >= p.rail.s + p.rail.long, slip = Math.abs(p.bal) > 1; if (go.jump || off || slip) { p.slid = { time: p.railT, slip, jump: !!go.jump }; launch(p, slip ? 2 : go.jump ? 6.5 + 2.5 * go.jump : 5.4, go); p.h = RAIL; did.push("rail"); } return did;
}
/** Does the skier, going from s0 to p.s, meet this thing? "hit", "over" (jumped it), "in" / "out" for gates, "in" = went round for a row of moguls, or null. */
export function meet(o, s0, p) {
  if (o.done || o.s > p.s || o.s <= s0) return null; const d = Math.abs(p.x - o.x);
  if (o.kind === "row") return p.air || p.crash || p.grace ? "over" : Math.min(...o.at.map((c) => Math.abs(p.x - o.x - c))) < o.w ? "hit" : "in";
  if (o.kind === "gate") return d < o.w ? "in" : "out"; if (o.kind === "ramp") return !p.air && d < o.w ? "hit" : null; if (o.kind === "rail") return !p.rail && d < o.w && p.h < 2.4 ? "hit" : null; if (o.kind === "star") return d < 1.7 && Math.abs(p.h + 0.9 - o.h) < 1.9 ? "hit" : null;
  if (d > o.w + 0.45) return null; return p.h > { log: 0.55, rock: 0.85, snowman: 1.8, tree: 5 }[o.kind] ? "over" : "hit";
}
