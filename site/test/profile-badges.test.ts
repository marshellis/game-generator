import { describe, it, expect } from "vitest";
import { dayKey, daysPlayed, daysThisWeek, deriveBadges } from "../src/lib/profile/badges";
import type { Completion } from "../src/lib/profile/types";

// Local-noon timestamps keep day bucketing deterministic regardless of the
// machine's timezone (no test runs near a midnight boundary).
const day = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12, 0, 0).getTime();
const c = (game: string, puzzleId: string, ts: number, grade = "g1"): Completion => ({ game, puzzleId, grade, ts });

const find = (bs: ReturnType<typeof deriveBadges>, id: string) => {
  const b = bs.find((x) => x.id === id);
  if (!b) throw new Error(`no badge ${id}`);
  return b;
};

describe("dayKey", () => {
  it("buckets a timestamp into a local YYYY-MM-DD string", () => {
    expect(dayKey(day(2026, 6, 7))).toBe("2026-06-07");
  });
});

describe("days played", () => {
  const cs = [c("maze", "a", day(2026, 6, 1)), c("maze", "b", day(2026, 6, 3)), c("maze", "d", day(2026, 6, 3)), c("maze", "e", day(2026, 5, 20))];
  it("counts different days, and a day off takes nothing away", () => { expect(daysPlayed([])).toBe(0); expect(daysPlayed(cs)).toBe(3); });
  it("counts the last seven days, today included", () => { expect(daysThisWeek(cs, day(2026, 6, 7))).toBe(2); expect(daysThisWeek(cs, day(2026, 6, 8))).toBe(1); expect(daysThisWeek(cs, day(2026, 7, 1))).toBe(0); });
});

describe("deriveBadges", () => {
  const now = day(2026, 6, 7);

  it("returns every badge unearned for a brand-new player, with zero progress", () => {
    const bs = deriveBadges([]);
    expect(bs.length).toBeGreaterThan(0);
    expect(bs.every((b) => !b.earned)).toBe(true);
    expect(find(bs, "m1").have).toBe(0);
    expect(find(bs, "m1").need).toBe(1);
  });

  it("earns First Solve on the very first completion", () => {
    const bs = deriveBadges([c("maze", "a", now)], now);
    expect(find(bs, "m1").earned).toBe(true);
    expect(find(bs, "m5").earned).toBe(false);
    expect(find(bs, "m5").have).toBe(1);
  });

  it("earns milestone badges as the total climbs", () => {
    const cs = Array.from({ length: 10 }, (_, i) => c("maze", `m${i}`, now));
    const bs = deriveBadges(cs);
    expect(find(bs, "m5").earned).toBe(true);
    expect(find(bs, "m10").earned).toBe(true);
    expect(find(bs, "m25").earned).toBe(false);
    expect(find(bs, "m25").have).toBe(10);
  });

  it("earns a per-game mastery badge at 5 solves of that game", () => {
    const cs = Array.from({ length: 5 }, (_, i) => c("maze", `m${i}`, now));
    const bs = deriveBadges(cs);
    expect(find(bs, "mastery-maze").earned).toBe(true);
    expect(find(bs, "mastery-maze").label).toBe("Maze Master");
    // a different game's mastery is not earned, and shows that game's progress
    expect(find(bs, "mastery-sudoku").earned).toBe(false);
    expect(find(bs, "mastery-sudoku").have).toBe(0);
  });

  it("earns the Sampler badge only after every game has been played once", () => {
    const games = ["logic-grid", "math-packet", "maze", "sudoku", "word-search", "kenken"];
    const five = games.slice(0, 5).map((g, i) => c(g, `p${i}`, now));
    expect(find(deriveBadges(five), "sampler").earned).toBe(false);
    expect(find(deriveBadges(five), "sampler").have).toBe(5);
    const all = games.map((g, i) => c(g, `p${i}`, now));
    expect(find(deriveBadges(all), "sampler").earned).toBe(true);
  });

  it("earns the days badges from different days, with gaps", () => {
    const cs = [day(2026, 5, 1), day(2026, 5, 20), day(2026, 6, 7)].map((t, i) => c("maze", `s${i}`, t));
    const bs = deriveBadges(cs);
    expect(find(bs, "streak3").earned).toBe(true);
    expect(find(bs, "streak3").have).toBe(3);
    expect(find(bs, "streak7").earned).toBe(false);
  });
});
