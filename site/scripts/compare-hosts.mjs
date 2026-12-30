// Does another host answer like the live site? For trying a move (docs/hosting.md). Reads only; creates nothing.
//   node scripts/compare-hosts.mjs http://127.0.0.1:8080        exit code 1 = an answer differs in a way a player or a wall would notice
// Compared: status, where it sends you, content type, the walls (policy, sniffing, HTTPS), who may read it, caching, ranges, the page's title.
import http from "node:http";
import https from "node:https";

const other = new URL(process.argv[2] ?? "http://127.0.0.1:8080"), SITE = "games.marshellis.com", PLAY = "play.marshellis.com";
const UA = "Mozilla/5.0 MarshellisRobot/1 (compare hosts)";   // ours: left out of the usage counts
const ask = (base, host, path, { method = "GET", headers = {}, body } = {}) => new Promise((ok, no) => {
  const u = new URL(base), req = (u.protocol === "https:" ? https : http).request({ host: u.hostname, port: u.port, servername: host, path, method, headers: { host, "user-agent": UA, "accept-encoding": "identity", ...headers }, timeout: 20_000 }, (res) => {
    const parts = []; res.on("data", (d) => parts.push(d)).on("end", () => ok({ status: res.statusCode, headers: res.headers, body: Buffer.concat(parts) })).on("error", no);
  });
  req.on("timeout", () => req.destroy(new Error(`${path}: no answer`))).on("error", no); req.end(body);
});
const doc = { "sec-fetch-dest": "document" }, frame = { "sec-fetch-dest": "iframe" }, json = { "content-type": "application/json" };
const release = JSON.parse((await ask(`https://${PLAY}`, PLAY, "/arcade/_r/index.json")).body.toString() || "{}"), [game, kept] = Object.entries(release).find(([, r]) => r.length) ?? [];
const asset = /\/_astro\/[^"']+\.css/.exec((await ask(`https://${SITE}`, SITE, "/")).body.toString())?.[0];

const LIST = [
  ...["/", "/arcade", "/arcade/", "/arcade?x=1", "/arcade/flappy", "/arcade/flappy/play", "/arcade/flappy/play/", "/arcade/flappy/index.html", "/arcade/flappy/game.json", "/arcade/_sdk/marshellis.js", "/family", "/family/", "/store", "/join", "/privacy", "/terms", "/teachers", "/typing",
    "/sudoku", "/kenken/grade/g3?a=b", "/number-cages", "/sitemap.xml", "/robots.txt", "/.well-known/apple-app-site-association", "/no-such-page", "/sudoku/no-such-puzzle", "/arcade/no-such-game/play", "/%61rcade/flappy/index.html", "/arcade/_sdk/..%2fflappy/index.html", "/arcade/%2e%2e/%2e%2e/server/entry.mjs", "/..%2fserver%2fentry.mjs", "/studio", "/made/abcdefabcdef",
    "/api/me", "/api/leaderboard?game=flappy&limit=3", "/api/family/household", "/api/no-such-route", "/api/turn", ...(asset ? [asset] : [])].map((p) => [SITE, p]),
  ...["/", "/family", "/api/me", "/api/family/household", "/api/turn", "/arcade", "/arcade/", "/arcade/flappy/play", "/arcade/_sdk/marshellis.js", "/arcade/_lib/three/none.js", "/arcade/no-such-game/index.html", "/arcade/nexus/index.html"].map((p) => [PLAY, p, { headers: frame }]),
  [PLAY, "/arcade/hand-wizard/", { headers: frame }], [PLAY, "/arcade/hand-wizard/index.html", { headers: frame }], [PLAY, "/arcade/hand-wizard/index.html", { headers: doc }], [PLAY, "/arcade/_sdk/marshellis.js", { headers: { range: "bytes=0-99" } }],
  ...(game ? [frame, doc].map((headers) => [PLAY, `/arcade/_r/${game}/${kept[0].release}/index.html`, { headers }]) : []),
  [PLAY, `/arcade/_g/p/${"ab".repeat(6)}/${"ab".repeat(32)}/index.html`, { headers: frame }], [PLAY, "/arcade/_g/d/not.a.token/index.html", { headers: frame }],
  // Refusals: a write from another site, a write with nothing in it, a call that needs a key.
  [SITE, "/api/scores", { method: "POST", headers: { ...json, origin: "https://example.com" }, body: "{}" }], [SITE, "/api/scores", { method: "POST", headers: { ...json, origin: `https://${PLAY}` }, body: "{}" }],
  [SITE, "/api/auth/login", { method: "POST", headers: { ...json, origin: "https://example.com", "x-forwarded-host": "example.com" }, body: "{}" }], [SITE, "/api/auth/login", { method: "POST", headers: { ...json, origin: `https://${SITE}` }, body: "{}" }],
  [SITE, "/api/admin/retention", { method: "POST", headers: json, body: "{}" }], [SITE, "/", { method: "HEAD" }],
];
const WALLS = ["content-security-policy", "x-content-type-options", "referrer-policy", "strict-transport-security"];
/** What of an answer matters: a redirect is its address; a page that is not there is its walls; only the arcade's files are read by a page without an origin. */
const seen = (r, host) => r.status >= 300 && r.status < 400 ? ["location"] : [...WALLS, ...(host === PLAY ? ["access-control-allow-origin"] : []), ...(r.status < 300 ? ["content-type", "cache-control", "content-range"] : [])];
/** The same thing said in another way. */
const plain = (n, v) => {
  if (v === undefined) return n === "cache-control" ? "nothing said" : "";
  if (n === "location") return String(v).replace(`https://${SITE}`, "").replace(/(.)\/(?=$|\?)/, "$1");
  const s = String(v).trim().toLowerCase().replace(/;\s*/g, "; ");
  if (n === "content-type") return s.replace("application/javascript", "text/javascript").replace(/; charset=utf-?8/, "");
  return n === "cache-control" && /no-store|max-age=0/.test(s) ? "asked for each time" : s;
};
/** Different and fine, each with its reason. */
const FINE = { "/arcade?x=1": "the part after ? is dropped; no link of ours has one", "/arcade/%2e%2e/%2e%2e/server/entry.mjs": "400 on Vercel, sent to the arcade here: refused both ways", "/..%2fserver%2fentry.mjs": "the same" };
let bad = 0, n = 0;
const one = async ([host, path, o]) => {
  if (FINE[path]) return void n++;
  const [a, b] = await Promise.all([ask(`https://${host}`, host, path, o), ask(other, host, path, o)]), out = [];
  if (a.status !== b.status) out.push(`status ${a.status} -> ${b.status}`);
  else for (const h of seen(a, host)) if (plain(h, a.headers[h]) !== plain(h, b.headers[h])) out.push(`${h}: ${a.headers[h] ?? "-"} -> ${b.headers[h] ?? "-"}`);
  const title = (r) => /<title>([^<]*)/.exec(r.body.toString("utf8"))?.[1]; if (a.status < 300 && title(a) !== title(b)) out.push(`title: ${title(a)} -> ${title(b)}`);
  n++; if (out.length) bad++;
  if (out.length) console.log(`DIFFERS  ${o?.method ?? "GET"} ${host}${path} ${JSON.stringify(o?.headers ?? {})}\n         ${out.join("\n         ")}`);
};
for (let i = 0; i < LIST.length; i += 8) await Promise.all(LIST.slice(i, i + 8).map(one));   // a few at a time: it is the live site
console.log(`${n} addresses asked, ${bad} answered differently`); process.exitCode = bad ? 1 : 0;
