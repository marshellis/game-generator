// Finger Ski: fingers become skis and a pole, the ski physics, runs that can always be finished, and the same camera promises as Hand Wizard.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Fingers, readSkis } from "../public/arcade/hand-wizard/ski/fingers.js";
// @ts-expect-error plain JS module served to the browser
import { RUNS, HALF, EDGE, middle, build, newSkier, ski, meet, launch, SPIN } from "../public/arcade/hand-wizard/ski/mountain.js";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard/ski"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
type P = { x: number; y: number; z: number };
/** A made-up hand. lean/spread in degrees, bend 0..1, `down` = fingers hang down like legs, size in picture heights. */
function hand({ lean = 0, spread = 8, bend = 0, down = false, at = [0.4, 0.5], size = 0.16, point = false, tipUp = 0 }: any = {}) {
  const base = [[-0.3, 0], [-0.1, -0.05], [0.12, 0], [0.32, 0.1]], pts: P[] = [{ x: 0, y: 1, z: 0 }]; for (let i = 0; i < 4; i++) pts.push({ x: -0.3 - i * 0.03, y: 0.7 - i * 0.15, z: 0 });
  base.forEach(([bx, by], f) => { const straight = f < (point ? 1 : 2), b = straight ? bend : 1, a0 = ((lean + (f === 0 ? -spread / 2 : f === 1 ? spread / 2 : 0)) * Math.PI) / 180; let x = bx, y = by, z = 0, curl = b * 0.45; pts.push({ x, y, z }); for (const l of [0.45, 0.28, 0.22]) { x += Math.sin(a0) * Math.cos(curl) * l; y -= Math.cos(a0) * Math.cos(curl) * l; z -= Math.sin(curl) * l; curl += b * 1.45; pts.push({ x, y, z }); } });
  const w = pts.map((p) => ({ x: p.x, y: down ? -p.y : p.y, z: p.z })), p = w.map((q) => ({ x: at[0] + q.x * size, y: at[1] + q.y * size - tipUp * size, z: 0 })); return { w, p };
}
function player(rest: any = {}, step = 33) {
  const m = new Fingers(); let t = 0, n = 0; const run = (ms: number, f: (u: number) => any[]) => { const k = Math.max(1, Math.round(ms / step)); for (let i = 1; i <= k; i++) { n++; m.push(f(i / k).map((o) => hand({ ...rest, ...o, lean: (rest.lean || 0) + (o.lean || 0) + Math.sin(n * 7.7) * 1.2 })), (t += step)); } }; run(1300, () => [{}]); return { m, run };
}
const STICK = { at: [1, 0.5], point: true, spread: 0 };

