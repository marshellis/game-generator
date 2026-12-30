# Testing and simulation

Six layers, cheapest first. Three checks are required on every PR: `test` (layers 1-3), `e2e` (layer 4) and `multiplayer` (layer 5); the last two skip what a change cannot touch.
Layers 4-6 are real-browser suites that also run nightly or on demand. Nothing needs real money, real children's data or
production credentials.

| # | Layer | Where | Runs | Proves |
|---|---|---|---|---|
| 1 | Unit | `site/test/*.test.ts`, `generator/test/*.test.ts` | every PR | pure handlers and generators |
| 2 | Simulation world | `site/test/sim/` | every PR | the whole server side + the real SDK, deterministic, with a hostile red team |
| 3 | Contract ratchets | `arcade-contract.test.ts`, `generator/test/conformance.test.ts`, `games-manifest.test.ts` | every PR | new games meet the platform's contract; registry, skills and content config can't drift |
| 4 | Real-browser e2e | `site/e2e/*.spec.ts` (`npm run e2e`) | PRs touching the site, nightly (Chromium + WebKit) | the real site in real browsers: every game, every puzzle, the learning loop, guests. A pull request that only touches games runs the once-per-game tests for those (`e2e/which.mjs`); anything shared runs them all, in three parts per browser |
| 5 | Multiplayer e2e | `site/e2e/multiplayer/` (`npm run e2e:mp`) | PRs touching games/platform, nightly | the REAL game servers + kids on separate devices + scripted players |
| 6 | Live smoke | `site/e2e/live-smoke.mjs` | daily, on demand | the deployed site: isolation, relay, CSP, in Chromium/WebKit/Firefox (read-only, guest) |

`node e2e/policy-sweep.mjs [https://games.marshellis.com]` opens all games for a few seconds each and lists what their content policies refuse (about two
minutes). Run it after changing `src/lib/arcade-policy.ts`.

Plus ops monitors that are tests of production: canopy's 15-minute `health` job and `health.yml` (every few hours) run the same probe (`test/health-probe.test.ts` proves it notices an outage) and the nightly `backup.yml`.


## A link to try a change
Bailey puts any branch on an address of its own, and gives a private link that opens on a phone, before the change goes live: `bin/bailey-vercel try <checkout>` in
the Bailey repo, about a minute.
- **It is the whole site with real server code and no real data.** Its storage is memory (`testCopy()` in `site/src/lib/e2e.ts`, `test/test-copy.test.ts`): it starts empty, and
  what you do there is forgotten after a while. A yellow line at the top says so. Real accounts do not exist there.
- **Online games** connect to the real servers, as a guest: the copy signs its passes with a key of its own, which they do not take.
- **Games load from the copy itself**, not from `play.marshellis.com`, so games that are not walled off run less locked in than on the real site. The browser tests check that part.
- The link has a key in it that opens every test copy. Give it to the person who asked. Never put it in a pull request or an issue: this repository is public.

## 1. Unit tests
Write one beside every new function. `cd site && npm test`, `cd generator && npm test` (the generator also runs `npm run typecheck`).

### Play checks (`site/test/play/`): does a control do what the player means?
Every new or changed control in a game (a throw, a dodge, a jump, a swipe) gets one, with the shared helper `site/test/play-check.mjs`. Games passed
their tests while real play was broken: one tidy move was tried, at the wrong speed, or nothing was checked at all. `npm run play` runs them alone.

```ts
await playCheck({
  game: "Pong", control: "smash",
  step: stepFrom("public/arcade/pong/game.js", /STEP = 1 \/ (\d+)/, (n) => 1000 / n), // or stepsOf([33, 50, 66], "camera pictures")
  moves: [{ name: "a fast swing", want: "smash", play: (run) => { /* a fresh game; run.vary(a, b); run.tick() for each step */ return whatTheGameDid; } }],
  neighbours: [{ name: "a slow push", want: "return", play: ... }, { name: "just moving over", want: "nothing", play: ... }],
});
```

- It refuses to pass with no checks, under 200 runs for a move or 100 for a neighbour, no neighbours, moves that never vary, or a game given no time.
- The time step comes from the game's own file. A game timed by a device (camera, screen) is run at several speeds.
- **Neighbours** are the moves most like this one that must not set it off: the dodge next to the throw, the easy throw next to the shot. Think of what
  a child does by accident, and vary speed, size, direction, handedness and shake as widely as real players do.
- `play` may return a promise, for a game whose code can only run inside a page.
- A share below the usual one needs a `why` and is printed as WEAK. Never lower one to get green: say what is weak, or fix it with the game's owner.
- **Say "tested" only with its print-out**, and repeat its WEAK lines. A real one: `play/real-stick.test.ts`.
- Robots in `e2e/` count their checks with `tally()` from the same file (no checks = exit 1) and check their word arguments with `oneOf()`.

