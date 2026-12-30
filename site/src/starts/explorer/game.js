// A 3D game: walk around an island and find the crystals before the sun goes down. Uses three.js (the global THREE). Change the numbers here first.
const CRYSTALS = 5, TIME = 90, LAND = 62;   // how many to find, seconds until dark, and how big the island is
const WALK = 11, TURN = 2.3, JUMP = 9, FALL = 22;
let me, crystals, left, wet;

// ---- the island: one function says how high the ground is, for drawing it and for walking on it
const high = (x, z) => { const d = Math.hypot(x, z) / LAND; return (Math.sin(x * 0.09) * Math.cos(z * 0.08) * 2.4 + Math.sin(x * 0.031 + 2) * 3 + 4) * Math.max(0, 1 - d ** 4) - d ** 6 * 4; };
const view = new THREE.WebGLRenderer({ antialias: true }), scene = new THREE.Scene(), eye = new THREE.PerspectiveCamera(62, 1, 0.1, 260);
view.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); document.body.prepend(view.domElement);
const paint = (color, more) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...more }), add = (geo, mat, x = 0, y = 0, z = 0, to = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); to.add(m); return m; };
const sun = new THREE.DirectionalLight(0xfff0d0, 1), air = new THREE.HemisphereLight(0xcfe8ff, 0x6a7a50, 0.75); scene.add(sun, air); scene.fog = new THREE.Fog(0x9fd8ff, 45, 150);
{
  const ground = new THREE.PlaneGeometry(LAND * 2.6, LAND * 2.6, 60, 60); ground.rotateX(-Math.PI / 2); const at = ground.attributes.position, tint = [], c = new THREE.Color();
  for (let i = 0; i < at.count; i++) { const y = high(at.getX(i), at.getZ(i)); at.setY(i, y); c.set(y < 0.9 ? 0xf2dc9b : y > 6.2 ? 0x9aa57a : 0x5fb35a); tint.push(c.r, c.g, c.b); }
  ground.setAttribute("color", new THREE.Float32BufferAttribute(tint, 3)); ground.computeVertexNormals(); add(ground, paint(0xffffff, { vertexColors: true })); add(new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2f8fd0 }), 0, 0, 0);
}
const trees = [];   // you cannot walk through them
{
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.45, 2.4, 5), paint(0x7a5230), 70), top = new THREE.InstancedMesh(new THREE.ConeGeometry(1.9, 4.4, 6), paint(0x2f7d4a), 70), m = new THREE.Matrix4(); let n = 0, seed = 7; const dice = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  while (n < 70) { const x = (dice() * 2 - 1) * LAND, z = (dice() * 2 - 1) * LAND, y = high(x, z); if (y < 1.3 || Math.hypot(x, z) < 9) continue; const s = 0.8 + dice() * 0.7; m.makeScale(s, s, s).setPosition(x, y + 1.1 * s, z); trunk.setMatrixAt(n, m); m.makeScale(s, s, s).setPosition(x, y + 4 * s, z); top.setMatrixAt(n, m); trees.push([x, z]); n++; } scene.add(trunk, top);
}
const body = new THREE.Group(); scene.add(body); add(new THREE.CylinderGeometry(0.5, 0.6, 1.1, 8), paint(0xff8a1f), 0, 1.05, 0, body); add(new THREE.SphereGeometry(0.45, 10, 8), paint(0xffe0bd), 0, 1.95, 0, body); add(new THREE.ConeGeometry(0.55, 0.6, 8), paint(0x4da3ff), 0, 2.4, 0, body); add(new THREE.BoxGeometry(0.7, 0.7, 0.35), paint(0x7a45d6), 0, 1.15, 0.55, body);
const legs = [-0.25, 0.25].map((x) => add(new THREE.BoxGeometry(0.28, 0.6, 0.3), paint(0x14183a), x, 0.3, 0, body)), stones = [];

