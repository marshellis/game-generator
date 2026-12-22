// Hand Wizard: the hand-shape rules, the waves, and the camera privacy promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { classify, CircleSpotter, Steady } from "../public/arcade/hand-wizard/gestures.js";
// @ts-expect-error plain JS module served to the browser
import { waveList, pickUpgrades, UPGRADES, TYPES } from "../public/arcade/hand-wizard/waves.js";
import { CAMERA_GAMES, frameAllow, loadArcadeGames } from "../src/lib/arcade";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard");
const read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");

/** A simple hand: wrist at the origin, each finger straight (up) or curled, turned by `turn` radians. */
function hand(up: number[], turn = 0) {
  const pts = [{ x: 0, y: 0 }, { x: -3, y: 2 }, { x: -4, y: 4 }, { x: -4, y: 5 }, { x: -4, y: 6 }];
  up.forEach((u, i) => { const x = -2 + i * 1.4; for (const y of u ? [8, 11, 13, 15] : [8, 10, 8, 6]) pts.push({ x, y }); });
  return pts.map((p) => ({ x: p.x * Math.cos(turn) - p.y * Math.sin(turn), y: p.x * Math.sin(turn) + p.y * Math.cos(turn), z: 0 }));
}

describe("hand shapes", () => {
  const cases: [string, number[]][] = [["open", [1, 1, 1, 1]], ["fist", [0, 0, 0, 0]], ["peace", [1, 1, 0, 0]], ["point", [1, 0, 0, 0]]];
  for (const [name, up] of cases) it(`${name} is recognised at any angle`, () => { for (let a = 0; a < 6.3; a += 0.5) expect(classify(hand(up, a))).toBe(name); });
  it("missing hands are 'none'", () => { expect(classify(null)).toBe("none"); expect(classify([])).toBe("none"); });
  it("one bad camera frame does not drop the shield", () => {
    const s = new Steady(80); s.push("fist", 0); expect(s.push("fist", 100)).toBe("fist"); expect(s.push("open", 133)).toBe("fist"); expect(s.push("fist", 166)).toBe("fist");
    s.push("open", 200); expect(s.push("open", 290)).toBe("open");
  });
});

describe("drawing a circle", () => {
  const draw = (f: (k: number) => [number, number], n = 40, ms = 1200) => { const c = new CircleSpotter(); let hit = 0; for (let i = 0; i <= n; i++) { const [x, y] = f(i / n); if (c.push(x, y, (i / n) * ms)) hit++; } return hit; };
  it("sees circles both ways, wobbly ones and ovals", () => {
    expect(draw((k) => [0.5 + 0.15 * Math.cos(k * 6.4), 0.5 + 0.15 * Math.sin(k * 6.4)])).toBe(1);
    expect(draw((k) => [0.5 + 0.15 * Math.cos(-k * 6.4), 0.5 + 0.15 * Math.sin(-k * 6.4)])).toBe(1);
    expect(draw((k) => { const r = 0.15 + 0.03 * Math.sin(k * 25); return [0.5 + r * Math.cos(k * 6.4), 0.5 + r * 0.75 * Math.sin(k * 6.4)]; })).toBe(1);
  });
  it("ignores straight swipes, zig-zags and a shaky still finger", () => {
    expect(draw((k) => [k, 0.5])).toBe(0);
    expect(draw((k) => [0.3 + 0.3 * Math.abs(((k * 4) % 2) - 1), 0.5 + k * 0.05])).toBe(0);
    expect(draw((k) => [0.5 + 0.01 * Math.sin(k * 90), 0.5 + 0.01 * Math.cos(k * 70)])).toBe(0);
  });
});

describe("waves and powers", () => {
  it("every wave has known monsters, and a boss comes every 5", () => {
    for (let w = 1; w <= 30; w++) { const l = waveList(w); expect(l.length).toBeGreaterThan(3); expect(l.length).toBeLessThan(40); for (const e of l) expect(TYPES[e.type]).toBeTruthy(); expect(l.some((e: { type: string }) => TYPES[e.type].boss)).toBe(w % 5 === 0); }
  });
  it("offers three different powers and never a finished one", () => {
    const taken = Object.fromEntries(UPGRADES.slice(0, 7).map((u: { id: string; max: number }) => [u.id, u.max]));
    expect(pickUpgrades(taken)).toHaveLength(2); expect(new Set(pickUpgrades({}).map((u: { id: string }) => u.id)).size).toBe(3);
  });
});

describe("camera privacy", () => {
  it("only Hand Wizard's frame may ask for the camera, and nobody gets the microphone", () => {
    expect([...CAMERA_GAMES]).toEqual(["hand-wizard"]);
    for (const g of loadArcadeGames(path.resolve(__dirname, "../public/arcade"))) { expect(/camera/.test(frameAllow(g.slug))).toBe(g.slug === "hand-wizard"); expect(frameAllow(g.slug)).not.toMatch(/microphone/); }
  });
  it("the page may only talk to its own site, and asks for no sound", () => {
    expect(read("index.html")).toContain(`content="connect-src 'self' blob: data:"`);
    expect(read("hands.js")).toContain("audio: false"); expect(read("hands.js")).not.toMatch(/MediaRecorder|toDataURL|toBlob/);
  });
  it("the hand-tracking library's usage logger stays switched off", () => {
    const lib = read("vendor/vision.mjs"); expect(lib).toContain("flush(t,e){this.j=[];t?.();return;"); expect(lib).not.toContain("odml.pa.googleapis.com");
  });
});
