// A quiz: change QUESTIONS to make it about anything you know a lot about. The right answer comes first; the game mixes them.
const QUESTIONS = [
  ["Which animal is the tallest?", "Giraffe", "Elephant", "Camel", "Horse"],
  ["How many legs does a spider have?", "8", "6", "10", "4"],
  ["What does a caterpillar turn into?", "A butterfly or a moth", "A beetle", "A worm", "A dragonfly"],
  ["Which land animal runs the fastest?", "Cheetah", "Lion", "Horse", "Rabbit"],
  ["Which of these birds cannot fly?", "Penguin", "Owl", "Duck", "Eagle"],
  ["How many hearts does an octopus have?", "3", "1", "2", "8"],
  ["What do giant pandas eat most?", "Bamboo", "Fish", "Berries", "Grass"],
  ["What is the biggest animal there is?", "Blue whale", "Elephant", "Giant squid", "Whale shark"],
  ["What is a baby kangaroo called?", "A joey", "A cub", "A kit", "A calf"],
  ["Which of these sleeps hanging upside down?", "Bat", "Sloth bear", "Owl", "Squirrel"],
  ["Which of these is a mammal?", "Dolphin", "Shark", "Octopus", "Penguin"],
  ["What does a frog start its life as?", "A tadpole", "A chick", "A caterpillar", "A minnow"],
];
const ROUND = 8, HEARTS = 3, TIME = 12;   // questions in a round, how many mistakes, and seconds for each
let list, now, order, hearts, right, left, pause, streak, score, answers;

const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function start() { list = mix(QUESTIONS).slice(0, ROUND); now = -1; hearts = HEARTS; right = streak = score = 0; next(); }
function next() {
  if (hearts <= 0) return G.lose(`You got ${right} right. The question was: ${list[now][0]} ${list[now][1]}.`, score); if (now === ROUND - 1) return G.win(`${right} of ${ROUND} right, ${score} points!`, score);
  now++; left = TIME; pause = 0; order = mix([1, 2, 3, 4]); question.textContent = list[now][0]; answers.forEach((b, i) => { b.textContent = list[now][order[i]]; b.style.background = "#ffd23f"; b.disabled = false; });
}
function answer(i) {   // -1: the time was up
  if (G.state !== "play" || pause) return; const good = order.indexOf(1); pause = good === i ? 0.8 : 1.8; answers.forEach((b) => { b.disabled = true; }); const r = answers[good].getBoundingClientRect(), x = (r.x + r.width / 2) / G.scale, y = r.y / G.scale;
  answers[good].style.background = "#6fdc6f"; answers[good].textContent = "✓ " + answers[good].textContent;
  if (good === i) { right++; streak++; const points = 10 + Math.ceil(left) + (streak > 2 ? 5 : 0); score += points; G.sound("good"); G.burst(x, y, "#6fdc6f", 30); G.pop(x, y - 10, streak > 2 ? `+${points}  ${streak} in a row!` : `+${points}`, "#fff"); }
  else { hearts--; streak = 0; if (i >= 0) { answers[i].style.background = "#ff8a8a"; answers[i].textContent = "✗ " + answers[i].textContent; } G.sound("hit"); G.shake(8); }
}
function step(dt) {
  if (pause) { pause -= dt; if (pause <= 0) next(); } else { const was = left; left -= dt; if (left < 4 && Math.floor(left) !== Math.floor(was)) G.sound("tick"); if (left <= 0) answer(-1); }
  G.hud(`${"♥".repeat(Math.max(0, hearts))}  Question ${now + 1} of ${ROUND}  Points ${score}`);
}
function sky(c) {
  const g = c.createLinearGradient(0, 0, G.W, G.H); g.addColorStop(0, "#26306e"); g.addColorStop(1, "#6a3b8f"); c.fillStyle = g; c.fillRect(0, 0, G.W, G.H); c.fillStyle = "#ffffff12"; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc((i * 89 + Math.sin(G.time * 0.5 + i) * 20) % G.W, (i * 137 + 900 - G.time * 14) % (G.H + 60) - 30, 14 + (i % 4) * 9, 0, 7); c.fill(); }
  const w = Math.min(520, G.W - 40), x = (G.W - w) / 2; c.fillStyle = "#14183a"; c.fillRect(x, 78, w, 14); c.fillStyle = left < 4 ? "#ff8a8a" : "#7dffcf"; c.fillRect(x, 78, (w * Math.max(0, left)) / TIME, 14);
}
const MOVES = { a1: ["1"], a2: ["2"], a3: ["3"], a4: ["4"] };
const box = document.createElement("div"), question = document.createElement("h2"), grid = document.createElement("div");
box.style.cssText = "position:fixed;z-index:1;inset:110px 20px 20px;display:grid;align-content:center;justify-items:center;gap:22px;text-align:center"; question.style.cssText = "margin:0;max-width:20em;font-size:clamp(24px,5vw,34px)"; grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px;width:min(560px,100%)";
answers = [0, 1, 2, 3].map((i) => { const b = document.createElement("button"); b.id = "a" + (i + 1); b.style.cssText = "min-height:70px;padding:8px 14px;font-size:20px;color:#14183a;opacity:1"; b.onclick = () => { answer(i); b.blur(); }; grid.append(b); return b; }); box.append(question, grid); document.body.append(box);
const G = Game({ at: () => now + 1, slug: "quiz", title: "Animal Quiz", how: "Eight questions about animals. Three mistakes and it is over. Quick answers get more points.", wide: 400, high: 500, keys: MOVES, key: (name) => answer(Number(name[1]) - 1), start, step, sky });
setInterval(() => { box.hidden = G.state !== "play"; }, 60);

// ---- for the robot that tries the game in the studio
let turn = 0; const press = (good) => { if (turn++ % 2 || pause) return {}; const i = order.findIndex((n) => (n === 1) === good); return { keys: [String(i + 1)], touch: { on: "#a" + (i + 1) } }; };
G.robot({ see: () => ({ now, right, hearts, score, paused: pause ? 1 : 0 }), seconds: 60, controls: [{ does: "picks an answer", keys: ["1"], touch: { on: "#a1" }, tap: true, then: (a, b) => !a.paused && (b.right !== a.right || b.hearts !== a.hearts) }], win: () => press(true), lose: () => press(false) });
