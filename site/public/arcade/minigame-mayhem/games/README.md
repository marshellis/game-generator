# Minigame Mayhem — writing a minigame

Each file in this folder registers minigames with `MM.register({...})`. The engine (`../engine.js`) owns
everything around the minigame: wheel, intro card, 3-2-1 countdown, HUD (timer + player chips), FINISH banner,
results, party scoring, effects, sound and input. A minigame only simulates and draws its own round.

The canvas is a fixed **1280 × 720** logical space (`MM.W`, `MM.H`). The HUD covers the top ~75 px: keep
important things below y ≈ 90 (`g.arena` = `{x:40, y:96, w:1200, h:584}` is a good play area).

## The definition

```js
MM.register({
  id: 'sumo-smash',            // unique kebab-case
  name: 'Sumo Smash',          // short (≤ 16 chars looks best on the wheel)
  emoji: '🤼',
  hue: 20,                     // background hue for the intro card (0-360)
  tag: 'Push everyone off!',   // 3-6 word hook shown when the wheel lands
  desc: 'One or two sentences for the intro card.',
  controls: 'Move · Action = DASH',
  goal: 'Last one on the ring wins!',
  duration: 30,                // seconds; the engine ends the round when it runs out
  rankBy: 'score',             // 'score' (highest p.score wins) or 'survival' (last alive wins, auto-ends at 1 left)
  init(g) {},                  // set up g.state and player fields
  update(g, dt) {},            // simulate; read p.in for input
  draw(g, c) {},               // draw EVERYTHING (background too) onto 2D context c
  bot(g, p, dt) { return { x, y, a }; },  // AI input for bot players (x,y in -1..1, a = action held)
  hudText(g, p) { return '3 laps'; },     // optional: text under the player's name in the HUD + results
  noTimer: false,              // optional: true = no time limit (you MUST call g.finish yourself)
  inputWhenOut: false,         // optional: eliminated players still get input
});
```

## The context `g`

- `g.players` — the participants (2-4). Each `p` has `i` (0..n-1 index in this round), `slot` (0-3),
  `color` (`{main, light, dark}`), `name`, `bot`, `score`, `out`, and `p.in = {x, y, a, ap}` (`ap` = action
  pressed THIS frame). Store your own fields on `p` (`p.x`, `p.vx`, …) — the object is fresh every round.
- `g.state` — your round state object. `g.t` seconds elapsed, `g.timeLeft`, `g.duration`, `g.botSkill` (0..1).
- Ending: `rankBy:'survival'` ends itself when one is left; otherwise time runs out and highest `p.score` wins.
  Call `g.finish()` to end early, or `g.finish([pA, [pB, pC], pD])` to give an explicit order (inner arrays = tie).
  Players you leave out are ranked after, by the default rule.
- `g.eliminate(p)` — knock a player out (with boom/particles). `g.addScore(p, n, {x, y})` adds score + pops "+n".
- `g.alive()`, `g.spawnRing(cx, cy, r)`, `g.spawnRow(y, x0, x1)` — start positions, one per player.
- Bots: `g.steer(p, tx, ty)` → `{x,y}` toward a point with skill wobble; `g.chance(ratePerSec, dt)`;
  `g.reaction()` → a human-ish delay in seconds. Make bots beatable on Easy (botSkill 0.35) and tough on Hard (0.92).
- Effects: `g.fx.burst(x, y, color|[colors], n, {speed, life, size, gravity, shape:'circle'|'square'|'star'|'confetti', angle, spread})`,
  `g.fx.confetti(x,y,n)`, `g.fx.sparkle(x,y,color,n)`, `g.fx.text(x,y,'WOW',color,size)`, `g.fx.ring(x,y,color,r)`,
  `g.shake(px)`, `g.flash(color, alpha)`. The engine updates and draws fx above your `draw`.
- Sound: `g.sfx(name)` with `blip select tick jump hit coin pop boom zap whoosh splash shoot count go good bad win fanfare lose spin ding`.
- Drawing: `g.blob(c, p, x, y, r, {look:{x,y}, mood:'happy'|'grin'|'angry'|'sad'|'wow'|'dizzy'|'out', squash, walk, crown, alpha, shadow, feet, rot})`
  draws the player's character (use it for players!). `g.text(c, str, x, y, {size, color, align, stroke})` outlined text.
  `g.bg(c, topColor, bottomColor)`, `g.vignette(c, a)`, `MM.U.roundRect(c,x,y,w,h,r)`, `MM.shade(hex, amt)`.
- Utils: `MM.U` = `{rand, randi, choice, shuffle, clamp, lerp, dist, angle, norm, easeOutBack, easeOutCubic, easeInOut, easeOutElastic, TAU}`.

Shared helper from `core.js`: `MM.bumpPlayers(g, radius, strength)` (circle collisions; uses `p.x,p.y,p.vx,p.vy`, `p.dashT`).

## Quality bar

High-polish, high-animation: layered gradient backgrounds, something always moving (parallax, waves, lights),
squash/stretch and motion trails on characters, particles + screen shake + sounds on every hit, score and pickup,
clear readable objects. Rounds 20-45 s. Every player must be able to tell at a glance where they are (draw them
with `g.blob`, in their colour). No external images/fonts/CDNs: draw everything with canvas. Use `Math.random`
freely. Keep per-frame cost low (no thousands of shadowBlur calls).

## Testing

`node ~/work/marshellis/mayhem-tools/selftest.mjs --only id1,id2 --shots /tmp/shots` runs each minigame with
4, 2 and 3 bots at 60 fps simulated (also with random input), reports how it ended and who won, and saves a
screenshot after ~9 s of real bot play. A good minigame: `ok`, varied winners, ends by `game` or `time`, never `NEVER`.
