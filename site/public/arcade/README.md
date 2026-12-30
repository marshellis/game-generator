# Arcade - how to add a game

This folder holds **arcade games**: self-contained HTML/JS games shown in the site's Arcade (`/arcade`). Unlike the generated puzzle
games they are not grade-calibrated and not daily. To add one: drop in one folder and open a PR. Green CI merges and deploys.
How the platform around them works: [`docs/architecture.md`](../../../docs/architecture.md).

## The contract

One folder named with the game's **slug** (kebab-case) containing `index.html`, `game.json`, and any assets:

```
site/public/arcade/<slug>/
  index.html     # runs on its own, no build step (a built bundle is fine: keep the source in its own repo and say which commit, see Built games)
  game.json      # manifest, below
```

- Use **relative** asset paths (`./sprite.png`). Everything the game needs lives in its folder (plus the platform scripts under `/arcade/_sdk/`).
- Folders starting with `_` (`_sdk`, `_template`) are not games. `_template/` is a complete working example - copy it.
- **Where it runs:** on the isolated origin (`play.marshellis.com`), inside a sandboxed iframe on the wrapper page. The game has **no
  cookies and cannot call the site's API directly**; the wrapper relays an allowlist.
- **Saving:** a new game says `"isolated": true` (the template does) and saves with `await mg.save({ level: 3 })` and `await mg.load()` (anything JSON, 64 KB
  per game and player). A child in a family goes on from the same place on another device or in the phone app; a guest's save stays in their browser.
  Call `load()` once, when the game opens, and wait for it: with saves on two devices the page asks the child which one they want. An isolated game has no `localStorage`: touching it throws. A Unity or Godot build, or a game that uses the camera, cannot be isolated:
  it leaves the key out and `localStorage` works. A game that already saves in `localStorage` names its keys, `"storage": ["best"]`, and loads
  `/arcade/_sdk/storage.js` first in `<head>`: it goes on as before, and players keep what they had.
- **No camera or microphone** by default. A game that plays with the camera says `"camera": true` in its `game.json`; `hand-wizard` is the
  example: pictures are read on the device and never sent.
- **Nothing in your game controls time limits.** The wrapper page meters play time, shows the time-up screen and brain breaks over the
  game and unloads it at the limit - for every game, whether or not it cooperates.

## Shared libraries

Libraries the site hosts once, for every game: load them with a script tag and do not copy them into your folder.

```html
<script src="/arcade/_lib/three-0.128.0/three.min.js"></script>      <!-- the global THREE -->
<script src="/arcade/_lib/three-0.128.0/GLTFLoader.js"></script>     <!-- only if you load .glb models -->
```
The list, with what each one gives, is `site/src/lib/arcade-libs.ts`. **To add one:** a new folder `_lib/<name>-<version>/` with the file as its makers
publish it, its `LICENSE.txt`, and a line in that list. Game Maker reads the list each time it opens a game, so it knows a new library as soon as it is deployed.
A folder never changes: a newer version is a new folder, and the old one stays for the games that use it.

## Built games

A game made in another repository says from where: `"source"` in `game.json`, written by `npm run label <game> <checkout>` (in `site/`) each time a new build is copied here. A test
fails when the files changed and the label did not, so never edit a built game here: change its source and build again. The files of Unity and Godot games are not in git: the same
command uploads them, and `npm ci` or `npm run games` fetches them ([docs/unity.md](../../../docs/unity.md)).

## `game.json`

Everything the site knows about your game is in this one file: there is no list anywhere else to edit. A key it does not know is an error, and
**what you do not ask for you do not get** (`site/src/lib/arcade-manifest.ts` is the full definition).

