import { describe, expect, it } from "vitest";
// @ts-expect-error a plain browser script: it puts TF on the global
import "../public/arcade/trollfight/logic.js";
const TF = (globalThis as any).TF;
const dice = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const at = (x: number, z: number, y = 0) => ({ ...TF.spawn(0), x, y, z });
const inBox = (x: number, z: number) => TF.BOXES.some((b: any) => Math.abs(x - b.x) < b.w / 2 + 0.4 && Math.abs(z - b.z) < b.d / 2 + 0.4);

describe("Trollfight: the arena", () => {
  it("is the same for both sides", () => {
    for (const b of TF.BOXES) expect(TF.BOXES.some((o: any) => Math.abs(o.x + b.x) < 1e-9 && Math.abs(o.z + b.z) < 1e-9 && o.w === b.w && o.d === b.d && o.h === b.h)).toBe(true);
  });
  it("nobody can be shot where they come back from the other side's half", () => {
    for (let x = -13; x <= 13; x += 0.5) for (let z = 3; z <= 19; z += 0.5) if (!inBox(x, z)) expect(TF.sees(at(x, z), TF.spawn(1)), `${x},${z}`).toBe(false);
  });
  it("has a way from everywhere to everywhere", () => { for (const [x, z] of [[13, 19], [-13, 19], [13, 0], [-6, 0], [5, 6.5], [0, -19]]) expect(TF.path(at(x, z), TF.spawn(1)).length).toBeGreaterThan(0); });
  it("keeps you inside, out of the walls, and lets you jump on a low crate but not over a wall", () => {
    const walk = (p: any, jump: boolean, n = 240) => { for (let i = 0; i < n; i++) TF.step(p, { f: 1, jump }, 1 / 60); return p; };
    expect(walk(at(0, 17), false).z).toBeCloseTo(12.5 + 0.5 + 0.4, 2);
    expect(walk(at(0, 17), true).z).toBeGreaterThan(13);
    const p = at(5, 9.5); let top = 0; for (let i = 0; i < 90; i++) { TF.step(p, { f: 1, jump: true }, 1 / 60); if (p.ground) top = Math.max(top, p.y); } expect(top).toBeCloseTo(1.15, 2);
    const out = at(13, 19); out.yaw = Math.PI; walk(out, true); expect(out.z).toBeLessThanOrEqual(TF.HZ - TF.R);
  });
});

describe("Trollfight: shooting", () => {
  const shot = (a: any, b: any, off = 0) => { const o = TF.eye(a), l = TF.toward(o, TF.chest(b)); return TF.shoot(o, TF.aim(l.yaw + off, l.pitch), b).hit; };
  it("hits what you aim at, misses beside it, and never goes through cover", () => {
    expect(shot(at(12, 10), at(12, -2))).toBe(true); expect(shot(at(12, 10), at(12, -2), 0.1)).toBe(false); expect(shot(at(0, 5), at(0, -5))).toBe(false);
  });
});

describe("Trollfight: aiming", () => {
  it("ignores the fake jump when the game takes the mouse, and nothing a hand does", () => {
    expect(TF.realMove(-150, -90, 20)).toBe(false); expect(TF.realMove(-400, -250, 5000)).toBe(false);
    for (const [x, y] of [[1, 0], [-60, 30], [180, -90]]) expect(TF.realMove(x, y, 5000)).toBe(true);
  });
});

describe("Trollfight: the match", () => {
  it("counts a hit once, only for the round it was shot in, and stops at 7", () => {
    const m = TF.newMatch(); expect(TF.point(m, 1, 1)).toBe(true); expect(TF.point(m, 0, 1)).toBe(false); TF.nextRound(m);
    expect(TF.point(m, 0, 1)).toBe(false); expect(m.score).toEqual([0, 1]);
    for (let i = 0; i < 6; i++) { expect(TF.point(m, 1, m.round)).toBe(true); TF.nextRound(m); }
    expect(m.winner).toBe(1); expect(TF.nextRound(m)).toBe(false); expect(TF.point(m, 0, m.round)).toBe(false);
  });
  it("shows every troll once before any comes back, and never the same one twice in a row", () => {
    const next = TF.bag(12, dice(5)); let last = -1; for (let r = 0; r < 30; r++) { const seen = new Set<number>(); for (let i = 0; i < 12; i++) { const k = next(); expect(k).not.toBe(last); last = k; seen.add(k); } expect(seen.size).toBe(12); }
  });
});

describe("Trollfight: the bot", () => {
  // two bots against each other, first hit wins the round
  const duel = (a: string, b: string, seed: number) => {
    const rnd = dice(seed), P = [TF.spawn(0), TF.spawn(1)], B = [TF.newBot(a), TF.newBot(b)];
    for (let t = 0; t < 60 * 90; t++) for (const i of t % 2 ? [0, 1] : [1, 0]) { const s = TF.botStep(B[i], P[i], P[1 - i], 1 / 60, rnd); if (s && TF.shoot(TF.eye(P[i]), TF.aim(s.yaw, s.pitch), P[1 - i]).hit) return i; }
    return -1;
  };
  it("always finds you, is fair to both sides, and a harder bot is really harder", () => {
    const games = Array.from({ length: 40 }, (_, i) => duel("hard", "easy", i + 1)), even = Array.from({ length: 40 }, (_, i) => duel("normal", "normal", i + 1));
    expect([...games, ...even].filter((g) => g < 0).length).toBe(0); expect(games.filter((g) => g === 0).length).toBeGreaterThan(28);
    const w = even.filter((g) => g === 0).length; expect(w).toBeGreaterThan(8); expect(w).toBeLessThan(32);
  });
});

describe("Trollfight: what a friend's browser may say", () => {
  it("lets the real messages through and drops everything else", () => {
    expect(TF.readMsg({ t: "s", x: 1, y: 0, z: 2, a: 0, p: 0, r: 3, extra: "x" }, 12)).toEqual({ t: "s", x: 1, y: 0, z: 2, a: 0, p: 0, r: 3 });
    expect(TF.readMsg({ t: "pt", w: 1, m: 11, a: 2, b: 7, r: 9 }, 12)).toBeTruthy();
    for (const bad of [null, 5, "hi", {}, { t: "s", x: 99, y: 0, z: 0, a: 0, p: 0, r: 1 }, { t: "s", x: NaN, y: 0, z: 0, a: 0, p: 0, r: 1 }, { t: "pt", w: 1, m: 12, a: 0, b: 1, r: 1 }, { t: "pt", w: 2, m: 1, a: 0, b: 1, r: 1 }, { t: "pt", w: 1, m: "<b>", a: 0, b: 1, r: 1 }, { t: "hit" }, { t: "shot", a: 0, p: 0, d: Infinity }]) expect(TF.readMsg(bad, 12)).toBe(null);
  });
  it("makes codes that are four letters and never a word", () => { const r = dice(1); for (let i = 0; i < 200; i++) expect(TF.newCode(r)).toMatch(/^[B-DF-HJ-NP-TV-Z]{4}$/); expect(TF.cleanCode(" bc-df9x ")).toBe("BCDF"); });
});
