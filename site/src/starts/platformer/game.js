// A platform game: run, jump on things, reach the flag. Change LEVELS to make your own worlds.
//   # ground   = a ledge   o coin   ^ spikes   m a walker (jump on it)   P you start here   F the flag
const LEVELS = [[
  "                                                              ",
  "                                                              ",
  "                    ooo                                       ",
  "                    ===              o                        ",
  "                ==       ==         o o      o o              ",
  "           oo                                                 ",
  " P   o o       #     m        ^           m        ^^      F  ",
  "###################################  #########################",
  "###################################  #########################",
], [
  "                                                                      ",
  "                            ooo                                       ",
  "                            ===                  ooo                  ",
  "                                                 ===                  ",
  "         o             ===        ===        ==       ==              ",
  "        o o                                                 o         ",
  " P            ^     #   m            m    ^^            #    ^   m  F ",
  "########  ##################   ###############  ######################",
  "########  ##################   ###############  ######################",
], [
  "                                                                            ",
  "                                                                            ",
  "                  ooooo                          ooo                        ",
  "                  =====                          ===                        ",
  "      o       ==         ==     o  o         ==       ==       o o          ",
  "     o o                                                      o   o         ",
  " P    ^   ^        m  ^                m   ^           m  ^          ^    F ",
  "##############  ############  ###  ##############  ############  ###########",
  "##############  ############  ###  ##############  ############  ###########",
]];
const T = 40, RUN = 240, JUMP = 640, FALL = 1750;   // a tile, and how fast you run, jump and fall
let level = 0, map = [], me, walkers, coins, flag, hearts, score, safe;

