// game.json version 2: what it refuses, and that the lists the site reads from it are the ones it had by hand on 2026-12-25.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ARCADE_DIR, boardPages, coverUrl, frameAllow, frameSandbox, gameUrl, hostGrants, loadArcadeGames } from "../src/lib/arcade";
import { allBoards, loadBundles, parseManifest } from "../src/lib/arcade-manifest";
import { COOP_SCORE_GAMES, LOWER_IS_BETTER, SCORE_GAMES } from "../src/lib/profile/scores";

const bundles = loadBundles(ARCADE_DIR), games = loadArcadeGames();
const ENTRY = { slug: "blast", path: "index.html", title: "Blast", short: "Dodge the rocks.", description: "Dodge the rocks for as long as you can.", emoji: "🚀", author: "Theo", createdAt: "2026-06-22" };
const v2 = (over: object = {}, entry: object = {}) => ({ schema: 2, engine: "web", entries: [{ ...ENTRY, ...entry }], ...over });
const bad = (raw: unknown, why: RegExp) => expect(() => parseManifest(raw, "blast")).toThrow(why);

describe("today's lists, read from the games' folders", () => {
  it("boards: the solo ones, the lowest-wins ones, the ones for pairs", () => {
    // Boards may be added. One may only leave this list by becoming a retired board.
    const SOLO = ["flappy", "snowball-arena", "bounce", "net-rally", "ragdoll-siege", "ragdoll-soccer", "glass-bridge", "hex-collapse", "nexus-stairs", "nexus-race", "tumble-rush", "laser-hop", "laser-hop-survive", "checkout", "hand-wizard", "hand-wizard-temple", "hand-wizard-racer", "hand-wizard-blade", "hand-wizard-wings", "hand-wizard-goalie", "hand-wizard-ski", "hand-wizard-tower", "hand-wizard-stick", "hand-wizard-pong", "hand-wizard-pong-tower"];
    for (const b of SOLO) expect(SCORE_GAMES.has(b), b).toBe(true);
    expect([...LOWER_IS_BETTER].sort()).toEqual(expect.arrayContaining(["checkout", "nexus-race"]));
    for (const b of SOLO.filter((x) => !["checkout", "nexus-race"].includes(x))) expect(LOWER_IS_BETTER.has(b), b).toBe(false);
    for (const b of ["net-rally-duo", "ragdoll-siege-coop"]) { expect(COOP_SCORE_GAMES.has(b), b).toBe(true); expect(SCORE_GAMES.has(b), b).toBe(false); }
    expect(allBoards(bundles).filter((b) => b.retired).map((b) => b.id)).toContain("hand-wizard-pong");
  });
  it("every folder keeps its address, and every board has a page that exists", () => {
    const slugs = new Set(games.map((g) => g.slug));
    for (const f of fs.readdirSync(ARCADE_DIR, { withFileTypes: true })) if (f.isDirectory() && !f.name.startsWith("_")) expect(slugs.has(f.name), f.name).toBe(true);
    const pages = boardPages(games);
    expect(fs.readFileSync(new URL("../src/components/TrophyCase.astro", import.meta.url), "utf8")).toContain("boardPages(loadArcadeGames())"); // a trophy links to the game its board belongs to
    for (const b of allBoards(bundles)) if (!b.retired) expect(slugs.has(/^\/arcade\/(.+)\/play$/.exec(pages[b.id].url)![1]), b.id).toBe(true);
    expect(pages["nexus-race"].url).toBe("/arcade/nexus/play");
    expect([pages["above-treeline"].title, pages["above-treeline-yeti"].title]).toEqual(["Above Treeline", "Above Treeline: Yeti Run"]); // nine rows with one name would say nothing
    expect(pages["hand-wizard-blade"]).toMatchObject({ title: "Blade Storm", url: "/arcade/blade-storm/play" });
    expect(pages["hand-wizard"].url).toBe("/arcade/hand-wizard-game/play");
  });
});

