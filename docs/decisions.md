# Decisions

Newest first: date, what was decided, why, who. Add an entry whenever something is decided about how the kids'
games are made or shipped.

## 2027-01-02: Better mechanics in the learning games, and no more streaks (Jonathan asked, Bailey decided the details)
- Jonathan asked for a review of each learning game and for the best ways to make them better to play. Rules and reasons: [mechanics.md](mechanics.md).
- **Hints that explain** in all five puzzles, notes and undo in the number puzzles, undo in logic grids. A hint never fills anything in, and the puzzle still counts.
- **Days in a row became different days.** A missed day used to take a badge away. Nobody lost one: whoever had played three or seven days in a row has played on that many days.
- **An ○ in a logic grid crosses out its row and column.** Before, every ✗ had to be tapped.

## 2027-01-02: What a child knows comes from their answers, and anybody can make the exact exercise (Jonathan, with Bailey)
- Jonathan asked for an audit of the brain games and of progress by child, a look at the latest research, and an easy way to make one exercise ("math snake"). Findings and
  reasons: [learning.md](learning.md).
- **A worksheet counts skill by skill, from the first check of each answer.** Before, every finished worksheet was two right answers on one skill, "Math worksheets", whatever was in it.
- **A finished puzzle is counted as finished, never as "right".** It raised every child's percentage.
- **Looking at the answers first means it is not solved.** Nothing is taken away, and a new one is one tap.
- **Learned means learned at this difficulty.** Nobody lost a skill they had: older records belong to wherever the child is now.
- **`/make` makes any of 28 exercises and puzzles on the spot**, and search finds them by the names people use. Logic grids stay out: their clues are written by hand.
- **Not done:** no claim that puzzles make a child smarter (the research does not support it), no chat tutor, no timed drills.

## 2026-12-30: Beta testers (Jonathan)
- Jonathan wanted "the concept of beta testers for families and users which makes any changes to tos or other functionality not require additional sign off because they signed off as a beta tester".
- **One agreement that names what is tried**, instead of a yes to anything: the law wants a new yes for a new use of a child's information ([legal/ftc-check.md](legal/ftc-check.md)). So naming the plan is what keeps the questions rare.
- **By invitation, signed by the grown-up, by email plus.** Everybody else keeps what we promised them. How it works: [beta-testers.md](beta-testers.md).

## 2026-12-30: Stay on Vercel, able to move (Jonathan)
- Jonathan: "can leave it for now but design the architecture such that it's not hard to move later".
- **One file knows the host** (`site/src/lib/host.ts`; a test holds it), and the same site also builds as a plain container. It is compared with the live site every
  week, because a way out that nobody tries stops working. How to move: [hosting.md](hosting.md).
- **The address rules stay in `vercel.json`**, written once. Our own server follows the same file, so the walls around the games cannot differ between hosts.
- **Not done:** a second database behind our interfaces, or setting anything up at AWS. Upstash works from anywhere, and that would be work for a move nobody has decided on.

## 2026-12-29: One way of making games, for everybody (Jonathan)
- Jonathan: "the games should be able to be built just like my kids can do". A game made in the studio is an arcade game and follows the same contract
  (`site/public/arcade/README.md`). Canopy is a second door to the same games, for people who prefer it and for work that adds a library or an engine.
- **It comes in steps.** What works today is what `site/src/lib/studio/kit.ts` says, and nothing else is promised there.
- **Libraries are hosted once** (`/arcade/_lib/`), three.js first, and do not count to a game's size. They are the makers' own files, never changed.

- **Pictures and sounds never go through the chat.** The maker adds them on the page and Game Maker uses them by name: the AI company does not get a child's
  drawing, and big files do not slow the chat down.

