// The photos of real hands the camera tests use. This repository is public: only photos anyone may share, with where each is from.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DIR = path.resolve(__dirname, "fixtures/hands"), credits: Record<string, string>[] = JSON.parse(fs.readFileSync(path.join(DIR, "credits.json"), "utf8"));
const LICENCES: [RegExp, RegExp][] = [   // the licence, and the only page that is its own
  [/^CC0$/, /^https?:\/\/creativecommons\.org\/publicdomain\/zero\/1\.0(\/|$)/], [/^Public domain$/, /^https?:\/\/creativecommons\.org\/publicdomain\/mark\/1\.0(\/|$)/],
  [/^CC BY [1-4]\.0$/, /^https?:\/\/creativecommons\.org\/licenses\/by\/([1-4]\.0)(\/|$)/], [/^CC BY-SA [1-4]\.0$/, /^https?:\/\/creativecommons\.org\/licenses\/by-sa\/([1-4]\.0)(\/|$)/]];
/** What is wrong with a folder of photos and its list. */
function wrong(files: Map<string, Buffer>, list: Record<string, string>[]) {
  const bad: string[] = [];
  for (const f of files.keys()) if (!list.some((c) => c.file === f)) bad.push(`${f}: not in credits.json`);
  for (const c of list) {
    const b = files.get(c.file); if (!b) { bad.push(`${c.file}: no such file`); continue; }
    if (createHash("sha256").update(b).digest("hex") !== c.sha256) bad.push(`${c.file}: not the photo the list describes`);
    const page = LICENCES.find(([name]) => name.test(c.licence ?? ""))?.[1].exec(c.licenceUrl ?? "");
    if (!LICENCES.some(([name]) => name.test(c.licence ?? ""))) bad.push(`${c.file}: licence "${c.licence}" is not a free one`);
    else if (!page || !c.licence.endsWith(/^\d/.test(page[1]) ? page[1] : "")) bad.push(`${c.file}: the licence address is not that licence's page`);
    if (!c.author?.trim() || !c.shows?.trim() || !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:./.test(c.source ?? "")) bad.push(`${c.file}: author, what it shows or source missing`);
    if (!/\.jpg$/.test(c.file) || b.readUInt16BE(0) !== 0xffd8) bad.push(`${c.file}: not a .jpg`);
    if (["Exif\0", "ns.adobe.com/xap", "<x:xmpmeta", "Photoshop 3.0"].some((t) => b.includes(t))) bad.push(`${c.file}: still has the camera's own data (place, time)`);
  }
  return bad;
}
const all = fs.readdirSync(DIR, { withFileTypes: true, recursive: true }).filter((f) => !f.isDirectory()).map((f) => path.relative(DIR, path.join(f.parentPath, f.name)));
const here = new Map(all.filter((f) => f !== "credits.json").map((f) => [f, fs.readFileSync(path.join(DIR, f))]));

describe("photos of real hands", () => {
  it("each one is free to share, and says whose it is and where it is from", () => { expect(here.size).toBeGreaterThanOrEqual(5); expect(wrong(here, credits)).toEqual([]); });
  it("a photo without a source, with another licence, swapped, or with camera data is noticed", () => {
    const [c] = credits, b = here.get(c.file)!, one = (list: Record<string, string>[], data = b) => wrong(new Map([[c.file, data]]), list).join();
    expect(one([])).toMatch(/not in credits/); expect(one([{ ...c, licence: "CC BY-NC 4.0" }])).toMatch(/not a free one/); expect(one([{ ...c, licence: "" }])).toMatch(/not a free one/);
    expect(one([{ ...c, source: "" }])).toMatch(/missing/); expect(one([{ ...c, author: "" }])).toMatch(/missing/); expect(one([c], Buffer.concat([b, Buffer.from("Exif\0")]))).toMatch(/not the photo.*camera/); expect(one([c])).toBe("");
    expect(one([{ ...c, licenceUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0" }])).toMatch(/not that licence's page/); expect(one([{ ...c, licence: "CC BY-SA 3.0" }])).toMatch(/not that licence's page/); expect(one([{ ...c, licence: "CC0" }])).toMatch(/not that licence's page/);
    expect(one([{ ...c, author: " ", shows: " " }])).toMatch(/missing/); expect(one([c], Buffer.concat([b, Buffer.from("http://ns.adobe.com/xap/1.0/")]))).toMatch(/camera/); expect(one([c], Buffer.from("\x89PNG", "latin1"))).toMatch(/not a \.jpg/);
  });
  it("no other photo lies among the tests, where nobody asks whose it is", () => {
    const stray = ["test", "e2e"].flatMap((d) => fs.readdirSync(path.resolve(__dirname, "..", d), { withFileTypes: true, recursive: true }).filter((f) => f.isFile() && /\.(jpe?g|png|webp|heic|heif|gif|avif|bmp|tiff?|mp4|mov|webm)$/i.test(f.name)).map((f) => path.join(f.parentPath, f.name)));
    expect(stray.filter((f) => !f.startsWith(DIR + path.sep) && !f.includes("test-results"))).toEqual([]);
  });
});
