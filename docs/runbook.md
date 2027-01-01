# Runbook

Operating games.marshellis.com. Architecture first: [architecture.md](architecture.md).

## Environment variables (Vercel project `site`, Production)

| Variable | Required | Purpose / notes |
|---|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | yes | Upstash Redis (the Vercel integration sets them; `UPSTASH_REDIS_REST_*` also accepted). Not readable through the Vercel API: tooling that needs Redis must run inside the site (see the backup endpoint). |
| `SESSION_SECRET` | yes | Signs login/guest/parent cookies and question tokens. **32+ chars.** Changing it signs everyone out. `/api/health` reports `weak`/`missing`. |
| `GAME_PASS_SECRET` | for online play | Shared with the Fly servers. Must differ from `SESSION_SECRET` (health reports `same-as-session`). |
| `PUBLIC_ARCADE_ORIGIN` | for isolation | `https://play.marshellis.com`. Build-time: change it, then merge any change so the site rebuilds. Unset = games load same-origin. |
| `GUEST_PLAY_MIN` | optional | Guest daily allowance in minutes (default 15; `off` = unlimited). |
| `BACKUP_TOKEN`, `BACKUP_PUBLIC_KEY` | for backups | Bearer token for `/api/admin/backup`; RSA public key the dump is encrypted to. The private key is NOT on the server. |
| `CANOPY_SIGNING_KEY` | for reporting | Ed25519 private key (PKCS#8 DER, base64) the site signs its canopy reports with. Unset = nothing is sent. [logging.md](logging.md) |
| `REPORT_TOKEN` | for reporting | Bearer token (32+ chars) for `/api/admin/canopy-report`, `/api/admin/counts`, `/api/admin/retention` `/api/admin/games` (stops a game), `/api/admin/purchases` (reads purchases back from the shops) `/api/admin/gifts` (makes a gift code) and `/api/admin/families` (prepares a family account). After changing it, call `?schedule=1` again. |
| `QSTASH_URL`, `QSTASH_TOKEN` | for reporting | The five-minute report and the daily clean-up (set by the Upstash QStash integration). |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SITE_URL` | billing | See [setup-checklist.md](setup-checklist.md). Unset = the website sells nothing. What is sold is [money.md](money.md); prices are in Stripe. |
| `REVENUECAT_WEBHOOK_SECRET` | app-store billing | Authorization header secret for the RevenueCat webhook. |
| `REVENUECAT_API_KEY`, `REVENUECAT_PROJECT_ID` | app-store billing | Reading purchases back from Apple and Google ([money.md](money.md) § If purchases are lost). A v2 key, read only. |
| `REVENUECAT_TEST_HOUSEHOLDS` | app-store billing | Comma list of household ids whose TEST (sandbox) purchases count: ours, and the account a store's reviewer signs in with. Everybody else's test purchase is ignored. |
| `STORE_OPEN` | app store | The store is closed unless this is exactly `on`. Leave it unset: `docs/publishing.md` says what has to be true first. |
| `STORE_PUBLISHER_EMAILS`, `STORE_ADMIN_EMAILS`, `STORE_INVITE_ONLY` | app store | Who may submit / review third-party games. |
| `RETENTION_DELETE` | by 2027-12-25 | `on` lets the daily job delete accounts unused for 12 months. Unset = it only counts them. [data-retention.md](data-retention.md) |
| `OPERATOR_POSTAL_ADDRESS`, `OPERATOR_PHONE` | the owner's to choose | Shown at the end of `/privacy` (the rule asks for both). Until set, the page says they are coming. Build-time: merge any change afterwards. A PO box and a forwarding number are fine; never a home address. |
| `E2E_MEMORY` | **never in production** | Test mode (in-memory storage). Ignored on Vercel and wherever `SITE_STAGE` is set. |
| `SITE_STAGE`, `SITE_VERSION`, `PROXIES`, `PORT` | never on Vercel | Only for a server of our own: `live` or `copy`; the commit; how many proxies are in front; where it listens. [hosting.md](hosting.md) |

Fly game servers: `GAME_PASS_SECRET` (same value), optional `GAME_PASS_REQUIRED=1` (refuse guests). GitHub Actions secrets: `VERCEL_TOKEN`,
`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `BACKUP_TOKEN`.

## Deploy and rollback
- **Deploy:** merge to `main` (squash, merge queue). CI: tests -> `vercel build --prod` -> asserts `nodejs22.x` functions -> `vercel deploy --prebuilt`.
  Only one deploy runs at a time; a newer push cancels an older in-flight deploy (the newer one contains the older change).
- **Env-var changes need a new deploy** to take effect (merge a docs change). A prebuilt deployment is not rebuilt on redeploy.
- **Rollback:** revert the PR on `main` (the merge queue deploys the revert), or promote the previous deployment in the Vercel dashboard.
- **Roll back only the isolated origin:** delete `PUBLIC_ARCADE_ORIGIN` and merge any change; games load same-origin again.
- Node: the build needs Node >= 22.23.4 (Astro 7). Locally use the same.

## Stop a game, or go back a version (no deploy)
Pages with the game open notice at the next tick of the play clock (15 s; the server's copy may be 10 s old). `T` is `REPORT_TOKEN`; read it into the
variable without echoing it.
```
A=https://games.marshellis.com/api/admin/games; H="Authorization: Bearer $T"
curl -s -H "$H" $A                                                        # every game: stopped? which release? which can it go back to?
curl -s -H "$H" -H 'content-type: application/json' -d '{"action":"stop","game":"flappy"}' $A      # "start" undoes it
curl -s -H "$H" -H 'content-type: application/json' -d '{"action":"live","game":"dungeon-crawler","release":"<64 hex>"}' $A   # "newest" goes back to normal
```
- **Stop** works for every game, by its address or its folder (a folder stops all its games). The player sees "This game is taking a rest".
- **Go back** works for isolated games only ([arcade-origin.md](arcade-origin.md)). For any other game revert its PR.

**Read the token without showing it.** A script reads it from Vercel's API into its own memory with `VERCEL_TOKEN`: `GET /v9/projects/<project>/env`
for the id of `REPORT_TOKEN`, then `GET /v1/projects/<project>/env/<id>`, field `value`. Never print it, write it to a file or put it on a command
line (with curl, pass the header on stdin: `-H @-`). If Vercel does not give the value back, stop and ask the owner; do not rotate it to get in.

**Try it on the live site** (done 2026-12-25 with Dungeon Crawler; about 12 seconds stopped):
1. Pick an isolated game with one or more releases that nobody has open: no request by a person for its folder in the last 20 minutes of Vercel's logs.
2. `GET` the list and keep it: it is what the end must equal. Start a separate process that sends `start` after 150 s, in case yours dies.
3. Open `/arcade/<game>/play#play` in a browser with `MarshellisRobot` in its user agent, and see the game draw.
4. `stop`. Within a tick `#game-frame` goes to `about:blank` and the page says "This game is taking a rest" (6.8 s that day).
5. Open the page as a new visitor (a fresh browser context): the same words, and no game loads.
6. `start`, in a `finally`. A new visitor plays again (5 s that day).
7. Only if the game has two releases: `live` with the older hash, check that the frame's address carries it, then `live` with `newest`, and check again.
   **Not tried live yet:** on 2026-12-25 every isolated game had one release. Do it when one next gets a second.
8. `GET` the list again: it must equal step 2. Open the game once more and see it draw.

## Make a family account
For somebody who asked us for one. `/api/admin/families` takes the same bearer token as above; code: `site/src/lib/family/made.ts`.
```
A=https://games.marshellis.com/api/admin/families
{"action":"make","email":"...","children":[2014,2017],"name":"...","timezone":"America/Denver"}   # children: birth years. name and timezone may be left out
{"action":"unmake","email":"..."}   # take it back before they said yes
{"action":"resend","email":"..."}   # "Verify your account" once more, to somebody who signed up by themself and still waits. Changes nothing but the 7 days, which start again
```
- `GET` lists the ones that wait for a yes. `make` sends that address one email. The grown-up opens it, chooses a password and presses one button; then
  the account and the children are there, each with a nickname we picked. We never know the password, and nobody can say yes for them.
- For an address that has an account it adds children to it, after the same yes. Again for the same address: a new email, and the older link ends.
- Until the yes we hold the address and the birth years, for 7 days at most. Never put an address in a commit, issue or log.

## The game studio
What it is: [studio.md](studio.md). `/api/admin/studio` takes the same bearer token as above. `GET` lists the families with access, the games on the site, the ones that wait for our yes, and the limits.
```
A=https://games.marshellis.com/api/admin/studio
{"action":"owners","emails":["..."]}               # who may open /studio/access and say yes to games: family accounts, at most 5. Only while there is none: after that, change studio:owners in the database (Upstash)
{"action":"give","email":"..."}  {"action":"take","email":"..."}   our own test family: add "test":true, or every parent is asked about play totals (docs/studio.md)
{"action":"own","email":"...","games":["flappy"]}   # games in public/arcade/ this family made and may change in the studio (docs/studio.md "One game, one history")
{"action":"stop","game":"<id in /made/<id>>"}      # off the site at once, and the family cannot put it back; it also takes back our yes and ends its link. "start" lets the family ask again
{"action":"cap","email":"...","dollars":20}         # what one family may use in a month, at list price; null: back to the limit for everybody (dollarsPerMonth)
{"action":"invite","email":"..."}  {"action":"uninvite","email":"..."}   # beta testers (docs/beta-testers.md). Until they are open: only a family given the studio with "test":true
{"action":"look","game":"<id>"}                      # the files of a game that waits, for our agent; never says whose it is
{"action":"found","game":"<id>","release":"<sha>","said":["..."]}  # what it found, shown to the owner at /studio/review. Nothing here can say yes
{"action":"wish-done","wish":"<id>"}                # a wish from the studio that has a card now (docs/studio.md)
{"action":"limits","limits":{"messagesPerDay":60}} # names as in site/src/data/studio.json; 0 messages closes the chat for everybody
```

## Is it healthy?
- `GET /api/health` -> `{ok, checks:{storage, sessionSecret, passSecret}, version}`; 503 when storage is down or the session secret is missing.
- `health.yml` (`site/scripts/health-probe.mjs`, checks in `site/src/lib/site-probe.mjs`) probes it plus the front page (it must list games; `/arcade` must end there), `/family`, the leaderboard, a game's page and its files. GitHub starts it only every 4 to 8 hours; it keeps ONE open
  issue labelled `site-health` (auto-closed when healthy).
- **The fast one is the site's own error report to canopy** ([logging.md](logging.md) § The five-minute report). Every five minutes the site runs the same probe on
  itself; what fails twice running arrives as the problem `SiteCheckFailed` (its "function" is the check: `front_page`, `game_page`, ...), so within about ten
  minutes. A site that is down altogether reports nothing: canopy calls that "stopped reporting" after 30 minutes. Both go to Bailey, who looks at once and
  hands it to the owner when it needs a person: `hand_off_failure_investigation` is the only thing that tells somebody.
- `live-smoke.yml` (daily, Chromium/WebKit/Firefox) loads games against production in real browsers: isolation, relay, CSP.

## Backups
Nightly `backup.yml` stores an encrypted dump as a 30-day artifact. Restore steps and key custody: [backup-restore.md](backup-restore.md).
**The private key belongs in Bailey's vault (`BACKUP_PRIVATE_KEY`) and nowhere else.** A backup run that fails or is "suspiciously small" means the database is empty/lost: investigate first.

## DNS / domains
`marshellis.com` is on Cloudflare; `games.` and `play.` are DNS-only CNAMEs to `cname.vercel-dns.com`, both attached to the Vercel project.
Details and cutover/rollback: [arcade-origin.md](arcade-origin.md).

## Rotating secrets
| Secret | How |
|---|---|
| `SESSION_SECRET` | set a new value, merge a change to redeploy. Everyone (parents, children, guests) is signed out once. |
| `GAME_PASS_SECRET` | set the same new value on Vercel AND every Fly app (`fly secrets set`), then redeploy. Online sessions drop and reconnect with fresh passes. |
| `BACKUP_TOKEN` | new value in Vercel + the GitHub secret; redeploy. |
| Backup key pair | generate a new pair, update `BACKUP_PUBLIC_KEY`, keep the OLD private key for old backups. |

## Incidents
| Symptom | First checks |
|---|---|
| Something fails and you want to know what | Vercel logs, `"level":"error"`; the same `request_id` is in the answer's `X-Request-Id`. [logging.md](logging.md) |
| canopy says the site stopped reporting | First whether the site is up: `node site/scripts/health-probe.mjs`. If it is, the QStash schedule: `POST /api/admin/canopy-report?schedule=1` makes it again. |
| A family paid and does not have it | `GET /api/admin/purchases`, then `POST`: [money.md](money.md) § If purchases are lost. |
| Every login/leaderboard call is 500 | `/api/health`: `storage: failed` -> Redis down or the integration was removed (this happened once). Restore from backup if the DB is empty. |
| Everyone suddenly signed out | `SESSION_SECRET` changed or became shorter/missing: `/api/health`. |
| A game won't load / blank | Browser console on the play page: CSP `frame-ancestors`, `play.` DNS, `PUBLIC_ARCADE_ORIGIN`. Run `live-smoke`. |
| "No play time left" for a child who has time | Household timezone/day rollover, `play/status` in the Network tab; the parent's settings. |
| Online game connects as "Player 7" instead of the child's name | The game could not get a pass (relay timeout / 403 no time) or the server lacks the same `GAME_PASS_SECRET`. |
| Multiplayer room won't form | The game's server `/health`; Net Rally, Ragdoll Siege, Snowball Arena and Glass Bridge's fallback use `rocket-arena-server` (`/peer`). |
| Guest says time is up too early | `GUEST_PLAY_MIN`; guests share one allowance per browser per UTC day across all games. |
| Backup run red | `backup.yml` log: 401 = token mismatch, 500 `empty-database` = DB is empty. Only the `drill` job red = the backup is fine, but a restore drill is due. |

## Known limits
Scores are client-trusted (friendly boards). Clearing cookies or a private window resets a guest's allowance. Accounts from before 2026-12-25 have no time limit; no new ones are made.
Online play is not gated by a pass unless a server sets `GAME_PASS_REQUIRED=1`. The backup endpoint scans the whole database in one request (fine at family
scale; revisit past ~100k keys).

## Email to parents
canopy sends it (`site/src/lib/mail.ts`), signed with `CANOPY_SIGNING_KEY`: no other key or setting here. **The switch is in canopy**, for the owner of
the workspace: Settings › Email › the domain › Product mail › Marshellis Games. On = parents say yes by email, "Forgot your password?" appears, and unused families can be
written to; a parent who only ticked the box says yes by email before adding another child. Off = nothing is sent and the ticked statement stays.

- **The site notices within five minutes**, with the report. Its answer says what canopy said: `"mail": {"on": false, "code": "not_enabled"}`.
- **Only the switch turns it off again.** At the day's limit, or while canopy is away, the site stays "on" and tells the parent that the email could not be sent.
- **A message that did not go** is a log line `mail-<canopy's code>`, never to whom. `suppressed` = that address bounced or complained before; `daily_limit` = raise it in canopy.
- We try once more by ourselves only when that cannot send it twice.
- **What they say, and how a new or changed one gets read before it is released:** [emails.md](emails.md). `test` is red without that.
- **The formatted version is made from the plain text** (`site/src/lib/mail-html.ts`): a link on a line of its own is the button, `button` its words. If canopy refuses the HTML (log line `mail-bad_html`), the plain words go alone.