## 2026-12-29: Families can make games on the site (Jonathan, with Bailey)
- **Only family accounts we give access to**, one by one, from a page on a phone. Nobody else sees that it exists.
- **A grown-up publishes, never the AI and never a child's login.** Publishing is a button; it needs no pull request.
- **Games live in the database, not in git**: small enough, one place to back up, and taking one down works at the next request.
- **One random id per family** goes to canopy, not one per child: Game Maker need not know who is typing, and the family shares its games anyway.
- **A simple cap of messages a day** until canopy meters it. Nobody is charged. How it works: [studio.md](studio.md).

## 2026-12-29: No leaderboard without a parent's yes (Jonathan)

- **Accounts without a family are on no leaderboard.** Their scores are kept for them, and go up when a parent brings them into a family and says yes to that. The daily job takes off anybody who has no yes.
- **Why:** their names were typed by a child and no parent had agreed to show them.

## 2026-12-28: The privacy work follows the FTC's guidance, not a lawyer (Jonathan)

- Jonathan: "We aren't going to be getting a lawyer, there are good best practices available online". The check is `docs/legal/ftc-check.md`; do it again with every change to what we keep or show.

## 2026-12-27: No new accounts without a grown-up (Jonathan, with Bailey)

- **The site no longer offers a child an account of their own.** "New here?" leads to `/join#ask`, where a code brings their grown-up in. The server says no too (`ask-a-grown-up`).
- **Guests play as before, and accounts that exist keep working**: sign in, new nickname, download, delete, or be brought into a family.
- **Why:** a parent's yes comes before we keep anything new about a child, and there is one simple way to get an account.
- Tests and the browser tests may still make one (`alone`, only with in-memory storage), so the existing ones stay tested.

## 2026-12-27: A parent's age choice is a real limit for their child (Jonathan, with Bailey)

- **A child in a family cannot play a game older than their parent chose**, from a link either: the play clock's answer says `older`, and the page around the game does not open it (or closes it).
  Changing the choice counts at once. This replaces "a link still opens it" from 2026-12-26 for them.
- **Guests and accounts without a family are not stopped**: nobody we know chose for them. The shelves still start at 7+.
- A game's own files can still be opened by somebody who knows their address, as with the time limit.

## 2026-12-27: The first app release is free, and no list of devices (Jonathan, with Bailey)

- **The first release of the phone app sells nothing.** Buying comes later, in an update.
- **We do not build "sign this one device out".** For a lost phone it is the least of a family's worries, and a parent's own area is behind their password.

## 2026-12-26: A parents' notice people can read (Jonathan, with Bailey)

- **Six short lines, each with a label, with every fact the rule asks for in them.** 16 CFR 312.4(c)(1) wants them in the notice itself, so only the full policy is behind a link.
- **We ask again only for something that would surprise a parent** (a new kind of information, somebody new who gets it, a new use), and then show what is new first. Saving where a child is in a game is not that: the notice always said "saving their games". Better words alone never cost a parent a second question.
- **Why:** nobody reads a page of legal text, and a yes to something unread is worth little to a parent or to us.

## 2026-12-26: Pages for the people we invite (Jonathan, with Bailey)

- **Every game page says what parents need to know**, with the things Common Sense Media looks at (`docs/ages.md`). In our own words: they have not reviewed us, and we never say or hint they have.
- **`/teachers` lists every printable by grade, `/lacrosse` is for teams.** Each is its own area in `.canopy/product-areas.yaml`, so its views tell us if an invitation worked. Totals only: no tracking links.

## 2026-12-26: The shelves start at 7+ (Jonathan, with Bailey)

- **Everybody sees games up to 7+.** A grown-up adds the 10+ and 13+ ones on `/family`: for each child, or for this device when nobody in a family is playing.
- **Why:** a parent or teacher who arrives from a shared link should meet games for everybody first. No game was changed or removed.
- **It decides what is shown, not what may be played.** A link straight to an older game still opens it, and the family page says so.

## 2026-12-26: Test copies have no real data (Bailey, for Jonathan)

- **A copy of the site for trying a change uses memory, decided in the code**, not by its settings: Vercel gives every copy the real database's key, and one forgotten setting
  would have let a half-finished change write to real families' records.
