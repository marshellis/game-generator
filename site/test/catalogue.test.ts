import { describe, it, expect } from "vitest";
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";
import { cameraWords, catalogue, makers, newest, onShelf, playersText, related, howToPlay, SHELVES, type ShelfId } from "../src/lib/catalogue";
import { find, readAsk, writeAsk, asksNothing, type Findable } from "../src/lib/find";
import { forget, played, recent, who } from "../src/lib/recent";
import { gameOf } from "../src/lib/play-client";
import { loadArcadeGames } from "../src/lib/arcade";
import { AGES } from "../src/lib/arcade-manifest";
import home from "../src/data/home.json";

const all = catalogue();
const shelves = Object.keys(SHELVES) as ShelfId[];
const list: Findable[] = all.map((g) => ({ id: g.id, title: g.title, by: g.author, shelf: SHELVES[g.shelf], shelves: shelves.filter((s) => onShelf(s).includes(g)), camera: g.input === "camera", friends: g.friends, phone: g.phone, words: g.words }));
const ask = (q: string, more = {}) => find(list, { q, shelf: "", only: new Set(), ...more }).map((g) => g.title);

describe("the catalogue", () => {
  it("holds every game folder, the ten camera games and the six puzzles, each once", () => {
    const folders = loadArcadeGames().filter((g) => !g.collection).map((g) => g.slug);
    for (const f of folders) expect(all.filter((g) => g.id === f), f).toHaveLength(1);
    expect(all.filter((g) => g.input === "camera")).toHaveLength(10);
    expect(all.filter((g) => g.input === "pencil")).toHaveLength(6);
    expect(all.find((g) => g.id === "temple-escape")!.url).toBe("/arcade/temple-escape/play");
    expect(new Set(all.map((g) => g.id)).size).toBe(all.length);
  });
  it("no two cards have the same title, and a card's line fits", () => {
    expect(new Set(all.map((g) => g.title)).size).toBe(all.length);
    for (const g of all) expect(g.short.length, g.title).toBeLessThanOrEqual(90);
  });
  it("every game says what age it suits, and the card and its page show it", () => {
    for (const g of loadArcadeGames()) expect(AGES, `${g.slug}: add "minAge" to its game.json (docs/ages.md says how to pick)`).toContain(g.minAge);
    for (const g of all) expect(AGES, g.title).toContain(g.minAge);
    const read = (f: string) => fs.readFileSync(path.join(import.meta.dirname, "../src", f), "utf8");
    for (const f of ["components/Cartridge.astro", "components/Feature.astro", "pages/arcade/[slug]/play.astro", ...["number-cages", "logic-grid", "math", "maze", "sudoku", "word-search", "typing"].map((p) => `pages/${p}/index.astro`)]) expect(read(f), f).toMatch(/<AgeLabel age=/);
  });
  it("says in words how many can play", () => {
    expect([undefined, { min: 1, max: 1 }, { min: 1, max: 4, sameDevice: true as const }, { min: 1, max: 8, online: true as const }, { min: 1, online: true as const }].map(playersText))
      .toEqual(["1 player", "1 player", "1 to 4 players, same screen", "1 to 8 players online", "Alone or online"]);
  });
  it("every game stands on a shelf the front page shows", () => {
    const shown = new Set(home.order.filter((s): s is ShelfId => s in SHELVES).flatMap((s) => onShelf(s)));
    for (const g of all) expect(shown.has(g), g.title).toBe(true);
    for (const f of home.featured) expect(all.some((g) => g.id === f), f).toBe(true);
  });
  it("keeps the Battle shelf away from the top: not featured, not under New, last on the page", () => {
    expect(home.order.at(-1)).toBe("battle");
    expect(newest().some((g) => g.shelf === "battle")).toBe(false);
    expect(home.featured.some((id) => all.find((g) => g.id === id)!.shelf === "battle")).toBe(false);
  });
  it("a game made for somebody is on their page, with the credit as written", () => {
    expect(makers().find((m) => m.slug === "ellis")!.games.some((g) => g.author === "Bailey, for Ellis")).toBe(true);
  });
});

describe("a game's own page", () => {
  it("offers three other games, never with a sign this game does not have, never a computer game after a phone game", () => {
    for (const g of all) {
      const more = related(g);
      expect(more, g.title).toHaveLength(3);
      expect(more).not.toContain(g);
      for (const x of more) { expect(x.notes.filter((n) => !g.notes.includes(n)), `${g.title} -> ${x.title}`).toEqual([]); if (g.phone) expect(x.phone).toBe(true); }
    }
  });
  it("says how to play in words", () => expect(howToPlay(all.find((g) => g.id === "flappy")!)).toBe("Keys or a mouse, or your finger"));
  it("loads nothing of the game before Play", () => {
    const page = fs.readFileSync(path.join(import.meta.dirname, "../src/pages/arcade/[slug]/play.astro"), "utf8"), frame = page.slice(page.indexOf("<iframe"), page.indexOf("</iframe>"));
    expect(frame).toContain("data-src={src}"); expect(frame).not.toMatch(/\ssrc=/);
    const host = fs.readFileSync(path.join(import.meta.dirname, "../src/components/GameHost.astro"), "utf8"); expect(page).toContain("<GameHost ");
    expect(host).toContain("waits: true"); // the clock too: looking at the cover is not play time
    expect(host.indexOf("mg.ready.then")).toBeGreaterThan(host.indexOf('addEventListener("mg:play"'));
  });
});

