// Makes the cover pictures of the arcade games from REAL play: opens the game, plays it with the small recipe below and reads frames from the game's own
// canvas (so menus and scores that are page elements stay out). Look at the frames, choose one, make the cover from it.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public &
//   node e2e/covers-games.mjs shoot <folder> <slug,slug,...>            frames: <folder>/<slug>-00.jpg ...
//   node e2e/covers-games.mjs cut <frame.jpg> <id> [centre 0-1] [zoom]  writes src/covers/<id>.webp and <id>-wide.webp
// CHROME=<path to chrome> if playwright has none. BASE=<address of site/public>. Games drawn in software are slow: two at a time.
import fs from "node:fs";
import path from "node:path";
const HERE = import.meta.dirname, BASE = process.env.BASE ?? "http://127.0.0.1:8791", [cmd, ...rest] = process.argv.slice(2);

// A recipe plays the game. `h` = click(selector or text), at(x, y), key(k), hold(k, ms), move(x, y), wait(ms), shot(n, every).
const walk = async (h, keys = ["w", "a", "w", "d"], ms = 900) => { for (const k of keys) { await h.hold(k, ms); await h.shot(1); } };
export const RECIPES = {
  "battle-royale": async (h) => { await h.click("#playBtn,#startBtn,text=/play|start|deploy/i"); await h.wait(5000); await walk(h, ["w", "w", "a", "w"]); await h.at(600, 330); await h.shot(6, 300); },
  "bike-park": async (h) => { await h.wait(1500); for (let i = 0; i < 2; i++) { await h.page.evaluate("S.pos.z = -47; S.speed = 14"); await h.page.keyboard.down("w"); await h.wait(700); await h.page.keyboard.down("ArrowUp"); await h.shot(10, 60); await h.page.keyboard.up("ArrowUp"); await h.page.keyboard.up("w"); await h.wait(1500); } },
  "tide-runners": async (h) => { await h.page.waitForSelector(".course"); await h.page.evaluate(() => window.tideRunners.start("lantern", true)); await h.wait(9000); for (let i = 0; i < 10; i++) { await h.shot(1); await h.wait(900); } },
  bounce: async (h) => { await h.at(600, 220); for (let i = 0; i < 12; i++) { await h.move(600, 150 + (i % 5) * 50); await h.shot(1); await h.wait(250); } },
  "cop-chase": async (h) => { await h.click("#start-btn"); for (let i = 0; i < 26; i++) { await h.hold(["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowUp"][i % 4], 350); await h.wait(500); if (i > 7) await h.shot(1); } },
  "decision-galaxy": async (h) => { await h.shot(1); for (let i = 0; i < 4; i++) { await h.click("button:visible >> nth=1"); await h.wait(1500); await h.shot(1); } },
  "dungeon-crawler": async (h) => { await h.click("#overlayBtn"); for (const k of ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "ArrowRight"]) { await h.hold(k, 700); await h.key("Space"); await h.shot(2, 200); } },
  flappy: async (h) => { for (let i = 0; i < 26; i++) { await h.key("Space"); await h.wait(360); if (i > 4) await h.shot(1); } },
  galaga: async (h) => { await h.wait(1500); await h.shot(1); for (const k of ["Enter", "Enter", "Space"]) { await h.key(k); await h.wait(1500); await h.shot(1); } for (let i = 0; i < 14; i++) { await h.hold(i % 4 < 2 ? "ArrowLeft" : "ArrowRight", 350); await h.key("Space"); await h.shot(1); } },
  "glass-bridge": async (h) => { await h.wait(1000); for (let i = 0; i < 16; i++) { await h.at(i % 3 ? 0.44 : 0.56, 0.45); await h.wait(300); await h.shot(1); await h.wait(700); } },
  "hex-collapse": async (h) => { await h.at(600, 320); await h.wait(3500); await walk(h, ["w", "a", "w", "d", "s", "w", "a", "w"], 700); },
  "hide-and-seek": async (h) => { await h.click("#startBtn"); await h.wait(6000); await walk(h, ["w", "a", "w", "d", "w"]); },
  "hoop-heat": async (h) => { await h.wait(12000); await h.key("Enter"); await h.wait(1500); await h.at(600, 500); await h.shot(1); await h.wait(3000); await h.shot(1); for (const k of ["w", "j", "l", "w"]) { await h.hold(k, 500); await h.shot(2, 200); } await h.hold(" ", 500); await h.shot(6, 150); },
  "kingdom-wars": async (h) => { await h.click("text=/Begin Your Reign/"); await h.wait(2500); for (const b of ["lumbercamp", "mine", "barracks", "lumbercamp"]) for (const [x, y] of [[0.44, 0.3], [0.56, 0.3], [0.5, 0.36], [0.42, 0.4], [0.58, 0.4], [0.36, 0.33]]) { await h.page.evaluate((k) => window.selectBuild(k), b); await h.at(x, y); } for (let i = 0; i < 3; i++) { await h.shot(1); await h.wait(2500); } await h.page.mouse.move(400, 100); for (let i = 0; i < 5; i++) await h.page.mouse.wheel(0, -300); await h.wait(1500); await h.shot(2, 1500); },
  "laser-hop": async (h) => { await h.click("#play"); await h.wait(2500); for (let i = 0; i < 10; i++) { await h.key("Space"); await h.wait(300); await h.shot(1); await h.wait(500); } },
  "minecraft-2d": async (h) => { await h.click("#startBtn"); await h.wait(800); for (const k of ["ArrowRight", "z", "ArrowRight", "ArrowUp", "ArrowRight", "z", "ArrowRight"]) { await h.hold(k, 700); await h.shot(1); } },
  "minigame-mayhem": async (h) => { await h.wait(3000); for (let i = 0; i < 3; i++) { await h.key("Enter"); await h.wait(1500); } await h.at(0.5, 0.77); await h.wait(3000); for (let i = 0; i < 16; i++) { await h.key("Space"); await h.hold("wdsa"[i % 4], 500); await h.shot(1); await h.wait(900); } },
  "net-rally": async (h) => { await h.click("#mSolo"); await h.wait(1200); for (let i = 0; i < 12; i++) { await h.move(300 + (i % 4) * 40, 300 - (i % 3) * 60); await h.shot(1); await h.wait(250); } },
  nexus: async (h) => { await h.click("#enter-btn"); await h.wait(3000); await walk(h, ["w", "w", "a", "w", "d", "w"], 1200); },
  "ragdoll-park": async (h) => { await h.click("#play"); await h.wait(2500); await walk(h, ["w", "w", "w"], 1000); for (let i = 0; i < 6; i++) { await h.at(600, 330); await h.shot(1); await h.wait(300); } },
  "ragdoll-siege": async (h) => { await h.click("#playBtn"); await h.wait(2500); for (let i = 0; i < 6; i++) { await h.drag(500, 350, 300, 385 + i * 8); await h.shot(4, 250); await h.wait(900); } },
  "ragdoll-soccer": async (h) => { await h.at(600, 250); await h.key("Enter"); await h.wait(4500); for (let i = 0; i < 12; i++) { await h.hold(["ArrowRight", "ArrowUp", "ArrowRight", "ArrowLeft"][i % 4], 450); await h.key("Space"); await h.shot(1); } },
  "reverse-zelda": async (h) => { await h.wait(15000); await h.shot(1); await h.at(600, 330); await h.key("Enter"); await h.wait(3000); await walk(h, ["w", "w", "a", "w"]); },
  "rocket-arena": async (h) => { await h.click("#playBtn"); await h.wait(1500); await h.click("#modes [data-n='1']"); await h.wait(1500); await h.click("#goBtn"); await h.wait(6000); await walk(h, ["w", "w", "w", "d", "w"], 900); },
  "snowball-arena": async (h) => {  await h.wait(2500); for (let i = 0; i < 6; i++) { await h.hold("wdsa"[i % 4], 500); await h.at(400 + i * 80, 260); await h.shot(2, 200); } },
  "stickfigure-tower-defense": async (h) => { await h.wait(1500); const box = await h.page.locator("canvas").first().boundingBox(); await h.at(box.x + 400, box.y + 300); await h.wait(2500); for (let i = 0; i < 12; i++) { await h.key("Space"); await h.wait(700); await h.shot(1); } },
  "tower-of-anything": async (h) => { await h.click("#btnSolo"); await h.wait(3000); await h.shot(1); await h.type("a tornado of sharks\n"); await h.shot(16, 400); },
  // The Unity games draw their menus on the canvas too: get past those first. Positions are parts of the window (0 to 1).
  bedfire: async (h) => { await h.wait(24000); await h.at(0.17, 0.34); await h.wait(9000); await h.at(0.5, 0.5); await walk(h, ["w", "w", "a", "w", "d", "w"], 1500); },
  "bonk-arena": async (h) => { await h.wait(14000); await h.key("Space"); await h.wait(2500); for (let i = 0; i < 9; i++) { await h.hold("wdsa"[i % 4], 600); await h.key("Space"); await h.shot(2, 400); } },
  breachline: async (h) => { await h.wait(26000); await h.key("Enter"); await h.wait(9000); await h.at(0.5, 0.6); await h.wait(12000); await walk(h, ["w", "w", "a", "w", "d", "w"], 1600); },
  checkout: async (h) => { await h.wait(18000); await h.key("Enter"); await h.at(0.5, 0.5); await walk(h, ["w", "w", "w"], 2000); },
  gilla: async (h) => { await h.wait(24000); for (const y of [0.61, 0.65, 0.69]) await h.at(0.5, y); await h.wait(12000); await walk(h, ["w", "w", "a", "w", "w", "d", "w", "w"], 1500); },
  glowbug: async (h) => { await h.wait(14000); await h.key("Space"); await h.wait(2500); for (let i = 0; i < 10; i++) { await h.hold("wdsa"[i % 4], 900); await h.shot(1); } },
  "grand-theft-marshall": async (h) => { await h.wait(32000); await h.at(0.5, 0.5); await walk(h, ["w", "w", "d", "w", "w", "a", "w", "w"], 2500); },
  "lava-run": async (h) => { await h.wait(45000); await h.shot(1); await h.key("Enter"); await h.at(0.135, 0.71); await h.wait(8000); await h.shot(1); for (let i = 0; i < 10; i++) { await h.hold("w", 1500); await h.key("Space"); await h.shot(1); } },
  "minigame-mayhem-unity": async (h) => { await h.wait(30000); await h.at(0.5, 0.68); await h.wait(6000); await h.at(0.5, 0.75); await h.wait(9000); await h.shot(1); await walk(h, ["w", "a", "w", "d", "w", "a"], 1500); },
  "ridge-rally": async (h) => { await h.wait(50000); await h.shot(1); await h.key("Enter"); await h.wait(8000); await h.shot(1); await h.key("Enter"); await h.wait(10000); await walk(h, ["w", "w", "w", "w", "w", "w"], 3000); },
  timberline: async (h) => { await h.wait(32000); await h.at(0.5, 0.63); await h.wait(12000); await h.shot(1); await h.at(0.5, 0.5); await walk(h, ["w", "w", "a", "w", "w", "d"], 2500); },
  "top-shelf": async (h) => { await h.wait(28000); await h.at(0.244, 0.415); await h.wait(10000); await h.shot(1); await h.at(0.5, 0.5); await h.shot(3, 1500); await walk(h, ["w", "a", "w", "d"], 1500); await h.at(0.5, 0.45); await h.shot(5, 500); },
  warfront: async (h) => { await h.wait(36000); await h.at(0.2, 0.34); await h.wait(16000); await h.shot(1); await h.at(0.5, 0.5); await walk(h, ["w", "w", "w", "a", "w", "w"], 2500); },
  "tumble-rush": async (h) => { await h.click("#playClassic"); await h.wait(3000); for (let i = 0; i < 9; i++) { await h.key("Space"); await h.wait(350); await h.shot(1); await h.hold("wasd"[i % 4], 250); } },
};

