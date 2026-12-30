# Logging, and reporting to canopy

Two things leave the running site: log lines (Vercel keeps them) and a report to [canopy](https://canopy.dimagi.com), where this site is the product
`marshellis-games`. **The users are children, so both are counts and closed words. Never who, never what somebody typed.** Code: `site/src/lib/report/`.

## Rules for a log line
1. Only `log()` in `report/log.ts` writes one. `console.*` anywhere else in `src/lib`, `src/pages` or the middleware fails a test.
2. A line may hold: event, level, request id, route **pattern**, method, status, an error's class or a refusal's code, milliseconds, a game's folder name. Every
   field has a shape; a value that does not fit is written as `invalid`, an unknown field is dropped.
3. Never a username, email, address, real path, query string, request body or an error's message.
4. One line per API request that failed (`error`), was refused or took over 1.5 s (`warning`). A request that went well writes nothing.
5. Every API answer carries `X-Request-Id`: the id in its log line and in the error canopy gets.

`test/report.test.ts` pins all of this with hostile names, paths and messages.

## Every API route is covered without doing anything
`src/middleware.ts` wraps each one in `report/observe.ts`: request id, crash -> clean 500, count, log line. A new route must be added to `ROUTES`
(`report/areas.ts`) and belong to an area; a test says so if you forget. A 5xx that is on purpose (a feature nobody switched on) goes in `BY_DESIGN`.
One that only another service can put right (`chat-not-available`: canopy gave no pass for the studio's chat) goes in `NOT_FROM_CHECKS`: a person who meets it is a problem in canopy, our own live
check (`MarshellisRobot`) is not, because it prints the failure itself.

## Areas
`.canopy/product-areas.yaml` is the one list of what the product is made of. It is sent to canopy when it changes. The longest matching route decides where a
request counts. New feature: add its area, routes and code globs there.

## What is counted, per area per week (Monday, UTC)
Requests, actions, people, sessions (days of use), errors, page views; what each means is `DEFINITIONS` in `report/count.ts` (raise the `version` when you change
how one is counted). The busiest person's share is deliberately not sent: with this few users it points at a person.

- **People without who.** The account or guest id is hashed with a random key made for that week and put into a HyperLogLog, which keeps no list. When the
  week is added up the key and the counters are deleted; only totals remain. None of it is in the nightly backup.
- **Pages are static**, so each sends one `POST /api/beacon` with its area's name. It takes only an area on the list or the name of a game that crashed, from our own
  origin, 30 a minute per caller (told apart in memory only; an address is never kept).
- **Challenge links** (`lib/challenge.ts`) use the same beacon: `{share: "sent"}` is an action and `{share: "opened"}` a page view, under Challenge a friend. A reload is not
  a second opening. No game, person or link is recorded.
- **Robots are left out**: anything whose user agent says so. Ours say `MarshellisRobot`.
- **A game that crashes** (an uncaught error in its frame) is a count under Arcade games, with the game's name in our own log. It never becomes a canopy
  problem: games are untrusted and anyone could fake one.
- **Each game**, as the `items` of Arcade games: times opened, times still being played after three minutes (`stayed`), and times it tried something its
  `game.json` does not allow (`blocked`). Times, never people. Every game in the catalogue is sent, zeros included, because canopy reads one left out as "not
  reported". canopy refuses a whole report over one bad item, so a game whose name it would not take (it must start with a letter and hold at most 4 digits) is left out with a
  log line (`item-left-out`); a test holds every `game.json` to that rule.
- **Counting games began on 25 December 2026, 17:46 UTC.** Earlier weeks are sent without items. The week of 21 December covers only its last two and a half days: its
  zeros mean "not since the 25th". canopy marks that whole week partial (we send `complete: false` when it is over), but has no field to say when items began.

## The five-minute report
`POST /api/admin/canopy-report` (`Authorization: Bearer $REPORT_TOKEN`) sends: the kinds of error since the last report (class, our file, function, line, how often, when), or
an empty list, which is how canopy knows we are alive; the areas if they changed; last week once it is over; this week so far every six hours. Errors wait in Redis under one report
id until canopy has them, so a retry counts once. If Redis itself is down, that is the error it sends. A refusal changes nothing.

- **It looks at the site first** (`report/site-check.ts`): the front page, the family page, a game's page and files, the leaderboard, health. What failed now and
  five minutes ago goes along as `SiteCheckFailed`.
- **It asks canopy whether we may write to parents** and notes the answer for the family page ([runbook.md](runbook.md#email-to-parents)).
- **Who calls it:** the QStash schedules in `report/schedule.ts`, which the report registers by itself within five minutes of a deploy that changed the list and once a week anyway, with a log line `timers-scheduled` or why not (`?schedule=1` does it at once): this one every five minutes, and the daily clean-up ([data-retention.md](data-retention.md)). GitHub's cron is no use for this: a `*/30` job really runs about every seven hours.
  canopy calls a product stopped after 30 quiet minutes.
- **Identity:** each request is signed with `CANOPY_SIGNING_KEY` (Ed25519); canopy reads the public half at
  `https://games.marshellis.com/.well-known/jwks.json`. To rotate: set a new key, deploy. Nothing else to change.
- **Prove it:** `?test=1` sends a test error; canopy shows when it arrived and makes no problem of it.
- **Is anybody using it?** `GET /api/admin/counts` (same token): totals of families, profiles, standalone accounts and how many were active, and the last eight weeks of each game.
- **Source names:** the server bundle carries its own source maps so an error names `site/src/...`, not a built file (`astro.config.mjs`).
