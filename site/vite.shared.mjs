// Used by the site build (astro.config.mjs) and the tests (vitest.config.ts) alike.
import { fileURLToPath } from "node:url";
import { allBoards, loadBundles } from "./src/lib/arcade-manifest.ts";
import { gamePolicy, POLICY_HEADER } from "./src/lib/arcade-policy.ts";

const bundles = loadBundles(fileURLToPath(new URL("./public/arcade", import.meta.url)));

/** Constants put into the server code at build time, all read from the games' own game.json. */
export const define = {
  __ARCADE_SLUGS__: JSON.stringify(bundles.flatMap((b) => b.entries.map((e) => e.slug))),
  __ARCADE_BOARDS__: JSON.stringify(allBoards(bundles)),
};

/** `npm run dev` and the browser tests: each game answers with the policy it has on the live site, plus game servers on this machine. */
export function gameHeaders() {
  const here = ["ws", "http"].flatMap((p) => ["localhost", "127.0.0.1"].map((h) => `${p}://${h}:*`)), of = new Map(bundles.map((b) => [b.id, b.capabilities.connect]));
  return {
    name: "game-headers",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const game = /^\/arcade\/([a-z0-9-]+)\/(?!play\/?(\?|$))/.exec(req.url ?? "")?.[1];
        if (game) res.setHeader(POLICY_HEADER, gamePolicy(of.get(game) ?? [], "http://localhost:* http://127.0.0.1:*", here));
        next();
      });
    },
  };
}
