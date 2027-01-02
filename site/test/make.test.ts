// "Make a puzzle" (/make): exactly the exercise or puzzle somebody asked for, by any name they know it by.
import { describe, expect, it } from "vitest";
import { find, type Ask } from "../src/lib/find";
import { KINDS, drawN, gradesText, kindOf, make, makeUrl, madeId, readMake } from "../src/lib/make";
import { makeCards } from "../src/lib/make-cards";
import { challengeLink } from "../src/lib/challenge";

const search = (q: string) => find(makeCards(), { q, shelf: "", only: new Set() } satisfies Ask).map((m) => m.id);
const read = (slug: string, q = "") => readMake(slug, new URLSearchParams(q));

describe("finding it", () => {
  it.each([["math snake", "number-path"], ["snake", "number-path"], ["number path", "number-path"], ["times tables", "times-tables"], ["multiplication", "times-tables"], ["long multiplication", "line-it-up"], ["word problems", "story-problems"],
    ["fractions", "fraction-workout"], ["pemdas", "hit-the-target"], ["rounding", "rounding"], ["money", "count-the-money"], ["magic square", "number-square"], ["expanded form", "break-apart"], ["maze", "maze"], ["sudoku", "sudoku"]])("“%s” finds %s", (q, slug) => expect(search(q)).toContain(slug));
  it("the snake is the first answer to “math snake”, and a word nobody uses finds nothing", () => { expect(search("math snake")[0]).toBe("number-path"); expect(search("xylophone")).toEqual([]); });
});

describe("the address is the puzzle", () => {
  it("every kind, at every grade it is for, is made, and the same again from its address", () => {
    for (const kind of KINDS) for (const grade of kind.grades) {
      const a = { kind, grade, size: "m" as const, n: 4321 }, url = new URL(makeUrl(a), "https://x");
      const back = read(url.pathname.split("/")[2]!, url.search)!;
      expect(back).toMatchObject({ grade, n: 4321, size: "m" });
      expect(make({ ...back, n: back.n! }), `${kind.slug} g${grade}`).toEqual(make(a));
      expect(madeId(a)).toMatch(/^[A-Za-z0-9._-]{1,100}$/); // what learn/report takes
    }
  });
  it("puts right what there is not: a grade it is not for, a size, a choice, a number", () => {
    expect(read("number-path", "grade=1")).toMatchObject({ grade: 2, size: "m", n: null });
    expect(read("number-path", "grade=99&size=huge&n=-4")).toMatchObject({ grade: 8, size: "m", n: null });
    expect(read("missing-number", "grade=2&only=divide")!.only).toBeUndefined();
    expect(read("missing-number", "grade=g4&only=divide")).toMatchObject({ grade: 4, only: "divide" });
    for (const n of ["0", "1e9", "1234567", "12abc", "<b>"]) expect(read("maze", `n=${encodeURIComponent(n)}`)!.n, n).toBeNull();
    for (const slug of ["nope", "kenken", "logic-grid", "__proto__", "constructor", undefined]) expect(readMake(slug, new URLSearchParams())).toBeNull();
  });
  it("a new one is drawn inside the numbers an address can hold", () => { expect(drawN(() => 0)).toBe(1); expect(drawN(() => 0.9999999)).toBe(999_999); });
  it("the next one like it keeps every choice and not the number", () => expect(makeUrl({ ...read("times-tables", "grade=4&size=l&only=7&n=12")!, n: null })).toBe("/make/times-tables?grade=4&size=l&only=7"));
  it("a friend gets the very same puzzle, and the link holds nothing else", () => {
    expect(challengeLink("https://x", "/make/times-tables", undefined, "?grade=4&only=7&n=12&from=Ann&size=Ann")).toBe("https://x/make/times-tables?grade=4&only=7&n=12&c=1");
    expect(challengeLink("https://x", "/maze/a", 5, "?grade=4")).toBe("https://x/maze/a?c=1&beat=5");
  });
  it("says its grades", () => { expect(gradesText(kindOf("number-path")!.grades)).toBe("Grades 2 to 8"); expect(gradesText([3])).toBe("Grade 3"); });
});
