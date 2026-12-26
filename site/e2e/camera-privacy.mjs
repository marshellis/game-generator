// Proof that the camera games send nothing about the picture. Opens each one in a real browser with a pretend camera that shows a person,
// starts the camera, lets the game watch for a while, and writes down EVERY thing that leaves the page: requests, bodies, sockets, beacons
// (they are requests to Playwright), WebRTC, workers' requests. Passes only if a game did nothing but download its own files and make the usual calls every game makes (OURS below).
//   node e2e/camera-privacy.mjs <folder with body.jpg hands.jpg face.jpg> [https://play.marshellis.com] [game,game]
// Any photos of a person will do; they are not in the repo. Docs: docs/testing.md.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const [dir, origin = "https://play.marshellis.com", only] = process.argv.slice(2);
const WATCH_MS = 12_000;
/** folder, what the camera shows, the button that starts it, something on the page that shows the camera is in use */
const GAMES = [
  ["", "hands", "#goCam", "Hand Wizard"], ["run", "body", "#goCam", "Temple Escape"], ["race", "face", "#goCam", "Eye Racer"], ["blade", "body", "#goCam", "Blade Storm"], ["wings", "body", "#goCam", "Dragon Wings"],
  ["goalie", "body", "#goCam", "Super Goalie"], ["tower", "body", "#goCam", "Infinity Tower"], ["ski", "hands", "#goCam", "Finger Ski"], ["pongtower", "body", "#goCam", "Ping Pong Tower"], ["stick", "body", "#practice", "Top Shelf Real Stick"],
].filter(([g]) => !only || only.split(",").includes(g || "wizard"));

/** The calls every game makes, camera or not: who is playing, the board, and the play clock, whose whole body is a few seconds as a number. */
const OURS = (r, u) => {
  if (r.method() === "GET") return /^\/api\/(me|leaderboard|family\/play\/status)$/.test(u.pathname) && /^(\?game=[a-z0-9-]{1,40}(&limit=\d+)?)?$/.test(u.search);
  return u.pathname === "/api/family/play/tick" && !u.search && /^(\{"seconds":\d{1,3}(\.\d+)?(,"round":(true|false))?\})?$/.test(r.postData() ?? "");
};
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "camera-"));
for (const kind of ["body", "hands", "face"]) { // a short film from one photo: it drifts a little, so every frame is new
  const big = await sharp(path.join(dir, `${kind}.jpg`)).resize(700, 520, { fit: "contain" }).toBuffer(), frames = [];
  for (let i = 0; i < 30; i++) frames.push(await sharp(big).extract({ left: Math.round(30 + 25 * Math.sin((i / 30) * 2 * Math.PI)), top: 20, width: 640, height: 480 }).jpeg({ quality: 85 }).toBuffer());
  fs.writeFileSync(path.join(tmp, `${kind}.mjpeg`), Buffer.concat(frames));
}

async function check([game, film, button, name]) {
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", `--use-file-for-fake-video-capture=${path.join(tmp, `${film}.mjpeg`)}`] });
  const bad = [], seen = { files: 0, camera: 0, looks: 0, ours: new Set() };
  try {
    const ctx = await browser.newContext({ permissions: ["camera"], userAgent: "Mozilla/5.0 Chrome/130 MarshellisRobot/1.0 (camera privacy check)", viewport: { width: 900, height: 640 }, serviceWorkers: "block" });
    await ctx.exposeBinding("__note", (_s, what) => { if (what === "camera" || what === "looks") seen[what]++; else bad.push(what); });
    await ctx.addInitScript(() => {
      const wrap = (o, k, what) => { const f = o?.[k]; if (f) o[k] = function (...a) { window.__note(what); return f.apply(this, a); }; };
      wrap(navigator.mediaDevices, "getUserMedia", "camera");
      for (const k of ["RTCPeerConnection", "MediaRecorder", "WebTransport"]) if (window[k]) window[k] = new Proxy(window[k], { construct(t, a) { window.__note(`made a ${k}`); return new t(...a); } });
      // The model reads the camera by copying the <video> into a texture or canvas: count those, to know it really watched.
      let n = 0; const count = (o, k) => { const f = o[k]; o[k] = function (...a) { if (a.some((x) => x instanceof HTMLVideoElement) && n++ % 10 === 0) window.__note("looks"); return f.apply(this, a); }; };
      for (const C of [WebGL2RenderingContext, WebGLRenderingContext]) for (const k of ["texImage2D", "texSubImage2D"]) count(C.prototype, k);
      count(CanvasRenderingContext2D.prototype, "drawImage");
    });
    ctx.on("request", (r) => {
      const u = new URL(r.url());
      if (u.protocol === "blob:" || u.protocol === "data:") return;
      if (/^https:\/\/(games|play)\.marshellis\.com$/.test(u.origin) && OURS(r, u)) { const b = r.postData(); seen.ours.add(`${u.pathname}${b ? ` ${b}` : ""}`); return; }
      if (r.method() !== "GET" || r.postData() || u.origin !== origin || u.search.length > 80) bad.push(`${r.method()} ${u.origin}${u.pathname} ${r.postData()?.length ?? 0} bytes`); else seen.files++;
    });
    const page = await ctx.newPage();
    page.on("websocket", (w) => bad.push(`socket ${w.url()}`));
    await page.goto(`${origin}/arcade/hand-wizard/${game ? `${game}/` : ""}index.html${game ? "" : "#wizard"}`, { waitUntil: "load" });
    await page.locator(button).click({ timeout: 60_000 });
    for (let i = 0; i < 80 && !seen.looks; i++) await page.waitForTimeout(1000);
    await page.waitForTimeout(WATCH_MS);
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${game || "wizard"}.png`) }).catch(() => {});
  } catch (e) { bad.push(`did not run: ${String(e).split("\n")[0]}`); } finally { await browser.close(); }
  if (!seen.camera || !seen.looks) bad.push("the camera was never used, so this proves nothing");
  console.log(`${bad.length ? "FAIL" : "ok  "} ${name}: camera on, looked at it ${seen.looks * 10}+ times, ${seen.files} of its own files downloaded, sent: ${bad.length ? [...new Set(bad)].join("; ") : "nothing"}. The usual calls: ${[...seen.ours].join(", ") || "none"}`);
  return !bad.length;
}
const todo = [...GAMES], results = [];
await Promise.all([1, 2, 3].map(async () => { while (todo.length) results.push(await check(todo.shift())); }));
fs.rmSync(tmp, { recursive: true });
if (!results.length) console.log("FAIL  no camera game matched, so nothing was checked"); process.exit(results.length && results.every(Boolean) ? 0 : 1);
