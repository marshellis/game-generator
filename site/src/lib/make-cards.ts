// The things a person can have made (lib/make.ts) as rows to search, for the front page and /make.
import type { Findable } from "./find";
import { KINDS } from "./make";

export interface MakeCard extends Findable { grades: number[]; emoji: string; what: string }
export const makeCards = (): MakeCard[] => KINDS.map((k) => ({
  id: k.slug, title: k.name, by: "", shelf: "", shelves: [], camera: false, friends: false, phone: false, grades: k.grades, emoji: k.emoji, what: k.what,
  words: [...k.words, ...(k.game === "math-packet" ? ["math", "maths"] : ["puzzle"]), "worksheet", "print", "practice"],
}));
