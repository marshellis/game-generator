// Pictures of Hand Wizard weapons at every star, to see how they evolve (STARS=2,10 for just some; WAIT=2700 to look later).
//   node e2e/evolve-pictures.mjs <folder> [http://127.0.0.1:8791] <fire,blade,hole...>          CHROME=<path to chrome>
import { chromium } from "playwright-core";
import fs from "node:fs";
const [out = ".", base = "http://127.0.0.1:8791", list = "fire,blade"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const errors = [], b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage({ viewport: { width: 480, height: 270 } });
p.on("pageerror", (e) => errors.push(e.message)); await p.addInitScript(() => { window.frames_ = []; window.requestAnimationFrame = (f) => window.frames_.push(f); localStorage.setItem("hand-wizard:taught", "mouse"); });
await p.goto(`${base}/arcade/hand-wizard/index.html#wizard`); await p.waitForFunction(() => window.HandWizard, null, { timeout: 60000 }); await p.addStyleTag({ content: "#hud, #pip, #banner, #tip, #magic, #pauseBtn, #mute { visibility: hidden }" });
await p.evaluate(async () => {
  const H = HandWizard, real = H.world.r.render.bind(H.world.r); let now = performance.now(), fast = true; H.world.r.render = (...a) => { if (!fast) real(...a); }; const step = (ms = 33) => { now += ms; for (const f of window.frames_.splice(0)) f(now); };
  window.S = { step, wait: (ms) => { for (let i = 0; i < ms / 33; i++) step(); }, draw: () => { fast = false; step(1); fast = true; } }; document.getElementById("goMouse").click(); for (let i = 0; i < 10; i++) { await new Promise((r) => setTimeout(r, 5)); step(); } for (const id of ["skip", "unGo"]) { document.getElementById(id).click(); S.wait(100); } H.g.known = 16; H.g.queue = []; S.wait(300);
});
const AT = { fire: 130, shield: 300, ice: 260, meteor: 900, blade: 130, punch: 500, geyser: 800, stars: 600, swords: 800, hole: 1000, rock: 800, laser: 700, blizzard: 1200, storm: 1200, bolt: 80, gun: 60, wind: 900, quake: 400, beam: 1300, web: 220 };
for (const id of list.split(",")) for (const n of (process.env.STARS || "1,2,3,4,5,6,7,8,9,10").split(",").map(Number)) {
  await p.evaluate(([id, n, at]) => { const H = HandWizard, g = H.g; H.world.fx.clear(); for (const f of [...g.fx, ...g.bolts, ...g.shots, ...g.rocks]) H.world.scene.remove(f.o); for (const m of g.monsters) m.dispose(H.world.scene); Object.assign(g, { queue: [], waveDone: -999, monsters: [], rested: {}, finalUntil: -9, fx: [], bolts: [], shots: [], rocks: [], zaps: [], beam: null, cd: {}, last: {}, echoes: [], ice: 0, star: 100, hp: 100, shield: 100 }); S.wait(900); for (const [t, x, z] of [["golem", 0, -12], ["blob", -3, -10], ["blob", 3, -14]]) { const m = H.spawn(t, x); m.pos.z = z; m.hp = m.maxHp = 9000; m.born = 1; m.d = { ...m.d, speed: 0.01, stop: null }; }
    H.setStage(id, n); const h = { x: 0.5, y: 0.45, id: "x" }, key = (k) => window.dispatchEvent(new KeyboardEvent("keydown", { key: k })); g.cd = {}; g.last = {}; if (id === "fire") H.castFire(h, 0); else if (id === "ice") H.castIce(h); else if (id === "meteor") H.castMeteor(0.5, 0.45); else key(H.SPELLS.find((q) => q.id === id).key); S.wait(at); S.draw(); }, [id, n, +(process.env.WAIT || 0) || (n > 1 ? Math.max(AT[id], [0, 0, 700, 850, 850, 1050, 1000, 1000, 800, 1300, 2700][n]) : AT[id])]);
  await p.screenshot({ path: `${out}/${id}-${n}.png` });
}
await b.close(); console.log(errors.length ? "ERRORS " + [...new Set(errors)].join(" | ") : "no errors");
