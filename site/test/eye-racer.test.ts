// Eye Racer: only an obvious look steers, every track can be driven with slow eyes, and the camera promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Gaze, eyeAngle } from "../public/arcade/hand-wizard/race/eyes.js";
// @ts-expect-error plain JS module served to the browser
import { TRACKS, LEVELS, makeRoad, onRoad, newCar, drive, think, touch, rank, HALF, WALL, LAPS } from "../public/arcade/hand-wizard/race/road.js";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard/race"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
function eyes(l = -20, r = 20) { const g = new Gaze(); expect(g.teach(1, l, r)).toBe(true); let t = 0; const go = (ms: number, a: number | null) => { for (let i = 0; i < ms / 33; i++) g.push(a == null ? null : a + Math.sin(t) * 1.2, (t += 33)); return g; }; go(300, 1); return { g, go }; }

describe("reading eyes", () => {
  it("small looks around the screen never steer", () => { const { g, go } = eyes(); for (const a of [6, -6, 9, -8, 3, 10, -9]) { go(500, a); expect(g.steer).toBe(0); } });
  it("an obvious look steers that way, quickly, until you look back", () => { const { g, go } = eyes(); go(330, -18); expect(g.steer).toBeLessThan(-0.4); go(330, 1); expect(g.steer).toBe(0); go(330, 19); expect(g.steer).toBeGreaterThan(0.4); });
  it("a very quick flick is ignored", () => { const { g, go } = eyes(); go(66, 19); expect(g.steer).toBe(0); go(200, 1); expect(g.steer).toBe(0); });
  it("blinking while steering changes nothing, but losing your eyes lets go", () => { const { g, go } = eyes(); go(400, 19); go(200, null); expect(g.side).toBe(1); go(600, null); expect(g.steer).toBe(0); });
  it("fits each person: big and small lookers, but asks again when left and right look the same", () => { const { g, go } = eyes(-10, 11); go(400, 10); expect(g.side).toBe(1); expect(new Gaze().teach(0, -3, 3)).toBe(false); expect(new Gaze().teach(0, 12, -12)).toBe(false); });
  it("turns iris positions into the player's left and right", () => { const face = (k: number) => { const p: any[] = Array(478).fill({ x: 0, y: 0 }); const eye = (a: number, b: number, i: number, x: number, t: number, l: number) => { p[a] = { x, y: 0 }; p[b] = { x: x + 1, y: 0 }; p[i] = { x: x + 0.5 + k, y: 0 }; p[t] = { x: x + 0.5, y: -0.15 }; p[l] = { x: x + 0.5, y: 0.15 }; }; eye(33, 133, 468, 0, 159, 145); eye(362, 263, 473, 2, 386, 374); return eyeAngle(p); }; expect(face(0).angle).toBeCloseTo(0); expect(face(0.12).angle).toBeLessThan(-10); expect(face(-0.12).angle).toBeGreaterThan(10); expect(face(0).open).toBeCloseTo(0.3); });
});

describe("the races", () => {
  for (const T of TRACKS) describe(T.name, () => {
    const R = makeRoad(T);
    it("is a closed loop without impossible bends or crossings", () => { expect(R.len).toBeGreaterThan(650); expect(Math.max(...R.s.map((p: any) => Math.abs(p.k)))).toBeLessThan(0.05); const turn = R.s.reduce((s: number, p: any) => s + p.k * R.step, 0); expect(Math.abs(Math.abs(turn) - Math.PI * 2)).toBeLessThan(0.05); for (let i = 0; i < R.s.length; i += 4) for (let j = i + 30; j < R.s.length; j += 4) if (R.s.length - j + i > 30) expect(Math.hypot(R.s[i].x - R.s[j].x, R.s[i].z - R.s[j].z)).toBeGreaterThan(WALL * 2); });
    for (const [id, L] of Object.entries(LEVELS) as any) it(`can be driven on ${id} with slow, all-or-nothing eyes, and needs steering`, () => {
      const c = newCar(0, 0), late: number[] = []; let t = 0, off = 0; while (c.d < R.len * LAPS && t < 300) { const aim = c.x + Math.sin(c.h) * c.v * 0.5 - onRoad(R, c.d + 15).k * c.v * c.v * (1 - L.help) * 0.35; late.push(aim > 2.6 ? -0.7 : aim < -2.6 ? 0.7 : 0); drive(R, c, late.length > 9 ? late[late.length - 10] : 0, 1 / 30, L); t += 1 / 30; if (c.off) off++; }
      expect(c.d).toBeGreaterThanOrEqual(R.len * LAPS); expect(off / 30 / t).toBeLessThan(0.12); const n = newCar(0, 0); let out = false; for (let i = 0; i < 3000; i++) { drive(R, n, 0, 1 / 30, L); if (Math.abs(n.x) > HALF) out = true; } if (id !== "easy") expect(out).toBe(true); });
    it("computer drivers finish, stay on the road and do not get stuck", () => { const cars = [0, 1, 2, 3, 4].map((id) => newCar(-id * 7, id % 2 ? 3 : -3, { id })); let t = 0, off = 0; while (t < 150) { t += 1 / 30; for (const c of cars) { drive(R, c, think(R, c, cars, t), 1 / 30, { top: 34, help: 0.95 }); if (c.off) off++; } for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) touch(cars[i], cars[j]); } for (const c of cars) expect(c.d).toBeGreaterThan(R.len * LAPS); expect(off / (150 * 30 * 5)).toBeLessThan(0.02); });
  });
  it("counts places, also after the finish", () => { const a: any = { d: 10 }, b: any = { d: 20 }, c: any = { d: 5, done: 50 }; expect(rank([a, b, c], a)).toBe(3); a.done = 60; expect(rank([a, b, c], a)).toBe(2); });
});

describe("camera privacy", () => {
  it("the page can only talk to its own site, and nothing records the camera", () => { expect(read("index.html")).toContain(`content="connect-src 'self' blob: data:"`); for (const f of ["main.js", "eyes.js", "scene.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); });
});
