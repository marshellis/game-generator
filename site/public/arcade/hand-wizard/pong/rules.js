// Ping Pong rules: how the ball flies, how a swing is read, what each rival can do, and who wins a point. No drawing in here.
// Sizes are metres, like a real table. You stand at +z, the rival at -z. Hands are in shoulder-widths, as kit/arms.js gives them.
export const HALF = 1.37, WIDE = 0.7625, TOP = 0.76, NET = 0.9125, R = 0.03, G = 7, STEP = 1 / 240, REACH_Z = 1.5, W = 1;
export const LEVELS = {
  easy: { label: "Easy", lives: 3, clock: 0.6, reach: 0.42, wide: 0.45, skill: -0.16, forgive: 9 },
  normal: { label: "Normal", lives: 3, clock: 0.76, reach: 0.33, wide: 0.66, skill: 0, forgive: 0.5 },
  hard: { label: "Hard", lives: 2, clock: 0.93, reach: 0.26, wide: 0.82, skill: 0.14, forgive: 0.25 },
};
/** pace, legs and brain go from 0 to 1. curl = side spin, chop = back spin, roll = top spin they like to use. */
export const RIVALS = [
  { name: "Pip", line: "just learning, like you", pace: 0.05, legs: 0.15, brain: 0.1, curl: 0, chop: 0, roll: 0 },
  { name: "Chef Basil", line: "chops the ball low", pace: 0.18, legs: 0.28, brain: 0.25, curl: 0, chop: 0.8, roll: 0 },
  { name: "Granny Spin", line: "her shots curve", pace: 0.26, legs: 0.36, brain: 0.4, curl: 1, chop: 0, roll: 0.2 },
  { name: "Captain Corner", line: "hits it corner to corner", pace: 0.4, legs: 0.46, brain: 0.5, curl: 0.6, chop: 0.1, roll: 0.4 },
  { name: "Ninja Kai", line: "fast feet, fast hands", pace: 0.58, legs: 0.68, brain: 0.58, curl: 0.2, chop: 0.1, roll: 0.6 },
  { name: "Yuki the Yeti", line: "every spin there is", pace: 0.6, legs: 0.7, brain: 0.7, curl: 0.8, chop: 0.5, roll: 0.5 },
  { name: "Robo 9000", line: "almost never misses", pace: 0.72, legs: 0.82, brain: 0.88, curl: 0.3, chop: 0.2, roll: 0.8 },
  { name: "King Smash", line: "the champion", pace: 0.92, legs: 0.94, brain: 0.9, curl: 0.6, chop: 0.3, roll: 1 },
];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** Rival number n. After the king they all come back, a bit better each time round. */
export function rival(n, level) {
  const q = RIVALS[n % RIVALS.length], more = LEVELS[level].skill + Math.floor(n / RIVALS.length) * 0.15, up = (v) => clamp(v + more, 0, 1.15);
  return { ...q, lap: Math.floor(n / RIVALS.length), pace: up(q.pace), legs: up(q.legs), brain: up(q.brain) };
}

