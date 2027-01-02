# Architecture

games.marshellis.com is a kids' games site with a family platform on top: parents set time limits and a learning mix,
children earn play time by answering questions and solving puzzles, and every game - including third-party and multiplayer
ones - runs under those rules.

## 1. The pieces

```
                         parent / child browser
                                  |
        https://games.marshellis.com  (Vercel: Astro 7, static + serverless)
        |  pages: puzzles, /arcade, /family (parent), /store, /profile
        |  API:   /api/auth/*  /api/scores  /api/leaderboard  /api/me*  /api/family/*  /api/health  /api/admin/backup
        |                                   |
        |  wrapper page /arcade/<slug>/play |            Upstash Redis (Vercel Marketplace)
        |  = the HOST: owns clock, gate,    +----------> accounts, households, profiles, learning data, scores
        |    picker, relay                              (nightly encrypted backup -> GitHub artifact)
        |        ^   postMessage allowlist
        |        v
        https://play.marshellis.com  (same deployment, different origin: NO cookies, NO site access)
        |  the games themselves: /arcade/<slug>/index.html   (+ _sdk/marshellis.js, compat.js, rounds.js)
        |
        +--> realtime servers on Fly.io  (battle-royale-server, galaga-server, hide-and-seek-server, above-treeline-server, nexus-server, hand-wizard-server)
        |        verify a signed GAME PASS offline; drop the player when it expires
        +--> small two-player games through a relay, rocket-arena-server /peer (snowball-arena, net-rally, ragdoll-siege, glass-bridge)
```

Two repos' worth of code live here: `generator/` (TypeScript puzzle generators, run by a human/agent, writes JSON into the site)
and `site/` (the Astro app). Game servers live in their own repos under the `marshellis` org.

## 2. Trust boundaries (the rules that matter)

1. **Games are untrusted code** (kids, AI, outside publishers). They run on `play.marshellis.com`, a different origin from the
   site, so they have no cookies and cannot call the family API. They talk to the platform only through the wrapper page, which relays
   an allowlist (`RELAY` + `relayAllowed` in `_sdk/marshellis.js`): identity, scores for *the boards their game.json lists*, the play clock,
   learning questions, and a game pass for a well-formed room. Parent, billing, profile-management and store routes are never relayed.
   Each game's files carry a content policy made from its `game.json` (`src/lib/arcade-policy.ts` -> `vercel.json`): its own files, its own servers.
   Isolated games also have no origin, so not even another game's saves are in reach, and are served from releases that never change
   ([arcade-origin.md](arcade-origin.md)). The server can stop any game, or go back a release, at the next tick.
2. **The wrapper page enforces limits, not the game.** It meters play time while a game is on screen, shows the time-up screen and brain
   breaks over the frame and unloads the game at the limit. A game that ignores the SDK entirely is still limited. (Round-based breaks
   need the game to call `MGRounds.end()`.)
3. **The server is the source of truth for time.** The client reports seconds; the server credits at most the wall-clock gap
   (`wallet.ts`). Earned time comes only from checked answers (HMAC-signed question tokens) and capped puzzle completions.
4. **Destructive parent actions need the password** (delete a child, cancel billing) even with the 30-minute parent cookie; every
   state-changing request with a foreign `Origin` is refused (`src/lib/origin.ts`).
5. **Secrets are separate on purpose:** `SESSION_SECRET` signs logins/cookies; `GAME_PASS_SECRET` is shared with game servers and can only
   mint/verify passes, so a compromised game server cannot forge site logins.
6. **Fail closed:** no `SESSION_SECRET` -> nothing is signed, nobody is a guest or a child.

## 3. Identities and time

| Who | How identified | Time rules |
|---|---|---|
| Parent | `mg_parent` cookie (30 min; in the browser every one of these names starts with `__Host-`, `lib/cookies.ts`) after password; `mg_household` marks a linked device (1 year) | n/a |
| Managed child | `mg_session` (set by "Who's playing?" via the household cookie, optionally a PIN) | the parent's settings: free minutes + earned minutes, daily cap, hard/soft, brain-break cadence, subjects |
| Account without a family | `mg_session` after nickname + PIN | made 2026-12-25 to 27: a guest's daily allowance, one per account; older ones: no limit. No new ones are made |
| Guest | signed `mg_guest` cookie, minted on first `play/status` | flat daily allowance, `GUEST_PLAY_MIN` (default 15), cannot earn more; offered a grown-up's page and a brain break that keeps nothing |

