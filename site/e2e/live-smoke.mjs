// Real-browser smoke test against a deployed site (read-only: guest only, creates nothing).
//   cd site && npm ci && node e2e/live-smoke.mjs [https://games.marshellis.com]
// (first time: npx playwright install chromium). Exit code 1 on any failed check. Complements the jsdom sim:
// the sim proves the logic, this proves the real browser/CSP/cross-origin plumbing on the real deployment.
import { chromium, firefox, webkit } from "playwright";

const BASE = process.argv[2] ?? "https://games.marshellis.com";
const SLUGS = ["flappy", "bounce", "hex-collapse"]; // SDK game + two compat-shim games
let failed = 0;
const check = (ok, what, extra = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${what}${extra ? "  — " + extra : ""}`); if (!ok) failed++; };

// BROWSER=webkit exercises the Safari engine (iPhone/iPad/Mac), firefox the Gecko one. Default chromium.
const engine = { chromium, firefox, webkit }[process.env.BROWSER ?? "chromium"];
const browser = await engine.launch();
// Says it is ours, so the site leaves it out of its usage counts (docs/logging.md).
const UA = "Mozilla/5.0 MarshellisRobot/1 (live smoke)";
for (const slug of SLUGS) {
  const ctx = await browser.newContext({ userAgent: UA });
  const page = await ctx.newPage();
  const problems = []; let errorsBeforeProbe;
  page.on("console", (m) => { if (m.type() === "error" && /refused|csp|blocked|cors/i.test(m.text())) problems.push(m.text().slice(0, 140)); });
  // Headless CI browsers have no GPU: a 3D game failing to create a WebGL context is the environment, not the site.
  page.on("pageerror", (e) => { if (!/WebGL context/i.test(e.message)) problems.push("pageerror: " + e.message.slice(0, 120)); });
  await page.goto(`${BASE}/arcade/${slug}/play#play`, { waitUntil: "load" });
  await page.waitForSelector("#game-frame", { timeout: 10000 });
  await page.waitForFunction(() => { const f = document.getElementById("game-frame"); return f && f.src && f.src !== "about:blank" && !!f.src; }, null, { timeout: 15000 });
  const src = await page.$eval("#game-frame", (f) => f.src);
  const findFrame = () => page.frames().find((f) => new RegExp(`/arcade/(_r/)?${slug}/([0-9a-f]+/)?index\\.html`).test(f.url()));   // a walled-off game has its release in its address
  for (let i = 0; i < 40 && !findFrame(); i++) await page.waitForTimeout(250);
  const frame = findFrame();
  await page.waitForTimeout(2500);
  const isolated = new URL(src).origin !== new URL(BASE).origin;
  check(!!frame, `${slug}: game frame loaded (frame-ancestors lets the wrapper embed it)`, src);
  if (process.env.EXPECT_ISOLATED !== "0") check(isolated, `${slug}: game runs on a different origin than the site`, new URL(src).origin);
  if (frame && isolated) {
    // The platform works THROUGH the relay: a guest can read a leaderboard (SDK games draw it; compat games fetch it).
    if (slug === "flappy") {
      const drawn = await frame.waitForFunction(() => /Global leaderboard/.test(document.body.innerText), null, { timeout: 8000 }).then(() => true, () => false);
      check(drawn, `${slug}: SDK drew the leaderboard through the host relay`);
    } else {
      const lb = await frame.evaluate(async (g) => { const r = await fetch(`/api/leaderboard?game=${g}&limit=3`); return { status: r.status, json: await r.json().catch(() => null) }; }, slug);
      check(lb.status === 200 && Array.isArray(lb.json?.top), `${slug}: compat shim relays fetch('/api/leaderboard')`, `status ${lb.status}`);
    }
    errorsBeforeProbe = problems.length;
    const probe = await frame.evaluate(async (base) => {
      const get = async (u, o) => { try { const r = await fetch(u, o); return r.status; } catch (e) { return "blocked"; } };
      return {
        cookie: (() => { try { return document.cookie; } catch { return ""; } })(),   // a walled-off game may not even ask
        household: await get("/api/family/household"),
        crossPost: await get(base + "/api/scores", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }),
        crossCancel: await get(base + "/api/family/billing/cancel", { method: "POST", credentials: "include" }),
      };
    }, BASE);
    check(probe.cookie === "", `${slug}: game sees no cookies`);
    check(probe.household !== 200, `${slug}: game cannot read the family API directly`, `status ${probe.household}`);
    check(probe.crossPost === "blocked" || probe.crossPost >= 400, `${slug}: game cannot POST to the site cross-origin`, `${probe.crossPost}`);
    check(probe.crossCancel === "blocked" || probe.crossCancel >= 400, `${slug}: game cannot hit billing cross-origin`, `${probe.crossCancel}`);
  }
  // (the console errors our own attack probes provoke are the EXPECTED outcome, so only count earlier ones)
  const unexpected = problems.slice(0, typeof errorsBeforeProbe === "number" ? errorsBeforeProbe : problems.length);
  check(unexpected.length === 0, `${slug}: no unexpected CSP/CORS/page errors`, unexpected.join(" | "));
  await ctx.close();
}
// the arcade index and the family page still work on the main origin
const ctx = await browser.newContext({ userAgent: UA }); const page = await ctx.newPage();
const idx = await page.goto(`${BASE}/arcade`); check(idx.status() === 200, "arcade index 200");
const fam = await page.goto(`${BASE}/family`); check(fam.status() === 200, "family page 200");
// a raw game file never runs on the main origin (it would have the site's cookies): it is sent to the wrapper.
// Also mends the no-slash link (/arcade/<slug>), whose relative Build/ paths resolved one folder too high.
if (process.env.EXPECT_ISOLATED !== "0") for (const path of ["", "/", "/index.html"]) {
  await page.goto(`${BASE}/arcade/${SLUGS[0]}${path}`);
  check(new URL(page.url()).pathname === `/arcade/${SLUGS[0]}/play`, `/arcade/${SLUGS[0]}${path} goes to the play page`, page.url());
}
// Game files are answered by the arcade origin only, however the address is written; the shared kit stays on both.
if (process.env.EXPECT_ISOLATED !== "0") {
  const where = async (path) => { const r = await fetch(BASE + path, { headers: { "user-agent": UA }, redirect: "manual" }); return { status: r.status, to: r.headers.get("location") ?? "" }; };
  for (const path of ["/arcade/hand-wizard/blade/index.html", "/arcade/hand-wizard/blade/", "/arcade/hand-wizard/blade", "/arcade/_template/index.html", "/arcade/flappy/game.json", "/%61rcade/flappy/index.html", "/arcade/flappy/index%2ehtml"]) {
    const r = await where(path); check(r.status >= 300, `${path} is not served by the site`, `${r.status} ${r.to}`);
  }
  check((await where("/arcade/_sdk/marshellis.js")).status === 200, "the shared kit is served by the site");
  const origin = new URL(await page.goto(`${BASE}/arcade/flappy/play`).then(() => page.$eval("#game-frame", (f) => f.dataset.src))).origin;
  await page.goto(`${origin}/arcade/flappy/index.html`);
  check(page.url() === `${BASE}/arcade/flappy/play`, "a game opened as a page of its own goes to its play page", page.url());
  const turn = await fetch(`${origin}/api/turn`, { redirect: "manual" });
  check(turn.status === 200 && Array.isArray((await turn.json().catch(() => ({}))).iceServers), "the arcade origin answers /api/turn itself", `status ${turn.status}`);
}
await page.goto(`${BASE}/`);
const hdr = (await fetch(`${BASE}/`, { headers: { "user-agent": UA } })).headers; // asked for directly: a browser may answer from its cache, without the headers
check(/frame-ancestors 'self'/.test(hdr.get("content-security-policy") ?? ""), "site sends frame-ancestors 'self'");
await browser.close();
console.log(failed ? `\n${failed} check(s) FAILED` : "\nall checks passed");
process.exit(failed ? 1 : 0);
