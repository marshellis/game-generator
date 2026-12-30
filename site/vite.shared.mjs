// Used by the site build (astro.config.mjs) and the tests (vitest.config.ts) alike.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { allBoards, loadBundles } from "./src/lib/arcade-manifest.ts";
import { readFolder, releaseOf } from "./src/lib/arcade-release.ts";
import { gamePolicy, POLICY_HEADER } from "./src/lib/arcade-policy.ts";

const ARCADE = fileURLToPath(new URL("./public/arcade", import.meta.url)), bundles = loadBundles(ARCADE);
/** Each isolated game's releases, newest first: its folder as it is now, and what scripts/releases.mjs brought along. */
const kept = fs.existsSync(`${ARCADE}/_r/index.json`) ? JSON.parse(fs.readFileSync(`${ARCADE}/_r/index.json`, "utf8")) : {};
const releases = Object.fromEntries(bundles.filter((b) => b.isolated).map((b) => {
  const now = releaseOf(readFolder(`${ARCADE}/${b.id}`));
  return [b.id, [now, ...(kept[b.id] ?? []).map((r) => r.release).filter((r) => r !== now)]];
}));

/** Kinds of files the studio can hold (lib/studio/files.ts and assets.ts). */
const OPENS = /\.(html|m?js|css|json|txt|svg|gltf|fnt|atlas|png|jpg|gif|webp|mp3|ogg|wav|m4a|woff2?|ttf|glb)$/;

/** Constants put into the server code at build time, all read from the games' own game.json. */
export const define = {
  __ARCADE_SLUGS__: JSON.stringify(bundles.flatMap((b) => b.entries.map((e) => e.slug))),
  /** For the studio: which games it can open, and why not the others (lib/studio/ours.ts). */
  __ARCADE_OURS__: JSON.stringify(bundles.map((b) => {
    const files = b.isolated ? [...readFolder(`${ARCADE}/${b.id}`).keys()].sort() : [], [e] = b.entries;
    const why = b.engine !== "web" ? "engine" : b.source ? "built" : b.capabilities.connect.length || b.capabilities.rooms.length || b.capabilities.peer ? "server" : !b.isolated || b.entries.length > 1 || e.path !== "index.html" || !files.every((p) => OPENS.test(p)) ? "older" : undefined;
    return { bundle: b.id, title: e.title, emoji: e.emoji, author: e.author, ...(why ? { why } : { files, release: releases[b.id][0] }) };
  })),
  __ARCADE_BOARDS__: JSON.stringify(allBoards(bundles)),
  __ARCADE_LIVE__: JSON.stringify(bundles.flatMap((b) => b.entries.map((e) => ({ slug: e.slug, bundle: b.id, releases: releases[b.id] ?? [], minAge: e.minAge })))),
};

/** `npm run dev` and the browser tests: each game answers with the policy it has on the live site, plus game servers on this machine. */
export function gameHeaders() {
  const here = ["ws", "http"].flatMap((p) => ["localhost", "127.0.0.1"].map((h) => `${p}://${h}:*`)), of = new Map(bundles.map((b) => [b.id, b.capabilities.connect]));
  return {
    name: "game-headers",
    configureServer(server) {
      // First in line: Astro's dev server refuses a script asked for by a page without an origin, which is what an isolated game is. Game
      // files are public, so for them it need not know who asks.
const first = { route: "", handle: (req, _res, next) => { if (/^\/arcade\//.test(req.url ?? "")) delete req.headers["sec-fetch-site"]; next(); } };
      server.httpServer?.once("listening", () => server.middlewares.stack.unshift(first));
      server.middlewares.use((req, res, next) => {
        // A release here is the folder as it is: no copy to go stale while a game is being made.
        const r = /^\/arcade\/_r\/([a-z0-9-]+)\/[a-f0-9]{64}\/(.*)$/.exec(req.url ?? "");
        if (r) { req.url = `/arcade/${r[1]}/${r[2]}`; res.setHeader("access-control-allow-origin", "*"); }
        const game = /^\/arcade\/([a-z0-9-]+)\/(?!play\/?(\?|$))/.exec(req.url ?? "")?.[1];
        if (game) res.setHeader(POLICY_HEADER, gamePolicy(of.get(game) ?? [], "http://localhost:* http://127.0.0.1:*", here));
        next();
      });
    },
  };
}
