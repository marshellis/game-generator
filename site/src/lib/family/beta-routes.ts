import { ask, betaText, confirm, leave } from "./beta";
import { register } from "./router";

register({
  "GET beta": () => ({ status: 200, json: betaText() }),
  "POST beta/ask": ask,
  "POST beta/confirm": (r, d) => confirm(r.body, d),
  "POST beta/leave": leave,
});
