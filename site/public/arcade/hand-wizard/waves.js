// What comes down the path, and what you can win between waves. Pure data + maths (unit-tested).
export const TYPES = {
  blob: { hp: 24, speed: 3.1, dmg: 9, r: 1.0, cy: 0.9, score: 50 },
  bat: { hp: 14, speed: 5.4, dmg: 7, r: 0.9, cy: 0, score: 70 },
  mage: { hp: 38, speed: 3.0, dmg: 12, r: 1.0, cy: 1.6, score: 120, stop: -13 },
  golem: { hp: 150, speed: 1.8, dmg: 24, r: 1.9, cy: 2.1, score: 260 },
  wizard: { hp: 400, speed: 0, dmg: 0, r: 1.7, cy: 2.3, score: 0 }, // another player, in a duel
  king: { hp: 760, speed: 4, dmg: 13, r: 3.2, cy: 4.4, score: 2000, stop: -17, boss: "The Shadow King" },
  dragon: { hp: 1500, speed: 5, dmg: 14, r: 3.6, cy: 5.2, score: 5000, stop: -18, boss: "Emberwing the Dragon" },
};
export const LEVELS = {
  easy: { label: "Easy", hp: 0.75, dmg: 0.55, score: 0.7 },
  normal: { label: "Normal", hp: 1, dmg: 1, score: 1 },
  hard: { label: "Hard", hp: 1.3, dmg: 1.45, score: 1.5 },
};
export const FINAL_WAVE = 10;

