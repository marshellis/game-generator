// Infinity Tower: punches are read fairly, the tower always gets harder, every attack can be survived, and the camera promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { Arms } from "../public/arcade/hand-wizard/kit/arms.js";
// @ts-expect-error plain JS module served to the browser
import * as R from "../public/arcade/hand-wizard/tower/rules.js";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8"), LEVELS = ["easy", "normal", "hard"];
type H = [number, number, number]; // x, y in shoulder-widths, and how stretched the arm is
const GUARD: [H, H] = [[-0.3, 0.45, 0.75], [0.3, 0.45, 0.75]];
function boxer(ms = 33) { const a = new Arms(), f = new R.Fists(); let t = 1000, n = 0; const step = (l: H, r: H, dx = 0, dy = 0) => { const j = () => Math.sin((n += 1.7)) * 0.03, q = (x: number, y: number, ext?: number) => ({ x: 0.66 + (x + dx) * 0.16, y: 0.5 - (y + dy) * 0.16, v: 1, ext: ext == null ? undefined : ext + j() }); a.push({ nose: q(0, 0.8), ls: q(-0.5, 0), rs: q(0.5, 0), l: q(...l), r: q(...r) }, (t += ms)); f.push(a, t); }; const hold = (time: number, l: H, r: H, dx = 0, dy = 0) => { for (let i = 0; i < time / ms; i++) step(l, r, dx, dy); }; hold(1500, ...GUARD); f.take(); return { a, f, hold }; }

describe("reading fists", () => {
  it("one punch straight at the camera counts once, on fast and slow cameras", () => { for (const ms of [33, 66, 125]) { const { f, hold } = boxer(ms); for (let i = 0; i < 6; i++) { const left = i % 2 === 0; hold(260, left ? [-0.1, 0.4, 1.5] : GUARD[0], left ? GUARD[1] : [0.1, 0.4, 1.5]); hold(330, ...GUARD); const got = f.take(); expect(got.length, `${ms} ms, punch ${i}`).toBe(1); expect(got[0].hand).toBe(left ? 0 : 1); } } });
  it("knows a hook and an uppercut", () => { const { f, hold } = boxer(); hold(300, [-1.4, 0.2, 0.7], GUARD[1]); f.take(); hold(200, [0.2, 0.4, 1.45], GUARD[1]); expect(f.take()[0]).toMatchObject({ hand: 0, kind: "hook" }); hold(400, GUARD[0], [0.35, -0.7, 0.7]); f.take(); hold(200, GUARD[0], [0.2, 0.9, 1.4]); expect(f.take()[0]).toMatchObject({ hand: 1, kind: "uppercut" }); });
  it("standing, guarding, ducking and stepping are never punches, and holding an arm out is only one", () => { const { f, hold } = boxer(); hold(1500, ...GUARD); expect(f.guard).toBe(true); hold(500, ...GUARD, 0, -0.7); expect(f.duck).toBe(true); hold(500, ...GUARD, 0.6); expect(f.lean).toBe(1); hold(500, ...GUARD, -0.6); expect(f.lean).toBe(-1); hold(400, ...GUARD); expect(f.lean).toBe(0); expect(f.duck).toBe(false); expect(f.take()).toEqual([]); hold(1500, [-0.1, 0.4, 1.5], GUARD[1]); expect(f.take().length).toBe(1); });
  it("learns each player's own punch", () => { const { f, hold } = boxer(); f.need = 0.3; for (let i = 0; i < 4; i++) { hold(260, [-0.1, 0.4, 1.2], GUARD[1]); hold(330, ...GUARD); } f.learn(); expect(f.need).toBeGreaterThan(0.2); expect(f.need).toBeLessThan(0.32); });
});

describe("the tower", () => {
  it("never stops getting harder, on every level, for hundreds of floors", () => { for (const l of LEVELS) for (let n = 1; n < 300; n++) { const a = R.rival(n, l), b = R.rival(n + 5, l); expect(b.hp).toBeGreaterThan(a.hp); expect(b.hurt).toBeGreaterThan(a.hurt); expect(b.wind).toBeLessThanOrEqual(a.wind); expect(b.rest).toBeLessThanOrEqual(a.rest); expect(b.combo).toBeGreaterThanOrEqual(a.combo); expect(a.boss).toBe(n % 5 === 0); expect(a.name).toBeTruthy(); expect(Number.isFinite(a.hp)).toBe(true); } });
  it("outgrows every power you can pick, so it really has no top", () => { const me = R.newMe(); for (let n = 1; n < 60; n++) me.got.power++; const hits = (n: number, p: number) => { const m = R.newMe(); m.got.power = p; return R.rival(n, "normal").hp / R.punch(m, { open: false, guard: false }, "straight").n; }; expect(hits(61, 60)).toBeGreaterThan(hits(31, 30) * 3); });
  it("leaves time to react, even very high up on Hard", () => { for (const l of LEVELS) for (const n of [1, 10, 50, 300]) for (const k of ["jab", "hook", "slam"]) expect(R.ATTACKS[k].wind * R.rival(n, l).wind).toBeGreaterThan(0.38); });
  it("each attack has an answer, and the hint is always right", () => { const st = { guard: false, duck: false, lean: 0 }; for (const [k, a] of Object.entries<any>(R.ATTACKS)) { const me = { ...st, ...{ block: { guard: true }, duck: { duck: true }, lean: { lean: 1 } }[a.main as "block"] }; expect(R.answer(k, me)).toBe(a.main === "block" ? "block" : "dodge"); expect(R.answer(k, st)).toBe("hit"); } expect(R.answer("hook", { ...st, lean: 1 })).toBe("hit"); expect(R.answer("slam", { ...st, guard: true })).toBe("break"); });
  it("open rivals take more, guards take less, tired fists are weak and a gold punch is huge", () => { const hit = (foe: any, o = {}) => R.punch({ ...R.newMe(), ...o }, { open: false, guard: false, ...foe }, "straight"); const n = hit({}).n; expect(hit({ open: true }).n).toBe(n * 2); expect(hit({ guard: true }).n).toBeLessThan(n / 3); expect(hit({}, { energy: 0 }).n).toBeLessThan(n / 2); const gold = hit({ guard: true }, { charge: 1 }); expect(gold.gold).toBe(true); expect(gold.n).toBe(n * 5); });
  it("offers three different powers, and each one does something", () => { for (let i = 0; i < 50; i++) expect(new Set(R.offer(Math.random).map((p: any) => p.id)).size).toBe(3); const me = R.newMe(); me.hp = 20; R.gain(me, "health"); expect(me.max).toBe(130); expect(me.hp).toBe(80); const soft = R.newMe(); R.gain(soft, "block"); expect(R.ouch(soft, "jab", "block", { hurt: 1 })).toBeLessThan(R.ouch(R.newMe(), "jab", "block", { hurt: 1 })); });
});

describe("promises", () => {
  it("the page only talks to its own site, records nothing, and has its card and leaderboard", () => { expect(read("tower/index.html")).toContain(`content="connect-src 'self' blob: data:"`); for (const f of ["tower/main.js", "tower/rules.js", "tower/fighter.js", "kit/arms.js"]) expect(read(f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|RTCPeer|WebSocket|sendBeacon/); expect(read("index.html")).toContain("./tower/index.html"); expect(read("tower/main.js")).toContain('board: "hand-wizard-tower"'); expect(fs.readFileSync(path.resolve(__dirname, "../src/lib/profile/scores.ts"), "utf8")).toContain('"hand-wizard-tower"'); });
});
