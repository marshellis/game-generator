// Which source each built game was made from ("source" in its game.json).
//   npm run label <game> <checkout>   after copying a new build here: writes the checkout's repository and commit, and for a Unity or Godot game
//                                     uploads the build to the release "game-builds" (scripts/games.mjs), as those are not kept in git
//   npm run label                     lists every built game, and how many commits its repository has had since (needs `gh`)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { builtFiles, readFolder } from "../src/lib/arcade-release.ts";
import { loadBundles } from "../src/lib/arcade-manifest.ts";
import { assetOf, pack, RELEASE_TAG } from "./games.mjs";

const ARCADE = path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/arcade");
const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

/** game.json with this label, and nothing else about it changed. */
export function withSource(text, source) {
  const line = `  "source": ${JSON.stringify(source).replace(/([:,{])"/g, '$1 "').replace(/":/g, '": ').replace(/: +/g, ": ").replace(/}$/, " }")},`;
  const had = /^ {2}"source": .*$/m;
  const out = had.test(text) ? text.replace(had, () => line) : text.replace(/^( {2}"engine": .*)$/m, (l) => `${l}\n${line}`);
  if (JSON.stringify(JSON.parse(out).source) !== JSON.stringify(source)) throw new Error("game.json has no line of its own for \"engine\"");
  return out;
}

/** The commit a checkout is at. Refused when that would not be the truth: changes nobody committed, or a commit nobody else can get. */
export function commitOf(dir) {
  const git = (...a) => run("git", "-C", dir, ...a);
  if (git("status", "--porcelain", "--untracked-files=no")) throw new Error(`${dir} has changes that are not committed: commit and push them, build again, then label`);
  const commit = git("rev-parse", "HEAD");
  if (!git("branch", "-r", "--contains", commit)) throw new Error(`${dir}: commit ${commit.slice(0, 7)} is not pushed`);
  const repo = /([\w-]+\/[\w.-]+?)(?:\.git)?\/?$/.exec(git("remote", "get-url", "origin"))?.[1]; // the name only: the address may hold a key
  if (!repo) throw new Error(`${dir} has no "origin" to name`);
  return { repo, commit };
}

const IGNORE = path.join(ARCADE, "../../.gitignore");
/** Of a big game only game.json is in git. */
function ignore(game) {
  const line = `public/arcade/${game}/*`, now = fs.readFileSync(IGNORE, "utf8");
  if (!now.split("\n").includes(line)) fs.writeFileSync(IGNORE, `${now.trimEnd()}\n${line}\n!public/arcade/${game}/game.json\n`);
}
/** Named by what is in it, so one that is there already is the same one. Nothing is ever replaced: going back needs the old ones. */
export function upload(game, files) {
  const R = ["-R", "marshellis/game-generator"], there = JSON.parse(run("gh", "release", "view", RELEASE_TAG, ...R, "--json", "assets")).assets.map((a) => a.name);
  if (there.includes(assetOf(game, files))) return console.log("  its files are in the release already");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "label-"));
  try { run("gh", "release", "upload", RELEASE_TAG, pack(game, files, tmp), ...R); console.log(`  uploaded ${assetOf(game, files)}`); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [game, from] = process.argv.slice(2);
  if (game) {
    if (!from) { console.error("npm run label <game> <checkout of its repository>"); process.exit(2); }
    const dir = path.join(ARCADE, game), file = path.join(dir, "game.json");
    const source = { ...commitOf(path.resolve(process.env.INIT_CWD ?? ".", from)), files: builtFiles(readFolder(dir)) };
    fs.writeFileSync(file, withSource(fs.readFileSync(file, "utf8"), source));
    console.log(`${game}: ${source.repo}@${source.commit.slice(0, 7)}`);
    if (loadBundles(ARCADE).find((b) => b.id === game).engine !== "web") { ignore(game); upload(game, source.files); }
  } else for (const { id, source } of loadBundles(ARCADE)) if (source) {
    let since = "nobody wrote down which commit";
    if (source.commit) try { const n = Number(run("gh", "api", `repos/${source.repo}/compare/${source.commit}...HEAD`, "--jq", ".ahead_by")); since = n ? `${n} commit${n > 1 ? "s" : ""} since` : "newest"; } catch { since = "could not ask GitHub"; }
    console.log([id.padEnd(24), `${source.repo}@${source.commit?.slice(0, 7) ?? "?"}`.padEnd(48), since].join(" "));
  }
}
