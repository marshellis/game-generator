// Used by the site build (astro.config.mjs) and the tests (vitest.config.ts) alike.
import fs from "node:fs";

/** Constants put into the server code at build time. */
export const define = {
  __ARCADE_SLUGS__: JSON.stringify(
    fs.readdirSync(new URL("./public/arcade", import.meta.url), { withFileTypes: true }).filter((e) => e.isDirectory() && !/^[_.]/.test(e.name)).map((e) => e.name),
  ),
};
