// The whole site as one ordinary Node server, for any host that is not Vercel (docs/hosting.md). Not what runs today.
//   npm run build:server && SITE_STAGE=copy PORT=8080 node server/index.mjs     (copy = nothing real: storage is memory)
// Something in front (a CDN or load balancer) brings HTTPS and passes on the Host header. PROXIES says how many such steps there are.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import send from "send";
import { headersOf, redirectOf } from "./addresses.mjs";

const HOSTS = ["games.marshellis.com", "play.marshellis.com"];

/** Who is asking. Anybody can send an x-forwarded-for of their own, so only what our own `proxies` added counts, from the right. */
export function callerOf(req, proxies) {
  const said = String(req.headers["x-forwarded-for"] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return (proxies > 0 && said.at(-proxies)) || req.socket.remoteAddress || "";
}

/** The file for a path, or null: the file itself, or the index.html of a folder. Never outside `root`. */
export function fileFor(root, pathname) {
  let p; try { p = decodeURIComponent(pathname); } catch { return null; }
  if (/[\\\0]/.test(p)) return null;
  const at = path.join(root, p);
  if (at !== root && !at.startsWith(root + path.sep) && at !== root + path.sep) return null;
  for (const f of [at, path.join(at, "index.html")]) if (fs.statSync(f, { throwIfNoEntry: false })?.isFile()) return f;
  return null;
}

export function handler({ rules, root, app, proxies = 0 }) {
  return (req, res) => {
    const [pathname] = (req.url ?? "/").split("?"), query = req.url.slice(pathname.length);
    if (pathname === "/healthz") return res.writeHead(200, { "content-type": "text/plain" }).end("ok");   // for the load balancer, which asks by number
    // Our walls are between two names. Under a third one a game would run beside the site with no rule at all, so there is no third one.
    const host = String(req.headers.host ?? "").toLowerCase().replace(/:\d+$/, "");
    if (!HOSTS.includes(host)) return res.writeHead(421, { "content-type": "text/plain" }).end("Not a name of this site");
    if (proxies > 0 && req.headers["x-forwarded-proto"] === "http") return res.writeHead(308, { location: `https://${host}${req.url}` }).end();
    // From here on only what we found out ourselves.
    const caller = callerOf(req, proxies);
    for (const h of Object.keys(req.headers)) if (h.startsWith("x-forwarded-") || h === "forwarded") delete req.headers[h];
    Object.assign(req.headers, { host, "x-forwarded-host": host, "x-forwarded-proto": "https", "x-forwarded-for": caller });

    res.setHeader("strict-transport-security", "max-age=63072000");
    const away = redirectOf(rules, host, pathname, req.headers);
    if (away) return res.writeHead(away.status, { location: away.to + query }).end();
    for (const [k, v] of Object.entries(headersOf(rules, host, pathname, req.headers))) res.setHeader(k, v);
    const file = req.method === "GET" || req.method === "HEAD" ? fileFor(root, pathname) : null;
    // An answer made for one player must never be kept by what stands in front of us. A route that says something else itself wins.
    if (!file) { if (!res.hasHeader("cache-control")) res.setHeader("cache-control", "no-store"); return app(req, res); }
    if (pathname.startsWith("/_astro/")) res.setHeader("cache-control", "public, max-age=31536000, immutable");   // named after what is in them
    if (!res.hasHeader("cache-control")) res.setHeader("cache-control", "public, max-age=0, must-revalidate");
    // The path was checked above; send() brings types, ranges (sound on iPhones) and "not changed".
    send(req, encodeURI(path.relative(root, file)).replace(/[?#]/g, encodeURIComponent), { root, dotfiles: "allow", index: false }).on("error", (e) => { res.statusCode = e.status ?? 500; res.end(); }).pipe(res);
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.env.SITE_STAGE ||= "live";   // this is a server, not somebody's computer: the strict one unless told otherwise
  const dist = fileURLToPath(new URL("../dist/", import.meta.url)), { handler: app } = await import(new URL("../dist/server/entry.mjs", import.meta.url).href);
  const server = http.createServer(handler({ rules: JSON.parse(fs.readFileSync(`${dist}addresses.json`, "utf8")), root: path.join(dist, "client"), app, proxies: Number(process.env.PROXIES ?? 0) }));
  server.listen(Number(process.env.PORT ?? 8080), () => console.log(`listening on ${server.address().port} (${process.env.SITE_STAGE})`));
  // Told to stop: take nothing new, finish what is going on.
  process.on("SIGTERM", () => { server.close(); server.closeIdleConnections(); setTimeout(() => process.exit(0), 20_000).unref(); });
}
