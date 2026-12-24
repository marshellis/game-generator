// Ping Pong Tower: the ball, the rivals, the power-ups, whole matches, and what may come in over the internet.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { CARDS, HOP, L, LEVELS, NET, PLANE, TRICKS, W, WIDE, deal, fresh, hit, missing, order, pairs, reply, rival, where, won } from "../public/arcade/hand-wizard/pongtower/rules.js";
// @ts-expect-error plain JS module served to the browser
import { Match, clean } from "../public/arcade/hand-wizard/pongtower/match.js";
import { SCORE_GAMES } from "../src/lib/profile/scores";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
type Msg = { k: string; [key: string]: unknown }; const quiet = { rally() {}, hit() {}, point() {}, over() {}, floor() {} };

describe("the ball", () => {
  it("whatever you do, it clears the net, bounces on the table and can be reached", () => {
    const r = dice(1); for (let i = 0; i < 4000; i++) {
      const s = hit({ x: (r() * 2 - 1) * 1.6, y: r() * 1.4, aim: r() * 3 - 1.5, power: r() * 1.4, curve: r() * 3 - 1.5, spin: Math.floor(r() * 3) - 1, trick: ["", ...TRICKS][Math.floor(r() * 6)], rally: Math.floor(r() * 80), slow: 0.9 + r() * 0.6 });
      const b = where(s, s.T * HOP), n = where(s, s.T / 2), e = where(s, s.T); expect(Math.abs(b.x)).toBeLessThanOrEqual(W + 0.03); expect(b.z).toBeLessThan(0); expect(b.z).toBeGreaterThan(-L); expect(n.z).toBeCloseTo(0); expect(n.y).toBeGreaterThan(NET);
      expect(Math.abs(e.x)).toBeLessThanOrEqual(WIDE); expect(e.y).toBeGreaterThan(0.05); expect(e.y).toBeLessThan(1.25); expect(e.z).toBeCloseTo(-PLANE); expect(s.T).toBeGreaterThanOrEqual(0.46);
    }
  });
  it("a harder hit is faster", () => { expect(hit({ power: 1 }).T).toBeLessThan(hit({ power: 0.2 }).T - 0.2); });
});

describe("the tower", () => {
  it("never ends: every floor has somebody, and they get better", () => { for (const level of Object.keys(LEVELS)) { let was = 0; for (let n = 1; n < 400; n++) { const q = rival(n, level); expect(q.name).toBeTruthy(); expect(q.boss).toBe(n % 5 === 0); expect(q.world).toBeLessThan(6); expect(q.tricks.length === 0).toBe(q.trick === 0); if (!q.boss) { expect(q.skill).toBeGreaterThanOrEqual(was); was = q.skill; } } } });
  it("even the best rival can be beaten, and a fast ball is harder to get", () => { const q = rival(300, "hard"); expect(missing(q, hit({ power: 1, aim: 1 }), 1)).toBeGreaterThan(0.1); expect(missing(q, hit({ power: 1, aim: 1 }), 1)).toBeGreaterThan(missing(q, hit({ power: 0 }), 0)); });
  it("deals three different power-ups, and never one you have too often", () => { const r = dice(3); for (let i = 0; i < 300; i++) { const c = deal({ save: 3, curve: 3 }, r); expect(new Set(c.map((q: { id: string }) => q.id)).size).toBe(3); expect(c.some((q: { id: string }) => q.id === "save" || q.id === "curve")).toBe(false); } const all = Object.fromEntries(CARDS.map((c: { id: string; max: number }) => [c.id, c.id === "heart" ? 0 : c.max])); expect(deal(all, r).length).toBeGreaterThan(0); });
  it("every power-up that is not a heart changes something", () => { for (const c of CARDS) { const q = fresh(); c.do(q); expect(JSON.stringify(q) !== JSON.stringify(fresh())).toBe(!c.heart); } });
});

describe("taking turns", () => {
  it("the teams swap hits, and in 2v2 partners swap too", () => { expect(order([[1], [2]], 0, 0)).toEqual([1, 2, 1, 2]); for (let f = 0; f < 2; f++) for (let t = 0; t < 4; t++) { const q = order([[1, 2], [3, 4]], f, t); expect(new Set(q).size).toBe(4); expect(q[0] < 3).toBe(q[2] < 3); expect(q[0] < 3).not.toBe(q[1] < 3); } });
  it("robots fill empty places, and people can mix the teams", () => { expect(pairs([5]).flat().length).toBe(4); const ways = [0, 1, 2].map((w) => JSON.stringify(pairs([1, 2, 3, 4], w))); expect(new Set(ways).size).toBe(3); });
  it("first to 7, two ahead, and it stops by 12", () => { expect(won([7, 5])).toBe(0); expect(won([7, 6])).toBe(-1); expect(won([6, 8])).toBe(1); expect(won([12, 11])).toBe(0); });
});

