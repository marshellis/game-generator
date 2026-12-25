// Blade Storm, Dragon Wings and Super Goalie: arms are read fairly, everything can be reached, and the camera promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Arms } from "../public/arcade/hand-wizard/kit/arms.js";
// @ts-expect-error plain JS module served to the browser
import * as B from "../public/arcade/hand-wizard/blade/rules.js";
// @ts-expect-error plain JS module served to the browser
import * as W from "../public/arcade/hand-wizard/wings/rules.js";
// @ts-expect-error plain JS module served to the browser
import * as G from "../public/arcade/hand-wizard/goalie/rules.js";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
type P = [number, number]; const LEVELS = ["easy", "normal", "hard"];
/** A pretend person: hands in shoulder-widths from the chest. */
function person(size = 0.16, ms = 33) { const a = new Arms(); let t = 1000; const step = (l: P, r: P, dx = 0, v = 1) => { const q = (x: number, y: number, k = 1) => ({ x: 0.66 + x * size, y: 0.5 - y * size, v: k }); a.push({ nose: q(dx, 0.8), ls: q(dx - 0.5, 0), rs: q(dx + 0.5, 0), lh: q(dx, -1.6), rh: q(dx, -1.6), l: q(...l, v), r: q(...r, v) }, (t += ms)); return a; }; const hold = (time: number, l: P, r: P, dx = 0) => { for (let i = 0; i < time / ms; i++) step(l, r, dx); return a; }; hold(1200, [-0.8, -1], [0.8, -1]); return { a, step, hold, now: () => t, gone: (time: number) => { for (let i = 0; i < time / ms; i++) a.push(null, (t += ms)); } }; }

describe("reading arms", () => {
  it("measures hands in shoulder-widths, near or far from the camera, fast or slow", () => { for (const size of [0.08, 0.16, 0.24]) for (const ms of [33, 100, 200]) { const p = person(size, ms), a = p.hold(700, [-1.5, 1], [1.2, -0.5]); expect(a.hands[0].x).toBeCloseTo(-1.5, 1); expect(a.hands[0].y).toBeCloseTo(1, 1); expect(a.hands[1].x).toBeCloseTo(1.2, 1); } });
  it("learns where you stand even at one picture a second", () => { const p = person(0.16, 1000); for (let i = 0; i < 5; i++) p.step([-0.8, -1], [0.8, -1]); expect(p.a.base).toBeTruthy(); });
  it("stepping sideways moves your hands too", () => { const p = person(), a = p.hold(300, [0.2, 0], [1.8, 0], 1); expect(a.dx).toBeGreaterThan(0.85); expect(a.hands[1].x).toBeGreaterThan(1.6); });
  it("hands up counts only when both are above your nose, and leaving lets go of your hands", () => { const p = person(); p.hold(900, [-0.5, 1.5], [0.5, 0]); expect(p.a.handsUp).toBe(0); p.hold(900, [-0.5, 1.5], [0.5, 1.5]); expect(p.a.handsUp).toBeGreaterThan(800); p.gone(500); expect(p.a.seen).toBe(false); expect(p.a.hands[0].seen).toBe(false); });
});

describe("Blade Storm", () => {
  it("everything thrown peaks on the screen and never leaves at the sides", () => { const r = dice(1); for (const half of [2.4, 5, 9.2]) for (let i = 0; i < 2000; i++) { const q = B.toss(r, half), top = B.FLOOR + (q.vy * q.vy) / (2 * B.GRAV), air = (2 * q.vy) / B.GRAV; expect(top).toBeGreaterThan(0.5); expect(top).toBeLessThan(4); for (const u of [0, 0.5, 1]) expect(Math.abs(q.x + q.vx * air * u)).toBeLessThan(half); } });
  it("waves grow, every 5th is a giant melon, and bombs wait until wave 3", () => { const r = dice(2); for (const l of LEVELS) for (let n = 1; n < 40; n++) { const w = B.wave(n, l, r, 8), fruit = w.filter((q: any) => q.kind === "fruit").length; if (n % 5 === 0) expect(w.map((q: any) => q.kind)).toEqual(["giant"]); else expect(fruit).toBe(Math.min(12, 2 + Math.floor(n * 0.75))); if (n < 3) expect(w.some((q: any) => q.kind === "bomb")).toBe(false); } });
  it("a fast swing cuts what is between two camera pictures, and both corners are in reach", () => { expect(B.near(-6, 0, 6, 0, 0, 0.4)).toBeCloseTo(0.4); expect(B.near(-6, 0, -3, 0, 0, 0)).toBeCloseTo(3); expect(B.reach({ x: 1.75, y: 1.5 }, 9).x).toBeGreaterThanOrEqual(9); expect(B.reach({ x: -1.75, y: 1.5 }, 9).y).toBeGreaterThan(4); });
});

