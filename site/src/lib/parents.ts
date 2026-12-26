// "What parents need to know", on each game's page: src/data/parents.json for what we wrote about the game, and what is true of all of them.
import notes from "../data/parents.json";
import { cameraWords, type CatalogueGame } from "./catalogue";

interface Note { inside: string; practice: string; meet?: "anyone" | "code" }
export const parentNotes = notes as unknown as Record<string, Note>;

const MEET = {
  anyone: "It can put you in a game with people you do not know. They see a nickname or a name like \"Player 12\", never one you type. There is no chat.",
  code: "You play with others by sharing a code. There is no chat.",
};
/** The rows, in the order a parent asks. No note yet (a game somebody just added): only what holds for every game. */
export function forParents(g: Pick<CatalogueGame, "id" | "inputs" | "friends">): [title: string, text: string][] {
  const n = parentNotes[g.id], camera = cameraWords(g);
  return [
    ...(n ? [["What is in it", n.inside] as [string, string]] : []),
    ...(n?.meet ? [["Other players", MEET[n.meet]] as [string, string]] : []),
    ["Ads and money", "No ads, and nothing to buy in the game."],
    ...(camera ? [["The camera", camera] as [string, string]] : []),
    ...(n ? [["Good practice for", n.practice] as [string, string]] : []),
  ];
}
