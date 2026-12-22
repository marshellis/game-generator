// Dragon Wings rules: reading your arms as wings, flying, and laying out the sky. No drawing in here.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const LEVELS = { easy: { label: "Easy", ring: 4.6, pull: 0.9, drain: 0.036, v0: 21, v1: 30 }, normal: { label: "Normal", ring: 3.8, pull: 0.4, drain: 0.05, v0: 24, v1: 38 }, hard: { label: "Hard", ring: 3.1, pull: 0, drain: 0.066, v0: 28, v1: 46 } };
export const WIDE = 15, LOW = 2.5, HIGH = 25, SIDE = 13, LIFT = 9, SINK = -2.4, DIVE = -12;
/** Arms to wings. Tilt = turn, a quick push down of both hands = flap, arms by your sides = dive, hands together in front = fire. */
export class Wings {
  constructor() { this.reset(); }
  reset() { this.bank = 0; this.flaps = 0; this.dive = false; this.fire = false; this.trail = []; this.flapAt = -9999; this.left = this.right = 0; }
  push([l, r], t) {
    if (!l.seen || !r.seen) { this.bank *= 0.8; this.fire = this.dive = false; this.trail = []; return; }
    const span = Math.abs(r.x - l.x), apart = Math.hypot(r.x - l.x, r.y - l.y), avg = (l.y + r.y) / 2; this.left = clamp((l.y + 0.1) / 1.5, -1, 1); this.right = clamp((r.y + 0.1) / 1.5, -1, 1);
    this.fire = apart < 0.62 && avg > -1.1; const k = span > 0.9 ? clamp((l.y - r.y) / Math.max(1.2, span) / 0.62, -1, 1) : 0, soft = Math.abs(k) < 0.12 ? 0 : (Math.abs(k) - 0.12) / 0.88 * Math.sign(k); this.bank += (soft - this.bank) * 0.5;
    this.trail.push({ l: l.y, r: r.y, t }); this.trail = this.trail.filter((q) => t - q.t < 480); const topL = Math.max(...this.trail.map((q) => q.l)), topR = Math.max(...this.trail.map((q) => q.r)); if (t - this.flapAt > 330 && topL - l.y > 0.55 && topR - r.y > 0.55 && !this.fire) { this.flaps++; this.flapAt = t; this.trail = [{ l: l.y, r: r.y, t }]; }
    this.dive = avg < -1.15 && span < 1.9 && !this.fire && t - this.flapAt > 550;
  }
}
/** One step of flying. c = { bank, dive }, flap = true on the moment of a flap. */
export function fly(p, c, flap, dt) {
  p.vx += (c.bank * SIDE - p.vx) * (1 - Math.exp(-dt * 4)); if (flap) p.vy = Math.max(p.vy, 0) * 0.35 + LIFT; const want = c.dive ? DIVE : SINK; p.vy += (want - p.vy) * (1 - Math.exp(-dt * (c.dive ? 3 : 1.25))); p.x += p.vx * dt; p.y += p.vy * dt;
  if (p.x < -WIDE || p.x > WIDE) { p.x = clamp(p.x, -WIDE, WIDE); p.vx = 0; } if (p.y < LOW) { p.y = LOW; p.vy = Math.max(0, p.vy); } if (p.y > HIGH) { p.y = HIGH; p.vy = Math.min(0, p.vy); }
}
export const speedAt = (d, L) => L.v0 + (L.v1 - L.v0) * (1 - Math.exp(-d / 2600));
/** The next ring after `a`, always close enough to reach at the speed you will be going, plus what is near the way there. */
export function next(a, level, rand) {
  const L = LEVELS[level], v = speedAt(a.d, L), gap = v * (level === "hard" ? 1.9 : 2.3) + rand() * 14, time = gap / v, dx = (rand() * 2 - 1) * Math.min(13, SIDE * time * 0.42), up = rand() < 0.5, dy = up ? rand() * Math.min(6, time * 2.4) : -rand() * Math.min(9, time * 3.2), ring = { d: a.d + gap, x: clamp(a.x + dx, -WIDE + 3, WIDE - 3), y: clamp(a.y + dy, LOW + 5, HIGH - 4) }, things = [];
  const n = a.d > 260 ? 1 + Math.floor(rand() * (level === "easy" ? 1.6 : 3)) : 0; for (let i = 0; i < n; i++) { const k = 0.25 + rand() * 0.55, px = a.x + (ring.x - a.x) * k, py = a.y + (ring.y - a.y) * k, r = 2 + rand() * 1.6, side = px > 0 ? -1 : 1, x = px + side * (r + 5.2 + rand() * 6); if (Math.abs(x) < WIDE + 3) things.push({ kind: "rock", d: a.d + gap * k, x, y: py + (rand() * 6 - 3), r }); }
  if (a.d > 420 && rand() < 0.5) things.push({ kind: "bat", d: a.d + gap * 0.62, x: a.x + (ring.x - a.x) * 0.62, y: a.y + (ring.y - a.y) * 0.62 + 0.6, r: 1.7, phase: rand() * 7 }); return { ring, things };
}
