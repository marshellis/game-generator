// Starts the right typing screen for the page.
import { load } from "./store";
import { sound } from "./ui";
import { hub } from "./hub";
import { lesson } from "./learn";
import { checkGame, dailyGame, raceGame, trickyGame } from "./timed";
import { fallingGame } from "./falling";
import { battleGame } from "./battle";
import { showStart } from "./start";
import { LESSONS } from "./keys";

const root = document.querySelector<HTMLElement>("#typing");
const GAMES = { check: checkGame, daily: dailyGame, race: raceGame, tricky: trickyGame, falling: fallingGame, battle: battleGame };
if (root) void load().then((p) => {
  sound.on = p.state.sound;
  const mode = root.dataset.mode ?? "hub", n = Number(root.dataset.lesson);
  if (mode === "hub") hub(root, p);
  else if (mode === "learn") {
    const l = LESSONS[n - 1];
    showStart(root, p, { emoji: "🖐️", title: `Lesson ${n}: ${l.title}`, how: [l.tip, "Four short steps, about three minutes."], label: "Start the lesson", go: () => lesson(root, p, n) });
  } else GAMES[mode as keyof typeof GAMES](root, p);
});
