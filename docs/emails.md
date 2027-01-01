# Emails to parents

Every email the site writes is a letter in `site/src/lib/letters.ts`: subject, text, and one button or none. Nothing else can be sent: `mailer()` takes a letter's
name and a link, a date or birth years, never words.

**A new or changed email is released only after somebody fresh has read it.** The `test` check (`site/test/emails.test.ts`) is red until
`site/test/emails/readings.json` holds a reading of exactly these words that found one clear thing to do, or clearly nothing. Why: on 2027-01-01 the first email a parent
gets went live with the whole legal notice above its one link, and the owner had to send it back.

## How to write one
- **The one thing to do comes first**, then the button, then everything else. If there is nothing to do, say so in the first lines.
- A link on a line of its own is the button; `button` is its words (`mail-html.ts` makes the formatted email from the plain text).
- A notice or agreement goes in whole (`{notice}`, `{beta}`), below the one thing to do. What it says is changed only with its version (`family/consent.ts`, `family/beta.ts`), never to make an email shorter.
- A list that can grow (children) goes below the button: the check times it with 1, 2, 3 and 30.
- It differs for some people? Make it a letter of its own, so that it is read too.

## How to have it read
In `site/`:
1. `npm run emails` lists every email: CLEAR, BACK (a reader found it unclear) or UNREAD.
2. `npm run emails -- ask <name>` prints the question with the email as it arrives. Give exactly that, and nothing about this work, to a **new agent for each email**.
3. Put its JSON answer in a file: `npm run emails -- record <name> <file>`. Commit `readings.json` with the change.

The check counts the time itself: the words up to the place where the reader knew what to do, and up to the button, at four words a second. More than 15 seconds goes back.
Words that went back are kept in `back.json` beside the readings (commit it too) and are refused from then on: rewrite the email, don't look for a kinder reader. An answer that is empty, broken, about other words, or that quotes
something the email does not say is no answer, and nothing is recorded.

**Only the notice itself in the way?** Don't change it: put the email back as it was and ask the owner. One email stands so (`LEFT` in `site/test/emails/reading.ts`): the one that confirms a family's
beta agreement, because the agreement asks a parent to tell their child something. No real family can get it yet; the day `OPEN` in `family/beta.ts` turns true, `test` is red until that is settled.

**The same test also holds** what leaves for canopy, text and HTML, against what was read; the one way to send (`mail.ts` and who may use what in it); and how an email looks (`LOOK`).
Changed `mail-html.ts`? Look at an email on a phone-sized screen, then write the new look down.

**Never write an answer yourself.** The check can tell that an answer fits the email; it cannot tell who gave it.

After the release, have the new email sent to the test family and look at it there.
