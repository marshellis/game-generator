// What a card for a game holds and what its signs say. Apart from catalogue.ts, which reads the game folders (see frame.ts for why).
import { tooOldForApp } from "./ages";
export { tooOldForApp };

export type Input = "camera" | "keys" | "tap" | "pencil";
export const INPUT_LABEL: Record<Input, string> = { camera: "Camera", keys: "Keys", tap: "Tap", pencil: "Puzzle" };
export const SHELVES = {
  move: "Move to play", puzzles: "Puzzles", racing: "Racing and driving", sports: "Sports", jump: "Jump and dodge",
  party: "Party and friends", adventure: "Adventure and build", think: "Think and choose", battle: "Battle",
} as const;
export type ShelfId = keyof typeof SHELVES;
export interface CatalogueGame {
  id: string; url: string; title: string; short: string; emoji: string; author: string; makers: string[]; createdAt: string; isNew: boolean;
  /** `input` is the one sign on the card; `inputs` is everything it can be played with. */
  shelf: ShelfId; input: Input; inputs: Input[]; players: string; friends: boolean; phone: boolean; notes: string[]; words: string[]; controls?: string;
  /** The age we think it suits. Older than 7+ is off the shelves until a grown-up adds it; never a lock (docs/ages.md). */
  minAge?: number;
}
/** Not in our phone app (lib/in-app.ts): it has no camera, most people who use it have no keyboard, and its age rating leaves some games out. */
export const outOfApp = (g: Pick<CatalogueGame, "input" | "phone" | "notes">): boolean => g.input === "camera" || !g.phone || tooOldForApp(g);