```jsonc
{
  "schema": 2,
  "engine": "web",                         // web, unity or godot
  "isolated": true,                        // web games without a camera: see Saving above
  "capabilities": {                        // leave out what you don't need
    "camera": true,                        // may ask the player for the camera. Nobody gets the microphone
    "connect": ["wss://my-server.fly.dev"],// your own server: the host, nothing after it
    "rooms": ["my-room"],                  // rooms you ask a game pass for
    "peer": true                           // old: two browsers connected directly. Not for new games: use _sdk/peer-relay.js
  },
  "entries": [{                            // one per game: one card, one page (/arcade/<slug>/play)
    "slug": "space-blaster",               // the first one is always the folder's name
    "path": "index.html",
    "title": "Space Blaster",
    "short": "Dodge the asteroids.",       // the line on the card, 60 characters or fewer
    "description": "Dodge the asteroids for as long as you can. The longer you last, the faster they come.",
    "emoji": "🚀", "author": "Theo",
    "createdAt": "2026-06-22",             // YYYY-MM-DD, drives the NEW badge
    "shelf": "jump",                       // move, sports, racing, jump, party, adventure, think or battle
    "input": ["keys", "tap"],              // camera, keys (keyboard or mouse), tap, pencil
    "players": { "min": 1, "max": 4, "online": true },   // or "sameDevice": true; leave max out if you don't know
    "phone": "yes",                        // yes, no or unsure
    "tags": ["shooter"], "minAge": 7,      // minAge: 3, 5, 7, 10 or 13, the "7+" on the card (docs/ages.md says how to pick)
    "stages": ["World 1", "World 2"],                    // optional: names of its parts, for MGRounds.end({ won, at })
    "together": { "max": 4, "words": ["jump"] },         // optional: online with friends, mg.playTogether() (docs/online-rooms.md)
    "notes": ["Scary"],                    // what a parent wants to know first: Blood, Shooting, Fighting... (docs/ages.md)
    "controls": "Arrows to move.",         // optional
    "cover": "cover.webp",                 // optional: a picture in this folder
    "boards": [{ "id": "space-blaster" }]  // optional: see "scores" below
  }]
}
```

