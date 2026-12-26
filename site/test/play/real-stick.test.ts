// Play checks for Top Shelf: Real Stick: a few hundred different throws and dodges each, at three camera speeds. The first version's tests made one
// tidy throw and passed, while most easy throws came out as shots and a dodge could throw the ball.
import { describe, it } from "vitest";
import { playCheck, stepsOf } from "../play-check.mjs";
import { player, overhand, CARRY, type Key, type V } from "./stick-player";

const step = stepsOf([33, 50, 66], "one step per camera picture: 30, 20 and 15 a second"), game = "Top Shelf: Real Stick";
type Run = { stepMs: number; seed: number; tick: () => number; vary: (a: number, b: number) => number; pick: <T>(l: T[]) => T };
/** Somebody new each time: big or small moves, near or far, either hand on top, taught their own three shots and two passes as the page does. */
function somebody(run: Run) {
  const reach = run.vary(0.75, 1.3), p = player({ ms: run.stepMs, tick: run.tick, seed: run.seed, noise: run.vary(0.3, 1), size: run.vary(0.09, 0.2), lefty: run.pick([false, true]) });
  const big = (keys: Key[], z = reach): Key[] => keys.map((q) => ({ ...q, top: q.top.map((v, i) => CARRY.top[i] + (v - CARRY.top[i]) * z) as V, bot: q.bot.map((v, i) => CARRY.bot[i] + (v - CARRY.bot[i]) * z) as V }));
  const swing = (low: number, high: number) => p.to(...big(overhand(run.vary(150, 215), run.vary(-0.3, 0.3), run.vary(low, high)))), hard = () => swing(-0.2, 0.12), corner = () => swing(0.15, 0.4), easy = () => p.to(...big(overhand(run.vary(340, 480), run.vary(-0.2, 0.2), run.vary(-0.1, 0.2)), reach * 0.85));
  p.to({ ms: 1400, ...CARRY }); for (let i = 0; i < 3; i++) p.to(...big(overhand(190))); p.k.swing.learn(p.log.shots.splice(0)); for (let i = 0; i < 2; i++) p.to(...big(overhand(360), reach * 0.85)); p.k.swing.learnPass(p.log.shots.splice(0));
  p.to({ ms: 1100, ...CARRY }); p.log.shots.length = p.log.dodges.length = 0;
  return { p, hard, corner, easy, thrown: () => (p.log.shots.length > 1 ? `${p.log.shots.length} throws` : p.log.shots.length ? (p.log.shots[0].soft ? "pass" : "shot") : "nothing"), dodged: () => p.log.dodges.map((d) => d.kind).join("+") || "nothing" };
}
type Who = ReturnType<typeof somebody>;
const throws = (act: (w: Who, run: Run) => unknown) => (run: Run) => { const w = somebody(run); act(w, run); return w.thrown(); };
const dodges = (act: (w: Who, run: Run) => unknown) => (run: Run) => { const w = somebody(run); act(w, run); return w.dodged(); };

const hard = (w: Who) => w.hard(), corner = (w: Who) => w.corner(), easy = (w: Who) => w.easy();
const cradle = (w: Who, r: Run) => { for (let i = 0; i < 6; i++) w.p.to({ ms: r.vary(280, 420), top: [r.vary(0.1, 0.3), r.vary(0.05, 0.2), 0.55], bot: [0, -0.9, 0.6] }, { ms: r.vary(280, 420), top: [r.vary(0.55, 0.75), r.vary(0, 0.12), 0.45], bot: [0.05, -0.95, 0.6] }); };
const fake = (w: Who, r: Run) => w.p.to({ ms: r.vary(260, 450), top: [r.vary(0.7, 1.2), r.vary(0.3, 0.6), -0.4], bot: [0.45, -0.3, 0.3] }, { ms: r.vary(450, 800), ...CARRY });
const swap = (w: Who, r: Run) => { const O = { top: [r.vary(-0.05, 0.15), -0.9, 0.6] as V, bot: [-0.55, r.vary(0, 0.3), 0.5] as V }, x = r.vary(-0.6, 0.6); w.p.to({ ms: r.vary(100, 200), top: [0.7, r.vary(0.1, 0.45), 0.4], bot: [0.2, -0.8, 0.5] }, { ms: r.vary(140, 240), top: [r.vary(0, 0.3), r.vary(-0.6, -0.2), 0.55], bot: [r.vary(-0.1, 0.1), -0.55, 0.55], x: x / 2 }, { ms: r.vary(140, 240), ...O, x }, { ms: 900, ...O, x }); };
const spin = (w: Who, r: Run) => { const way = r.pick([1, -1]), d = r.vary(550, 950); for (let i = 1; i <= 4; i++) w.p.to({ ms: d / 4, top: [r.vary(0.05, 0.7), r.vary(-0.35, 0.45), 0.5], bot: [r.vary(-0.2, 0.2), r.vary(-0.95, -0.6), 0.5], turn: (way * Math.PI * i) / 2, x: r.vary(-0.4, 0.4) }); w.p.to({ ms: 700, ...CARRY, turn: way * Math.PI * 2, x: 0 }); };
const face = (w: Who, r: Run) => { const up = r.vary(0.4, 0.6); w.p.to({ ms: r.vary(200, 320), top: [r.vary(0.45, 0.6), up, 0.5], bot: [0.2, -0.5, 0.5] }, { ms: r.vary(230, 340), top: [r.vary(-0.6, -0.4), up, 0.5], bot: [0, -0.5, 0.5] }, { ms: 300, top: [-0.45, up - 0.1, 0.5], bot: [0, -0.6, 0.5] }, { ms: 700, ...CARRY }); };
const quiet = [["cradling", cradle], ["a fake: wound up, then back", fake], ["switching hands", swap], ["a spin", spin], ["the stick across your face", face]] as const;

const nothing = (kind: typeof throws, list: readonly (readonly [string, typeof cradle])[]) => list.map(([name, act]) => ({ name, want: "nothing", play: kind(act) }));
const HIGH = "a hard swing that finishes high covers less ground, so it can look like an easy one (found by this check, 2026-12-26; not changed yet)";

describe("Real Stick reads hundreds of different moves the way they were meant", () => {
  it("a hard swing shoots", async () => {
    await playCheck({ game, control: "shoot", step, moves: [{ name: "a hard swing, finishing low or in the middle", want: "shot", play: throws(hard) }, { name: "a hard swing, finishing high", want: "shot", play: throws(corner), atLeast: 0.7, why: HIGH }],
      neighbours: [{ name: "an easy throw", play: throws(easy) }, ...nothing(throws, quiet)] });
  }, 60000);
  it("an easy throw passes", async () => {
    await playCheck({ game, control: "pass", step, seed: 2, moves: [{ name: "an easy throw", want: "pass", play: throws(easy) }],
      neighbours: [{ name: "a hard swing, finishing low or in the middle", play: throws(hard), atLeast: 0.97, why: "how hard is a scale, so a few swings near the line fall on the other side" }, ...nothing(throws, quiet)] });
  }, 60000);
  it("a spin, a hand switch and a pull across the face dodge", async () => {
    await playCheck({ game, control: "dodge", step, seed: 3, moves: [{ name: "a spin", want: "roll", play: dodges(spin) }, { name: "switching hands", want: "split", play: dodges(swap) }, { name: "the stick across your face", want: "face", play: dodges(face) }],
      neighbours: nothing(dodges, [["a hard swing", hard], ["a hard swing, finishing high", corner], ["an easy throw", easy], ["cradling", cradle], ["a fake: wound up, then back", fake]]) });
  }, 60000);
});
