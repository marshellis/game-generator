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
