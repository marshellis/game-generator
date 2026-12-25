// Used by the site build (astro.config.mjs) and the tests (vitest.config.ts) alike.
import { fileURLToPath } from "node:url";
import { allBoards, loadBundles } from "./src/lib/arcade-manifest.ts";

const bundles = loadBundles(fileURLToPath(new URL("./public/arcade", import.meta.url)));

/** Constants put into the server code at build time, all read from the games' own game.json. */
export const define = {
  __ARCADE_SLUGS__: JSON.stringify(bundles.flatMap((b) => b.entries.map((e) => e.slug))),
  __ARCADE_BOARDS__: JSON.stringify(allBoards(bundles)),
};
