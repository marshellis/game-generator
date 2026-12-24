// Evolving weapons: after every power-up you pick one weapon and it earns its next star. Ten stars each, and no star is like the one before it:
// a new name, a new colour, a new 3D shape (shapes.js) and a new extra attack (stars.js). Star 10 does all of the attacks at once.
// main.js runs a weapon "inside" its star (see enter()), and dye in world.js repaints every glow, spark, flame and shockwave it makes.
export const STAGES = 10;
/** The secret one after the last star. Players see it as level 100; no card ever offers it (see secret() in main.js). */
export const SECRET = 11;
export const STRONG = [1, 1.3, 1.6, 2, 2.4, 2.9, 3.5, 4.2, 5, 8, 25], WIDE = [1, 1.08, 1.16, 1.24, 1.32, 1.4, 1.46, 1.52, 1.58, 1.7, 1.8];
// colours: [light, main]
export const LOOKS = { ice: ["#e0faff", "#30c8ff"], blue: ["#dcecff", "#2a6cff"], green: ["#e0ffe4", "#20d860"], lime: ["#f4ffc8", "#98e818"], teal: ["#dcfff8", "#18d8c0"], violet: ["#f0e0ff", "#9040ff"], shadow: ["#e4d0ff", "#5a20c8"], pink: ["#ffe4f6", "#ff4ab8"], rose: ["#ffe8ee", "#ff3070"], red: ["#ffe2dc", "#ff2a2a"], orange: ["#fff0d0", "#ff7a18"], gold: ["#fffbd8", "#ffc418"], white: ["#ffffff", "#dcefff"], rainbow: ["#ffffff", "rainbow"] };
// star 1 is the weapon you start with; stars 2 to 10 are "name:shape:colour"
const ROWS = {
  fire: ["Fire", "Blue Flame:flame:blue", "Dragon Claw:claw:green", "Star Fire:star:violet", "Skull Fire:skull:lime", "Ghost Fire:ghost:teal", "Sun Fire:sun:gold", "Thunder Fire:bolt:pink", "Dragon King:dragon:red", "Phoenix:phoenix:orange"],
  shield: ["Shield", "Emerald Shield:gem:green", "Star Shield:star:gold", "Snowflake Shield:snow:white", "Tower Shield:tower:orange", "Heart Shield:heart:rose", "Rune Shield:eye:violet", "Storm Shield:bolt:ice", "Angel Shield:wings:pink", "Shield of Legends:crown:red"],
  ice: ["Ice", "Snowflake Ice:snow:blue", "Ice Shards:shard:teal", "Ice Swords:sword:white", "Ice Boulder:rock:violet", "Frozen Forest:tree:green", "Ice Comets:comet:pink", "Frost Bite:claw:shadow", "Penguin Army:penguin:gold", "Absolute Zero:skull:ice"],
  meteor: ["Meteor", "Frost Comet:comet:ice", "Poison Moon:moon:lime", "Falling Star:star:gold", "Ring Planet:planet:violet", "Space Rocks:rock:orange", "Rocket Rain:rocket:red", "Alien Saucer:saucer:green", "Star Bees:bee:pink", "Planet Crusher:skull:rose"],
  web: ["Web", "Venom Web:drop:lime", "Web Stars:shuriken:white", "Web Claws:claw:red", "Web Bomb:bomb:orange", "Spider Nest:spider:violet", "Diamond Web:gem:ice", "Electric Web:bolt:gold", "Spider Swarm:bee:green", "Spider King:crown:shadow"],
  gun: ["Finger Blaster", "Ice Blaster:shard:ice", "Star Blaster:star:pink", "Twin Rockets:rocket:red", "Bomb Blaster:bomb:orange", "Mine Blaster:mace:lime", "Arrow Blaster:arrow:teal", "Plasma Blaster:bolt:violet", "Hornet Blaster:bee:gold", "Star Destroyer:saucer:rose"],
  bolt: ["Zap", "Blue Thunder:bolt:blue", "Thunder Stars:star:violet", "Thunder Axes:axe:gold", "Thunder Hammer:hammer:orange", "Thunder Spikes:spike:lime", "Thunder Spears:spear:teal", "Thunder Eye:eye:pink", "Thunder Birds:phoenix:white", "Wrath of the Sky:trident:red"],
  wind: ["Tornado", "Sand Storm:rock:gold", "Leaf Storm:leaf:green", "Wind Blades:shuriken:white", "Whirlpool:drop:blue", "Fire Tornado:flame:red", "Flower Twister:flower:pink", "Shadow Twister:ghost:shadow", "Bat Twister:wings:violet", "Hurricane King:eye:teal"],
  quake: ["Quake", "Crystal Quake:gem:violet", "Boulder Quake:rock:orange", "Axe Quake:axe:white", "Hammer Quake:hammer:gold", "Lava Quake:flame:red", "Mushroom Quake:mushroom:pink", "Thunder Quake:bolt:blue", "Skeleton Quake:skull:lime", "World Breaker:planet:green"],
  beam: ["Dragon Beam", "Sea Dragon Beam:drop:blue", "Jungle Dragon Beam:leaf:green", "Claw Dragon Beam:claw:orange", "Moon Dragon Beam:moon:white", "Lava Dragon Beam:flame:red", "Crystal Dragon Beam:gem:pink", "Thunder Dragon Beam:bolt:violet", "Ghost Dragon Beam:ghost:teal", "Golden Dragon Beam:dragon:gold"],
  blade: ["Moon Blade", "Blood Moon:moon:red", "Ninja Star:shuriken:white", "Twin Swords:sword:blue", "Giant Axe:axe:orange", "Thorn Blade:spike:green", "Spear Blade:spear:gold", "Lightning Blade:bolt:violet", "Bat Blade:wings:pink", "Eclipse:sun:shadow"],
  punch: ["Dragon Fist", "Hammer Fist:hammer:blue", "Star Punch:star:gold", "Tiger Claw:claw:orange", "Titan Punch:fist:green", "Spike Punch:mace:red", "Rocket Punch:rocket:white", "Thunder Punch:bolt:violet", "Ghost Punch:ghost:teal", "Fist of the Dragon King:dragon:rose"],
  geyser: ["Lava", "Blue Lava:drop:blue", "Bubble Bomb:mace:pink", "Fire Fangs:claw:red", "Lava Rocks:rock:orange", "Acid Geyser:mushroom:lime", "Star Geyser:star:violet", "Thunder Geyser:bolt:ice", "Fire Bees:bee:gold", "Volcano God:dragon:green"],
  stars: ["Star Swarm", "Ice Stars:snow:ice", "Ninja Stars:shuriken:white", "Moon Stars:moon:violet", "Planet Stars:planet:orange", "Crystal Stars:gem:pink", "Comet Stars:comet:blue", "Neon Stars:bolt:lime", "Firefly Stars:bee:green", "Supernova:sun:gold"],
  swords: ["Sword Rain", "Fire Swords:sword:orange", "Ninja Rain:shuriken:white", "Axe Rain:axe:red", "Hammer Rain:hammer:blue", "Spike Rain:spike:green", "Spear Rain:spear:gold", "Trident Rain:trident:teal", "Arrow Rain:arrow:pink", "Thousand Blades:crown:violet"],
  hole: ["Black Hole", "Blue Void:eye:blue", "Star Eater:star:gold", "Moon Eater:moon:white", "Planet Eater:planet:orange", "Ghost Void:ghost:green", "Comet Void:comet:ice", "Lightning Void:bolt:pink", "Skull Void:skull:lime", "Big Bang:sun:red"],
  rock: ["Rock Star", "Music Notes:note:green", "Star Tour:star:gold", "Guitar Smash:guitar:red", "Drum Drop:drum:blue", "Heavy Metal:skull:white", "Heart Song:heart:pink", "Electric Solo:bolt:ice", "Party Bats:wings:violet", "World Tour:crown:orange"],
  laser: ["Laser Storm", "Red Lasers:gem:red", "Star Lasers:star:gold", "Laser Swords:sword:blue", "Laser Bomb:bomb:orange", "Laser Spikes:spike:green", "Laser Arrows:arrow:pink", "Laser Eye:eye:violet", "Laser Drones:saucer:teal", "Rainbow Lasers:dragon:rainbow"],
  blizzard: ["Blizzard", "Snow Storm:snow:blue", "Hail Storm:shard:white", "Frozen Axes:axe:teal", "Avalanche:rock:violet", "Winter Forest:tree:green", "Snow Hearts:heart:pink", "Frozen Lightning:bolt:gold", "Penguin Party:penguin:orange", "Ice Age:mammoth:ice"],
  storm: ["Thunder Storm", "Rain Storm:drop:blue", "Star Storm:star:violet", "Trident Storm:trident:teal", "Hammer Storm:hammer:gold", "Fire Storm:flame:orange", "Toxic Storm:mushroom:lime", "Ghost Storm:ghost:white", "Dragon Storm:phoenix:pink", "End of Days:skull:red"],
};
export const EVO = Object.fromEntries(Object.entries(ROWS).map(([id, [first, ...rest]]) => { const r = rest.map((q) => q.split(":")); return [id, { names: [first, ...r.map((q) => q[0]), "Unknowable " + first], shapes: r.map((q) => q[1]), look: [...r.map((q) => LOOKS[q[2]]), LOOKS.rainbow] }]; }));
/** The 3D shape a weapon wears at a star (none at star 1). At the secret level nobody knows which one comes next. */
export const shapeOf = (id, star) => (star >= SECRET ? EVO[id].shapes[Math.floor(Math.random() * 9)] : EVO[id].shapes[star - 2] || null);
/** The extra attack each star brings (see stars.js). */
export const MOVES = [null, "smash", "ring", "cross", "drop", "erupt", "rain", "chain", "swarm", "final"];
const SAY = { sun: "sun", bolt: "lightning bolt", snow: "snowflake", shard: "ice shard", claw: "claw", star: "star", gem: "crystal", spike: "thorn", mace: "spike ball", shuriken: "ninja star", phoenix: "fire bird", saucer: "flying saucer", wings: "bat", rock: "boulder", note: "music note" };
/** What the next star does, in a few words. */
export function gains(id, star) {
  const one = SAY[shapeOf(id, star)] || shapeOf(id, star), many = one + "s", a = /^[aeiou]/.test(one) ? "An " + one : "A " + one;
  const more = (n) => ({ fire: "one more fireball every shot", shield: n > 1 ? "blocking heals you even more" : "blocking heals you", beam: "your beam lasts longer" })[id] || (n > 1 ? "your second attack hits twice as hard" : "you attack twice");
  const text = ["", `A giant ${one} smashes into them`, `A ring of ${many} bursts out and hits everyone close by`, `Two giant ${many} slice across, and ${more(1)}`, `A huge ${one} falls from the sky and explodes`, `${many[0].toUpperCase() + many.slice(1)} burst out of the ground and burn them`, `It rains ${many}, and ${more(2)}`, `${a} jumps from monster to monster and slows them down`, `Nine ${many} hunt the monsters down`, `EVERY power at once! It freezes everyone, heals you, and a giant ${one} wrecks everything`][star - 1];
  return id === "shield" ? "Perfect block: " + text[0].toLowerCase() + text.slice(1).replace(/^VERY/, "very") : text;
}
/** Weapons that can still grow: the ones you use most come first. */
export const canEvolve = (ids, evo, used = {}) => ids.filter((id) => (evo[id] || 1) < STAGES).map((id, i) => ({ id, i })).sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0) || a.i - b.i).map((q) => q.id);
/** Monsters get a bit tougher as your weapons grow, so the fights stay fun. The secret level is a treat, so they do not grow for it. */
export const grown = (evo) => 1 + 0.035 * Object.values(evo).reduce((s, n) => s + (n >= SECRET ? 0 : n - 1), 0);
/** Bosses also size up your best weapon, so a star 9 or 10 still has a real fight on its hands. */
export const bossGrown = (evo) => 1 + 0.04 * (Math.min(STAGES, Math.max(1, ...Object.values(evo))) - 1) ** 2;
