// Which games a change can break: prints "all", or the changed games' folders ("flappy,hand-wizard"), or "none".
//   node e2e/which.mjs <file>...        (or the file names on stdin, one a line)
//   node e2e/which.mjs --multiplayer    the same question for the multiplayer tests: prints "run" or "skip"
// Used by .github/workflows/e2e.yml and e2e-multiplayer.yml. A test of the site, the shared kit or a test itself means every game.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

/** Files that no browser test can notice. */
const QUIET = [/^docs\//, /^generator\/(?!src)/, /\.md$/, /^\.canopy\//, /^site\/test\//, /^site\/e2e\/[^/]+\.mjs$/, /^\.github\/workflows\/(?!e2e\.yml)/];
/** Read straight from each game.json: this runs on a bare checkout, before the big games' files are there (scripts/games.mjs). */
const ARCADE = fileURLToPath(new URL("../public/arcade/", import.meta.url));
const allGames = () => fs.readdirSync(ARCADE).filter((id) => !/^[_.]/.test(id) && fs.existsSync(`${ARCADE}${id}/game.json`))
  .map((id) => ({ id, sharesBuildWith: JSON.parse(fs.readFileSync(`${ARCADE}${id}/game.json`, "utf8")).sharesBuildWith ?? [] }));
export function which(files, bundles = allGames()) {
  const games = new Set(), ids = new Set(bundles.map((b) => b.id));
  for (const f of files) {
    if (f.startsWith("site/test/fixtures/hands/")) { games.add("hand-wizard"); continue; }      // the photos e2e/finger-photos.spec.ts plays to it
    if (QUIET.some((q) => q.test(f))) continue;
    const game = /^site\/public\/arcade\/([^/]+)\//.exec(f)?.[1];
    if (!game || game.startsWith("_")) return "all";
    if (ids.has(game)) games.add(game);                                                    // (not there any more: nothing to open)
    for (const b of bundles) if (b.sharesBuildWith.includes(game)) games.add(b.id);        // it uses that game's files
  }
  return [...games].sort().join(",") || "none";
}
/** The games e2e/multiplayer/ plays (test/e2e-which.test.ts holds this list to the files there). */
export const MULTIPLAYER = ["above-treeline", "battle-royale", "galaga", "hide-and-seek", "net-rally", "nexus", "ragdoll-siege", "snowball-arena", "trollfight"];
/** Its own files are quiet for the ordinary suite where they are scripts, never here. */
export function multiplayer(files, bundles) {
  const games = which(files, bundles);
  return games === "all" || files.some((f) => f.startsWith("site/e2e/multiplayer/") || f === ".github/workflows/e2e-multiplayer.yml") || games.split(",").some((g) => MULTIPLAYER.includes(g));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const given = process.argv.slice(2), mp = given[0] === "--multiplayer"; if (mp) given.shift();
  const files = given.length ? given : fs.readFileSync(0, "utf8").split("\n").filter(Boolean);
  console.log(mp ? (multiplayer(files) ? "run" : "skip") : which(files));
}