function start() {
  for (const s of stones.splice(0)) scene.remove(s);
  me = { x: 0, z: 0, y: high(0, 0), vy: 0, a: 0, v: 0 }; left = TIME; wet = 0; crystals = [];
  for (let i = 0; i < CRYSTALS; i++) {   // one in each part of the island, so there is always a walk to the next
    let x, z; do { const a = ((i + Math.random() * 0.7) / CRYSTALS) * 7, r = 22 + Math.random() * (LAND * 0.78 - 22); x = Math.sin(a) * r; z = Math.cos(a) * r; } while (high(x, z) < 1.2 || trees.some(([a, b]) => Math.hypot(a - x, b - z) < 2.6));
    const g = new THREE.Group(); g.position.set(x, high(x, z), z); g.userData.gem = add(new THREE.OctahedronGeometry(0.9), new THREE.MeshLambertMaterial({ color: 0xff4d8d, emissive: 0x99204f, flatShading: true }), 0, 1.7, 0, g); add(new THREE.CylinderGeometry(0.35, 0.35, 40, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc0dc, transparent: true, opacity: 0.38, depthWrite: false }), 0, 20, 0, g); scene.add(g); stones.push(g); crystals.push({ x, z, g });
  }
  follow(1);
}
function follow(k) {
  const x = me.x + Math.sin(me.a) * 9, z = me.z + Math.cos(me.a) * 9; eye.position.lerp(new THREE.Vector3(x, Math.max(high(x, z) + 1.4, me.y + 4.6), z), k); eye.lookAt(me.x - Math.sin(me.a) * 4, me.y + 2, me.z - Math.cos(me.a) * 4);
}
const nearest = () => crystals.map((k) => [Math.hypot(k.x - me.x, k.z - me.z), k]).sort((a, b) => a[0] - b[0])[0];
function step(dt) {
  const s = G.stick; me.a -= s.x * TURN * dt; me.v += (-s.y * WALK * (s.y > 0 ? 0.5 : 1) - me.v) * Math.min(1, dt * 9);
  const x = me.x - Math.sin(me.a) * me.v * dt, z = me.z - Math.cos(me.a) * me.v * dt; me.x = x; me.z = z;
  for (const [a, b] of trees) { const d = Math.hypot(me.x - a, me.z - b); if (d < 1.1) { me.x = a + ((me.x - a) / (d || 1)) * 1.1; me.z = b + ((me.z - b) / (d || 1)) * 1.1; } }   // you slide around a tree
  const ground = high(me.x, me.z); if (G.held("jump") && me.y <= ground + 0.05) { me.vy = JUMP; G.sound("jump"); } me.vy -= FALL * dt; me.y += me.vy * dt; if (me.y < ground) { me.y = ground; me.vy = 0; }
  if (ground < -0.4) { wet += dt; if (wet > 0.5) { wet = 0; G.sound("hit"); G.shake(6); G.pop(G.W / 2, G.H / 2, "Splash! Back to the beach", "#fff"); const k = (LAND * 0.86) / Math.hypot(me.x, me.z); me.x *= k; me.z *= k; me.y = Math.max(0.5, high(me.x, me.z)); } } else wet = 0;
  crystals = crystals.filter((k) => { if (Math.hypot(k.x - me.x, k.z - me.z) > 2.3) return true; scene.remove(k.g); G.sound("good"); G.tone(1200, 1800, 0.25, "sine", 0.1); G.pop(G.W / 2, G.H * 0.42, "Crystal!", "#fff"); G.burst(G.W / 2, G.H * 0.5, "#ff8fc0", 26); return false; });
  left -= dt; if (left < 10 && Math.floor(left) !== Math.floor(left + dt)) G.sound("tick");
  G.hud(`Crystals ${CRYSTALS - crystals.length} of ${CRYSTALS}   Dark in ${Math.max(0, Math.ceil(left))}`);
  if (!crystals.length) return G.win(`All the crystals, ${Math.ceil(left)} seconds before dark!`, 100 + Math.ceil(left)); if (left <= 0) G.lose(`It got dark. You found ${CRYSTALS - crystals.length} of ${CRYSTALS}. Follow the pink lights.`, (CRYSTALS - crystals.length) * 10);
}
const day = new THREE.Color(0x9fd8ff), dusk = new THREE.Color(0xff9a6b), night = new THREE.Color(0x2a2a5c), now = new THREE.Color();
function sky() {   // called for every picture: the world is drawn here, by three.js, under the flat canvas of base.js
  const k = 1 - left / TIME; now.copy(day); if (k < 0.7) now.lerp(dusk, Math.max(0, (k - 0.35) / 0.35)); else now.copy(dusk).lerp(night, (k - 0.7) / 0.3); scene.background = now; scene.fog.color.copy(now); sun.position.set(40, 60 - k * 52, 30 - k * 60); sun.intensity = 0.75 - k * 0.4; air.intensity = 0.62 - k * 0.22;
  body.position.set(me.x, me.y, me.z); body.rotation.y = me.a; const w = me.y > high(me.x, me.z) + 0.1 ? 0.7 : Math.sin(G.time * 13) * Math.min(1, Math.abs(me.v) / 6) * 0.7; legs[0].rotation.x = w; legs[1].rotation.x = -w;
  for (const c of crystals) { c.g.userData.gem.rotation.y = G.time * 2; c.g.userData.gem.position.y = 1.7 + Math.sin(G.time * 3) * 0.2; } follow(G.state === "play" ? 0.12 : 1); view.render(scene, eye);
}
function over(c) {   // an arrow to the nearest crystal
  const n = nearest(); if (!n || G.state !== "play") return; const a = Math.atan2(n[1].x - me.x, n[1].z - me.z), turn = me.a + Math.PI - a, x = G.W / 2, y = 104; c.save(); c.translate(x, y); c.fillStyle = "#14183acc"; c.beginPath(); c.arc(0, 0, 27, 0, 7); c.fill(); c.rotate(turn); c.fillStyle = "#ff8fc0"; c.beginPath(); c.moveTo(0, -19); c.lineTo(13, 13); c.lineTo(0, 6); c.lineTo(-13, 13); c.fill(); c.restore();
}
const G = Game({ slug: "explorer", title: "Crystal Island", how: "Walk to the pink lights and find five crystals before dark. The arrow shows the nearest one.", wide: 400, high: 400, stick: true, keys: { left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"], up: ["ArrowUp", "w"], down: ["ArrowDown", "s"], jump: [" "] }, buttons: [["jump", "Jump"]], start, step, sky, over, fit() { view.setSize(innerWidth, innerHeight); eye.aspect = innerWidth / innerHeight; eye.updateProjectionMatrix(); } });

// ---- for the robot that tries the game in the studio
const go = (x, y) => ({ keys: [...(x < -0.3 ? ["ArrowLeft"] : x > 0.3 ? ["ArrowRight"] : []), ...(y < -0.3 ? ["ArrowUp"] : y > 0.3 ? ["ArrowDown"] : [])], touch: G.thumb(x, y) });
const off = (a) => Math.atan2(Math.sin(a), Math.cos(a)), walked = (a, b) => (a.x - b.x) * Math.sin(a.a) + (a.z - b.z) * Math.cos(a.a);
G.robot({
  see: () => ({ x: me.x, z: me.z, a: me.a, up: me.y - high(me.x, me.z), score: CRYSTALS - crystals.length }), seconds: 95,
  controls: [
    { does: "walks forward", ...go(0, -1), ms: 500, then: (a, b) => walked(a, b) > 1.5 }, { does: "walks back", ...go(0, 1), ms: 500, then: (a, b) => walked(a, b) < -0.8 },
    { does: "turns left", ...go(-1, 0), then: (a, b) => b.a > a.a + 0.3 }, { does: "turns right", ...go(1, 0), then: (a, b) => b.a < a.a - 0.3 }, { does: "jumps", keys: [" "], touch: { on: "#b-jump" }, ms: 150, then: (a, b) => b.up > a.up + 0.4 },
  ],
  win: () => { const k = nearest()?.[1]; if (!k) return {}; const turn = off(Math.atan2(me.x - k.x, me.z - k.z) - me.a), tree = trees.some(([x, z]) => { const d = Math.hypot(x - me.x, z - me.z); return d < 5 && Math.abs(off(Math.atan2(me.x - x, me.z - z) - me.a)) < 0.45 && d > 0.5; }); return tree ? go(-1, -0.6) : go(Math.abs(turn) < 0.12 ? 0 : -Math.sign(turn), Math.abs(turn) > 0.9 ? 0 : -1); },
  lose: () => go(1, 0),
});
