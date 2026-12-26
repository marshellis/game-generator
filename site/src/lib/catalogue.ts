/**
 * The one catalogue: every arcade game, every camera game and every kind of puzzle as the same kind of row, on eight shelves plus puzzles.
 * What a game is comes from its own game.json (lib/arcade.ts). What the front page shows first is src/data/home.json.
 */
import { loadArcadeGames, isNew, playUrl, type ArcadeGame, type Players } from "./arcade";
import home from "../data/home.json";
import { FOR_EVERYBODY, UP_TO, shownTo } from "./ages";
import fs from "node:fs";
import path from "node:path";

export type Input = "camera" | "keys" | "tap" | "pencil";
export const INPUT_LABEL: Record<Input, string> = { camera: "Camera", keys: "Keys", tap: "Tap", pencil: "Puzzle" };
export const SHELVES = {
  move: "Move to play", puzzles: "Puzzles", racing: "Racing and driving", sports: "Sports", jump: "Jump and dodge",
  party: "Party and friends", adventure: "Adventure and build", think: "Think and choose", battle: "Battle",
} as const;
export type ShelfId = keyof typeof SHELVES;
export const SHELF_NOTE: Partial<Record<ShelfId, string>> = {
  move: "Needs a camera. Your picture stays on this device. Nothing is recorded. No camera? Each one has another way to play.",
  puzzles: "Play on the screen, or print them.",
  battle: "The signs on each game say what is in it.",
};
/** What a camera game does with the picture. True because e2e/camera-privacy.mjs checks every one of them (docs/testing.md); run it before adding a camera game. */
export const cameraWords = (g: Pick<CatalogueGame, "inputs" | "friends">) => !g.inputs.includes("camera") ? ""
  : `Your picture stays on this device. Nothing is recorded.${g.friends ? " Friends' games get your moves, never your picture." : ""}`;
export interface CatalogueGame {
  id: string; url: string; title: string; short: string; emoji: string; author: string; makers: string[]; createdAt: string; isNew: boolean;
  /** `input` is the one sign on the card; `inputs` is everything it can be played with. */
  shelf: ShelfId; input: Input; inputs: Input[]; players: string; friends: boolean; phone: boolean; notes: string[]; words: string[]; controls?: string;
  /** The age we think it suits. Older than 7+ is off the shelves until a grown-up adds it; never a lock (docs/ages.md). */
  minAge?: number;
}

const PUZZLES: [id: string, title: string, emoji: string, short: string, words: string[]][] = [
  ["logic-grid", "Logic Grid", "🧩", "Read the clues. Work out who did what.", ["detective", "clues"]],
  ["sudoku", "Sudoku", "🔢", "Fill the grid. Every number once.", ["numbers"]],
  ["maze", "Mazes", "🌀", "Drag your finger from start to finish.", ["path"]],
  ["word-search", "Word Search", "🔎", "Hunt for words hidden in the letters.", ["letters", "reading", "spelling"]],
  ["math", "Math Worksheets", "➕", "A fresh mix of quick number puzzles.", ["maths", "numbers", "homework"]],
  ["kenken", "Number Cages", "✖️", "Sudoku with sums. Make every cage add up.", ["maths", "numbers", "sudoku", "sums"]], // the id is older than the name: finished puzzles are saved under it
];

/** A game made in the site itself, neither a folder nor a printed puzzle: on the shelf as soon as its page is there. */
const PAGES: [id: string, title: string, emoji: string, short: string, words: string[]][] = [
  ["typing", "Typing", "⌨️", "Type without looking, then blast, race and battle.", ["keyboard", "letters", "learn", "words"]],
];
const pageThere = (id: string) => fs.existsSync(path.resolve(process.cwd(), `src/pages/${id}/index.astro`));

/** "Bailey, for Ellis" was made for Ellis: it belongs on their page. The credit itself is shown as written. */
export const makersOf = (author: string): string[] => author.replace(/^Bailey, for /, "").split(/ and |, |&/).map((s) => s.trim()).filter(Boolean);
/** "Made by Ellis. ", for the line under a shared link. */
export const madeBy = (g: Pick<CatalogueGame, "author">): string => (g.author ? `Made by ${g.author}. ` : "");
export const makerSlug = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** The sign on the card: the camera if it has one, else what works on every device, else keys. */
const sign = (all: readonly Input[]): Input => (["camera", "pencil", "tap"] as const).find((i) => all.includes(i)) ?? "keys";
/** "1 player", "1 to 4 players, same screen", "1 to 8 players online", "Alone or online". */
export function playersText(p: Players | undefined): string {
  if (!p || (p.max === 1 && !p.online)) return "1 player";
  if (!p.max) return p.online ? "Alone or online" : `${p.min} or more players`;
  return `${p.min === p.max ? p.min : `${p.min} to ${p.max}`} players${p.online ? " online" : p.sameDevice ? ", same screen" : ""}`;
}
export const card = (g: ArcadeGame, now = new Date()): CatalogueGame => ({
  id: g.slug, url: playUrl(g.slug), title: g.title, short: g.short, emoji: g.emoji, author: g.author, makers: makersOf(g.author), createdAt: g.createdAt, isNew: isNew(g.createdAt, now),
  // A game somebody just added shows up at once, before anyone has chosen its shelf.
  shelf: g.shelf ?? "adventure", input: sign(g.input), inputs: g.input, players: playersText(g.players), friends: !!(g.players?.online || g.players?.sameDevice), phone: g.phone === "yes", notes: g.notes, words: g.tags, controls: g.controls, minAge: g.minAge,
});

