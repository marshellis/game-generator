// A robot that plays Top Shelf: Real Stick, to see passing, dodging and moving work in the real Unity game.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public        (on a runner without browser libraries: bin/bailey-unity install in the bailey repo)
//   node e2e/stick-robot.mjs <practice | throws (only the pass and the shot) | match | goalie | mouse> <folder for pictures> [http://127.0.0.1:8791] [seconds]
// It makes up body points (no camera) and hands them to the page's own reader, so everything after the body tracker is real.
// The game is drawn in software here (about a frame a second), so the robot waits for the game's frames, not the clock. Exit 1 = something failed.
import { chromium } from "playwright-core";
import fs from "node:fs";
const [what = "practice", out = ".", base = "http://127.0.0.1:8791", secs = "75"] = process.argv.slice(2), stop = Date.now() + secs * 1000; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: +(process.env.WIDE || 640), height: (+(process.env.WIDE || 640) * 9) / 16 } }), errors = []; let bad = 0, n = 0;
const check = (ok, text) => { console.log(`${ok ? "PASS" : "FAIL"}  ${text}`); if (!ok) bad++; };
p.on("pageerror", (e) => errors.push(e.message.slice(0, 200))); p.on("console", (m) => { if (/exception|NullReference/i.test(m.text())) errors.push(m.text().slice(0, 200)); });
await p.goto(`${base}/arcade/hand-wizard/stick/index.html`); await p.waitForFunction(() => window.Game?.unity, null, { timeout: 90000 }); console.log("game loaded");
const shot = (name) => p.screenshot({ path: `${out}/${what}-${String(++n).padStart(2, "0")}-${name}.png` });
await p.evaluate(async (what) => {
  const { Stick } = await import("./stick.js"), G = window.Game, M = 0.36, stick = new Stick({ hard: 17, x: -0.1, y: -0.45, low: 6.5, pass: 4 }), CARRY = { top: [0.55, 0.1, 0.5], bot: [0.05, -0.95, 0.6] }; let t = 1000, now = { ...CARRY, x: 0, y: 0, turn: 0 };
  const frame = () => new Promise((r) => requestAnimationFrame(r)), pops = (window.pops = []); new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((d) => pops.push(d.textContent)))).observe(document.getElementById("pops"), { childList: true });
  const show = (q) => {
    const sz = 0.14, cx = 0.66 + q.x * sz, cy = 0.45 - q.y * sz, P = Array.from({ length: 33 }, () => ({ x: cx, y: cy, v: 0.1 })), W = P.map(() => ({ x: 0, y: 0, z: 0 })), put = (i, [x, y, z]) => { P[i] = { x: cx + x * sz, y: cy - y * sz, v: 0.95 }; W[i] = { x: x * M, y: y * M, z: z * M }; };
    const c = Math.cos(q.turn) / 2, s = Math.sin(q.turn) / 2; put(11, [-c, 0, s]); put(12, [c, 0, -s]); put(23, [-0.3, -1.55, 0]); put(24, [0.3, -1.55, 0]); put(0, [0, 0.62, 0.3]); put(7, [-0.2, 0.68, 0]); put(8, [0.2, 0.68, 0]); for (const i of [15, 19]) put(i, q.bot); for (const i of [16, 20]) put(i, q.top);
    G.s.camera.lastSeen = performance.now(); G.picture(stick.push(P, W, t), performance.now()); t += 33;
  };
  G.s.camera = { stick, stream: {}, update() {}, stop() {}, lastSeen: 0 }; G.s.want = what === "goalie" ? "match:1:goalie" : what === "match" ? "match:1:mid" : "practice";
  /** Move to a pose in ms. A few pictures for each frame the game draws. */
  const to = async (...keys) => { for (const k of keys) { const a = now, e = { x: a.x, y: 0, turn: a.turn, ...k }, m = Math.max(1, Math.round(k.ms / 33)), mix = (u, v, f) => u.map((q, i) => q + (v[i] - q) * f); for (let i = 1; i <= m; i++) { const f = (i / m) ** 2 * (3 - (2 * i) / m); show({ top: mix(a.top, e.top, f), bot: mix(a.bot, e.bot, f), x: a.x + (e.x - a.x) * f, y: a.y + (e.y - a.y) * f, turn: a.turn + (e.turn - a.turn) * f }); if (i % 4 === 0) await frame(); } now = e; } };
  const swing = (ms, x = 0, y = 0) => to({ ms: 420, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms: 140, top: [0.75, 0.55, -0.35], bot: [0.45, -0.25, 0.35] }, { ms, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 220, top: [-0.1 + x, -0.45 + y, 1.25], bot: [-0.2, -0.75, 0.35] }, { ms: 500, ...CARRY });
  window.R = { stick, state: () => G.s.state, still: (ms = 300, x = now.x) => to({ ms, ...CARRY, x }), shoot: (x, y) => swing(190, x, y),
    pass: () => to({ ms: 400, top: [0.65, 0.35, 0.05], bot: [0.2, -0.6, 0.5] }, { ms: 260, top: [0.2, -0.12, 1.15], bot: [0, -0.7, 0.6] }, { ms: 500, ...CARRY }),
    run: async (steps = 6, each = 300, y = 0.16) => { for (let i = 0; i < steps; i++) await to({ ms: each / 2, ...CARRY, y }, { ms: each / 2, ...CARRY, y: 0 }); },
    roll: async () => { await to({ ms: 700, ...CARRY, turn: Math.PI * 2 }, { ms: 200, ...CARRY, turn: Math.PI * 2 }); now.turn = 0; }, up: () => to({ ms: 400, top: [0.4, 1.2, 0.3], bot: [0.3, 0.2, 0.4] }, { ms: 700, top: [0.4, 1.2, 0.3], bot: [0.3, 0.2, 0.4] }),
    split: () => to({ ms: 200, top: [0.2, -0.4, 0.55], bot: [0.1, -0.5, 0.55] }, { ms: 200, top: [0.05, -0.95, 0.6], bot: [-0.55, 0.1, 0.5] }, { ms: 900, top: [0.05, -0.95, 0.6], bot: [-0.55, 0.1, 0.5] }), splitBack: () => to({ ms: 250, top: [0.1, -0.5, 0.55], bot: [0.2, -0.35, 0.55] }, { ms: 250, ...CARRY }, { ms: 1000, ...CARRY }),
    snap: () => to({ ms: 100, top: [-0.1, 0.1, 0.9], bot: [0, -0.9, 0.6] }, { ms: 300, ...CARRY }),
    hold: (x, y) => to({ ms: 500, top: [x, y, 0.5], bot: [x * 0.4, y - 1, 0.6] }, { ms: 700, top: [x, y, 0.5], bot: [x * 0.4, y - 1, 0.6] }) };
  await R.still(1400); if (what === "mouse") { G.show("mouse"); G.tell("Turn", "0"); } else { G.play(); await frame(); }
}, what);
const R = (name, ...a) => p.evaluate(([f, a]) => window.R[f](...a), [name, a]), st = () => p.evaluate(() => window.R.state()), pops = () => p.evaluate(() => window.pops), until = async (f, ms) => { const end = Date.now() + ms; for (;;) { if (f(await st())) return true; if (Date.now() > end) return false; await R("still", 200); } };
if (what === "practice" || what === "throws") {
  check(await until((s) => s.where === "practice" && s.ball, 25000), "practice starts with the ball"); await shot("start");
  if (what === "practice") { await R("run"); await shot("running"); check((await p.textContent("#paceText")) !== "Feet still", `the speed lights read: ${await p.textContent("#paceText")}`);
  const d0 = (await st()).dodges; await R("roll"); await shot("roll"); await R("still", 300); check((await st()).dodges > d0, "a spin is a roll dodge the game took");
  await R("still", 1200); const d1 = await st(); await R("split"); const d2 = await st(); check(d2.dodges > d1.dodges && d2.shots === 0 && !(await pops()).includes("Pass!"), "switching hands is a dodge, and the ball was not thrown"); await R("splitBack"); }
  await until((s) => s.ball, 8000); await R("pass"); await shot("pass"); check((await pops()).includes("Pass!"), "an easy throw is a pass"); check(!(await st()).ball && (await st()).shots === 0, "the ball left, and it was not counted as a shot");
  check(await until((s) => s.ball, 25000), "the teammate threw it back"); await shot("give-and-go");
  await R("shoot", 0.3, 0.3); await shot("shot"); check(await until((s) => s.shots === 1, 8000), "a hard swing is a shot"); check((await pops()).some((t) => /mph/.test(t)), `it says where and how fast: ${(await pops()).at(-1)}`); await until((s) => s.last !== "-", 12000); await shot("result");
} else if (what === "goalie") { check(await until((s) => s.match, 25000), "a match starts"); await until((s) => s.where === "match", 20000); await R("hold", 0.9, 0.7); await shot("high-right"); await R("hold", -0.6, -0.5); await shot("low-left"); }
else if (what === "match") {
  check(await until((s) => s.where === "faceoff", 25000), "a match starts with a faceoff"); await shot("faceoff"); let had = false, passed = false, called = 0;
  while (Date.now() < stop - 6000) { const s = await st(); if (s.where === "faceoff") { await p.evaluate(() => new Promise((ok) => { const end = Date.now() + 20000, look = () => { const q = window.R.state(); if (q.snap) return ok(window.R.snap()); if (q.where !== "faceoff" || Date.now() > end) return ok(); window.R.still(66); setTimeout(look, 15); }; look(); })); } else if (s.ball) { if (!had) { had = true; await shot("have-it"); const d = s.dodges; await R("roll"); await R("still", 200); check((await st()).dodges > d, "dodged in the match"); await shot("dodge"); } else { await R("pass"); passed = true; await shot("pass"); } } else if (!had) { await p.evaluate(() => window.Game.tell("Play", window.Game.s.want)); await until((q) => q.where === "faceoff", 8000); } // lost it: take the faceoff again
    else if (called++ % 3 === 2) await R("up"); else await R("run", 4); }
  console.log(`had the ball: ${had}, passed: ${passed}`); await shot("end"); check(/match|faceoff|over/.test((await st()).where), "the match is still going");
} else { await p.waitForTimeout(6000); await shot("menu"); check(true, "the mouse version opens"); }
console.log("said:", (await pops()).join(" / ")); check(!errors.length, `no errors ${errors.slice(0, 3).join(" | ")}`); await b.close(); process.exit(bad ? 1 : 0);