const at = (x, y) => map[Math.floor(y / T)]?.[Math.floor(x / T)] ?? " ", solid = (x, y) => "#=".includes(at(x, y));
function load(n) {
  level = n; map = LEVELS[n].map((row) => [...row]); walkers = []; coins = [];
  map.forEach((row, r) => row.forEach((k, i) => {
    const x = i * T + T / 2, y = r * T + T;
    if (k === "P") me = { x, y, vx: 0, vy: 0, face: 1, air: 0 }; if (k === "F") flag = { x, y };
    if (k === "m") walkers.push({ x, y, v: -60 }); if (k === "o") coins.push({ x, y: y - T / 2 });
    if ("PFmo".includes(k)) row[i] = " ";
  }));
  safe = me.x; G.cam.x = 0;
}
function hurt() {
  hearts--; G.sound("hit"); G.shake(10); G.burst(me.x, me.y - 20, "#ff6b6b");
  if (hearts <= 0) return G.lose(`You got to world ${level + 1} with ${score} points.`, score);
  me.x = safe; me.y = 0; me.vx = me.vy = 0; me.air = 1; me.blink = 1.5;   // back to the last safe place, and nothing hurts for a moment
}
function step(dt) {
  const go = G.held("right") - G.held("left"); if (go) me.face = go;
  me.vx += (go * RUN - me.vx) * Math.min(1, dt * 14); me.blink = Math.max(0, (me.blink || 0) - dt);
  const side = me.x + me.vx * dt, edge = side + Math.sign(me.vx) * 13; if (side > 14 && !solid(edge, me.y - 4) && !solid(edge, me.y - 32)) me.x = side; else me.vx = 0;
  // A jump still counts just after the edge, and letting go early makes it lower.
  me.air += dt; if (G.held("jump") && me.air < 0.09 && me.vy >= 0) { me.vy = -JUMP; me.air = 1; G.sound("jump"); }
  if (!G.held("jump") && me.vy < -260) me.vy = -260;
  me.vy = Math.min(900, me.vy + FALL * dt); const next = me.y + me.vy * dt, feet = (y) => solid(me.x - 10, y) || solid(me.x + 10, y);
  if (me.vy > 0 && feet(next)) { me.y = Math.floor(next / T) * T; me.vy = 0; me.air = 0; if (!me.blink && at(me.x, me.y - 5) !== "^" && at(me.x + 60, me.y + 5) === "#" && at(me.x - 60, me.y + 5) === "#") safe = me.x; }
  else if (me.vy < 0 && feet(next - 34)) me.vy = 0; else me.y = next;

  if (me.y > map.length * T + 80) return hurt();
  if (!me.blink && at(me.x, me.y - 6) === "^") return hurt();
  for (const w of walkers) {
    const nx = w.x + w.v * dt; if (solid(nx + Math.sign(w.v) * 16, w.y - 6) || !solid(nx + Math.sign(w.v) * 16, w.y + 6) || at(nx + Math.sign(w.v) * 16, w.y - 6) === "^") w.v = -w.v; else w.x = nx;
    if (Math.abs(w.x - me.x) > 27 || Math.abs(w.y - me.y) > 30) continue;
    if (me.vy > 0 && me.y < w.y - 4) { w.gone = true; me.vy = -420; score += 5; G.sound("good"); G.pop(w.x, w.y - 40, "+5"); G.burst(w.x, w.y - 15, "#b07cff"); } else if (!me.blink) return hurt();
  }
  walkers = walkers.filter((w) => !w.gone);
  coins = coins.filter((o) => { if (Math.hypot(o.x - me.x, o.y - me.y + 18) > 30) return true; score++; G.sound("good"); G.pop(o.x, o.y - 10, "+1", "#ffd23f"); return false; });
  if (Math.abs(flag.x - me.x) < 20 && me.y > flag.y - 90) {
    score += 10; if (level === LEVELS.length - 1) return G.win(`You touched every flag with ${score} points.`, score);
    G.sound("win"); load(level + 1);
  }
  const want = Math.max(0, Math.min(map[0].length * T - G.W, me.x - G.W * 0.38)); G.cam.x += (want - G.cam.x) * Math.min(1, dt * 8); G.cam.y = map.length * T - G.H * 0.78;
  G.hud(`${"♥".repeat(hearts)}  World ${level + 1}  Points ${score}`);
}
function sky(c) {
  const g = c.createLinearGradient(0, 0, 0, G.H); g.addColorStop(0, "#5cc8ff"); g.addColorStop(1, "#d8f5ff"); c.fillStyle = g; c.fillRect(0, 0, G.W, G.H);
  for (const [far, h, color] of [[0.2, 150, "#a5dcc0"], [0.45, 95, "#7cc99a"]]) { c.fillStyle = color; c.beginPath(); for (let i = -1; i < G.W / 260 + 2; i++) { const x = i * 260 - ((G.cam.x * far) % 260); c.moveTo(x, G.H); c.quadraticCurveTo(x + 150, G.H * 0.78 - h * 2, x + 300, G.H); } c.fill(); }
}
function draw(c) {
  const from = Math.max(0, Math.floor(G.cam.x / T)), to = Math.min(map[0].length, from + Math.ceil(G.W / T) + 2);
  for (let r = 0; r < map.length; r++) for (let i = from; i < to; i++) {
    const k = map[r][i], x = i * T, y = r * T;
    if (k === "#") { const top = map[r - 1]?.[i] !== "#"; c.fillStyle = "#8a5a3c"; c.fillRect(x, y, T + 1, r === map.length - 1 ? 600 : T + 1); if (top) { c.fillStyle = "#3fae5a"; c.fillRect(x, y, T + 1, 11); } }
    if (k === "=") { c.fillStyle = "#c98a4b"; c.fillRect(x, y, T + 1, 16); c.fillStyle = "#e6ad6a"; c.fillRect(x, y, T + 1, 5); c.fillStyle = "#8a5a3c"; c.fillRect(x + 4, y + 16, T - 8, 6); }
    if (k === "^") { c.fillStyle = "#c93a3a"; c.beginPath(); for (let s = 0; s < 3; s++) { c.moveTo(x + s * 13, y + T); c.lineTo(x + s * 13 + 7, y + 16); c.lineTo(x + s * 13 + 14, y + T); } c.fill(); }
  }
  for (const o of coins) { const w = Math.abs(Math.cos(G.time * 3 + o.x)) * 10 + 2; c.fillStyle = "#c98a00"; c.beginPath(); c.ellipse(o.x, o.y, w + 2, 13, 0, 0, 7); c.fill(); c.fillStyle = "#ffd23f"; c.beginPath(); c.ellipse(o.x, o.y, w, 10, 0, 0, 7); c.fill(); }
  c.fillStyle = "#fff"; c.fillRect(flag.x - 3, flag.y - 110, 6, 110); c.fillStyle = "#ff4d8d"; c.beginPath(); c.moveTo(flag.x + 3, flag.y - 108); c.lineTo(flag.x + 52 + Math.sin(G.time * 6) * 4, flag.y - 90); c.lineTo(flag.x + 3, flag.y - 72); c.fill();
  for (const w of walkers) { c.fillStyle = "#7a45d6"; c.beginPath(); c.arc(w.x, w.y - 16, 17, Math.PI, 0); c.lineTo(w.x + 17, w.y); c.lineTo(w.x - 17, w.y); c.fill(); c.fillStyle = "#fff"; c.fillRect(w.x - 10, w.y - 22, 7, 8); c.fillRect(w.x + 3, w.y - 22, 7, 8); c.fillStyle = "#14183a"; const d = w.v > 0 ? 3 : 0; c.fillRect(w.x - 10 + d, w.y - 19, 4, 4); c.fillRect(w.x + 3 + d, w.y - 19, 4, 4); }
  if (me.blink && Math.floor(me.blink * 6) % 2) return;
  const run = me.air < 0.1 && Math.abs(me.vx) > 30 ? Math.sin(G.time * 22) * 6 : 0;
  c.fillStyle = "#14183a"; c.fillRect(me.x - 9 + run, me.y - 8, 8, 8); c.fillRect(me.x + 2 - run, me.y - 8, 8, 8);
  c.fillStyle = "#ff8a1f"; c.beginPath(); c.roundRect(me.x - 14, me.y - 36, 28, 30, 9); c.fill(); c.fillStyle = "#fff"; c.fillRect(me.x - 4 + me.face * 5, me.y - 30, 9, 10); c.fillStyle = "#14183a"; c.fillRect(me.x - 1 + me.face * 7, me.y - 27, 4, 5);
}
const G = Game({
  at: () => level + 1,
  slug: "platformer", title: "Hop to the Flag", how: "Run and jump to the flag. Jump on the purple walkers. Mind the spikes.", wide: 460, high: 420,
  keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], jump: ["ArrowUp", "w", " "] }, buttons: [["left", "◀"], ["right", "▶"], ["jump", "Jump"]],
  start() { hearts = 3; score = 0; load(0); }, step, sky, draw,
});

