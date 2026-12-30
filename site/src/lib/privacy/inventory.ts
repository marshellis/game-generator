// Everything this site keeps, sets, or talks to: the ONE list. The tables in docs/legal/privacy-policy.md are made from it, the daily clean-up
// follows it (retention.ts), and test/privacy-inventory.test.ts fails when the code stores, sets or contacts something that is not here.
// So: a new field, cookie or outside address starts here, in words a parent understands.
const DAY = 86400;

export interface Stored {
  /** Database keys. */ keys: RegExp;
  /** Top-level fields the record may have. Absent: a number, a list, or fields that are names of games and skills. */ fields?: string[];
  what: string; why: string; long: string;
  /** Seconds after which the database deletes it by itself. Absent: kept until the account goes. */ ttl?: number;
}
const PROGRESS = "until the account is deleted, or not used for 12 months";
export const STORED: Stored[] = [
  { keys: /^user:/, fields: ["pinHash", "createdAt", "avatar", "avatarColor", "limited"], what: "A player's nickname, picture, and PIN (scrambled, so we cannot read it), and when it was made", why: "To sign in", long: PROGRESS },
  { keys: /^profile:/, fields: ["username", "householdId", "birthYear", "createdAt", "pinHash", "settings", "publicYes"], what: "For a child in a family: birth year, and the time limits and settings the parent chose", why: "To pick questions that fit and apply the parent's rules", long: PROGRESS },
  { keys: /^completions:/, what: "Puzzles finished, and when", why: "To show what is done and give badges", long: PROGRESS },
  { keys: /^leaderboard:/, what: "Best scores of players who are on a leaderboard", why: "To show the leaderboard", long: "until the player leaves the leaderboard or the account is deleted" },
  { keys: /^data:[^:]+:bests$/, what: "Best scores that only the player and their parent see", why: "To show their own best", long: PROGRESS },
  { keys: /^data:[^:]+:(mastery|level)$/, what: "For a child in a family: how well each skill is going, worked out from their answers", why: "To pick the next question", long: PROGRESS },
  { keys: /^data:[^:]+:save:/, fields: ["value", "rev"], what: "For a child in a family: how far they are in each game, as the game wrote it down. If a game lets them type something, like a name for a hero, that can be in it. In Above Treeline, also the nicknames of the friends they said yes to", why: "To go on from another device", long: PROGRESS },
  { keys: /^data:[^:]+:learner$/, fields: ["consent", "learner"], what: "Only if the parent turns it on: interests picked from our list, learning goals and badges", why: "To pick questions and games they like", long: "until the parent turns it off, or as above" },
  { keys: /^data:[^:]+:(day|done|quiz)(:|$)/, ttl: 60 * DAY, what: "For a child in a family: minutes played, questions answered and puzzles finished each day, and the last questions asked", why: "To apply time limits, show the parent the week, and not repeat questions", long: "60 days" },
  { keys: /^data:[^:]+:today:/, ttl: 3 * DAY, what: "For an account without a family: minutes played today", why: "To apply the daily play time", long: "3 days" },
  { keys: /^guest:/, ttl: 3 * DAY, what: "For a guest: a random number and minutes played today", why: "To apply the daily play time", long: "3 days" },
  { keys: /^seen:/, ttl: 500 * DAY, what: "The month an account was last used", why: "To delete accounts nobody uses", long: "until the account is deleted" },
  { keys: /^(parent|parentid):/, fields: ["id", "email", "pwHash", "householdId", "createdAt", "consent"], what: "A parent's email address, password (scrambled, so we cannot read it), and which text they agreed to and when", why: "To log in, and to prove a parent said yes", long: PROGRESS },
  { keys: /^hh:/, fields: ["id", "name", "timezone", "parentIds", "profiles", "createdAt", "noticeAt"], what: "A family's name on this site, its time zone, and which children are in it", why: "To keep one family together and start each day at the right hour", long: PROGRESS },
  { keys: /^ent:/, fields: ["id", "product", "source", "kind", "gives", "status", "currentPeriodEnd", "cancelAtPeriodEnd", "price", "stripeCustomerId", "stripeSubscriptionId", "updatedAt", "eventAt"], what: "A family's plan, if they ever buy one (nothing is for sale today)", why: "To give them what they paid for", long: PROGRESS },
  { keys: /^store:/, what: "Games that a grown-up sends in, with their email (not open today)", why: "To review them", long: PROGRESS },
  { keys: /^studio:(access|owners|limits)$/, what: "Which families we have given the game studio, since when, how much Game Maker may do for each in a month, and the email address of the grown-up here who gives it", why: "So only they can use it", long: "until we take it back, or the account is deleted" },
  { keys: /^studio:family:/, fields: ["sub", "games", "opened", "agreed"], what: "For a family with the game studio: a random number that stands for the family at Canopy, which games are theirs, and when the parent said yes to the studio", why: "To find their games again, and to prove a parent said yes", long: PROGRESS },
  { keys: /^studio:(ours|ahead)$/, what: "Which of the games on the site a family with the game studio made, and which version of such a game they put on the site", why: "So only they can change those games in the studio, and the site shows the right version", long: "until the account is deleted, or the version is taken off" },
  { keys: /^studio:game:/, fields: ["id", "hid", "createdAt", "updatedAt", "slug", "name", "work", "trying", "drafts", "draft", "published", "live", "asked", "yes", "age", "no", "found", "link", "stopped", "assets", "held", "maker", "session", "bundle", "workBase", "homes", "door", "brought", "broughtErrors"], what: "A game made in the studio: its name and description, its versions, the names of its pictures and sounds, the made-up maker name, which conversation it was made in, whether we said yes or no to it and why, and the link the family gives out if it made one", why: "To go on with it on any device, to put an old version back, and so that nothing is on the site that we did not look at", long: "until the family deletes the game or the account, or as above" },
  { keys: /^studio:files:/, fields: ["z"], what: "The files of a game made in the studio: anything they asked Game Maker to write in it", why: "To play it and change it", long: "until the family deletes the game or the account, or as above" },
  { keys: /^studio:asset:/, fields: ["b"], what: "Pictures, sounds, fonts and 3D models a family adds to its game in the studio. We ask for no photos of people and no voices", why: "To show and play them in the game", long: "until no version of the game uses it, or the family deletes the game or the account, or as above" },
  { keys: /^studio:wishes$/, ttl: 180 * DAY, what: "What somebody wished the game studio could do: one sentence about the game in Game Maker's words, without saying whose wish it was", why: "To know what to build next", long: "until we have dealt with it, at most 180 days after the last wish" },
  { keys: /^studio:forget$/, what: "The random numbers of families whose messages to Game Maker Canopy has still to delete, which conversations those are, and when the last message was sent", why: "To count how much work Game Maker did before the messages go, and to ask for the deletion until it is done", long: "until it is done, most within an hour" },
  { keys: /^studio:(used|spent):/, ttl: 400 * DAY, what: "How much work Game Maker did for a family each day, as Canopy counts it: how many answers, how long they were, and what that comes to at the AI company's list price. Not what was said", why: "To stop at a monthly limit, and to know what the studio costs us", long: "until the account is deleted, at most 400 days" },
  { keys: /^studio:(usage|payers)$/, what: "Which random number at Canopy belongs to which family, and up to where we have read those counts", why: "To put the counts with the right family", long: "until the account is deleted" },
  { keys: /^studio:(waiting|linked)$/, what: "Which games from the studio wait until we have looked at them, and which ones a family gave out a link to", why: "So that we look at them, and can end a link", long: "until we said yes or no, or the family stops asking or ends the link" },
  { keys: /^studio:shelf$/, what: "The games from the studio that are on the site now, each with its made-up maker name", why: "To show them to everybody", long: "until the family or we take the game off the site" },
  { keys: /^studio:(chat|builds):/, fields: ["messages", "sessions"], ttl: 3 * DAY, what: "How many messages a family sent to Game Maker today, and how many versions it made", why: "To stop at a daily number", long: "3 days" },
  { keys: /^(lockout|plock|slock|claimlock|giftlock|near:(tries|mail|join)):/, ttl: 900, what: "How many wrong PINs, passwords or codes were tried, and how many joining codes were asked for, per account and per internet connection. The connection is a scrambled code that changes every day, not its address", why: "To stop somebody guessing", long: "15 minutes" },
  { keys: /^join:/, fields: ["from", "username", "householdId"], ttl: 3600, what: "While a device is joining a family: the short code on the screen, and which child's nickname it is for", why: "So a child can play on their own phone or tablet without an email address or a password", long: "1 hour at most, or until it is used" },
  { keys: /^near:reset:/, ttl: DAY, what: "How often a new password was asked for today, per parent and per internet connection (the same scrambled code)", why: "So nobody can fill a parent's mailbox", long: "1 day" },
  { keys: /^near:new:/, ttl: DAY, what: "How many new accounts were made from one internet connection today (the same scrambled code)", why: "To stop somebody making thousands", long: "1 day" },
  { keys: /^(lock:|data:[^:]+:(ans:|lock$)|stripe-ev:|rc-ev:|health:)/, ttl: 7 * DAY, what: "Notes the computers leave themselves so nothing is counted twice", why: "To keep the site working", long: "up to 7 days, most a few seconds" },
  { keys: /^gift:/, fields: ["product", "days", "left", "ends"], ttl: 365 * DAY, what: "Gift codes we have made, scrambled, and what each one gives. Nothing about a person", why: "So a family can use one", long: "Until the code ends, at most 1 year" },
  { keys: /^rep:plays:/, ttl: 60 * DAY, what: "For a game made by a family with the game studio: how often it was played each week and for how long, how many rounds were won and lost, and in which part of the game players lost. Only totals for everybody together. To count different players we scramble their number with a key we destroy after the week, and keep no list", why: "So the family that made the game can make it better. They see rounded totals, and only for a week in which at least 5 people outside their family played", long: "60 days, or until the game is deleted" },
  { keys: /^rep:(?!plays:)/, ttl: 60 * DAY, what: "Weekly totals of how much each part of the site is used, and errors. No names", why: "To see what works and what is broken", long: "up to 60 days" },
];

