/**
 * The arcade as the site's pages see it: cards, addresses, and what each play page grants its game.
 * What a game is comes from its own game.json (arcade-manifest.ts); nothing about one game is written here.
 */
import path from "node:path";
import { loadBundles, type ArcadeGame, type Bundle } from "./arcade-manifest";
export type { ArcadeGame, Bundle, Input, Players, Shelf } from "./arcade-manifest";
export { SHELVES, INPUTS, AGES } from "./arcade-manifest";

/** Default location of game folders, relative to the site/ working dir. */
export const ARCADE_DIR = path.resolve(process.cwd(), "public/arcade");

/** Every thing to play, newest first. A bundle with several entries gives one card each, plus its collection page. */
export function loadArcadeGames(dir: string = ARCADE_DIR): ArcadeGame[] {
  return loadBundles(dir).flatMap((b) => b.entries).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Days since createdAt; used by the index to show a "NEW" badge. */
export function isNew(createdAt: string, now: Date, withinDays = 14): boolean {
  const age = (now.getTime() - Date.parse(createdAt)) / 86_400_000;
  return age >= 0 && age <= withinDays;
}

/** Address of the raw game file (served from public/): what the play page frames. */
export function gameUrl(g: Pick<ArcadeGame, "bundle" | "path">): string {
  return `/arcade/${g.bundle}/${g.path}`;
}

/** A game's picture, on the host that serves game files. Undefined when it has none. */
export function coverUrl(g: Pick<ArcadeGame, "bundle" | "cover">, arcadeOrigin: string = (import.meta.env?.PUBLIC_ARCADE_ORIGIN ?? "").replace(/\/$/, "")): string | undefined {
  return g.cover && `${arcadeOrigin}/arcade/${g.bundle}/${g.cover}`;
}

/**
 * URL of the wrapper play page (site chrome + iframed game). It MUST live one segment deeper than the game folder: Astro builds a
 * page route `/x` to the file `x/index.html`, so a wrapper at `/arcade/<slug>` would overwrite the static game at
 * `arcade/<slug>/index.html`. The trailing `/play` keeps the wrapper's output clear of the game.
 */
export function playUrl(slug: string): string {
  return `/arcade/${slug}/play`;
}

/** The game iframe's permission policy (`allow=`). The camera only for a bundle that declares it (the browser still asks the player). Nobody gets the microphone.
 *  A name alone means "for the address in src". An isolated game has no address, so in Safari it got nothing (no game controllers): there it says
 *  "for anybody", and `frame-src` sees to it that nothing but the game is ever in the frame. */
export function frameAllow(b: Pick<Bundle, "capabilities" | "isolated">): string {
  const to = b.isolated ? " *" : "";
  return ["fullscreen", "autoplay", "gamepad", "pointer-lock"].map((x) => x + to).join("; ") + (b.capabilities.camera ? "; camera" : "");
}

/**
 * What the play page may put in a frame: this game's own folder and nothing else (CSP `frame-src`). Without a separate arcade
 * origin (local dev, previews) games share the site's origin, so the page may frame itself.
 */
export function frameSources(bundle: string, arcadeOrigin: string, isolated = false, storage = false): string {
  return arcadeOrigin ? `frame-src ${arcadeOrigin}/arcade/${isolated ? "_r/" : ""}${bundle}/${storage ? ` ${arcadeOrigin}/arcade/_saves/old.html` : ""}` : "frame-src 'self'";
}
/** An isolated game's frame has no origin at all: `allow-same-origin` is what would give it the arcade's, shared with every other game. */
export const frameSandbox = (b: Pick<Bundle, "isolated">) => (b.isolated ? "allow-scripts allow-pointer-lock" : "allow-scripts allow-same-origin allow-pointer-lock");

/** What the page around a game lets it do: exactly what its folder declares. A frame may move between the entries of its own bundle, so they share. */
export function hostGrants(b: Bundle, g: ArcadeGame): { slug: string; bundle: string; board: string; boards: string[]; rooms: string[]; challenge: boolean; storage: string[] | null } {
  const first = g.boards.find((x) => !x.pairs);
  return {
    slug: g.slug, bundle: b.id, board: first?.id ?? g.slug, challenge: first?.order !== "lower",
    boards: b.entries.flatMap((e) => e.boards.map((x) => x.id)), rooms: b.capabilities.rooms, storage: b.storage,
  };
}

/** For the trophy case: which page a leaderboard belongs to. */
export function boardPages(games: ArcadeGame[]): Record<string, { title: string; emoji: string; url: string }> {
  return Object.fromEntries(games.flatMap((g) => [...new Set([...(g.collection ? [] : [g.slug]), ...g.boards.map((b) => b.id)])].map((id) => [id, { title: [g.title, g.boards.find((b) => b.id === id)?.title].filter(Boolean).join(": "), emoji: g.emoji, url: playUrl(g.slug) }])));
}
