// A tower defence game: put helpers beside the path before the bugs reach your cake. Change PATH, HELPERS, BUGS and WAVES to make your own.
const PATH = [[-1, 1], [6, 1], [6, 4], [1, 4], [1, 7], [6, 7], [6, 10], [3, 10]];   // corners, in squares; the cake is at the last one
const HELPERS = {
  popper: { name: "Popper", cost: 20, reach: 105, wait: 0.55, hit: 1, color: "#4da3ff", says: "pops one bug" },
  slower: { name: "Slower", cost: 30, reach: 95, wait: 1.1, hit: 0.5, slow: 1.8, color: "#7dffea", says: "makes bugs slow" },
  boomer: { name: "Boomer", cost: 50, reach: 125, wait: 1.5, hit: 2, wide: 55, color: "#ff8a1f", says: "hits all bugs near" },
};
const BUGS = { ant: { life: 2, speed: 62, pay: 4, r: 11, color: "#c0392b" }, bee: { life: 2, speed: 105, pay: 5, r: 10, color: "#ffd23f" }, beetle: { life: 11, speed: 40, pay: 12, r: 16, color: "#6c4ad0" } };
const WAVES = [["ant", 6], ["ant", 9], ["bee", 8], ["beetle", 4], ["ant", 16], ["bee", 14], ["beetle", 9]];
const T = 50, WIDE = 8, HIGH = 11;   // squares
let helpers, bugs, shots, coins, cake, wave, queue, next, picked = "popper", score, buttons;

