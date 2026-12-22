// Super Goalie rules: the shots, where the ball is at any moment, and what counts as a save. No drawing in here.
export const LEVELS = { easy: { label: "Easy", lives: 5, slow: 1.35, reach: 0.78, hint: 1 }, normal: { label: "Normal", lives: 4, slow: 1.06, reach: 0.64, hint: 0.7 }, hard: { label: "Hard", lives: 3, slow: 0.84, reach: 0.54, hint: 0.35 } };
export const TALL = 2.5, FAR = -19, R = 0.24, SHOTS = 6;
export const ROUNDS = ["Warm up", "Corners", "Curve balls", "Power shots", "Double trouble", "Golden round", "All stars"];
/** Shot number i of round n (from 0). w = half the width you can reach. Returns 1 or 2 balls. */
export function shots(n, i, level, rand, w, together = true) {
  const L = LEVELS[level], T = Math.max(0.62, 1.55 - n * 0.09) * L.slow, corner = n >= 1 ? 0.45 + rand() * 0.55 : rand() * 0.75, side = rand() < 0.5 ? -1 : 1, one = (sd, kind) => { const x = sd * corner * (w - 0.35), y = 0.35 + rand() * (TALL - 0.75), bend = kind === "curve" ? -sd * (1.6 + rand() * 1.8) : (rand() - 0.5) * 0.5; return { x, y, bend, hump: 0.4 + rand() * 1.1, T: T * (kind === "power" ? 0.92 : kind === "curve" ? 1.08 : 1), from: sd * -0.6 * rand() * 4, kind, u: 0 }; };
  let kind = "normal"; const any = n >= 6, p = rand(); if (n === 2 || (any && p < 0.25)) kind = "curve"; if ((n === 3 && i % 2) || (any && p > 0.25 && p < 0.45)) kind = "power"; if ((n === 5 && i % 2) || (n !== 0 && p > 0.92)) kind = "gold"; if (kind === "power") { const b = one(side, kind); b.x *= 0.6; return [b]; }
  if ((n === 4 && i % 2) || (any && p > 0.45 && p < 0.65)) { const a = one(-1, "normal"), b = one(1, "normal"); a.x = Math.min(a.x, -0.7); b.x = Math.max(b.x, 0.7); a.from = -2.5; b.from = 2.5; a.T = b.T = T * 1.12; if (!together) b.late = 0.62; return [a, b]; } return [one(side, kind)];
}
/** Where a ball is when it has flown a share u of its way (1 = on the goal line). */
export function where(b, u) { const k = 1 - u; return { x: b.from * k + b.x * u + b.bend * 4 * u * k * (u < 1 ? 1 : 0), y: R * k + b.y * u + b.hump * 4 * u * k * (u < 1 ? 1 : 0), z: FAR * k }; }
/** Your hands on the goal. h is in shoulder-widths; stepping to the side counts too. */
export const glove = (h, w) => ({ x: Math.max(-1, Math.min(1, h.x / 1.7)) * w, y: Math.max(0.12, Math.min(TALL, 1.32 + h.y * 0.8)) });
/** Did these gloves (and this chest) stop a ball at x, y? Returns null, "body", "save", "perfect", "catch" or "strong" (a power shot needs both hands). */
export function stop(b, gloves, chest, level) {
  const r = LEVELS[level].reach + R, d = gloves.map((g) => (g.seen ? Math.hypot(g.x - b.x, g.y - b.y) : 9)), best = Math.min(...d), both = Math.max(...d) < r * 1.25; if (b.kind === "power") return both ? "catch" : best < r ? "strong" : null; if (both) return "catch"; if (best < r * 0.45) return "perfect"; if (best < r) return "save"; if (chest != null && Math.abs(b.x - chest) < 0.5 && b.y < 1.75) return "body"; return null;
}
