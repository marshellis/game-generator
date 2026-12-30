// A racing game: eight cars, one road. Finish in the first three. Change ROAD to make your own track.
const ROAD = [   // [how long, how much it bends (left is minus), how much it climbs]
  [60, 0, 0], [70, 2, 20], [50, 0, -15], [80, -3, 0], [40, 0, 30], [70, 3, -30], [60, -2, 15], [40, 0, 0], [90, 4, 0], [50, -4, 10], [70, 0, -10], [80, -3, 20], [70, 2, -20], [70, 0, 0],
];
const TOP = 62, SEG = 1, ROADW = 2.1, SEE = 90;   // how fast you can go, and how far you see
const COLORS = ["#ff4d4d", "#4da3ff", "#ffd23f", "#8cff66", "#ff8a1f", "#d07cff", "#4dffea"];
let road, length, me, cars, finished;

function build() {
  road = []; let y = 0; for (const [n, bend, climb] of ROAD) for (let i = 0; i < n; i++) { const ease = Math.sin((i / n) * Math.PI); y += (climb / n) * ease * 0.5; road.push({ bend: bend * ease, y, side: Math.random() < 0.22 ? (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random()) : 0 }); }
  length = road.length * 2.6; for (let i = 0; i < SEE + 5; i++) road.push({ bend: 0, y, side: 0 });
}
const piece = (z) => road[Math.max(0, Math.min(road.length - 1, Math.floor(z / 2.6)))], height = (z) => { const i = z / 2.6, a = road[Math.max(0, Math.min(road.length - 1, Math.floor(i)))], b = road[Math.max(0, Math.min(road.length - 1, Math.floor(i) + 1))]; return a.y + (b.y - a.y) * (i - Math.floor(i)); };
function start() {
  build(); me = { x: 0.35, z: 0, v: 0, lean: 0 }; finished = 0;
  cars = COLORS.map((color, i) => ({ color, x: i % 2 ? 0.45 : -0.45, z: 8 + i * 5, v: 0, top: 43 + i * 1.6, want: i % 2 ? 0.45 : -0.45, turn: i }));
}
const place = () => 1 + finished + cars.filter((k) => !k.done && k.z > me.z).length;
function step(dt) {
  const go = G.held("right") - G.held("left"), off = Math.abs(me.x) > 1, fast = me.v / TOP;
  me.v += (G.held("brake") ? -60 : off && me.v > 22 ? -45 : (TOP - me.v) * 0.55) * dt; me.v = Math.max(0, me.v);
  me.x = Math.max(-1.9, Math.min(1.9, me.x + (go * 1.9 * Math.min(1, fast * 2) - piece(me.z).bend * 0.33 * fast * fast) * dt)); me.lean += (go - me.lean) * dt * 8;
  me.z += me.v * dt; if (off && me.v > 10 && Math.random() < dt * 12) G.shake(3);
  for (const k of cars) {
    if (k.done) continue;
    k.v += (k.top - k.v) * dt * 0.7; k.z += k.v * dt; if ((k.turn -= dt) < 0) { k.turn = 2 + Math.random() * 3; k.want = Math.random() * 1.3 - 0.65; } k.x += (k.want - k.x) * dt * 0.8;
    if (Math.abs(k.z - me.z) < 3.4 && Math.abs(k.x - me.x) < 0.42) { const behind = me.z < k.z; if (behind) { me.v = Math.min(me.v, k.v * 0.75); me.z = k.z - 3.4; } else k.v *= 0.7; G.sound("hit"); G.shake(8); }
    if (k.z > length) { k.done = true; finished++; }
  }
  if (Math.floor(G.time * 9) !== Math.floor((G.time - dt) * 9)) G.tone(60 + me.v * 1.6, 55 + me.v * 1.5, 0.1, "sawtooth", 0, 0.018);
  const n = place(); if (n !== me.place && me.place) { G.sound(n < me.place ? "good" : "tick"); if (n < me.place) G.pop(G.W / 2, G.H * 0.4, `${n}.`, "#ffd23f"); } me.place = n;
  G.hud(`Place ${n} of 8   ${Math.round(me.v * 3)} km/h   ${Math.max(0, Math.round(((length - me.z) / length) * 100))}% to go`);
  if (finished >= 3) return G.lose("Three cars were faster. Stay on the road in the bends!", 0);
  if (me.z >= length) G.win(`You came in at place ${n} of 8, in ${G.time.toFixed(1)} seconds.`, Math.max(1, Math.round(2000 - G.time * 10)));
}
function car(c, x, y, s, color, lean = 0) {   // seen from behind; s: how big one unit is
  c.save(); c.translate(x, y); c.rotate(lean * 0.06); c.fillStyle = "#0008"; c.beginPath(); c.ellipse(0, 0, s * 0.62, s * 0.1, 0, 0, 7); c.fill();
  c.fillStyle = "#101a47"; c.fillRect(-s * 0.55, -s * 0.26, s * 0.22, s * 0.26); c.fillRect(s * 0.33, -s * 0.26, s * 0.22, s * 0.26);
  c.fillStyle = color; c.beginPath(); c.roundRect(-s * 0.5, -s * 0.46, s, s * 0.34, s * 0.08); c.fill(); c.beginPath(); c.moveTo(-s * 0.36, -s * 0.44); c.lineTo(-s * 0.26, -s * 0.74); c.lineTo(s * 0.26, -s * 0.74); c.lineTo(s * 0.36, -s * 0.44); c.fill();
  c.fillStyle = "#bfe8ff"; c.fillRect(-s * 0.23, -s * 0.68, s * 0.46, s * 0.2); c.fillStyle = "#fff6"; c.fillRect(-s * 0.5, -s * 0.36, s, s * 0.05); c.fillStyle = "#ff2b2b"; c.fillRect(-s * 0.45, -s * 0.32, s * 0.16, s * 0.09); c.fillRect(s * 0.29, -s * 0.32, s * 0.16, s * 0.09); c.restore();
}
function sky(c) {
  const far = G.H * 0.42, g = c.createLinearGradient(0, 0, 0, far + 60); g.addColorStop(0, "#2a2f7a"); g.addColorStop(0.6, "#ff7a8a"); g.addColorStop(1, "#ffd9a0"); c.fillStyle = g; c.fillRect(0, 0, G.W, G.H);
  c.fillStyle = "#fff3b0"; c.beginPath(); c.arc(G.W * 0.7, far - 50, 34, 0, 7); c.fill();
  const wide = G.W, D = 0.9, eye = height(me.z) + 1.9, first = Math.floor(me.z / 2.6), rows = []; let x = 0, dx = 0;
  for (let i = 0; i < SEE; i++) {   // from here to far away: where the road is on the screen
    const p = road[Math.min(road.length - 1, first + i)], z = (first + i + 1) * 2.6 - me.z + 1.4, s = (D / z) * wide; dx += p.bend * 0.0095; x += dx;
    rows.push({ i: first + i, p, s, x: G.W / 2 + (x - me.x * ROADW) * s, y: far + (eye - p.y) * s });
  }
  let clip = G.H + 2; const seen = []; let near = { ...rows[0], y: G.H + 40 };
  c.fillStyle = "#3f8f4f"; c.fillRect(0, far + 40, G.W, G.H);
  for (const r of rows) {
    r.clip = clip; seen.push(r);
    if (r.y < clip) {
      const light = Math.floor(r.i / 3) % 2, quad = (w1, w2, color) => { c.fillStyle = color; c.beginPath(); c.moveTo(near.x - w1 * near.s, near.y + 1); c.lineTo(near.x + w1 * near.s, near.y + 1); c.lineTo(r.x + w2 * r.s, r.y - 1); c.lineTo(r.x - w2 * r.s, r.y - 1); c.fill(); };
      c.fillStyle = light ? "#4a9e58" : "#3f8f4f"; c.fillRect(0, r.y - 1, G.W, near.y - r.y + 2);
      quad(ROADW * 1.12, ROADW * 1.12, light ? "#fff" : "#e23b3b"); quad(ROADW, ROADW, r.p === piece(length) || Math.abs(r.i * 2.6 - length) < 4 ? "#fff" : light ? "#4b4f63" : "#454a5e"); if (light) quad(0.05, 0.05, "#fff");
      clip = r.y;
    }
    near = r;
  }
  for (let i = seen.length - 1; i > 0; i--) {   // far things first
    const r = seen[i], b = seen[i - 1];
    if (r.p.side) { const px = r.x + r.p.side * ROADW * r.s, h = 3.2 * r.s; if (r.y < r.clip + 6) { c.fillStyle = "#6b4226"; c.fillRect(px - h * 0.05, r.y - h * 0.4, h * 0.1, h * 0.4); c.fillStyle = "#1f6b45"; c.beginPath(); c.moveTo(px - h * 0.32, r.y - h * 0.3); c.lineTo(px, r.y - h * 1.1); c.lineTo(px + h * 0.32, r.y - h * 0.3); c.fill(); } }
    for (const k of cars) if (!k.done && Math.floor(k.z / 2.6) === b.i) car(c, b.x + k.x * ROADW * b.s, b.y, 1.5 * b.s, k.color);
  }
  car(c, G.W / 2, G.H * 0.8 + Math.sin(G.time * 40) * Math.min(1, me.v / 40), Math.min(120, G.W * 0.27), "#fff", me.lean);
}
const G = Game({
  slug: "racer", title: "Sunset Sprint", how: "Steer through the bends and finish in the first three. Off the road you are slow.", wide: 420, high: 420,
  keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], brake: ["ArrowDown", "s", " "] }, buttons: [["left", "◀"], ["right", "▶"], ["brake", "Brake"]],
  start, step, sky,
});

