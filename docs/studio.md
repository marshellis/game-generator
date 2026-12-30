# The game studio

A family we gave access to makes its own games on the site: they tell **Game Maker** (an AI agent that runs in canopy) what they want, it builds the
game, they play it on the page and ask for changes, a grown-up asks to put it on the site, and one of us says yes. No pull request, no deploy.
The site's own games can be changed here too, by the family that made them: [One game, one history](#one-game-one-history).

| Page | Who |
|---|---|
| `/studio` | a family with access: its games, the chat, publishing |
| `/studio/access` | us (an "owner"): who has it, give, take away, take a game off the site |
| `/studio/review` | an owner: the games that wait for our yes |
| `/made/<id>?key=<word>` | whoever has the family's own link |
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
- **A person publishes, never the agent.** The page offers Game Maker six actions (`readGame`, `startFrom`, `tryGame`, `changeGame`, `robotSays`, `makeWish`) and tells it nothing about the site.
  Publishing needs the parent's own login, and the password too when a child is signed in on the device. A child's login never does it.
- **Every version is checked twice** with the site's own bundle check, on the server: when it comes in, and again from the stored files when it is published or
  put back. One entry, no servers, no camera, at most the sizes in `studio.json`.
- **Nobody finds a game before our yes** ([below](#before-it-is-on-the-site)). `liveVersion` in `games.ts` is the one place that says which version everybody can play.
- **A version never changes.** Its name is the SHA-256 of its files; publishing again makes a new one, and an old one can be put back.
- **It runs locked in**, before and after publishing: `play.` host, sandbox without an origin, `connect-src 'self'` and nothing to connect to, no storage of its own (`serve.ts`; `/arcade/_g/`). A draft's address is signed and ends after 2 hours. A published file is served only while that version is live, so
  taking a game down works at the next request.
- **No real names.** The maker's name is one of ours (`profile/nickname`), picked when publishing.
- **Before the first message** the parent reads and accepts `notice.ts`. Change the words, change `NOTICE_VERSION`: the studio waits until they said yes again.

## Starting from a game that works
**Make a new game** (`/studio?new`) shows nine kinds, and "Something else" for an empty page. Each kind is a whole game in `site/src/starts/<kind>/`: sound, pause, touch controls, a win and a lose, and it tells
the robot how it is played. `starts.ts` copies it into the family's new game as the first version (a copy: changing a start never changes a game made from it), and `start-kinds.ts` has the names and words. Game Maker
can do the same on an empty page (`startFrom`); `kit.ts` tells it which kinds there are.

- **What every start shares is `starts/base.js`**: the screen, keys, touch buttons and stick, sound, pause, best score and `MGRounds.end()`. `game.js` is the game.
- **Why these nine:** they are the kinds the children here have made or asked for most. To add one: a folder, a line in `start-kinds.ts`, then `npm run robot -- start` until it is right on both screens.
- **An untouched start is not somebody's game yet.** The maker reads "play it, then say what to change", and the check at `/studio/review` tells the owner when nothing was changed.
- Tests: `test/studio-starts.test.ts` (files and the site's check), `test/sim/studio-starts.sim.test.ts` (who may, and what becomes of it), `e2e/studio.spec.ts` (picked, played by the robot and changed).

## The robot that plays each version
`public/arcade/_sdk/studio-play.js` plays a new version in the maker's own browser, out of sight, first on a laptop's screen and then on a phone's (about 5 to 10 seconds, at most 26). It says in plain
words what to mend, what works and what it could not tell: does it start, does each control do what the game says, can it be won and lost, does it get stuck, does another round start, is text big and clear enough
and on the screen, are buttons big enough for a finger.

- **How it knows a game:** the game tells it with `MGPlay({ see, controls, win, lose })` (in `kit.ts`, so Game Maker always has the newest words). Without that it tries the usual keys and touches and says what it could not tell.
  It runs on its own clock and always throws the same dice, so a minute of play takes a second and the same game gets the same answer.
- **Who reads it:** Game Maker (`robotSays`, before it says a game is done), the grown-up (under the game, and before publishing), the owner at `/studio/review` and our agent (`look`). It is kept with the version (`played`).
- **It decides nothing.** It comes from the family's browser, which can send anything; the owner's page has "Let the robot play it here", which plays the same files in the owner's own browser.
- **What it costs:** the playing itself uses no AI. Game Maker reading the findings and mending does, and counts toward the family's month like any other work, so after three rounds it is told to stop and ask the maker.
- **Does it get it right?** `npm run robot` plays four good games, our nine starting games and 31 copies that were each broken in one way (`e2e/robot-check.mjs`). Run it after any change to the robot, and add a broken copy for whatever it missed.
  It cannot say whether a game is fun or right for a child. On a slow computer a heavy 3D game can run out of time, and it says so.

## How a game is played
Under a game that is on the site, its family reads how often it was played, for how long, how many stop early, how many rounds are won and where players lose, with a hint what to try (`plays-client.ts`). Everything is in `plays.ts`:

- **Only totals.** The page around a game already sends the play clock's tick; for these games the server adds it to a few counters per game and week. The tick also says: this is the first one, 1, 3 or 10 minutes are
  over, and for a round `won` and `at` (1 to 20), which the game gives to `MGRounds.end({ won, at })`. The names of the parts are `"stages"` in `game.json`, so a game can send no text.
- **Never few enough to point at a child.** A week counts only when at least 5 different people played (`ENOUGH`), each week by itself; "where they lose" needs 5 different people who lost there. Numbers are rounded.
  With fewer, the page says only that there are not enough yet, not how many.
- **Different people without who:** the week's key and HyperLogLog of [logging.md](logging.md). The key is destroyed after the week.
- **A child is counted only after their parent's yes** to this (`PLAYS_SINCE` in `family/consent.ts`), and until then their page is not told to send anything. An older yes goes on counting for all else. Parents see
  the question only while a real family has the studio (`inUse`; `give` with `test: true` is our own test family). Somebody not signed in has no parent to ask: only plain totals, never told apart, and they do not count towards the 5.
- **Not counted:** the maker's own family (by account, and by device for guests), an account without a parent, games played through a family's link, drafts, and robots.
- **Which games:** games from the studio, and the site's own games that belong to a family, while that family has the studio. The server says so in the play clock's answer (`game.counted`); without that word the page
  sends nothing of this and the server keeps nothing (tested for every game on the site). Nobody else sees the numbers, and Game Maker is not told them.
- Tests: `test/sim/studio-plays.sim.test.ts` (the attacker is a maker who wants to know what one child did).

## Before it is on the site
A family always plays its own games. For everybody else, one of us says yes first ([publishing.md](publishing.md)); `test/sim/studio-review.sim.test.ts` tries every way round it.

1. The grown-up presses **Put it on the site**: the version is frozen and waits (`asked`, `studio:waiting`). What is on the site stays there meanwhile. canopy hears `StudioReview`
   (`firstTime` or `newVersion`, nothing about the game or the family).
2. **An agent of ours** (Bailey) reads the files (`look`) and writes down what it found (`found`), through `/api/admin/studio`. It is not told whose game it is. Its words are advice: no action of that key says yes.
3. **An owner** opens `/studio/review`, linked from their family page with the number that wait: plays it, reads what the check and the agent found, and says yes or no. A no needs a reason, and the
   family reads it. A yes may raise the age rating, never lower it. It takes the owner's own login and their password each time (`review.ts` `decide`).
4. **The yes is for exactly those files**: `yes` is kept by release, the SHA-256 of all of them. A changed game waits again; an old version that has a yes can be put back at once. Files we said no to cannot be asked again as they are. An age we raised stays for the versions after it, and for the link, until an owner picks another.

This holds for a change to one of the site's own games made here too; its age stays in git. (A change made through a pull request is not a family's publish and goes as before.)
Who the owners are cannot be changed with a key once there is one, or an agent could name its own reviewer: that takes the database. An owner may say yes to a game of their own family; there is only one owner today, so
nobody else could.

**A link for people the family chooses** (`share`): the grown-up makes one, and whoever has it plays that version without our yes. It is on no list, has no leaderboard, says that we have not looked at the game,
and ends when they end it (always allowed), when we stop the game, or while they do not have the studio. `/studio/access` lists the games that have one. The site's own games have none.

## How a change travels
Game Maker calls `changeGame` on the page -> `POST .../try` applies the edits to the stored files, checks them and keeps them as the version being tried ->
the page runs it for a few seconds out of sight, presses Play and collects what the browser complains about (`try-client.ts`) -> no errors: `POST .../keep`, and it is
the version they play. Errors go back to Game Maker, and the maker keeps the good version.

`readGame` also returns the `kit` (`kit.ts`): the shared libraries, the limits, and what a game here can and cannot use. That is how Game Maker learns of
something new: **a feature that reaches the studio is added to `kit.ts` in the same pull request.** A big game's big files come as a name and a size, and are
asked for by path; `changeGame` takes edits, whole files and files to remove, so nobody has to send a whole game again.

## One game, one history
The site's own games (`public/arcade/`) live in git and are often changed there, through canopy. Their family can also open them in the studio. Whose they are
is said by us (`own` in the [runbook](runbook.md#the-game-studio)), in the database and never in git.

- **What opens** (`vite.shared.mjs` decides, `ours.ts` lists): web games that are `isolated`, are not built elsewhere and have no server of their own. The others are
  listed with the reason and where they are changed.
- **Opening** copies the game's release into the studio. Every version remembers the release it came from (`base`).
- **Publishing**, after our yes, puts it on the game's own page, under its maker's name: `studio:ahead` says which version, and the play clock tells open pages
  (`game-state.ts`). The same address, the same saves, the same leaderboards. Its card, title and picture on the front page follow when git has it.
- **Nothing is written over.** A version can be published only when its `base` is still the newest one. If the game changed meanwhile, the page brings both together,
  line by line; when both changed the same place, the newest opens and the family's own stays in its list.
- **Into git:** `npm run studio` says what git does not have yet, `npm run studio -- pull <game>` takes it in, and `src/data/studio-merged.json` remembers it. A pull
  request that changes such a game without that is refused (`check`, in deploy.yml). Even past that check the site keeps showing the studio's version.
- **What can change:** in game.json only its words, how it is played and its picture. Not who made it, its boards or its ages. Older games have things in them the check refuses
  (their own localStorage, say): what was there may stay, nothing new of the kind comes in.
- **Another person's game:** the page says who made it and to ask them first.

## From canopy
Canopy is a second door to the same games, for who prefers it and for work this page cannot do. **"Work on it in canopy"** on a game's page makes a link for the agent
(`door.ts`). It opens that one game for a day: the agent reads it (`GET /api/studio-door`) and sends a version in (`POST`), with pictures if it likes. The version goes
through the same check, waits as `brought`, shows up on the page, and becomes the family's version only when somebody there tries it and it runs; if not, the
agent reads why. The link says nothing about the family and cannot keep, publish, take down or delete. A new link ends the old one.
Bailey's side: `bin/bailey-studio pull|push <link> <folder>`.

## What the studio cannot do yet
Game Maker says so and sends a **wish** (`makeWish`, `wishes.ts`): a subject from a fixed list and one sentence about the game. It is kept without whose it was; one with an
address, a number or a link in it is refused. Canopy hears only the subject, as the problem `StudioWish`; Bailey reads the sentence from `/api/admin/studio`, files a card
and marks it done (`wish-done`). A wish from our own live check (`MarshellisRobot`) is kept but not told to canopy. Something built for one wish goes into the shared libraries or the SDK, and into `kit.ts`, and is there for everybody.

## Pictures, sounds, fonts and models
The maker adds them on the page (`add-client.ts`, `assets.ts`), under a name they make up: never the file's own name, which can say who somebody is. A picture is
drawn anew on the device first, so what a camera writes into it stays behind; the server refuses a file that still says where or when it was made, or that is not
what its name says. Game Maker gets the name, kind and size, never the file. A version remembers which ones it has, so an old version keeps its old picture. Each
file is kept once, in the same database as everything else: 3 MB a file, 8 MB a game, 15 MB a family.

## Saves, leaderboards, questions
A game on the site saves, asks questions and gets brain breaks through the page around it, like every arcade game. Its save is `made-<id>`. A leaderboard is
declared in its game.json as usual, under the game's own name; on the site that board is called `made-<id>-hi-<name>` (`-lo-` when the lowest wins), and the page
translates (`names` in `GameHost.astro`), so no game can reach another's. Through the family's link a game saves as `link-<id>` and has no leaderboard. A board takes scores only while the game is on the site, and goes when the game is
deleted. Who may be on it is the same rule as everywhere: only with the parent's yes. In the studio itself, before publishing, saves stay on the device, boards are
empty and questions answer `{ asked: false }`.

## What the site tells canopy
The chat is canopy's own panel. Our server vouches for the family with a signed note that holds one random id (`family-<32 hex>`), the same every time for one
family account and made for this only. No name, email, age, or which child it is. Canopy keeps the conversation; a game remembers which one is its own.

**Deleting the messages** (`forget.ts`): the grown-up's button "Delete all messages" takes the chat from their pages at once and asks canopy to erase everything under
that random id as soon as the work of their last message has been read, and 30 minutes after that message at the latest: with the messages canopy forgets whose work it was, and what we had
not read yet would count for nobody. The deadline does not depend on reading anything. Until canopy has done it there is no chat for the family (`deleting`), and the page says so.
Deleting the family account asks at once. The list of what waits is `studio:forget`; the five-minute call looks at it (`/api/admin/canopy-report`), and the daily clean-up too;
`GET /api/admin/studio` says how many wait (`forgetting`).

## What it costs, and the monthly limit
Canopy counts the tokens of every answer and prices them at Anthropic's list price (its docs/architecture/analytics.md "Usage and metering"). `usage.ts` reads those
records with the five-minute report (`POST /api/admin/canopy-report` says `usage: done`), signed with the site's key, and keeps each one for 400 days: `studio:used:<family>:<UTC day>`
by record id, so a newer copy replaces an older one, and a sum per day in `studio:spent:<family>`. That is what a later decision to charge would be made from; today nobody is charged.
- **By family, not by child:** canopy knows a family as one random id, on purpose, so it cannot say which child asked.
- **The limit** is dollars at list price in a UTC month: `dollarsPerMonth` for everybody, or a family's own. The owner sees both, and what was used, at `/studio/access`. `mayChat` stops new
  messages at the limit. A family reads "Game Maker has done all it can for your family this month", never a price.
- **Late:** the numbers are up to 15 minutes old, and a pass for the chat lasts half an hour, so a family can go over by what it types in that time. The daily number of messages bounds it.
- If canopy cannot be read, the last numbers stand; `/studio/access` and `GET /api/admin/studio` (`usageRead`) say when they are from, and the log has `studio-usage-not-read`.
- Deleting the messages does not take the counts away (else it would lift the limit). Deleting the family does.

## Limits
`site/src/data/studio.json`, and `studio:limits` over it without a deploy (runbook). Messages are counted from canopy when a pass is made (every half hour at
most), so a family can go over by what it types in that time.

## Not done
- Made games are not in the site's search.
- Playing online with friends works ([online-rooms.md](online-rooms.md)), but not in a game that was on the site before: its `players` and `together` are changed in git.
- The site's own games with a server, built from another repository, or made with Unity or Godot are listed but not changed here.
