# Privacy policy and terms

These two files ARE the live pages: `privacy-policy.md` is https://games.marshellis.com/privacy and `terms-of-service.md` is `/terms`. Merging a change
publishes it. We wrote them ourselves from the rule's own text (16 CFR part 312) and the FTC's questions page. No lawyer has read them or will
(Jonathan, 2026-12-28): we check them against the FTC's own guidance, in [ftc-check.md](ftc-check.md). We have no certificate: never say or hint otherwise, here or on the site.

- **The three tables** in the policy are made from `site/src/lib/privacy/inventory.ts`. Change the list, then `UPDATE_POLICY=1 npx vitest run test/privacy-inventory`.
- **Would a parent be surprised?** That is the test for asking again: a new kind of information about a child, somebody new who gets it, a new use. Ordinary parts of a games site, like saving where a child is in a game, are not (Jonathan, 2026-12-26).
- **Something that would surprise them?** In `site/src/lib/family/consent.ts`: raise `CONSENT_VERSION`, empty `SAME_PRACTICE`, and add one plain line to `CHANGES` in `changes.ts` beside it, with its `practice`. Every parent sees that line first and is asked again; until they agree, do not keep the new thing. The same test reminds you.
- **Only better words?** Raise `CONSENT_VERSION` and put the old one in `SAME_PRACTICE`: nobody is asked twice.
- **Beta testers** ([beta-testers.md](../beta-testers.md)) are asked only about a line whose `practice` is `"new"`: something their agreement does not name. Not sure whether it is named? Write `"new"`.
- **Keep the notice short and whole.** 312.4(c)(1) wants what, why, who gets it, what happens without a yes and the way to agree in the notice itself. Only the full policy may be behind a link.
- **Change the date** at the top with every change that matters.
- **Postal address and phone** are the owner's to choose (`OPERATOR_POSTAL_ADDRESS`, `OPERATOR_PHONE` in docs/runbook.md). Never write them into a file here.
- Mail to privacy@marshellis.com reaches Bailey. A request to see or delete something: check that it comes from the address of the account, do it, answer, and keep no copy.

Also: [the security programme](../security-programme.md), [how long we keep things](../data-retention.md).

## How a parent's yes works
Email is on (canopy; [the switch](../runbook.md#email-to-parents)), so it is "email plus", 312.5(b)(2)(viii): a link by email, whose click is the yes to the notice in that email, then
a second email that confirms it and says how to take it back. That way is allowed only while we disclose nothing about children, which is why boards
are off by default and are a separate yes. With the switch off the parent only reads the notice and ticks a box, which is not a method the rule lists: do not switch it off.
