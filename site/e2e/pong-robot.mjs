// A robot that plays Ping Pong Smash, to see real swings happen in the game: the lesson, serves, rallies, whole matches, and pictures of them.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public
//   node e2e/pong-robot.mjs <folder for pictures> [http://127.0.0.1:8791]          CHROME=<path to chrome> if playwright has none, WIDE/HIGH = window size
// It makes up body points (no camera) and hands them to the page's own reader, so everything after the body tracker is real. Exit 1 = something failed.
import { chromium } from "playwright-core";
import fs from "node:fs";
const [out = ".", base = "http://127.0.0.1:8791"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: +(process.env.WIDE || 960), height: +(process.env.HIGH || 540) } }), errors = []; let bad = 0, n = 0;
const check = (ok, text) => { console.log(`${ok ? "PASS" : "FAIL"}  ${text}`); if (!ok) bad++; };
p.on("pageerror", (e) => errors.push(e.message.slice(0, 200))); p.on("console", (m) => { if (m.type() === "error" && !/Failed to load|404/.test(m.text())) errors.push(m.text().slice(0, 300)); });
await p.goto(`${base}/arcade/hand-wizard/pong/index.html`); await p.waitForFunction(() => window.Game, null, { timeout: 60000 });
const shot = async (name) => { await p.waitForTimeout(350); return p.screenshot({ path: `${out}/pong-${String(++n).padStart(2, "0")}-${name}.png` }); }, run = (f, a) => p.evaluate(f, a);
await p.waitForTimeout(800); await shot("menu");
await run(async () => {
  const { Arms } = await import("../kit/arms.js"), { s, G } = window.Game, V = G.view, g = G.g, arms = new Arms(); let t = 1000, cam = 0;
  const R = (window.R = { fast: true, pops: [], seen: {}, skill: 1, swing: 1, hand: { x: 0.7, y: -0.5, e: 0.7 }, left: false });
  V.render = ((real) => (dt) => { if (!R.fast) real.call(V, dt); else { V.t += dt; V.shake = 0; } })(V.render); // drawing in software is slow, so only draw for pictures
  R.push = () => { const at = (x, y, ext) => ({ x: 0.66 + x * 0.16, y: 0.5 - y * 0.16, v: 1, ext }), h = R.hand, on = at(h.x, h.y, h.e), off = at(R.left ? 0.6 : -0.6, -1.5, 0.7); arms.push({ nose: at(0, 0.8), ls: at(-0.5, 0), rs: at(0.5, 0), l: R.left ? on : off, r: R.left ? off : on }, t); s.camera.lastSeen = performance.now(); };
  /** One moment of play. The robot looks at the ring, waits beside it and swings through it as the ball comes. */
  R.step = (dt = 1 / 60) => {
    t += dt * 1000; const f = g.fl, b = g.ball, h = R.hand, L = { easy: 0.6, normal: 0.76, hard: 0.93 }[s.level]; if (g.phase === "toss") { const w = (g.t % 1.6) - 1.1; Object.assign(h, w > 0 && w < 0.16 ? { x: 0.4 - w * 2, y: -0.5 + w * 4, e: 0.7 + w * 3 } : { x: 0.4, y: -0.5, e: 0.7 }); }
    else if (g.phase === "live" && f?.by < 0 && f.at) { if (f.aim == null) { f.aim = (Math.random() - 0.5) * (1 - R.skill) * 1.6; f.when = (Math.random() - 0.5) * (1 - R.skill) * 0.3; f.dir = (Math.random() - 0.5) * 8; } const x = (f.at.x + f.aim) * 1.6, y = (f.at.y - 1.13) / 0.34, sec = f.t0 ? f.t0 - g.now : (1.5 - b.z) / Math.max(0.5, b.vz) / L, w = Math.max(-0.14, Math.min(0.1, -(sec + f.when) + 0)) * R.swing, k = 0.12; const to = { x: x + w * f.dir, y: y + w * 9 }; h.x += (to.x - h.x) * (Math.abs(sec) < 0.2 ? 1 : k); h.y += (to.y - h.y) * (Math.abs(sec) < 0.2 ? 1 : k); h.e = 0.7 + Math.max(0, w + 0.14) * 4 * (R.swing ? 1 : 0); }
    if ((cam += dt) > 0.031) { cam = 0; R.push(); } if (s.screen === "play") G.tick(dt); G.frame(dt, t);
  };
  R.until = (test, max = 60) => { for (let i = 0; i < max * 60; i++) { if (s.screen !== "play") return false; R.step(); if (test(g, s)) return true; } return false; };
  R.draw = () => { R.fast = false; G.frame(0.001, t); R.fast = true; };
  new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((d) => R.pops.push(d.textContent)))).observe(document.getElementById("pops"), { childList: true });
  s.camera = { kind: "camera", arms, update() {}, stop() {}, lastSeen: performance.now(), pts: null }; s.input = s.camera; s.level = "normal"; s.store.set("taught-camera", ""); window.requestAnimationFrame = () => 0; for (let i = 0; i < 60; i++) { t += 33; R.push(); } window.Game.begin(); s.count = 0;
});
const pic = async (name, test, max) => { const ok = await run(([t, m]) => { const ok = R.until(eval(t), m); R.draw(); return ok; }, [`(${test})`, max]); await shot(name); return ok; };
check(await pic("lesson", (g) => g.phase === "live" && g.ball.z > 0.4), "the lesson serves you a ball");
check(await run(() => R.until((g) => !g.school, 60)), "the lesson can be finished by swinging");
await pic("intro", (g) => g.phase === "intro" && g.t > 0.5); check(await pic("your-serve", (g) => g.phase === "toss" && g.t > 0.5), "you serve first");
check(await pic("served", (g) => g.phase === "live" && g.ball.z < -0.3), "a swing serves over the net");
check(await pic("ball-coming", (g) => g.phase === "live" && g.fl.by < 0 && g.fl.at && g.fl.n === 1 && g.ball.z > 0.9), "the rival hits it back");
check(await pic("hit", (g) => g.stroke > 0.45 && g.stroke < 0.9 && g.phase === "live" && g.rally > 2), "a real swing hits it"); check(await pic("rival-hits", (g) => window.Game.G.foe.hit > 0.8 && g.phase === "live"), "the rival swings"); await pic("point", (g) => g.phase === "dead" && g.t > 0.5);
// whole matches
const match = (n, level, skill, swing, left = false) => run(([n, level, skill, swing, left]) => { const { s, G } = window.Game, g = G.g; Object.assign(R, { skill, swing, left }); s.level = level; s.screen = "play"; s.score = 0; G.clear(); g.n = n; g.lives = 9; g.t = 9; g.r = null; g.phase = "won"; g.hold = false; let most = 0, sum = 0, pts = 0, was = 0; R.pops.length = 0; const ok = R.until((q) => { most = Math.max(most, q.rally || 0); if (q.phase === "dead" && was !== "dead") { sum += q.rally; pts++; } was = q.phase; return q.over && q.phase === "dead"; }, 900); return { ok, me: g.me, foe: g.foe, longest: most, rally: +(sum / pts).toFixed(1), secs: Math.round(g.now), pops: Object.entries(R.pops.reduce((a, k) => ((a[k] = (a[k] || 0) + 1), a), {})).filter(([k]) => !k.startsWith("+")).map(([k, v]) => k + " " + v).join(", ") }; }, [n, level, skill, swing, left]);
let r = {}; for (const [n, l, skill, sw, left] of [[0, "easy", 0.7, 1], [0, "normal", 0.8, 1], [0, "normal", 0.8, 1, true], [0, "normal", 0.8, 0], [3, "normal", 0.8, 1], [3, "normal", 0.95, 1], [7, "normal", 0.95, 1], [7, "hard", 0.8, 1]]) { const m = await match(n, l, skill, sw, left); r[[n, l, skill, sw, !!left]] = m; console.log(`rival ${n} ${l} skill ${skill}${sw ? "" : " (only holds the paddle there)"}${left ? " left-handed" : ""}:`, JSON.stringify(m)); check(m.ok, "the match finishes"); }
// a clumsy player loses, and the game ends properly
const lose = await run(() => { const { s, G } = window.Game, g = G.g; Object.assign(R, { skill: -1.2, swing: 1, left: false }); s.level = "hard"; s.screen = "play"; G.clear(); g.n = 7; g.t = 9; g.phase = "won"; g.hold = false; g.over = 0; for (let i = 0; i < 60 * 900 && s.screen === "play"; i++) R.step(); return { screen: s.screen, lives: g.lives, pts: g.pts, text: document.getElementById("overText").textContent }; });
console.log("losing:", JSON.stringify(lose)); check(lose.screen === "over" && lose.lives === 0, "losing every chance ends the game with a score screen"); await shot("over");
// what each rival looks like
for (let k = 0; k < 8; k++) { await run((k) => { const { s, G } = window.Game, g = G.g; s.level = "normal"; Object.assign(R, { skill: 0.95, swing: 1, left: false }); s.screen = "play"; G.clear(); g.n = k; g.lives = 3; g.t = 9; g.phase = "won"; g.hold = false; g.over = 0; document.getElementById("pops").replaceChildren(); }, k); await pic(`rival-${k + 1}`, (g) => g.phase === "live" && window.Game.G.foe.hit > 0.8, 30); }
check(!errors.length, `no errors ${errors.slice(0, 3).join(" | ")}`); await b.close(); process.exit(bad ? 1 : 0);
