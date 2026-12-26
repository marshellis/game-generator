// The pages we want people to find, for search engines (pages/sitemap.xml.ts). Left out: anything for one family, and games for older players.
import { FOR_EVERYBODY } from "./ages";
import { catalogue, makers, type CatalogueGame } from "./catalogue";

/** A search engine should bring a family to games for everybody first. The older ones are on the site, just not handed out. */
export const listed = (g: Pick<CatalogueGame, "minAge">): boolean => (g.minAge ?? 99) <= FOR_EVERYBODY;

export function sitemapPaths(puzzlePages: string[]): string[] {
  return [...new Set(["/", "/teachers", "/lacrosse", "/privacy", "/terms", ...catalogue().filter(listed).map((g) => g.url), ...makers().filter((m) => m.games.some(listed)).map((m) => `/made-by/${m.slug}`), ...puzzlePages])];
}
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const sitemapXml = (origin: string, paths: string[]): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${esc(new URL(p, origin).href)}</loc></url>`).join("\n")}\n</urlset>\n`;
