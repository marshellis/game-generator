// The race tracks and how the cars drive. No drawing in here, so it can be tested.
export const HALF = 8, WALL = 11.5, STEP = 2, LAPS = 3;
export const LEVELS = { easy: { label: "Easy", rivals: 0.84, help: 0.9, top: 32 }, normal: { label: "Normal", rivals: 0.93, help: 0.8, top: 37 }, hard: { label: "Hard", rivals: 1, help: 0.68, top: 42 } };
export const TRACKS = [
  { id: "coast", name: "Sunny Coast", hills: 5, pts: [[0, 0], [0, -120], [40, -210], [130, -230], [200, -170], [190, -80], [250, -10], [230, 90], [140, 130], [50, 100]] },
  { id: "neon", name: "Neon City", hills: 2, pts: [[0, 0], [0, -150], [-60, -230], [-160, -230], [-210, -150], [-160, -70], [-220, 10], [-180, 100], [-80, 120], [-10, 80]] },
  { id: "canyon", name: "Red Canyon", hills: 9, pts: [[0, 0], [10, -110], [90, -170], [110, -270], [220, -300], [290, -220], [240, -120], [300, -30], [250, 70], [140, 60], [70, 120], [10, 80]] },
];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** Turn a handful of points into a smooth closed road: evenly spaced samples of { x, z, y, a (heading), k (how hard it bends, plus = right) }. */
export function makeRoad(t) {
  const P = t.pts, n = P.length, fine = []; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((k) => P[(i + k + n) % n]); for (let j = 0; j < 40; j++) { const u = j / 40, f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3); fine.push([f(0), f(1)]); } }
  let pts = fine; for (let r = 0; r < 60; r++) pts = pts.map((p, i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length]; return [(a[0] + b[0] + 2 * p[0]) / 4, (a[1] + b[1] + 2 * p[1]) / 4]; });
  const at = [0]; for (let i = 1; i <= pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i % pts.length][0] - pts[i - 1][0], pts[i % pts.length][1] - pts[i - 1][1])); const len = at[at.length - 1], N = Math.round(len / STEP), s = []; let j = 0;
  for (let i = 0; i < N; i++) { const d = (i / N) * len; while (at[j + 1] < d) j++; const u = (d - at[j]) / (at[j + 1] - at[j]), a = pts[j], b = pts[(j + 1) % pts.length]; s.push({ x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, y: t.hills * (Math.sin((i / N) * 12.566) * 0.6 + Math.sin((i / N) * 18.85 + 1) * 0.4) }); }
  const y0 = s[0].y; s.forEach((p, i) => { const a = s[(i - 1 + N) % N], b = s[(i + 1) % N]; p.a = Math.atan2(b.x - a.x, -(b.z - a.z)); p.y -= y0; }); s.forEach((p, i) => { let k = 0; for (let q = -3; q <= 3; q++) k += wrap(s[(i + q + 1 + N) % N].a - s[(i + q + N) % N].a); p.k = k / 7 / (len / N); });
  return { ...t, len, step: len / N, s };
}
/** The road at distance d, x metres right of the middle. */
export function onRoad(R, d, x = 0) { const N = R.s.length, f = (((d % R.len) + R.len) % R.len) / R.step, i = Math.floor(f) % N, u = f - Math.floor(f), p = R.s[i], q = R.s[(i + 1) % N], a = p.a + wrap(q.a - p.a) * u; return { x: p.x + (q.x - p.x) * u + Math.cos(a) * x, z: p.z + (q.z - p.z) * u + Math.sin(a) * x, y: p.y + (q.y - p.y) * u, a, k: p.k + (q.k - p.k) * u, up: (q.y - p.y) / R.step }; }

export const newCar = (d, x, o = {}) => ({ d, x, h: 0, v: 0, steer: 0, boost: 0, bump: 0, off: false, ...o });
/** Drive for dt seconds. steer: -1 to 1. help: how much the car follows the road by itself (1 = all of it). Returns "wall" when it scrapes one. */
export function drive(R, c, steer, dt, { top, help }) {
  const r = onRoad(R, c.d); c.steer += (steer - c.steer) * (1 - Math.exp(-dt * 9)); c.off = Math.abs(c.x) > HALF; c.boost = Math.max(0, c.boost - dt); const max = top * (c.boost > 0 ? 1.4 : 1) * (c.off ? 0.55 : 1); c.v += (max - c.v) * (1 - Math.exp(-dt * (c.v > max ? 2.2 : c.boost > 0 ? 2.5 : 0.75)));
  c.h += (c.steer * 1.15 - r.k * c.v * (1 - help)) * dt; if (Math.abs(steer) < 0.1) c.h *= Math.exp(-dt * 2.6); c.h = Math.max(-0.5, Math.min(0.5, c.h)); c.x += Math.sin(c.h) * c.v * dt; c.d += (Math.cos(c.h) * c.v * dt) / Math.max(0.6, 1 + 0 * r.k);
  if (Math.abs(c.x) > WALL) { c.x = Math.sign(c.x) * WALL; if (Math.sign(c.h) === Math.sign(c.x)) c.h *= -0.4; const hard = c.v > top * 0.35; c.v *= 1 - dt * 1.2; return hard ? "wall" : null; } return null;
}
/** What a computer driver steers: aim for its line, keep out of the way of the car in front. */
export function think(R, c, cars, t) { let want = Math.sin(t * 0.13 + c.id * 2.1) * 4.5 + (c.id % 2 ? 1.2 : -1.2); want -= Math.sign(onRoad(R, c.d + 25).k) * -2.2; for (const o of cars) { const gap = o.d - c.d; if (o !== c && gap > 0 && gap < 13 && Math.abs(o.x - c.x) < 2.8) want = o.x + (o.x > 0 ? -4 : 4); } return Math.max(-1, Math.min(1, (Math.max(-6.4, Math.min(6.4, want)) - c.x) * 0.22 - c.h * 2.2)); }
/** Two cars touching push each other apart. Returns true when they really bumped. */
export function touch(a, b) { const dd = b.d - a.d, dx = b.x - a.x; if (Math.abs(dd) > 4 || Math.abs(dx) > 2.1) return false; const p = (2.1 - Math.abs(dx)) * 0.5 * (dx < 0 ? -1 : 1); a.x -= p; b.x += p; if (Math.abs(dd) > 2.6) { const [f, k] = dd > 0 ? [b, a] : [a, b]; if (k.v > f.v) { const v = f.v; f.v = Math.min(f.v + 3, k.v); k.v = v * 0.94; return true; } } return Math.abs(dx) < 1.7; }
export const rank = (cars, me) => 1 + cars.filter((c) => c !== me && (c.done ? !me.done || c.done < me.done : !me.done && c.d > me.d)).length;
export const LOOT = (R) => { const out = []; for (let d = 90, i = 0; d < R.len - 40; d += 38, i++) { const lane = [-4.5, 0, 4.5][(i * 7 + (i >> 1)) % 3]; if (i % 5 === 4) out.push({ kind: "pad", d, x: lane }); else for (let k = 0; k < 4; k++) out.push({ kind: "coin", d: d + k * 4, x: lane }); } return out; };
