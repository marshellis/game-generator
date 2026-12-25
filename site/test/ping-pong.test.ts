// Ping Pong Smash: every ball can be reached, serves follow the rules, swings are read fairly, and matches end.
import { describe, it, expect } from "vitest";
// @ts-expect-error plain JS module served to the browser
import * as P from "../public/arcade/hand-wizard/pong/rules.js";
// @ts-expect-error plain JS module served to the browser
import * as A from "../public/arcade/hand-wizard/pong/powers.js";
const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const LEVELS = ["easy", "normal", "hard"];
/** Play a ball to the end and list what it touches. */
const touches = (ball: any) => { const b = { ...ball }, l: string[] = []; for (let i = 0; i < 1500 && l.length < 3; i++) { const h = P.step(b); if (h) l.push(h === "table" ? (b.z > 0 ? "yours" : "theirs") : h); if (h === "floor") break; } return l; };
/** A hand moving at vx, vy (shoulder-widths a second) that passes the spot at time 1.3, seen by a camera with `ms` between pictures. */
const swing = (x: number, y: number, vx: number, vy: number, { ms = 33, push = 0, when = 1.3 } = {}) => { const s = new P.Swing(); for (let t = 0.7; t <= 1.38; t += ms / 1000) { const k = Math.max(-0.12, Math.min(0.12, t - when)); s.push(t, x * 1.6 + vx * k, (y - 1.13) / 0.34 + vy * k, 0.7 + push * (k + 0.12)); } return s; };

describe("the ball", () => {
  it("every shot a rival plays lands on your side and comes within reach, with time to see it", () => { const r = dice(1); for (const l of LEVELS) for (let k = 0; k < 16; k++) { const v = P.rival(k, l); for (let i = 0; i < 150; i++) { const q = P.shot({ x: (r() - 0.5) * 1.6, y: 0.84 + r() * 0.6, z: -1.5 }, -1, P.plan(v, r, l, r() < 0.3), P.LEVELS[l].wide + 0.05); expect(q.at).toBeTruthy(); expect(Math.abs(q.at.x)).toBeLessThanOrEqual(P.LEVELS[l].wide + 0.05); expect(q.at.y).toBeGreaterThan(P.TOP); expect(q.at.y).toBeLessThan(1.66); expect(q.at.t / P.LEVELS[l].clock).toBeGreaterThan(l === "hard" ? 0.42 : 0.55); expect(touches(q.ball)[0]).toBe("yours"); } } });
  it("serves bounce once on the server's side, then once on the other", () => { const r = dice(2); for (const who of [1, -1]) for (let i = 0; i < 300; i++) { const q = P.serve({ x: (r() - 0.5) * 0.8, y: 1.05 + r() * 0.15, z: who * 1.5 }, who, { x: (r() - 0.5) * 1.1, side: r() - 0.5, T: 0.17 + r() * 0.06 }); expect(q).toBeTruthy(); expect(touches(q.ball).slice(0, 2)).toEqual(who > 0 ? ["yours", "theirs"] : ["theirs", "yours"]); } });
  it("mistakes really are mistakes", () => { for (const x of [-0.5, 0, 0.5]) for (const y of [0.86, 1, 1.4]) { expect(touches(P.miss({ x, y, z: -1.5 }, -1, "net", 0))[0]).toBe("net"); expect(touches(P.miss({ x, y, z: 1.5 }, 1, "long", 0))[0]).toBe("floor"); } });
});

describe("your swing", () => {
  it("just holding the paddle there sends it back softly", () => { const s = swing(0.3, 1.1, 0, 0), a = P.read(s, 0.3, 1.1, 1.3, "normal"); expect(a.kind).toBe("block"); expect(P.answer({ x: 0.3, y: 1.1, z: 1.6 }, a).at).toBeTruthy(); });
  it("no paddle near the ball is a miss, a paddle swung through it is not", () => { expect(P.read(swing(-0.6, 1.1, 0, 0), 0.5, 1.1, 1.3, "easy")).toBe(null); expect(P.read(swing(0, 1.1, 14, 0), 0, 1.1, 1.3, "hard")).toBeTruthy(); });
  it("knows top spin, slice and a smash, on fast and slow cameras", () => { for (const ms of [16, 33, 66]) { expect(P.read(swing(0, 1.05, 0, 8, { ms }), 0, 1.05, 1.3, "normal").kind).toBe("topspin"); expect(P.read(swing(0, 1.05, 0, -8, { ms }), 0, 1.05, 1.3, "normal").kind).toBe("slice"); expect(P.read(swing(0, 1.4, 0, -9, { ms }), 0, 1.4, 1.3, "normal").kind).toBe("smash"); expect(P.read(swing(0, 1.05, 0, 0, { ms, push: 6 }), 0, 1.05, 1.3, "normal").kind).toBe("drive"); } });
  it("a faster swing is a faster ball, and swinging across aims it", () => { const go = (v: number, x = 0) => { const a = P.read(swing(0, 1.05, x, v), 0, 1.05, 1.3, "normal"); return P.answer({ x: 0, y: 1.05, z: 1.6 }, a).at; }; expect(go(11).t).toBeLessThan(go(4).t); expect(go(6, 6).x).toBeGreaterThan(0.2); expect(go(6, -6).x).toBeLessThan(-0.2); });
  it("on Easy nothing you hit goes out", () => { const r = dice(4); for (let i = 0; i < 500; i++) { const y = 0.9 + r() * 0.6, a = P.read(swing(0, y, (r() - 0.5) * 24, (r() - 0.5) * 24, { push: r() * 10 }), 0, y, 1.3, "easy"); if (a) { const q = P.answer({ x: 0, y, z: 1.6 }, a); expect(q.at).toBeTruthy(); expect(touches(q.ball)[0]).toBe("theirs"); } } });
});

