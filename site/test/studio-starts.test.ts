// The games a maker can start from (src/starts, docs/studio.md): each passes the check every studio game gets, has what we promise of it, and
// says nothing of a person. That it plays well is the robot's to say: `npm run robot -- start`, and e2e/studio.spec.ts.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { check, nameOf } from "../src/lib/studio/files";
import { KINDS } from "../src/lib/studio/start-kinds";
import { startOf, untouched } from "../src/lib/studio/starts";

const DIR = path.join(__dirname, "../src/starts");
const bytes = (kind: string) => new Map(startOf(kind)!.map((f) => [f.path, Buffer.from(f.text)]));
it("every folder is a kind one can pick, and every kind has its files", () => {
  const folders = fs.readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  expect(KINDS.map((k) => k.kind).sort()).toEqual(folders);
  for (const no of ["", "../battle", "base.js", "constructor", undefined, null, 3, ["battle"], { kind: "battle" }]) expect(startOf(no), String(no)).toBeNull();
});
describe.each(KINDS.map((k) => k.kind))("%s", (kind) => {
  it("passes the check, with nothing to look at but what it is", () => { const c = check(bytes(kind), kind); expect(c.errors).toEqual([]); expect(c.entry).toMatchObject({ slug: kind, path: "index.html" }); });
  it("has a win, a lose, sound, touch and a help for the robot, and is small enough to read in one go", () => {
    const files = startOf(kind)!, game = files.find((f) => f.path === "game.js")!.text, page = files.find((f) => f.path === "index.html")!.text;
    for (const has of [/G\.win\(/, /G\.lose\(/, /G\.(sound|tone)\(/, /G\.robot\(\{/, /\bwin(: |\()/, /\blose(: |\()/, /touch/]) expect(has.test(game), String(has)).toBe(true);
    expect(page).toContain("base.js"); expect(files.reduce((n, f) => n + f.text.length, 0)).toBeLessThan(40_000);
  });
  it("is known as untouched until one letter changes", () => {
    const files = startOf(kind)!; expect(untouched(nameOf(files, []))).toBe(true);
    expect(untouched(nameOf(files.map((f) => (f.path === "game.js" ? { ...f, text: `${f.text} ` } : f)), []))).toBe(false);
  });
});
it("no release is not an untouched one", () => { expect(untouched(undefined)).toBe(false); expect(untouched("")).toBe(false); });
