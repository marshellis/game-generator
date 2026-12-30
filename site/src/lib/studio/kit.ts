// What a game made here can use, told to Game Maker each time it reads a game: so a library or a feature that is new on the site is known the
// moment it is live, and its own notes can never be older than the site. Say only what works today.
import { LIBRARIES } from "../arcade-libs";
import type { Limits } from "./access";
import { FREE_WORDS } from "./ours";
import { KINDS } from "./start-kinds";

const CAN = [
  "Everything the site's SDK does for a game that needs no server: /arcade/_sdk/marshellis.js and /arcade/_sdk/rounds.js, and MGRounds.end({ won: false, at: 2 }) when a round ends: won or not, and in which part of the game (1 to 20: the level, the wave). Name the parts in game.json, \"stages\": [\"The cave\", \"The lake\"], so that the maker can see later where players lose.",
  "Save with mg.save() and mg.load(): 64 KB. On the site a child in a family goes on from there on another device.",
  "Leaderboards: \"boards\" in game.json, at most 4, then mg.submitScore(). Here, while the game is being made, they are empty and nothing is kept.",
  "Learning questions as part of play: mg.askQuestion(). Here it always answers { asked: false }, so open the door then too. Brain breaks come by themselves after MGRounds.end().",
  "Playing online with friends, 2 to 8, who join with a code: const room = await mg.playTogether(). The page shows the screens for the code; never make your own. In game.json: \"players\": {\"min\": 1, \"max\": 4, \"online\": true} and \"together\": {\"max\": 4, \"words\": [\"jump\"]}. It answers null when they cancel: then go back to the title, and always let one person play alone. room.me, room.host, room.players [{n, name}], room.send(data, to?), room.on(\"message\", (data, from) => {}), room.on(\"players\", ...), room.on(\"closed\", ...), room.leave(). `data` is numbers, true, false, null, words from \"words\" (3 to 24 letters), and lists or objects of them, whose keys are 1 or 2 letters or in \"words\". At most 20 a second, 3,500 characters each. Let the host decide what happens (room.host can move to somebody else) and send the state; the others send what they press. To try it, open the game in two windows.",
  "A robot plays every version on a laptop's and a phone's screen and says what is wrong (robotSays). It needs to know how your game is played, so end the game's script with `window.MGPlay && MGPlay({ see: () => ({ screen, score, x: me.x }), controls: [{ does: \"goes left\", keys: [\"ArrowLeft\"], touch: { on: \"#left\" }, then: (a, b) => b.x < a.x }], win: () => ({ keys: [\"ArrowRight\"], touch: { x, y } }), lose: () => ({}), seconds: 60 })`. `see().screen` is \"title\", \"play\", \"paused\", \"won\" or \"lost\"; the rest are numbers `then` compares, before (a) and after (b) that control was held for `ms` (300). `touch`: {on: a button}, {x, y} in screen pixels, {x, y, dx, dy} a swipe, or a list for more fingers. `tap: true`: pressed once, not held. `win` and `lose` answer what a good and a bad player hold down NOW, asked 15 times a second: look at the game and say which keys and which touch, never change the game in them. No win, only a score: `endless: true`, and `see` gives `score`. A 3D game that locks the mouse: `look: [dx, dy]`. When the game changes, change this with it. On the site itself MGPlay does not exist and nothing of this runs.",
  "Pictures drawn in code or as .svg files, and sounds made with Web Audio: you can make these yourself.",
  "Pictures (png, jpg, gif, webp), sounds (mp3, ogg, wav, m4a), fonts (woff2, woff, ttf) and 3D models (glb) that the maker adds on this page, under \"Pictures and sounds\". They are in `assets`; use them by path, like \"dragon.webp\". They stay with the game: never send them, and you cannot see or hear them, so ask what is on them.",
  "Shared libraries: a script tag with the address in `libraries`, those named in `after` first. They do not count to the size. Never paste a library into the game.",
];
const OWN = [
  "This game was on the site before, and AUTHOR made it. Somebody else who wants to change it asks AUTHOR first.",
  `In its game.json only ${FREE_WORDS} can change here.`,
  "Keep how it saves: if it loads /arcade/_sdk/storage.js it uses localStorage, which works for this game; never add mg.save() to such a game. Keep its own names for saves and boards.",
  "Change what was asked and leave the rest as it is, so that it can be brought together with changes from somewhere else.",
];
const CANNOT = [
  "Online: no chat, no text that somebody types, no place to type at all in such a game, no playing with strangers, and nothing is kept when everybody has left.",
  "No Unity or Godot here. Those games are made through canopy.",
  "No server of its own, no other website, no camera and no microphone.",
];
const FROM_START = "A game that began as one of our starting games has all that every game needs in base.js: the screen, keys, touch buttons, a stick, sound, pause, best score, the end of a round. Read the top of base.js, and make changes in game.js with `edits`: never send base.js again, or all of game.js when a part of it changes. Keep its slug, in game.json and in Game({ slug }): nobody sees it, and a version with another one is refused. Make it the maker's own: another title, who you are, what you meet, colors, levels and the cover. Keep the robot's part at the end of game.js true when the controls or the goal change.";
/** `author`: this is one of the site's own games, and who made it. */
/** `empty`: nothing is made yet, so a start is worth choosing. */
export const kitFor = (l: Limits, author?: string, empty = false) => ({
  ...(empty && { starts: { how: "Whole games that play well already, with sound, pause, touch, a win and a lose. When one is close to what the maker wants, take it with page_startFrom: they can play at once. Then change it with `edits` in page_changeGame, small ones first. When none is close, send your own with page_tryGame.", kinds: KINDS } }),
  ...(author && { thisGame: OWN.map((x) => x.replace("AUTHOR", author)) }),
  libraries: LIBRARIES.map(({ src, gives, after }) => ({ src, gives, ...(after && { after }) })),
  limits: { files: l.files, kilobytesOfText: Math.floor(l.bytes / 1000), kilobytesOfPicturesAndSounds: Math.floor(l.gameAssets / 1000) }, can: author ? CAN : [...CAN, FROM_START], cannot: CANNOT,
  whenItCannot: "Say so plainly, offer what comes closest, and send it to the people who build this site with page_makeWish, once. Then it can become possible for everybody.",
});
