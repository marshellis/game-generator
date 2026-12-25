// Turns the question lists into lookups. Bad content throws when the server starts (and in the tests), never in front of a child.
import science from "./science";
import vocab from "./vocab";
import words from "./words";

export type Tier = 1 | 3 | 5 | 7;
export const TIERS: Tier[] = [1, 3, 5, 7];
export interface BankQuestion { prompt: string; answer: string; distractors: string[]; how: string }
export type Bank = Record<Tier, BankQuestion[]>;

function byLevel<T>(text: string, parse: (line: string) => T[]): Record<Tier, T[]> {
  const out: Record<Tier, T[]> = { 1: [], 3: [], 5: [], 7: [] };
  let tier: Tier | undefined;
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const head = /^# level ([1357])$/.exec(line);
    if (head) { tier = Number(head[1]) as Tier; continue; }
    if (!tier) throw new Error(`question bank: "${line}" is not under a level`);
    out[tier].push(...parse(line));
  }
  return out;
}
function question(line: string): BankQuestion[] {
  const f = line.split("|").map((x) => x.trim());
  if (f.length !== 6 || f.some((x) => !x) || new Set(f.slice(1, 5)).size !== 4) throw new Error(`question bank: malformed line "${line}"`);
  return [{ prompt: f[0], answer: f[1], distractors: f.slice(2, 5), how: f[5] }];
}
export const SCIENCE: Bank = byLevel(science, question);
export const VOCAB: Bank = byLevel(vocab, question);
export const WORDS: Record<Tier, string[]> = byLevel(words, (l) => l.split(/\s+/));
