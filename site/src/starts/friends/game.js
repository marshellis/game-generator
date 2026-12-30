// A game for friends: up to four players grab gems on one field, each on their own device. Alone, you play against robots.
// One player is the host: their device moves everybody and sends the picture round. The others only send where they want to go.
const TIME = 45, SEATS = 3, W = 400, H = 520;   // seconds in a round, how many play at least (robots fill up), and the field
const COLORS = ["#4da3ff", "#ff6b6b", "#ffd23f", "#7dffcf"], SHAPES = ["●", "■", "▲", "◆"], SPEED = 190;
let room = null, players, gems, left, sent = 0, host = true, moved = 0;

const me = () => players.find((p) => p.n === (room ? room.me : 1));
function start() {
  const who = room ? room.players : [{ n: 1, name: "You" }], all = who.map((p) => ({ n: p.n, name: p.name })); for (let i = 1; all.length < SEATS; i++) all.push({ n: 90 + i, name: `Robot ${i}`, robot: true });
  players = all.map((p, i) => ({ ...p, i, x: W * (0.2 + 0.6 * (i % 2)), y: H * (0.25 + 0.5 * Math.floor(i / 2)), gx: 0, gy: 0, score: 0, bump: 0 })); gems = Array.from({ length: 7 }, (_, i) => gem(i)); left = TIME; host = !room || room.host;
}
const gem = (i) => ({ i, x: 26 + Math.random() * (W - 52), y: 26 + Math.random() * (H - 52), big: Math.random() < 0.15 ? 1 : 0 });
function step(dt) {
  G.cam.x = -(G.W - W) / 2; G.cam.y = -Math.max(66, (G.H - H) / 2); const mine = me(), s = G.stick; if (!mine) return; mine.gx = s.x; mine.gy = s.y;
  if (!host) { if ((sent += dt) > 0.07) { sent = 0; room.send([Math.round(s.x * 100), Math.round(s.y * 100)]); } left = Math.max(0, left - dt); for (const p of players) { p.x += ((p.tx ?? p.x) - p.x) * Math.min(1, dt * 14); p.y += ((p.ty ?? p.y) - p.y) * Math.min(1, dt * 14); } return hud(); }
  for (const p of players) {
    if (p.robot) { const g = [...gems].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) / (1 + a.big) - Math.hypot(b.x - p.x, b.y - p.y) / (1 + b.big))[Math.floor(G.time + p.i) % 7 === 0 ? 1 : 0], d = Math.hypot(g.x - p.x, g.y - p.y) || 1; p.gx = ((g.x - p.x) / d) * 0.62; p.gy = ((g.y - p.y) / d) * 0.62; }
    p.bump = Math.max(0, p.bump - dt); p.x = Math.max(17, Math.min(W - 17, p.x + p.gx * SPEED * dt)); p.y = Math.max(17, Math.min(H - 17, p.y + p.gy * SPEED * dt));
    for (const q of players) { const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy); if (p !== q && d < 33) { const k = (33 - d) / 2 / (d || 1); p.x += dx * k; p.y += dy * k; q.x -= dx * k; q.y -= dy * k; } }
    for (const g of gems) if (Math.hypot(g.x - p.x, g.y - p.y) < 30) { got(p, g.big ? 3 : 1, g.x, g.y); Object.assign(g, gem(g.i)); }
  }
  left -= dt; if (room && (sent += dt) > 0.07) { sent = 0; tell(0); }
  hud(); if (left <= 0) { tell(1); finish(); }
}
function got(p, n, x, y) { p.score += n; if (p === me()) { G.sound("good"); G.pop(x, y - 14, `+${n}`); G.burst(x, y, "#ff8fc0", 10); } }
function hud() { G.hud(`Time ${Math.max(0, Math.ceil(left))}   ${[...players].sort((a, b) => b.score - a.score).map((p) => `${SHAPES[p.i]} ${p.score}`).join("   ")}`); }
/** The whole picture in numbers, from the host to the others. */
const tell = (end) => { if (room && host) room.send([end, Math.round(left * 10), players.map((p) => [p.n, Math.round(p.x), Math.round(p.y), p.score]), gems.map((g) => [Math.round(g.x), Math.round(g.y), g.big])]); };
function finish() {
  const mine = me(), best = Math.max(...players.filter((p) => p !== mine).map((p) => p.score)), top = players.find((p) => p !== mine && p.score === best); const r = room; room = null; if (mine.score > best) G.win(`You got the most: ${mine.score} gems.`, mine.score); else G.lose(mine.score === best ? `${top.name} has ${best} gems too. So close!` : `${top.name} got ${best} gems, you got ${mine.score}.`, mine.score); if (r) setTimeout(() => r.leave(), 500);
}
async function together() {
  const r = await G.mg.playTogether(); if (!r) return; room = r; G.press();
  r.on("message", (m, from) => {
    if (room !== r || !Array.isArray(m)) return; if (host) { const p = players.find((k) => k.n === from); if (p && m.length === 2) { p.gx = Math.max(-1, Math.min(1, m[0] / 100)) || 0; p.gy = Math.max(-1, Math.min(1, m[1] / 100)) || 0; } return; }
    if (m.length !== 4) return; left = m[1] / 10; players = m[2].map(([n, x, y, score], i) => { const p = players.find((k) => k.n === n) || { n, name: `Robot ${n - 90}`, x, y }; if (p.n === r.me && score > p.score) got(p, score - p.score, p.x, p.y); return Object.assign(p, { i, tx: x, ty: y, score }); }); m[3].forEach(([x, y, big], i) => { gems[i] = { i, x, y, big }; }); if (m[0]) finish();
  });
  r.on("players", () => { if (room === r) for (const p of players) if (p.n < 90 && !r.players.some((k) => k.n === p.n)) { p.robot = true; p.name = "A robot"; } });   // somebody left: a robot goes on for them
  r.on("closed", () => { if (room === r) { room = null; host = true; for (const p of players) if (p.n !== r.me) p.robot = true; const mine = players.find((p) => p.n === r.me); if (mine) mine.n = 1; } });
}
function sky(c) { c.fillStyle = "#231d4f"; c.fillRect(0, 0, G.W, G.H); }
function draw(c) {
  c.fillStyle = "#3a3180"; c.beginPath(); c.roundRect(-8, -8, W + 16, H + 16, 20); c.fill(); c.fillStyle = "#463b96"; for (let x = 0; x < 5; x++) for (let y = 0; y < 7; y++) if ((x + y) % 2) c.fillRect(x * 80, y * 74.3, 80, 74.3);
  for (const g of gems) { const r = (g.big ? 17 : 11) + Math.sin(G.time * 5 + g.i) * 1.5; c.fillStyle = g.big ? "#ffb3f0" : "#ff6fb5"; c.beginPath(); c.moveTo(g.x, g.y - r); c.lineTo(g.x + r * 0.8, g.y); c.lineTo(g.x, g.y + r); c.lineTo(g.x - r * 0.8, g.y); c.fill(); c.fillStyle = "#fff9"; c.beginPath(); c.moveTo(g.x, g.y - r); c.lineTo(g.x + r * 0.3, g.y - r * 0.1); c.lineTo(g.x - r * 0.3, g.y - r * 0.1); c.fill(); }
  for (const p of players) {
    c.fillStyle = "#0004"; c.beginPath(); c.ellipse(p.x, p.y + 15, 16, 5, 0, 0, 7); c.fill(); c.fillStyle = COLORS[p.i]; c.beginPath(); c.arc(p.x, p.y, 17, 0, 7); c.fill(); if (p === me()) { c.strokeStyle = "#fff"; c.lineWidth = 4; c.stroke(); } c.fillStyle = "#14183a"; c.font = "700 17px system-ui, sans-serif"; c.textAlign = "center"; c.fillText(SHAPES[p.i], p.x, p.y + 6);
    c.fillStyle = "#fff"; c.font = "700 15px system-ui, sans-serif"; c.fillText(p.name, p.x, p.y < 50 ? p.y + 36 : p.y - 24);
  }
}
const G = Game({ slug: "friends", title: "Gem Grab", how: "Grab more gems than everybody else in 45 seconds. Big gems count three.", wide: 420, high: 620, keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], up: ["ArrowUp", "w"], down: ["ArrowDown", "s"] }, stick: true, start, step, sky, draw });
const b = document.createElement("button"); b.id = "friends"; b.textContent = "Play with friends"; b.style.cssText = "min-width:220px;background:#7dffcf"; b.onclick = together; G.panel.append(b);

