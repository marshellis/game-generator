# The ages on the games

Every card and game page shows a small age, like "7+". **It decides what the shelves show: up to 7+ for everybody, 10+ and 13+ once a grown-up adds them on `/family`** (per child, or per device for guests; `site/src/lib/ages.ts`). **For a child in a family it is a real limit**: a link straight to an older game does not open it either (`tooOld` in `site/src/lib/game-state.ts`). Guests and accounts without a family are not stopped, only not shown them. The ages are our own.
Common Sense Media has not seen, rated or approved any of these games. We read what they publish for parents, and then judged our own games.

A higher number is not a worse game. It says who will enjoy it most today, and a small change can open a game to younger players.

## How to pick one

- An arcade game's age is `minAge` in its `game.json`: 3, 5, 7, 10 or 13. The puzzles and Typing have theirs in `site/src/lib/catalogue.ts`.
- `site/test/catalogue.test.ts` fails if a game has none. `site/src/components/AgeLabel.astro` draws it.
- Play the game and look at what is really in it, not at its name: how real the fighting looks, blood, scary moments, words, guns that look
  real, other players online, buying, reading, and how hard it is. When you are between two, pick the older one. Add a line below.

## The "Good to know" notes

Next to the age, a game can carry short notes (`notes` in `game.json`). They say what is in the game, whatever its age:

- **Blood**: any blood is drawn, even a small puff, a cartoon splash or another color.
- **Shooting**: aiming a gun at people, animals or ships is a main part, even when nobody gets hurt. Toy ones say what they are: **Water guns**.
- **Fighting**: hitting, spells or battles are a main part. **Hunting**, **Scary** and **A bit creepy** mean what they say.
- One small game inside a big collection (a foam blaster round in Minigame Mayhem, Star Blaster in One More Floor) does not need a note. Blood always does.

A game with Blood, Shooting, Scary or Hunting is left out of our phone app, because of the app's age rating (`tooOldForApp` in `catalogue.ts`).

## "What parents need to know"

Each game's page has a part for parents, with the things Common Sense Media looks at: what is in the game, other players, ads and money, the camera, and what it is good practice for.
`site/src/data/parents.json` holds our words for each game, and `site/src/lib/parents.ts` adds what is true of all of them. A test fails for a game without a note.

- `inside`: fighting, scares, falls and packs, in one or two plain sentences. Say it as it is: a parent who finds a surprise does not come back.
- `practice`: what playing it exercises. Never that it teaches something, unless it does.
- `meet` (online games): `anyone` if a stranger can turn up, `code` if others need a shared code. Read the game's server to know, not its menu.
- We say there is no chat, and that a typed name is never shown to people you do not know. A game that changes that must change `parents.ts` too.

## What we read

Common Sense Media's own pages on [what they look at in a game](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/games), and on
ages [2 to 4](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/2-4), [5 to 7](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/5-7),
[8 to 9](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/8-9) and [10 to 12](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/10-12), plus the review pages linked below. In our words:

| Age | What we took from it |
|---|---|
| 3 | Nothing scary, no fighting, no selling. Small hands are still learning to aim and time things. |
| 5 | Silly bumps are fine; little ones copy hitting, and darkness, chases and strange faces can upset them. |
| 7 | Cartoon fights where nobody is really hurt. Some reading. No first-person shooting with blood. |
| 10 | Longer fights, fantasy battles, mild spooky moments, harder rules. Not realistic shooting. |
| 13 | Realistic guns, blood, real scares. |

Their ages are single numbers, so a game they put at 8 or 9 sits in our 7+. The number after each game below is the age on their page when we read it (26 December 2026).

## Game by game

