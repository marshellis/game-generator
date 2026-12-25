// Email to parents. OFF until three settings exist (docs/runbook.md): EMAIL_SENDER=resend, RESEND_API_KEY, EMAIL_FROM. Off means nothing is
// ever sent and the site says so itself (`mailer()` is null). A message holds a parent's own address and our words: never anything about a child.
export interface Mail { to: string; subject: string; text: string }
export type Mailer = (m: Mail) => Promise<boolean>;
let forTests: Mailer | null | undefined;
export function setMailer(m: Mailer | null | undefined): void { forTests = m; }

export function mailer(env: Record<string, string | undefined> = process.env, doFetch: typeof fetch = fetch): Mailer | null {
  if (forTests !== undefined) return forTests;
  if (env.EMAIL_SENDER !== "resend" || !env.RESEND_API_KEY || !env.EMAIL_FROM) return null;
  return async (m) => {
    try {
      const r = await doFetch("https://api.resend.com/emails", {
        method: "POST", signal: AbortSignal.timeout(10_000),
        headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ from: env.EMAIL_FROM, to: [m.to], subject: m.subject, text: m.text }),
      });
      return r.ok;
    } catch { return false; }
  };
}
