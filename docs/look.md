# The look: "The Cartridge Shelf"

One description of how games.marshellis.com looks, for everybody who adds a page. The colours are in `site/src/styles/global.css`, the parts in
`site/src/styles/parts.css`, and `site/test/look.test.ts` holds the rules a person would miss in review.

**The idea.** Games are cartridges on a shelf at night. Pages that show games are dark (`<Base night>`). Pages to read, print or fill in (puzzles, typing,
parents, the legal pages) are the same colours on paper. The corners are cut like a cartridge: round on top, nearly square below, with a hard shadow and no blur.

## Colour

| Name | Use |
|---|---|
| `--night`, `--night-deep`, `--cart` | The page, a panel on it, a cartridge. On paper `--night` is the text. |
| `--paper`, white | The page, and a card on it. |
| `--yellow` | The one thing to press, and what is chosen now. Never only decoration. |
| `--coral`, `--mint`, `--sky` (and yellow) | How a game is played: moving, pencil, tapping, keys. Nothing else. |
| `--soft` on night, `--ink-soft` on paper | Quieter text. In a shared part write `--quiet`; it is the right one on both. |
| `--good`, `--bad`, `--note-bg` | It worked, it did not, read this. Always with words: a colour alone says nothing to many people. |

Parts take their colours from the ground they stand on (`--text`, `--quiet`, `--line`, `--link`, `--panel`, `--error`): `.night` and `.paper` set them, and
`.on-paper` is for a white box on a dark page. Tailwind's `slate-*` and `brand-*` are remapped to the shelf's blues, so they are safe. Other Tailwind
colours (`indigo`, `emerald`, `amber`, `red`...) and a hex code in a page are not: use a name from above.

## Type

Grandstander 800 for `h1`, `h2`, a game's title and the name on a card. Atkinson Next for everything else. Do not set the size of an `h1` or `h2` on a page.

| What | Size |
|---|---|
| `h1` | 28 on a phone, up to 40 |
| `h2` | 24 |
| `.lead`, the line under an `h1` | 18 |
| Text, buttons, labels, hints | 16 to 17 |
| Small facts (`.tag`, a date) | 14 or 15, never less |

## Spacing

Steps of 4: 8 between things that belong together, 12 to 16 between controls, 24 between blocks, 40 before a new section. A heading is nearer to what
follows it than to what came before.

## Parts

| Part | When |
|---|---|
| `.btn-go` | The thing most people came to do. One on a screen. |
| `.btn-line` | Every other button. |
| `.btn-text` | A way back, "not now", or a small link that is alone on its line. |
| `.btn-danger` | Opens a deletion, or ends something. Never yellow. |
| `.btn-delete` | The last yes to a deletion, inside the question itself. |
| `.card` | Holds things. |
| `.card-link` | One thing to open, with `<b>` for its name and `<small>` for a line about it. |
| `.tag` | A fact in one or two words. `.tag.good`: done. |
| `.note` | Read this before you go on. `.note.good`, `.note.bad`. |
| `.said` | What just happened, next to the button that did it, in an element with `role="status"`. `.said.bad` when it failed. |
| `.field-label` around `.field`, `.hint` | A form. The label stands over its field; a placeholder is not a label. |
| `.tick` | A tick box or a radio button with its words. |
| `.tabs` | Two or three views of one thing. The chosen one has `aria-pressed="true"`. |
| `.pick` | Pick as many as you like (ages, subjects). |
| `.choice` | One of a list to choose, a line each: who is playing, a game. |
| `.bar` > `span` | How far along. `.bar.good`: done. |
| `.menu`, `.toast` | What opens under a button; what shows for a moment at the top. |
| `ask()`, `tell()` in `site/src/lib/ask-client.ts` | "Are you sure?", a password, one short answer, or something to know. Never the browser's own `confirm`, `prompt` or `alert`. The button says what it does; what went wrong is said in the box. |
| `.dialog-back` > `.dialog` | A box over the page. Give it `role="dialog"`, a name, the focus, and Escape. |
| `Crumbs`, `GameHeader`, `GradeCards`, `PrintPage` | Where you are; the top of a puzzle; "choose a grade"; a sheet for the printer. |

## Always

- Everything you press is at least 44 px high and says what it does ("Delete the game", not "OK").
- Text is at least 4.5:1 on its ground, the outline of a button or a field at least 3:1.
- The focus ring is global. Do not take it off.
- Movement sits inside `@media (prefers-reduced-motion: no-preference)`.
- 320 px wide (which is also a laptop at 400%) has no sideways scrolling, except a shelf and a wide puzzle in its own frame.
- A sheet for the printer is white with dark lines, and needs no colour to be understood. A puzzle is never cut in two by the end of a page (`print.css`).
- Rules in `parts.css` are in Tailwind's components layer, so a utility such as `mt-3` works on them. `shelf.css`, `studio.css` and `typing.css` are not in a layer
  and beat utilities: give what you write there a name of its own, never a general one such as `.chip` or `.row`.

The screens the site puts over a game (time is up, a brain break, playing with friends: `public/arcade/_sdk/marshellis.js`, `play-together.js`) follow the look
with its colours written out, because those files also run where the site's styles are not. The same goes for the starting games of the studio
(`site/src/starts/base.js`): a new game begins with the shelf's buttons, and its maker changes what they like.

A game inside its frame is its maker's, and looks how its maker wants.