describe("reading fingers", () => {
  it("two fingers are skis; a pointing finger or a fist is not", () => { expect(readSkis(hand().w).isSkis).toBe(true); expect(readSkis(hand({ point: true }).w).isSkis).toBe(false); expect(readSkis(hand({ bend: 1 }).w).isSkis).toBe(false); });
  for (const down of [false, true]) describe(down ? "fingers hanging down like legs" : "fingers up", () => {
    it("learns how you hold them, then leaning steers toward the side the fingertips go", () => { const { m, run } = player({ down }); expect(m.rest).toBeTruthy(); run(300, () => [{ lean: 28 }]); expect(m.steer).toBeGreaterThan(0.7); run(300, () => [{ lean: -28 }]); expect(m.steer).toBeLessThan(-0.7); run(300, () => [{}]); expect(Math.abs(m.steer)).toBeLessThan(0.1); expect([m.jumps, m.pushes, m.plough]).toEqual([0, 0, false]); });
    it("bend then snap straight is one jump, and a longer crouch jumps higher", () => { const { m, run } = player({ down }); run(120, (u) => [{ bend: u }]); run(150, () => [{ bend: 1 }]); expect([m.crouch, m.jumps]).toEqual([true, 0]); run(100, (u) => [{ bend: 1 - u }]); run(200, () => [{}]); expect([m.crouch, m.jumps]).toEqual([false, 1]); const small = m.power; run(900, () => [{ bend: 1 }]); run(200, () => [{}]); expect(m.jumps).toBe(2); expect(m.power).toBeGreaterThan(small); });
    it("spreading brakes, closing lets go, and it is never mixed up with a jump", () => { const { m, run } = player({ down }); run(400, () => [{ spread: 36 }]); expect(m.plough).toBe(true); run(400, () => [{}]); expect([m.plough, m.jumps]).toEqual([false, 0]); });
  });
  it("a small V is enough to brake if you hold your skis tight (a real peace sign photo measures 13 degrees apart)", () => { const { m, run } = player({ spread: 3 }); run(300, () => [{}]); expect(m.plough).toBe(false); run(400, () => [{ spread: 17 }]); expect(m.plough).toBe(true); });
  it("a small bend or shaky fingers do nothing", () => { const { m, run } = player(); run(3000, (u) => [{ bend: 0.15 + 0.1 * Math.sin(u * 50), lean: 3 * Math.sin(u * 70) }]); expect([m.jumps, m.crouch, m.plough]).toEqual([0, false, false]); expect(Math.abs(m.steer)).toBeLessThan(0.15); });
  it("works if your comfortable hold is a bit tilted", () => { const { m, run } = player({ lean: 15 }); run(200, () => [{}]); expect(Math.abs(m.steer)).toBeLessThan(0.1); });
  it("a very slow computer (2 pictures a second) can still get started", () => { const m = new Fingers(); for (let i = 0; i < 6; i++) m.push([hand()], i * 500); expect(m.rest).toBeTruthy(); });
  it("does not start while fingers are wide apart or still moving", () => { const m = new Fingers(); for (let i = 0; i < 40; i++) m.push([hand({ spread: 40 })], i * 33); expect(m.rest).toBeNull(); expect(m.wide).toBe(true); const q = new Fingers(); for (let i = 0; i < 40; i++) q.push([hand({ lean: 25 * Math.sin(i / 3) })], i * 33); expect(q.rest).toBeNull(); });
});

describe("feel", () => {
  const tip = (h: any, k: number) => ({ w: h.w, p: h.p.map((q: P) => ({ ...q, y: 0.5 + (q.y - 0.5) * k })) });
  it("tipping your hand toward the camera is not a brake", () => { const m = new Fingers(); let t = 0; for (let i = 0; i < 40; i++) m.push([hand()], (t += 33)); for (let i = 0; i < 40; i++) m.push([tip(hand(), 1 - i / 80)], (t += 33)); expect([m.plough, m.jumps, m.crouch]).toEqual([false, 0, false]); });
  it("a comfortable 20 degree lean turns well, and quick turns more than gentle", () => { const at = (f: string) => { const { m, run } = player(); m.feel = f; run(250, () => [{ lean: 20 }]); return m.steer; }; expect(at("normal")).toBeGreaterThan(0.55); expect(at("quick")).toBeGreaterThan(at("normal")); expect(at("gentle")).toBeLessThan(at("normal")); });
  it("steering answers within a tenth of a second", () => { const { m, run } = player(); run(100, () => [{ lean: 27 }]); expect(m.steer).toBeGreaterThan(0.6); });
  it("the jump fires while the fingers are still opening, only once", () => { const { m, run } = player(); run(300, () => [{ bend: 1 }]); expect(m.crouch).toBe(true); let first = 0; run(200, (u) => { if (m.jumps && !first) first = u; return [{ bend: 1 - u }]; }); run(500, () => [{}]); expect(m.jumps).toBe(1); expect(first).toBeGreaterThan(0); expect(first).toBeLessThan(0.95); });
  it("fingers that twist while bending do not swerve you, and you can still steer in a crouch", () => { const { m, run } = player(); let worst = 0; run(150, (u) => { worst = Math.max(worst, Math.abs(m.steer)); return [{ bend: u, lean: 14 * u }]; }); run(500, () => { worst = Math.max(worst, Math.abs(m.steer)); return [{ bend: 1, lean: 14 }]; }); expect(m.crouch).toBe(true); expect(worst).toBeLessThan(0.3); run(300, () => [{ bend: 1, lean: 40 }]); expect(m.steer).toBeGreaterThan(0.5); });
  it("a very big finger lean is a turn, never a crouch", () => { const { m, run } = player(); run(800, () => [{ lean: 55 }]); expect([m.crouch, m.jumps]).toEqual([false, 0]); expect(m.steer).toBe(1); });
  it("a hand that slowly droops does not start turning you", () => { const { m, run } = player(); run(20000, (u) => [{ lean: 14 * u }]); expect(Math.abs(m.steer)).toBeLessThan(0.3); });
  it("sliding the hand sideways turns, throwing it up hops once", () => { const { m, run } = player(); run(250, (u) => [{ at: [0.4 + 0.25 * u, 0.5] }]); expect(m.steer).toBeGreaterThan(0.25); expect(m.jumps).toBe(0); const q = player(); q.run(200, (u) => [{ at: [0.4, 0.5 - 0.22 * u] }]); q.run(500, (u) => [{ at: [0.4, 0.28 + 0.22 * u] }]); expect(q.m.jumps).toBe(1); });
});

