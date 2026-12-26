// The play check must refuse to pass when it did not really look. Each of these once let a broken control through.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { measure, playCheck, stepFrom, stepsOf, tally } from "./play-check.mjs";

const step = stepsOf([16, 33], "screen refresh");
/** A pretend game: a flick faster than 5 jumps. */
const flick = (from: number, to: number) => (run: any) => { run.tick(); return run.vary(from, to) > 5 ? "jump" : "nothing"; };
const good = (more = {}) => ({ game: "pretend", control: "jump", step, moves: [{ name: "a flick", want: "jump", play: flick(6, 9) }], neighbours: [{ name: "a nudge", want: "nothing", play: flick(1, 4) }], ...more });

describe("the play check", () => {
  it("passes a control that works, and prints what it covered", async () => { const r = await measure(good()); expect(r.ok).toBe(true); expect(r.checks).toBe(300); expect(r.text).toContain("time step 16, 33 ms (screen refresh)"); expect(r.text).toContain("covered: 300 varied runs, 300 game steps, 1 ways to do it, 1 neighbouring moves. PASSED"); });
  it("fails a control that is missed too often, or set off by a neighbour even once, and names the first bad run", async () => {
    const missed = await measure(good({ moves: [{ name: "a flick", want: "jump", play: flick(4.5, 9) }] })); expect(missed.ok).toBe(false); expect(missed.text).toMatch(/FAIL {2}a flick -> jump: 1\d\d of 200 .* Took it for nothing \d+x; first: run \d+ at (16|33) ms/);
    let n = 0; const once = (run: any) => { run.tick(); run.vary(0, 1); return ++n === 40 ? "jump" : "nothing"; }; const r = await measure(good({ neighbours: [{ name: "a nudge", play: once }] })); expect(r.ok).toBe(false); expect(r.text).toContain("99 of 100 (99%, needs 100%)"); await expect(playCheck(good({ moves: [{ name: "a flick", want: "jump", play: flick(1, 4) }] }))).rejects.toThrow(/0 of 200/);
  });
  it("exactly the share that is needed passes, one run fewer fails", async () => { for (const [wrong, ok] of [[10, true], [11, false]] as const) { let n = 0; const play = (run: any) => { run.tick(); run.vary(0, 1); return n++ < wrong ? "nothing" : "jump"; }; expect((await measure(good({ moves: [{ name: "a flick", want: "jump", play }] }))).ok).toBe(ok); } });
  it("refuses to run when it would prove nothing", async () => {
    const flat = (run: any) => { run.tick(); return "jump"; }, still = (run: any) => { run.vary(0, 1); return "jump"; }, move = (more: object) => good({ moves: [{ name: "a flick", want: "jump", play: flick(6, 9), ...more }] });
    for (const [o, why] of [[good({ moves: [] }), /no moves/], [good({ neighbours: [] }), /no neighbouring moves/], [move({ runs: 199 }), /199 runs; at least 200/], [move({ play: flat }), /same move again and again/], [move({ play: still }), /never called tick/], [move({ play: (r: any) => { r.tick(); r.vary(0, 1); } }), /not a word/],
      [move({ atLeast: 0.5 }), /say why/], [good({ step: 33 }), /stepFrom/], [good({ controls: "x" }), /has no "controls"/], [good({ neighbours: [{ name: "a nudge", want: "jump", play: flick(1, 4) }] }), /can't want "jump"/], [good({ neighbours: [{ name: "a nudge", want: "nothing", play: flick(1, 4), runs: 99 }] }), /at least 100/]] as [any, RegExp][]) await expect(measure(o), String(why)).rejects.toThrow(why);
  });
  it("a known weak spot is printed as weak, never as a plain pass", async () => { const r = await measure(good({ moves: [{ name: "a flick", want: "jump", play: flick(4, 9), atLeast: 0.6, why: "slow flicks" }] })); expect(r.ok).toBe(true); expect(r.weak).toBe(1); expect(r.text).toMatch(/WEAK {2}a flick .* Known: slow flicks/); expect(r.text).toContain("PASSED, but 1 known weak"); });
  it("takes the time step from the game's own file, and stops when it can't", () => {
    const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "step-")), "game.js"); fs.writeFileSync(f, "const STEP = 1 / 120;"); expect(stepFrom(f, /STEP = 1 \/ (\d+)/, (n: string) => 1000 / +n).ms[0]).toBeCloseTo(8.333, 2); expect(() => stepFrom(f, /TICK = (\d+)/)).toThrow(/nothing matches/); fs.writeFileSync(f, "STEP = 1 / 60; STEP = 1 / 120;"); expect(() => stepFrom(f, /STEP = 1 \/ (\d+)/)).toThrow(/2 different time steps/);
    expect(() => stepsOf([33], "camera pictures")).toThrow(/at least two/);
  });
  it("a robot that checked nothing, or whose page had errors, fails", () => { const out: string[] = [], one = () => tally((s: string) => out.push(s)); expect(one().done()).toBe(1); expect(out.at(-1)).toContain("ran no checks"); const a = one(); a.check(true, "x"); expect(a.done()).toBe(0); expect(a.done(["boom"])).toBe(1); const b = one(); b.check(true, "x"); b.check(false, "y"); expect(b.done()).toBe(1); });
});
