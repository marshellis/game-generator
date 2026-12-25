/**
 * The one catalogue: every arcade game, every camera game and every kind of puzzle as the same kind of row, on eight shelves plus puzzles.
 * Pages ask this file; none of them knows where a row came from. What the front page shows first is src/data/home.json.
 */
import { loadArcadeGames, isNew, playUrl } from "./arcade";
import rows from "../data/shelf-rows.json";
import home from "../data/home.json";

export type Input = "camera" | "keys" | "tap" | "pencil";
export const INPUT_LABEL: Record<Input, string> = { camera: "Camera", keys: "Keys", tap: "Tap", pencil: "Puzzle" };
export const SHELVES = {
  move: "Move to play", puzzles: "Puzzles", racing: "Racing and driving", sports: "Sports", jump: "Jump and dodge",
  party: "Party and friends", adventure: "Adventure and build", think: "Think and choose", battle: "Battle",
} as const;
export type ShelfId = keyof typeof SHELVES;
export const SHELF_NOTE: Partial<Record<ShelfId, string>> = {
  move: "Needs a camera. No camera? Each one has another way to play.",
  puzzles: "Play on the screen, or print them.",
  battle: "For older players. The signs on each game say what is in it.",
};
export interface CatalogueGame {
  id: string; url: string; title: string; short: string; emoji: string; author: string; makers: string[]; createdAt: string; isNew: boolean;
  shelf: ShelfId; input: Input; players: string; friends: boolean; phone: boolean; notes: string[]; words: string[];
}
type Row = { title: string; short: string; emoji: string; author?: string; createdAt?: string; shelf: string; input: string; players: string; phone: boolean; notes?: string[]; words?: string[] };

const PUZZLES: [id: string, title: string, emoji: string, short: string, words: string[]][] = [
  ["logic-grid", "Logic Grid", "🧩", "Read the clues. Work out who did what.", ["detective", "clues"]],
  ["sudoku", "Sudoku", "🔢", "Fill the grid. Every number once.", ["numbers"]],
  ["maze", "Mazes", "🌀", "Drag your finger from start to finish.", ["path"]],
  ["word-search", "Word Search", "🔎", "Hunt for words hidden in the letters.", ["letters", "reading", "spelling"]],
  ["math", "Math Worksheets", "➕", "A fresh mix of quick number puzzles.", ["maths", "numbers", "homework"]],
  ["kenken", "KenKen", "✖️", "Sudoku with sums. Make every cage add up.", ["maths", "numbers"]],
];

/** "Bailey, for Ellis" was made for Ellis: it belongs on their page. The credit itself is shown as written. */
export const makersOf = (author: string): string[] => author.replace(/^Bailey, for /, "").split(/ and |, |&/).map((s) => s.trim()).filter(Boolean);
export const makerSlug = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

let made: CatalogueGame[] | undefined;
export function catalogue(now = new Date()): CatalogueGame[] {
  if (made) return made;
  const folders = new Map(loadArcadeGames().map((g) => [g.slug, g])), out: CatalogueGame[] = [], seen = new Set<string>();
  for (const [key, r] of Object.entries(rows as Record<string, Row>)) {
    const [folder, entry] = key.split("/") as [string, string?], g = folders.get(folder); seen.add(folder);
    if (!g) continue;
    const author = r.author ?? g.author, createdAt = r.createdAt ?? g.createdAt;
    out.push({ id: entry ?? folder, url: playUrl(folder), title: r.title, short: r.short, emoji: r.emoji, author, makers: makersOf(author), createdAt, isNew: isNew(createdAt, now), shelf: r.shelf as ShelfId, input: r.input as Input,
      players: r.players, friends: r.players !== "1", phone: r.phone, notes: r.notes ?? [], words: [...(r.words ?? []), ...(entry ? [] : g.tags)] });
  }
  // A game somebody just added shows up at once, before anyone has written its shelf.
  for (const g of folders.values()) if (!seen.has(g.slug)) out.push({ id: g.slug, url: playUrl(g.slug), title: g.title, short: g.description.split(/(?<=[.!?])\s/)[0]!.slice(0, 90), emoji: g.emoji, author: g.author, makers: makersOf(g.author), createdAt: g.createdAt, isNew: isNew(g.createdAt, now), shelf: "adventure", input: "keys", players: "1", friends: false, phone: false, notes: [], words: g.tags });
  for (const [id, title, emoji, short, words] of PUZZLES) out.push({ id, url: `/${id}`, title, short, emoji, author: "", makers: [], createdAt: "2026-06-01", isNew: false, shelf: "puzzles", input: "pencil", players: "1", friends: false, phone: true, notes: [], words: ["puzzle", "print", ...words] });
  return (made = out);
}

export const byId = (id: string): CatalogueGame | undefined => catalogue().find((g) => g.id === id);

/** The games of one shelf, newest first. Camera games stand on "Move to play" and, if home.json says so, on their own shelf too. */
export function onShelf(shelf: ShelfId): CatalogueGame[] {
  return catalogue().filter((g) => (shelf === "move" ? g.input === "camera" && home.camera !== "mixed" : g.shelf === shelf && (g.input !== "camera" || home.camera !== "shelf")))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
/** "New from the kids": the latest, one shelf's games not repeated from the camera shelf, and never the Battle shelf. */
export const newest = (n: number = home.newest): CatalogueGame[] => catalogue().filter((g) => g.input !== "camera" && g.input !== "pencil" && g.shelf !== "battle").sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, n);
export const makers = (): { name: string; slug: string; games: CatalogueGame[] }[] => {
  const by = new Map<string, CatalogueGame[]>();
  for (const g of catalogue()) for (const m of g.makers) by.set(m, [...(by.get(m) ?? []), g]);
  return [...by].map(([name, games]) => ({ name, slug: makerSlug(name), games: games.sort((a, b) => b.createdAt.localeCompare(a.createdAt)) })).sort((a, b) => b.games.length - a.games.length);
};
