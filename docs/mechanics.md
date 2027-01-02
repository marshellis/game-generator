# What makes the learning games good to play

How the brain games should feel and why. What counts as knowing something is in [learning.md](learning.md); the typing games are in [typing.md](typing.md).

## The rules

1. **The thinking is the game.** Solving the square is the move. A quiz in front of a game, or points on top of one, is the weaker way.
2. **Every move answers at once.** A repeat, or a full cage that misses its target, lights up the moment it happens.
3. **Nobody is stuck, and nobody is given it.** A hint is two presses: where to look, then why. It never fills anything in. A hint costs nothing and the puzzle still counts as finished.
4. **Chores are done by the game, thinking by the child.** An ○ crosses out its row and column; a note goes when it cannot be true any more. Working out what follows from two clues stays with the child.
5. **Every mistake can be undone**, a cleared puzzle too. So nothing has to ask "are you sure?".
6. **A miss gets a second go before the answer**, with one line on how to do it.
7. **The next one fits.** The win box offers a harder one, or an easier one after four hints or after looking at the answers.
8. **Nothing is lost by staying away.** Days are counted, never days in a row. No streaks, no "you will lose", no countdown, no reminders to come back.
9. **No ranking of children on learning.** Compare a child with their own last time.
10. **A surprise or a fact, not a payment.** Praise says what they did. Badges mark something finished and never buy anything.

## Where it is

| What | Code |
|---|---|
| Number hints (sudoku, number cages) | `site/src/games/shared/hints.ts`; notes, undo and lights in `number-grid.ts` |
| Logic grid hints and the ✗s that follow | `site/src/games/logic-grid/deduce.ts` |
| One line for each kind of exercise | `site/src/games/math-packet/tips.ts` |
| Notes, Undo and Hint buttons | `site/src/components/PuzzleTools.astro` |
| Harder or easier next | `stepUrl` in `site/src/games/shared/win.ts` |
| Days played | `site/src/lib/profile/badges.ts` |

`site/test/hints.test.ts` finishes every sudoku, number cages and logic grid on the site by following the hints, and checks that each one is true. A new puzzle the hints cannot
finish fails there. `site/e2e/hints.spec.ts` uses the tools in a real browser, on a phone and a laptop (`SHOTS=<folder>` saves pictures).

## What the research says

Read on 2027-01-02. We read abstracts, or summaries in search results, not whole papers.

| Finding | Source | So |
|---|---|---|
| Games with the math inside the main move taught 58 children more than the same game with a quiz between levels. 16 children who could choose spent about 7 times longer on it | [Habgood and Ainsworth, 2011](https://nottingham-repository.worktribe.com/output/23577510) | Rule 1 |
| A later study with 210 people also found more learning, and put it down to where they were looking, not to being more motivated | [Cutting and Iacovides, 2022](https://eprints.whiterose.ac.uk/id/eprint/189921/) | Rule 1: what must be looked at to win is what is learned |
| Gamification helps on average: learning .49, motivation .36, behavior .25, and the last two are less certain | [Sailer and Homner, 2019](https://link.springer.com/article/10.1007/S10648-019-09498-W) | Worth doing. We promise no number |
| Rewards that are promised and can be held make people less interested in something they liked, children more than students. Praise did not | [Deci, Koestner and Ryan, 1999, 128 studies](https://pubmed.ncbi.nlm.nih.gov/10589297/) | Rule 10. Play time for answers is a parent's choice; watch it |
| A broken streak makes people less likely to go on. Adults, not children | [Silverman and Barasch, 2023](https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb) | Rule 8 |
| About 4 in 5 apps used by 160 children aged 3 to 5 pushed them to play longer or buy | [Radesky and others, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/) | Rule 8 |
| Ranking about 400 primary school children hurt the ones at the bottom; scoring how much each had improved helped them | [Hermes and others, 2019](https://download.uni-mainz.de/RePEc/pdf/Discussion_Paper_1908.pdf) | Rule 9 |

Ours, without a study behind it: four hints as the line for "easier", and two presses for a hint.

## Next

The list, with what each is for: the canopy project "Learning game mechanics" (`marshellis/learning-mechanics`).