- **Made when somebody wants one, not for every pull request.** The free plan allows 100 deploys a day and one share link in all, so the link carries the project's bypass key instead.

## 2026-12-26: The big games' files are not in git (Bailey, for Jonathan)

- **Unity and Godot builds are downloads on this repository's GitHub release `game-builds`**, named by what is in them. In git a game is its `game.json`, which names the build
  and the source it was made from. Free, no new account, and no size limit we could meet (2 GB a file). A deploy fetches and checks them.
- **Why:** every new build added its whole 5 to 50 MB to the repository for ever. It was 1.9 GB.
- **The history stays as it is.** Making it smaller means rewriting it, which breaks every open branch and copy. `git clone --filter=blob:none` skips it.
- **Not Cloudflare R2:** it needs an account and a card. It is still the plan for games from outside (2026-12-25).

## 2026-12-26: Half the games are walled off from each other (Bailey, for Jonathan)

- **Every web game that can run without an origin now does**, including ones written for `localStorage`: a small stand-in gives them the same storage,
  kept as their save, and brings the old keys over once. This replaces "games with players' saves stay where they are" (2026-12-25) for web games.
- **Saves from before the move stay where they were.** Nothing is deleted, so going back loses only what was played since.
- **Unity, Godot and camera games stay.** They need a real address of their own, which is the second-domain question below.

## 2026-12-26: A child's saves go with their account (Bailey, for Jonathan)

- **Only for a child in a family**, and only once the parent has agreed to the text that says so. Guests and small accounts keep theirs on the device: nobody has said yes for them.
- **The device first, the account second.** A game never waits for the network, and playing without one works.
- **Two devices that went on without each other: the child picks.** We cannot know which game is further, and "the newest wins" would delete progress without a word.
- **We never look inside a save.** It goes back to the game that wrote it, and to a parent who downloads everything.

## 2026-12-25: The platform under the games (Bailey, for Jonathan)

- **Everything about a game is in its folder** (`game.json` version 2). What it does not ask for it does not get. The lists that used to be scattered are made from it.
- **The page, not the game, draws sign-in and full screen.** A game never sees a PIN, and the clock, breaks and sandbox stay in full screen.
- **Two kinds of games.** New web games run isolated, with no storage of their own. Games with players' saves stay where they are: Unity names
  saves after the game's address, so moving one loses them.
- **A release is named by its contents**, and which one is live is a small record on the server. So going back, or stopping a game, needs no deploy.
- **Checking files does not make a game safe; the frame does.** The check helps a reviewer. A yes is for one exact set of files and never comes from its maker.
- **No second domain yet.** Isolated games need none. When games from outside need ordinary browser storage (Unity does), the choices are, with prices of today:

| Choice | Gives | Costs |
|---|---|---|
| Stay as we are: isolated games on `play.marshellis.com` | The strongest wall. Web games only; saves through the page | Nothing |
| A second domain on Cloudflare: a Worker, and R2 for the files | An address per game, uploads kept outside our repository, a change live at once | About $10 to $15 a year for the domain. Free up to 100,000 requests a day and 10 GB; past that $5 a month |
| The same domain, as a wildcard on Vercel | An address per game, but every new version is a deploy of the whole site | The domain, and handing part of its DNS to Vercel |

  Advice: stay as we are until a maker is actually invited, then take the second.

## 2026-12-27: canopy sends our email (Jonathan)

- It already runs marshellis.com's mail, so there is no new company, key or DNS record. The switch is there too, not a setting here.
- **A bad minute at canopy never changes how a parent says yes**: only the switch does.
- **The site never sends a message again by itself when the first may have gone.** The parent can ask again.

## 2026-12-26: A child on their own phone, or on a parent's (Jonathan, with Bailey)

- **Both are first class.** Own phone: a short code on one screen, answered on the other. Parent's phone: "Play on this device", which locks parent
  mode in the same step. How it works: [onboarding.md](onboarding.md).