// ---------- the ball ----------
export const ballAt = (x, y, z) => ({ x, y, z, vx: 0, vy: 0, vz: 0, top: 0, side: 0 });
const pull = (b) => G + b.top * 2.6;
/** Move one STEP. Returns "table", "net", "floor" or null. The same steps are used to look ahead, so a guess is always right. */
export function step(b) {
  const az = b.z, ay = b.y, dt = STEP; b.vx += b.side * 1.5 * dt; b.vy -= pull(b) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
  if (az * b.z <= 0 && az !== b.z && Math.abs(b.x) < WIDE + 0.15 && b.y < NET + R * 0.6 && b.y > TOP - 0.05) { b.z = Math.sign(az || -b.vz) * 0.03; b.vz *= -0.12; b.vx *= 0.3; b.vy = Math.min(b.vy, 0.3); b.top = b.side = 0; return "net"; }
  if (b.vy < 0 && ay >= TOP + R && b.y < TOP + R && Math.abs(b.x) < WIDE + R * 0.5 && Math.abs(b.z) < HALF + R * 0.5) { b.y = 2 * (TOP + R) - b.y; b.vy *= -(0.86 + b.top * 0.04); b.vz *= 1 + b.top * 0.12; b.vx += b.side * 0.35; return "table"; }
  if (b.y < R && b.vy < 0) { b.y = R; b.vy *= -0.6; b.vx *= 0.7; b.vz *= 0.7; return "floor"; }
  return null;
}
/** Look ahead: where will it reach the person on this side (1 = you, -1 = rival)? null if it never gets there properly. */
export function ahead(ball, who, bounces = 0) {
  const b = { ...ball }; let t = 0, n = bounces, land = null;
  while (t < 5) { const hit = step(b); t += STEP; if (hit === "net" || hit === "floor") return null; if (hit === "table") { if (Math.sign(b.z) === who) { if (++n > 1) return null; land = { x: b.x, z: b.z, t }; } } if (b.z * who >= REACH_Z) return n === 1 ? { x: b.x, y: b.y, t, land } : null; }
  return null;
}
/** Send the ball from where it is so it lands at x, z after about T seconds. */
function send(b, x, z, T, top, side) { Object.assign(b, { top, side }); b.vx = (x - b.x) / T - 0.75 * side * T; b.vz = (z - b.z) / T; b.vy = (TOP + R - b.y) / T + 0.5 * pull(b) * T; return b; }
/** A good shot to the other side: tries the wish first, then safer and safer versions, until the ball clears the net and can be reached. */
export function shot(from, who, { x = 0, deep = 0.7, T = 0.6, top = 0, side = 0 }, wide = 0.95) {
  const to = -who; for (let i = 0; i < 26; i++) { const k = Math.min(1, i / 16), z = to * clamp(deep + (i % 3) * 0.17, 0.5, 1.24), q = send(ballAt(from.x, from.y, from.z), x * (1 - k * 0.8), z, T * (1 + i * 0.055), top * (1 - k), side * (1 - k)), a = ahead(q, to); if (a && Math.abs(a.x) <= wide && a.y > TOP + 0.05 && a.y < 1.62) return { ball: q, at: a }; }
  const q = send(ballAt(from.x, from.y, from.z), 0, to * 0.95, 1.05, 0, 0); return { ball: q, at: ahead(q, to) };
}
/** A shot that goes wrong on purpose: "net" or "long". */
export function miss(from, who, how, x = 0) { const b = ballAt(from.x, from.y, from.z); if (how === "long") return send(b, x, -who * (HALF + 0.55), 0.62, 0, 0); const T = 0.3; b.vz = (-who * Math.abs(from.z)) / T; b.vx = (x * 0.5 - b.x) / T / 2; b.vy = (NET - 0.07 - b.y) / T + 0.5 * G * T; return b; }
/** A serve bounces on your own side first, then over the net. */
export function serve(from, who, { x = 0, T = 0.2, side = 0, top = 0 } = {}, wide = 0.95) {
  for (const s of [side, side / 2, 0]) for (let i = 0; i < 14; i++) for (const z of [0.8, 0.95, 0.65, 1.1]) {
    const t = T * (1 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.07), own = who * z, q = send(ballAt(from.x, from.y, from.z), from.x + (x - from.x) * 0.3, own, t, top, s), b = { ...q }; let hit = null, n = 0; while (!hit && n++ < 400) hit = step(b); if (hit !== "table") continue;
    const a = ahead(b, -who); if (a && Math.abs(a.x) <= wide && a.y > TOP + 0.04 && a.y < 1.6) return { ball: q, at: { ...a, t: a.t + n * STEP } };
  }
  return null;
}

