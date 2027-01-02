# Getting a family going

Play first; set up when there is a reason to. A child or a parent may find us first, and the child may have a phone of their own or use a parent's.
Code: `site/src/lib/family/device.ts` (server), `site/src/lib/join-client.ts` (`/join`), `site/src/pages/family.astro`, `site/src/lib/who-client.ts`.
Tests: `site/test/sim/devices.sim.test.ts`, `site/test/sim/made.sim.test.ts`, `site/e2e/joining.spec.ts`, `site/e2e/made.spec.ts`.

| Who was first | Whose phone | What happens |
|---|---|---|
| Child | Their own | Time is up → "Ask my grown-up" → `/join#ask` shows a square and a code → the parent opens it on their phone, makes an account or logs in, adds the child, picks them → the child's screen changes by itself |
| Child | The parent's | The same screen → "My grown-up is here, with this device" → `/family` |
| Parent | Child's own | `/family` → add a child → "Set up their own phone or tablet" → the child scans the square, or types the code at `/join` |
| Parent | The parent's | `/family` → "Play on this device": that child is signed in and parent mode is locked. The parent gets back with the password |
| The owner asks us | Any | We prepare the account ([runbook.md](runbook.md) "Make a family account"): one email to the grown-up, who chooses a password and agrees; the children are made then |

Afterwards, on any device of the family, **Sign in** asks "Who's playing?". Anywhere else it asks for a username and PIN (older accounts), with a
button to `/join`. **A child cannot make an account without a grown-up** (since 2026-12-27): "New here?" leads to `/join#ask`.

## Making an account (`/family`)
Two boxes and a button. Then "Check your email": its button, "Verify my account", is the parent's yes to the notice below it, with no page in between ([why that is allowed](legal/ftc-check.md)). It lands on
"Add your child", logged in also in another browser (a phone's mail program has its own): only that first time, and never over somebody else's login. Later clicks lead to the log-in form. The page
they signed up on notices the yes too. The family's name is changed there, after the yes. Without email (tests, a preview) the notice and the button are on the family page.
Tests: `site/e2e/signup.spec.ts`, `site/test/sim/consent.sim.test.ts`.

## The codes
- Six letters and numbers, no vowels, nothing that looks alike. Kept in the database as `join:<code>` with a timer; gone once used.
- **A child's code opens nothing.** Only the device that was shown it holds the signed token that collects the parent's answer. It works for an hour.
- **A parent's code is a key**: whoever has it can use it, once, for 15 minutes. Wrong codes count towards the same limit as wrong PINs
  (30 from one connection in 15 minutes).
- **Somebody could send a parent a link with the code of their own device.** So the parent's page shows the code, says to stop if it is not on the
  child's screen, and nothing happens until they pick a child.
- The square is drawn on our own server (`site/src/lib/qr.ts`).

## Forgot your password (`site/src/lib/family/reset.ts`)
Shown only when the site can send email. The link works once, for an hour, and stops working when the password changes. The answer is the same for an
address we do not know. At most 5 a day to one parent, 10 a day from one connection.

## Not built
- No way to sign one device out from the parent's phone (a lost phone). Decided not to: `docs/decisions.md`, 2026-12-27.
