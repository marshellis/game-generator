# Selling: how it works, and how to change it

**Today everything is free and nothing is for sale.** What is sold is one file, [`site/src/config/money.json`](../site/src/config/money.json).
Change it in a pull request; it is live a few minutes after the merge, on the website and in the apps, with no new app version.
Turning a product on is the owner's decision.

## The file

- `selling`: the one switch. `false` = nothing is offered anywhere.
- `things`: what can be free or paid. With `free` and `full` it is an amount (`null` = no limit). Without them it is open or not.
- `products`: what a family can buy: `on`, a name, a kind, which things it `unlocks`, and where it is sold (`in`) with its name in that shop.
  `web` is our website. Every other place is an app: `games` is Marshellis Games, `one-more-floor` would be a game's own app.

There is no price in it. Prices are set in Stripe, App Store Connect and Google Play, and shown from there.

## What always holds (tests: `site/test/money.test.ts`)

- **A thing nobody can buy right now is open to everybody.** So "off", a broken file, a missing file or a shop that is not set up all mean: everything is free.
- **Nobody loses what they paid for.** Each purchase keeps the list of what it gave. Turn a product off, change it or delete it: they keep it.
  Making a product bigger gives the new part to people who already have it. To sell more for more money, make a new product.
- **Never reuse or rename a shop's product name.** Turn old products off and leave them in the file, or a renewal cannot be matched. If a payment arrives for a
  product the file does not know, we refuse the message, so the shop repeats it and shows it as failed: add the product and send it again.
- **Coins, packs and anything random cannot be sold.** The file has no way to write it, and a game on the site that gives random things may not sell anything.
- **Children never see an offer.** Offers and prices need the parent's login (website) or the question for grown-ups (apps). No tests that sort people into groups.

## How to try each way

Every example also needs `"selling": true`.

| To try | Change |
|---|---|
| **Everything free** | `"selling": false` |
| **A free part and an unlock** | Add a thing, `"one-more-floor.premium": { "name": "5 more games" }`, and a product of kind `once` that unlocks it. The rest of the game stays free |
| **Pay one time** | `"kind": "once"`. Theirs for good |
| **Subscription** | Turn on `family-month` and `family-year`. Children above 2, questions above 15 a day and progress reports then need it |
| **Free start (trial)** | Add `"trialDays": 7` to a subscription. On the website each family gets one. For the apps, set the same offer up in App Store Connect and Google Play: the stores decide who gets it |
| **Bundle** | One product with more than one thing in `unlocks` |
| **A thing sold two ways** | Two products that unlock the same thing, for example monthly and one time |
| **Gift or promo code** | See below. Discounts are set up in the shops themselves |
| **An app that costs money to download** | `"kind": "download"`, sold in that app's place. The app opens everything by itself; nothing is locked anywhere else because of it. Not used by any app yet |

A whole example, one game sold in its own app and on the website:

```json
"one-more-floor-premium": {
  "on": true, "name": "One More Floor Premium", "kind": "once", "unlocks": ["one-more-floor.premium"],
  "in": { "web": { "stripe": "one-more-floor-premium" }, "one-more-floor": { "apple": "onemorefloor.premium", "google": "onemorefloor.premium" } }
}
```

**Apple's rule for things bought elsewhere (3.1.3(b)):** what was bought on the website may be used in an app only if the app sells it too. So a product sold on `web`
that opens something inside an app must also be `in` that app.

**Before the first real sale:** the shop accounts and products ([setup-checklist.md](setup-checklist.md)), and the privacy change that names the companies involved.
Then turn the product on, log in at `/family`, and check that it is offered with the right price: a product that is on here but missing in the shop locks its things with nothing to press.

**Turning a subscription off** stops new sales. Families who have it go on paying until they cancel, and can always cancel on `/family` or in the store.
If the thing becomes free for everybody, tell them, or stop their subscriptions.

### Gift codes

