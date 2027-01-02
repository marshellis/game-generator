// Pure, client-derivable achievements: from the completions a kid has already
// recorded (game / grade / ts) we compute earnable badges + days played.
// No backend, no extra storage — every badge is a function of the completion
// list. The profile renders these as a trophy shelf and the solve handler pops
// a toast when a new one is freshly earned.
import type { Completion } from "./types";

/** Local-day bucket for a timestamp, as YYYY-MM-DD. */
export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** On how many different days something was finished. It only ever goes up, so a day off costs nothing (docs/learning.md, rule 11). */
export const daysPlayed = (cs: Completion[]): number => new Set(cs.map((c) => dayKey(c.ts))).size;

/** Different days in the last seven, today included. */
export function daysThisWeek(cs: Completion[], now: number): number {
  const n = new Date(now), week = new Set(Array.from({ length: 7 }, (_, i) => dayKey(new Date(n.getFullYear(), n.getMonth(), n.getDate() - i, 12).getTime())));
  return new Set(cs.map((c) => dayKey(c.ts)).filter((d) => week.has(d))).size;
}

export type BadgeGroup = "days" | "milestone" | "variety" | "mastery";

export interface Badge {
  id: string;
  emoji: string;
  label: string;
  /** Earned: past-tense praise. Unearned: how to get it. */
  description: string;
  group: BadgeGroup;
  earned: boolean;
  have: number;
  need: number;
}

const MILESTONES: Array<{ id: string; emoji: string; label: string; need: number }> = [
  { id: "m1", emoji: "🌟", label: "First Solve", need: 1 },
  { id: "m5", emoji: "🖐️", label: "High Five", need: 5 },
  { id: "m10", emoji: "🔟", label: "Perfect Ten", need: 10 },
  { id: "m25", emoji: "🏅", label: "Puzzle Pro", need: 25 },
  { id: "m50", emoji: "🏆", label: "Puzzle Legend", need: 50 },
];

// Display order matches the home page; emoji/label tuned to feel like a prize.
const MASTERY: Array<{ game: string; emoji: string; label: string }> = [
  { game: "logic-grid", emoji: "🧩", label: "Logic Master" },
  { game: "math-packet", emoji: "🔢", label: "Math Whiz" },
  { game: "maze", emoji: "🌀", label: "Maze Master" },
  { game: "sudoku", emoji: "⭐", label: "Sudoku Star" },
  { game: "word-search", emoji: "🔎", label: "Word Hunter" },
  { game: "kenken", emoji: "✖️", label: "Cage King" },
  { game: "typing", emoji: "⌨️", label: "Typing Ace" },
];
const MASTERY_NEED = 5;
/** Stays at six as games are added, so nobody loses a Sampler badge they already have. */
const SAMPLER_NEED = 6;

/** The ids are from when these were days in a row: everybody who had one still has it. */
const DAYS: Array<{ id: string; emoji: string; label: string; need: number }> = [
  { id: "streak3", emoji: "🔥", label: "Three Days", need: 3 },
  { id: "streak7", emoji: "📅", label: "Seven Days", need: 7 },
];

const mk = (
  base: { id: string; emoji: string; label: string; need: number },
  group: BadgeGroup,
  have: number,
  earnedText: string,
  unearnedText: string,
): Badge => ({
  ...base,
  group,
  have,
  earned: have >= base.need,
  description: have >= base.need ? earnedText : unearnedText,
});

/** All badges (earned + in-progress), in display order. Pure. */
export function deriveBadges(cs: Completion[]): Badge[] {
  const total = cs.length;
  const perGame = new Map<string, number>();
  for (const c of cs) perGame.set(c.game, (perGame.get(c.game) ?? 0) + 1);
  const days = daysPlayed(cs);
  const gamesPlayed = perGame.size;

  const out: Badge[] = [];

  for (const s of DAYS) {
    out.push(mk(s, "days", days, `Solved puzzles on ${s.need} different days`, `Solve a puzzle on ${s.need} different days`));
  }

  for (const m of MILESTONES) {
    const p = m.need === 1 ? "puzzle" : "puzzles";
    out.push(mk(m, "milestone", total, `Solved ${m.need} ${p}`, `Solve ${m.need} ${p}`));
  }

  out.push(
    mk({ id: "sampler", emoji: "🎲", label: "Sampler", need: SAMPLER_NEED }, "variety", gamesPlayed,
      `Played ${SAMPLER_NEED} different games`, `Play ${SAMPLER_NEED} different games`),
  );

  for (const m of MASTERY) {
    const have = perGame.get(m.game) ?? 0;
    out.push(
      mk({ id: `mastery-${m.game}`, emoji: m.emoji, label: m.label, need: MASTERY_NEED }, "mastery", have,
        `Solved ${MASTERY_NEED} — ${m.label}!`, `Solve ${MASTERY_NEED} to earn ${m.label}`),
    );
  }

  return out;
}

/** Ids of currently-earned badges — for diffing against a "seen" set. */
export function earnedBadgeIds(cs: Completion[]): string[] {
  return deriveBadges(cs).filter((b) => b.earned).map((b) => b.id);
}
