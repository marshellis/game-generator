import { agree, byEmail, confirm, CONSENT_VERSION, exportFamily, NOTICE, verify, withdraw } from "./consent";
import { register } from "./router";

register({
  "GET notice": () => ({ status: 200, json: { version: CONSENT_VERSION, text: NOTICE, byEmail: byEmail() } }),
  "POST parent/agree": (r, d) => agree(r.tokens, r.body, d),
  "POST parent/verify": (r, d) => verify(r.tokens, r.body, d),
  "POST parent/consent": (r, d) => confirm(r.body, d),
  "GET household/export": (r, d) => exportFamily(r.tokens, d),
  "DELETE household": (r, d) => withdraw(r.tokens, r.body, d),
});
