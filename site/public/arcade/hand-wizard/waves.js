// What comes down the path, and what you can win between waves. Pure data + maths (unit-tested).
export const TYPES = {
  blob: { hp: 24, speed: 3.1, dmg: 9, r: 1.0, cy: 0.9, score: 50 },
  bat: { hp: 14, speed: 5.4, dmg: 7, r: 0.9, cy: 0, score: 70 },
  mage: { hp: 38, speed: 3.0, dmg: 12, r: 1.0, cy: 1.6, score: 120, stop: -13 },
  golem: { hp: 150, speed: 1.8, dmg: 24, r: 1.9, cy: 2.1, score: 260 },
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

export const freshStats = () => ({ fire: 12, rate: 0.42, twin: 0, splash: 0, maxHp: 100, shieldCost: 1, iceTime: 3, iceCool: 9, starRate: 1, heal: 0 });
export const UPGRADES = [
  { id: "hot", icon: "🔥", name: "Hotter Fire", text: "Fireballs hit 30% harder", max: 6, take: (s) => { s.fire *= 1.3; } },
  { id: "quick", icon: "⚡", name: "Quick Cast", text: "Shoot 20% faster", max: 4, take: (s) => { s.rate *= 0.82; } },
  { id: "twin", icon: "✨", name: "Extra Flame", text: "One more fireball each shot", max: 2, take: (s) => { s.twin++; s.fire *= 0.82; } },
  { id: "boom", icon: "💥", name: "Boom Fire", text: "Fireballs explode and hurt monsters nearby", max: 3, take: (s) => { s.splash += 0.35; } },
  { id: "heart", icon: "❤️", name: "Big Heart", text: "+30 health, and heal up", max: 5, take: (s, g) => { s.maxHp += 30; g.hp = Math.min(s.maxHp, g.hp + 60); } },
  { id: "shield", icon: "🛡️", name: "Iron Shield", text: "Your shield lasts much longer", max: 3, take: (s) => { s.shieldCost *= 0.65; } },
  { id: "ice", icon: "❄️", name: "Deep Freeze", text: "Ice lasts longer and is ready sooner", max: 3, take: (s) => { s.iceTime += 1; s.iceCool *= 0.78; } },
  { id: "star", icon: "☄️", name: "Star Power", text: "Meteors charge 40% faster", max: 3, take: (s) => { s.starRate *= 1.4; } },
  { id: "leaf", icon: "🌿", name: "Life Magic", text: "Every monster you beat heals you a bit", max: 3, take: (s) => { s.heal += 2; } },
];
export function pickUpgrades(taken, rnd = Math.random) {
  const left = UPGRADES.filter((u) => (taken[u.id] || 0) < u.max), out = [];
  while (out.length < 3 && left.length) out.push(left.splice(Math.floor(rnd() * left.length), 1)[0]);
  return out;
}
