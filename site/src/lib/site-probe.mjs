// Is the site really up? It asks what a visitor would see, not only for a status code: the front page must list games, and a game's page must
// hold the game. Asked by the site itself every five minutes (report/site-check.ts), by .github/workflows/health.yml and after every deploy
// (scripts/health-probe.mjs). Plain JavaScript without packages: it also runs on a bare checkout. Answers with closed words, never page text.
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
