# Typing

`/typing`: 15 lessons, four games (falling words, race, battle, today's passage), a speed check and tricky-key practice. All in the browser:
`site/src/games/typing/`, pages in `site/src/pages/typing/`, styles in `site/src/styles/typing.css`.

| File | What it holds |
|---|---|
| `keys.ts` | which finger presses what, the lessons and their order, warm-up patterns |
| `stats.ts` | what is known about a player's keys, speed goals by grade, stars, the tip after a run. Pure |
| `words.ts` | the word pools (shared with the brain-break spelling bank) and the picker that favors hard keys |
| `passages.ts` | daily passages by level; the race and boss fights use their sentences |
| `targets.ts` | "first letter picks the word", for falling words and battle. Pure |
| `ui.ts`, `input.ts`, `store.ts`, `start.ts` | the typed line, on-screen keyboard, sounds, result card; key presses; saving; the card before a game |
| `learn.ts`, `timed.ts`, `falling.ts`, `battle.ts`, `hub.ts` | the screens |

**How it teaches.** Each letter typed updates that key's recent accuracy and speed. `need()` turns that into how much practice it wants, and
`pickWords()` weights words by it. A wrong key must be put right before going on, and only the first wrong press counts.
Speed goals (`GOAL`: 5 words a minute in grade 1 to 35 in grade 8) are our own gentle ladder, not a published standard.

**Saved** in `localStorage` per player name (`typing:v1:<name>`). Finishing something also records a normal completion, so it counts for badges and play
time: `lesson-N`, `daily-gN-DATE`, and once a day `falling-DATE` (five waves), `race-DATE`, `battle-DATE` (first boss), `tricky-DATE`. Each needs a
minimum accuracy, so mashing keys earns nothing. Passed lessons come back from the account on a new device; key history and speeds do not.

**Adding a passage**: one line in `passages.ts`, using letters, spaces and `, . ' ? !` only. The day picks by position, so adding one shifts which day
gets which. Facts must be true and stay true. **Warm-ups are fixed patterns, never random letters**, which could spell something rude.

**Tests**: `site/test/typing.test.ts` (the rules) and `site/e2e/typing.spec.ts` (a robot plays every screen; the two action games on a fake clock).
`SHOTS=<folder> npx playwright test e2e/typing.spec.ts` also saves a picture of each screen.

Add a game that needs no generator to `site/src/data/site-games.ts`, plus a skill in `skills.ts`.
