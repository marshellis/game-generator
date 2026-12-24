// Pictures of every Eye Racer track from the driver's seat, and how heavy each one is to draw. Exit 1 = something failed.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public &   node e2e/race-shots.mjs <folder> [http://127.0.0.1:8791] [track 0-2]          CHROME=<path to chrome> if playwright has none
import { chromium } from "playwright-core";
import fs from "node:fs";
const [out = ".", base = "http://127.0.0.1:8791", only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage({ viewport: { width: 800, height: 450 } }), errors = [];
p.on("pageerror", (e) => errors.push(e.message.slice(0, 300))); p.on("console", (m) => { if (/error|warn/.test(m.type()) && !/Failed to load|404|GPU|GL Driver|marshellis\.com\/api\//i.test(m.text())) errors.push(m.text().slice(0, 500)); });
await p.goto(`${base}/arcade/hand-wizard/race/index.html`); await p.waitForFunction(() => window.Racer, null, { timeout: 60000 });
await p.evaluate(() => { window.requestAnimationFrame = () => 0; for (const e of document.body.children) if (e.id !== "world") e.style.visibility = "hidden"; });
for (const t of only ? [+only] : [0, 1, 2]) {
  const ms = await p.evaluate((t) => { const a = performance.now(); document.querySelectorAll("#tracks button")[t].click(); return Math.round(performance.now() - a); }, t);
  for (const [i, at] of [0.004, 0.17, 0.36, 0.55, 0.74, 0.9].entries()) {
    const info = await p.evaluate(([t, at]) => { const { g, scene, roads } = Racer, R = roads[t]; g.cars.forEach((c, k) => { c.d = R.len * at + (k ? k * 9 : 0); c.x = k ? (k % 2 ? 3.5 : -3.5) : 0; c.v = 30; }); scene.yaw = scene.cy = null; for (let k = 0; k < 2; k++) scene.frame(0.03, g.cars, g.cars[0], {}); const n = scene.r.info; return { calls: n.render.calls, tris: n.render.triangles, tex: n.memory.textures }; }, [t, at]);
    await p.screenshot({ path: `${out}/track${t}-${i}.png` }); if (!i) console.log(`track ${t}: built in ${ms} ms`, JSON.stringify(info));
  }
}
console.log(errors.length ? "FAIL " + errors.slice(0, 4).join("\n") : "PASS  no errors"); await b.close(); process.exit(errors.length ? 1 : 0);
