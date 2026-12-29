# How long we keep things

Written for 16 CFR 312.10: nothing about a child is kept for ever. The full table of what, why and how long is made from
`site/src/lib/privacy/inventory.ts` and printed in the public [privacy policy](legal/privacy-policy.md#what-we-keep-why-and-how-long). Change it there, not here.

## Three ways things go
1. **By their own timer.** Anything short-lived is stored with an end time and the database deletes it: guests (3 days), what a child did on a day (60 days), wrong tries (15 minutes), reports (60 days).
2. **When someone asks.** A player deletes a small account on `/profile`, a parent a child or the whole family on `/family`. Gone from the database at once, scores and boards included.
3. **After 12 months without use.** We note the month an account was last used, nothing finer (`seen:`). A family gets an email and 30 more days first. An account without a family has no address to write to.

Backups are deleted after 30 days. The game servers save nothing. Vercel's request logs last 1 hour, Fly.io's 7 days.

## The daily job
QStash calls `POST /api/admin/retention` at 9:23 UTC (`lib/privacy/retention.ts`). It gives a timer to short-lived things that have none, takes anybody without a parent's yes off the leaderboards (`off_boards`, should be 0), and **counts** unused accounts. It deletes them only when `RETENTION_DELETE=on` is set in Vercel. Look without changing anything:

    curl -H "Authorization: Bearer $REPORT_TOKEN" https://games.marshellis.com/api/admin/retention

- We only began to note use on 2026-12-25, so **nothing can be 12 months unused before 2027-12-25**. The setting must be on by then for the policy to stay true. Do a dry look first and show Jonathan the count.
- A family is deleted only if we could write to it. Without an email sender (docs/runbook.md) unused families are counted under `families_waiting_for_email` and stay, so the sender is needed by then too.
- `unnamed` above 0 means the database holds something the inventory does not name. Find out what.

## After a restore
A backup brings back accounts deleted since it was made. Restore the newest one, then run the job, and delete again every account whose deletion was asked for since then: compare with the requests in the privacy mailbox, and tell parents on `/family` if it is unclear.
