// Does the studio's robot (_sdk/studio-play.js) tell a good game from a broken one? It plays known-good games and copies of them that were each
// broken in one way, on both screens, with the studio page's own code around it, and prints what it got right (docs/testing.md).
//   npm run robot                 all of them
//   npm run robot -- hop          those with "hop" in the name, with everything the robot said
//   npm run robot -- --game <folder>   any game's folder
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { rolldown } from "rolldown";

const site = fileURLToPath(new URL("..", import.meta.url)), at = (p) => path.join(site, p), FIX = "test/fixtures/";
const GOOD = { star: `${FIX}studio-game`, hop: `${FIX}playtest/hop-to-the-flag`, quiz: `${FIX}playtest/sum-quiz`, penguin: `${FIX}playtest/penguin-slide`, ...Object.fromEntries(fs.readdirSync(at("src/starts"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => [`start ${d.name}`, `src/starts/${d.name}`])) };
/** [name, game, what is replaced, by what, words the robot must say] */
export const BROKEN = [
  ["star: Play does nothing", "star", '$("go").onclick = press;', "", /does not start|does nothing|changes nothing/, [["(e.key === \" \" || e.key === \"Enter\") && state", "false && state"]]],
  ["star: left goes right", "star", 'me.x += go * 320', "me.x += Math.abs(go) * 320", /goes left/],
  ["star: no finger", "star", 'addEventListener("pointerdown", (e) => { finger', 'addEventListener("nothing", (e) => { finger', /finger.*goes|goes.*finger/i],
  ["star: rocks do not hurt", "star", "if (t.rock) return lose();", "if (t.rock) continue;", /cannot be lost/],
  ["star: stars do not count", "star", "score++;", "", /no more points/],
  ["star: stands still after 4 seconds", "star", "draw(); requestAnimationFrame(frame);", "draw(); if (time < 4) requestAnimationFrame(frame);", /stops moving/],
  ["star: breaks at the first star", "star", "t.gone = true;", "t.gone = true; me.happy.jump();", /browser said/],
  ["hop: right does nothing", "hop", 'ArrowRight: "right", d', 'ArowRight: "right", d', /goes right/],
  ["hop: no way to jump", "hop", "me.vy = -520", "me.vy = 0", /jumps/],
  ["hop: too high to jump", "hop", "< 22 && me.y > FLOOR - 24", "< 22 && me.y > FLOOR - 240", /could not win/],
  ["hop: the flag does nothing", "hop", "if (me.x >= LEVEL.end) finish(true);", "", /could not win/],
  ["hop: spikes do not hurt", "hop", "LEVEL.spikes.some((s) => Math.abs(s - me.x) < 22", "LEVEL.spikes.some((s) => Math.abs(s - me.x) < 0", /cannot be lost/],
  ["hop: Play again does nothing", "hop", 'function start() {', 'function start() { if (state !== "title") return;', /stuck/],
  ["hop: text too small", "hop", '"700 18px system-ui', '"700 7px system-ui', /[Tt]oo small to read/],
  ["hop: text in the color of the sky", "hop", 'ctx.font = "700 18px', 'ctx.fillStyle = "#96d6ff"; ctx.font = "700 18px', /[Hh]ard to read/],
  ["hop: jump off the screen on a phone", "hop", "#jump { margin-left: auto; }", "#jump { margin-left: 420px; }", /Jump.*off the screen/],
  ["hop: wins by itself", "hop", '(down.has("right") ? 1 : 0)', '(true ? 1 : 0)', /goes left|without pressing/, [["LEVEL.spikes.some((s) => Math.abs(s - me.x) < 22", "LEVEL.spikes.some((s) => Math.abs(s - me.x) < 0"]]],
  ["quiz: the right answer is wrong", "quiz", "if (n === sum) right++", "if (n === sum + 1) right++", /could not win/],
  ["quiz: mistakes do not count", "quiz", "else wrong++;", "", /cannot be lost/],
  ["quiz: the round is not counted", "quiz", "MGRounds.end(); }", "}", /MGRounds\.end/],
  ["quiz: pale words", "quiz", "color: #2b2140", "color: #efe6cc", /[Hh]ard to read/],
  ["quiz: tiny buttons", "quiz", "min-width: 120px; min-height: 60px;", "font-size: 12px; width: 22px; padding: 0;", /too small for a finger/],
  // Penguin Slide was made by Game Maker itself, and these were written before the robot had ever seen them.
  ["penguin: the seal does nothing", "penguin", "< 29) return finish(false)", "< 0) return finish(false)", /lost/],
  ["penguin: fish do not count", "penguin", "f.gone = true; score++;", "f.gone = true;", /could not win/],
  ["penguin: up does nothing", "penguin", 'keys.has("arrowup")', 'keys.has("arowup")', /slides up/],
  ["penguin: breaks at the third fish", "penguin", "beep(480 + score * 45);", "beep(480 + score * 45); if (score === 3) me.party.start();", /browser said/],
  ["penguin: no finger", "penguin", '$("c").addEventListener("pointerdown"', '$("c").addEventListener("pointerdow"', /finger/],
  ["penguin: the seal is far too fast", "penguin", "190, 0.7, 95 + score * 7", "2900, 0.7, 700", /could not win/],
  ["penguin: tiny words", "penguin", "p { max-width: 24em;", "p { font-size: 8px; max-width: 24em;", /[Tt]oo small to read/],
  ["penguin: stops after three seconds", "penguin", "draw(); requestAnimationFrame(frame);", "draw(); if (time < 3) requestAnimationFrame(frame);", /stops moving|stuck/],
  ["penguin: the round is not counted", "penguin", "window.MGRounds && MGRounds.end();", "", /MGRounds\.end/],
];
const args = process.argv.slice(2), folder = args[0] === "--game" ? path.resolve(args[1]) : null, only = folder ? null : args[0];
const base = fs.readFileSync(at("src/starts/base.js")), read = (dir) => new Map([...(dir.includes("src/starts") ? [["base.js", base]] : []), ...fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => { const p = path.join(f.parentPath, f.name); return [path.relative(dir, p), fs.readFileSync(p)]; })]);
const TYPE = { html: "text/html", js: "text/javascript", mjs: "text/javascript", css: "text/css", json: "application/json", svg: "image/svg+xml", png: "image/png", webp: "image/webp", mp3: "audio/mpeg", glb: "model/gltf-binary" };
const games = new Map(), jobs = [];
const add = (name, files, want) => { const id = String(games.size); games.set(id, files); jobs.push({ name, id, want, phone: JSON.parse(files.get("game.json") ?? '{"entries":[{}]}').entries[0].phone !== "no" }); };
if (folder) add(path.basename(folder), read(folder), null);
else {
  for (const [k, dir] of Object.entries(GOOD)) add(`${k}: good`, read(at(dir)), null);
  for (const [name, k, was, now, want, more = []] of BROKEN) { const files = read(at(GOOD[k])); let html = files.get("index.html").toString(); for (const [a, b] of [[was, now], ...more]) { if (html.split(a).length < 2) throw new Error(`${name}: not in the game: ${a}`); html = html.replaceAll(a, () => b); } files.set("index.html", Buffer.from(html)); add(name, files, want); }
}
const bundle = await rolldown({ input: at("src/lib/studio/try-client.ts"), logLevel: "silent" }), { output } = await bundle.generate({ format: "iife", name: "Try" });
const server = http.createServer((q, s) => {
  const u = new URL(q.url, "http://x"), g = /^\/g\/(\d+)\/(.*)$/.exec(u.pathname), end = (type, body) => { s.writeHead(200, { "content-type": type, "access-control-allow-origin": "*", ...(g && { "content-security-policy": "sandbox allow-scripts allow-pointer-lock" }) }); s.end(body); };
  if (u.pathname === "/") return end("text/html", "<!doctype html><body><script src=/try.js></script>");
  if (u.pathname === "/try.js") return end("text/javascript", output[0].code);
  if (g) { const b = games.get(g[1])?.get(g[2] || "index.html"); if (!b) { s.writeHead(404); return s.end(); } return end(TYPE[path.extname(g[2]).slice(1)] ?? "application/octet-stream", /\.html$/.test(g[2]) ? b.toString().replace(/<head(?:\s[^>]*)?>/i, (m) => `${m}<script src="/arcade/_sdk/studio-try.js"></script>`) : b); }
  const f = path.join(site, "public", path.normalize(u.pathname)); if (u.pathname.startsWith("/arcade/") && fs.existsSync(f)) return end(TYPE[path.extname(f).slice(1)] ?? "application/octet-stream", fs.readFileSync(f));
  s.writeHead(404); s.end();
}).listen(0);
await new Promise((r) => server.once("listening", r));
const home = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--disable-accelerated-2d-canvas", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let right = 0, wrong = 0; const list = jobs.filter((j) => !only || j.name.includes(only)), began = Date.now();
// Two at a time: more, and they slow each other down until the robot runs out of time.
await Promise.all([0, 1].map(async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } }); await page.goto(home);
  for (let j; (j = list.shift());) {
    const t = Date.now(), r = await page.evaluate(([src, phone]) => window.Try.robotPlays(src, "", phone), [`${home}/g/${j.id}/index.html`, j.phone]);
    const ok = j.want ? r.fix.some((x) => j.want.test(x)) : !r.fix.length && !r.unknown.length; if (ok) right++; else wrong++;
    console.log(`${ok ? "right" : "WRONG"}  ${j.name} (${((Date.now() - t) / 1000).toFixed(1)} s)`);
    if (!ok || only || folder) for (const k of ["fix", "fine", "unknown"]) for (const x of r[k]) console.log(`         ${k}: ${x}`);
  }
}));
await browser.close(); server.close();
console.log(folder ? "" : `\n${right} right, ${wrong} wrong, ${Math.round((Date.now() - began) / 1000)} seconds`);
process.exit(wrong ? 1 : 0);