const cells = new Set(), corners = PATH.map(([x, y]) => [x * T + T / 2, y * T + T / 2]);
for (let i = 1; i < PATH.length; i++) { let [x, y] = PATH[i - 1]; const [a, b] = PATH[i]; for (;;) { cells.add(`${x},${y}`); if (x === a && y === b) break; x += Math.sign(a - x); y += Math.sign(b - y); } }
function start() { helpers = []; bugs = []; shots = []; coins = 60; cake = 10; wave = -1; queue = []; next = 0; score = 0; picked = "popper"; }
function pick(name) { picked = name; G.sound("tick"); }
function tap(x, y) {
  const a = Math.floor(x / T), b = Math.floor(y / T), k = HELPERS[picked]; if (a < 0 || b < 0 || a >= WIDE || b >= HIGH) return;
  const say = (t) => { G.pop(x, y - 10, t, "#fff"); G.sound("hit"); };
  if (cells.has(`${a},${b}`)) return say("Not on the path"); if (helpers.some((h) => h.a === a && h.b === b)) return say("Taken"); if (coins < k.cost) return say(`${k.cost - coins} more coins`);
  coins -= k.cost; helpers.push({ ...k, kind: picked, a, b, x: a * T + T / 2, y: b * T + T / 2, next: 0, aim: 0 }); G.sound("good"); G.burst(a * T + T / 2, b * T + T / 2, k.color);
}
function step(dt) {
  if (!queue.length && !bugs.length) {
    if (wave === WAVES.length - 1) return G.win(`The cake is safe! ${cake} of 10 pieces left.`, score + cake * 10);
    wave++; queue = Array(WAVES[wave][1]).fill(WAVES[wave][0]); next = wave ? 2.5 : 5; coins += wave ? 15 : 0; G.sound("tick"); G.pop(WIDE * T / 2, HIGH * T / 2, `Wave ${wave + 1}: ${WAVES[wave][0]}s`, "#fff");
  }
  if (queue.length && (next -= dt) < 0) { const k = BUGS[queue.pop()]; next = k.speed > 90 ? 0.5 : k.r > 14 ? 1.5 : 0.75; bugs.push({ ...k, full: k.life, x: corners[0][0], y: corners[0][1], leg: 1, far: 0, slow: 0 }); }
  for (const b of bugs) {
    b.slow = Math.max(0, b.slow - dt); let go = b.speed * (b.slow ? 0.45 : 1) * dt; b.far += go;
    while (go > 0 && b.leg < corners.length) { const [x, y] = corners[b.leg], d = Math.hypot(x - b.x, y - b.y); if (d <= go) { b.x = x; b.y = y; b.leg++; go -= d; } else { b.x += ((x - b.x) / d) * go; b.y += ((y - b.y) / d) * go; go = 0; } }
    if (b.leg >= corners.length) { b.gone = true; cake -= b.r > 14 ? 2 : 1; G.sound("hit"); G.shake(8); G.pop(b.x, b.y - 30, "Yum!", "#fff"); }
  }
  for (const h of helpers) {
    if ((h.next -= dt) > 0) continue;
    const b = bugs.filter((k) => !k.gone && Math.hypot(k.x - h.x, k.y - h.y) < h.reach && !(h.slow && k.slow > 0.3)).sort((x, y) => y.far - x.far)[0]; if (!b) continue;   // the one that is nearest to the cake
    h.next = h.wait; h.aim = Math.atan2(b.y - h.y, b.x - h.x); shots.push({ x: h.x, y: h.y, to: b, h, age: 0 }); G.sound("shoot");
  }
  for (const s of shots) {
    const d = Math.hypot(s.to.x - s.x, s.to.y - s.y), go = 420 * dt; if (d > go) { s.x += ((s.to.x - s.x) / d) * go; s.y += ((s.to.y - s.y) / d) * go; continue; }
    s.gone = true; for (const b of s.h.wide ? bugs.filter((k) => Math.hypot(k.x - s.to.x, k.y - s.to.y) < s.h.wide) : [s.to]) { if (b.gone) continue; b.life -= s.h.hit; if (s.h.slow) b.slow = s.h.slow; if (b.life <= 0) { b.gone = true; coins += b.pay; score += b.pay; G.pop(b.x, b.y - 10, `+${b.pay}`, "#ffd23f"); G.burst(b.x, b.y, b.color, 8); G.sound("tick"); } }
    if (s.h.wide) G.burst(s.to.x, s.to.y, "#ff8a1f", 16);
  }
  bugs = bugs.filter((b) => !b.gone); shots = shots.filter((s) => !s.gone); G.hud(`Coins ${coins}  Cake ${Math.max(0, cake)}  Wave ${wave + 1} of ${WAVES.length}`);
  if (cake <= 0) G.lose(`The bugs ate the cake in wave ${wave + 1}. Put helpers where the path bends.`, score);
}
function sky(c) { G.cam.x = -(G.W - WIDE * T) / 2; G.cam.y = -Math.max(64, (G.H - 84 - HIGH * T) / 2); c.fillStyle = "#1f5c3a"; c.fillRect(0, 0, G.W, G.H); }
function draw(c) {
  for (let a = 0; a < WIDE; a++) for (let b = 0; b < HIGH; b++) { c.fillStyle = (a + b) % 2 ? "#4aa564" : "#43995b"; c.fillRect(a * T, b * T, T, T); }
  c.save(); c.beginPath(); c.rect(0, 0, WIDE * T, HIGH * T); c.clip(); c.lineJoin = c.lineCap = "round"; for (const [w, color] of [[40, "#a9743f"], [32, "#e2b877"]]) { c.strokeStyle = color; c.lineWidth = w; c.beginPath(); corners.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); } c.restore();
  const [cx, cy] = corners.at(-1); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(cx, cy + 14, 27, 9, 0, 0, 7); c.fill(); c.fillStyle = "#ff9ecb"; c.fillRect(cx - 19, cy - 8, 38, 21); c.fillStyle = "#fff"; c.fillRect(cx - 19, cy - 12, 38, 8); c.fillStyle = "#e23b3b"; c.beginPath(); c.arc(cx, cy - 17, 6, 0, 7); c.fill();
  const p = G.pointer, a = Math.floor(p.x / T), b = Math.floor(p.y / T), k = HELPERS[picked];
  if (G.state === "play" && a >= 0 && b >= 0 && a < WIDE && b < HIGH && !cells.has(`${a},${b}`)) { c.fillStyle = "#ffffff2e"; c.beginPath(); c.arc(a * T + 25, b * T + 25, k.reach, 0, 7); c.fill(); c.fillStyle = "#ffffff55"; c.fillRect(a * T, b * T, T, T); }
  for (const h of helpers) { c.fillStyle = "#0003"; c.beginPath(); c.arc(h.x, h.y + 4, 19, 0, 7); c.fill(); c.fillStyle = h.color; c.beginPath(); if (h.kind === "popper") c.arc(h.x, h.y, 18, 0, 7); else if (h.kind === "slower") { for (let i = 0; i < 6; i++) c.lineTo(h.x + Math.cos((i * Math.PI) / 3) * 20, h.y + Math.sin((i * Math.PI) / 3) * 20); } else c.rect(h.x - 17, h.y - 17, 34, 34); c.fill(); c.strokeStyle = "#14183a"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(h.x, h.y); c.lineTo(h.x + Math.cos(h.aim) * 18, h.y + Math.sin(h.aim) * 18); c.stroke(); }
  for (const b of bugs) { c.strokeStyle = "#14183a"; c.lineWidth = 2.5; for (let i = -1; i < 2; i++) { const w = Math.sin(G.time * 18 + i) * 3; c.beginPath(); c.moveTo(b.x - b.r - 5, b.y + i * 6 + w); c.lineTo(b.x + b.r + 5, b.y + i * 6 - w); c.stroke(); } c.fillStyle = b.slow ? "#7dffea" : b.color; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke(); if (b.life < b.full) { c.fillStyle = "#14183a"; c.fillRect(b.x - 14, b.y - b.r - 11, 28, 5); c.fillStyle = "#8cff66"; c.fillRect(b.x - 14, b.y - b.r - 11, (28 * b.life) / b.full, 5); } }
  for (const s of shots) { c.fillStyle = "#fff"; c.beginPath(); c.arc(s.x, s.y, s.h.wide ? 7 : 4, 0, 7); c.fill(); }
}
const G = Game({ at: () => wave + 1, slug: "tower-defense", title: "Save the Cake", how: "Pick a helper below, then tap the grass beside the path. Stop the bugs before they eat the cake.", wide: 420, high: 700, keys: { popper: ["1"], slower: ["2"], boomer: ["3"] }, key: pick, start, step, sky, draw, tap });
// The three helpers to pick from, under the field.
const shop = document.createElement("div"); shop.style.cssText = "position:fixed;inset:auto 8px max(10px,env(safe-area-inset-bottom));display:flex;gap:8px;justify-content:center";
buttons = Object.entries(HELPERS).map(([name, h]) => { const b = document.createElement("button"); b.id = "b-" + name; b.textContent = `${h.name} ${h.cost}`; b.title = h.says; b.style.cssText = "flex:1;max-width:150px;min-height:58px;font-size:16px"; b.onclick = () => { pick(name); b.blur(); }; shop.append(b); return [name, b]; }); document.body.append(shop);
setInterval(() => { shop.hidden = G.state !== "play"; for (const [name, b] of buttons) { b.style.outline = name === picked ? "4px solid #fff" : ""; b.style.opacity = coins >= HELPERS[name].cost ? 1 : 0.55; } }, 100);

