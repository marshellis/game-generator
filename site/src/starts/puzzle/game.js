// A puzzle game: swap two neighbours to make three or more in a row. Fill the two orders before the time is up. Change ORDERS and TIME to make it easier or harder.
const TIME = 75, ORDERS = [{ kind: 0, need: 14 }, { kind: 2, need: 14 }];   // which kind, and how many
const KINDS = [   // each has its own shape, so that nobody needs to tell the colors apart
  { color: "#ff5a5f", draw: (c) => { c.arc(0, 0, 17, 0, 7); } },
  { color: "#4da3ff", draw: (c) => { c.rect(-15, -15, 30, 30); } },
  { color: "#ffd23f", draw: (c) => { for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 9 : 20; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } } },
  { color: "#6fdc6f", draw: (c) => { c.moveTo(0, -18); c.lineTo(19, 15); c.lineTo(-19, 15); } },
  { color: "#d07cff", draw: (c) => { c.moveTo(0, -20); c.lineTo(16, 0); c.lineTo(0, 20); c.lineTo(-16, 0); } },
];
const N = 7, T = 52;   // squares on a side, and how big one is
let grid, got, left, cursor, chosen, busy, combo, score, drag, still;

const any = () => Math.floor(Math.random() * KINDS.length), inside = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
/** Every piece that is in a row of three or more. */
function rows(g) {
  const hit = new Set();
  for (const [dx, dy] of [[1, 0], [0, 1]]) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = g[y][x]?.kind; if (k === undefined) continue; let n = 1; while (inside(x + dx * n, y + dy * n) && g[y + dy * n][x + dx * n]?.kind === k) n++; if (n >= 3) for (let i = 0; i < n; i++) hit.add(g[y + dy * i][x + dx * i]); }
  return hit;
}
const swap = (g, a, b) => { [g[a.y][a.x], g[b.y][b.x]] = [g[b.y][b.x], g[a.y][a.x]]; };
/** Every swap that makes a row, with what it would clear. */
function moves() { const out = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (const [dx, dy] of [[1, 0], [0, 1]]) { const a = { x, y }, b = { x: x + dx, y: y + dy }; if (!inside(b.x, b.y)) continue; swap(grid, a, b); const hit = rows(grid); swap(grid, a, b); if (hit.size) out.push({ a, b, hit: [...hit] }); } return out; }
function fresh() { do { grid = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => ({ kind: any(), x, y: y - 8 - Math.random() * 2, size: 1 }))); } while (rows(grid).size || moves().length < 3); }
function start() { fresh(); got = ORDERS.map(() => 0); left = TIME; cursor = { x: 3, y: 3 }; chosen = null; busy = 0; combo = 0; score = 0; still = false; }
function choose(x, y) {
  if (busy > 0 || !inside(x, y)) return; const b = { x, y };
  if (!chosen || Math.abs(chosen.x - x) + Math.abs(chosen.y - y) !== 1) { chosen = chosen && chosen.x === x && chosen.y === y ? null : b; G.sound("tick"); return; }
  const a = chosen; chosen = null; swap(grid, a, b);
  if (!rows(grid).size) { swap(grid, a, b); G.sound("hit"); const p = grid[a.y][a.x], q = grid[b.y][b.x]; p.x += (b.x - a.x) * 0.4; p.y += (b.y - a.y) * 0.4; q.x -= (b.x - a.x) * 0.4; q.y -= (b.y - a.y) * 0.4; return; }   // it goes back: that makes no row
  busy = 0.18; combo = 0; still = false; G.sound("shoot");
}
function step(dt) {
  let moving = false; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const p = grid[y][x]; if (!p) continue; for (const [k, to] of [["x", x], ["y", y]]) { const d = to - p[k], go = 11 * dt; if (Math.abs(d) > go) { p[k] += Math.sign(d) * go; moving = true; } else p[k] = to; } }
  if (moving) still = false; else if (!still && (busy -= dt) <= 0) {
    const hit = rows(grid);
    if (hit.size) {
      combo++; busy = 0.12; score += hit.size * combo; G.tone(400 + combo * 120, 700 + combo * 120, 0.15); if (combo > 1) G.pop(N * T / 2, N * T / 2, `${combo} times!`);
      for (const p of hit) { ORDERS.forEach((o, i) => { if (o.kind === p.kind) got[i]++; }); G.burst(p.x * T + T / 2, p.y * T + T / 2, KINDS[p.kind].color, 6); grid[p.y][p.x] = null; }
      for (let x = 0; x < N; x++) { let to = N - 1; for (let y = N - 1; y >= 0; y--) if (grid[y][x]) { const p = grid[y][x]; grid[y][x] = null; grid[to--][x] = p; } for (let up = 1; to >= 0; to--, up++) grid[to][x] = { kind: any(), x, y: -up }; }   // the ones above fall down
    } else { busy = 0; still = true; if (!moves().length) { fresh(); G.pop(N * T / 2, N * T / 2, "New pieces!"); } }
  }
  left -= dt; if (left < 10 && Math.floor(left) !== Math.floor(left + dt)) G.sound("tick"); G.hud(`Time ${Math.max(0, Math.ceil(left))}   Points ${score}`);
  if (ORDERS.every((o, i) => got[i] >= o.need)) return G.win(`Both orders are full, with ${Math.ceil(left)} seconds left.`, score + Math.ceil(left) * 2);
  if (left <= 0) G.lose("The time is up. Look for the two shapes in your order first.", score);
}
function key(name) { const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[name]; if (!d) return choose(cursor.x, cursor.y); cursor.keys = true; cursor.x = Math.max(0, Math.min(N - 1, cursor.x + d[0])); cursor.y = Math.max(0, Math.min(N - 1, cursor.y + d[1])); }
function tap(x, y) { const a = Math.floor(x / T), b = Math.floor(y / T); cursor = { x: Math.max(0, Math.min(N - 1, a)), y: Math.max(0, Math.min(N - 1, b)), keys: false }; drag = { x: a, y: b }; choose(a, b); }
function sky(c) {
  G.cam.x = -(G.W - N * T) / 2; G.cam.y = -(G.H - N * T) / 2 - 30; c.fillStyle = "#2b2461"; c.fillRect(0, 0, G.W, G.H); c.fillStyle = "#ffffff0d"; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc((i * 97) % G.W, (i * 173 + G.time * 12) % (G.H + 80) - 40, 30 + (i % 3) * 14, 0, 7); c.fill(); }
  // A finger that slides from one piece to the next swaps them.
  if (drag && G.pointer.down && chosen && chosen.x === drag.x && chosen.y === drag.y) { const a = Math.floor(G.pointer.x / T), b = Math.floor(G.pointer.y / T); if (Math.abs(a - drag.x) + Math.abs(b - drag.y) === 1) { drag = null; choose(a, b); } }
}
function piece(c, x, y, kind, k = 1) { c.save(); c.translate(x, y); c.scale(k, k); c.lineJoin = "round"; c.fillStyle = c.strokeStyle = KINDS[kind].color; c.lineWidth = 5; c.beginPath(); KINDS[kind].draw(c); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#ffffff59"; c.beginPath(); c.ellipse(-5, -7, 6, 4, -0.6, 0, 7); c.fill(); c.restore(); }
function draw(c) {
  ORDERS.forEach((o, i) => { const x = i * 180 + 14, full = got[i] >= o.need; c.fillStyle = "#101a47"; c.beginPath(); c.roundRect(x, -68, 156, 54, 14); c.fill(); piece(c, x + 32, -41, o.kind); c.fillStyle = "#fff"; c.font = "700 21px system-ui, sans-serif"; c.textAlign = "left"; c.fillText(full ? "Full!" : `${got[i]} of ${o.need}`, x + 62, -34); });
  c.fillStyle = "#101a47"; c.beginPath(); c.roundRect(-8, -8, N * T + 16, N * T + 16, 16); c.fill(); c.save(); c.beginPath(); c.rect(0, -4, N * T, N * T + 8); c.clip();
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if ((x + y) % 2) { c.fillStyle = "#ffffff0f"; c.fillRect(x * T, y * T, T, T); } }
  for (const r of grid) for (const p of r) if (p) piece(c, p.x * T + T / 2, p.y * T + T / 2, p.kind, chosen && grid[chosen.y][chosen.x] === p ? 1.12 + Math.sin(G.time * 12) * 0.06 : 0.95);
  c.restore(); const ring = (a, color) => { c.strokeStyle = color; c.lineWidth = 4; c.beginPath(); c.roundRect(a.x * T + 3, a.y * T + 3, T - 6, T - 6, 10); c.stroke(); }; if (chosen) ring(chosen, "#fff"); if (cursor.keys) ring(cursor, "#ffd23f");
}
const G = Game({ slug: "puzzle", title: "Three in a Row", how: "Swap two neighbours to make three in a row. Fill both orders before the time is up.", wide: 400, high: 560, keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], up: ["ArrowUp", "w"], down: ["ArrowDown", "s"], choose: [" ", "Enter"] }, key, start, step, sky, draw, tap });

