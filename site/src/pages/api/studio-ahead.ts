// The site's own games whose newest version was published in the studio, for whoever changes such a game in git (scripts/studio.mjs). It names
// only files that anybody can play already, and not who published them.
import type { APIRoute } from "astro";
import { upstashKV } from "../../lib/family/kv";
import { getGame, liveVersion } from "../../lib/studio/games";
import { getFiles } from "../../lib/studio/files";
import { aheadOf, our } from "../../lib/studio/ours";
import { publishedPath } from "../../lib/studio/serve";

export const prerender = false;
export const GET: APIRoute = async () => {
  const kv = upstashKV(), out: Record<string, object> = {};
  for (const [bundle, a] of Object.entries(await aheadOf(kv))) {
    const g = await getGame(kv, a.id), v = liveVersion(g), text = v && v.release === a.release && (await getFiles(kv, g!, v.release));
    if (text) out[bundle] = { release: a.release, inGit: our(bundle)?.release, at: publishedPath(a.id, a.release, ""), files: [...text.map((f) => f.path), ...(g!.held?.[a.release] ?? []).map((x) => x.path)].sort() };
  }
  return new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