// ---- for the robot that tries the game in the studio
const spots = []; for (let a = 0; a < WIDE; a++) for (let b = 0; b < HIGH; b++) if (!cells.has(`${a},${b}`)) spots.push([a, b, [...cells].filter((k) => { const [x, y] = k.split(",").map(Number); return x >= 0 && Math.hypot(x - a, y - b) < 2.1; }).length]); spots.sort((x, y) => y[2] - x[2]);
let turn = 0; const spot = () => spots.find(([a, b]) => !helpers.some((h) => h.a === a && h.b === b));
const tapSpot = () => { const [a, b] = spot(); return { touch: G.onScreen(a * T + 25, b * T + 25) }; }, want = () => (helpers.length % 4 === 3 ? "boomer" : helpers.length % 5 === 2 ? "slower" : "popper");
G.robot({
  see: () => ({ helpers: helpers.length, coins, cake, score, picked: Object.keys(HELPERS).indexOf(picked) }), seconds: 118,
  controls: [
    { does: "picks another helper", keys: ["2"], touch: { on: "#b-slower" }, tap: true, then: (a, b) => b.picked === 1 && a.picked !== 1 },
    { does: "puts a helper on the grass", get touch() { return tapSpot().touch; }, tap: true, then: (a, b) => b.helpers > a.helpers },
  ],
  win: () => { if (turn++ % 2) return {}; const w = want(); return coins < HELPERS[w].cost ? {} : picked !== w ? { touch: { on: "#b-" + w } } : tapSpot(); },
  lose: () => ({}),
});
