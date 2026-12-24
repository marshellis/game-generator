// Evolving weapons: after every power-up you pick one weapon and it climbs to its next stage. Five stages each: a new name, new colours, a bigger show and a stronger hit.
// main.js runs a weapon "inside" its stage (see enter()), and dye in world.js repaints every glow, spark, flame and shockwave it makes.
export const STAGES = 5;
export const STRONG = [1, 1.3, 1.65, 2.1, 2.7], WIDE = [1, 1.12, 1.26, 1.42, 1.6];
// names for stages 1 to 5, then [light, main] colours for stages 2 to 5
export const EVO = {
  fire: { names: ["Fire", "Blue Flame", "Twin Dragons", "Star Fire", "Phoenix"], look: [["#e0f6ff", "#2a8cff"], ["#e6ffd0", "#2fd84a"], ["#ffe0ff", "#c040ff"], ["#fffbe0", "#ffb400"]] },
  shield: { names: ["Shield", "Emerald Shield", "Mirror Shield", "Angel Shield", "Shield of Legends"], look: [["#e0ffe8", "#28d878"], ["#ffffff", "#b8d4ff"], ["#fff8d8", "#ffcf4a"], ["#ffe0fb", "#ff4ad0"]] },
  ice: { names: ["Ice", "Deep Ice", "Crystal Prison", "Aurora Ice", "Absolute Zero"], look: [["#e0f0ff", "#2a6cff"], ["#ffe8ff", "#c878ff"], ["#e8fff0", "#30f0a8"], ["#ffffff", "#dcf6ff"]] },
  meteor: { names: ["Meteor", "Frost Comet", "Poison Moon", "Falling Star", "Planet Crusher"], look: [["#e0faff", "#30b8ff"], ["#f0ffc0", "#80e020"], ["#fff6d0", "#ffc020"], ["#ffe0f0", "#ff2060"]] },
  web: { names: ["Web", "Venom Web", "Fire Web", "Electric Web", "Galaxy Web"], look: [["#eaffd0", "#6ae030"], ["#fff0c0", "#ff6a20"], ["#ffffe0", "#ffe020"], ["#f4e0ff", "#9a40ff"]] },
  gun: { names: ["Finger Blaster", "Ice Blaster", "Plasma Blaster", "Gold Blaster", "Star Destroyer"], look: [["#e4faff", "#38c0ff"], ["#e4ffd8", "#40ff50"], ["#fffbd8", "#ffcc10"], ["#ffe0ff", "#ff40f0"]] },
  bolt: { names: ["Zap", "Blue Thunder", "Violet Thunder", "Red Lightning", "Wrath of the Sky"], look: [["#e8f8ff", "#3aa0ff"], ["#f6e6ff", "#a850ff"], ["#ffe8e0", "#ff3030"], ["#ffffff", "#fff2a0"]] },
  wind: { names: ["Tornado", "Sand Storm", "Fire Tornado", "Shadow Twister", "Hurricane King"], look: [["#fff4d0", "#e8b040"], ["#fff0b0", "#ff5a18"], ["#f0d8ff", "#7a30e0"], ["#ffffff", "#40e8ff"]] },
  quake: { names: ["Quake", "Crystal Quake", "Lava Quake", "Jade Quake", "World Breaker"], look: [["#f8e4ff", "#b060ff"], ["#ffe8a0", "#ff4a10"], ["#e4ffe8", "#20c880"], ["#fffbe0", "#ffd030"]] },
  beam: { names: ["Dragon Beam", "Sea Dragon Beam", "Jungle Dragon Beam", "Shadow Dragon Beam", "Golden Dragon Beam"], look: [["#e0ffff", "#20b0ff"], ["#f0ffd0", "#40e040"], ["#f4dcff", "#8a30ff"], ["#ffffe8", "#ffc010"]] },
  blade: { names: ["Moon Blade", "Blood Moon", "Jade Moon", "Sun Blade", "Eclipse"], look: [["#ffe4e4", "#ff3048"], ["#e4ffec", "#20e088"], ["#fffbd0", "#ffb010"], ["#ffe8ff", "#d040ff"]] },
  punch: { names: ["Dragon Fist", "Ocean Fist", "Titan Fist", "Thunder Fist", "Fist of the Sun"], look: [["#e0f8ff", "#2090ff"], ["#ecffd8", "#50c830"], ["#f8ecff", "#a050ff"], ["#fffde0", "#ffc820"]] },
  geyser: { names: ["Lava", "Blue Lava", "Acid Geyser", "Star Geyser", "Volcano God"], look: [["#e0f4ff", "#2080ff"], ["#f4ffc0", "#90e818"], ["#ffe6ff", "#e050ff"], ["#fff8d0", "#ff2a10"]] },
  stars: { names: ["Star Swarm", "Ice Stars", "Rose Stars", "Neon Stars", "Supernova"], look: [["#eafaff", "#50c8ff"], ["#ffe8f2", "#ff5aa0"], ["#eaffe0", "#50ff60"], ["#ffffff", "#ffd860"]] },
  swords: { names: ["Sword Rain", "Fire Swords", "Royal Swords", "Holy Swords", "Thousand Blades"], look: [["#fff0d0", "#ff6a20"], ["#f4e8ff", "#8a50ff"], ["#fffff0", "#ffd84a"], ["#ffe8ee", "#ff3060"]] },
  hole: { names: ["Black Hole", "Blue Void", "Green Void", "Red Giant", "Big Bang"], look: [["#dcf0ff", "#2068ff"], ["#e4ffdc", "#28d850"], ["#ffe8d8", "#ff3a20"], ["#ffffff", "#ffd050"]] },
  rock: { names: ["Rock Star", "Punk Rock", "Heavy Metal", "Electric Solo", "World Tour"], look: [["#e8ffd8", "#50ff30"], ["#ffe4d8", "#ff4020"], ["#e0fbff", "#20d0ff"], ["#fffbd8", "#ffc818"]] },
  laser: { names: ["Laser Storm", "Red Lasers", "Blue Lasers", "Violet Lasers", "Rainbow Lasers"], look: [["#ffe4e0", "#ff2a30"], ["#e0f4ff", "#2090ff"], ["#f6e4ff", "#b040ff"], ["#ffffff", "rainbow"]] },
  blizzard: { names: ["Blizzard", "Night Blizzard", "Crystal Blizzard", "Aurora Blizzard", "Ice Age"], look: [["#e0e8ff", "#4060ff"], ["#ffe8fc", "#e070ff"], ["#e4fff4", "#30ffb0"], ["#ffffff", "#c8f4ff"]] },
  storm: { names: ["Thunder Storm", "Fire Storm", "Toxic Storm", "Violet Storm", "End of Days"], look: [["#fff0d0", "#ff7020"], ["#f0ffd0", "#80e820"], ["#f8e8ff", "#b050ff"], ["#ffe8e8", "#ff2040"]] },
};
/** What the next stage adds, in a few words. */
export function gains(id, stage) {
  if (id === "shield") return ["", "Lasts longer", "Easier to bounce shots back", "Blocking heals you", "Perfect blocks blast everyone"][stage - 1];
  if (id === "fire") return ["", "Hits harder", "Two little dragons, and it burns monsters nearby", "One more fireball every shot", "Your fire grows wings and explodes"][stage - 1];
  return ["", "Hits harder and wider", "Splashes onto monsters nearby", id === "beam" ? "Lasts much longer" : "Strikes twice", "Ends in a giant blast"][stage - 1];
}
/** Weapons that can still grow: the ones you use most come first. */
export const canEvolve = (ids, evo, used = {}) => ids.filter((id) => (evo[id] || 1) < STAGES).map((id, i) => ({ id, i })).sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0) || a.i - b.i).map((q) => q.id);
/** Monsters get a bit tougher as your weapons grow, so the fights stay fun. */
export const grown = (evo) => 1 + 0.035 * Object.values(evo).reduce((s, n) => s + n - 1, 0);