describe("the camera games", () => {
  const cam = bundles.find((b) => b.id === "hand-wizard")!;
  it("ten games with their own page, start file, picture and board, and the collection page still at its old address", () => {
    expect(cam.entries[0]).toMatchObject({ slug: "hand-wizard", path: "index.html", collection: true });
    const ten = cam.entries.slice(1); expect(ten).toHaveLength(10);
    expect(new Set(ten.map((e) => e.path)).size).toBe(10); expect(new Set(ten.map((e) => e.boards[0].id)).size).toBe(10); expect(new Set(ten.map((e) => e.cover)).size).toBe(10);
    for (const e of ten) expect(e.input).toContain("camera");
  });
  it("a page grants what the folder declares: the boards of the bundle, its own as the one to beat, its rooms", () => {
    const g = cam.entries.find((e) => e.slug === "blade-storm")!, x = hostGrants(cam, g);
    expect(x).toMatchObject({ slug: "blade-storm", board: "hand-wizard-blade", rooms: ["hand-wizard"], challenge: true });
    expect(x.boards).toHaveLength(10); expect(x.boards).not.toContain("hand-wizard-pong");
    expect(gameUrl(g)).toBe("/arcade/hand-wizard/blade/index.html"); expect(coverUrl(g, "https://x.y")).toBe("https://x.y/arcade/hand-wizard/covers/blade.webp");
    const c = bundles.find((b) => b.id === "checkout")!; expect(hostGrants(c, c.entries[0]).challenge).toBe(false);
  });
});

describe("every game of ours", () => {
  it("says which shelf, how it is played, by how many and whether a phone works", () => {
    for (const g of games) { expect(g.shelf, g.slug).toBeTruthy(); expect(g.input.length, g.slug).toBeGreaterThan(0); expect(g.players, g.slug).toBeTruthy(); expect(g.phone, g.slug).toBeTruthy(); expect(g.short.length, g.slug).toBeLessThanOrEqual(60); }
  });
});

describe("version 2 refuses what it does not know", () => {
  it("accepts the smallest game and grants it nothing", () => {
    const b = parseManifest(v2(), "blast");
    expect(b.capabilities).toEqual({ camera: false, connect: [], rooms: [], peer: false });
    expect(hostGrants(b, b.entries[0])).toEqual({ slug: "blast", bundle: "blast", board: "blast", boards: [], rooms: [], challenge: true, storage: null });
  });
  it("isolated: a web game on its own, without a camera or another game's files; its frame gets no origin", () => {
    expect(parseManifest(v2(), "blast").isolated).toBe(false); expect(frameSandbox(parseManifest(v2({ isolated: true }), "blast"))).toBe("allow-scripts allow-pointer-lock");
    expect(frameAllow(parseManifest(v2({ isolated: true }), "blast"))).toBe("fullscreen *; autoplay *; gamepad *; pointer-lock *"); expect(frameAllow(parseManifest(v2(), "blast"))).toBe("fullscreen; autoplay; gamepad; pointer-lock");
    bad(v2({ isolated: true, engine: "unity" }), /isolated/); bad(v2({ isolated: true, capabilities: { camera: true } }), /isolated/); bad(v2({ isolated: true, sharesBuildWith: ["other"] }), /isolated/); bad(v2({ isolated: "yes" }), /true or false/);
  });
  it("storage: only for a walled-off game, and only names of keys", () => {
    expect(parseManifest(v2({ isolated: true, storage: ["blast:best", "blast:*"] }), "blast").storage).toEqual(["blast:best", "blast:*"]);
    bad(v2({ storage: ["blast:best"] }), /isolated/); bad(v2({ isolated: true, storage: ["*"] }), /storage/); bad(v2({ isolated: true, storage: true }), /storage/);
  });
  it("unknown keys, at every level", () => {
    bad(v2({ capabilites: {} }), /unknown key "capabilites"/); bad(v2({}, { sheld: "jump" }), /blast.*unknown key "sheld"/); bad(v2({ capabilities: { microphone: true } }), /unknown key "microphone"/);
    bad(v2({ checks: { skip: true } }), /unknown key "skip"/); bad(v2({}, { boards: [{ id: "blast", oder: "lower" }] }), /unknown key "oder"/); bad(v2({}, { players: { min: 1, mx: 2 } }), /unknown key "mx"/);
  });
  it("values of the wrong kind", () => {
    bad(v2({ schema: 3 }), /schema/); bad(v2({ schema: "2" }), /schema/); bad(v2({ engine: undefined }), /engine/); bad(v2({ entries: [] }), /entries/); bad(v2({ entries: null }), /entries/); bad(v2({ entries: [null] }), /entries\[0\]/);
    bad(v2({}, { short: "x".repeat(61) }), /60 characters/); bad(v2({}, { shelf: "guns" }), /shelf/); bad(v2({}, { input: ["mic"] }), /input/); bad(v2({}, { minAge: 4 }), /minAge/); bad(v2({}, { phone: true }), /phone/);
    bad(v2({}, { players: { min: 2, max: 1 } }), /players/); bad(v2({}, { players: null }), /players/); bad(v2({}, { boards: {} }), /boards/); bad(v2({}, { boards: null }), /boards/); bad(v2({ capabilities: null }), /capabilities/); bad(v2({}, { tags: null }), /tags/); bad(v2({ capabilities: { camera: "yes" } }), /camera/); bad(v2({}, { createdAt: "2026-13-01" }), /createdAt/);
  });
  it("a path or picture outside its folder", () => {
    for (const p of ["../flappy/index.html", "/index.html", "https://x.y/index.html", "a//b.html", "a/../b.html", "index.js", "javascript:x.html", ".git/x.html"]) bad(v2({}, { path: p }), /path/);
    bad(v2({}, { cover: "../x.png" }), /cover/); bad(v2({}, { cover: "x.html" }), /cover/);
  });
  it("another game's board, wherever it is named; a name that only looks alike", () => {
    for (const id of ["flappy", "blaster", "blast_", "Blast", "blast-", "blast--x"]) bad(v2({}, { boards: [{ id }] }), /board/);
    bad(v2({ retiredBoards: ["flappy"] }), /retiredBoards/); bad(v2({ retiredBoards: ["blast"] }, { boards: [{ id: "blast" }] }), /twice/);
  });
  it("hosts that are more than a host", () => {
    for (const h of ["*", "wss://*.fly.dev", "ws://x.y", "wss://x.y/path", "x.y", "https://x.y/", "wss://a.b; script-src *", "'self'"]) bad(v2({ capabilities: { connect: [h] } }), /connect/);
    bad(v2({ capabilities: { load: ["https://x.y"] } }), /unknown key "load"/);
  });
  it("a camera game that does not ask for the camera; a first entry with another name", () => { bad(v2({}, { input: ["camera"] }), /camera/); bad(v2({}, { slug: "blast2" }), /links to the game/); });
  it("random rewards together with purchases", () => { bad(v2({ rewards: { random: true, purchases: true } }), /nothing random may be bought/); expect(parseManifest(v2({ rewards: { random: true } }), "blast").rewards).toEqual({ random: true, purchases: false }); });
});

