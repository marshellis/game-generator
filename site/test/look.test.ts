// The look of the site's own pages: things a person cannot see in review, held by a test. Contrast is WCAG 2.2 AA.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
const css = fs.readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
const token = (n: string) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`))![1]!;
const lum = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i]!, 0);
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };

describe("the site's colours", () => {
  it.each([["#ffffff", "night"], ["soft", "night"], ["soft", "night-deep"], ["#ffffff", "cart"], ["soft", "cart"], ["night", "yellow"], ["night", "coral"], ["night", "mint"], ["night", "sky"], ["night", "paper"], ["ink-soft", "paper"], ["color-slate-400", "paper"], ["color-slate-500", "paper"], ["ink-soft", "color-slate-100"],
    ["color-brand-600", "paper"], ["color-brand-700", "color-brand-100"], ["color-brand-800", "color-brand-100"], ["good", "good-bg"], ["bad", "bad-bg"], ["bad", "paper"], ["#ffffff", "good"], ["#ffffff", "bad"], ["night", "note-bg"], ["#ffb4ac", "night"]])("%s text on %s is readable", (fg, bg) => {
    expect(ratio(fg.startsWith("#") ? fg : token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
  });
  it("the outline of a button or a field on paper can be seen", () => { for (const bg of ["#ffffff", token("paper")]) expect(ratio(css.match(/\.on-paper \{[^}]*--line: (#[0-9a-f]{6})/)![1]!, bg)).toBeGreaterThanOrEqual(3); });
  it("the edge of a cartridge and the focus ring can be seen", () => {
    expect(ratio(token("edge"), token("cart"))).toBeGreaterThanOrEqual(3);
    expect(ratio(token("yellow"), token("night"))).toBeGreaterThanOrEqual(3);
  });
});

describe("the site's own pages use the shelf's colours and parts (docs/look.md)", () => {
  const src = new URL("../src/", import.meta.url), own = (fs.readdirSync(src, { recursive: true }) as string[]).filter((f) => /\.(astro|ts|css)$/.test(f) && !/^starts\//.test(f)).map((f) => [f, fs.readFileSync(new URL(f, src), "utf8")] as const);
  const with_ = (re: RegExp) => own.flatMap(([f, text]) => { const m = re.exec(text); return m ? [`${f}: ${m[0]}`] : []; });
  it("no colour of Tailwind's but slate and brand, which are the shelf's here", () => {
    expect(own.length).toBeGreaterThan(100);
    expect(with_(/\b(?:bg|text|border|ring|from|to|via|fill|stroke|accent|decoration|outline|divide)-(?:gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/)).toEqual([]);
  });
  it("the family page and the owners' pages ask in the site's own box, never the browser's (lib/ask-client.ts)", () => {
    const pages = own.filter(([f]) => /^(pages\/family\.astro|pages\/studio\/|lib\/studio\/.*-client\.ts|lib\/(learner|beta)-family\.ts)/.test(f)); expect(pages.length).toBeGreaterThan(8);
    expect(pages.filter(([, text]) => /(?<![\w.])(?:window\.)?(?:confirm|prompt|alert)\(/.test(text)).map(([f]) => f)).toEqual([]);
  });
  it("a heading's size is not set on a page", () => { expect(with_(/<h[12][^>]*class="[^"]*\btext-(?:xs|sm|base|lg|xl|\dxl)\b/)).toEqual([]); });
});
