// Opens every game for a few seconds and lists what its content policy refuses, or would refuse (docs/testing.md). About a minute.
//   node e2e/policy-sweep.mjs                                    the dev server (npm run dev, or the one Playwright starts)
//   node e2e/policy-sweep.mjs https://games.marshellis.com       the live site: plays as a guest, writes nothing
//   ... [base] flappy bounce                                     only these games
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { loadBundles } from "../src/lib/arcade-manifest.ts";

const args = process.argv.slice(2), base = /^http/.test(args[0] ?? "") ? args.shift() : "http://localhost:4321", STAY = 6000;
const all = loadBundles(fileURLToPath(new URL("../public/arcade", import.meta.url))).flatMap((b) => b.entries.map((e) => ({ slug: e.slug, file: new RegExp(`/arcade/${b.isolated ? `_r/${b.id}/[a-f0-9]{64}` : b.id}/${e.path.split("#")[0]}$`) })));
const todo = all.filter((g) => !args.length || args.includes(g.slug)), found = [], dead = []; let policies = 0;
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function look(g) {
  const ctx = await browser.newContext({ userAgent: "MarshellisRobot/1 (policy sweep)", viewport: { width: 480, height: 360 } }), page = await ctx.newPage();
  page.on("console", (m) => { if (m.text().startsWith("MG-POLICY ")) found.push(`${g.slug}: ${m.text().slice(10)}`); });
  page.on("response", (r) => { if (g.file.test(r.url()) && Object.keys(r.headers()).some((h) => h.startsWith("content-security-policy")) && /default-src 'none'/.test(JSON.stringify(r.headers()))) policies++; });
  await page.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => console.log(`MG-POLICY ${e.disposition} ${e.effectiveDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`)));
  try {
    await page.goto(`${base}/arcade/${g.slug}/play#play`, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.waitForTimeout(STAY);
    if (!page.frames().some((f) => g.file.test(f.url().split("#")[0]))) dead.push(g.slug);
  } catch (e) { dead.push(`${g.slug} (${String(e.message).split("\n")[0]})`); }
  await Promise.race([ctx.close(), new Promise((r) => setTimeout(r, 5000))]);
}
await Promise.all(Array.from({ length: 4 }, async () => { while (todo.length) { const g = todo.shift(), t = Date.now(); await Promise.race([look(g), new Promise((r) => setTimeout(r, 40_000))]); console.log(`${g.slug} ${((Date.now() - t) / 1000).toFixed(0)}s`); } }));
console.log(`${policies} game pages with a policy; not loaded: ${dead.join(", ") || "none"}`);
console.log([...new Set(found)].join("\n") || "nothing refused");
await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 3000))]);
process.exit(found.length || dead.length ? 1 : 0);
