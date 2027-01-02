# Learning content: adding and checking questions

Lists live in `site/src/lib/family/bank/` (`science.ts`, `vocab.ts`, `words.ts`); everything with numbers is generated in `questions.ts`.

**Levels** are 1, 3, 5 and 7: the lowest grade a question is for (level 3 serves grades 3 and 4). Each keeps at least 60 questions or words.
Follow [grade-appropriateness.md](grade-appropriateness.md): below grade 3 use short sentences, everyday words and one idea.

**A line** is `prompt | right answer | wrong | wrong | wrong | here's how`.
- One choice is right and the other three are clearly wrong, not "less right". Avoid facts that change.
- "Here's how" gives the reason or a way to remember it, in one line a child can read alone. Never "wrong" or "you should".
- Nothing about real people a child knows, brands, or anything frightening.

**Check every new question blind.** Give the questions, with the choices shuffled and no key, to a second reader (a person, or a fresh agent told
not to open the bank). Drop every question where their answer differs from the key, even if you think you are right, and fix or drop
what they call unclear. Reworded questions go through again. First run, 2026-12-24: 513 questions, 3 dropped, 5 reworded and rechecked.

**Wrong choices with numbers** are the slips children make (forgot to carry, the next table along, added instead of multiplied), at most two, then near
numbers (`slips` in `questions.ts`). A choice nobody would make tells us nothing when it is avoided.

**A new skill** is a row in `skills.ts` plus a generator. Say in `steps` at which grades its questions get harder (a test compares the two). Each subject needs something to ask at every grade 1-8, and enough different
questions that nothing repeats within 50. `npx vitest run test/learning.test.ts test/sim/teaching.sim.test.ts` checks both.