### 3+
- **Bounce**, **Flappy**: nothing scary and nothing to read or buy. They are tricky for small hands, so a little one will want a helper. Compare [Crossy Road](https://www.commonsensemedia.org/app-reviews/crossy-road-endless-arcade-hopper) (8), which also has buying and ads; ours have neither.

### 5+
- **Hex Collapse**, **Laser Hop**, **Tumble Rush**, **Bonk Arena**: wobbly characters bump and fall off, and pop back next round. Compare [Fall Guys](https://www.commonsensemedia.org/game-reviews/fall-guys-ultimate-knockout) (8), which adds strangers online and a shop. Ours have neither.
- **Minigame Mayhem** and **Minigame Mayhem: Unity Edition**: short silly contests on one screen with people you know. Toy blasters in one or two of them. Compare [Fall Guys](https://www.commonsensemedia.org/game-reviews/fall-guys-ultimate-knockout) (8).
- **Snowball Arena**: snowballs, and a hit freezes you. Online play is by a code you share. Compare [Splatoon 3](https://www.commonsensemedia.org/game-reviews/splatoon-3) (10), which is far longer and harder.
- **Blade Storm**: only fruit gets sliced. Compare [Fruit Ninja](https://www.commonsensemedia.org/app-reviews/fruit-ninja) (7), where a worry was a link to other players; ours is played alone.
- **Dragon Wings**, **Finger Ski**, **Super Goalie**: moving your body, no fighting. Compare [Nintendo Switch Sports](https://www.commonsensemedia.org/game-reviews/nintendo-switch-sports) (8).
- **Ragdoll Soccer**, **Net Rally**, **Hoop Heat**: friendly sport. Compare [Nintendo Switch Sports](https://www.commonsensemedia.org/game-reviews/nintendo-switch-sports) (8) and [NBA 2K23](https://www.commonsensemedia.org/game-reviews/nba-2k23) (10), where the worries were spending and strangers.
- **Ridge Rally**: driving against the clock, nobody gets hurt. It is hard to steer well. Compare [Mario Kart 8 Deluxe](https://www.commonsensemedia.org/game-reviews/mario-kart-8-deluxe) (7).
- **Bike Park**: bike tricks with no rider to get hurt. Landing them takes practice. **Tide Runners**: hovercraft racing with bumps and no weapons. Compare [Mario Kart 8 Deluxe](https://www.commonsensemedia.org/game-reviews/mario-kart-8-deluxe) (7).
- **Glowbug**: a dark garden with red-eyed shades, but small, gentle and soon over.
- **One More Floor**: stacking blocks. It has surprise packs, bought only with coins you win by playing. Compare [Tetris](https://www.commonsensemedia.org/app-reviews/tetris-0) (8), where ads and paying were the worry.
- **Logic Grid, Sudoku, Mazes, Word Search, Math Worksheets, Number Cages**: puzzles made for each school grade from grade 1. Pick the grade and the age takes care of itself.

### 7+
- **Temple Escape** (was 5+): a big stone guardian runs right behind you, which is a real chase for a five-year-old. Practice has no guardian. Compare [Temple Run](https://www.commonsensemedia.org/app-reviews/temple-run) (9).
- **Typing** (new to the list): you need to read, and to know your letters well. Compare [TypingClub](https://www.commonsensemedia.org/website-reviews/typingclub) (7).
- **Hand Wizard**: cartoon spells against cartoon monsters. **Infinity Tower**: cartoon boxing, no blood. Compare [Arms](https://www.commonsensemedia.org/game-reviews/arms) (10), a longer and trickier boxing game.
- **Ping Pong Tower**, **Eye Racer**: no fighting. Some reading, and quick hands or eyes. Ping Pong Tower can find you someone to play online. Compare [Nintendo Switch Sports](https://www.commonsensemedia.org/game-reviews/nintendo-switch-sports) (8).
- **Motion Control Games**: the page that leads to all the camera games. It takes the highest age among them.
- **Top Shelf**, **Top Shelf: Real Stick**, **Rocket Arena**: real sport and car football, with online play. Compare [Rocket League](https://www.commonsensemedia.org/game-reviews/rocket-league) (8).
- **Cop Chase**: a cartoon chase seen from above, with bumps and no shooting. Compare [Mario Kart 8 Deluxe](https://www.commonsensemedia.org/game-reviews/mario-kart-8-deluxe) (7).
- **Lava Run**: jumping over lava, no fighting, three levels that need practice. Compare [Super Mario Bros. Wonder](https://www.commonsensemedia.org/game-reviews/super-mario-bros-wonder) (7).
- **Glass Bridge**: one wrong step and you fall. Online, and you see other players' names. Compare [Fall Guys](https://www.commonsensemedia.org/game-reviews/fall-guys-ultimate-knockout) (8).
- **Hide & Seek**: a water gun and a big house; you may play with people online. Compare [Splatoon 3](https://www.commonsensemedia.org/game-reviews/splatoon-3) (10), which has much more shooting in it.
- **Decision Galaxy**: funny and gentle, but it is all reading.
- **Dig Till Dawn**: digging and building, and simple zombies at night. Compare [Minecraft](https://www.commonsensemedia.org/app-reviews/minecraft) (8).
- **Dungeon Crawler**, **Kingdom Wars**, **Stickfigure Tower Defense**: small cartoon battles with plans to make. Compare [Bloons TD 6](https://www.commonsensemedia.org/game-reviews/bloons-td-6) (8).
- **Galaga**: spaceships shooting spaceships. Compare [Galaga Wars](https://www.commonsensemedia.org/game-reviews/galaga-wars) (8).

### 10+
- **Trollfight** (was 7+): nobody gets hurt and every hit is a joke, but you do aim a pistol at a person. Compare [Splatoon 3](https://www.commonsensemedia.org/game-reviews/splatoon-3) (10), which shoots paint.
- **Checkout**: no fighting at all; a quiet hotel where things go strange, and that is spooky. Compare [Poppy Playtime](https://www.commonsensemedia.org/game-reviews/poppy-playtime) (12), which has blood and a monster.
- **NEXUS**: ten games in one, some with fantasy fights, one with space lasers, one a bike crash down the stairs with red cartoon blood, and people online. Compare [Terraria](https://www.commonsensemedia.org/game-reviews/terraria) (11).
- **Reverse Zelda**: sword fights in a fantasy world. Compare [Breath of the Wild](https://www.commonsensemedia.org/game-reviews/the-legend-of-zelda-breath-of-the-wild) (10).
- **Tower of Anything**: you type any move you like, so it takes reading and imagination. Rude words are not repeated back. Quick match finds other players. Compare [Scribblenauts](https://www.commonsensemedia.org/game-reviews/scribblenauts) (11).
- **Ragdoll Siege**: archery between plain grey stick people, with small red splashes. Compare [Bowmasters](https://www.commonsensemedia.org/app-reviews/bowmasters) (14), which shows a lot more.

### 13+
- **Bedfire** (was 10+): no blood, but realistic guns aimed at people the whole game. Compare [Fortnite](https://www.commonsensemedia.org/game-reviews/fortnite) (13).
- **Battle Royale**, **Warfront**: shooting is the game, with no blood. Compare [Fortnite](https://www.commonsensemedia.org/game-reviews/fortnite) (13).
- **Breachline**: a careful team shooter with realistic guns and a small red puff on a hit. Compare [Valorant](https://www.commonsensemedia.org/game-reviews/valorant) (14).
- **Grand Theft Marshall**: driving, police chases and guns in a city; people get up again and there is no blood. It is much milder than [the game its name jokes about](https://www.commonsensemedia.org/game-reviews/grand-theft-auto-v-2022) (18).
- **Timberline**: patient, realistic hunting of animals, with blood trails to track. Compare [Deer Hunter 3D](https://www.commonsensemedia.org/app-reviews/deer-hunter-3d) (15).
- **Ragdoll Park**: a physics playground with rough play and purple cartoon blood. Compare [Goat Simulator](https://www.commonsensemedia.org/app-reviews/goat-simulator) (11).
- **Gilla**: made to be scary, with blood that can be switched off. Compare [Lethal Company](https://www.commonsensemedia.org/game-reviews/lethal-company) (14).