describe("Dragon Wings", () => {
  const wings = (ms = 33) => { const p = person(0.16, ms), w = new W.Wings(); const hold = (time: number, l: P, r: P) => { for (let i = 0; i < time / ms; i++) w.push(p.step(l, r).hands, p.now()); return w; }; hold(300, [-1.6, 0], [1.6, 0]); return { w, hold }; };
  it("tilting turns toward the low hand, level arms fly straight", () => { const { w, hold } = wings(); expect(Math.abs(w.bank)).toBeLessThan(0.05); hold(500, [-1.4, 0.9], [1.4, -0.9]); expect(w.bank).toBeGreaterThan(0.7); hold(500, [-1.4, -0.9], [1.4, 0.9]); expect(w.bank).toBeLessThan(-0.7); expect(w.flaps).toBe(0); });
  it("one push down is one flap, on fast and slow cameras; raising arms or tilting is none", () => { for (const ms of [33, 66, 120]) { const { w, hold } = wings(ms); for (let i = 1; i <= 3; i++) { hold(400, [-1.5, 0.7], [1.5, 0.7]); expect(w.flaps).toBe(i - 1); hold(360, [-1.4, -0.5], [1.4, -0.5]); expect(w.flaps).toBe(i); } } });
  it("arms at your sides dive, hands together breathe fire", () => { const { w, hold } = wings(); hold(900, [-0.6, -1.5], [0.6, -1.5]); expect(w.dive).toBe(true); hold(300, [-0.15, -0.3], [0.15, -0.3]); expect(w.fire).toBe(true); expect(w.dive).toBe(false); hold(300, [-1.5, 0], [1.5, 0]); expect(w.fire).toBe(false); });
  it("every ring can be reached by an ordinary flyer, and no rock blocks the way", () => {
    for (const level of LEVELS) for (let seed = 0; seed < 25; seed++) { const r = dice(seed * 7 + 1), L = W.LEVELS[level], p = { x: 0, y: 11, vx: 0, vy: 0 }; let a: any = { d: 26, x: 0, y: 11 }, d = 0, cool = 0, miss = 0; for (let n = 0; n < 60; n++) { const { ring, things } = W.next(a, level, r); expect(ring.y).toBeGreaterThan(W.LOW); expect(ring.y).toBeLessThan(W.HIGH); for (const o of things) if (o.kind === "rock") { const k = (o.d - a.d) / (ring.d - a.d); expect(Math.hypot(o.x - (a.x + (ring.x - a.x) * k), o.y - (a.y + (ring.y - a.y) * k))).toBeGreaterThan(o.r + 3); }
      while (d < ring.d) { const v = W.speedAt(d, L), eta = Math.max(0.25, (ring.d - d) / v), off = p.y + p.vy * 0.5 - 1.2 - ring.y, flap = off < -0.3 && cool <= 0; cool = flap ? 0.6 : cool - 0.033; W.fly(p, { bank: Math.max(-1, Math.min(1, (ring.x - p.x) / eta / 9)), dive: off > 1.5 + eta * 1.5 }, flap, 0.033); d += v * 0.033; } if (Math.hypot(p.x - ring.x, p.y - ring.y) > L.ring + 0.35) miss++; a = ring; } expect(miss).toBeLessThan(5); }
  });
});

describe("Super Goalie", () => {
  it("every shot can be saved from the middle, in every round and on narrow screens", () => { const r = dice(5); for (const l of LEVELS) for (const w of [1.15, 2.4, 3.4]) for (let n = 0; n < 12; n++) for (let i = 0; i < 60; i++) for (const both of [true, false]) { const list = G.shots(n, i % 6, l, r, w, both); if (list.length === 2) { expect(list[0].x).toBeLessThan(0); expect(list[1].x).toBeGreaterThan(0); } for (const b of list) { expect(Math.abs(b.x)).toBeLessThan(w); expect(b.y).toBeGreaterThan(0.3); expect(b.y).toBeLessThan(G.TALL); expect(b.T).toBeGreaterThan(0.45); const h = { x: (b.x / w) * 1.7, y: (b.y - 1.32) / 0.8 }; expect(Math.abs(h.y)).toBeLessThan(1.6); const q = { ...G.glove(h, w), seen: true }; expect(G.stop(b, [q, q], null, l)).toBe("catch"); } } });
  it("balls end exactly on their mark and start at the kicker's feet", () => { const r = dice(6); for (let i = 0; i < 200; i++) { const [b] = G.shots(7, i % 6, "normal", r, 3.4); expect(G.where(b, 1)).toMatchObject({ x: b.x, y: b.y }); expect(G.where(b, 0)).toMatchObject({ x: b.from, y: G.R, z: G.FAR }); } });
  it("knows a miss, a save, a perfect save, a body block and a power shot", () => { const b = { x: 1, y: 1, kind: "normal" }, at = (x: number, y: number) => ({ x, y, seen: true }), off = at(-3, 0); expect(G.stop(b, [off, at(2.5, 2)], null, "normal")).toBe(null); expect(G.stop(b, [off, at(1.6, 1)], null, "normal")).toBe("save"); expect(G.stop(b, [off, at(1.1, 1)], null, "normal")).toBe("perfect"); expect(G.stop(b, [off, off], 1.2, "normal")).toBe("body"); expect(G.stop({ ...b, kind: "power" }, [off, at(1, 1)], 1, "normal")).toBe("strong"); expect(G.stop({ ...b, kind: "power" }, [at(0.8, 1), at(1.2, 1)], null, "normal")).toBe("catch"); expect(G.stop(b, [{ x: 1, y: 1, seen: false }, off], null, "normal")).toBe(null); });
});

describe("camera promises", () => {
  it("pages may only talk to their own site, and no code records or sends pictures", () => { for (const d of ["blade", "wings", "goalie", "pong"]) { expect(read(`${d}/index.html`)).toContain(`content="connect-src 'self' blob: data:"`); for (const f of [`${d}/main.js`, `${d}/rules.js`, "pong/rivals.js", "pong/powers.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); } for (const f of ["kit/arms.js", "kit/shell.js", "kit/view.js", "tracker.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); });
  it("the first screen has a card for each game and each game has its own leaderboard", () => { const hub = read("index.html"), scores = fs.readFileSync(path.resolve(__dirname, "../src/lib/profile/scores.ts"), "utf8"); for (const d of ["blade", "wings", "goalie", "pong"]) { expect(hub).toContain(`./${d}/index.html`); expect(read(`${d}/main.js`)).toContain(`board: "hand-wizard-${d}"`); expect(scores).toContain(`"hand-wizard-${d}"`); } });
});