// ---------- your swing ----------
/** Where your paddle is for a hand. Stepping sideways counts too. */
export const paddle = (h) => ({ x: clamp(h.x / 1.6, -1, 1) * W, y: clamp(1.13 + h.y * 0.34, 0.8, 1.66) });
/** Remembers the last moments of a hand: how fast it went, which way, and everywhere the paddle has been. Time is in seconds. */
export class Swing {
  constructor() { this.reset(); }
  reset() { this.log = []; }
  push(t, x, y, ext = 0.7) {
    const L = this.log, a = L.at(-1); if (a && t <= a.t) return; if (a && t - a.t > 0.5) L.length = 0; const p = { t, x, y, ext, vx: 0, vy: 0, v: 0 };
    let b = L.at(-1); for (let i = L.length - 2; i >= 0 && t - b.t < 0.045; i--) b = L[i]; // at least 45 ms apart, so a shaky camera isn't a swing
    if (b) { const g = Math.max(0.033, t - b.t); p.vx = (x - b.x) / g; p.vy = (y - b.y) / g; p.v = Math.hypot(p.vx, p.vy, Math.max(0, (ext - b.ext) / g) * 1.2); } L.push(p); while (L.length && t - L[0].t > 0.9) L.shift();
  }
  /** The fastest moment since a time. */
  best(since) { let m = null; for (const p of this.log) if (p.t >= since && (!m || p.v > m.v)) m = p; return m || { t: 0, v: 0, vx: 0, vy: 0 }; }
  /** How near the paddle came to a spot since a time, counting the way between two camera pictures. */
  near(x, y, since) { let m = 9, a = null; for (const p of this.log) { if (p.t < since) continue; const q = paddle(p), c = a || q, dx = q.x - c.x, dy = q.y - c.y, l = dx * dx + dy * dy, k = l ? clamp(((x - c.x) * dx + (y - c.y) * dy) / l, 0, 1) : 0; m = Math.min(m, Math.hypot(c.x + dx * k - x, c.y + dy * k - y)); a = q; } return m; }
}
export const HIGH = 1.28, SWING = 2.6, LATE = 0.08; // slower than this is just holding the paddle there; how long after the ball arrives we look at your swing
/** What did your swing do to a ball that arrived at (x, y) at time t0? Returns null when the paddle was not there. */
export function read(swing, x, y, t0, level, bigger = 1) {
  const L = LEVELS[level], far = swing.near(x, y, t0 - 0.26); if (far > L.reach * bigger + R) return null;
  const m = swing.best(t0 - 0.3), high = y > HIGH; if (m.v < SWING) return { kind: "block", power: 0, x: 0, top: 0, side: 0, timing: "", risk: 0 };
  const power = clamp((m.v - SWING) / 8.5, 0.08, 1), off = m.t - t0, timing = Math.abs(off + 0.02) < 0.085 ? "perfect" : off < 0 ? "early" : "late", up = clamp(m.vy / Math.max(4, m.v), -1, 1), top = up > 0.35 ? up : up < -0.35 && !high ? up * 0.9 : 0;
  const kind = high && power > 0.35 ? "smash" : top > 0 ? "topspin" : top < 0 ? "slice" : "drive", risk = kind === "drive" ? power - 0.45 - L.forgive * 0.6 - (timing === "perfect" ? 0.35 : 0) - Math.max(0, y - 1) : 0;
  return { kind, power, x: clamp(m.vx / 9, -1, 1) * 0.62, top: kind === "smash" ? 0.2 : top, side: Math.abs(m.vx) > 6 ? clamp(-m.vx / 16, -0.7, 0.7) : 0, timing, risk };
}
/** Turn that swing into a flying ball. */
export function answer(from, s, power = "") {
  if (power === "fire") return shot(from, 1, { x: s.x, deep: 1, T: 0.27, top: 0.5 }); if (power === "curve") { const to = s.x < 0 ? -1 : 1; return shot(from, 1, { x: to * 0.35, deep: 0.9, T: 0.5, top: 0.3, side: to * 1.7 }); }
  if (s.risk > 0) return { ball: miss(from, 1, "long", s.x), at: null, out: true };
  const T = s.kind === "block" ? 0.8 : s.kind === "slice" ? 0.78 : s.kind === "smash" ? 0.4 - s.power * 0.13 : 0.68 - s.power * 0.27 - (s.timing === "perfect" ? 0.04 : 0);
  return shot(from, 1, { x: s.x, deep: s.kind === "block" ? 0.7 : s.kind === "slice" ? 0.62 : 0.95, T, top: s.top, side: s.side });
}

// ---------- the rival ----------
/** Can they reach it, and what do they send back? at = where your shot arrives, rx = where they stand, q = your swing. */
export function reply(r, at, rx, q, rand, level, long = 0, trick = {}) {
  if (rand() < (trick.fool || 0)) return { reach: false, fooled: true };
  const walk = 1 + r.legs * 2.2, react = 0.28 - r.legs * 0.16, need = Math.abs(at.x - rx) - 0.2, can = Math.max(0, at.t - react - (trick.late || 0)) * walk, stretch = clamp(need / Math.max(0.05, can), 0, 2), hard = (q.kind === "smash" ? 0.4 : q.power * 0.16) + Math.abs(q.top) * 0.1 + Math.abs(q.side) * 0.1 + (q.timing === "perfect" ? 0.06 : 0);
  if (stretch > 1) return { reach: false }; const slip = clamp(0.13 - r.brain * 0.1 + hard * (0.95 - r.brain * 0.55) + Math.max(0, stretch - 0.5) * 0.3 + long * 0.01 + (trick.slip || 0), 0.02, 0.85); // long rallies make everybody tired
  if (rand() < slip) return { reach: true, wrong: rand() < 0.5 ? "net" : "long" };
  return { reach: true, plan: plan(r, rand, level, at.y > 1.12 && q.kind === "block") };
}
/** The shot a rival would like to play. easy = you gave them a soft high one. */
export function plan(r, rand, level, easy = false) {
  const wide = LEVELS[level].wide, edge = 0.25 + r.brain * 0.75, side = rand() < 0.5 ? -1 : 1, like = rand(); let top = 0, curl = 0; if (like < r.chop) top = -0.7; else if (like < r.chop + r.roll) top = 0.6; if (rand() < r.curl) curl = (rand() < 0.5 ? -1 : 1) * (0.5 + rand() * 0.6);
  return { x: side * rand() * edge * wide * 0.8, deep: 0.65 + rand() * 0.4, T: Math.max(0.4, 0.84 - r.pace * 0.36 - (easy ? 0.08 : 0) + rand() * 0.06) + (top < 0 ? 0.12 : 0), top, side: curl };
}
/** Who serves point number n (from 0)? Two each, and you start. */
export const server = (n) => (Math.floor(n / 2) % 2 ? -1 : 1);
export const TO = 7, CAP = 11;
/** 1 = you won the match, -1 = the rival did, 0 = play on. First to 7, two ahead, but 11 always wins. */
export const winner = (a, b) => (Math.max(a, b) >= CAP || (Math.max(a, b) >= TO && Math.abs(a - b) > 1) ? Math.sign(a - b) : 0);