- **Never an email address or password from a child.** A code replaces both.
- **A joined device can see "Who's playing?"**, like a parent's own: when the child's sign-in ends after 90 days they do not need the parent again.
  The cost: it lists the family's other nicknames. A parent who minds gives each child a PIN.
- **A new password by email** is built and waits for an email sender, like "email plus". Until then there is no way back in for a parent who forgot.

## 2026-12-25: Privacy policy and terms are live, without a lawyer (Jonathan)

- Jonathan: "we are just going to do the best you can do for the privacy policy, go find best practices and see how to implement them". Written from
  16 CFR 312 itself. We never say that a lawyer read it or that we are certified.
- **The policy cannot drift from the code**: one inventory makes its tables, and a test fails on anything stored, set or contacted that is not in it.
- **A parent reads a notice and agrees to that version.** When what we keep changes, they are asked again before adding a child. "Email plus" is built
  and waits for an email sender. Boards are a separate yes.
- **Unused for 12 months = deleted, but not yet switched on.** The daily job counts; `RETENTION_DELETE=on` is Jonathan's to set.
- **The two-player games go through our relay**, because a direct connection shows each player's network address to the other.

## 2026-12-25: Typing on the home page (Ellis, with Bailey)

- **It has to make you better, not only give you practice.** So: lessons that teach a finger for each key, a record of which keys you miss that
  every game picks its words from, and one specific tip after each run. Being right counts before being fast everywhere.
- **All four ideas, not one**: falling words, a race, a battle and a daily passage, on one shared engine.
- **Nothing is locked.** The page says what is next; a player can still open any lesson or game.
- **Games adjust to the player's own speed**, so grade 1 and grade 8 both get a fair fight.
- **No generator, printout or answer key**, unlike the other home page games: there is nothing to print. It still counts for badges and play time.
- **The Sampler badge stays at six different games**, so adding a game takes it from nobody.

## 2026-12-25: Accounts made without a grown-up (Jonathan and Ada, with Bailey)

- **New ones hold nothing that says who the child is**: a nickname we pick from two word lists (`profile/nicknames.ts`), a picture and a six-number PIN.
  They have a guest's play time each day, no birth year and no learning record. More comes with a family.
- **Accounts from before 2026-12-25 are unchanged**: name, four-number PIN, no time limit. Nobody is locked out.
- **A parent does not type a child's name either**; the same picker is on `/family`, and both can change to another nickname and keep everything.
- **A child in a family changes their own nickname too** (Jonathan, 2027-01-02), on `/profile` or from the menu under their name: picked, never typed, with their PIN if they have one, at most
  eight times in 15 minutes for a family. Download and delete stay with the parent.
- **A player without a family looks after their own record on `/profile`**: download, change nickname, delete, with the PIN.
- Tests may still type names (`anyName`, set only with in-memory storage); a picked nickname follows the live rules everywhere.

## 2026-12-25: A child's scores are private until a parent shares them (Jonathan and Ada, with Bailey)

- **New children in a family are on no leaderboard.** Their bests are kept for them and their parent. The parent's switch moves those bests to the
  boards and back. A team score needs a yes for both names.
- **An account being brought into a family** comes off the boards unless the parent ticks the box on that screen. Its bests are kept.
- **One list of everything kept about a player** (`profile/records.ts`) answers a download, a delete and the switch, so the three cannot disagree.
- **Limits per internet connection** (`profile/place.ts`) hold a keyed fingerprint that changes daily and expires, never an address.

## 2026-12-24: A parent can bring in an account a child already has (Ada, with Bailey)

- **`/family` says what changes before the button that does it**: what the child keeps, the default limits (read from `settings.ts`, so the page
  cannot drift from them), and that there is no way back out except Delete.
- **It takes the child's PIN**, so a parent and child do it together and nobody can bring in a stranger's child.
- **One count of wrong PINs per child** for sign-in and for bringing in, plus a count per parent. A try is counted before the PIN is looked at, so
  many guesses sent at once get no more tries (`profile/tries.ts`).