/** Where a puzzle's pages are, when that is not its id. */
const PUZZLE_URL: Record<string, string> = { kenken: "/number-cages" };
const page = ([id, title, emoji, short, words]: (typeof PUZZLES)[number]): CatalogueGame => ({
  id, url: PUZZLE_URL[id] ?? `/${id}`, title, short, emoji, author: "", makers: [], createdAt: "2026-06-01", isNew: false, shelf: "puzzles", input: "keys", inputs: ["keys"], players: "1 player", friends: false, phone: true, notes: [], words, minAge: 5,
});

let made: CatalogueGame[] | undefined;
export function catalogue(now = new Date()): CatalogueGame[] {
  return (made ??= [
    ...loadArcadeGames().filter((g) => !g.collection).map((g) => card(g, now)),
    ...PUZZLES.map((p) => ({ ...page(p), input: "pencil" as const, inputs: ["tap", "keys", "pencil"] as Input[], words: ["puzzle", "print", ...p[4]] })),
    ...PAGES.filter(([id]) => pageThere(id)).map((p) => ({ ...page(p), minAge: 7 })),
  ]);
}

/** A sign the app's age rating in both stores says no to (marshellis-games-app docs/store). */
export const tooOldForApp = (g: Pick<CatalogueGame, "notes">): boolean => g.notes.some((n) => /shoot|blood|scary|hunt/i.test(n));
/** Not in our phone app (lib/in-app.ts): it has no camera, most people who use it have no keyboard, and its age rating leaves some games out. */
export const outOfApp = (g: Pick<CatalogueGame, "input" | "phone" | "notes">): boolean => g.input === "camera" || !g.phone || tooOldForApp(g);
export const byId = (id: string): CatalogueGame | undefined => catalogue().find((g) => g.id === id);

/** The games of one shelf, newest first. Camera games stand on "Move to play" and, if home.json says so, on their own shelf too. */
export function onShelf(shelf: ShelfId): CatalogueGame[] {
  return catalogue().filter((g) => (shelf === "move" ? g.input === "camera" && home.camera !== "mixed" : g.shelf === shelf && (g.input !== "camera" || home.camera !== "shelf")))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
/** "New from the kids": the latest, one shelf's games not repeated from the camera shelf, and never the Battle shelf. The latest `n` for
 *  everybody, and the latest `n` of a player who is shown older games too: the page hides what is not theirs. */
export function newest(n: number = home.newest): CatalogueGame[] {
  const all = catalogue().filter((g) => g.input !== "camera" && g.shelf !== "puzzles" && g.shelf !== "battle").sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const picked = new Set(UP_TO.flatMap((limit) => all.filter((g) => shownTo(g.minAge, limit)).slice(0, n)));
  return all.filter((g) => picked.has(g));
}
export const makers = (): { name: string; slug: string; games: CatalogueGame[] }[] => {
  const by = new Map<string, CatalogueGame[]>();
  for (const g of catalogue()) for (const m of g.makers) by.set(m, [...(by.get(m) ?? []), g]);
  return [...by].map(([name, games]) => ({ name, slug: makerSlug(name), games: games.sort((a, b) => b.createdAt.localeCompare(a.createdAt)) })).sort((a, b) => b.games.length - a.games.length);
};

const WITH: Record<Input, string> = { camera: "a camera", keys: "keys or a mouse", tap: "your finger", pencil: "a pencil" };
/** "A camera, keys or a mouse, or your finger". */
export function howToPlay(g: CatalogueGame): string {
  const all = g.inputs.map((i) => WITH[i]), s = all.length > 1 ? `${all.slice(0, -1).join(", ")}, or ${all.at(-1)}` : all[0] ?? WITH.keys;
  return s[0]!.toUpperCase() + s.slice(1);
}
/** Games to try next: the same shelf first, then the newest. Never one for older players than this game, never one with a sign ("Scary", "Shooting") that this game does not have, and never one that needs a computer after one that works on a phone. */
export function related(g: CatalogueGame, n = 3): CatalogueGame[] {
  const fits = (x: CatalogueGame) => x.id !== g.id && x.shelf !== "puzzles" && (x.minAge ?? 99) <= Math.max(g.minAge ?? FOR_EVERYBODY, FOR_EVERYBODY) && x.notes.every((s) => g.notes.includes(s)) && (x.phone || !g.phone);
  return [...new Set([...onShelf(g.input === "camera" ? "move" : g.shelf), ...newest(100)])].filter(fits).slice(0, n);
}