/** The monsters of wave w, in order, with the seconds to wait before each one. */
export function waveList(w) {
  const out = [], add = (type, n, gap) => { for (let i = 0; i < n; i++) out.push({ type, gap }); };
  if (w % 10 === 0) { add("dragon", 1, 1); add("bat", 4 + w / 5, 4.5); return out; }
  if (w % 5 === 0) { add("king", 1, 1); add("blob", 4 + Math.floor(w / 5), 5); return out; }
  add("blob", Math.min(12, 4 + w), Math.max(0.7, 1.7 - w * 0.09));
  if (w >= 2) add("bat", Math.min(10, 1 + w), Math.max(0.6, 1.5 - w * 0.08));
  if (w >= 3) add("mage", Math.min(6, Math.floor(w / 2)), 2);
  if (w >= 4) add("golem", Math.min(5, Math.floor((w - 1) / 3)), 2.6);
  // shuffle in a fixed way per wave (the first two stay easy) so a wave feels mixed but fair
  let s = w * 7919;
  for (let i = out.length - 1; i > 2; i--) { s = (s * 16807) % 2147483647; const j = 2 + (s % (i - 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export const hpScale = (w) => 1 + 0.08 * (w - 1);

/** Spells you earn. `need` = monsters beaten in ALL your games on this device, so you keep them forever. Only ever add to the end: the order is how a device remembers what it has. */
export const SPELLS = [
  { id: "web", name: "Web Shooter", short: "Web", need: 8, cool: 1.1, key: "4", cam: "Stick out your thumb, pointer and pinky, like a web-slinging hero!", text: "Sticky webs slow monsters way down." },
  { id: "gun", name: "Finger Blaster", short: "Blaster", need: 18, cool: 1.4, key: "5", cam: "Make a finger gun: pointer out, thumb up!", text: "Massive damage, but it won't help you aim. Hit the middle for a BULLSEYE!" },
  { id: "bolt", name: "Chain Lightning", short: "Zap", need: 30, cool: 7, key: "6", cam: "Make a fist and stick up just your pinky!", text: "Zaps five monsters in a row." },
  { id: "wind", name: "Tornado", short: "Tornado", need: 42, cool: 10, key: "7", cam: "Swipe an open hand sideways, really fast!", text: "A twister rips across the path." },
  { id: "quake", name: "Earthquake", short: "Quake", need: 56, cool: 13, key: "8", cam: "Hold two fists side by side!", text: "Spikes burst up and throw everyone back." },
  { id: "beam", name: "Dragon Beam", short: "Beam", need: 70, cool: 18, key: "9", cam: "Hold two open hands close together!", text: "One giant beam. Move your hands to aim it." },
  { id: "blade", name: "Moon Blade", short: "Blade", need: 84, cool: 2, key: "r", cam: "Point one finger and slash it in a straight line, fast!", text: "A flying blade that cuts through everyone in its way." },
  { id: "punch", name: "Dragon Fist", short: "Fist", need: 98, cool: 4, key: "t", cam: "Make a fist and punch at the camera!", text: "A giant burning fist smashes down the path." },
  { id: "geyser", name: "Lava Geyser", short: "Lava", need: 112, cool: 8, key: "f", cam: "Flick an open hand UP, really fast!", text: "Lava bursts out of the ground under them." },
  { id: "stars", name: "Star Swarm", short: "Stars", need: 128, cool: 7, key: "g", cam: "Point with both hands!", text: "Twelve shooting stars hunt monsters down." },
  { id: "swords", name: "Sword Rain", short: "Swords", need: 144, cool: 11, key: "v", cam: "Flick an open hand DOWN, really fast!", text: "Glowing swords fall out of the sky." },
  { id: "hole", name: "Black Hole", short: "Hole", need: 162, cool: 14, key: "b", cam: "Make an OK sign: thumb and pointer in a ring!", text: "Sucks everyone in, then explodes." },
  { id: "rock", name: "Rock Star", short: "Rock", need: 180, cool: 10, key: "z", cam: "Rock out! Make horns with both hands!", text: "Sound waves so loud they knock monsters over." },
  { id: "laser", name: "Laser Storm", short: "Laser", need: 200, cool: 12, key: "x", cam: "Make two finger guns!", text: "Lasers fire from both hands. Aim them!" },
  { id: "blizzard", name: "Blizzard", short: "Blizzard", need: 222, cool: 20, key: "c", cam: "Make two peace signs!", text: "A snowstorm freezes the whole path." },
  { id: "storm", name: "Thunder Storm", short: "Storm", need: 245, cool: 20, key: "h", cam: "Stick up both your pinkies!", text: "Black clouds roll in and lightning hits everyone." },
];
export const spellsEarned = (kills) => SPELLS.filter((s) => kills >= s.need).length;
/** More spells make you stronger, so monsters get a little tougher too. */
export const toughness = (known) => 1 + Math.min(known, 6) * 0.055 + Math.max(0, known - 6) * 0.025;

export const freshStats = () => ({ fire: 12, rate: 0.42, twin: 0, splash: 0, maxHp: 100, shieldCost: 1, iceTime: 3, iceCool: 9, starRate: 1, heal: 0 });
export const UPGRADES = [
  { id: "hot", icon: "fire", name: "Hotter Fire", text: "Fireballs hit 30% harder", max: 6, take: (s) => { s.fire *= 1.3; } },
  { id: "quick", icon: "quick", name: "Quick Cast", text: "Shoot 20% faster", max: 4, take: (s) => { s.rate *= 0.82; } },
  { id: "twin", icon: "twin", name: "Extra Flame", text: "One more fireball each shot", max: 2, take: (s) => { s.twin++; s.fire *= 0.82; } },
  { id: "boom", icon: "burst", name: "Boom Fire", text: "Fireballs explode and hurt monsters nearby", max: 3, take: (s) => { s.splash += 0.35; } },
  { id: "heart", icon: "heart", name: "Big Heart", text: "+30 health, and heal up", max: 5, take: (s, g) => { s.maxHp += 30; g.hp = Math.min(s.maxHp, g.hp + 60); } },
  { id: "shield", icon: "shield", name: "Iron Shield", text: "Your shield lasts much longer", max: 3, take: (s) => { s.shieldCost *= 0.65; } },
  { id: "ice", icon: "ice", name: "Deep Freeze", text: "Ice lasts longer and is ready sooner", max: 3, take: (s) => { s.iceTime += 1; s.iceCool *= 0.78; } },
  { id: "star", icon: "meteor", name: "Star Power", text: "Meteors charge 40% faster", max: 3, take: (s) => { s.starRate *= 1.4; } },
  { id: "leaf", icon: "leaf", name: "Life Magic", text: "Every monster you beat heals you a bit", max: 3, take: (s) => { s.heal += 2; } },
];
export function pickUpgrades(taken, rnd = Math.random) {
  const left = UPGRADES.filter((u) => (taken[u.id] || 0) < u.max), out = [];
  while (out.length < 3 && left.length) out.push(left.splice(Math.floor(rnd() * left.length), 1)[0]);
  return out;
}

/** What each boss can do (the scripts are in bosses.js). angry = only when the boss is low on health. wind = seconds of warning. */
export const ATTACKS = {
  king: [
    { id: "orbs", name: "Shadow Orbs", tip: "Block them with your shield!", wind: 0.95 },
    { id: "ghosts", name: "Ghost Swarm", tip: "They come from both sides!", wind: 1 },
    { id: "swords", name: "Sword Toss", tip: "One at a time. Raise your shield for each!", wind: 1.1 },
    { id: "slam", name: "Shadow Slam", tip: "Shield up when the wave hits you!", wind: 1.2 },
    { id: "step", name: "Shadow Step", tip: "He teleports! Keep up with him!", wind: 0.9 },
    { id: "moon", name: "Dark Moon", tip: "Hit him hard to break it!", wind: 0.6, angry: true },
  ],
  dragon: [
    { id: "fireballs", name: "Fireballs", tip: "Block them with your shield!", wind: 0.95 },
    { id: "breath", name: "Fire Breath", tip: "Hold your shield up!", wind: 1.2 },
    { id: "twisters", name: "Twin Tornadoes", tip: "They cross over before they hit!", wind: 1 },
    { id: "rain", name: "Meteor Rain", tip: "Look up!", wind: 1.1 },
    { id: "dive", name: "Dragon Dive", tip: "Raise your shield just before the bite!", wind: 1 },
    { id: "mega", name: "Mega Fireball", tip: "Hit it hard to blow it up!", wind: 0.6, angry: true },
  ],
};
/** Never one of the last two. When a boss first gets angry, its biggest attack comes next. */
export function pickAttack(type, angry, last = [], rand = Math.random) {
  const all = ATTACKS[type].filter((a) => angry || !a.angry), big = all.find((a) => a.angry); if (big && !last.includes(big.id + "!")) return big;
  const recent = last.slice(-2).map((q) => q.replace("!", "")), pool = all.filter((a) => !recent.includes(a.id)); return pool[Math.floor(rand() * pool.length)];
}
export const BREAK = { king: 0.1, dragon: 0.06 }; // the part of its health a boss must lose to drop its biggest attack
