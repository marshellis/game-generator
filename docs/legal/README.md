# Privacy policy and terms

These two files ARE the live pages: `privacy-policy.md` is https://games.marshellis.com/privacy and `terms-of-service.md` is `/terms`. Merging a change
publishes it. We wrote them ourselves from the rule's own text (16 CFR part 312) and the FTC's questions page. No lawyer has read them, and we have no
certificate: never say or hint otherwise, here or on the site.

- **The three tables** in the policy are made from `site/src/lib/privacy/inventory.ts`. Change the list, then `UPDATE_POLICY=1 npx vitest run test/privacy-inventory`.
- **Something new kept about a child, or someone new who gets it?** Raise `CONSENT_VERSION` in `site/src/lib/family/consent.ts`: every parent is shown the text and asked again. The same test reminds you.
- **Change the date** at the top with every change that matters.
- **Postal address and phone** are the owner's to choose (`OPERATOR_POSTAL_ADDRESS`, `OPERATOR_PHONE` in docs/runbook.md). Never write them into a file here.
- Mail to privacy@marshellis.com reaches Bailey. A request to see or delete something: check that it comes from the address of the account, do it, answer, and keep no copy.

Also: [the security programme](../security-programme.md), [how long we keep things](../data-retention.md).

## How a parent's yes works
Without an email sender: the parent reads the notice and ticks a box, and we keep the version and the time. With a sender (`EMAIL_SENDER`, `RESEND_API_KEY`, `EMAIL_FROM`) it is "email plus", 312.5(b)(2)(viii): a link by email, then
a second email that confirms it and says how to take it back. That way is allowed only while we disclose nothing about children, which is why boards
are off by default and are a separate yes. The sender comes on before we invite families we do not know.
