import type { APIRoute } from "astro";
import { upstashKV } from "../../../lib/family/kv";
import { changeGame, gameState, listGames } from "../../../lib/game-state";
import { answer, authorized } from "../../../lib/report/admin";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => (authorized(request) ? answer(200, { games: listGames(await gameState(upstashKV(), Date.now())) }) : answer(401, { error: "unauthorized" }));
export const POST: APIRoute = async ({ request }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  let body: unknown = null; try { body = await request.json(); } catch { /* invalid */ }
  const r = await changeGame(body && typeof body === "object" ? body : {}, upstashKV(), Date.now());
  return answer(r.status, r.json);
};
