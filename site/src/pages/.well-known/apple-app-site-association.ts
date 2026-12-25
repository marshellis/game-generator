import type { APIRoute } from "astro";
import { catalogue } from "../../lib/catalogue";

export const prerender = true;

/** Apple reads this: on an iPhone that has our app, a link to a game opens there. Every other page stays in the browser. */
export const GET: APIRoute = () => {
  const pages = catalogue().map((g) => g.url).filter((u) => !u.startsWith("/arcade/"));
  const components = ["/arcade/*/play", ...pages.flatMap((p) => [p, `${p}/*`])].map((path) => ({ "/": path }));
  return new Response(JSON.stringify({ applinks: { details: [{ appIDs: ["6GY92LKY29.com.marshellis.games"], components }] } }), { headers: { "content-type": "application/json" } });
};
