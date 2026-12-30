// A sports game: one-on-one soccer from the side. First to five goals. Change the numbers to make another sport of it.
const WIDE = 640, FLOOR = 330, GOAL = 128, GOALS = 5;   // the field, how high a goal is, how many goals win
const RUN = 235, JUMP = 520, FALL = 1300;
const OTHER = { run: 205, jump: 480, sleepy: 0.16 };   // how good the other player is; sleepy: how long until they look at the ball again
let me, bot, ball, mine, theirs, wait, said;

const player = (x, face, color) => ({ x, y: FLOOR, vx: 0, vy: 0, r: 26, face, color, kick: 0 });
function kickOff() { me = player(170, 1, "#4da3ff"); bot = player(470, -1, "#ff6b6b"); bot.next = 0; bot.go = 0; ball = { x: WIDE / 2, y: 130, vx: (Math.random() - 0.5) * 60, vy: 0, r: 14, spin: 0 }; wait = 0.7; }
function start() { mine = theirs = 0; said = 0; kickOff(); }
function run(p, go, jump, kick, speed, up, dt) {
  p.vx += (go * speed - p.vx) * Math.min(1, dt * 12); if (jump && p.y >= FLOOR) { p.vy = -up; if (p === me) G.sound("jump"); }
  p.vy += FALL * dt; p.x = Math.max(p.r, Math.min(WIDE - p.r, p.x + p.vx * dt)); p.y = Math.min(FLOOR, p.y + p.vy * dt); if (p.y === FLOOR) p.vy = 0;
  p.kick = Math.max(0, p.kick - dt); if (kick && p.kick <= 0) p.kick = 0.35;
  const dx = ball.x - p.x, dy = ball.y - (p.y - p.r), d = Math.hypot(dx, dy) || 1, near = p.r + ball.r;
  if (p.kick > 0.15 && d < near + 16 && dx * p.face > -8) { ball.vx = p.face * 470 + p.vx * 0.3; ball.vy = p.y < FLOOR ? 40 : -250; p.kick = 0.15; G.sound("hit"); G.burst(ball.x, ball.y, "#fff", 6); return; }
  if (d < near) { const nx = dx / d, ny = dy / d, v = (ball.vx - p.vx) * nx + (ball.vy - p.vy) * ny; ball.x = p.x + nx * near; ball.y = p.y - p.r + ny * near; if (v < 0) { ball.vx -= 1.75 * v * nx; ball.vy -= 1.75 * v * ny; ball.vy -= 60; G.sound("tick"); } }
}
function goal(who) { if (who === me) mine++; else theirs++; G.sound(who === me ? "good" : "hit"); G.shake(10); G.burst(ball.x, ball.y, "#ffd23f", 40); G.pop(WIDE / 2, 150, who === me ? "Goal!" : "They scored", "#fff"); kickOff(); wait = 1.2; }
function step(dt) {
  look(); G.hud(`You ${mine} : ${theirs} Red   First to ${GOALS}`);
  if (mine >= GOALS) return G.win(`${mine} : ${theirs}. What a match!`, 10 + mine - theirs); if (theirs >= GOALS) return G.lose(`${mine} : ${theirs}. Kick when the ball is right in front of you.`, mine);
  if ((wait -= dt) > 0) { run(me, G.held("right") - G.held("left"), G.held("jump"), false, RUN, JUMP, dt); me.x = Math.min(me.x, WIDE / 2 - 50); return; }   // the ball waits: you can already move, on your own side
  run(me, G.held("right") - G.held("left"), G.held("jump"), G.held("kick"), RUN, JUMP, dt);
  if ((bot.next -= dt) < 0) { bot.next = OTHER.sleepy * (0.7 + Math.random() * 0.8); const to = ball.x + ball.vx * 0.25 + 22; bot.go = Math.abs(to - bot.x) < 12 ? 0 : Math.sign(to - bot.x); bot.up = ball.y < bot.y - 80 && Math.abs(ball.x - bot.x) < 70; bot.wants = bot.x > ball.x && bot.x - ball.x < 60 && ball.y > bot.y - 75; }
  run(bot, bot.go, bot.up, bot.wants, OTHER.run, OTHER.jump, dt);
  ball.vy += 720 * dt; ball.vx *= 1 - 0.25 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.spin += (ball.vx / 14) * dt;
  if (ball.y > FLOOR - ball.r) { ball.y = FLOOR - ball.r; ball.vy = ball.vy > 60 ? -ball.vy * 0.68 : 0; ball.vx *= 0.985; } if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
  if (ball.y > FLOOR - GOAL + 6) { if (ball.x < 14) return goal(bot); if (ball.x > WIDE - 14) return goal(me); }
  else if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx) * 0.8 + 40; } else if (ball.x > WIDE - ball.r) { ball.x = WIDE - ball.r; ball.vx = -Math.abs(ball.vx) * 0.8 - 40; }
  if (ball.y > FLOOR - GOAL - 12 && ball.y < FLOOR - GOAL + 6 && (ball.x < 40 || ball.x > WIDE - 40)) ball.vy = -Math.abs(ball.vy) - 30;   // it bounces off the top of a goal
}
const look = () => { G.cam.x = G.W >= WIDE ? (WIDE - G.W) / 2 : Math.max(-10, Math.min(WIDE + 10 - G.W, me.x * 0.4 + ball.x * 0.6 - G.W / 2)); G.cam.y = FLOOR - G.H * 0.68; };
function sky(c) { const g = c.createLinearGradient(0, 0, 0, G.H); g.addColorStop(0, "#1c2a6b"); g.addColorStop(1, "#5a78d8"); c.fillStyle = g; c.fillRect(0, 0, G.W, G.H); }
function draw(c) {
  look(); for (let r = 0; r < 4; r++) for (let x = -20 * 17; x < WIDE + 340; x += 34) { c.fillStyle = ["#ffd23f", "#ff8fab", "#7dffcf", "#a9c4ff"][(x / 17 + r * 3) & 3]; c.globalAlpha = 0.45; c.beginPath(); c.arc(x + (r % 2) * 17, FLOOR - 190 + r * 30 + Math.sin(G.time * 5 + x + r) * (wait > 0 ? 7 : 2), 11, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = "#2f8f4a"; c.fillRect(-900, FLOOR - 40, WIDE + 1800, 900); c.fillStyle = "#379c54"; c.fillRect(-900, FLOOR, WIDE + 1800, 900); c.fillStyle = "#fff"; c.fillRect(0, FLOOR, WIDE, 4); c.fillRect(WIDE / 2 - 2, FLOOR - 40, 4, 40);
  for (const s of [0, 1]) { const x = s ? WIDE - 40 : 0; c.strokeStyle = "#ffffff66"; c.lineWidth = 1.5; for (let i = 0; i <= 40; i += 10) { c.beginPath(); c.moveTo(x + i, FLOOR - GOAL); c.lineTo(x + i, FLOOR); c.stroke(); } for (let i = 0; i <= GOAL; i += 12) { c.beginPath(); c.moveTo(x, FLOOR - i); c.lineTo(x + 40, FLOOR - i); c.stroke(); } c.fillStyle = "#fff"; c.fillRect(x - 3, FLOOR - GOAL - 6, 46, 7); c.fillRect(s ? x - 3 : x + 37, FLOOR - GOAL, 6, GOAL); }
  for (const p of [me, bot]) {
    const y = p.y - p.r, foot = p.kick > 0.15 ? 20 : Math.sin(G.time * 20) * (Math.abs(p.vx) > 30 ? 6 : 0); c.fillStyle = "#0003"; c.beginPath(); c.ellipse(p.x, FLOOR + 3, 24, 6, 0, 0, 7); c.fill();
    c.fillStyle = "#14183a"; c.beginPath(); c.ellipse(p.x + p.face * (8 + foot), p.y - 5, 13, 7, 0, 0, 7); c.fill(); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, y, p.r, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(p.x + p.face * 11, y - 6, 8, 0, 7); c.fill(); c.fillStyle = "#14183a"; c.beginPath(); c.arc(p.x + p.face * 14, y - 5, 4, 0, 7); c.fill();
    if (p === me) { c.fillStyle = "#fff"; c.beginPath(); c.moveTo(p.x - 8, y - 46); c.lineTo(p.x + 8, y - 46); c.lineTo(p.x, y - 35); c.fill(); }
  }
  c.save(); c.translate(ball.x, ball.y); c.rotate(ball.spin); c.fillStyle = "#fff"; c.beginPath(); c.arc(0, 0, ball.r, 0, 7); c.fill(); c.fillStyle = "#14183a"; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i * 1.257) * 9, Math.sin(i * 1.257) * 9, 3, 0, 7); c.fill(); } c.restore();
}
const G = Game({
  slug: "sports", title: "Big Head Soccer", how: "Run to the ball and kick it into the goal on the right. First to five.", wide: 480, high: 420,
  keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], jump: ["ArrowUp", "w"], kick: [" ", "x"] }, buttons: [["left", "◀"], ["right", "▶"], ["jump", "Jump"], ["kick", "Kick"]],
  start, step, sky, draw,
});

