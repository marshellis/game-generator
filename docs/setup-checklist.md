# Setup checklist - turning the family platform on

Everything ships dark: with none of these set, the site, the games and the servers behave exactly as
before (everyone is "free", no passes, no billing). Set them in this order; each step is independent.

## 0. Site storage must work first
(History: the original Upstash database was deleted/uninstalled around 2026-10-12, which made every account and
leaderboard call return 500. A new store `games-redis` was provisioned on 2026-10-31 via
`bin/bailey-vercel integration add upstash/upstash-kv --name games-redis`; the old accounts/scores were not recoverable.)
`/api/leaderboard?game=flappy` must return JSON, not 500. It needs Vercel env `KV_REST_API_URL` and
`KV_REST_API_TOKEN` (the Upstash for Redis integration) and a running database.
Also required: `SESSION_SECRET` (any long random string; changing it signs everyone out).

## 1. Game pass (verified names + parent time limits in online games)
Make one random secret (32+ chars) and set the SAME value in four places. Never reuse `SESSION_SECRET`.

| Where | How |
|---|---|
| Vercel project `site` | `GAME_PASS_SECRET` (Production) |
| Fly `galaga-server` | `fly secrets set GAME_PASS_SECRET=... -a galaga-server` |
| Fly Battle Royale app | `fly secrets set GAME_PASS_SECRET=... -a <app in battle-royale-server/fly.toml>` |
| Fly Hide & Seek app | `fly secrets set GAME_PASS_SECRET=... -a <app in hide-and-seek-server/fly.toml>` |

Optional: `GAME_PASS_REQUIRED=1` on a Fly app refuses anyone without a valid pass (default: no/invalid pass = an anonymous "Player N"; a forged pass can never claim a name). Trade-off: required = every online player is a named profile with an enforced limit, but guests cannot play online. See `docs/runbook.md`.

## 2. Subscriptions via the website (Stripe)
1. Create a Stripe account. For each product in `site/src/config/money.json` that is sold on `web`, make a product and a price with the **lookup key** written there
   (`family-month`, `family-year`). A subscription's price must renew as often as the file says, or it is not offered.
2. Vercel env: `STRIPE_SECRET_KEY`, `SITE_URL=https://games.marshellis.com`.
3. Stripe -> Developers -> Webhooks -> add endpoint `https://games.marshellis.com/api/family/billing/webhook/stripe` with events `checkout.session.completed`,
   `checkout.session.async_payment_succeeded`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `charge.refunded`,
   `charge.dispute.closed`; copy its signing secret to Vercel `STRIPE_WEBHOOK_SECRET`. The shop is closed until both keys are there.
4. Test with Stripe test mode first (a test card, then cancel from /family and watch the date message).

## 3. Subscriptions on iPhone / Android (RevenueCat)
The app is `marshellis/marshellis-games-app` (its `docs/store/` has every step). On this side: webhook
`https://games.marshellis.com/api/family/billing/webhook/revenuecat` with Authorization header `Bearer <secret>`, the same secret in
Vercel `REVENUECAT_WEBHOOK_SECRET`; the app user id is the household id. What the webhook does (`billing.ts`, tests in
`family-billing.test.ts`):
- Every purchase is one record with what it gave; the shop's product name says which product it is ([money.md](money.md)). A name we do not know is refused, so RevenueCat repeats it.
- Doubles, late events and test purchases are handled; test purchases count only for `REVENUECAT_TEST_HOUSEHOLDS`.
- `TRANSFER` (Restore while signed in to another family) moves what was bought in that store. RevenueCat's setting: "Transfer to new App User ID".

## 4. App store (outside publishers) - NOT OPEN YET (`docs/publishing.md`)
Vercel env: `STORE_PUBLISHER_EMAILS` (comma list of parent emails allowed to submit; when `publishing` is for sale they also need to have bought it),
`STORE_ADMIN_EMAILS` (who reviews at `GET/POST /api/family/store/queue|review`). Leave `STORE_INVITE_ONLY` unset (= on).

## 5. Before any of this is public
- `/privacy` and `/terms` are live and `/family` is linked from every page (2026-12-25). Still the owner's: the postal address, the phone and the switch
  for email ([runbook.md](runbook.md#email-to-parents)), before inviting families we do not know.
- Decide what is free and what is paid: `site/src/config/money.json` ([money.md](money.md)).


## 6. Guest play limit
Visitors without an account ("guests") get a flat daily allowance, metered server-side against a signed `mg_guest` cookie
(the arcade wrapper page owns the clock, so every game is covered). Default **15 minutes/day**; set `GUEST_PLAY_MIN` in Vercel
to change it (`off` = unlimited). At the limit the game is blocked and the visitor is offered a way to their grown-up (`/join#ask`).
Accounts without a family from before 2026-12-25 are unlimited; managed children follow their parent's rules. Clearing cookies or a
private window starts a new guest day - that cannot be prevented without accounts.

## 7. Also see
Every environment variable, deploy/rollback, health and incident steps: [runbook.md](runbook.md). How it fits together: [architecture.md](architecture.md).
