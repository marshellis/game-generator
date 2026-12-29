# Security programme

How we keep what we know about children and parents safe. Written for 16 CFR 312.8, and meant to be used, not filed.

- **Who runs it:** Bailey, the family's agent. **Answers to:** Jonathan Jackson, who decides.
- **Started:** 2026-12-25. **Next review: 2027-12-25**, and after any incident or any new thing we keep.
- What we keep, why and how long: `site/src/lib/privacy/inventory.ts`, printed in [the policy](legal/privacy-policy.md) and [data-retention.md](data-retention.md).

This file is public. Weak spots found in a review go to Jonathan privately and are written about here only when the fix is live.

## What we do
| Risk | What stands against it | How it is tested |
|---|---|---|
| We keep more than we need | One list of everything stored, set or contacted | `test/privacy-inventory.test.ts` fails on a new field, cookie or address |
| A child tells strangers who they are | Nicknames are picked, guests have a number, no chat, boards are off until a parent says yes | `test/privacy-records.test.ts`, `test/standalone-accounts.test.ts`, the game servers' own tests |
| Somebody guesses a PIN or password | Scrambled with scrypt; an account and a connection are locked after wrong tries | `test/privacy-records.test.ts`, `test/sim/` |
| A game misbehaves | Games run on their own address without cookies and reach only the servers their `game.json` names | `test/addresses.test.ts`, `test/manifest.test.ts`, live smoke check |
| Players learn each other's network address | Every online game goes through our own servers | `e2e/multiplayer` (`expectRelayed`) |
| Camera pictures leave the device | The picture is read in the page and dropped | `e2e/camera-privacy.mjs` |
| Data is lost or stolen from a backup | Encrypted every night; the key is not on the server or in this repository | `test/backup.test.ts`, a practice restore ([backup-restore.md](backup-restore.md)) |
| A key leaks | Keys live in Vercel, Fly.io, GitHub and the family's vault, never in code | Review, once a year |

Who may reach the data: Jonathan, and Bailey on his behalf. Nobody else gets a login or a key to the database, the site's settings or the backups.

## Every year, and after an incident
1. Read the inventory and the policy side by side with the live site. Stop keeping what nobody uses.
2. List what could go wrong now, inside and outside. Add what is missing to the table above.
3. Run every test in the table, `camera-privacy.mjs` against the live site, and one practice restore.
4. Check who has a login and which keys exist. Remove what is not needed; renew what is old.
5. Read the companies' terms again (below).
6. Write the date and what changed under "Reviews", and tell Jonathan.

## If something goes wrong
1. **Stop it.** Take the part that leaks offline (a Vercel rollback, `fly scale count 0`, or a new `SESSION_SECRET`, which signs everybody out). Do not delete logs.
2. **Tell Jonathan at once**: what happened, since when, whose data. Not in a public issue.
3. **Find out** what was reached. Our own report and the companies' logs do not last long (docs/logging.md): copy them first.
4. **Tell the parents** whose family it touches, by email, in plain words: what happened, what was seen, what we did, what they can do. Quickly, and without waiting for every detail. Players without a family see a note on the site. Jonathan decides whether an authority must be told too; the law of the family's state or country says when.
5. **Fix it**, with a test that would have caught it, then write it under "Reviews".

## The companies that handle data for us
A company gets something only if it has put in writing that it keeps it confidential and safe. Where that is written, looked up on 2026-12-25:

| Company | What it holds | Their written promise |
|---|---|---|
| Vercel | Runs the site; request logs | [Terms](https://vercel.com/legal/terms) section 11 brings in the [data processing addendum](https://vercel.com/legal/dpa): security measures, confidentiality, notice of an incident. **Open: it covers the Pro and Enterprise plans only, and we are on the free Hobby plan (found 2026-12-29). Moving to Pro is Jonathan's decision** |
| Upstash | The database | [Terms](https://upstash.com/trust/terms) bring in the [data processing agreement](https://upstash.com/trust/dpa.pdf) |
| Fly.io | Runs the game servers; nothing is saved | [Privacy statement](https://fly.io/legal/privacy-policy) names it a processor under its data processing agreement |
| GitHub | The encrypted backups | Cannot read them: the key is ours |
| Canopy (Dimagi), which sends through Amazon SES | Counts and errors; parents' email addresses and our messages to them; what a family types in the game studio, under a random id | Dimagi's [terms](https://dimagi.com/terms-of-service/) and [privacy policy](https://dimagi.com/terms-privacy-dimagi/) cover its services and websites: technical and administrative safeguards, and what happens after a breach (looked up 2026-12-27; they do not name Canopy). Amazon: its [service terms](https://aws.amazon.com/service-terms/) bring in a data processing addendum |
| Anthropic, whose Claude writes Game Maker's answers for Canopy | What a family types in the game studio, and its game | [Commercial terms](https://www.anthropic.com/legal/commercial-terms) |

A new company needs: that promise, a line in the inventory, and, if it receives something about a child, a new yes from every parent.

## Reviews
- **2026-12-25** First version. Built with it: private scores, the cookie names, limits per connection, retention, the parent's consent flow, the relay for two-player games, the camera check.