export const COOKIES: { name: string; what: string; long: string }[] = [
  { name: "mg_session", what: "Keeps a player signed in", long: "90 days" },
  { name: "mg_parent", what: "Keeps the family page open for a parent", long: "30 minutes" },
  { name: "mg_household", what: "Remembers that this device belongs to a family, for \"Who's playing?\"", long: "1 year" },
  { name: "mg_guest", what: "A random number for somebody who is not signed in, to count today's play time and, scrambled, how many different people came in a week", long: "3 days" },
];

/** Outside computers the site or a game talks to. `sees`: what reaches them. */
export const HOSTS: { host: RegExp; who: string; sees: string }[] = [
  { host: /^(games|play)\.marshellis\.com$/, who: "Vercel (runs this site)", sees: "Every page and request, as any web host does, including your internet address. Its request logs are deleted after 1 hour" },
  { host: /\.upstash\.io$/, who: "Upstash (keeps our database, and starts our daily clean-up)", sees: "Everything in the first table" },
  { host: /^[a-z-]+-server\.fly\.dev$/, who: "Fly.io (runs our online game servers)", sees: "Your internet address while you play online, your nickname for that match, your moves, and in Above Treeline which of your friends are here. Our servers save nothing; Fly.io deletes their logs after 7 days" },
  { host: /^(api\.)?github\.com$/, who: "GitHub (keeps our code and the nightly backup)", sees: "The backup, locked with a key GitHub does not have. It is deleted after 30 days" },
  { host: /^canopy\.dimagi\.com$/, who: "Canopy (tells us when the site breaks, sends our email to parents, and runs Game Maker, the AI in our game studio)", sees: "Totals and errors, with no names. For an email: the parent's address and our message, passed on through Amazon's mail service. In the game studio, only after a parent's own yes to that: what is typed to Game Maker and the game it makes (of pictures and sounds a family adds, only the names, unless somebody in the family makes a link to work on that game in Canopy), with a random number for the family, passed on to Anthropic, whose AI (Claude) writes the answers. Never a name, an email address or an age" },
  { host: /^api\.stripe\.com$/, who: "Stripe (would take payments; nothing is for sale today)", sees: "Nothing today" },
  { host: /^api\.revenuecat\.com$/, who: "RevenueCat (would tell us about purchases made in our apps; nothing is for sale today)", sees: "Nothing today" },
];
