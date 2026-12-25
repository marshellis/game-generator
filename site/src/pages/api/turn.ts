import type { APIRoute } from "astro";

export const prerender = false;

// No game uses this now: they play through our own relay (public/arcade/_sdk/peer-relay.js), because connecting two browsers directly shows
// each player's network address to the other. It stays so that a page left open from before gets an answer.
export const GET: APIRoute = async () => new Response(JSON.stringify({ iceServers: [] }), { headers: { "content-type": "application/json", "cache-control": "public, max-age=300" } });
