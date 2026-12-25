// Ping Pong Tower: the ball, the rivals, the power-ups, whole matches, and what may come in over the internet.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { CARDS, HOP, L, LEVELS, NET, PLANE, TRICKS, W, WIDE, deal, fresh, hit, missing, order, pairs, reply, rival, where, won } from "../public/arcade/hand-wizard/pongtower/rules.js";
// @ts-expect-error plain JS module served to the browser
import { ATTACKS, DEFENCES, POWERS, chosen, guard, opened } from "../public/arcade/hand-wizard/pongtower/powers.js";
// @ts-expect-error plain JS module served to the browser
import { Match, clean } from "../public/arcade/hand-wizard/pongtower/match.js";
// @ts-expect-error plain JS module served to the browser
import { KEYS, PARTS, START, lucky, open, outline, tidy } from "../public/arcade/hand-wizard/pongtower/looks.js";
// @ts-expect-error plain JS module served to the browser
import { Pace, STEPS, sharp } from "../public/arcade/hand-wizard/pongtower/pace.js";
import { SCORE_GAMES } from "../src/lib/profile/scores";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard"), read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");
const dice = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
type Msg = { k: string; [key: string]: unknown }; const quiet = { rally() {}, hit() {}, point() {}, over() {}, floor() {} };

