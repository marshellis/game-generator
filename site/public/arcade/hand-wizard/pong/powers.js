// Ping Pong Smash abilities: you carry one attack and one defence. Playing well fills their meters; beating rivals unlocks more. No drawing in here.
/** need = how many rivals you must have beaten. For attacks: late = seconds the rival loses, slip = how much likelier they get it wrong, fool = chance they chase the wrong ball. */
export const ATTACKS = [
  { id: "fire", name: "Fireball", icon: "🔥", need: 0, color: 0xff6a20, text: "a super fast burning shot", slip: 0.3 },
  { id: "curve", name: "Banana Curve", icon: "🍌", need: 2, color: 0xffe040, text: "the ball bends a mile", late: 0.26, slip: 0.25 },
  { id: "thunder", name: "Thunder", icon: "⚡", need: 4, color: 0x70c8ff, text: "lightning freezes your rival's feet", late: 0.4, slip: 0.05 },
  { id: "ghost", name: "Ghost Ball", icon: "👻", need: 6, color: 0xc8a0ff, text: "the ball turns invisible", late: 0.3, slip: 0.32 },
  { id: "triple", name: "Triple Trick", icon: "🎱", need: 8, color: 0x60ffb0, text: "three balls, only one is real", fool: 0.55, slip: 0.08 },
];
/** save = works when you have already missed. The others start a moment before the ball arrives, if your paddle is too far away. reach = how much bigger your paddle counts. */
export const DEFENCES = [
  { id: "wall", name: "Shield Wall", icon: "🛡️", need: 0, color: 0x50b0ff, text: "a wall stops a ball you missed", save: true },
  { id: "magnet", name: "Magnet", icon: "🧲", need: 1, color: 0xff5070, text: "pulls your paddle to the ball", reach: 9 },
  { id: "slow", name: "Slow Time", icon: "⏳", need: 3, color: 0xa0f0ff, text: "the ball slows down so you can get there", clock: 0.25 },
  { id: "giant", name: "Giant Paddle", icon: "🏓", need: 5, color: 0xffb040, text: "a huge paddle until the point ends", reach: 2.6 },
  { id: "back", name: "Payback", icon: "🔁", need: 7, color: 0xff60e0, text: "a ball you missed flies back as a smash", save: true },
];
export const LISTS = { attack: ATTACKS, defence: DEFENCES };
/** The ability you picked, or the first one if that is still locked. */
export const chosen = (kind, id, beaten) => LISTS[kind].find((q) => q.id === id && q.need <= beaten) || LISTS[kind][0];
/** What did beating rival number `beaten` (1 to 8) unlock? */
export const unlocked = (beaten) => Object.entries(LISTS).flatMap(([kind, l]) => l.filter((q) => q.need === beaten && beaten > 0).map((q) => ({ kind, ...q })));
/** How much one good return fills the two meters (each is full at 1). Losing a point helps your defence, so nobody is stuck. */
export const charge = (s) => ({ attack: s.kind === "block" ? 0.05 : 0.13 + s.power * 0.05 + (s.timing === "perfect" ? 0.07 : 0), defence: s.kind === "block" ? 0.15 : 0.1 });
export const LOST = 0.2;