```sh
curl -X POST https://games.marshellis.com/api/admin/gifts -H "Authorization: Bearer $REPORT_TOKEN" -H 'content-type: application/json' \
  -d '{"product":"family-month","days":90,"uses":1,"endsInDays":30}'
```
`days`: how long the gift lasts (leave out: for good). `uses`: how many families. `endsInDays`: how long the code works. The code is shown once; we only keep it scrambled.
A parent types it on `/family` once something is for sale. It works on the website only: Apple allows no codes of our own in an app (3.1.1). What it gives then counts in the apps too.

## What a family has

One list for each family (`purchases.ts`), wherever it was bought.

| What happens | What we do |
|---|---|
| Money back (website, all of it; or a bank takes it back) | That purchase stops. A part of the money back changes nothing |
| Money back (Apple, Google) | The same, when the store tells us |
| Money back for a website **subscription** | Also cancel it in Stripe: Stripe does not do that by itself |
| A subscription ends or cannot be charged | It counts to the end of the paid time, or of the store's extra days |
| "Restore purchases" in another family | What was bought in that store moves to that family |
| The same thing bought in two stores | Both are kept. The parent sees it and can stop one. If one ends, the other still counts |
| The family is deleted | The list goes too. Renewing subscriptions must be cancelled first |

**A game's own app** is made in the private repo `marshellis/marshellis-games-app`, folder `game-app/` (the family app is at its root). It asks `GET /api/family/shop` what it may offer, so
turning something off here reaches an app that is already out at a grown-up's next visit.

**A game's own app has no accounts.** What is bought there belongs to the Apple or Google account, on every device with that account, and "Restore purchases" brings it back.
We hear nothing about who bought it and store nothing. It does not reach the family's list, and the family's purchases do not reach that app. Joining them would need a parent's login in that app.

## If purchases are lost

The shops know who paid. Our list is made from their messages, so a lost message or an old backup leaves it wrong. `lib/family/rebuild.ts` reads the shops
again and mends the list: missing and changed purchases, money given back, subscriptions that ended. It never takes away something a shop does not mention, and never touches gifts.

- **It runs every night** (9:43 UTC, `POST /api/admin/purchases`) once a shop is set up. It answers 500, which canopy hears of, when anything was not right, also when it is now.
- **After restoring a backup, run it by hand.** Look first (changes nothing), then write:

```sh
curl -H "Authorization: Bearer $REPORT_TOKEN" https://games.marshellis.com/api/admin/purchases
curl -X POST -H "Authorization: Bearer $REPORT_TOKEN" https://games.marshellis.com/api/admin/purchases
```

| In the answer | Means |
|---|---|
| `changed` | Ours was missing or different |
| `noFamily` | Somebody pays and we do not have the family: it signed up after the backup was made, or was deleted. Find it in the shop by its household number |
| `unknown` | Paid for something `money.json` does not name |
| `onlyOurs` | It counts here and the shop does not know it. Left as it is |
| `unfinished` | More than fits in 45 seconds. Then it needs to run in steps |

Stripe needs nothing more. For Apple and Google set `REVENUECAT_API_KEY` (a **v2** secret key that may only read customers and products) and `REVENUECAT_PROJECT_ID`.
It is tested against pretend shops only, as there are no real ones yet: **try it with a test purchase before selling.**

## For code

- Ask `may(bought, "reports", now)` or `limit(bought, "children", now)` with `bought = await purchases(kv, householdId, now)`; a guest has `[]`. Never ask which product they have.
- `GET /api/family/access`: what this family may use now. Safe for a child's screen: no offers, no names of products.
- `GET /api/family/billing/subscription` (parent): `bought`, `offers`, `alsoPaying`. In an app, `offers` has the app's `apple` and `google` names instead of a price.
- `GET /api/family/shop?app=<place>`: what an app may offer. No login, no id. Ask it behind the question for grown-ups. Offer only what is in the answer **and** known to the app; no answer = offer nothing and lock nothing.
- A new thing for a game on the site: name it `<game's folder>.<thing>`, and set `"rewards": { "purchases": true }` in its `game.json`. Games on the site cannot ask yet: add `access` to the game kit with the first one that needs it.