// ---- for the robot that tries the game in the studio
let turn = 0; const on = (p) => G.onScreen(p.x * T + T / 2, p.y * T + T / 2), wants = (p) => ORDERS.some((o, i) => o.kind === p.kind && got[i] < o.need) ? 5 : 0.1;
G.robot({
  see: () => ({ x: cursor.x, y: cursor.y, score, chosen: chosen ? 1 : 0, left: Math.ceil(left) }), seconds: 80,
  controls: [
    { does: "chooses a piece", keys: [" "], get touch() { return on({ x: 2, y: 2 }); }, tap: true, then: (a, b) => a.chosen !== b.chosen },
    { does: "swaps two pieces", get touch() { if (!still) return null; const m = moves()[0], p = chosen || m.a, n = chosen ? moves().find((k) => k.a.x === p.x && k.a.y === p.y)?.b || p : m.b, a = on(p), b = on(n); return { ...a, dx: b.x - a.x, dy: b.y - a.y }; }, then: (a, b) => b.score > a.score },
  ],
  win: () => { if (turn++ % 2 || !still) return {}; if (chosen) { const all = moves().filter((k) => (k.a.x === chosen.x && k.a.y === chosen.y) || (k.b.x === chosen.x && k.b.y === chosen.y)).sort((x, y) => sum(y) - sum(x))[0]; return { touch: on(all ? (all.a.x === chosen.x && all.a.y === chosen.y ? all.b : all.a) : chosen) }; } const m = moves().sort((x, y) => sum(y) - sum(x))[0]; return m ? { touch: on(m.a) } : {}; },
  lose: () => ({}),
});
function sum(m) { return m.hit.reduce((n, p) => n + wants(p), 0); }