/** Two to four computers that hear each other, each with its own copy of the match. */
function party(ids: (number | string)[], people: number[], seed: number, lag = 0) {
  const r = dice(seed), who = new Map(ids.map((id) => [id, { name: String(id), rival: typeof id === "string" ? rival(8) : undefined }])), teams = ids.length === 2 ? [[ids[0]], [ids[1]]] : [ids.slice(0, 2), ids.slice(2)], post: { at: number; to: number; from: number; m: Msg }[] = []; let now = 0;
  const all = people.map((me, i) => new Match({ mode: "versus", teams, who, me, host: i === 0, rand: r, on: quiet, say: (m: Msg) => { for (const to of people) if (to !== me) post.push({ at: now + lag, to, from: me, m: JSON.parse(JSON.stringify(m)) }); } })); all[0].start();
  const step = (dt = 0.02) => { now += dt; for (let i = 0; i < post.length; i++) if (post[i].at <= now) { const [p] = post.splice(i--, 1); all[people.indexOf(p.to)].heard(p.from, p.m, p.from === people[0]); }
    for (const m of all) { m.tick(dt); if (m.turn !== m.me) continue; if (m.phase === "serve" && m.t > 0.8) m.hit(m.me, reply(rival(9), r, 0, 0.4, 0, 1)); else if (m.phase === "fly" && m.t >= m.shot.T) { if (r() < 0.2) m.miss(m.me); else m.hit(m.me, reply(rival(9), r, m.ball().x, m.ball().y, m.n + 1, 1)); } } };
  return { all, step };
}
describe("whole matches", () => {
  for (const [name, ids, people] of [["1v1", [1, 2], [1, 2]], ["2v2", [1, 2, 3, 4], [1, 2, 3, 4]], ["2v2 with a robot", [1, 2, 3, "bot1"], [1, 2, 3]]] as [string, (number | string)[], number[]][])
    it(`${name}: everybody sees the same end, also with slow internet`, () => { for (const lag of [0, 0.15, 0.4]) for (let seed = 1; seed < 8; seed++) { const { all, step } = party(ids, people, seed, lag); for (let i = 0; i < 90000 && !all.every((m) => m.phase === "over"); i++) step(); for (const m of all) { expect(m.phase).toBe("over"); expect(m.score).toEqual(all[0].score); expect(won(m.score)).toBe(m.end); } } });
  it("somebody whose internet goes to sleep loses the point, and the game goes on", () => { const { all } = party([1, 2], [1, 2], 5); const host = all[0]; for (let i = 0; i < 6000 && host.phase !== "over"; i++) { host.tick(0.05); if (host.turn === 1) host.hit(1, hit({})); } expect(host.phase).toBe("over"); expect(host.score[0]).toBe(7); });
});

describe("what comes in over the internet", () => {
  it("bad balls are made harmless", () => { expect(clean(null)).toBeNull(); expect(clean("x")).toBeNull(); for (const bad of [{}, { x: 1e9, y: NaN, T: 0, ax: "a", curve: Infinity, trick: "<b>" }, { T: -5, arch: 1e6 }]) { const s = clean(bad); for (const k of ["x", "y", "ax", "ay", "curve", "T", "arch", "spin", "power"]) expect(Number.isFinite(s[k])).toBe(true); expect(s.T).toBeGreaterThanOrEqual(0.4); expect(["", ...TRICKS]).toContain(s.trick); } });
  it("you can't hit for somebody else, keep score as a guest, or play an old ball", () => {
    const who = new Map([1, 2, 3, 4].map((i) => [i, { name: "p" + i }])), m = new Match({ mode: "versus", teams: [[1, 2], [3, 4]], who, me: 1, host: true, on: quiet }); m.start(); const s = hit({}), first = m.turn; m.hit(1, s); const next = m.turn, other = [2, 3, 4].find((i) => i !== next)!; expect(first).toBe(1);
    m.heard(other, { k: "h", r: m.rally, n: 1, s }, false); expect(m.n).toBe(0); m.heard(next, { k: "h", r: m.rally, n: 5, s }, false); expect(m.n).toBe(0); m.heard(next, { k: "p", id: 1, n: 0, a: [0, 99], h: 0, pt: 0, end: 1 }, false); expect(m.score).toEqual([0, 0]); m.heard(next, { k: "h", r: m.rally, n: 1, s }, false); expect(m.n).toBe(1);
  });
});

describe("the promises", () => {
  it("talks only to its own site and the game server, and never sends or keeps a picture", () => {
    expect(read("pongtower/index.html")).toMatch(/connect-src 'self' blob: data: wss:\/\/hand-wizard-server\.fly\.dev"/); for (const f of ["main.js", "net.js", "match.js", "arena.js", "rules.js"]) expect(read("pongtower/" + f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|captureStream|getImageData|RTCPeer|sendBeacon/);
  });
  it("has its card and its leaderboard", () => { expect(read("index.html")).toContain('href="./pongtower/index.html"'); expect(SCORE_GAMES.has("hand-wizard-pong-tower")).toBe(true); });
});