## 2. The simulation world (`site/test/sim/`)
A deterministic miniature of production: the **real** handlers over in-memory storage, a clock the test owns, and browsers with cookie jars
that honour Max-Age and send `Origin` like a real browser.

| piece | what it is |
|---|---|
| `world.ts` | `createWorld()` - storage, secret, clock (`advance`, `setTime`), `browser(origin?)`, `tap` to observe every response |
| `actors.ts` | `Parent`, `Kid`, `Cheater`: reusable behaviours (`addChild`, `play(sec)`, `learn()`, `farmPuzzles()`, `upgrade()`) |
| `dom.ts` | `openTab()` - jsdom running the **real** `marshellis.js`/`compat.js` with timers and `Date.now` on the world clock; cross-origin iframe tabs with a faithful `postMessage` bridge; `tab.fire(sec)` simulates elapsed play |

Scenario files, one question each:

- `lifecycle.sim.test.ts` - the happy path as a story (signup -> play -> learn -> limit -> export -> delete).
- `adversarial.sim.test.ts` - red team: **one test per way to cheat or break in** (forged sessions, replayed parent cookies, tick bursts,
  puzzle farming, answer replay, webhooks, guests, concurrency, unauthenticated DB growth). A new feature gets its attacker here.
- `isolation.sim.test.ts` - a hostile game on the isolated origin (relay allowlist, origin guard), legacy games through `compat.js`, SDK robustness.
- `longrun.sim.test.ts` - 14 simulated days of mixed honest/idle/cheating kids against invariants, plus a 1500-call API fuzz ("no 5xx, no
  throw, no secret in any response"). Seeded: `SIM_SEED=123 npm test -- sim/longrun` replays a failure exactly.

Recipe for a new feature: (1) a lifecycle step, (2) an attacker in `adversarial`, (3) its routes in the fuzz table. Mutation-check important
tests (weaken the code, see the test fail) - the isolation suite was checked this way.

- `bundle-check.test.ts` - the check of a game's files (`npm run check:bundle <folder>`) against a bundle that breaks every rule, and who may approve what.
- `releases.test.ts`, `sim/game-state.sim.test.ts` - a release is named by its contents, an older one is brought along only if it is what it says, a
  stopped game leaves the screen at the next tick, going back changes the files and keeps the save.

## 3. Contract ratchets
- `arcade-contract.test.ts` - every game integrates with the platform or is on the **shrinking** legacy list; every game wires the learning loop
  (`rounds.js` + `MGRounds.end()`) or is a documented exception; no game may touch parent/billing routes; no stray >10 MB files.
- `generator/test/conformance.test.ts` - every registered game: deterministic, JSON-safe, passes its independent `validate()` (and the validator rejects a
  corrupted item), unique ids, grade coverage, difficulty rises with grade, all ~300 committed items re-validated, manifest in sync.
- `games-manifest.test.ts` - registry <-> skills <-> content config agree.

## 4. Real-browser e2e (`site/e2e/`)
The REAL site (`astro dev`, in-memory storage via `E2E_MEMORY=1` - never active on Vercel) in real browsers, games on a second origin
(`127.0.0.1`) exactly like production's `play.` host. `npm run e2e` (`BROWSER=webkit` for Safari's engine; first time `npx playwright install chromium`).
**Run one Playwright process at a time** (a shared dev server and shared `test-results/`).

- `studio.spec.ts` - the [game studio](studio.md): make, change, come back, ask to publish, our yes or no on the owner's page, play signed out, the family's link, take down, and who is refused. Canopy's chat panel is a stand-in.
- `arcade-games.spec.ts` - EVERY arcade game: loads on the isolated origin, renders, survives generic input, no uncaught errors, no cookies, no site
  access; a child with no time left never gets the game. Heavy 3D/wasm games get a lighter check (software GL is slow). (Found a real dungeon-crawler crash.)
- `hostile.spec.ts` - a game that means harm really runs in an isolated frame and tries everything: storage, cookies, the network, the camera, moving the
  page, the routes the page does not relay. Every answer must be no.
