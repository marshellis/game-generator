// A pretend lacrosse player for the real-stick tests: hands, shoulders and feet as the body tracker would report them.
// @ts-expect-error plain JS module served to the browser
import { Stick } from "../../public/arcade/hand-wizard/stick/stick.js";

export const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export type V = [number, number, number]; export type Key = { ms: number; top: V; bot: V; x?: number; y?: number; kl?: number; kr?: number; turn?: number };
/** A pretend player. Hands are in shoulder-widths from the chest: right, up, toward the camera. */
export function player({ size = 0.14, ms = 33, noise = 0, lefty = false, legs = false, seed = 1, mine = undefined as any, tick = undefined as undefined | (() => number) } = {}) {
  const k = new Stick(mine), r = dice(seed), M = 0.36, log = { shots: [] as any[], dodges: [] as any[], snaps: 0 }; let t = 1000, now: Key = { ms: 0, top: [0.55, 0.1, 0.5], bot: [0.05, -0.95, 0.6], x: 0, y: 0 };
  const show = (q: Key) => {
    const j = (a: number) => (r() + r() - 1) * a * noise, far = 1.1 / size, sz = size, flip = lefty ? -1 : 1, cx = 0.66 + (q.x ?? 0) * sz, cy = 0.45 - (q.y ?? 0) * sz; void far;
    const P: any[] = Array.from({ length: 33 }, () => ({ x: cx, y: cy, v: 0.95 })), W: any[] = Array.from({ length: 33 }, () => ({ x: 0, y: 0, z: 0 }));
    // hands: x and y are good, depth is nearly useless, as with the real tracker
    const put = (i: number, [x, y, z]: V) => { P[i] = { x: cx + (x + j(0.05)) * sz, y: cy - (y + j(0.05)) * sz, v: 0.95 }; W[i] = { x: x * M, y: y * M, z: ((i >= 15 && i <= 20 ? 0.85 + 0.12 * z : z) + j(0.16)) * M }; };
    const c = Math.cos(q.turn ?? 0) * 0.5, sn = Math.sin(q.turn ?? 0) * 0.5; put(11, [-c, 0, sn]); put(12, [c, 0, -sn]); put(23, [-0.3, -1.55, 0]); put(24, [0.3, -1.55, 0]); P[25] = { x: cx - 0.3 * sz, y: cy + (2.6 - (q.kl ?? 0)) * sz, v: legs ? 0.95 : 0.1 }; P[26] = { x: cx + 0.3 * sz, y: cy + (2.6 - (q.kr ?? 0)) * sz, v: legs ? 0.95 : 0.1 }; put(0, [0, 0.62, 0.3]); put(7, [-0.2, 0.68, 0]); put(8, [0.2, 0.68, 0]);
    const top: V = [q.top[0] * flip, q.top[1], q.top[2]], bot: V = [q.bot[0] * flip, q.bot[1], q.bot[2]], [a, b] = lefty ? [top, bot] : [bot, top]; for (const [i, h] of [[15, a], [19, a], [16, b], [20, b]] as [number, V][]) put(i, h);
    const out = k.push(P, W, t); t = tick ? 1000 + tick() : t + ms; if (out.shot) log.shots.push(out.shot); if (out.dodge) log.dodges.push(out.dodge); if (out.snap) log.snaps++; return out;
  };
  const ease = (u: number) => u * u * (3 - 2 * u);
  const to = (...keys: Key[]) => { for (const key of keys) { const a = now, n = Math.max(1, Math.round((key.ms + (r() - 0.5) * ms * 0.8) / ms)); for (let i = 1; i <= n; i++) { const u = ease(i / n), m = (p: V, q: V) => p.map((v, c) => v + (q[c] - v) * u) as V; show({ ms: 0, top: m(a.top, key.top), bot: m(a.bot, key.bot), x: (a.x ?? 0) + ((key.x ?? a.x ?? 0) - (a.x ?? 0)) * u, y: (a.y ?? 0) + ((key.y ?? a.y ?? 0) - (a.y ?? 0)) * u, kl: (a.kl ?? 0) + ((key.kl ?? 0) - (a.kl ?? 0)) * u, kr: (a.kr ?? 0) + ((key.kr ?? 0) - (a.kr ?? 0)) * u, turn: (a.turn ?? 0) + ((key.turn ?? 0) - (a.turn ?? 0)) * u }); } now = { ...key, x: key.x ?? a.x, y: key.y ?? a.y }; } return log; };
  return { k, log, to, time: () => t, size: (s: number) => { size = s; } };
}
export const CARRY = { top: [0.55, 0.1, 0.5] as V, bot: [0.05, -0.95, 0.6] as V };
export const overhand = (ms = 190, x = 0, y = 0): Key[] => [{ ms: 420, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms: 140, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 220, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 600, ...CARRY }];
export const sidearm: Key[] = [{ ms: 420, top: [1.35, -0.25, -0.5], bot: [0.7, -0.5, 0.2] }, { ms: 120, top: [1.35, -0.25, -0.5], bot: [0.7, -0.5, 0.2] }, { ms: 190, top: [-0.4, -0.4, 1.1], bot: [-0.3, -0.6, 0.4] }, { ms: 200, top: [-0.4, -0.4, 1.1], bot: [-0.3, -0.6, 0.4] }, { ms: 600, ...CARRY }];
export const underhand: Key[] = [{ ms: 480, top: [0.75, -1.3, -0.55], bot: [0.45, -0.8, 0.1] }, { ms: 140, top: [0.75, -1.3, -0.55], bot: [0.45, -0.8, 0.1] }, { ms: 200, top: [0.1, -0.1, 1.2], bot: [0, -0.8, 0.5] }, { ms: 200, top: [0.1, -0.1, 1.2], bot: [0, -0.8, 0.5] }, { ms: 600, ...CARRY }];
export const start = (o = {}) => { const p = player(o); p.to({ ms: 1400, ...CARRY }); return p; };
