import type { APIRoute } from "astro";
import { upstashKV } from "../../lib/family/kv";
import { shelf } from "../../lib/studio/games";
import { publishedPath } from "../../lib/studio/serve";

export const prerender = false;
/** The games families put on the site from the studio, for the front page. The same for everybody, so it may be half a minute old. */
export const GET: APIRoute = async () => {
  const games = (await shelf(upstashKV())).slice(0, 60).map(({ release, cover, at: _at, ...g }) => ({ ...g, ...(cover && { cover: publishedPath(g.id, release, cover) }) }));
  return new Response(JSON.stringify({ games }), { headers: { "content-type": "application/json", "cache-control": "public, max-age=0, s-maxage=30" } });
};
