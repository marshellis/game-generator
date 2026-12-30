# Beta testers

A family that tries new things first. Its grown-up signs one agreement, and after that a change to the terms, the studio's notice, wording or features
does not stop them or ask again: the family page shows "what changed". Code: `site/src/lib/family/beta.ts` (who, how), `family/changes.ts` (what is new, and
whom it asks), `site/src/lib/beta-family.ts` (the family page's part). Tests: `site/test/sim/beta.sim.test.ts`.

**Not open yet.** `OPEN` in `beta.ts` is `false` until Jonathan has read the agreement and said yes. Until then an invitation works only for our own test family (the studio given with `"test": true`).

## Who, and how
- **An owner invites**, by the address of the family's login, on `/studio/access`. No email goes out: the invitation is on their family page. An account whose own yes is still waiting cannot be invited.
- **The grown-up signs by email plus**: a link by email with the whole agreement, a button, and a second email that confirms it and says how to stop. The link works once, for 7 days, and only while the invitation stands.
- **A child cannot sign.** Signing takes the parent's login (and the password again when a child is signed in on that device). An account made alone with a nickname and a PIN cannot sign either: nothing tells us whose it is. 
- **For a family, or only for themself.** With no child on the account the page asks which. A grown-up who signs for themself gets the same agreement in words that fit (`BETA_TEXT_ALONE`) and their own line to sign. When a child
  joins that account the yes ends, and the page asks them to agree again as the parent: they never agreed to anything for a child. A parent can sign for the family before adding the first child.
- **Leaving is one press.** The family is back at the ordinary questions and nothing is deleted. They stay invited; "No, thank you" takes the invitation away. An owner can end it too.
- Being a beta tester gives nobody the studio: that stays the owners' own choice ([studio.md](studio.md)).

## Something changes: write one line
In `CHANGES` (`family/changes.ts`), with the version of the text it is in:

| What changed | `practice` | An ordinary parent | A beta tester |
| --- | --- | --- | --- |
| Words, the terms, a feature | none | is not asked | sees it in the list |
| How something named in the agreement uses information about a child | its name (`studio`, `plays`, `friends`, `checks`) | is asked, as [legal/README.md](legal/README.md) says | sees it in the list |
| A new kind of information about a child, a new use, or somebody new who gets it, not named | `"new"` | is asked | is asked too, once |

- **`told`** is the same line for a beta tester, when `text` says "if you agree": they are told, not asked.
- **A new studio notice needs a line too** (`in: "studio"`): without one, beta families are asked like everybody else. The same for the family's notice. A test reminds you.
- A change of the family's notice that must not stop a beta tester's other things while it waits: keep the older versions in `SAME_PRACTICE`, as for play totals.
- **A new plan?** Name it in `BETA_TEXT`, with a new `BETA_VERSION` and a line in `AGREEMENTS`. Who signed the older one is not asked again; it covers only what it named.
- **A feature for beta testers first:** put its name in `FIRST` and ask `mayTry(parent, name)`. It is never a way round a yes.

## What it never replaces
Our look at a game before it is public, the separate yes to the leaderboard, a child's learning profile (a yes of its own, per child), spending limits, and any payment.