describe("the ball", () => {
  it("whatever you do, it clears the net, bounces on the table and can be reached", () => {
    const r = dice(1); for (let i = 0; i < 4000; i++) {
      const s = hit({ x: (r() * 2 - 1) * 1.6, y: r() * 1.4, aim: r() * 3 - 1.5, power: r() * 1.4, curve: r() * 3 - 1.5, spin: Math.floor(r() * 3) - 1, trick: ["", ...TRICKS][Math.floor(r() * (TRICKS.length + 1))], rally: Math.floor(r() * 80), slow: 0.9 + r() * 0.6 });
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

describe("abilities", () => {
  it("know nothing about cameras or the internet", () => { expect(read("pongtower/powers.js")).not.toMatch(/import |fetch|WebSocket|document|window/); });
  type Power = { id: string; need: number };
  it("everybody starts with one of each, and every other one opens on its own floor", () => { for (const l of Object.values(POWERS) as Power[][]) { expect(l.length).toBe(5); expect(l[0].need).toBe(0); expect(l.filter((q) => q.need === 0).length).toBe(1); for (const q of l.slice(1)) expect(opened(q.need).map((w: Power) => w.id)).toContain(q.id); } expect(opened(0)).toEqual([]); expect(opened(7)).toEqual([]); });
  it("a locked or made-up ability becomes the first one", () => { expect(chosen("attack", "twins", 7).id).toBe("fire"); expect(chosen("attack", "twins", 8).id).toBe("twins"); expect(chosen("defence", "<b>", 99).id).toBe("wall"); expect(chosen("defence", "back", 10).id).toBe("back"); });
  it("every attack is a trick the ball knows, and is harder for a robot than a plain ball", () => { const q = rival(20); for (const a of ATTACKS as Power[]) { expect(TRICKS).toContain(a.id); expect(missing(q, hit({ power: 0.6, trick: a.id }))).toBeGreaterThan(missing(q, hit({ power: 0.6 })) + 0.1); } });
  it("a banana bends far out but comes back to the table", () => { for (const curve of [-0.5, 0, 0.5]) { const s = hit({ trick: "banana", curve }), mid = where(s, s.T * HOP * 0.5), end = where(s, s.T * HOP); expect(Math.abs(mid.x)).toBeGreaterThan(0.6); expect(Math.abs(end.x)).toBeLessThan(W); } });
  it("tower rivals keep to their own five tricks", () => { for (let n = 1; n < 200; n++) for (const t of rival(n).tricks) expect(["banana", "thunder"]).not.toContain(t); });
  it("the defence fills in 7 to 10 hits, and works in one of two ways", () => { for (const k of ["block", "hit", "drive", "smash"]) { expect(1 / guard(k)).toBeGreaterThan(6); expect(1 / guard(k)).toBeLessThan(11); } for (const d of DEFENCES as { save?: boolean; early?: number }[]) expect(!!d.save).toBe(!d.early); });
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

describe("the paddle maker", () => {
  it("makes any look from the internet or an old save safe", () => { for (const bad of [null, "x", 5, [], { shape: -1, color: 99, pattern: 1.5, pic: "<b>", handle: NaN, trail: Infinity }, { __proto__: { shape: 3 }, constructor: 1 }]) { const q = tidy(bad); expect(Object.keys(q)).toEqual(KEYS); for (const k of KEYS) expect(PARTS[k].list[q[k]]).toBeTruthy(); } expect(tidy({ ...START, shape: 2, extra: "no" })).toEqual({ ...START, shape: 2 }); });
  it("starts with a choice in every tab, and there is always something to win", () => { for (const k of KEYS) { expect(PARTS[k].list.filter((q: { need: number }) => q.need === 0).length, k).toBeGreaterThan(1); expect(open(k, 0, 0)).toBe(true); } expect(KEYS.flatMap((k: string) => PARTS[k].list).some((q: { need: number }) => q.need >= 400)).toBe(true); });
  it("a surprise paddle only uses parts you have", () => { const r = dice(9); for (let i = 0; i < 400; i++) { const won = Math.floor(r() * 300), q = lucky(won, r); expect(tidy(q)).toEqual(q); for (const k of KEYS) expect(open(k, q[k], won)).toBe(true); expect(q.second).not.toBe(q.color); } });
  it("every shape is about as big as the others and reaches its handle", () => { PARTS.shape.list.forEach((_: unknown, i: number) => { const p: [number, number][] = outline(i); let a = 0; p.forEach(([x, y], k) => { const [u, v] = p[(k + 1) % p.length]; a += (x * v - u * y) / 2; expect(Math.hypot(x, y)).toBeLessThan(0.29); }); expect(Math.abs(a), String(i)).toBeGreaterThan(0.075); expect(Math.abs(a)).toBeLessThan(0.16); expect(Math.min(...p.map((q) => q[1]))).toBeLessThan(-0.1); }); });
  it("climbing with a friend counts on this game's own leaderboard", () => { const m = read("pongtower/main.js"); expect(m).toContain('"hand-wizard-pong-tower"'); expect(m).not.toContain('"hand-wizard-pong"'); });
});

describe("the promises", () => {
  it("talks only to its own site and the game server, and never sends or keeps a picture", () => {
    expect(read("pongtower/index.html")).toMatch(/connect-src 'self' blob: data: wss:\/\/hand-wizard-server\.fly\.dev"/); for (const f of ["main.js", "net.js", "match.js", "arena.js", "rules.js", "worlds.js", "people.js", "bat.js", "looks.js"]) expect(read("pongtower/" + f)).not.toMatch(/MediaRecorder|toDataURL|toBlob|captureStream|getImageData|RTCPeer|sendBeacon/);
  });
  it("has its card and its leaderboard", () => { expect(read("index.html")).toContain('href="./pongtower/index.html"'); expect(SCORE_GAMES.has("hand-wizard-pong-tower")).toBe(true); });
});

describe("keeping up on a slow computer", () => {
  const run = (p: Pace, ms: (step: number) => number, frames = 1500) => { for (let i = 0; i < frames; i++) p.add(ms(p.step)); return p.step; };
  it("a fast computer keeps the prettiest picture", () => { expect(run(new Pace(), () => 16.7)).toBe(0); expect(run(new Pace(), () => 8.3)).toBe(0); });
  it("a slow one draws less until it is smooth, and no less than that", () => { expect(run(new Pace(), (k) => [40, 30, 17, 17, 17][k])).toBe(2); expect(run(new Pace(), (k) => 90 - k * 12)).toBe(STEPS.length - 1); });
  it("a very slow one gets help within seconds", () => { const p = new Pace(); let t = 0; while (p.step < STEPS.length - 1 && t < 60000) { const ms = [700, 450, 300, 200, 120][p.step]; t += ms; p.add(ms); } expect(p.step).toBe(STEPS.length - 1); expect(t).toBeLessThan(25000); });
  it("a screen that only shows 30 a second stays pretty and stops trying", () => { const p = new Pace(); expect(run(p, () => 33.3)).toBe(0); expect(p.done).toBe(true); });
  it("one long wait is not slowness, and an odd saved step is fine", () => { const p = new Pace(); let i = 0; expect(run(p, () => (i++ % 60 ? 16.7 : 900))).toBe(0); expect(new Pace(NaN).step).toBe(0); expect(new Pace(-1).step).toBe(0); expect(new Pace(99).step).toBe(STEPS.length - 1); });
  it("a phone stays sharp and a big screen is held to the limit", () => { expect(sharp(400, 800, 3, 0)).toBe(1.75); for (let k = 0; k < STEPS.length; k++) { const r = sharp(2560, 1440, 2, k); expect(2560 * 1440 * r * r).toBeLessThanOrEqual(STEPS[k].mp * 1e6 + 1); } });
});
