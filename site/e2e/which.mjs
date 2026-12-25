// Which games a change can break: prints "all", or the changed games' folders ("flappy,hand-wizard"), or "none".
//   node e2e/which.mjs <file>...        (or the file names on stdin, one a line)
// Used by .github/workflows/e2e.yml. A test of the site, the shared kit or a test itself means every game.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { loadBundles } from "../src/lib/arcade-manifest.ts";

/** Files that no browser test can notice. */
const QUIET = [/^docs\//, /^generator\/(?!src)/, /\.md$/, /^\.canopy\//, /^site\/test\//, /^site\/e2e\/[^/]+\.mjs$/, /^\.github\/workflows\/(?!e2e\.yml)/];
export function which(files, bundles = loadBundles(fileURLToPath(new URL("../public/arcade", import.meta.url)))) {
  const games = new Set(), ids = new Set(bundles.map((b) => b.id));
  for (const f of files) {
    if (QUIET.some((q) => q.test(f))) continue;
    const game = /^site\/public\/arcade\/([^/]+)\//.exec(f)?.[1];
    if (!game || game.startsWith("_")) return "all";
    if (ids.has(game)) games.add(game);                                                    // (not there any more: nothing to open)
    for (const b of bundles) if (b.sharesBuildWith.includes(game)) games.add(b.id);        // it uses that game's files
  }
  return [...games].sort().join(",") || "none";
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const given = process.argv.slice(2);
  console.log(which(given.length ? given : fs.readFileSync(0, "utf8").split("\n").filter(Boolean)));
}