describe("finding a game", () => {
  it.each([["eye racer", "Eye Racer"], ["pingpong", "Ping Pong Tower"], ["flap", "Flappy"], ["zelda", "Reverse Zelda"], ["SUDOKU", "Sudoku"]])("%s finds %s first", (q, title) => expect(ask(q)[0]).toBe(title));
  it("understands ordinary words", () => {
    expect(ask("car")).toEqual(expect.arrayContaining(["Eye Racer", "Ridge Rally", "Cop Chase"]));
    expect(ask("scary")).toContain("Gilla");
    expect(ask("soccer")).toEqual(expect.arrayContaining(["Ragdoll Soccer", "Super Goalie", "Rocket Arena"]));
    expect(ask("ellis")).toContain("Top Shelf");
  });
  it("finds nothing for nonsense", () => expect(ask("qqzzx")).toEqual([]));
  it("filters add up", () => {
    const both = find(list, { q: "", shelf: "", only: new Set(["camera", "friends"]) });
    expect(both.length).toBeGreaterThan(0);
    expect(both.every((g) => g.camera && g.friends)).toBe(true);
    expect(find(list, { q: "", shelf: "move", only: new Set() })).toHaveLength(10);
  });
  it("the address says it all, and junk in it is ignored", () => {
    const a = readAsk("?q=car&only=phone,camera&shelf=racing");
    expect(writeAsk(a)).toBe("?q=car&shelf=racing&only=camera,phone");
    expect(asksNothing(readAsk("?beat=3&only=evil"))).toBe(true);
    expect(readAsk("?shelf=<b>").shelf).toBe("b");
  });
});

describe("Keep playing", () => {
  const storage = () => new JSDOM("", { url: "https://games.marshellis.com" }).window.localStorage;
  it("is apart for each player, newest first, six at most, and a game can be removed", () => {
    const s = storage(), a = who("PlayerOne"), b = who("PlayerTwo");
    for (const g of ["a", "b", "c", "d", "e", "f", "g", "b"]) played(s, a, g);
    played(s, b, "z");
    expect(recent(s, a)).toEqual(["b", "g", "f", "e", "d", "c"]);
    expect(recent(s, b)).toEqual(["z"]);
    forget(s, a, "b"); expect(recent(s, a)[0]).toBe("g");
    forget(s, b, "z"); expect(recent(s, b)).toEqual([]);
    expect(recent(s, who(null))).toEqual([]);
  });
  it("does not write the player's name down, and survives junk", () => {
    const s = storage(); played(s, who("PlayerOne"), "a");
    expect(JSON.stringify({ ...s })).not.toMatch(/playerone/i);
    s.setItem("mg_recent", "[1"); expect(recent(s, "guest")).toEqual([]);
    s.setItem("mg_recent", '{"guest":7}'); expect(recent(s, "guest")).toEqual([]);
  });
  it("knows which game a page plays", () => {
    expect(gameOf("/arcade/flappy/play")).toBe("flappy");
    expect(gameOf("/arcade/hand-wizard/temple/play/")).toBe("temple");
    expect(gameOf("/packet/x")).toBe("math");
    expect(gameOf("/typing/play/race")).toBe("typing");
    expect(gameOf("/typing")).toBeNull();
    expect(gameOf("/sudoku/grade/g3")).toBeNull();
    expect(gameOf("/sudoku/grade")).toBeNull();
    expect(gameOf("/")).toBeNull();
  });
});

it("the site loads nothing from outside and moves nothing by itself", () => {
  const src = path.join(import.meta.dirname, "../src");
  for (const f of fs.readdirSync(src, { recursive: true, encoding: "utf8" }).filter((x) => /\.(css|astro)$/.test(x))) {
    const s = fs.readFileSync(path.join(src, f), "utf8");
    expect(s, f).not.toMatch(/fonts\.(googleapis|gstatic)|googletagmanager|<script[^>]+src="https?:|url\(["']?https?:/);
  }
  expect(fs.readFileSync(path.join(src, "styles/shelf.css"), "utf8")).not.toMatch(/animation:/);
});
it("a camera game says what happens to the picture, and the privacy check covers as many games as say it", () => {
  const camera = all.filter((g) => g.inputs.includes("camera"));
  const checked = fs.readFileSync(path.join(import.meta.dirname, "../e2e/camera-privacy.mjs"), "utf8").match(/\["\w*", "(body|hands|face)", "#/g) ?? [];
  expect(checked.length).toBe(camera.length);
  for (const g of all) expect(/Your picture stays on this device\. Nothing is recorded\./.test(cameraWords(g)), g.id).toBe(g.inputs.includes("camera"));
  expect(camera.filter((g) => /never your picture/.test(cameraWords(g))).map((g) => g.id).sort()).toEqual(["hand-wizard-game", "ping-pong-tower", "real-stick"]);
});