- Who may sign up, and what an account without a family may do, did not change: that is Jonathan's to decide.

## 2026-12-24: Challenge a friend, and reporting to canopy (Jonathan and Ada, with Bailey)

- **A challenge link holds the game and, if ticked, a score.** Never who sent it or a message, and both ends drop anything that is not a whole number, so nobody
  can put words on the page with a link. A friend is a guest under the guest rules as they are. Who may sign up did not change.
- **Two numbers are kept: links shared, links opened.** Not which game and not who, so a link cannot be followed from one child to another.
- **Only higher-is-better boards offer a score**: "score to beat: 41" means nothing for a race time.
- **Reports are signed with a key only the site holds**, and carry counts and closed words (`logging.md`). QStash makes the five-minute call because
  GitHub's schedule runs hours late.

## 2026-12-24: Learning profiles and goals (Jonathan and Ada, with Bailey)

- **Off until the parent says yes, per child.** The draft policy promises fresh consent for new information about children. The yes is to a
  numbered text; a new text pauses the profile until it is read.
- **Closed lists only.** No box a child's name or story could be typed into, so nothing needs moderating or hiding.
- **Goals come from answers.** Nobody can tick one. A missed day is not mentioned and never costs play time; a passed date is shown to the parent only.
- **Only the parent can shorten breaks**: it decides how much a child learns. Everything else on the profile the child may change too.
- **On every plan.** Goals, strengths and this week against last are free. The paid plan still holds what it held: more profiles, unlimited questions,
  the full report, publishing. Whether that is now enough to pay for is Jonathan's to decide.
- **Reading aloud uses on-device voices only.** Some browser voices send the text to their maker.

## 2026-12-24: Brain breaks that teach (Jonathan and Ada, with Bailey)

- **A miss teaches.** The right answer and one line of "here's how" stay up until the child taps; the skill comes back once in that break.
  The second go does not use up one of the plan's daily questions, because it is part of the same question.
- **"Mastered" has to survive a child who half knows it**, not just one who guesses. In simulation a child who is right half the time is almost
  never called mastered within 40 answers (it was 68%), and one who is right 90% of the time gets there in about 10.
- **Old mastery records are a head start, not a verdict**: they count, but two or three right answers must confirm them.
- **A working level per subject** instead of birth year alone. The parent's offset still shifts it.
- **Scrambled words show consonants and vowels as two groups**, so shuffled letters cannot spell something rude.
- **Questions are checked blind**: a second reader answers them without the key and any disagreement is dropped (3 were).
- **Games may ask a question as part of play** (`mg.askQuestion`). The page draws it, so a game cannot see answers or mint play time. No game was
  wired up: that is for each game's maker.

## 2026-11-25: Unity (Jonathan, with Bailey)

- **Unity 6 (6000.3.29f1).** The kids already had Unity 6 in Hub; 6.3 is the current LTS.
- **Bailey has its own Unity account** (`bailey@marshellis.com`, Personal) for builds, instead of a kid's or
  Jonathan's login.
- **Build on Bailey's cloud runner for the fast loop, GitHub Actions as the backstop.** The runner is bigger
  (8 cores, 30 GB) and keeps Unity and its cache warm: ~1 min rebuilds vs ~15 min on GitHub.
- **Kids keep using Unity Hub on their own machines**, sharing code through GitHub Desktop. Bailey edits
  scripts, kids edit scenes, to avoid merge conflicts.
- **`unity-starter` stays as a private template repo** that new Unity games start from.
- **Bailey's GitHub App does org admin work** (creating repos, Actions secrets), not a personal token: it is the
  org's own identity with short-lived keys. Jonathan granted it Administration: write. Everyday pushes and PRs
  still use the token canopy lends each turn.
- **This knowledge base lives in this repo's `docs/`**, where Bailey can update it with a normal PR, and the
  canopy project "Marshellis Games" (`/w/marshellis/projects/games`) links here.