**Several games in one folder?** Give each its own entry (`hand-wizard` has ten, and a collection page): each gets its own card, page and boards.
Other keys: `retiredBoards` (a removed game's boards), `sharesBuildWith` (another folder whose files you use), `rewards`
(`{ "random": true }` if there are chests or spins; nothing random may be bought) and `checks` (known exceptions for the tests).
A `game.json` without `"schema"` is the old short form (`title`, `description`, `emoji`, `author`, `createdAt`, `tags`). It still works, for a game
that needs nothing from the site.

## Required: join the learning loop (2 script tags + 1 call)

Parents can ask for "a brain break every N rounds". For that a game must say when a round ends. In `<head>` (put `compat.js` first if
the game calls `/api/...` itself):

```html
<script src="/arcade/_sdk/marshellis.js"></script>
<script src="/arcade/_sdk/rounds.js" data-game="my-slug"></script>
```
and wherever a round / match / life ends (game over, win, death): `window.MGRounds && MGRounds.end();`
Better: `MGRounds.end({ won: false, at: 2 })`, won or not and in which part of the game (1 to 20: the level, the wave), with `"stages": ["The cave", "The lake"]` in `game.json`.
A family with the game studio then sees where players of its game lose, as totals.
(counts the round; the brain break is drawn over your game by the wrapper; safe to call repeatedly - calls within 2.5s are one round).
`arcade-contract.test.ts` fails a game that skips it; `e2e/rounds.spec.ts` proves it reaches a real child's brain break.
Engine exports (Godot/Unity) must call it from the engine's JS bridge (`reverse-zelda` is the one documented exception today).

## Optional: ask a question as part of play

A power-up, a locked door, an extra life: `const a = await mg.askQuestion({ subject: "math" })` (`math`, `logic`, `language`, `science`,
`spatial`, or leave it out). The page draws one question over your game at the child's own level, checks it, and earns and records it like a
brain break. Your game only hears `{ asked: true, correct, earnedSec }`, or `{ asked: false }` when nobody could be asked (a guest, no
questions left today, less than 10 s since the last one).

- Ask only when the player taps for it, and pause your game while you wait. Real breaks still come at the end of a round.
- On `{ asked: false }` open the door anyway: many players cannot be asked.
- A miss costs nothing. Do not take away lives, points or time for it.

`_template/` has it working (the star button).

## Optional: accounts, scores, passes

**Use the shared SDK - never write your own sign-in or call `/api/auth/*` yourself.** `flappy/` is the worked example.

```html
<div id="mg-picker"></div><div id="mg-chip"></div><div id="mg-account"></div><div id="mg-board"></div>
<script src="/arcade/_sdk/marshellis.js"></script>
<script>
  const mg = Marshellis.init({ game: "my-slug", chip: "#mg-chip", account: "#mg-account", board: "#mg-board" });
  // before each round:  if (!(await mg.gate())) return;     // parent limits + learning breaks (delegated to the wrapper)
  // round starts:       mg.startPlaying();
  // round ends:         mg.roundEnded(); mg.submitScore(score);   // submitScore is a no-op for guests
  // who is playing:     mg.who()  -> { username, avatar } or null (guest)
  // online with friends, no server of your own: const room = await mg.playTogether()   // null when they cancel - docs/online-rooms.md
  // online games with their own server:       const p = await mg.getPass("my-room")      // { pass } | { noTime: true } | null (guest) - docs/game-pass.md
</script>
```
(Using `mg.roundEnded()` directly replaces `MGRounds.end()`; use one.) Guests see "Playing as Guest [Sign in]": one tap away,
never in the way. The PAGE draws the sign-in screen, never your game: a game has no box to type a PIN into (a test fails if one does). For a button of
your own call `await mg.account()`; it resolves with who is playing now. **Guests are metered too** (default 15 min/day, then the page says to ask a grown-up), so do not build a login wall and do not treat a
guest as "unlimited". The "Who's playing?" picker lives on the wrapper page, not in your game (a game cannot switch profiles).

To post scores, list the board in `game.json`: `"boards": [{ "id": "<folder>" }, { "id": "<folder>-race", "order": "lower" }]`. A game can only touch
boards it lists, and their names start with its folder's name. `"order": "lower"` is for race times (whole numbers > 0). `"title": "Races"` names a board in the trophy case, for a game with several. Scores are client-trusted
(friendly boards).

### Your game's own server
Name it: `"capabilities": { "connect": ["wss://my-game-server.fly.dev"] }`, then run `npm run policy` (it writes the game's line in `vercel.json`; a test
fails if you forget). The browser lets a game load its own files and talk to its own servers, nothing else: put fonts, and libraries that are not [shared](#shared-libraries), in the game's folder, with
their licence. A game without a server needs none of this.

### Games that call the API themselves (legacy)
Load `<script src="/arcade/_sdk/compat.js"></script>` **first** in `<head>`. It relays same-origin `/api/...` fetches (`/api/me`, `/api/scores`,
`/api/leaderboard`, `/api/family/pass`) through the wrapper's allowlist so the game keeps working on the isolated origin. Anything not on the
allowlist gets a 403. New games should use the SDK instead. Games from outside publishers use the sandbox bridge (`_sdk/host-bridge.js`).

## Multiplayer
Realtime servers verify a signed game pass: [`docs/game-pass.md`](../../../docs/game-pass.md) and the copy-paste server kit in
[`marshellis/room-kit`](https://github.com/marshellis/room-kit). Peer-to-peer (WebRTC) games need `NETRALLY_ICE_SERVERS` for strict NATs.
Test it: [`site/e2e/multiplayer/README.md`](../../e2e/multiplayer/README.md).

## Big engines (Godot, Unity, ...)
A web export ships the engine: Godot's is a ~39 MB `index.wasm`. Fine for ONE game (`reverse-zelda`); do not commit the same engine into several
folders - host one shared copy or use Git LFS. `arcade-contract.test.ts` fails any other file over 10 MB. Keep the game's source in its own repo and
commit only the export. Unity: see `breachline` and [`docs/unity.md`](../../../docs/unity.md) (its data file is split into 9 MB parts that
its page joins).

## Checks before you open the PR
`cd site && npm test && npm run build`. `arcade-contract.test.ts` and `arcade.test.ts` validate the manifest, the learning-loop wiring, that no game
touches parent/billing routes, and the file-size guard. `npm run e2e` (Playwright) loads every game for real.