describe("games side by side", () => {
  const dir = (all: Record<string, object>) => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), "arcade-"));
    for (const [id, m] of Object.entries(all)) { fs.mkdirSync(path.join(d, id)); fs.writeFileSync(path.join(d, id, "index.html"), "x"); fs.writeFileSync(path.join(d, id, "game.json"), JSON.stringify(m)); }
    try { return loadBundles(d); } finally { fs.rmSync(d, { recursive: true }); }
  };
  const e = (slug: string, over: object = {}) => ({ ...ENTRY, slug, ...over });
  it("one cannot take another's page or board, even when its name is the start of the other's", () => {
    expect(() => dir({ hand: v2({ entries: [e("hand", { boards: [{ id: "hand-wizard" }] })] }), "hand-wizard": v2({ entries: [e("hand-wizard", { boards: [{ id: "hand-wizard" }] })] }) })).toThrow(/board "hand-wizard" is already taken/);
    expect(() => dir({ a: v2({ entries: [e("a"), e("b")] }), b: v2({ entries: [e("b")] }) })).toThrow(/slug "b" is already taken/);
    expect(() => dir({ a: v2({ entries: [e("a"), e("c")] }), b: v2({ entries: [e("b"), e("c")] }) })).toThrow(/slug "c" is already taken/);
  });
  it("a file it names must be there", () => {
    expect(() => dir({ a: v2({ entries: [e("a"), e("c", { path: "c.html" })] }) })).toThrow(/arcade\/a.*c\.html/);
    expect(() => dir({ a: v2({ entries: [e("a", { cover: "c.png" })] }) })).toThrow(/c\.png/);
    expect(() => dir({ a: v2({ entries: [e("a")], sharesBuildWith: ["zzz"] }) })).toThrow(/sharesBuildWith/);
  });
});