describe("the pole", () => {
  const flick = (run: any, n: number) => { for (let i = 0; i < n; i++) { run(130, (u: number) => [{}, { ...STICK, tipUp: 0.9 * (1 - u) }]); run(260, (u: number) => [{}, { ...STICK, tipUp: 0.9 * u }]); } };
  it("every flick down is exactly one push, whichever order the camera lists the hands", () => { for (const turn of [false, true]) { const { m, run } = player(); const r = (ms: number, f: any) => run(ms, (u: number) => { const h = f(u); return turn ? h.reverse() : h; }); r(400, () => [{}, { ...STICK, tipUp: 0.9 }]); flick(r, 5); expect(m.pushes).toBe(5); expect(m.jumps).toBe(0); } });
  it("a still or slowly sinking hand is not a push", () => { const { m, run } = player(); run(1000, () => [{}, STICK]); run(3000, (u) => [{}, { ...STICK, tipUp: 1 - u }]); expect(m.pushes).toBe(0); });
  it("a slow camera that loses the pole hand for one picture still counts the push", () => { const { m, run } = player({}, 180); run(540, () => [{}, { ...STICK, tipUp: 0.9 }]); run(180, () => [{}]); run(360, () => [{}, STICK]); expect(m.pushes).toBe(1); });
  it("the hands keep their jobs when the ski hand drops out for a moment", () => { const { m, run } = player(); run(300, () => [{}, STICK]); run(260, () => [STICK]); expect(m.seen).toBe(false); expect(m.jumps).toBe(0); run(100, () => [{}, STICK]); expect(m.seen).toBe(true); expect(m.ski.x).toBeLessThan(0.6); });
  it("still works on a slow computer that sees 8 pictures a second", () => { const { m, run } = player({}, 125); run(500, () => [{}, { ...STICK, tipUp: 0.9 }]); run(125, () => [{}, STICK]); run(375, () => [{ bend: 1 }, STICK]); run(250, () => [{}, STICK]); expect([m.pushes, m.jumps]).toEqual([1, 1]); });
});

