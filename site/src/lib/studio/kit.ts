// What a game made here can use, told to Game Maker each time it reads a game: so a library or a feature that is new on the site is known the
// moment it is live, and its own notes can never be older than the site. Say only what works today.
import { LIBRARIES } from "../arcade-libs";
import type { Limits } from "./access";

const CAN = [
  "Everything the site's SDK does for a game that needs no server: /arcade/_sdk/marshellis.js and /arcade/_sdk/rounds.js, and MGRounds.end() when a round ends.",
  "Save with mg.save() and mg.load(): 64 KB. On the site a child in a family goes on from there on another device.",
  "Leaderboards: \"boards\" in game.json, at most 4, then mg.submitScore(). Here, while the game is being made, they are empty and nothing is kept.",
  "Learning questions as part of play: mg.askQuestion(). Here it always answers { asked: false }, so open the door then too. Brain breaks come by themselves after MGRounds.end().",
  "Pictures drawn in code or as .svg files, and sounds made with Web Audio: you can make these yourself.",
  "Pictures (png, jpg, gif, webp), sounds (mp3, ogg, wav, m4a), fonts (woff2, woff, ttf) and 3D models (glb) that the maker adds on this page, under \"Pictures and sounds\". They are in `assets`; use them by path, like \"dragon.webp\". They stay with the game: never send them, and you cannot see or hear them, so ask what is on them.",
  "Shared libraries: a script tag with the address in `libraries`, those named in `after` first. They do not count to the size. Never paste a library into the game.",
];
const CANNOT = [
  "No online play yet.",
  "No server of its own, no other website, no camera and no microphone.",
];
export const kitFor = (l: Limits) => ({
  libraries: LIBRARIES.map(({ src, gives, after }) => ({ src, gives, ...(after && { after }) })),
  limits: { files: l.files, kilobytesOfText: Math.floor(l.bytes / 1000), kilobytesOfPicturesAndSounds: Math.floor(l.gameAssets / 1000) }, can: CAN, cannot: CANNOT,
});
