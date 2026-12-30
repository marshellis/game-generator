# Where the site runs, and how to move it

The site runs on Vercel and stays there for now (Jonathan, 2026-12-30). It is built so that moving, for example to AWS, is a job of settings and not of
rewriting. **Every Monday** `.github/workflows/other-host.yml` builds the same site as an ordinary container, starts it, and compares its answers with
the live site's. If that is green, the code can move. Nobody has run it at another company yet.

## What depends on the host

| Part | Where it is written | On another host |
|---|---|---|
| Which copy is this (live, a test copy, a computer of ours), which commit, work after the answer | `site/src/lib/host.ts`, and nowhere else (`test/host.test.ts`) | `SITE_STAGE`, `SITE_VERSION` |
| Building for the host | `site/astro.config.mjs` | `npm run build:server` instead of `npm run build` |
| Who answers which address, and the walls around the games | `site/vercel.json`, the only copy of those rules | `site/server/addresses.mjs` follows the same file; a kind of rule it does not know stops the build |
| Serving files, HTTPS, who is asking | Vercel does it | `site/server/index.mjs`, `site/Dockerfile` |
| Deploying | the `deploy` job in `.github/workflows/deploy.yml` | replace that one job |
| A private link to try a change | Vercel previews (`bin/bailey-vercel try` in Bailey's repo) | a second copy with `SITE_STAGE=copy` |
| Logs | Vercel keeps them for an hour; counts and errors go to canopy ([logging.md](logging.md)) | the log lines go to standard output |

**Does not depend on the host:** the database (Upstash, over HTTPS), timed calls (QStash calls the site's address), the game servers (Fly.io), email and
error reports (canopy), backups (GitHub), DNS (Cloudflare). Another database means a second version of three small files: `family/kv.ts`,
`profile/store.ts` (their interfaces have in-memory twins to test against) and `report/store.ts`.

## Two things Vercel did without our asking
Found by comparing on 2026-12-30, now written down in our own rules:
- it lets any page read our static files (`Access-Control-Allow-Origin: *`). A walled-off game has no origin, so it needs that for the arcade's files;
- it tells browsers not to keep an answer that says nothing about it. Without that, a CDN may keep one player's `/api/me` and give it to the next.
**A CDN in front must follow our `Cache-Control`** and have no minimum time of its own.

## Try it here
```
cd site && PUBLIC_ARCADE_ORIGIN=https://play.marshellis.com npm run build:server
SITE_STAGE=copy SESSION_SECRET=<32+ characters> PORT=8080 node server/index.mjs     # copy = storage in memory, nothing real
node scripts/compare-hosts.mjs http://127.0.0.1:8080
```
The server answers to the site's two names only (and `/healthz` for a load balancer), so ask it with `-H "host: games.marshellis.com"`.

## Moving
1. **Privacy first.** [security-programme.md](security-programme.md) § The companies that handle data for us says what a new company needs: its written promise, a line in
   `privacy/inventory.ts`, and perhaps a new yes from parents.
2. **The account.** Something that runs the container (`site/Dockerfile`), a CDN or load balancer before it with HTTPS for both names. It must pass on the
   `Host` header. Set `PROXIES` to the number of steps in front (CDN and load balancer: 2). Too high, and a caller can lie about who they are.
3. **The settings** from [runbook.md](runbook.md), plus `SITE_STAGE=live`. Vercel does not give the live `SESSION_SECRET` back to anybody. With a new one everybody
   signs in once more; nothing is lost, it only signs cookies and short links.
4. **The database** was made through Vercel's marketplace. Keep it while moving the site. Before closing the Vercel account, make one directly at Upstash and move
   the data with a backup and restore ([backup-restore.md](backup-restore.md)). The timed calls (QStash) were made the same way.
5. **Build with** `KEEP_FROM=https://play.marshellis.com`, so that games people have open keep their files.
6. **Compare** (`scripts/compare-hosts.mjs <new address>`), then the browser checks (`e2e/live-smoke.mjs`).
7. **DNS:** point `games.` and `play.` at the new host together. Leave Vercel running for a day: going back is the same change the other way.
8. Point the `deploy` job at the new host, and look at `/api/health` for the right `version`.

The container holds every game (about 1 GB). That is fine to start with; if it gets slow to ship, the files under `dist/client` can go to file storage behind the CDN, but
then the address rules must be followed there too.
