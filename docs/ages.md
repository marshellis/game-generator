# The ages on the games

Every card and game page shows a small age, like "7+". **It is a label only: it stops nobody and hides nothing.** The ages are our own.

- An arcade game's age is `minAge` in its `game.json`: 3, 5, 7, 10 or 13. The puzzles and Typing have theirs in `site/src/lib/catalogue.ts`.
- `site/test/catalogue.test.ts` fails if a game has none. `site/src/components/AgeLabel.astro` draws it.
- To pick one, look at what is really in the game, not its name: how real the fighting looks, blood, scary moments, words, guns that look real,
  other players online, reading, and how hard it is. When you are between two, pick the older one.