/** A simple robot skier: heads for the next gate, goes round things, and pushes if told to. */
function robot(run: any, { push = false, asleep = false } = {}) {
  const p = newSkier(), things = build(run); let gates = 0, missed = 0, hits = 0, wave = -45, caught = false, t = 0, air = 0;
  while (p.s < run.len && t < 400) { t += 1 / 60; const s0 = p.s, ahead = things.filter((o: any) => o.s > p.s + 0.5 && o.s < p.s + 45); let aim = ahead.find((o: any) => o.kind === "gate")?.x ?? middle(run, p.s + 15); const bad = ahead.find((o: any) => ["tree", "rock", "log", "snowman"].includes(o.kind) && o.s < p.s + 22 && Math.abs(o.x - (p.x + ((aim - p.x) * 0.5))) < o.w + 1.6), way = bad ? bad.x + (p.x > bad.x ? 1 : -1) * (bad.w + 2) : aim, dist = Math.max(6, ((bad || ahead.find((o: any) => o.kind === "gate"))?.s ?? p.s + 20) - p.s);
    const steer = asleep ? 0 : Math.max(-1, Math.min(1, Math.atan2(way - p.x - (middle(run, p.s + dist) - middle(run, p.s)) * run.help, dist) / 0.55)); if (ski(p, { steer, push: push && Math.floor(t * 60) % 40 === 0 ? 0.8 : 0 }, run, 1 / 60).includes("land")) air++;
    for (const o of things) { const k = meet(o, s0, p); if (!k) continue; o.done = true; if (o.kind === "ramp") launch(p, 6 + p.v * 0.14); else if (k === "in") gates++; else if (k === "out") missed++; else if (k === "hit" && ["tree", "rock", "log"].includes(o.kind) && !p.safe) { hits++; p.crash = 0.9; p.safe = 2.4; } }
    if (run.chase) { wave += Math.max(run.chase, (p.s - wave - 75) * 0.5) / 60; if (wave > p.s) { caught = true; break; } } }
  return { t, gates, missed, hits, caught, s: p.s, air };
}
describe("the mountains", () => {
  it("a good skier finishes every run, makes most gates and beats the clock", () => { for (const run of RUNS) { const r = robot(run, { push: true }); expect(r.s).toBeGreaterThanOrEqual(run.len); expect(r.caught).toBe(false); expect(r.gates / (r.gates + r.missed)).toBeGreaterThan(0.75); expect(r.t).toBeLessThan(run.par); expect(r.air).toBeGreaterThan(1); } });
  it("nobody gets stuck: with no steering at all you still reach the bottom, or the avalanche gets you", () => { for (const run of RUNS) { const r = robot(run, { asleep: true }); expect(r.s >= run.len || r.caught).toBe(true); } });
  it("runs are the same every time, stay inside the forest and always leave room to pass", () => { for (const run of RUNS) { const a = build(run); expect(a).toEqual(build(run)); for (const o of a) expect(Math.abs(o.u)).toBeLessThan(HALF); for (const o of a.filter((q: any) => ["tree", "rock", "log"].includes(q.kind))) { const row = a.filter((q: any) => ["tree", "rock", "log"].includes(q.kind) && Math.abs(q.s - o.s) < 5); let best = 0, at = -HALF; for (const b of row.map((q: any) => [q.u - q.w - 0.45, q.u + q.w + 0.45]).sort((m: any, n: any) => m[0] - n[0])) { best = Math.max(best, b[0] - at); at = Math.max(at, b[1]); } expect(Math.max(best, HALF - at)).toBeGreaterThan(4); } } });
});
describe("skiing", () => {
  const run = RUNS[1], go = (p: any, a: any, sec: number) => { const all: string[] = []; for (let i = 0; i < sec * 60; i++) all.push(...ski(p, a, run, 1 / 60)); return all; };
  it("tucking is faster, pushing is faster, a snowplough is slow", () => { const top = (a: any) => { const p = newSkier(); go(p, a, 9); return p.v; }; const plain = top({}); expect(top({ crouch: true })).toBeGreaterThan(plain * 1.1); expect(top({ plough: true })).toBeLessThan(plain * 0.5); const p = newSkier(); go(p, {}, 1); const v = p.v; ski(p, { push: 1 }, run, 1 / 60); expect(p.v).toBeGreaterThan(v + 1); });
  it("jumps go up and come down, and leaning in the air spins you", () => { const p = newSkier(); go(p, {}, 5); expect(ski(p, { jump: 1 }, run, 1 / 60)).toContain("jump"); const did = go(p, { steer: 1 }, 2); expect(did).toContain("spun"); expect(did.filter((d) => d === "land").length).toBe(1); expect(p.h).toBe(0); expect(p.landed.messy).toBe(false); expect(p.landed.spins).toBeGreaterThanOrEqual(1); expect(SPIN).toBeLessThan(1); });
  it("the forest stops you", () => { const p = newSkier(); go(p, { steer: 1 }, 20); expect(Math.abs(p.x - middle(run, p.s))).toBeLessThanOrEqual(EDGE + 0.5); });
  it("jumping clears logs and rocks but not trees", () => { const o = (kind: string) => ({ kind, s: 10, x: 0, w: 1 }), p = { ...newSkier(), s: 10.1, h: 1.4, air: true }; expect(meet(o("log"), 9.9, p)).toBe("over"); expect(meet(o("rock"), 9.9, p)).toBe("over"); expect(meet(o("tree"), 9.9, p)).toBe("hit"); expect(meet(o("log"), 9.9, { ...p, h: 0 })).toBe("hit"); });
});
describe("camera privacy", () => {
  it("the page can only talk to its own site, and nothing records the camera", () => { expect(read("index.html")).toContain(`content="connect-src 'self' blob: data:"`); for (const f of ["main.js", "fingers.js", "mountain.js", "scene.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); });
});
