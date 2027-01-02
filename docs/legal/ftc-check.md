# Our site against the FTC's guidance

Checked 2026-12-28 by Bailey against the FTC's [six-step plan](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business),
its [questions page](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) and the rule, [16 CFR part 312](https://www.law.cornell.edu/cfr/text/16/part-312).
This is our own reading, not legal advice and not a certificate. Do it again after any change to what we keep, show or share.

| The FTC asks for | What we do | Good? |
| --- | --- | --- |
| 1. Know if the rule applies | We make games for children, so we treat every player as a child | Yes |
| 2. A clear policy, linked from the home page and where information is asked for | In the footer of every page, next to the parent's yes | Yes |
| 2. Name, postal address, phone and email of who runs it | Name and email. The page says the address and phone are coming | **No: address and phone** |
| 2. What is kept, why, how long, who handles it | Tables made from the code, with a test | Yes |
| 3. A notice to the parent before anything is kept | Six short lines on the page our email opens, above the button that says yes, and again in the second email | Yes |
| 4. A real way for the parent to say yes | By email, and a second email that confirms it ("email plus") | Yes, while we disclose nothing (below) |
| 4. A separate yes for showing things to others | Leaderboards are off until the parent turns them on | Yes |
| 5. See, correct, delete, take back the yes | Buttons on the family page | Yes |
| 6. Written safety plan, promises from the companies we use, a time limit on everything | [security-programme.md](../security-programme.md), [data-retention.md](../data-retention.md). Vercel's written promise covers paid plans only, and we are on the free one | **Open: Vercel's promise** |
| Information kept without a parent's yes: get the yes or delete it (question H.6) | No new accounts without a grown-up since 2026-12-27. The older ones still work, but since 2026-12-29 they are on no leaderboard. When to delete the ones no parent claims is not decided | **Open: a date to delete them** |

## Must the notice be on the sign-up page?
Read again 2027-01-01, when it moved off that page, and 2027-01-02, when it moved into the email. **No, as long as it comes before the yes, and nothing about a child is kept until then.**
- 312.4(a) and 312.5(a)(1): notice and a parent's yes come "prior to collecting, using, or disclosing personal information from children". Signing up takes a parent's email address and password, nothing about a child.
  312.5(c)(1) allows the address, when its purpose is "to provide notice and obtain parental consent"; without a yes we delete it after 7 days (the notice says so: 312.4(c)(1)(vii)).
- 312.4(b) and (c)(1): the direct notice must reach the parent, whole. It is in our email, in small print below the one button, and the line above the button says that opening the link also agrees to it. Since 2027-01-02 that
  click is the yes and no page comes in between (the owner's choice: nobody reads that page). That one click is enough, and that the notice may stand below the button, is our reading and not legal advice: the rule says what the notice holds and that it
  reaches the parent before the yes, not where in the message it stands. The second email repeats all of it. A family asked again still gets a page with the notice and a button.
- A program that opens links: the token is after the `#`, so fetching the address does nothing; the page sends it only when it is run and on screen. A mail scanner that runs pages in a real browser could still press it for a parent.
  The second email then tells them, and how to take it back. Nothing about a child exists until somebody logged in adds one.
- 312.4(d): a clearly labelled link to the policy "in close proximity to the requests for information". So that link, and only that, stays beside the sign-up button.
- 312.5(b)(2)(viii), email plus: unchanged. The yes is the button in our email, and a second email confirms it. Signing up records `waiting`, never a yes. Where the site cannot send email, the family page
  shows the whole notice with the button under it; before 2027-01-01 the tick at sign-up was that yes.

## May a beta tester say yes in advance?
Read again 2026-12-30, for [beta testers](../beta-testers.md). **Only to what the agreement names.**
- 312.5(a)(1): an operator must obtain verifiable parental consent before any collection, use or disclosure, "including consent to any material change in the collection, use, or disclosure practices to which the
  parent has previously consented". 312.4(b) wants a direct notice of such a change too. Question I.8 of the FTC's page says the same: "you will have to send a new parental notice and obtain an updated consent to
  the new practices". We found nothing that allows one yes for whatever comes later.
- 312.4(c)(1)(iii) has the notice say what the operator "intends to collect" and how it "intends to use" it. So an agreement may name what is planned, and a yes to it covers that when it arrives. That is our reading.
- So the agreement names the studio and its AI, play totals, playing with friends and checks of games. A new kind of information, a new use or a new receiver that it does not name asks the parent again, once, by email plus.
- 312.4(a): a notice "must contain no unrelated, confusing, or contradictory materials". The agreement is a text of its own, and is not put into the notice every parent reads.
- Email plus is still the way, because the agreement adds nothing that discloses a child's information. The table and the reading below hold for beta testers too.

## Does a nickname count as personal information?
The rule (312.2) counts a user name only where it "functions in the same manner as online contact information": when somebody could write to the child with it. "Disclosure" means
releasing personal information in a form that identifies the child. So our reading is that a nickname in an online game or on a leaderboard does not disclose personal information, **as long as all of these stay true**:
- we pick the nickname, so it says nothing about who the child is (some accounts from before 2026-12-25 have a typed name: that is why no account is on a leaderboard without a parent's yes);
- nobody can send words, pictures or a call to it: no chat, no messages, no friend requests to strangers;
- it is not the child's name or address anywhere else, and we show nothing else with it but a picture from our list, a score, and to agreed friends when they play.

The FTC's page has no answer about leaderboards or multiplayer games, so this is a reading of the definition and could be wrong. **A chat, a typed public name, photos, voice or a location would
change the answer**: email would no longer be enough, and the parent would need a stronger way to say yes (a card payment, an ID check or a signed form). Do not add one without going through this page.
