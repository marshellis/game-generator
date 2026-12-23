// A robot that boxes in Infinity Tower, to see real moves happen in the game: punch speed, uppercuts, hooks, dodging, and the face shield.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public
//   node e2e/tower-robot.mjs <folder for pictures> [http://127.0.0.1:8791]          CHROME=<path to chrome> if playwright has none
// It makes up body points (no camera) and hands them to the page's own reader, so everything after the body tracker is real. Exit 1 = something failed.
import { chromium } from "playwright-core";
import fs from "node:fs";
const [out = ".", base = "http://127.0.0.1:8791"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: +(process.env.WIDE || 800), height: Math.round((+(process.env.WIDE || 800) * 9) / 16) } }), errors = []; let bad = 0, n = 0;
const check = (ok, text) => { console.log(`${ok ? "PASS" : "FAIL"}  ${text}`); if (!ok) bad++; };
p.on("pageerror", (e) => errors.push(e.message.slice(0, 200))); p.on("console", (m) => { if (m.type() === "error" && !/Failed to load|404/.test(m.text())) errors.push(m.text().slice(0, 300)); });
await p.goto(`${base}/arcade/hand-wizard/tower/index.html`); await p.waitForFunction(() => window.Game, null, { timeout: 60000 });
const shot = (name) => p.screenshot({ path: `${out}/tower-${String(++n).padStart(2, "0")}-${name}.png` });
await p.evaluate(async () => {
  const { Arms } = await import("../kit/arms.js"), { s, G } = window.Game, V = G.view, arms = new Arms(); let t = 1000; const UP = [[-0.27, 0.72, 0.75], [0.27, 0.72, 0.75]], LOW = [[-0.5, -0.45, 0.7], [0.5, -0.45, 0.7]]; let now = { l: LOW[0], r: LOW[1], x: 0, y: 0 };
  V.render = ((real) => (dt) => { if (!R.fast) real.call(V, dt); else { V.t += dt; V.shake = Math.max(0, V.shake - dt * 2.2); } })(V.render); // drawing in software is slow, so only draw for pictures
  const push = (q) => { const at = (x, y, ext) => ({ x: 0.66 + (x + q.x) * 0.16, y: 0.5 - (y + q.y) * 0.16, v: 1, ext }); arms.push({ nose: { ...at(0, 0.8), x: 0.66 + q.x * 1.25 * 0.16 }, ls: at(-0.5, 0), rs: at(0.5, 0), l: at(...q.l), r: at(...q.r) }, (t += 33)); s.camera.lastSeen = performance.now(); G.tick(0.0333); G.frame(0.0333, t); };
  const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), R = (window.R = { fast: true, arms, pops: [], UP, LOW,
    to(ms, q) { const a = now, e = { ...now, ...q }, m = Math.max(1, Math.round(ms / 33)); for (let i = 1; i <= m; i++) { const f = (i / m) ** 2 * (3 - (2 * i) / m); push({ l: mix(a.l, e.l, f), r: mix(a.r, e.r, f), x: a.x + (e.x - a.x) * f, y: a.y + (e.y - a.y) * f }); } now = e; },
    guard(ms = 400) { R.to(200, { l: UP[0], r: UP[1], x: 0, y: 0 }); R.to(ms, {}); }, low(ms = 300) { R.to(250, { l: LOW[0], r: LOW[1], x: 0, y: 0 }); R.to(ms, {}); },
    punch(kind, ms) { G.F.take(); const r = { straight: [[0.27, 0.6, 0.75], [0.05, 0.6, 1.5]], uppercut: [[0.35, -0.6, 0.62], [0.12, 0.95, 0.85]], hook: [[1.05, 0.45, 0.8], [-0.15, 0.5, 0.95]] }[kind]; R.to(260, { r: r[0], l: UP[0] }); R.to(200, {}); R.to(ms, { r: r[1] }); R.to(100, {}); },
    fight(o = {}) { Object.assign(G.g, { school: null, phase: "rest", t: 0, wait: 999, hp: 5000, hold: 0, slow: 0, guard: false, guardT: 999, open: 0, taken: 0, ...o }); G.g.me.hp = G.g.me.max; G.g.me.energy = 1; G.g.me.charge = 0; },
    attack(kind) { R.fight(); Object.assign(G.g, { left: 1, r: { ...G.g.r, moves: [kind], combo: 1 }, wait: 0 }); G.tick(0.01); return { x: G.g.aim.x, wind: G.g.wind }; }, draw() { R.fast = false; G.frame(0.001, t); R.fast = true; } });
  new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((d) => R.pops.push(d.textContent)))).observe(document.getElementById("pops"), { childList: true });
  s.camera = { kind: "camera", arms, update() {}, stop() {}, lastSeen: performance.now(), pts: null }; s.input = s.camera; s.store.set("pace", ""); window.requestAnimationFrame = () => 0; window.Game.begin(); s.count = 0;
});
const run = (f, a) => p.evaluate(f, a), G = "window.Game.G";
// practice, from the first punch to FIGHT!
const school = await run(() => { const { G } = window.Game, seen = []; R.low(1600); const step = () => G.g.school?.i ?? "done"; for (let i = 0; i < 6 && step() === 0; i++) R.punch("straight", 170); seen.push(step()); R.guard(900); R.punch("uppercut", 170); R.to(300, {}); seen.push(step()); R.low(900); R.guard(900); seen.push(step()); R.to(300, { y: -0.7 }); R.to(900, {}); seen.push(step()); R.to(300, { y: 0 }); R.to(300, { x: 0.6 }); R.to(900, {}); seen.push(step()); R.guard(); return seen; });
check(JSON.stringify(school) === '[1,2,3,4,"done"]', `practice teaches punch, fast uppercut, shield, duck, lean: ${JSON.stringify(school)}`);
// speed is damage
const hurt = {}; for (const kind of ["straight", "hook", "uppercut"]) for (const [name, ms] of [["slow", 330], ["good", 200], ["fast", 100]]) hurt[`${name} ${kind}`] = await run(([k, ms]) => { const { G } = window.Game; R.guard(700); R.fight(); R.punch(k, ms); const n = 5000 - G.g.hp; R.guard(500); return Math.round(n * 10) / 10; }, [kind, ms]);
console.log("damage:", JSON.stringify(hurt)); for (const k of ["straight", "hook", "uppercut"]) check(hurt[`fast ${k}`] > hurt[`good ${k}`] && hurt[`good ${k}`] > hurt[`slow ${k}`] && hurt[`slow ${k}`] >= 0, `a fast ${k} hurts more than a slow one`);
// their punches: do nothing, shield, get out of the way
const move = { stand: null, shield: "guard", duck: { y: -0.7 }, lean: { x: 0.6 } }, how = {}; for (const kind of ["jab", "hook", "slam"]) for (const m of Object.keys(move)) how[`${kind} ${m}`] = await run(([kind, m, q]) => { const { G } = window.Game; R.low(500); if (m === "shield") R.guard(300); const a = R.attack(kind); R.to(a.wind * 500, {}); if (q && q !== "guard") R.to(200, q); let n = 0; while (["wind", "strike"].includes(G.g.phase) && n++ < 90) R.to(33, {}); return Math.round(100 - G.g.me.hp); }, [kind, m, move[m]]);
console.log("health lost:", JSON.stringify(how)); check(how["jab stand"] > 0 && how["hook stand"] > 0 && how["slam stand"] > 0, "standing still gets you hit"); check(how["jab lean"] === 0 && how["jab duck"] === 0 && how["hook duck"] === 0 && how["slam lean"] === 0, "really moving out of the way means no damage at all"); check(how["jab shield"] < how["jab stand"] / 4 && how["hook shield"] < how["hook stand"] / 4, "hands in front of your face stop most of it"); check(how["slam shield"] > how["jab shield"], "a slam is too heavy for the shield");
// pictures
const pic = async (name, f, a) => { await run(f, a); const at = await run(() => { R.draw(); const g = window.Game.G.g; return { me: [g.st.x, g.st.y, g.st.cover].map((v) => +v.toFixed(2)), aim: g.aim, eye: [g.view.x, g.view.y].map((v) => +v.toFixed(2)) }; }); if (process.env.SHOW) console.log(name, JSON.stringify(at)); await shot(name); };
await pic("shield", () => { R.guard(900); R.fight(); R.to(200, {}); }); await pic("one-hand", () => { R.to(300, { l: [-0.5, -0.4, 0.7] }); R.to(300, {}); });
await pic("jab-coming", () => { R.low(500); const a = R.attack("jab"); R.to(a.wind * 800, {}); }); await pic("jab-dodged", () => { R.to(170, { x: 0.6 }); let i = 0; while (window.Game.G.g.phase !== "strike" && i++ < 40) R.to(33, {}); R.to(166, {}); });
await pic("jab-blocked", () => { R.guard(700); R.attack("jab"); let i = 0; while (window.Game.G.g.phase !== "rest" && i++ < 80) R.to(33, {}); R.to(66, {}); });
await pic("hook-coming", () => { R.guard(500); const a = R.attack("hook"); R.to(a.wind * 800, {}); }); await pic("slam-coming", () => { R.low(900); const a = R.attack("slam"); R.to(a.wind * 800, {}); }); await pic("slam-lands", () => { let i = 0; while (window.Game.G.g.phase !== "rest" && i++ < 80) R.to(33, {}); });
for (const [k, ms] of [["straight", 330], ["straight", 100], ["hook", 100], ["uppercut", 330], ["uppercut", 100]]) { await run(([k, ms]) => { R.guard(1500); R.fight(); const { G } = window.Game, hp = G.g.hp; const o = R.to; let hit = false; R.to = (t, q) => { if (hit) return; const m = Math.max(1, Math.round(t / 33)); if (t <= 330 && q.r) { o(t, q); } else for (let i = 0; i < m && !hit; i++) o(33, i ? {} : q); if (G.g.hp < hp) { hit = true; } }; R.punch(k, ms); R.to = o; R.to(33, {}); R.draw(); }, [k, ms]); await shot(`${ms < 200 ? "fast" : "slow"}-${k}`); }
check(!errors.length, `no errors ${errors.slice(0, 3).join(" | ")}`); await b.close(); process.exit(bad ? 1 : 0);
