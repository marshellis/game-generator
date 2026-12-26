// What a search engine and a shared link are told.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { catalogue } from "../src/lib/catalogue";
import { sitemapPaths, sitemapXml } from "../src/lib/sitemap";

const PAGES = path.join(import.meta.dirname, "../src/pages");
const files = fs.readdirSync(PAGES, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".astro"));

describe("the list for search engines", () => {
  const paths = sitemapPaths(["/maze/a", "/maze/a"]);
  it("has every game for everybody, and none for older players", () => {
    for (const g of catalogue()) expect(paths.includes(g.url), `${g.id} (${g.minAge}+)`).toBe(g.minAge! <= 7);
    expect(paths).toContain("/number-cages"); expect(paths).toContain("/arcade/laser-hop/play"); expect(paths).not.toContain("/arcade/gilla/play");
  });
  it("names a page once, and nothing that belongs to one family", () => {
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.filter((p) => /family|profile|store|api/.test(p))).toEqual([]);
  });
  it("writes whole addresses, safely", () => {
    expect(sitemapXml("https://games.marshellis.com", ["/a?b=1&c=2"])).toContain("<loc>https://games.marshellis.com/a?b=1&#38;c=2</loc>");
  });
});
it("every page that can be found says what it is", () => {
  for (const f of files) {
    const s = fs.readFileSync(path.join(PAGES, f), "utf8"), tag = /<(Base|LegalPage) [^\n]*/.exec(s)?.[0];
    if (tag && !/\bnoindex\b/.test(tag)) expect(tag, f).toMatch(/\bdescription=/);
  }
});
it("nobody is shown a name that is somebody's trademark", () => {
  for (const f of files) expect(fs.readFileSync(path.join(PAGES, f), "utf8").replace(/^import.*$/gm, "").replace(/initKenKen|<KenKen /g, ""), f).not.toMatch(/KenKen/);
  for (const g of catalogue()) expect(`${g.title} ${g.short}`).not.toMatch(/kenken/i);
});
