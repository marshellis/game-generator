// Finger Ski: fingers become skis and a pole, the ski physics, runs that can always be finished, and the same camera promises as Hand Wizard.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Fingers, readSkis } from "../public/arcade/hand-wizard/ski/fingers.js";
// @ts-expect-error plain JS module served to the browser
import { RUNS, HALF, EDGE, middle, build, newSkier, ski, meet, launch, SPIN, sum, board, fall, wall, LIP, ground, bump, bounce } from "../public/arcade/hand-wizard/ski/mountain.js";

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
const RACES = RUNS.filter((r: any) => !r.free && !r.bumps);
describe("the mountains", () => {
  it("a good skier finishes every race, makes most gates and beats the clock", () => { for (const run of RACES) { const r = robot(run, { push: true }); expect(r.s).toBeGreaterThanOrEqual(run.len); expect(r.caught).toBe(false); expect(r.gates / (r.gates + r.missed)).toBeGreaterThan(0.75); expect(r.t).toBeLessThan(run.par); expect(r.air).toBeGreaterThan(1); } });
  it("nobody gets stuck: with no steering at all you still reach the bottom, or the avalanche gets you", () => { for (const run of RACES) { const r = robot(run, { asleep: true }); expect(r.s >= run.len || r.caught).toBe(true); } });
  it("runs are the same every time, stay inside the forest and always leave room to pass", () => { for (const run of RUNS) { const a = build(run); expect(a).toEqual(build(run)); for (const o of a) expect(Math.abs(o.u)).toBeLessThan(HALF); for (const o of a.filter((q: any) => ["tree", "rock", "log"].includes(q.kind))) { const row = a.filter((q: any) => ["tree", "rock", "log"].includes(q.kind) && Math.abs(q.s - o.s) < 5); let best = 0, at = -HALF; for (const b of row.map((q: any) => [q.u - q.w - 0.45, q.u + q.w + 0.45]).sort((m: any, n: any) => m[0] - n[0])) { best = Math.max(best, b[0] - at); at = Math.max(at, b[1]); } expect(Math.max(best, HALF - at)).toBeGreaterThan(4); } } });
});
describe("skiing", () => {
  const run = RUNS[1], go = (p: any, a: any, sec: number) => { const all: string[] = []; for (let i = 0; i < sec * 60; i++) all.push(...ski(p, a, run, 1 / 60)); return all; };
  it("tucking is faster, pushing is faster, a snowplough is slow", () => { const top = (a: any) => { const p = newSkier(); go(p, a, 9); return p.v; }; const plain = top({}); expect(top({ crouch: true })).toBeGreaterThan(plain * 1.1); expect(top({ plough: true })).toBeLessThan(plain * 0.5); const p = newSkier(); go(p, {}, 1); const v = p.v; ski(p, { push: 1 }, run, 1 / 60); expect(p.v).toBeGreaterThan(v + 1); });
  it("jumps go up and come down, and leaning in the air spins you", () => { const p = newSkier(); go(p, {}, 5); expect(ski(p, { jump: 1 }, run, 1 / 60)).toContain("jump"); const did = go(p, { steer: 1 }, 2); expect(did).toContain("spun"); expect(did.filter((d) => d === "land").length).toBe(1); expect(p.h).toBe(0); expect(p.landed.messy).toBe(false); expect(p.landed.spins).toBeGreaterThanOrEqual(1); expect(SPIN).toBeLessThan(1); });
  it("the forest stops you", () => { const p = newSkier(); go(p, { steer: 1 }, 20); expect(Math.abs(p.x - middle(run, p.s))).toBeLessThanOrEqual(EDGE + 0.5); });
  it("jumping clears logs and rocks but not trees", () => { const o = (kind: string) => ({ kind, s: 10, x: 0, w: 1 }), p = { ...newSkier(), s: 10.1, h: 1.4, air: true }; expect(meet(o("log"), 9.9, p)).toBe("over"); expect(meet(o("rock"), 9.9, p)).toBe("over"); expect(meet(o("tree"), 9.9, p)).toBe("hit"); expect(meet(o("log"), 9.9, { ...p, h: 0 })).toBe("hit"); });
});
describe("tricks", () => {
  const park = RUNS.find((r: any) => r.id === "park"), pipe = RUNS.find((r: any) => r.id === "pipe");
  /** Fly once: f(time in the air) says what the fingers do. */
  const fly = (up: number, f: (t: number) => any) => { const p: any = { ...newSkier(), s: 100, v: 18 }; launch(p, up); let t = 0; while (p.air && t < 5) { ski(p, f(t), park, 1 / 60); t += 1 / 60; } return p.landed; };
  const hold = (a: any, from = 0.1, to = 0.6) => (t: number) => (t > from && t < to ? a : {});
  it("each finger move is its own trick", () => {
    expect(fly(9, hold({ crouch: true })).name).toBe("Backflip"); expect(fly(9, hold({ steer: 1 })).name).toBe("360 spin"); expect(fly(9, hold({ crouch: true, steer: -1 })).name).toBe("Cork 360"); expect(fly(9, hold({ plough: true })).name).toBe("Spread eagle");
    expect(fly(9, (t) => (t > 0.1 && t < 0.12 ? { push: 0.8 } : {})).name).toBe("Grab"); expect(fly(9, (t) => ({ push: t > 0.1 && t < 0.13 ? 0.8 : 0, crouch: t > 0.25 && t < 0.6 })).name).toBe("Front flip");
  });
  it("leaning just before or after the bend still gives a cork", () => { for (const [a, b] of [[0.1, 0.22], [0.22, 0.1]]) expect(fly(10, (t) => ({ steer: t > a && t < 0.7 ? 1 : 0, crouch: t > b && t < 0.7 })).name).toBe("Cork 360"); });
  it("a big kicker has time for a double, and more tricks are worth more", () => { const two = fly(13, hold({ crouch: true }, 0.1, 1.2)); expect(two.name).toBe("Double Backflip"); expect(two.messy).toBe(false); expect(two.points).toBeGreaterThan(fly(13, hold({ crouch: true })).points * 2); expect(sum({ done: ["cork"], grabs: 1, eagle: 0 }).points).toBeGreaterThan(1000); });
  it("riding into the jump crouched is not a flip until you open up", () => { const p: any = { ...newSkier(), s: 100, v: 18 }; launch(p, 9, { crouch: true }); while (p.air) ski(p, { crouch: true }, park, 1 / 60); expect(p.landed.name).toBe(""); });
  it("starting a flip too late is a bail, and a plain jump never is", () => { const late = fly(9, (t) => ({ crouch: t > 0.76 })); expect(late.bail).toBe(true); expect(fly(9, () => ({})).messy).toBe(false); });
  it("rails: hands still is fine on a short one, a hard lean slips off, a snap jumps off", () => { const go = (long: number, a: any) => { const p: any = { ...newSkier(), s: 100, v: 15 }; board(p, { kind: "rail", s: 100, x: 0, long }); let n = 0; while (p.rail && n++ < 600) ski(p, a, park, 1 / 60); return p; }; expect(go(18, {}).slid.slip).toBe(false); expect(go(30, { steer: 1 }).slid.slip).toBe(true); expect(go(18, { jump: 1 }).slid.jump).toBe(true); expect(go(18, {}).air).toBe(true); });
  it("the pipe: lean at a wall, fly off the lip, land heading back, all the way down", () => {
    const p: any = newSkier(); let side = 1, t = 0, flips = 0, lips = 0; while (p.s < pipe.len && t < 200) { t += 1 / 60; const e = ski(p, { steer: p.air ? 0 : side, crouch: p.air && p.airT > 0.1 && p.airT < 0.5 }, pipe, 1 / 60); if (e.includes("lip")) { lips++; expect(Math.sign(p.x - middle(pipe, p.s))).toBe(side); } if (e.includes("land")) { if (p.landed.name === "Backflip") flips++; expect(p.landed.messy).toBe(false); side = -side; } expect(Math.abs(p.x - middle(pipe, p.s))).toBeLessThanOrEqual(LIP + 0.01); }
    expect(p.s).toBeGreaterThanOrEqual(pipe.len); expect(lips).toBeGreaterThan(8); expect(flips).toBeGreaterThan(lips * 0.7); expect(t).toBeLessThan(110); expect(wall(pipe, 300, 10.6)).toBeGreaterThan(3.5); expect(ground(pipe, 300, 0)).toBeLessThan(ground(pipe, 300, 10));
  });
  it("doing nothing still gets you to the bottom of the park and the pipe, and falling resets everything", () => { for (const run of [park, pipe]) { const p: any = newSkier(), T = build(run); let t = 0, air = 0, rails = 0; while (p.s < run.len && t < 200) { t += 1 / 60; const s0 = p.s; ski(p, {}, run, 1 / 60); for (const o of T) { if (!meet(o, s0, p)) continue; o.done = true; if (o.kind === "ramp") { launch(p, 9); air++; } if (o.kind === "rail") { board(p, o); rails++; } } } expect(p.s).toBeGreaterThanOrEqual(run.len); expect(t).toBeLessThan(110); if (run === park) { expect(air).toBeGreaterThan(3); } } const q: any = newSkier(); launch(q, 9); q.done = ["back"]; fall(q); expect([q.air, q.done.length, q.h]).toEqual([false, 0, 0]); });
});
describe("more tricks", () => {
  const park = RUNS.find((r: any) => r.id === "park"), fly = (up: number, f: (t: number) => any) => { const p: any = { ...newSkier(), s: 100, v: 18 }; launch(p, up); let t = 0; while (p.air && t < 5) { ski(p, f(t), park, 1 / 60); t += 1 / 60; } return p.landed; }, at = (t: number, a: number, b: number) => t > a && t < b, tap = (t: number, a: number) => (Math.round(t * 60) === Math.round(a * 60) ? 0.8 : 0);
  it("flick then bend and lean is a misty, whichever of bend and lean comes first", () => { for (const [a, b] of [[0.25, 0.25], [0.25, 0.4], [0.4, 0.25]]) expect(fly(10.5, (t) => ({ push: tap(t, 0.1), crouch: at(t, a, 0.7), steer: at(t, b, 0.7) ? 1 : 0 })).name).toBe("Misty"); });
  it("spread and lean is a Lincoln loop, whichever comes first", () => { for (const [a, b] of [[0.1, 0.1], [0.1, 0.35], [0.25, 0.1]]) expect(fly(10, (t) => ({ plough: at(t, a, 0.7), steer: at(t, b, 0.7) ? -1 : 0 })).name).toBe("Lincoln loop"); });
  it("a flick while spread is a daffy, two flicks are a truck driver, one is still a grab", () => { expect(fly(9, (t) => ({ plough: at(t, 0.1, 0.9), push: tap(t, 0.25) })).name).toBe("Daffy"); expect(fly(9, (t) => ({ push: tap(t, 0.1) + tap(t, 0.6) })).name).toBe("Truck driver"); expect(fly(9, (t) => ({ push: tap(t, 0.1) })).name).toBe("Grab"); });
  it("opening up and spreading during a backflip is a layout, worth more, even with a little lean", () => { const lay = fly(9.5, (t) => ({ crouch: at(t, 0.1, 0.35), plough: at(t, 0.5, 1.2), steer: at(t, 0.5, 0.7) ? 0.6 : 0 })); expect(lay.name).toBe("Layout backflip"); expect(lay.points).toBe(800); });
  it("every trick fits on the smallest kicker", () => { for (const a of [{ crouch: true }, { steer: 1 }, { crouch: true, steer: 1 }, { plough: true, steer: 1 }]) expect(fly(8.5, (t) => (at(t, 0.3, 0.6) ? a : {})).messy).toBe(false); });
});
describe("new tricks from finger movements to the landing", () => {
  const park = RUNS.find((r: any) => r.id === "park"), ramp = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  /** Made-up hands go through the finger reader and into a jump, in slow motion like the game's coach. */
  const perform = (step: number, ski1: (t: number) => any, tip: (t: number) => number = () => 0.9) => { const { m, run } = player({}, step); run(500, () => [{}, { ...STICK, tipUp: 0.9 }]); const p: any = { ...newSkier(), s: 100, v: 18 }; launch(p, 10.5); let t = 0, n = m.pushes; while (p.air && t < 4) { m.flying = true; run(step, () => [ski1(t), { ...STICK, tipUp: tip(t) }]); for (let i = 0; i < 4; i++) { const push = m.pushes !== n ? m.pushPower : 0; n = m.pushes; ski(p, { steer: m.steer, crouch: m.crouch, plough: m.plough, push }, park, (step / 4000) * 0.62); } t += step / 1000; } return p.landed.name; };
  const down = (t: number, a: number) => 0.9 * (1 - ramp(t, a, a + 0.13) + ramp(t, a + 0.16, a + 0.36));
  for (const step of [33, 66]) it(`at ${Math.round(1000 / step)} pictures a second`, () => {
    expect(perform(step, (t) => ({ spread: 8 + 28 * ramp(t, 0.2, 0.35), lean: 28 * ramp(t, 0.2, 0.35) * (1 - ramp(t, 0.9, 1)) }))).toBe("Lincoln loop");
    expect(perform(step, (t) => ({ spread: 8 + 28 * ramp(t, 0.1, 0.25) }), (t) => down(t, 0.5))).toBe("Daffy");
    expect(perform(step, () => ({}), (t) => Math.min(down(t, 0.2), down(t, 0.75)))).toBe("Truck driver");
    expect(perform(step, (t) => ({ bend: ramp(t, 0.4, 0.52) * (1 - ramp(t, 1, 1.1)), lean: 30 * ramp(t, 0.35, 0.5) * (1 - ramp(t, 1, 1.1)) }), (t) => down(t, 0.15))).toBe("Misty");
    expect(perform(step, (t) => ({ bend: ramp(t, 0.15, 0.27) * (1 - ramp(t, 0.45, 0.55)), spread: 8 + 28 * ramp(t, 0.55, 0.65) * (1 - ramp(t, 1.4, 1.5)) }))).toBe("Layout backflip");
    for (const late of [-0.1, 0, 0.1]) expect(perform(step, (t) => ({ bend: ramp(t, 0.3, 0.42) * (1 - ramp(t, 0.9, 1)), lean: 30 * ramp(t, 0.3 + late, 0.42 + late) * (1 - ramp(t, 0.9, 1)) }))).toBe("Cork 360");
    expect(perform(step, (t) => ({ bend: ramp(t, 0.3, 0.42) * (1 - ramp(t, 0.9, 1)), lean: 12 * ramp(t, 0.3, 0.42) * (1 - ramp(t, 0.9, 1)) }))).toBe("Backflip"); // fingers that twist a little are still a backflip
  });
});
describe("moguls", () => {
  const run = RUNS.find((r: any) => r.bumps);
  const ride = (how: string) => { const p: any = newSkier(), T = build(run), n = { in: 0, hit: 0, over: 0, air: 0 } as any; let t = 0; while (p.s < run.len && t < 200) { t += 1 / 60; const s0 = p.s, o = T.find((q: any) => q.kind === "row" && !q.done && q.s > p.s && q.s < p.s + 14), dx = o ? o.x + o.gap - p.x : 0; const steer = how === "weave" ? Math.max(-1, Math.min(1, Math.atan2(dx, Math.max(4, (o?.s ?? 0) - p.s)) / 0.6)) : 0; if (ski(p, { steer }, run, 1 / 60).includes("land") && p.landed.air > 1) n.air++; for (const q of T) { const k = meet(q, s0, p); if (!k) continue; q.done = true; if (q.kind === "ramp") launch(p, 10); if (q.kind === "row") { n[k]++; if (k === "hit") bounce(p); } } } return { ...n, t, s: p.s }; };
  it("following the stars weaves past the bumps, under the clock, with two big jumps", () => { const r = ride("weave"); expect(r.s).toBeGreaterThanOrEqual(run.len); expect(r.in).toBeGreaterThan(r.hit * 8); expect(r.in).toBeGreaterThan(45); expect(r.air).toBe(2); expect(r.t).toBeLessThan(run.par); });
  it("going straight bounces a lot but still gets to the bottom, and no straight line misses every bump", () => { const r = ride("straight"); expect(r.s).toBeGreaterThanOrEqual(run.len); expect(r.hit).toBeGreaterThan(8); const rows = build(run).filter((o: any) => o.kind === "row"); for (let u = -HALF; u <= HALF; u += 0.25) expect(rows.filter((o: any) => o.at.some((c: number) => Math.abs(c - u) < o.w)).length).toBeGreaterThan(rows.length * 0.3); });
  it("the bumps you see are the bumps you hit, with none where you jump and land", () => { for (const o of build(run)) { if (o.kind === "row") { expect(bump(run, o.s, o.x + o.at[2])).toBeGreaterThan(0.8); expect(bump(run, o.s, o.x + o.gap)).toBeLessThan(0.1); } if (o.kind === "ramp") for (let d = -12; d < 45; d++) expect(bump(run, o.s + d, middle(run, o.s + d))).toBe(0); } });
  it("a snap on top of a bump throws you high enough for a flip; a bounce never starts a trick", () => { const o = build(run).find((q: any) => q.kind === "row"), p: any = { ...newSkier(), s: o.s, x: o.x + o.at[2], v: 12 }; expect(ski(p, { jump: 0.4 }, run, 1 / 60)).toContain("pop"); let t = 0; while (p.air) { t += 1 / 60; ski(p, { crouch: t > 0.15 && t < 0.6 }, run, 1 / 60); } expect(p.landed.name).toBe("Backflip"); bounce(p); while (p.air) ski(p, { steer: 1 }, run, 1 / 60); expect([p.landed.name, p.landed.messy]).toEqual(["", false]); });
});
describe("camera privacy", () => {
  it("the page can only talk to its own site, and nothing records the camera", () => { expect(read("index.html")).toContain(`content="connect-src 'self' blob: data:"`); for (const f of ["main.js", "fingers.js", "mountain.js", "scene.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); });
});
