import { describe, expect, it } from "vitest";
import { ACTIVITY_GENS } from "../src/games/math-packet/activities";
import { EXERCISES, SIZES, exercise, gradesOf, makeExercise } from "../src/games/math-packet/exercises";
import { GRADES } from "../src/games/math-packet/grades";
import { validateMathPacket } from "../src/games/math-packet/validate";

describe("one exact exercise, by name", () => {
  it("every kind of exercise a worksheet can hold can be asked for", () => {
    expect(new Set(EXERCISES.map((e) => e.type))).toEqual(new Set(ACTIVITY_GENS.map((a) => a.type)));
    expect(new Set(EXERCISES.map((e) => e.slug)).size).toBe(EXERCISES.length);
    expect(new Set(EXERCISES.map((e) => e.name)).size).toBe(EXERCISES.length);
  });
  it("the math snake is there under its old name", () => expect(exercise("number-path")!.words).toContain("math snake"));

  it.each(EXERCISES.map((e) => [e.slug, e] as const))("%s: right, never twice the same on a sheet, the same again for the same seed, at every grade, size and choice", (slug, e) => {
    expect(gradesOf(e).length).toBeGreaterThan(0);
    for (const grade of gradesOf(e)) for (const only of [undefined, ...(e.only?.options(GRADES[`g${grade}`]!) ?? []).map((o) => o.id)]) {
      const counts = SIZES.map(({ id: size }) => {
        let n = 0;
        for (const seed of [1, 77, 4242]) {
          const ask = { slug, grade, seed, size, only }, a = makeExercise(ask);
          expect(makeExercise(ask)).toEqual(a);
          expect(validateMathPacket({ activities: [a] })).toEqual([]);
          expect(new Set(a.items.map((i) => JSON.stringify(i))).size).toBe(a.items.length);
          expect(a.title).toBe(e.name);
          n += a.items.length;
        }
        return n;
      });
      expect(counts[0]!, `${slug} g${grade} ${only}`).toBeGreaterThan(0);
      expect(counts[1]!, `${slug} g${grade} ${only}: some is more than a few`).toBeGreaterThan(counts[0]!);
      expect(counts[2]!).toBeGreaterThanOrEqual(counts[1]!);
    }
  });
  it("a choice is kept: only adding is only adding, and the 7 times table is sevens", () => {
    const add = makeExercise({ slug: "missing-number", grade: 4, seed: 5, size: "l", only: "add" }), seven = makeExercise({ slug: "times-tables", grade: 3, seed: 5, size: "l", only: "7" });
    if (add.type !== "missingNumber" || seven.type !== "missingNumber") throw new Error("wrong type");
    expect(add.items.every((i) => i.op === "+")).toBe(true);
    expect(seven.items.every((i) => i.op === "×" && i.left === 7)).toBe(true);
    expect(new Set(seven.items.map((i) => i.right)).size).toBe(9); // 2 to 10 in grade 3
  });
  it("another seed is another sheet", () => expect(makeExercise({ slug: "number-path", grade: 4, seed: 1 })).not.toEqual(makeExercise({ slug: "number-path", grade: 4, seed: 2 })));
  it("a choice the grade does not have is a mix, and a grade it is not made for is refused", () => {
    expect(makeExercise({ slug: "missing-number", grade: 2, seed: 1, only: "divide" })).toEqual(makeExercise({ slug: "missing-number", grade: 2, seed: 1 }));
    expect(() => makeExercise({ slug: "number-path", grade: 1, seed: 1 })).toThrow();
    expect(() => makeExercise({ slug: "nope", grade: 1, seed: 1 })).toThrow();
  });
});