// ---- for the robot that tries the game in the studio (it plays alone)
const to = (x, y) => { const n = Math.hypot(x, y) || 1; x /= n; y /= n; return { keys: [...(x < -0.38 ? ["ArrowLeft"] : x > 0.38 ? ["ArrowRight"] : []), ...(y < -0.38 ? ["ArrowUp"] : y > 0.38 ? ["ArrowDown"] : [])], touch: G.thumb(x, y) }; };
const goes = (does, key, x, y) => ({ does, keys: [key], touch: G.thumb(x, y), ms: 200, then: (a, b) => (b.x - a.x) * x + (b.y - a.y) * y > 12 });
G.robot({
  see: () => ({ x: me().x, y: me().y, score: me().score }), seconds: 50, controls: [goes("goes left", "ArrowLeft", -1, 0), goes("goes right", "ArrowRight", 1, 0), goes("goes up", "ArrowUp", 0, -1), goes("goes down", "ArrowDown", 0, 1)],
  win: () => { const m = me(), g = [...gems].sort((a, b) => Math.hypot(a.x - m.x, a.y - m.y) / (1 + a.big) - Math.hypot(b.x - m.x, b.y - m.y) / (1 + b.big))[0]; return to(g.x - m.x, g.y - m.y); }, lose: () => ({}),
});
