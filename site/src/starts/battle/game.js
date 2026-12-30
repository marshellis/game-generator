// A battle game: robots come in waves, and you throw by yourself at the nearest one. Keep moving. Change WAVES to make it harder or longer.
const WAVES = [{ small: 4 }, { small: 5, quick: 2 }, { small: 4, quick: 3, big: 1 }, { small: 5, quick: 4, big: 3 }];
const KIND = {
  small: { r: 16, speed: 70, life: 2, color: "#ff6b6b", points: 1, wait: 2.4 },
  quick: { r: 13, speed: 125, life: 1, color: "#ffb02e", points: 2, wait: 3.2 },
  big: { r: 26, speed: 48, life: 6, color: "#b07cff", points: 5, wait: 1.7 },
};
const SIZE = 860, REACH = 270;   // how big the yard is, and how far you can throw
const WALLS = [[230, 230, 90, 40], [540, 230, 90, 40], [230, 590, 90, 40], [540, 590, 90, 40], [400, 400, 60, 60]];   // x, y, wide, high
let me, bots, balls, hearts, wave, score, rest, gifts;

const hitsWall = (x, y, r) => WALLS.some(([a, b, w, h]) => Math.hypot(x - Math.max(a, Math.min(a + w, x)), y - Math.max(b, Math.min(b + h, y))) < r);
/** Nothing stands between these two. */
const clear = (a, b) => { for (let i = 1; i < 10; i++) if (hitsWall(a.x + ((b.x - a.x) * i) / 10, a.y + ((b.y - a.y) * i) / 10, 7)) return false; return true; };
function move(o, dx, dy) { const x = Math.max(o.r, Math.min(SIZE - o.r, o.x + dx)), y = Math.max(o.r, Math.min(SIZE - o.r, o.y + dy)); if (!hitsWall(x, o.y, o.r)) o.x = x; if (!hitsWall(o.x, y, o.r)) o.y = y; }
function newWave() {
  wave++; G.sound("tick"); bots = [];
  for (const [kind, n] of Object.entries(WAVES[wave])) for (let i = 0; i < n; i++) {
    let x, y; do { x = 40 + Math.random() * (SIZE - 80); y = 40 + Math.random() * (SIZE - 80); } while (Math.hypot(x - me.x, y - me.y) < 280 || hitsWall(x, y, 30));
    bots.push({ ...KIND[kind], x, y, full: KIND[kind].life, next: 1 + Math.random() * 2, turn: Math.random() * 6, hurt: 0, come: 0.6 });
  }
  G.pop(me.x, me.y - 50, `Wave ${wave + 1}`, "#ffd23f");
}
function start() { me = { x: SIZE / 2, y: SIZE * 0.66, r: 17, next: 0, safe: 0, aim: -1.57 }; balls = []; gifts = []; hearts = 5; score = 0; wave = -1; rest = 0; newWave(); look(1); }
const look = (k) => { for (const [a, size, m] of [["x", G.W, me.x], ["y", G.H, me.y]]) { const want = size > SIZE + 80 ? (SIZE - size) / 2 : Math.max(-40, Math.min(SIZE + 40 - size, m - size / 2)); G.cam[a] += (want - G.cam[a]) * k; } };
function throwAt(from, x, y, mine, speed) { const a = Math.atan2(y - from.y, x - from.x); balls.push({ x: from.x + Math.cos(a) * from.r, y: from.y + Math.sin(a) * from.r, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, mine, age: 0 }); return a; }
function step(dt) {
  const s = G.stick; move(me, s.x * 205 * dt, s.y * 205 * dt); me.safe = Math.max(0, me.safe - dt); me.walk = Math.hypot(s.x, s.y);
  const near = bots.filter((b) => b.come <= 0 && clear(me, b)).map((b) => [Math.hypot(b.x - me.x, b.y - me.y), b]).sort((a, b) => a[0] - b[0])[0];
  if ((me.next -= dt) < 0 && near && near[0] < REACH) { me.next = 0.34; me.aim = throwAt(me, near[1].x, near[1].y, true, 430); G.sound("shoot"); } else if (!near && me.walk) me.aim = Math.atan2(s.y, s.x);
  for (const b of bots) {
    b.hurt = Math.max(0, b.hurt - dt); if ((b.come -= dt) > 0) continue;
    const d = Math.hypot(me.x - b.x, me.y - b.y) || 1, sees = clear(b, me), a = Math.atan2(me.y - b.y, me.x - b.x) + (sees ? Math.sin(G.time * 1.3 + b.turn) * 0.8 : b.turn > 3 ? 1.4 : -1.4); if (d > b.r + 90 || b.r === 13 || !sees) move(b, Math.cos(a) * b.speed * dt, Math.sin(a) * b.speed * dt);
    if ((b.next -= dt) < 0 && d < 330 && sees) { b.next = b.wait * (0.8 + Math.random() * 0.5); throwAt(b, me.x, me.y, false, 190); }
    if (d < b.r + me.r) hurt();
  }
  for (const o of balls) {
    o.x += o.vx * dt; o.y += o.vy * dt; o.age += dt; if (hitsWall(o.x, o.y, 5) || o.age > (o.mine ? 0.75 : 2.6)) { o.gone = true; continue; }
    if (o.mine) { const b = bots.find((k) => k.come <= 0 && Math.hypot(k.x - o.x, k.y - o.y) < k.r + 8); if (b) { o.gone = true; b.life--; b.hurt = 0.12; G.burst(o.x, o.y, "#fff", 4); if (b.life <= 0) { score += b.points; G.sound("good"); G.burst(b.x, b.y, b.color, 18); G.pop(b.x, b.y - 20, `+${b.points}`); if (Math.random() < 0.16) gifts.push({ x: b.x, y: b.y }); } } }
    else if (Math.hypot(me.x - o.x, me.y - o.y) < me.r + 3) { o.gone = true; hurt(); }
  }
  balls = balls.filter((o) => !o.gone); bots = bots.filter((b) => b.life > 0);
  gifts = gifts.filter((g) => { if (Math.hypot(g.x - me.x, g.y - me.y) > 34) return true; hearts = Math.min(6, hearts + 1); G.sound("good"); G.pop(g.x, g.y - 20, "♥", "#ff8fab"); return false; });
  look(Math.min(1, dt * 7)); G.hud(`${"♥".repeat(Math.max(0, hearts))}  Wave ${wave + 1} of ${WAVES.length}  Left ${bots.length}  Points ${score}`);
  if (hearts <= 0) return G.lose(`You got to wave ${wave + 1} with ${score} points.`, score);
  if (!bots.length && (rest += dt) > 1.2) { rest = 0; if (wave === WAVES.length - 1) G.win(`All the robots are out of battery. ${score + hearts} points.`, score + hearts); else newWave(); }
}
function hurt() { if (me.safe) return; me.safe = 1.1; hearts--; G.sound("hit"); G.shake(12); G.burst(me.x, me.y, "#ffd23f"); }
function sky(c) { c.fillStyle = "#1d3b3a"; c.fillRect(0, 0, G.W, G.H); }
function draw(c) {
  c.fillStyle = "#2f6b5c"; c.fillRect(0, 0, SIZE, SIZE); c.fillStyle = "#34755f"; for (let x = 0; x < SIZE; x += 86) for (let y = 0; y < SIZE; y += 86) if (((x + y) / 86) % 2 < 1) c.fillRect(x, y, 86, 86);
  c.strokeStyle = "#d9f7e8"; c.lineWidth = 8; c.strokeRect(-4, -4, SIZE + 8, SIZE + 8);
  for (const [x, y, w, h] of WALLS) { c.fillStyle = "#20463f"; c.fillRect(x + 4, y + 8, w, h); c.fillStyle = "#c98a4b"; c.fillRect(x, y, w, h); c.fillStyle = "#e6ad6a"; c.fillRect(x, y, w, 9); }
  for (const g of gifts) { c.fillStyle = "#ff8fab"; c.font = "30px system-ui"; c.textAlign = "center"; c.fillText("♥", g.x, g.y + 10 + Math.sin(G.time * 5) * 3); }
  for (const b of bots) {
    c.globalAlpha = b.come > 0 ? 0.35 : 1; c.fillStyle = "#0004"; c.beginPath(); c.ellipse(b.x, b.y + b.r, b.r, b.r * 0.35, 0, 0, 7); c.fill();
    c.fillStyle = b.hurt ? "#fff" : b.color; c.beginPath(); c.roundRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2, 6); c.fill(); c.fillStyle = "#14183a"; c.fillRect(b.x - b.r * 0.7, b.y - b.r * 0.5, b.r * 1.4, b.r * 0.6); c.fillStyle = "#7dffcf"; const e = Math.sign(me.x - b.x) * b.r * 0.15; c.fillRect(b.x - b.r * 0.45 + e, b.y - b.r * 0.35, b.r * 0.3, b.r * 0.3); c.fillRect(b.x + b.r * 0.15 + e, b.y - b.r * 0.35, b.r * 0.3, b.r * 0.3);
    if (b.full > 2) { c.fillStyle = "#14183a"; c.fillRect(b.x - b.r, b.y - b.r - 12, b.r * 2, 6); c.fillStyle = "#7dffcf"; c.fillRect(b.x - b.r, b.y - b.r - 12, (b.r * 2 * b.life) / b.full, 6); } c.globalAlpha = 1;
  }
  for (const o of balls) { c.fillStyle = o.mine ? "#fff" : "#ff3b6b"; c.beginPath(); c.arc(o.x, o.y, o.mine ? 6 : 8, 0, 7); c.fill(); if (!o.mine) { c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); } }
  if (me.safe && Math.floor(me.safe * 10) % 2) return;
  c.fillStyle = "#0004"; c.beginPath(); c.ellipse(me.x, me.y + 17, 17, 6, 0, 0, 7); c.fill(); c.fillStyle = "#4da3ff"; c.beginPath(); c.arc(me.x, me.y, me.r, 0, 7); c.fill(); c.fillStyle = "#ffe0bd"; c.beginPath(); c.arc(me.x, me.y - 3, 11, 0, 7); c.fill();
  c.fillStyle = "#fff"; c.beginPath(); c.arc(me.x + Math.cos(me.aim) * 21, me.y + Math.sin(me.aim) * 21, 6, 0, 7); c.fill();
}
const MOVES = { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], up: ["ArrowUp", "w"], down: ["ArrowDown", "s"] };
const G = Game({ at: () => wave + 1, slug: "battle", title: "Robot Yard", how: "Move all the time. You throw by yourself at the nearest robot. Get through four waves.", wide: 420, high: 460, keys: MOVES, stick: true, start, step, sky, draw });