if (cmd === "shoot") {
  const { chromium } = await import("playwright-core"), out = rest[0], slugs = rest[1].split(","); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
  const VW = +(process.env.VW ?? 1200), VH = +(process.env.VH ?? 660), play = async (slug) => {
    const c = await b.newContext({ viewport: { width: VW, height: VH } }), p = await c.newPage(); let n = 0;
    // Keep each drawn frame readable, and let a game that asks to hold the mouse think it has it.
    await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return g.call(this, t, /webgl/.test(t) ? { ...o, preserveDrawingBuffer: true } : o); }; });
    const read = () => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => {
      const cs = [...document.querySelectorAll("canvas")].filter((x) => x.checkVisibility() && x.width > 200).sort((a, z) => z.clientWidth * z.clientHeight - a.clientWidth * a.clientHeight); if (!cs[0]) return ok(null);
      const r = cs[0].getBoundingClientRect(), t = document.createElement("canvas"), k = Math.min(1, 1400 / cs[0].width); t.width = cs[0].width * k; t.height = cs[0].height * k; const x = t.getContext("2d"); x.fillStyle = getComputedStyle(cs[0]).backgroundColor; x.fillRect(0, 0, t.width, t.height);
      for (const cv of cs.filter((q) => Math.abs(q.getBoundingClientRect().width - r.width) < 4)) x.drawImage(cv, 0, 0, t.width, t.height); ok(t.toDataURL("image/jpeg", 0.93));
    })));
    const h = {
      wait: (ms) => p.waitForTimeout(ms), key: (k) => p.keyboard.press(k === "Space" ? " " : k, { delay: 60 }), type: (t) => p.keyboard.type(t),
      hold: async (k, ms) => { await p.keyboard.down(k === "Space" ? " " : k); await p.waitForTimeout(ms); await p.keyboard.up(k === "Space" ? " " : k); },
      at: (x, y) => p.mouse.click(x <= 1 ? x * VW : x, y <= 1 ? y * VH : y, { delay: 50 }), move: (x, y) => p.mouse.move(x, y, { steps: 3 }),
      drag: async (x, y, x2, y2) => { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x2, y2, { steps: 8 }); await p.mouse.up(); },
      click: async (s) => { try { await p.locator(s).first().click({ timeout: 6000, force: true }); } catch { console.log(slug, "no", s); } }, page: p,
      shot: async (k = 1, every = 250) => { for (let i = 0; i < k; i++) { const d = await read(); if (d) fs.writeFileSync(path.join(out, `${slug}-${String(n++).padStart(2, "0")}.jpg`), Buffer.from(d.split(",")[1], "base64")); if (i < k - 1) await p.waitForTimeout(every); } },
    };
    const late = new Promise((_, no) => setTimeout(() => no(new Error("out of time")), +(process.env.SECS ?? 50) * 1000));
    try { await Promise.race([(async () => { await p.goto(`${BASE}/arcade/${slug}/index.html`, { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForTimeout(2000); await RECIPES[slug](h); })(), late]); } catch (e) { console.log(slug, e.message.slice(0, 120)); }
    console.log(slug, n, "frames"); await Promise.race([c.close().catch(() => {}), new Promise((r) => setTimeout(r, 3000))]);
  };
  await Promise.all([0, 1].map(async () => { while (slugs.length) await play(slugs.shift()); })); await Promise.race([b.close(), new Promise((r) => setTimeout(r, 3000))]); process.exit(0);
}

if (cmd === "cut") {
  const sharp = (await import("sharp")).default, [frame, id, cx = "0.5", zoom = "1", cy = "0.5"] = rest, { width: W, height: H } = await sharp(frame).metadata(), dir = path.join(HERE, "../src/covers");
  const cut = (ratio) => { let h = H / +zoom, w = h * ratio; if (w > W) { w = W; h = w / ratio; } return { left: Math.round(Math.min(Math.max(+cx * W - w / 2, 0), W - w)), top: Math.round(Math.min(Math.max(+cy * H - h / 2, 0), H - h)), width: Math.floor(w), height: Math.floor(h) }; };
  for (const [name, ratio, w, h] of [[id, 5 / 6, 600, 720], [`${id}-wide`, 20 / 11, 1200, 660]]) { let q = 82, buf; do { buf = await sharp(frame).extract(cut(ratio)).resize(w, h).webp({ quality: q }).toBuffer(); q -= 8; } while (buf.length > 98_000 && q > 30); fs.writeFileSync(path.join(dir, `${name}.webp`), buf); console.log(name, buf.length); }
}