// ---- for the robot that tries the game in the studio
const steer = (to) => (Math.abs(to - me.x) < 0.07 ? {} : to < me.x ? { keys: ["ArrowLeft"], touch: { on: "#b-left" } } : { keys: ["ArrowRight"], touch: { on: "#b-right" } });
G.robot({
  see: () => ({ x: me.x, speed: me.v }), seconds: 70,
  controls: [
    { does: "steers left", keys: ["ArrowLeft"], touch: { on: "#b-left" }, ms: 500, then: (a, b) => b.x < a.x - 0.15 },
    { does: "steers right", keys: ["ArrowRight"], touch: { on: "#b-right" }, ms: 500, then: (a, b) => b.x > a.x + 0.15 },
    { does: "brakes", keys: ["ArrowDown"], touch: { on: "#b-brake" }, ms: 500, then: (a, b) => b.speed < a.speed - 5 },
  ],
  win: () => { const ahead = cars.filter((k) => !k.done && k.z > me.z - 3 && k.z - me.z < 26); let to = 0, most = -9; for (let x = -0.8; x <= 0.8; x += 0.2) { const room = Math.min(0.8, ...ahead.map((k) => Math.abs(k.x - x))) - Math.abs(x - me.x) * 0.15 - Math.abs(x) * 0.1; if (room > most) { most = room; to = x; } } return steer(to); },
  lose: () => steer(1.7),
});
