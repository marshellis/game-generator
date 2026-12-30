# Playing with friends: `mg.playTogether()`

One way for every web game that runs walled off to be played online, a game from this repository and one a family made in the studio alike. The game calls
`mg.playTogether()`; the page shows the screens and answers with a room. How to use it: the comment at the top of `site/public/arcade/_sdk/marshellis.js`. An example
that works: `site/test/fixtures/studio-together/` (Tap Race).

## Who does what
| Part | Does |
|---|---|
| The game | Asks for a room, says who does what, sends its moves. It has no address to connect to, and never sees the code |
| The page (`_sdk/play-together.js`) | Makes a room or joins one with a 5-letter code, holds the line, renews the game pass, lets through what may travel |
| `/room` on `rocket-arena-server` (`rooms.js`, `marshellis/rocket-arena-server`) | Gives names from signed passes, passes messages on, closes old rooms. Saves nothing |

## Why it is built this way
Our policy promises "no chat with free words and no way to send a picture". A game in the studio is made by somebody we do not know, so that must hold whatever its code does:
- **Only numbers and the game's own words travel.** `together.words` in game.json: at most 60, of 3 to 24 letters, so nobody can spell with them. Checked when it is sent and again
  when it comes in, against the list of the version the *receiver* has, so a changed sender gains nothing. The server drops any text over 24 letters too.
- **No place to type.** Such a game with a text box, `prompt()` or the like is refused (`typing-online`, `bundle-check.ts`). The page types the code of the room.
- **No strangers.** A code is needed; there is no list of rooms and no matching with somebody unknown. The host starts, and then nobody can come in.
- **Names** come from the game pass, or are "Player 12". What a browser says about its name is not asked.
- What is left: numbers can stand for letters. Somebody who writes such a game on purpose is why a person looks before it goes on the site, and why we can take it off at once (`stop`).

A child's play time counts as in any game, and ends the room (`4003`). In the studio the same rooms work in two windows, for the same version of the game, without names.

## Limits
2 to 8 players, 4 KB a message, 40 messages a second from each (more are dropped), 30 minutes to start, 3 hours in all, 300 people at once.

## Changing it
The server's `flow.js` plays a room against the live server after every deploy. Here: `e2e/multiplayer/play-together.spec.ts` (real server, two children) and `test/play-together.test.ts`.
