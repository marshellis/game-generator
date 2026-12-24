// Makes the cover pictures on the Motion Control Games home screen from the games' own 3D characters. Change a scene in covers-stage.js, run this, look, commit the pictures.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public &   node e2e/covers.mjs <all | wizard,temple,...> [folder, default the game's own covers/] [http://127.0.0.1:8791]     CHROME=<path to chrome> if playwright has none
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
const HERE = import.meta.dirname, [which = "all", out = path.join(HERE, "../public/arcade/hand-wizard/covers"), base = "http://127.0.0.1:8791"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
// page = the game whose page is opened, show = things in its main.js that the stage needs but the game keeps to itself
const COVERS = { wizard: { page: "", w: 1200, h: 660 }, temple: { page: "run/" }, racer: { page: "race/" }, blade: { page: "blade/", show: "KIND, whole, half" }, wings: { page: "wings/", show: "Dragon, ZONES" }, goalie: { page: "goalie/", show: "gloveMesh, Player" }, tower: { page: "tower/" }, ski: { page: "ski/" }, stick: { page: "blade/" }, pong: { page: "pong/", w: 1200, h: 660 }, pongtower: { page: "pongtower/", w: 1200, h: 660 } };
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }); let bad = 0;
for (const name of which === "all" ? Object.keys(COVERS) : which.split(",")) {
  const { page, show, w = 600, h = 720 } = COVERS[name], p = await b.newPage({ viewport: { width: 320, height: 200 } }), errors = [], root = `${base}/arcade/hand-wizard/`; p.on("pageerror", (e) => errors.push(e.message.slice(0, 300))); p.on("console", (m) => { if (m.type() === "error" && !/Failed to load|404/.test(m.text())) errors.push(m.text().slice(0, 600)); });
  if (show) await p.route(`**/hand-wizard/${page}main.js`, async (r) => r.fulfill({ contentType: "text/javascript", body: (await (await r.fetch()).text()) + `\nwindow.Parts = { ${show} };` }));
  await p.route("**/covers-stage.js", (r) => r.fulfill({ contentType: "text/javascript", path: path.join(HERE, "covers-stage.js") }));
  try {
    await p.goto(root + page + "index.html", { waitUntil: "commit", timeout: 60000 }); await p.waitForFunction(() => window.Game || window.HandWizard || window.Temple || window.Racer || window.FingerSki, null, { timeout: 60000 });
    const url = await p.evaluate(async ([src, name, w, h]) => { window.requestAnimationFrame = () => 0; let n = 7; Math.random = () => (n = (n * 16807) % 2147483647) / 2147483647; /* the same picture every time */ return (await import(src)).shoot(name, w, h); }, [root + "covers-stage.js", name, w, h]);
    const f = path.join(out, name + ".webp"); fs.writeFileSync(f, Buffer.from(url.split(",")[1], "base64")); console.log(errors.length ? "FAIL" : "PASS", name, Math.round(fs.statSync(f).size / 1024) + " KB", errors.slice(0, 2).join(" | "));
  } catch (e) { errors.push(1); console.log("FAIL", name, e.message.slice(0, 700)); }
  if (errors.length) bad++; await p.close();
}
await b.close(); process.exit(bad ? 1 : 0);
