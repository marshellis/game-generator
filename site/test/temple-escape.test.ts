// Temple Escape: reading body moves, a path that can always be beaten, and the same camera promises as Hand Wizard.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Moves } from "../public/arcade/hand-wizard/run/body.js";
// @ts-expect-error plain JS module served to the browser
import { makeStretch, dice, LEVELS, speedAt, clears, along, nextStart, stretchEnd, BEND, LANE, JUMP, HIGH, PIECE } from "../public/arcade/hand-wizard/run/course.js";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard/run"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
const body = (dx = 0, up = 0, hands = false, k = 0.2) => { const x = 0.66 + dx * k, y = 0.4 - up * k, q = (a: number, b: number) => ({ x: x + a * k, y: y + b * k, v: 1 }); return { nose: q(0, -0.6), ls: q(-0.5, 0), rs: q(0.5, 0), lh: q(-0.3, 1.3), rh: q(0.3, 1.3), lw: q(-0.7, hands ? -1.2 : 1.2), rw: q(0.7, hands ? -1.2 : 1.2) }; };
function player(k = 0.2) { const m = new Moves(); let t = 0; const run = (ms: number, f: (u: number) => ReturnType<typeof body> | null) => { const n = Math.round(ms / 33); for (let i = 1; i <= n; i++) m.push(f(i / n), (t += 33)); }; const noise = () => (Math.sin(t * 7.7) * 0.03); run(1100, () => body(noise(), noise(), false, k)); return { m, run, noise, k }; }

describe("reading a body", () => {
  it("learns where the middle is, for small and big people", () => { for (const k of [0.08, 0.2, 0.33]) expect(player(k).m.base).toBeTruthy(); });
  it("does not start while you are still walking into place", () => { const m = new Moves(); for (let i = 0; i < 60; i++) m.push(body(i * 0.1), i * 33); expect(m.base).toBeNull(); });
  it("stepping or leaning changes lane, and coming back returns to the middle", () => { const { m, run } = player(); run(300, (u) => body(u)); expect(m.lane).toBe(1); run(300, (u) => body(1 - u)); expect(m.lane).toBe(0); run(300, (u) => body(-u)); expect(m.lane).toBe(-1); expect(m.jumps).toBe(0); expect(m.duck).toBe(false); });
  it("one jump is one jump, and landing on bent knees is not a duck", () => { const { m, run } = player(); run(150, (u) => body(0, -0.25 * u)); run(500, (u) => body(0, Math.sin(u * Math.PI) * 0.8 - 0.25 * (1 - u))); run(200, (u) => body(0, -0.55 * Math.sin(u * Math.PI))); run(300, () => body()); expect(m.jumps).toBe(1); expect(m.duck).toBe(false); });
  it("ducking holds until you stand up, and standing up is not a jump", () => { const { m, run } = player(); run(250, (u) => body(0, -0.9 * u)); expect(m.duck).toBe(true); run(3000, () => body(0, -0.9)); expect(m.duck).toBe(true); run(200, (u) => body(0, -0.9 * (1 - u))); run(300, () => body()); expect(m.duck).toBe(false); expect(m.jumps).toBe(0); });
  it("still works when a slow computer only sees 5 pictures a second", () => { const m = new Moves(); let t = 0; const go = (n: number, f: (i: number) => any) => { for (let i = 0; i < n; i++) m.push(f(i), (t += 200)); }; go(8, () => body()); expect(m.base).toBeTruthy(); go(3, (i) => body(0, [0.3, 0.7, 0.2][i])); go(3, () => body()); expect(m.jumps).toBe(1); go(2, () => body(0, -0.8)); expect(m.duck).toBe(true); go(2, () => body(-0.8)); expect([m.duck, m.lane]).toEqual([false, -1]); });
  it("jogging on the spot does nothing", () => { const { m, run } = player(); run(5000, (u) => body(Math.sin(u * 60) * 0.12, Math.abs(Math.sin(u * 60)) * 0.16)); expect([m.jumps, m.duck, m.lane]).toEqual([0, false, 0]); });
  it("throwing both hands up also jumps, once", () => { const { m, run } = player(); run(900, () => body(0, 0, true)); expect(m.jumps).toBe(1); expect(m.handsUp).toBeGreaterThan(700); });
});

describe("the path", () => {
  it("can always be beaten: enough time between obstacles, a free lane, and jumps that clear every gap", () => {
    for (const level of Object.keys(LEVELS)) for (let seed = 1; seed < 60; seed++) { const r = dice(seed); let d = 0;
      for (let i = 0; i < 25; i++) { const q = makeStretch(r, d, level, i === 0), v = speedAt(d + q.len, LEVELS[level]); q.obs.forEach((o: any, n: number) => { if (o.kind === "block") expect(o.lanes.length).toBeLessThan(3); if (n) expect((o.s - q.obs[n - 1].s) / v).toBeGreaterThan(0.85); });
        const t = (PIECE / speedAt(d, LEVELS[level])); expect(JUMP - t).toBeGreaterThan(0.25); expect(q.len - q.obs.at(-1)!.s).toBeGreaterThan(14); expect(q.obs[0].s).toBeGreaterThan(BEND + 10); d += q.len; } }
  });
  it("jump clears logs and gaps, slide clears beams, the free lane clears blocks", () => { expect(clears({ kind: "log" }, { x: 0, y: HIGH / 2, slide: false })).toBe(true); expect(clears({ kind: "log" }, { x: 0, y: 0, slide: true })).toBe(false); expect(clears({ kind: "beam" }, { x: 0, y: 0, slide: true })).toBe(true); expect(clears({ kind: "beam" }, { x: 0, y: 2, slide: false })).toBe(false); expect(clears({ kind: "gap" }, { x: 0, y: 0, slide: false })).toBe(false); expect(clears({ kind: "block", lanes: [-1, 0] }, { x: LANE, y: 0, slide: false })).toBe(true); expect(clears({ kind: "block", lanes: [0] }, { x: 0, y: 2, slide: false })).toBe(false); });
  it("corners join up smoothly", () => { for (const turn of [-1, 1]) { const q = { x: 3, z: -7, a: 0.5 * Math.PI, len: 60, turn }, n = { ...nextStart(q), len: 60, turn: 1 }, a = along(q, stretchEnd(q)), b = along(n, BEND); expect(a.x).toBeCloseTo(b.x, 5); expect(a.z).toBeCloseTo(b.z, 5); expect(a.a).toBeCloseTo(b.a, 5); } });
});

describe("camera privacy", () => {
  it("the page can only talk to its own site, and nothing records the camera", () => { expect(read("index.html")).toContain(`content="connect-src 'self' blob: data:"`); for (const f of ["main.js", "body.js", "scene.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); const cam = read("../tracker.js"); expect(cam).toMatch(/audio: false/); expect(cam).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); });
});