Day boundaries: a child's day is the household timezone's calendar day; a guest's day is UTC.

## 4. The learning loop

`wrapper page` -> `gate()` before the game loads -> if the child has no time left (soft limit) a **brain break** (`learn/next` ->
`learn/answer`) earns minutes at the parent's ratio -> the game loads -> the clock ticks while it is on screen (`play/tick`, every 15 s,
only while the tab is visible) -> `MGRounds.end()` counts rounds ("break every N rounds") -> at the limit the host raises the gate over
the frame. Puzzle pages feed the same wallet through `learn/report` (capped per day). A worksheet also reports how the first check of each answer went,
skill by skill, and that is what moves mastery. Why, and what counts as knowing: [learning.md](learning.md).
A break always ends: when no question can be served (`learn/next` refuses: the plan's daily questions are used up, or no subject has any) the
status reason is `limit`, never `learn`; the clock stops while a break or the time-up screen is showing; and one finished round asks for at most one
break (`breakRound` in the day record), however often the page is reloaded. Pinned by `site/test/sim/breaks.sim.test.ts`.

**What a break teaches** (`docs/learning-content.md` for the content rules):
- The child picks one of two skills (`learn/next?choose=1`), then answers. A miss shows the right answer and a one-line "here's how" until
  they tap "Got it"; the skill comes back once in the same break, free of the plan's daily count. Nothing is taken away.
- *How hard*: a working level per subject (`family/level.ts`, `data:<child>:level`) starts a grade below the birth year's, moves fast for five
  answers, then settles where the child is right about 4 times in 5. The parent's offset shifts it and makes the target harder or gentler.
- *Learned*: Bayesian knowledge tracing (`family/mastery.ts`). It assumes an unlearned skill is still answered right half the time (1 in 4 by
  guessing, more by half-knowing). `test/learning.test.ts` simulates children to prove it.
- *Steps*: learned at grade 1 numbers is not learned at grade 4 numbers. When a skill's questions get harder it is growing again, with a head start (`atStep`).
- *Reviews*: a mastered skill returns after about 2, 7, 21 and 60 days (at most one question in three); a miss can send it back to practice.
- *No repeats* within a child's last 50 questions (`data:<child>:quiz`, which also holds the questions waiting for an answer, so an
  answer only counts for the child it was served to).
- *In-game questions*: `mg.askQuestion()` asks one as part of play. The page draws and checks it; the game never sees the question or the
  answer, and it does not count as the round's break.

Question lists are `family/bank/`, generators `family/questions.ts`, the skill map `family/skills.ts`.

## 4c. Learning profile and goals

Off for each child until their parent reads a short notice on `/family` and turns it on (`family/learner.ts` `NOTICE`; the version and time are
kept). Bump `NOTICE_VERSION` only when *what is kept* changes: every profile then pauses until the parent has read the new text.
- One record, `data:<child>:learner`: interests (up to 5), skills to get better at (up to 2), read aloud, shorter breaks, goals, badges.
  All ids from closed lists; no text can be typed in. Turning it off deletes it at once; export and delete cover it.
- Strong / growing / needs practice / not tried is worked out from mastery, never stored.
- **Goals** (3 from the parent, 1 from the child, on every plan): learn a skill, practice N days a week, move up a level. Progress is computed after
  each answer (`settleGoals`); nothing can tick one by hand, and moving a level by hand moves the goal with it. A goal never changes play time.
- About half the questions serve a goal, starting with what the skill builds on, and the break says which goal it is for. Interests theme word problems.
- `/profile` (`learner-client.ts`) is the child's view, `/family` (`learner-family.ts`) the parent's. A child is not shown a goal whose date passed.
  The SDK never passes goals on to a game. Questions are read aloud only with a voice on the device, so no text leaves it.

- **Challenge a friend** (`ChallengeFriend.astro`, in every `GameHeader`): a link to the page plus `?c=1` and maybe `&beat=<number>`. The number is what the game passed to
  `submitScore` on its own board, handed to the page (`onScore`) and not to the site.

## 4b. Multiplayer

