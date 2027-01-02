# How children learn here, and how we know

Our approach to the brain games: what each kind is for, what counts as knowing something, and the research behind it.
Code: `site/src/lib/family/` (`skills.ts`, `mastery.ts`, `evidence.ts`, `level.ts`, `questions.ts`, `practice.ts`) and `site/src/lib/make.ts`.
How difficulty follows grades: [grade-appropriateness.md](grade-appropriateness.md). How to write questions: [learning-content.md](learning-content.md).

## What each kind is for

| Kind | For | What it tells us about a child |
|---|---|---|
| Brain breaks (three questions between rounds) | Practice and review, a little and often | Each answer moves one skill |
| Math worksheets (fixed ones, and `/make`) | Practice of one exact thing, on a screen or on paper | The **first check** of each answer moves the skill it is about |
| Sudoku, mazes, word searches, number cages, logic grids | Fun, patience, working something out | That it was finished. Not how well, and not that they got cleverer |

## The rules

1. **Evidence is a first try.** After a check the child has seen what was wrong, and how to do it. So only the first verdict on each answer counts
   (`games/math-packet/marks.ts`). In a number path one slip makes every later box wrong, so only the first slip of a path counts.
2. **One sheet is a few answers.** Twelve sums done in two minutes are alike. They count as at most three, in the sheet's own share of right and wrong, so one good sheet never
   makes a skill learned.
3. **Easy and right, or hard and wrong, says nothing.** A grade 1 sheet done well does not show grade 4 adding, and a hard sheet done badly does not show that the easy
   thing is lost. A sheet on one times table can show a gap, never that the tables are known.
4. **Learned means learned at this difficulty.** `steps` in `skills.ts` says where a skill's questions get harder. Past a step the skill is growing again, with a head start: two or
   three good answers confirm it. If the level goes back down, what was learned there is still learned.
5. **Learned has to last.** It comes back after about 2, 7, 21 and 60 days, and misses can send it back to practice.
6. **Looking at the answers is allowed and does not count.** That puzzle is not recorded as solved, and the page says so.
7. **Worksheet marks earn nothing.** They cannot be traded for play time, so there is little reason to fake them. Once for a sheet; 200 answers a day. Somebody
   who knows how to write to the server can still claim a sheet they did not do: we accept that, because all it moves is which questions they are asked and a badge.
8. **Parents get what to do, not a score.** Needs practice, growing, strong; next to the first two, a link that makes a worksheet on exactly that, at the child's level. Percentages
   count checked answers only. A finished puzzle is listed as finished.
9. **Wrong choices are real slips**, so picking the right one means something.
10. **A miss teaches**: the right answer, one line that shows how, and one more go in the same break.
11. **The fun is in the puzzle, not around it.** Hints that explain, colours that answer at once, and a next puzzle that fits. Nothing a child has can be lost by staying away.
    The whole list, and why: [mechanics.md](mechanics.md).

## What the research says, and what we did with it

Read on 2027-01-02. "Abstract": we read the abstract or a summary, not the whole paper.

| Finding | Source | So |
|---|---|---|
| Math and science programs on a screen help: 68 trials, average effect 0.47; more with feedback fitted to the child; more, too, when the maker ran the study | [EdWorkingPaper 26-1646](https://edworkingpapers.com/ai26-1646), abstract | Put effort into feedback and fit, and do not promise a number |
| Picking an answer without hearing if it was right can teach the wrong answer to young children; feedback at once removes that | [36 second graders, 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3700528), abstract | Every miss is answered at once (rule 10) |
| Third graders chose better ways to subtract when the kinds were mixed and they were asked to compare them | [236 children, 2023](https://link.springer.com/article/10.1007/s10212-023-00723-3), abstract | Breaks mix skills and reviews. Asking a child to compare is not built |
| Short regular practice of basic facts, sometimes timed, is recommended for children who struggle with math | [What Works Clearinghouse guide, recommendation 6](https://ies.ed.gov/ncee/wwc/PracticeGuide/26), the recommendation | Times tables on `/make`. We do not time children |
| Training children's memory makes them better at the trained task, hardly at anything else | [Meta-analysis, 2020](https://link.springer.com/article/10.3758/s13423-019-01681-y), summary | We never say puzzles make children smarter |
| High school students with an open chat helper did 17% worse once it was taken away; with guard rails most of that harm was gone | [Nearly 1,000 students, 2025](https://www.pnas.org/doi/10.1073/pnas.2422633122), abstract | No chat tutor. "Here's how" is written and checked beforehand |
| Parents say they want charts and seldom use them; something to talk about or do is used | [Joan Ganz Cooney Center, 2021](https://joanganzcooneycenter.org/2021/10/13/engaging-parents-in-childrens-digital-learning-without-charts-and-graphs/), an opinion and not a study | Rule 8 |

Our limits for "learned" are ours: chosen by simulating children (`site/test/learning.test.ts`, `site/test/evidence.test.ts`), not measured on real ones.

## Not built yet

Worth trying, in this order: the same skill asked two ways next to each other, with "what is different?"; answers typed instead of picked once a skill is nearly learned; a paper
worksheet marked by a parent (so paper counts too); how long a times-table answer takes, seen by the parent only.