- `test/learning.test.ts` - question banks, and simulated children who prove mastery, reviews and levels; `sim/teaching.sim.test.ts` - a break end to end.
- `sim/learner.sim.test.ts` - learning profiles: consent, closed lists, goals over weeks; `e2e/learner.spec.ts` - the same through /family and /profile.
- `sim/devices.sim.test.ts`, `e2e/joining.spec.ts` - a device joins a family by code, both ways round; a new password by email. Browser tests on a computer that others use too: `E2E_PORT=4377 npm run e2e`, or you may be testing whatever copy already has port 4321.
- `e2e/claim.spec.ts` - a parent brings in an account a child already has: told what changes first, clear errors, scores and puzzles kept.
- `test/challenge.test.ts`, `e2e/challenge.spec.ts` - a challenge link holds nothing but a game and a number, and its reader is an ordinary guest.
- `rounds.spec.ts` - the learning loop reaches every game: a finished round produces a round tick and a brain break drawn over the game.
- `puzzles.spec.ts` - all six educational games solved through the real UI at g1/g4/g8: win, completion, mastery, earned time; a wrong board earns nothing.
- `learning-flow.spec.ts` - parent onboarding in the UI, password-gated delete, the kid loop, scores via SDK and compat, game pass, a REAL 60 s hard limit.
- `guest.spec.ts` - guests play every game with no wall; the guest limit blocks and offers a profile (fast-forwarded via the e2e-only
  `/api/e2e/guest-spend`, which 404s outside `E2E_MEMORY`).

In the merge queue `e2e` and `multiplayer` do not run again if they passed on the pull request's newest commit
(`.github/scripts/passed-on-pr.sh`). If they had not finished there, the queue runs them all itself.

## 5. Multiplayer e2e (`site/e2e/multiplayer/`)
See its [README](../site/e2e/multiplayer/README.md): real servers cloned from the org, production hosts redirected to them, real browsers **and** scripted virtual
players with real passes. Covers hide-and-seek, battle-royale, galaga, nexus (private server), snowball-arena, net-rally, ragdoll-siege: lobbies, host rules, host
migration, rate limits, server-enforced time limits, identity over p2p, and earn-time -> renew-pass.

## 6. Live smoke
`cd site && npm i --no-save playwright && npx playwright install chromium && node e2e/live-smoke.mjs [url]` (`BROWSER=webkit|firefox`, `EXPECT_ISOLATED=0` for a
same-origin build). Read-only.

`node e2e/studio-live.mjs [stand-in|chat|together]` (`together`: only playing with friends, two browsers and the real rooms server) is the [game studio](studio.md) on the live site with a test family: who is refused, make, change, come back on another
device, ask to publish (nobody can play it before an owner's yes, which a script cannot give), the family's link, new version, end the link; then it deletes its games and takes the access away. `chat` asks the real Game Maker. Secrets on stdin.

## 7. The studio's robot
`cd site && npm run robot` (about a minute and a half; `-- start` for only the nine games a maker can start from): does the robot that plays every studio game tell good ones from broken ones? `npm run robot -- hop` for some of them, `npm run robot -- --game <folder>` for what it says of any
web game. Not in CI: run it after a change to `_sdk/studio-play.js` or `try-client.ts`. CI plays every starting game, one good game and one broken one on the real page (`e2e/studio.spec.ts`). [studio.md](studio.md#the-robot-that-plays-each-version).

## What none of this can prove
- **Game rules and fun** - the games are the kids' code. "Works" means: starts, renders, responds, doesn't crash, obeys the platform.
- Real touchscreens and throttled background tabs (WebKit/Chromium in CI are engines, not devices): play-test on a real phone.
- Real Upstash/Stripe/Vercel behaviour (faked in tests; `health.yml` and live smoke watch production).
- Tamper-proof scores (client-trusted by design) and anything about a pass-less guest on a realtime server (see the runbook's known limits).

## Camera games on real hands
`site/test/fixtures/hands/` holds five photos of strangers' hands (two fingers crossed for skis, a wide V, pointing, a fist, open), free to share, each with its author, licence and
source in `credits.json`; `test/hand-photos.test.ts` refuses a photo without them. **Never a photo of anybody we know: this repository is public.**
`e2e/finger-photos.spec.ts` plays them to Finger Ski's own camera code, one picture every 33 ms of the game's clock: steering, brake, crouch, jump, pole, tricks.
A new trick or another hand game: `openTracker()` and `show()` in `e2e/hand-photos.ts` turn, move and swap the photos. Alone, about a minute:
`E2E_PORT=4391 npx playwright test e2e/finger-photos.spec.ts`. The made-up hands of `test/finger-ski.test.ts` are for the fine timing, a small V
and fingers side by side. The test cannot tell whether a source page is real or whose hand it is: look at both when a photo is added.

## Camera games send nothing about the picture
`node site/e2e/camera-privacy.mjs <folder with body.jpg hands.jpg face.jpg>` opens each of the ten camera games on the live site with a pretend
camera that shows a person, and lists everything the page sends. It fails on any request, socket, WebRTC or recording that is not the game's
own files or the calls every game makes (who is playing, the board, the play clock). Last run on the live site: 2026-12-25, all ten pass.
Run it again after a change to `site/public/arcade/hand-wizard/`. It plays alone; in Hand Wizard's online mode a friend is also sent where
your wizard's hands are and their shape (three numbers a hand, `o.tick` in `online.js`), never a picture.
