// Is the site really up? Run by .github/workflows/health.yml and at the end of every deploy (canopy could run it too: .canopy/jobs.yaml): node site/scripts/health-probe.mjs
// It asks what a visitor would see, not only for a status code: the front page must list games, and a game's page must hold the game.
// Prints one line per check. With GITHUB_OUTPUT set, writes fail=<what is wrong> (empty = healthy). No page text is ever printed.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const GAME = "flappy", MIN_GAMES = 10;

export async function probe({ site = "https://games.marshellis.com", play = "https://play.marshellis.com", timeoutMs = 20_000, log = () => {} } = {}) {
  const fails = [];
  const check = async (name, url, wrong) => {
    let why;
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), headers: { "user-agent": "MarshellisRobot/1.0 (health)" } }); // follows redirects: where it ends is what counts
      const body = await r.text();
      why = r.status !== 200 ? String(r.status) : wrong(body, r);
    } catch (e) { why = e.name === "TimeoutError" ? "timeout" : "no-answer"; }
    log(`${name}: ${why || "ok"}`);
    if (why) fails.push(`${name}=${why}`);
  };
  const says = (body, key) => { try { const j = JSON.parse(body); return (j.checks ?? j)[key] === "ok"; } catch { return false; } };
  const listsGames = (body, r) => {
    if (new URL(r.url).origin !== new URL(site).origin) return "left-the-site";
    const n = new Set([...body.matchAll(/href="\/arcade\/([a-z0-9-]+)/g)].map((m) => m[1])).size;
    return n < MIN_GAMES ? `only-${n}-games` : "";
  };
  // The game's address is whatever its page says (a walled-off game's changes with every build). No page, or none in it: that is game-page's fault to report.
  const gameAt = new RegExp(`${play.replaceAll(".", "\\.")}/arcade/(?:_r/)?${GAME}/(?:[0-9a-f]+/)?index\\.html`);
  let game = "";
  const gameCheck = async () => {
    await check("game-page", `${site}/arcade/${GAME}/play`, (b) => ((game = gameAt.exec(b)?.[0] ?? "") ? "" : "no-game-in-it"));
    if (game) await check("game-files", game, (b, r) =>
      !/<script/i.test(b) ? "empty-page" : !(r.headers.get("content-security-policy") ?? "").includes(`frame-ancestors ${site}`) ? "csp-missing" : "");
  };
  await Promise.all([
    check("/api/health", `${site}/api/health`, (b) => ["storage", "sessionSecret", "passSecret"].filter((k) => !says(b, k)).map((k) => `${k}-not-ok`).join(",")),
    check("/", `${site}/`, listsGames),
    check("/arcade", `${site}/arcade`, listsGames), // an old address people still have: it goes to the front page
    check("/family", `${site}/family`, (b) => (b.includes("</html>") ? "" : "empty-page")),
    check("/api/leaderboard", `${site}/api/leaderboard?game=${GAME}&limit=1`, (b) => { try { return typeof JSON.parse(b) === "object" ? "" : "not-json"; } catch { return "not-json"; } }),
    gameCheck(),
  ]);
  return fails.sort();
}

/** Twice, a minute apart, before anybody is told: one slow answer is not an outage. Only what is wrong both times counts. */
export async function probeTwice(options = {}, waitMs = 60_000) {
  const first = await probe(options);
  if (!first.length) return [];
  options.log?.(`trying again in ${waitMs / 1000} s: ${first.join(" ")}`);
  await new Promise((ok) => setTimeout(ok, waitMs));
  const name = (f) => f.split("=")[0], again = await probe(options);
  return again.filter((f) => first.some((x) => name(x) === name(f)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fails = await probeTwice({ log: console.log });
  console.log(fails.length ? `NOT HEALTHY: ${fails.join(" ")}` : "healthy");
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `fail=${fails.join(" ")}\n`);
  else process.exitCode = fails.length ? 1 : 0;
}
