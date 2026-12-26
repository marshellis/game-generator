import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { challengeLink, readChallenge } from "../src/lib/challenge";
import { createWorld, SITE_ORIGIN, ARCADE_ORIGIN } from "./sim/world";
import { openTab, flush } from "./sim/dom";

const tabs: ReturnType<typeof openTab>[] = [];
afterEach(() => { tabs.splice(0).forEach((t) => t.close()); });

describe("a challenge link", () => {
  it("holds the game and at most a whole-number score, whatever it is given", () => {
    expect(challengeLink(SITE_ORIGIN, "/arcade/flappy/play")).toBe(`${SITE_ORIGIN}/arcade/flappy/play?c=1`);
    expect(challengeLink(SITE_ORIGIN, "/maze/m1", 42)).toBe(`${SITE_ORIGIN}/maze/m1?c=1&beat=42`);
    for (const bad of ["ava", "42 from ava", -1, 0, 1.5, NaN, Infinity, 1e12, {}, null, "<b>"]) expect(challengeLink(SITE_ORIGIN, "/x", bad)).toBe(`${SITE_ORIGIN}/x?c=1`);
  });
  it("is read back the same way, so nobody can put words on the page with it", () => {
    expect(readChallenge("?c=1&beat=42")).toEqual({ beat: 42, fresh: true });
    expect(readChallenge("?beat=42")).toEqual({ beat: 42, fresh: false }); // a reload
    expect(readChallenge("?c=1&beat=you+smell&from=ava")).toEqual({ beat: null, fresh: true });
    for (const none of ["", "?c=2", "?beat=<b>", "?from=ava"]) expect(readChallenge(none)).toBeNull();
  });
  it("is on every game page", () => {
    const pages = ["arcade/[slug]/play", "puzzle/[id]", "maze/[id]", "sudoku/[id]", "number-cages/[id]", "word-search/[id]", "packet/[id]"];
    for (const p of pages) expect(fs.readFileSync(path.resolve(__dirname, `../src/pages/${p}.astro`), "utf8"), p).toMatch(/<(GameHeader|ChallengeFriend)/);
    expect(fs.readFileSync(path.resolve(__dirname, "../src/components/GameHeader.astro"), "utf8")).toContain("<ChallengeFriend />");
  });
});

describe("the score to beat", () => {
  it("reaches the page from a guest's framed game, only for the game's own board and only as a sane number; nothing is sent to the site", async () => {
    const w = createWorld(), b = w.browser(), sent: string[] = []; w.tap = (m, url) => { if (m !== "GET") sent.push(url); };
    const host = openTab(w, b, { url: `${SITE_ORIGIN}/arcade/flappy/play` }); tabs.push(host);
    const game = openTab(w, w.browser(), { url: `${ARCADE_ORIGIN}/arcade/flappy/index.html`, parent: host, crossOrigin: true }); tabs.push(game);
    const got: unknown[] = [];
    await host.sdk({ game: "flappy", boards: ["flappy"], host: true, frame: game.frame, onScore: (n: number) => got.push(n) }).ready;
    const mg = game.sdk({ game: "flappy" }); await mg.ready;
    expect(await mg.submitScore(17)).toBeNull(); // still a no-op for a guest
    await mg.submitScore(99, "flappy-race"); await mg.submitScore(50, "bounce");
    for (const n of ["9", NaN, -3, 1.5, 1e12]) await mg.submitScore(n);
    game.w.parent.postMessage({ mg: 1, type: "score", score: "<b>ava</b>" }, "*"); await flush(10);
    expect(got).toEqual([17]);
    expect(sent.filter((u) => !u.includes("/play/"))).toEqual([]);
  });
});
