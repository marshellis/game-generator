// The working level: how hard a subject's questions are for this child right now. It starts a grade below the one their birth year
// implies (a friendly warm-up), moves quickly for the first few answers, then drifts toward the level where they get about 4 in 5 right.
export interface Level { lv: number; n: number }
export type Levels = Record<string, Level>;

export const WARMUP = 5;
const MIN = 1, MAX = 8.99, STEP = 0.1;
/** Share of right answers we aim for. The parent's offset makes it harder (+) or gentler (-), so it keeps mattering as the level adapts. */
export const targetRate = (offset: number) => 0.78 - 0.06 * offset;

export const startLevel = (birthGrade: number): Level => ({ lv: Math.max(MIN, birthGrade - 1), n: 0 });

export function moveLevel(l: Level, correct: boolean, offset = 0): Level {
  const t = targetRate(offset);
  const step = l.n < WARMUP ? 0.5 : correct ? STEP : (STEP * t) / (1 - t); // up and down balance exactly at the target rate
  const lv = Math.min(MAX, Math.max(MIN, l.lv + (correct ? step : -step)));
  return { lv: Math.round(lv * 1000) / 1000, n: l.n + 1 };
}

/** The grade (1-8) to ask at: the working level plus the parent's offset. */
export const askGrade = (l: Level, offset = 0) => Math.min(8, Math.max(1, Math.floor(l.lv + offset + 1e-9)));