Realtime servers verify a signed pass offline (`docs/game-pass.md`): the pass names the player (the browser's name is ignored) and
carries the parent's time limit as its expiry. At expiry the server closes with code 4003; a connected child who earns more time renews
the pass in-band. Servers accept guests (anonymous "Player N") unless `GAME_PASS_REQUIRED=1`.
Net Rally, Ragdoll Siege, Snowball Arena and Glass Bridge's fallback need no server of their own: a party code is claimed on the relay
(`relay.js` in rocket-arena-server, `_sdk/peer-relay.js` here). Never connect two browsers directly: it shows each player's network address.

## 5. Storage (Redis keys)

| Key | Holds |
|---|---|
| `user:<name>` | legacy/child account record (PIN hash, avatar) |
| `profile:<name>` | managed-child profile (household, birth year, settings) |
| `parent:<email>` -> id, `parentid:<id>` | parent account |
| `hh:<id>` | household (timezone, profiles) |
| `ent:<householdId>` | what the family has bought, each with what it gave ([money.md](money.md)) |
| `gift:<scrambled code>` | a gift code: product, days, uses left |
| `data:<child>:day:<date>`, `:mastery`, `:ans:*`, `:done:*`, `:lock` | per-child wallet day, mastery, answer/replay guards, write lock |
| `guest:<id>:day:<date>` | a guest's spent time (written only for requests that already carry the cookie) |
| `completions:<user>` (hash), `leaderboard:<game>` (zset) | puzzle completions, scores |
| `data:<name>:bests`, `data:<name>:today:<date>` | scores that are not on a board; minutes today for an account without a family |
| `seen:<who>` | the month an account was last used ([data-retention.md](data-retention.md)) |
| `near:*` | tries and new accounts per connection, under a scrambled name that changes daily (`profile/place.ts`) |
| `rep:*` | counts and error kinds waiting to be reported ([logging.md](logging.md)); no accounts, not backed up |
| `games:state` | which games are stopped, and which release of an isolated game is live (`src/lib/game-state.ts`) |
| `studio:*` | the game studio: who has access, each family's games, every kept version's files ([studio.md](studio.md)) |
| `lockout:*`, `plock:*`, `slock:*`, `claimlock:*` | brute-force counters (account PIN, parent password, profile switch, claims per parent); all go through `profile/tries.ts` |
| `stripe-ev:*`, `store:*`, `health:ping` | webhook replay guard, app-store submissions, health probe |

`family/kv.ts` is the interface; production is Upstash, tests/e2e use the in-memory twin (`E2E_MEMORY=1`, never on the live site).
What depends on Vercel is in one place each, and a container of the same site is checked every week: [hosting.md](hosting.md).
Read-modify-write on one child's data is serialised by a short `nx` lock (`play.ts: locked`) because Redis here has no compare-and-set.

## 6. Generated puzzle games

`generator/src/games/<game>/` implements the `GameModule` contract (`framework.ts`): `generate` (deterministic per seed),
`validate` (independent re-check from the output alone), `difficultyFor(grade)`, plus `emoji`/`skill`. `registry.ts` lists modules;
`npm run manifest` derives `site/src/data/games.json` for the site; `generateCatalog` refuses to write an item that fails `validate`.
The site renders each game (component + client island + play/print/answer routes) from JSON content collections (`src/content.config.ts`).

## 7. Code map

| Area | Where |
|---|---|
| Family platform (pure handlers over `KV`) | `site/src/lib/family/*`, routed by `router.ts`, served by `src/pages/api/family/[...path].ts` |
| Accounts/scores (legacy) | `site/src/lib/profile/*`, `src/pages/api/{auth,scores,leaderboard,me,completions}` |
| Browser platform code | `site/public/arcade/_sdk/{marshellis,compat,rounds,host-bridge}.js` |
| Logs, error and usage reports | `site/src/lib/report/*`, `src/middleware.ts`, `src/pages/api/{beacon,admin/canopy-report}.ts` |
| Arcade discovery + wrapper | `site/src/lib/arcade-manifest.ts` (game.json, the one place a game is described), `site/src/lib/arcade.ts`, `src/pages/arcade/[slug]/play.astro` |
| Releases, the stop switch, the check of a game's files | `site/src/lib/{arcade-release,game-state,bundle-check,bundle-approval}.ts`, `site/scripts/{releases,check-bundle}.mjs` |
| Ops endpoints | `src/pages/api/health.ts`, `src/pages/api/admin/games.ts`, `src/pages/api/admin/backup.ts`, `src/lib/{health,backup.mjs,origin,e2e}.ts` |
| Tests | `site/test` (unit + `sim/`), `site/e2e` (Playwright, incl. `multiplayer/`), `generator/test` |
| CI | `.github/workflows/`: `deploy.yml` (test + build + deploy), `e2e.yml`, `e2e-multiplayer.yml`, `live-smoke.yml`, `health.yml`, `backup.yml` |