// ---- for the robot that tries the game in the studio
const press = (...names) => ({ keys: names.map((n) => ({ left: "ArrowLeft", right: "ArrowRight", jump: "ArrowUp", kick: " " })[n]), touch: names.map((n) => ({ on: "#b-" + n })) });
G.robot({
  see: () => ({ x: me.x, up: -me.y, kick: me.kick, mine, theirs, score: mine }), seconds: 100,
  controls: [
    { does: "runs left", ...press("left"), then: (a, b) => b.x < a.x - 15 }, { does: "runs right", ...press("right"), then: (a, b) => b.x > a.x + 15 },
    { does: "jumps", ...press("jump"), ms: 150, then: (a, b) => b.up > a.up + 20 }, { does: "kicks", ...press("kick"), ms: 120, then: (a, b) => b.kick > a.kick },
  ],
  win: () => { const to = ball.x + ball.vx * 0.15 - 30, out = []; if (to < me.x - 8) out.push("left"); else if (to > me.x + 8) out.push("right"); if (ball.x > me.x - 5 && ball.x - me.x < 58 && ball.y > me.y - 80) out.push("kick"); else if (ball.y < me.y - 80 && Math.abs(ball.x - me.x) < 70) out.push("jump"); return press(...out); },
  lose: () => press("left"),
});
