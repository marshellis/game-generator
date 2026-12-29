// The photos of real hands the camera tests use. This repository is public: only photos anyone may share, with where each is from.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DIR = path.resolve(__dirname, "fixtures/hands"), credits: Record<string, string>[] = JSON.parse(fs.readFileSync(path.join(DIR, "credits.json"), "utf8"));
/** What is wrong with a folder of photos and its list. */
function wrong(files: Map<string, Buffer>, list: Record<string, string>[]) {
  const bad: string[] = [];
  for (const f of files.keys()) if (!list.some((c) => c.file === f)) bad.push(`${f}: not in credits.json`);
  for (const c of list) {
    const b = files.get(c.file); if (!b) { bad.push(`${c.file}: no such file`); continue; }
    if (createHash("sha256").update(b).digest("hex") !== c.sha256) bad.push(`${c.file}: not the photo the list describes`);
    if (!/^(CC0|CC BY( |-SA )[1-4]\.0|Public domain)$/.test(c.licence ?? "")) bad.push(`${c.file}: licence "${c.licence}" is not a free one`);
    if (!c.author || !c.shows || !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:./.test(c.source ?? "") || !/^https?:\/\/creativecommons\.org\//.test(c.licenceUrl ?? "")) bad.push(`${c.file}: author, what it shows, source or licence address missing`);
    if (b.includes("Exif\0")) bad.push(`${c.file}: still has the camera's own data (place, time)`);
  }
  return bad;
}
const here = new Map(fs.readdirSync(DIR).filter((f) => f !== "credits.json").map((f) => [f, fs.readFileSync(path.join(DIR, f))]));

describe("photos of real hands", () => {
  it("each one is free to share, and says whose it is and where it is from", () => { expect(here.size).toBeGreaterThanOrEqual(5); expect(wrong(here, credits)).toEqual([]); });
  it("a photo without a source, with another licence, swapped, or with camera data is noticed", () => {
    const [c] = credits, b = here.get(c.file)!, one = (list: Record<string, string>[], data = b) => wrong(new Map([[c.file, data]]), list).join();
    expect(one([])).toMatch(/not in credits/); expect(one([{ ...c, licence: "CC BY-NC 4.0" }])).toMatch(/not a free one/); expect(one([{ ...c, licence: "" }])).toMatch(/not a free one/);
    expect(one([{ ...c, source: "" }])).toMatch(/missing/); expect(one([{ ...c, author: "" }])).toMatch(/missing/); expect(one([c], Buffer.concat([b, Buffer.from("Exif\0")]))).toMatch(/not the photo.*camera/); expect(one([c])).toBe("");
  });
});