describe("rivals and matches", () => {
  it("each rival gets fewer balls wrong than the first, and nobody is perfect", () => { const wrong = (k: number) => { const r = dice(9), v = P.rival(k, "normal"); let n = 0; for (let i = 0; i < 3000; i++) { const a = P.reply(v, { x: (r() - 0.5) * 1.2, y: 1, t: 0.75 }, 0, { kind: "topspin", power: 0.5, top: 0.6, side: 0, timing: "" }, r, "normal"); if (!a.reach || a.wrong) n++; } return n / 3000; }; expect(wrong(0)).toBeGreaterThan(wrong(3)); expect(wrong(3)).toBeGreaterThan(wrong(7)); expect(wrong(7)).toBeGreaterThan(0.02); });
  it("first to 7, two ahead, and 11 always ends it; two serves each", () => { expect(P.winner(7, 5)).toBe(1); expect(P.winner(7, 6)).toBe(0); expect(P.winner(8, 10)).toBe(-1); expect(P.winner(11, 10)).toBe(1); expect([0, 1, 2, 3, 4].map(P.server)).toEqual([1, 1, -1, -1, 1]); });
});

describe("abilities", () => {
  const all = [...A.ATTACKS, ...A.DEFENCES];
  it("you start with one of each, and every rival beaten unlocks exactly one more", () => { expect(all.filter((q: any) => q.need === 0).length).toBe(2); expect(A.chosen("attack", "", 0).need).toBe(0); for (let n = 1; n <= P.RIVALS.length; n++) expect(A.unlocked(n).length).toBe(1); expect(A.unlocked(0)).toEqual([]); expect(new Set(all.map((q: any) => q.id)).size).toBe(all.length); });
  it("a locked ability can't be picked", () => { expect(A.chosen("attack", "triple", 7).id).toBe("fire"); expect(A.chosen("attack", "triple", 8).id).toBe("triple"); expect(A.chosen("defence", "nonsense", 8).id).toBe("wall"); });
  it("every attack lands on the table and wins more points than the same swing without it, but not always", () => { for (const k of [0, 7]) { const wins = (a: any) => { const r = dice(11), v = P.rival(k, "normal"); let n = 0; for (let i = 0; i < 2500; i++) { const s = { kind: "topspin", power: 0.7, x: (r() - 0.5) * 0.9, top: 0.5, side: 0, timing: "", risk: 0 }, q = P.answer({ x: (r() - 0.5) * 1.6, y: 0.88 + r() * 0.6, z: 1.6 }, s, a?.id); expect(q.at).toBeTruthy(); if (i < 60) expect(touches(q.ball)[0]).toBe("theirs"); const w = P.reply(v, q.at, (r() - 0.5) * 0.6, s, r, "normal", 3, a || {}); if (!w.reach || w.wrong) n++; } return n / 2500; }, plain = wins(null); for (const a of A.ATTACKS) { expect(wins(a)).toBeGreaterThan(plain + 0.15); expect(wins(a)).toBeLessThan(0.99); } } });
  it("meters fill in a handful of good hits, attack faster by swinging, defence faster by blocking", () => { const swing = A.charge({ kind: "topspin", power: 0.6, timing: "" }), block = A.charge({ kind: "block", power: 0, timing: "" }); expect(1 / swing.attack).toBeGreaterThan(4); expect(1 / swing.attack).toBeLessThan(9); expect(block.defence).toBeGreaterThan(swing.defence); expect(swing.attack).toBeGreaterThan(block.attack); });
  it("a bigger paddle reaches further", () => { const s = swing(-0.2, 1.1, 0, 0); expect(P.read(s, 0.4, 1.1, 1.3, "normal")).toBe(null); expect(P.read(s, 0.4, 1.1, 1.3, "normal", 2.6)).toBeTruthy(); });
});
