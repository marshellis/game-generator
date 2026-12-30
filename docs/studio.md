# The game studio

A family we gave access to makes its own games on the site: they tell **Game Maker** (an AI agent that runs in canopy) what they want, it builds the
game, they play it on the page and ask for changes, and a grown-up puts it on the site. No pull request, no deploy. Games in git are not touched by any of this.

| Page | Who |
|---|---|
| `/studio` | a family with access: its games, the chat, publishing |
| `/studio/access` | us (an "owner"): who has it, give, take away, take a game off the site |
| `/made/<id>` | everybody: a game that is on the site. "Made by families" on the front page lists them |

Everybody else gets the same 404 as for an address that does not exist, from the pages and from `/api/family/studio...`, and sees no link.

## Give a family access
On a phone: log in on **games.marshellis.com/family** with an owner's account, press **Who has the game studio**, type the email address the family logs in
with and your own password, press **Give access**. The family then finds **Game studio** on its own family page, and a child **Make a game** in the menu
under their name. **Take away** on the same page stops new chats and publishing at once; their games stay, and they can still take one off the site or delete it.
Who is an owner, and the same actions for our own machines: [runbook.md](runbook.md#the-game-studio).

## The rules, and where each one is kept
All on the server (`site/src/lib/studio/`), asked on every request; `test/sim/studio.sim.test.ts` is the attacker.

- **Access** is a record per family account (`access.ts`, `studio:access`), off for everybody.
- **May this family chat now?** One function: `mayChat` in `chat.ts`. A pass for canopy is made only after it says yes. Metering by canopy goes there.
- **A person publishes, never the agent.** The page offers Game Maker three actions (`readGame`, `tryGame`, `changeGame`) and tells it nothing about the site.
  Publishing needs the parent's own login, and the password too when a child is signed in on the device. A child's login never does it.
- **Every version is checked twice** with the site's own bundle check, on the server: when it comes in, and again from the stored files when it is published or
  put back. One entry, no servers, no camera, at most the sizes in `studio.json`.
- **A version never changes.** Its name is the SHA-256 of its files; publishing again makes a new one, and an old one can be put back.
- **It runs locked in**, before and after publishing: `play.` host, sandbox without an origin, `connect-src 'self'` and nothing to connect to, no storage of its own (`serve.ts`; `/arcade/_g/`). A draft's address is signed and ends after 2 hours. A published file is served only while that version is live, so
  taking a game down works at the next request.
- **No real names.** The maker's name is one of ours (`profile/nickname`), picked when publishing.
- **Before the first message** the parent reads and accepts `notice.ts`. Change the words, change `NOTICE_VERSION`: the studio waits until they said yes again.

## How a change travels
Game Maker calls `changeGame` on the page -> `POST .../try` applies the edits to the stored files, checks them and keeps them as the version being tried ->
the page runs it for a few seconds out of sight, presses Play and collects what the browser complains about (`try-client.ts`) -> no errors: `POST .../keep`, and it is
the version they play. Errors go back to Game Maker, and the maker keeps the good version.

`readGame` also returns the `kit` (`kit.ts`): the shared libraries, the limits, and what a game here can and cannot use. That is how Game Maker learns of
something new: **a feature that reaches the studio is added to `kit.ts` in the same pull request.** A big game's big files come as a name and a size, and are
asked for by path; `changeGame` takes edits, whole files and files to remove, so nobody has to send a whole game again.

## Pictures, sounds, fonts and models
The maker adds them on the page (`add-client.ts`, `assets.ts`), under a name they make up: never the file's own name, which can say who somebody is. A picture is
drawn anew on the device first, so what a camera writes into it stays behind; the server refuses a file that still says where or when it was made, or that is not
what its name says. Game Maker gets the name, kind and size, never the file. A version remembers which ones it has, so an old version keeps its old picture. Each
file is kept once, in the same database as everything else: 3 MB a file, 8 MB a game, 15 MB a family.

## Saves, leaderboards, questions
A game on the site saves, asks questions and gets brain breaks through the page around it, like every arcade game. Its save is `made-<id>`. A leaderboard is
declared in its game.json as usual, under the game's own name; on the site that board is called `made-<id>-hi-<name>` (`-lo-` when the lowest wins), and the page
translates (`names` in `GameHost.astro`), so no game can reach another's. A board takes scores only while the game is on the site, and goes when the game is
deleted. Who may be on it is the same rule as everywhere: only with the parent's yes. In the studio itself, before publishing, saves stay on the device, boards are
empty and questions answer `{ asked: false }`.

## What the site tells canopy
The chat is canopy's own panel. Our server vouches for the family with a signed note that holds one random id (`family-<32 hex>`), the same every time for one
family account and made for this only. No name, email, age, or which child it is. Canopy keeps the conversation; a game remembers which one is its own.

**Deleting the messages** (`forget.ts`): the grown-up's button "Delete all messages", or deleting the family, asks canopy to erase everything under that random
id. When canopy does not answer, the request waits in `studio:forget` and the daily clean-up asks again; `GET /api/admin/studio` says how many wait (`forgetting`).

## Limits
`site/src/data/studio.json`, and `studio:limits` over it without a deploy (runbook). Messages are counted from canopy when a pass is made (every half hour at
most), so a family can go over by what it types in that time.

## Not done
- Made games are not in the site's search, and cannot be played online.
