# Publishing a game made by someone outside the family

**Status: NOT OPEN YET**, but for the few families with the [game studio](studio.md), whose games already go through steps 3, 4, 6 and 7 below. Nobody else can send us a game today. The store pages say so and the store's API refuses.
This page is what a maker will agree to and what will happen, written down first so that the tools are built to match it.
*A lawyer who knows children's privacy must read it before anybody signs anything.*

## The rules for a maker (version 1)

1. **Data.** Collect nothing about players. No analytics, no tracking, no sign-in of your own. Your game is told a nickname and an avatar, nothing
   else. Camera pictures never leave the device, and we approve each camera game separately.
   We show a maker totals of how the game is played, made by us: rounded, never who, and nothing for a week in which fewer than 5 people outside their family played.
2. **Ads.** None.
3. **Links.** No links out of the game, and nothing loaded from other sites. Everything the game needs is in the files you give us.
4. **Chat.** No text, voice or picture chat, and no names typed by players. A fixed set of emotes is fine.
5. **Purchases.** None. **Nothing random may be bought, with money or with coins that money can buy.** A free random reward must show its odds.
6. **Age.** Choose 3+, 5+, 7+, 10+ or 13+ and say why. We may raise it.
7. **Content.** No gore, sexual content, hate, gambling or drugs, and nothing aimed at a named player.
8. **For everybody.** Readable text, a mute button, a pause, no fast flashing, and never colour alone to tell two things apart. Say honestly
   which controls and devices work.
9. **Play time.** Tell us when a round ends. Never work around a time limit.
10. **Ownership.** You keep your game and let us host and show it. Everything in it is yours or licensed to you. Say where you used AI. If you are
    under 18, a parent signs.
11. **Changes.** Every new version is reviewed again.
12. **Taking a game down.** We may remove a game at once, and we will tell you why. You may withdraw it at any time. A reported safety problem
    comes down first and is discussed second.

### The rule about random things, in full

"Random" is anything where the player does not know what they will get before they pay: a chest, a pack, a spin, a mystery egg.
"Bought" is anything given in return for money **or** for something money can buy, however many steps apart: coins bought with money, gems swapped
for those coins, a season pass that hands out keys. There are no purchases today ([money.md](money.md)), so in practice a random reward may only be earned by playing.
If purchases ever come, the coins they give and the coins a chest takes must be two different things that cannot be swapped.

How it is checked: a game says in its `game.json` whether it has random rewards and purchases (`"rewards"`), and a file that says both is refused.
A person checks that what it says is true.

## The journey

| Step | Who says yes |
|---|---|
| 1. A one-paragraph idea and an age | The owner invites the maker |
| 2. The rules above accepted | The maker, and a parent if the maker is under 18 |
| 3. Built from `site/public/arcade/_template`, tested privately | Automatic checks |
| 4. The files handed over, with the controls and a picture | Automatic checks, then an agent checks rules 1 to 5 and 9 |
| 5. Played on a laptop and a phone | A child tester, with their parent's yes |
| 6. Live, first for invited families, then for everybody | The owner, for exactly the files that were checked. Never the maker, and never an agent alone |
| 7. A new version | Back to step 4 |

## What the automatic check does

`cd site && npm run check:bundle <folder>` (`src/lib/bundle-check.ts`). It **refuses** files that load or link to another site, run text as code, connect
players directly, use the browser's own storage, open or move pages, ask for the camera, a device, a password or a card, leave out the learning
loop, are not what their name says, or ask in `game.json` for more than a game from outside gets. It **shows a person** what a program cannot judge:
places to type, words about money or luck, squeezed or disguised code.

It reads text, and text can be disguised. So it is a help to the reviewer, not the lock. The lock is in the player's browser: a frame with no origin, a
policy that lets the game load only its own files, and a page that answers only a short list of requests. One thing the browser does not
stop is a direct connection between two players, so that is refused here and looked for again by the reviewer.

A yes is for one release, named by the SHA-256 of its files, and only an owner who is logged in and types their password gives it (`src/lib/studio/review.ts`,
[studio.md](studio.md#before-it-is-on-the-site)). Taking a game off takes effect at the next tick. Before the store opens, two things of the table still need
building: a child tester's word (step 5), and a second reviewer, so that nobody says yes to a game of their own family.

## What has to be true before the store opens

- We host the files. A game never runs from its maker's own address, because then it could change after it was approved.
- Built: a game cannot read or wipe another game's saves (it runs isolated).
- Built: what is live is one exact set of files. Going back to the set before is one step, and a game can be stopped while it is being played.
- Built: the automatic check, and the rule that a yes is for exactly the files that were checked.
- Built, for games from the studio: somewhere to keep the files, and the reviewer's page.
- **Missing:** the same for a game made elsewhere, with its upload; a child tester; a second reviewer.
- The owner has read this page, and so has a lawyer.