// ---- for the robot that tries the game in the studio
/** How long it goes well to run right, with a jump now or without. */
function future(jump) {
  let x = me.x, y = me.y, vy = jump ? -JUMP : me.vy, t = 0; const w = walkers.map((k) => ({ x: k.x, y: k.y, v: k.v }));
  for (; t < 0.95; t += 0.02) {
    if (!solid(x + 18, y - 4) && !solid(x + 18, y - 32)) x += RUN * 0.02; else if (!jump && t < 0.1) return 0; vy += FALL * 0.02; const ny = y + vy * 0.02, land = vy > 0 && (solid(x - 10, ny) || solid(x + 10, ny));
    if (land) { y = Math.floor(ny / T) * T; vy = 0; } else if (vy < 0 && solid(x, ny - 34)) vy = 0; else y = ny;
    if (at(x, y - 6) === "^" || y > map.length * T + 30) return t; for (const k of w) { k.x += k.v * 0.02; if (Math.abs(k.x - x) < 30 && Math.abs(k.y - y) < 32 && !(vy > 0 && y < k.y - 6)) return t; } if (land && jump && t > 0.1) return 1;
  }
  return 1;
}
G.robot({
  see: () => ({ x: me.x, up: -me.y, score }), seconds: 100,
  controls: [
    { does: "runs right", keys: ["ArrowRight"], touch: { on: "#b-right" }, then: (a, b) => b.x > a.x + 20 },
    { does: "runs left", keys: ["ArrowLeft"], touch: { on: "#b-left" }, ms: 150, then: (a, b) => b.x < a.x - 5 },
    { does: "jumps", keys: [" "], touch: { on: "#b-jump" }, ms: 200, then: (a, b) => b.up > a.up + 20 },
  ],
  win: () => {
    const press = (go, jump) => ({ keys: [...(go ? [go > 0 ? "ArrowRight" : "ArrowLeft"] : []), ...(jump ? [" "] : [])], touch: [...(go ? [{ on: go > 0 ? "#b-right" : "#b-left" }] : []), ...(jump ? [{ on: "#b-jump" }] : [])] });
    if (me.air > 0.05) return press(1, me.vy < 0); const run = future(false), up = future(true); return up === 1 && run < 0.35 ? press(1, true) : run > 0.25 ? press(1) : press(me.x > safe - 90 ? -1 : 0);   // jump late, and step back when nothing is good
  },
  lose: () => (solid(me.x + 20, me.y - 6) ? { keys: ["ArrowRight", " "], touch: [{ on: "#b-right" }, { on: "#b-jump" }] } : { keys: ["ArrowRight"], touch: { on: "#b-right" } }),
});