// ---- for the robot that tries the game in the studio
const to = (x, y) => { const n = Math.hypot(x, y) || 1; x /= n; y /= n; return { keys: [...(x < -0.38 ? ["ArrowLeft"] : x > 0.38 ? ["ArrowRight"] : []), ...(y < -0.38 ? ["ArrowUp"] : y > 0.38 ? ["ArrowDown"] : [])], touch: G.thumb(x, y) }; };
const goes = (does, key, x, y) => ({ does, keys: [key], touch: G.thumb(x, y), ms: 200, then: (a, b) => (b.x - a.x) * x + (b.y - a.y) * y > 15 });
G.robot({
  see: () => ({ x: me.x, y: me.y, score }), seconds: 100,
  controls: [goes("goes left", "ArrowLeft", -1, 0), goes("goes right", "ArrowRight", 1, 0), goes("goes up", "ArrowUp", 0, -1), goes("goes down", "ArrowDown", 0, 1)],
  win() {   // try eight ways to go, and take the one where the least is near soon
    let best = null, least = 1e9; for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, x = me.x + Math.cos(a) * 60, y = me.y + Math.sin(a) * 60; let bad = hitsWall(x, y, 20) || x < 30 || y < 30 || x > SIZE - 30 || y > SIZE - 30 ? 9 : 0; bad += Math.hypot(x - SIZE / 2, y - SIZE / 2) / 400;
      for (const b of bots) { const d = Math.hypot(b.x - x, b.y - y); bad += d < 130 ? (130 - d) / 25 : 0; } const n = Math.min(...bots.map((b) => Math.hypot(b.x - x, b.y - y))); if (n > 230 && n < 1e6) bad += (n - 230) / 80; if (bots.length && !bots.some((b) => clear({ x, y }, b) && Math.hypot(b.x - x, b.y - y) < REACH)) bad += 1;
      for (const o of balls) if (!o.mine) for (const t of [0.12, 0.25, 0.4]) if (Math.hypot(o.x + o.vx * t - me.x - (x - me.x) * t * 3.3, o.y + o.vy * t - me.y - (y - me.y) * t * 3.3) < 34) bad += 4;
      if (bad < least) { least = bad; best = a; }
    }
    return to(Math.cos(best), Math.sin(best));
  },
  lose: () => { const b = [...bots].sort((p, q) => Math.hypot(p.x - me.x, p.y - me.y) - Math.hypot(q.x - me.x, q.y - me.y))[0]; if (!b) return {}; const d = Math.hypot(b.x - me.x, b.y - me.y); return d > 312 ? to(b.x - me.x, b.y - me.y) : d < 285 ? to(me.x - b.x, me.y - b.y) : {}; },   // near enough to be hit, too far to throw
});
