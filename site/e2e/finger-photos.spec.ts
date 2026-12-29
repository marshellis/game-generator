// Finger Ski on photos of real hands: the camera model, the finger reader and the tricks, as in the game. The made-up hands of
// test/finger-ski.test.ts cannot show a mistake in what the camera model really answers. More about the photos: docs/testing.md.
import { test, expect, type Page } from "@playwright/test";
import { ORIGINS } from "../playwright.config";
import { openTracker, type Held } from "./hand-photos";

const games = process.env.E2E_GAMES ?? "all";
test.skip(({ browserName }) => browserName !== "chromium", "one engine is enough: it is our reading of the hand that is tested");
test.skip(!["all", ""].includes(games) && !games.split(",").includes("hand-wizard"), "Finger Ski did not change");

const start = (page: Page) => openTracker(page, ORIGINS.PLAY, "/arcade/hand-wizard/ski/fingers.js", "CameraFingers");
/** Shows each step's hands for so many pictures; a second set of hands means: move from the first to the second. Answers what the game knows after each step. */
const film = (page: Page, steps: [pictures: number, from: Held[], to?: Held[]][]) => page.evaluate((steps) => {
  const { tracker, show } = (window as any).hands, m = tracker.moves;
  return steps.map(([n, from, to]) => {
    for (let i = 1; i <= n; i++) show(from.map((h: any, k: number) => { const b: any = to?.[k] ?? h, at = (key: string, d: number) => (h[key] ?? d) + ((b[key] ?? d) - (h[key] ?? d)) * (i / n); return { photo: h.photo, turn: at("turn", 0), x: at("x", 0.5), y: at("y", 0.62), size: at("size", 0.22) }; }));
    return { hands: tracker.raw.length, skis: m.shape, ready: !!m.rest, steer: m.steer, crouch: m.crouch, plough: m.plough, jumps: m.jumps, pushes: m.pushes };
  });
}, steps);
const SKIS: Held = { photo: "two-together" };

test("each real hand is read as what it shows", async ({ page }) => {
  await start(page);
  const read = await page.evaluate(async () => {
    const { tracker, show } = (window as any).hands, { readSkis } = await import(/* @vite-ignore */ "/arcade/hand-wizard/ski/fingers.js" as string), { classify } = await import(/* @vite-ignore */ "/arcade/hand-wizard/gestures.js" as string);
    const out: Record<string, unknown[]> = {};
    for (const photo of ["two-together", "two-apart", "point", "fist", "open"]) for (const turn of [-15, 0, 15]) { for (let i = 0; i < 4; i++) show([{ photo, turn }]); const h = tracker.raw[0]; (out[photo] ??= []).push(h ? `${classify(h.w)}, ${readSkis(h.w, h.p).isSkis ? "skis" : "not skis"}` : "no hand"); }
    return out;
  });
  const three = (s: string) => [s, s, s];
  expect(read).toEqual({ "two-together": three("peace, skis"), "two-apart": three("peace, skis"), point: three("gun, not skis"), fist: three("fist, not skis"), open: three("open, not skis") });
});

test("a real hand steers both ways, brakes, crouches and jumps once", async ({ page }) => {
  await start(page);
  const [hold, left, , right, back, wide, closed, down, up] = await film(page, [
    [26, [SKIS]], [6, [SKIS], [{ ...SKIS, turn: 25 }]], [8, [{ ...SKIS, turn: 25 }], [SKIS]], [6, [SKIS], [{ ...SKIS, turn: -25 }]], [12, [{ ...SKIS, turn: -25 }], [SKIS]],
    [12, [{ photo: "two-apart", turn: -25 }]], [12, [SKIS]], [12, [{ photo: "fist" }]], [8, [SKIS]],
  ]);
  expect(hold).toMatchObject({ hands: 1, skis: true, ready: true, crouch: false, plough: false, jumps: 0 }); expect(Math.abs(hold.steer)).toBeLessThan(0.15);
  expect(left.steer).toBeLessThan(-0.6); expect(right.steer).toBeGreaterThan(0.6); expect(Math.abs(back.steer)).toBeLessThan(0.25); // the picture is mirrored, like a mirror
  expect(wide).toMatchObject({ plough: true, jumps: 0 }); expect(closed).toMatchObject({ plough: false, jumps: 0 });
  expect(down).toMatchObject({ crouch: true, jumps: 0 }); expect(up).toMatchObject({ crouch: false, jumps: 1 });
});

test("the other real hand is the pole: a flick down is one push, holding it still is none", async ({ page }) => {
  await start(page);
  const a: Held = { ...SKIS, x: 0.25, size: 0.24 }, pole: Held = { photo: "point", x: 0.77, y: 0.42, size: 0.22 }, low = { ...pole, y: 0.7 };
  const [, still, flick, lifted, again] = await film(page, [[26, [a]], [15, [a, pole]], [5, [a, pole], [a, low]], [12, [a, low], [a, pole]], [5, [a, pole], [a, low]]]);
  expect(still).toMatchObject({ hands: 2, ready: true, pushes: 0 }); expect(flick.pushes).toBe(1); expect(lifted.pushes).toBe(1); expect(again.pushes).toBe(2); expect(again.jumps).toBe(0);
});

for (const trick of ["", "Backflip", "Spread eagle", "360 spin"]) test(`a jump with real hands: ${trick || "no trick"}`, async ({ page }) => {
  await start(page);
  const name = await page.evaluate(async (trick) => {
    const { tracker, show } = (window as any).hands, m = tracker.moves, { RUNS, newSkier, ski, launch } = await import(/* @vite-ignore */ "/arcade/hand-wizard/ski/mountain.js" as string), park = RUNS.find((r: any) => r.id === "park");
    const skis = { photo: "two-together" }, apart = { photo: "two-apart", turn: -25 }, fist = { photo: "fist" };
    /** One jump: `hand(t)` is the hand held up t seconds after take-off, in slow motion like the game's coach. */
    const perform = (hand: (t: number) => any) => {
      m.reset(); for (let i = 0; i < 26; i++) show([skis]);
      const p: any = { ...newSkier(), s: 100, v: 18 }; launch(p, 10.5); m.flying = true; let n = m.pushes;
      for (let t = 0; p.air && t < 4; t += 0.033) { show([hand(t)]); for (let i = 0; i < 4; i++) { const push = m.pushes !== n ? m.pushPower : 0; n = m.pushes; ski(p, { steer: m.steer, crouch: m.crouch, plough: m.plough, push }, park, (0.033 / 4) * 0.62); } }
      m.flying = false; return p.landed.name;
    };
    const during = (t: number, a: number, b: number) => t > a && t < b;
    const moves: Record<string, (t: number) => any> = { "": () => skis, Backflip: (t) => (during(t, 0.3, 0.9) ? fist : skis), "Spread eagle": (t) => (during(t, 0.3, 0.9) ? apart : skis), "360 spin": (t) => (during(t, 0.2, 0.8) ? { ...skis, turn: 28 } : skis) };
    return perform(moves[trick]);
  }, trick);
  expect(name).toBe(trick);
});
