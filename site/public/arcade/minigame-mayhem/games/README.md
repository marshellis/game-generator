# Minigame Mayhem — writing a minigame (v2: 3D, free roam, several maps)

Every minigame is a **3D free-roam** game built on three.js (r128, global `THREE`, already loaded) through the
engine's world helpers in `../world.js`. Each file in this folder registers minigames with `MM.register({...})`.
`core.js` holds three finished examples (Sumo Smash = survival, Coin Rush = score, Mash Dash = race): copy their
structure and match or beat their polish.

The engine owns everything around a round: the 3D hub and wheel, intro card (shows the map name), 3-2-1, HUD
(timer + player chips, a 2D overlay on top of the 3D view), FINISH, results, points, music and sound.

## Rules for every minigame
- **Free roam:** every player controls their own character and can walk/run anywhere in the play area
  (stick/keys move on the ground plane). The action button is the minigame's special move (dash, jump, throw,
  swing, grab, …). No lanes, no fixed stations, no "just press the button" games: even reaction and timing games
  happen while you move around (e.g. run to the right target, then press).
- **2-3 maps** (`maps: [...]`): each map is a different place with its own sky, ground, props and layout, and
  where possible a gameplay twist (slippery ice, low gravity, holes, a smaller arena, moving hazards…).
- **3D and polished:** use `g.props` and the world helpers for scenery (trees, rocks, crowds, lamps, torches,
  water/lava, clouds…), particle bursts for every hit/pickup/score, `g.shake`, squash on landing, and
  `g.sfx(...)` sounds. Players are the engine's characters (`p.obj`), so animate them by setting
  `p.x, p.y, p.z, p.vx, p.vz, p.vy`, `p.mood`, `p.squash`, `p.face` (radians, optional).
