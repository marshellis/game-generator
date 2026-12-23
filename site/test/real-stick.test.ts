// Top Shelf: Real Stick. Reading a real lacrosse stick from body points: throws, aim, cradling, wind-ups, and the camera promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Stick, Swing, throwMessage, spot, OVERHAND, SIDEARM, UNDERHAND } from "../public/arcade/hand-wizard/stick/stick.js";
import { frameAllow } from "../src/lib/arcade";

const ARCADE = path.resolve(__dirname, "../public/arcade"), DIR = path.join(ARCADE, "hand-wizard"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
type V = [number, number, number]; type Key = { ms: number; top: V; bot: V; x?: number; y?: number };
/** A pretend player. Hands are in shoulder-widths from the chest: right, up, toward the camera. */
function player({ size = 0.14, ms = 33, noise = 0, lefty = false, seed = 1, mine = undefined as any } = {}) {
  const k = new Stick(mine), r = dice(seed), M = 0.36, log = { shots: [] as any[], dodges: [] as number[], snaps: 0 }; let t = 1000, now: Key = { ms: 0, top: [0.55, 0.1, 0.5], bot: [0.05, -0.95, 0.6], x: 0, y: 0 };
  const show = (q: Key) => {
    const j = (a: number) => (r() + r() - 1) * a * noise, far = 1.1 / size, sz = size, flip = lefty ? -1 : 1, cx = 0.66 + (q.x ?? 0) * sz, cy = 0.45 - (q.y ?? 0) * sz; void far;
    const P: any[] = Array.from({ length: 33 }, () => ({ x: cx, y: cy, v: 0.95 })), W: any[] = Array.from({ length: 33 }, () => ({ x: 0, y: 0, z: 0 }));
    // hands: x and y are good, depth is nearly useless, as with the real tracker
    const put = (i: number, [x, y, z]: V) => { P[i] = { x: cx + (x + j(0.05)) * sz, y: cy - (y + j(0.05)) * sz, v: 0.95 }; W[i] = { x: x * M, y: y * M, z: ((i >= 15 && i <= 20 ? 0.85 + 0.12 * z : z) + j(0.16)) * M }; };
    put(11, [-0.5, 0, 0]); put(12, [0.5, 0, 0]); put(23, [-0.3, -1.55, 0]); put(24, [0.3, -1.55, 0]); put(0, [0, 0.62, 0.3]); put(7, [-0.2, 0.68, 0]); put(8, [0.2, 0.68, 0]);
    const top: V = [q.top[0] * flip, q.top[1], q.top[2]], bot: V = [q.bot[0] * flip, q.bot[1], q.bot[2]], [a, b] = lefty ? [top, bot] : [bot, top]; for (const [i, h] of [[15, a], [19, a], [16, b], [20, b]] as [number, V][]) put(i, h);
    const out = k.push(P, W, t); t += ms; if (out.shot) log.shots.push(out.shot); if (out.dodge) log.dodges.push(out.dodge); if (out.snap) log.snaps++; return out;
  };
  const ease = (u: number) => u * u * (3 - 2 * u);
  const to = (...keys: Key[]) => { for (const key of keys) { const a = now, n = Math.max(1, Math.round((key.ms + (r() - 0.5) * ms * 0.8) / ms)); for (let i = 1; i <= n; i++) { const u = ease(i / n), m = (p: V, q: V) => p.map((v, c) => v + (q[c] - v) * u) as V; show({ ms: 0, top: m(a.top, key.top), bot: m(a.bot, key.bot), x: (a.x ?? 0) + ((key.x ?? a.x ?? 0) - (a.x ?? 0)) * u, y: (a.y ?? 0) + ((key.y ?? a.y ?? 0) - (a.y ?? 0)) * u }); } now = { ...key, x: key.x ?? a.x, y: key.y ?? a.y }; } return log; };
  return { k, log, to, time: () => t, size: (s: number) => { size = s; } };
}
const CARRY = { top: [0.55, 0.1, 0.5] as V, bot: [0.05, -0.95, 0.6] as V };
const overhand = (ms = 190, x = 0, y = 0): Key[] => [{ ms: 420, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms: 140, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 220, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 600, ...CARRY }];
const sidearm: Key[] = [{ ms: 420, top: [1.35, -0.25, -0.5], bot: [0.7, -0.5, 0.2] }, { ms: 120, top: [1.35, -0.25, -0.5], bot: [0.7, -0.5, 0.2] }, { ms: 190, top: [-0.4, -0.4, 1.1], bot: [-0.3, -0.6, 0.4] }, { ms: 200, top: [-0.4, -0.4, 1.1], bot: [-0.3, -0.6, 0.4] }, { ms: 600, ...CARRY }];
const underhand: Key[] = [{ ms: 480, top: [0.75, -1.3, -0.55], bot: [0.45, -0.8, 0.1] }, { ms: 140, top: [0.75, -1.3, -0.55], bot: [0.45, -0.8, 0.1] }, { ms: 200, top: [0.1, -0.1, 1.2], bot: [0, -0.8, 0.5] }, { ms: 200, top: [0.1, -0.1, 1.2], bot: [0, -0.8, 0.5] }, { ms: 600, ...CARRY }];
const start = (o = {}) => { const p = player(o); p.to({ ms: 1400, ...CARRY }); return p; };

describe("reading a real stick", () => {
  it("one swing is one shot, at any camera speed, distance and either hand on top", () => { for (const ms of [33, 50, 66]) for (const size of [0.08, 0.14, 0.22]) for (const lefty of [false, true]) { const p = start({ ms, size, lefty, noise: 1, seed: ms + size * 100 }); expect(p.k.rightTop).toBe(!lefty); for (let i = 0; i < 6; i++) p.to(...overhand()); expect(p.log.shots.length, `${ms} ms, size ${size}, lefty ${lefty}`).toBe(6); expect(p.k.rightTop).toBe(!lefty); } });
  it("knows overhand, sidearm and underhand", () => { for (const ms of [33, 50]) for (const [keys, style] of [[overhand(), OVERHAND], [sidearm, SIDEARM], [underhand, UNDERHAND]] as [Key[], number][]) { const p = start({ ms, noise: 0.6 }); for (let i = 0; i < 5; i++) p.to(...keys); expect(p.log.shots.map((s) => s.style), `${ms} ms, style ${style}`).toEqual(Array(5).fill(style)); } });
  it("cradling, winding up, walking about and standing still are never shots", () => {
    for (const ms of [33, 50, 66]) { const p = start({ ms, noise: 1, seed: ms });
      for (let i = 0; i < 25; i++) p.to({ ms: 330, top: [0.2, 0.15, 0.55], bot: [0.0, -0.9, 0.6] }, { ms: 330, top: [0.65, 0.05, 0.45], bot: [0.05, -0.95, 0.6] }); expect(p.log.shots.length, `cradle ${ms}`).toBe(0);
      for (let i = 0; i < 8; i++) for (const back of [overhand()[0], sidearm[0], underhand[0]]) p.to({ ...back, ms: 260 }, { ms: 700, ...CARRY }); expect(p.log.shots.length, `wind-up ${ms}`).toBe(0);
      p.to({ ms: 700, ...CARRY, x: 1.2 }, { ms: 700, ...CARRY, x: -1.2 }, { ms: 5000, ...CARRY, x: 0 }); expect(p.log.shots.length).toBe(0); }
  });
  it("a harder swing is a harder shot, and an easy throw is a pass", () => { const got = [150, 210, 300].map((ms) => { const p = start({ mine: { hard: 26 } }); for (let i = 0; i < 4; i++) p.to(...overhand(ms)); return p.log.shots.reduce((a, s) => a + s.power, 0) / p.log.shots.length; }); expect(got[0]).toBeGreaterThan(got[1]); expect(got[1]).toBeGreaterThan(got[2]); const p = start(); p.to({ ms: 400, top: [0.65, 0.35, 0.05], bot: [0.2, -0.6, 0.5] }, { ms: 260, top: [0.2, -0.12, 1.15], bot: [0.0, -0.7, 0.6] }, { ms: 700, ...CARRY }); expect(p.log.shots.length).toBe(1); expect(p.log.shots[0].soft).toBe(true); });
  it("learns your swing from three shots, then the ball goes where you finish", () => {
    for (const lefty of [false, true]) for (const ms of [33, 50]) { const p = start({ ms, lefty, noise: 0.5 }); for (let i = 0; i < 3; i++) p.to(...overhand()); p.k.swing.learn(p.log.shots.splice(0)); const f = lefty ? -1 : 1;
      const aim = (x: number, y: number) => { p.log.shots.length = 0; for (let i = 0; i < 4; i++) p.to(...overhand(190, x * f, y)); expect(p.log.shots.length, `lefty ${lefty} ${ms} ms, aiming ${x} ${y}`).toBe(4); const m = (k: string) => p.log.shots.reduce((a, s) => a + s[k], 0) / 4; return { x: m("x"), y: m("y") }; };
      const mid = aim(0, 0); expect(Math.abs(mid.x)).toBeLessThan(0.4); expect(Math.abs(mid.y - 0.5)).toBeLessThan(0.3); expect(aim(0.45, 0).x).toBeGreaterThan(mid.x + 0.4); expect(aim(-0.45, 0).x).toBeLessThan(mid.x - 0.4); expect(aim(0, 0.45).y).toBeGreaterThan(mid.y + 0.25); expect(aim(0, -0.45).y).toBeLessThan(mid.y - 0.25); }
  });
  it("steps, dodges, ducking and running on the spot", () => {
    const p = start(); p.to({ ms: 900, ...CARRY, x: 1 }, { ms: 500, ...CARRY }); expect(p.k.dx).toBeGreaterThan(0.75); expect(p.log.dodges).toEqual([]); p.to({ ms: 700, ...CARRY, x: 0 }, { ms: 230, ...CARRY, x: -1.2 }); expect(p.log.dodges).toEqual([-1]); p.to({ ms: 1200, ...CARRY, x: 0 }, { ms: 500, ...CARRY, y: -1.2 }, { ms: 400, ...CARRY }); expect(p.k.duck).toBeGreaterThan(0.6);
    const q = start({ noise: 1 }); q.to({ ms: 1500, ...CARRY }); expect(q.k.run).toBeLessThan(0.1); for (let i = 0; i < 8; i++) q.to({ ms: 170, ...CARRY, y: 0.14 }, { ms: 170, ...CARRY, y: 0 }); expect(q.k.run).toBeGreaterThan(0.6); expect(q.log.shots.length).toBe(0); q.to({ ms: 2600, ...CARRY }); expect(q.k.run).toBeLessThan(0.1);
  });
  it("coming closer to the screen is going forward", () => { const p = start({ size: 0.12 }); p.size(0.14); p.to({ ms: 1800, ...CARRY }); expect(p.k.dz).toBeGreaterThan(0.6); });
  it("hands swap only when they meet, so a low wind-up is not a swap", () => { const p = start(); p.to({ ...underhand[0] }, { ...underhand[1], ms: 1500 }); expect(p.k.rightTop).toBe(true); p.to({ ms: 500, ...CARRY }, { ms: 300, top: [0.2, -0.4, 0.55], bot: [0.1, -0.5, 0.55] }, { ms: 300, top: [0.05, -0.95, 0.6], bot: [-0.55, 0.1, 0.5] }, { ms: 900, top: [0.05, -0.95, 0.6], bot: [-0.55, 0.1, 0.5] }); expect(p.k.rightTop).toBe(false); });
  it("a hidden player, hidden hands and missing 3D points never break it", () => { const p = start(); expect(p.k.push(null, null, p.time())).toEqual({}); expect(p.k.seen).toBe(false); const P = Array.from({ length: 33 }, (_, i) => ({ x: 0.5 + (i % 2) * 0.1, y: 0.4, v: i > 12 && i < 23 ? 0 : 1 })); for (let i = 0; i < 40; i++) p.k.push(P, null, p.time() + i * 33); for (const n of p.k.message().split("|")) expect(Number.isFinite(+n)).toBe(true); expect(p.k.message().split("|").length).toBe(17); });
  it("the pretend stick points the way the real one does", () => { const p = start(); const m = () => p.k.message().split("|").map(Number); expect(m()[4]).toBeGreaterThan(0.7); p.to(overhand()[0], overhand()[1]); expect(m()[5]).toBeLessThan(-0.3); expect(p.k.winding).toBe(true); p.to(overhand()[2], overhand()[3]); expect(m()[5]).toBeGreaterThan(0.5); expect(p.k.winding).toBe(false); });
  it("words and messages for a throw", () => { expect(throwMessage({ power: 0.5, x: 9, y: 0.7, style: 1, soft: false })).toBe("0.500|2.500|0.700|1|0"); expect(spot({ x: -0.8, y: 0.9 })).toBe("High left"); expect(spot({ x: 0, y: 1.4 })).toBe("Over the top!"); expect(new Swing().learn([]).hard).toBeGreaterThan(5); });
});

describe("what the real body tracker saw", () => {
  // the tracker's points for a 3D-drawn person swinging a stick, one picture every 33 ms: [time, [x, y, how sure, z] for each of WHICH]
  const tracks = JSON.parse(fs.readFileSync(path.resolve(__dirname, "fixtures/stick-tracks.json"), "utf8")), WHICH = [0, 7, 8, 11, 12, 15, 16, 19, 20, 23, 24];
  const replay = (kind: string) => { const k = new Stick({ hard: 17, x: -0.1, y: -0.45 }), swings: any[][] = []; for (const [t, ...q] of tracks[kind]) { if (t === "swing") { swings.push([]); continue; } const P: any[] = Array.from({ length: 33 }, () => ({ x: 0, y: 0, v: 0 })), W: any[] = P.map(() => ({ x: 0, y: 0, z: 0 })), mid = (q[3][0] + q[4][0]) / 2, wide = Math.hypot(q[3][0] - q[4][0], q[3][1] - q[4][1]); q.forEach(([x, y, v, z]: number[], i: number) => { P[WHICH[i]] = { x, y, v }; W[WHICH[i]] = { x: ((x - mid) / wide) * 0.33, y: -(y / wide) * 0.33, z }; }); const shot = k.push(P, W, t).shot; if (shot) swings.at(-1)!.push(shot); } return swings; };
  it("every swing is one shot of the right kind", () => { for (const [kind, style] of [["sidearm", SIDEARM], ["underhand", UNDERHAND], ["aim", OVERHAND]] as [string, number][]) for (const s of replay(kind)) expect(s.map((q) => q.style), kind).toEqual([style]); });
  it("finishing right, left, high or low sends it there", () => { const [mid, right, left, high, low] = replay("aim").map((s) => s[0]); expect(right.x).toBeGreaterThan(mid.x + 0.6); expect(left.x).toBeLessThan(right.x - 1); expect(high.y).toBeGreaterThan(mid.y + 0.4); expect(low.y).toBeLessThan(mid.y - 0.25); });
});

describe("the page", () => {
  it("talks only to its own site and Top Shelf's room server, and records nothing", () => { expect(read("stick/index.html")).toContain(`content="connect-src 'self' blob: data: wss://top-shelf-server.fly.dev"`); for (const f of ["stick/main.js", "stick/stick.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|new WebSocket|sendBeacon|XMLHttpRequest/); expect(frameAllow("top-shelf")).not.toMatch(/camera/); });
  it("plays the one copy of Top Shelf, and that copy knows about real sticks", () => { const build = path.join(ARCADE, "top-shelf/Build"), list = JSON.parse(fs.readFileSync(path.join(build, "parts.json"), "utf8")); for (const f of [...list.parts, "WebGL.loader.js", "WebGL.framework.js.unityweb", "WebGL.wasm.unityweb"]) expect(fs.existsSync(path.join(build, f)), f).toBe(true); expect(fs.existsSync(path.join(DIR, "stick/Build"))).toBe(false); });
  it("has its card on the first screen and its own leaderboard", () => { expect(read("index.html")).toContain('href="./stick/index.html"'); expect(fs.readFileSync(path.resolve(__dirname, "../src/lib/profile/scores.ts"), "utf8")).toContain('"hand-wizard-stick"'); expect(read("stick/main.js")).toContain('"hand-wizard-stick"'); });
});
