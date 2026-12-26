# Isolated arcade origin (play.marshellis.com)

**Why:** today a game runs on the same origin as `/family`, so its JS could call parent/billing APIs with the
browser's cookies. On `play.marshellis.com` a game has no cookies and cannot call the site at all. The wrapper
page (`/arcade/<slug>/play`) relays only an allowlist (`RELAY` in `_sdk/marshellis.js`): identity, score, its own
leaderboard, the play clock and learning questions. Parent, billing, profile and store routes are never relayed.

**Defence in depth (already live):** `originAllowed()` rejects foreign `Origin` on every write; destructive parent
actions need the password; the wrapper owns the clock.

**Status: LIVE since 2026-10-31.** `play.marshellis.com` is a Cloudflare CNAME (DNS-only) to Vercel, added to the `site` project, and
`PUBLIC_ARCADE_ORIGIN=https://play.marshellis.com` is set for production. Unset it and redeploy to roll back; it is off in
any build where it is unset (previews, local).

## Cutover (needs DNS + one env var)
1. Add the domain to the Vercel project: `bin/bailey-vercel api POST /v10/projects/<site>/domains '{"name":"play.marshellis.com"}'`.
2. DNS (Cloudflare, `bin/bailey-cloudflare dns set play.marshellis.com CNAME cname.vercel-dns.com --proxied false`).
3. `printf %s https://play.marshellis.com | bin/bailey-vercel setenv PUBLIC_ARCADE_ORIGIN --target production`, then redeploy.
4. Verify: `curl -sI https://play.marshellis.com/arcade/flappy/index.html` has `frame-ancestors https://games.marshellis.com`;
   `/family` on that host redirects to games.marshellis.com; play a game as a kid (score, board, time limit).
5. Rollback: delete the env var and redeploy; games load same-origin again.

## Isolated games and releases
All games share `play.marshellis.com`, so one game's code can read what another saved there. A game that says `"isolated": true` in its
`game.json` does not: its frame has no origin at all. It has no storage, no cookies, and nothing of any other game is in reach. It saves through the page
(`mg.save()`, `mg.load()`: 64 KB per game and player, kept under that game's name; for a child in a family also with their account, `site/src/lib/family/saves.ts`). Half the games run
this way (`grep -l '"isolated": true' site/public/arcade/*/game.json`), and so will anything from outside the family.

**A game written for `localStorage`** runs isolated with `"storage": ["its", "keys"]` in its `game.json` and `_sdk/storage.js` first in its `<head>`: `localStorage`
is there for it as before, and is kept as its save. The first time, the page fetches the keys the game names from where they used to be
(`arcade/_saves/old.html`), so nobody loses what they had; nothing else it finds there is passed on.

An isolated game is served from `/arcade/_r/<game>/<sha256 of its files>/`: one changed byte is another address, so browsers keep the files for a year
and a file can never change under a player. The build (`scripts/releases.mjs`) makes the current release and brings the last three along from the live
site, checking each against its name. Which one is live is a pointer on the server (`src/lib/game-state.ts`), so going back is one write
([runbook.md](runbook.md)).

**The other games stay as they are, each for a reason.** Unity and Godot keep saves and their cache under the address of the game; `hand-wizard` needs the
camera; `nexus` is built in its own repository; the two-player games that use the relay (`net-rally`, `ragdoll-siege`, `snowball-arena`, `trollfight`,
`glass-bridge`) come next, once the relay has been tried with a game that has no origin.

**Not built: an address per game** (`<game>.<another domain>`). It would let games from outside use ordinary browser storage and Unity's cache. It needs a
second domain and a host that answers for every name under it.

## Known gaps
- Games that save to `localStorage` keep working (they get their own origin's storage; existing saves on games.marshellis.com
  do not move, so kids' local progress in a game restarts once at cutover).
- Games that call the platform API directly load `_sdk/compat.js` (a fetch shim that relays through the host). The contract
  test fails any game that calls `/api/...` without compat.js or the SDK. New games should use `marshellis.js`.