- Rounds 20-45 s; survival games shouldn't end in under about 10 s with 4 Normal bots.
- Good bots in `bot()`, scaling with `g.botSkill` (that bot's own skill, 0.3 Easy … 1.0 Expert).
- Keep it fast: share geometries/materials (`MM.W3.geo(key, make)`, `MM.W3.mat(color, opts)`), and avoid
  creating meshes every frame (pool or reuse them; remove with `g.remove(obj)`). Few point lights (≤ 4).

## The definition
```js
MM.register({
  id: 'sumo-smash', name: 'Sumo Smash', emoji: '🤼', hue: 20,
  three: true,                    // required for 3D minigames
  music: 'action',                // action | race | chill | funky | spooky | epic (song style for the round)
  tag: 'Push everyone off!', desc: '1-2 sentences.', controls: 'Move · Action = DASH', goal: 'Last one standing wins!',
  duration: 45, rankBy: 'survival',   // or 'score' (highest p.score wins); g.finish(order) ends early with an order
  maps: [
    { name: 'Lava Lake', build(g, w) { w.setSky('lava'); w.island('stone', 10, 2.4, '#4a2a20'); w.liquid('lava'); /* props */ } },
    { name: 'Frozen Pond', build(g, w) { ... } },
  ],
  init(g) {},                     // after the map is built: spawn players, set up state (g.state)
  update(g, dt) {},               // simulate: read p.in; the engine animates characters, camera and particles after this
  bot(g, p, dt) { return { x, y, a }; },   // y = +Z on the ground (down on the stick = toward the camera)
  hudText(g, p) { return '3 laps'; },       // optional HUD/results text
  camera(g, cam, dt) {},          // optional per-frame camera tweaks
  draw(g, c) {},                  // optional 2D overlay on top of the 3D view (1280x720 canvas)
});
```

## Coordinates and input
Ground = XZ plane, +Y up, 1 unit ≈ a character's width (body radius 0.5). Arenas are usually about 20-28 units
across. The camera looks from +Z toward −Z: `p.in.x` → +X (right), `p.in.y` → +Z (down/toward camera).
`p.in.a` = action held, `p.in.ap` = action pressed this frame.

## The context `g` (3D helpers)
- `g.w` the world, `g.scene`, `g.T` (= THREE), `g.props`, `g.map` / `g.mapIndex`, `g.state`, `g.t`, `g.timeLeft`.
- Movement: `g.move(p, dt, {speed, accel, ice})`, `g.physics(p, dt)` (gravity + `g.floorAt(x,z)` → height or
  `null` for a hole; returns `'land'` / `'fall'` when y < −6), `g.jump(p, v)`, `g.dash(p, power, cooldown)`,
  `g.tickTimers(p, dt)` (dashCd/dashT/stun), `g.knock(p, dx, dz, power)`, `g.bound(p, {r,cx,cz} | {x0,x1,z0,z1}, bounce)`,
  `g.solid(p, [{x,z,r}])`, `g.collide(radius, strength, onHit)`, `g.gravity` (default 32).
- Spawns: `g.spawnCircle(cx, cz, r)`, `g.spawnLine(z, x0, x1)`. Queries: `g.dist(a,b)`, `g.nearest(p, list)`, `g.alive()`.
- Scoring/ending: `g.addScore(p, n, {x,y,z})`, `g.eliminate(p)`, `g.finish([order])`.
- Bots: `g.steer(p, tx, tz, wobble)`, `g.flee(p, tx, tz)`, `g.chance(ratePerSec, dt)`, `g.reaction()`.
- Effects: `g.burst(x,y,z,colors,n,{speed,life,size,gravity,up})`, `g.confetti(x,y,z,n)`, `g.pop(x,y,z,'+1',color,size)`
  (floating 2D text at a 3D point), `g.shake(amount)`, `g.sfx(name)` (blip select tick jump hit coin pop boom zap
  whoosh splash shoot count go good bad win fanfare lose spin ding).
- Scene: `g.add(obj, x, y, z)`, `g.remove(obj)`, `w.setSky(day|sunset|night|space|storm|snow|lava|underwater|indoor)`,
  `w.ground(surface, size, {tile, y, scroll})`, `w.island(surface, radius, depth, sideColor, 'circle'|'box', halfDepth)`,
  `w.liquid('water'|'lava', size, y)`, `w.scatter(makeFn, n, rMin, rMax)`, `w.clouds(n, y)`, `w.point(color, intensity, dist, x,y,z)`,
  `w.onUpdate((dt, t) => ...)`, `w.cam` = `{ minDist, maxDist, tilt, yaw, lookAhead, fixed: {pos:[x,y,z], look:[x,y,z]}, extra: [points to keep in frame] }`.
  Surfaces: grass sand snow dirt stone tiles wood ice lava water metal space neon checker carpet road.
- Props (`g.props.*`, each returns a THREE.Group/Mesh you place with `g.add`): tree pine palm rock crate barrel
  fence(len) lamp mushroom cactus flowers coin gem(color) bomb cloud pillar(h,color) platform(w,d,h,color,surface)
  flag(color) bunting(len) crowd(n,len) bleachers(len,rows) torch house balloon(color) star(color).
  Anything else: build it from THREE primitives with `MM.W3.mat(color, {rough, metal, emissive, ei, flat})`.
- Characters: `p.obj` (already in the scene). Optional per-player visuals: `p.mood` ('happy','angry','wow','dizzy',
  'sad','grin'), `p.crown`, `p.hidden`, `p.scale`, `p.keepVisible` (don't shrink away when out), `p.ring = false`.

## Testing
`node ~/work/marshellis/mayhem-tools/selftest.mjs --only id1,id2 --shots /tmp/shots` runs each minigame with 4, 2
and 3 bots at 60 fps simulated, reports how it ended and who won, and saves a 3D screenshot of real bot play.
Every run must be `ok`. LOOK at the screenshots and fix anything ugly, dark, cluttered or unreadable.
Rendering in the headless browser is software-only and slow, so screenshots take a while.
