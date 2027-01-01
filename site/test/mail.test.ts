// Email through canopy: off until the owner's switch, never twice, and a bad minute at canopy changes nothing for parents.
import { generateKeyPairSync } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { memoryKV } from "../src/lib/family/kv";
import { askMail, canopyMailer, forgetMail, mailer, readMail, setMailer } from "../src/lib/mail";
import { mailHtml } from "../src/lib/mail-html";
import { digest } from "../src/lib/report/canopy";

const { privateKey: key } = generateKeyPairSync("ed25519"), AT = "https://canopy.dimagi.com/api/product/v1/mail";
const said = (status: number, body: object) => new Response(JSON.stringify(body), { status });
const no = (status: number, code: string) => () => said(status, { detail: `${code}: why` });
const hello = { to: "mum@example.com", subject: "Hello", text: "A link: https://games.marshellis.com/family#x" };
/** canopy, giving these answers in turn. */
const canopy = (...answers: (() => Response)[]) => {
  const calls: { url: string; method: string; body: any; claims: any; raw: string }[] = [];
  const f = (async (url: string, i: any) => {
    const claims = JSON.parse(Buffer.from(i.headers.authorization.split(".")[1], "base64url").toString());
    calls.push({ url, method: i.method ?? "GET", body: i.body && JSON.parse(i.body), raw: i.body ?? "", claims }); return answers[calls.length - 1]();
  }) as never;
  return { calls, f };
};
const down = () => { throw new Error("dns"); };
let lines: string[];
beforeEach(() => { lines = []; for (const m of ["log", "warn"] as const) vi.spyOn(console, m).mockImplementation((t) => void lines.push(String(t))); });
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); forgetMail(); setMailer(undefined); });

describe("sending", () => {
  const send = (c: ReturnType<typeof canopy>) => canopyMailer(key, c.f, async () => {})(hello);
  it("signs exactly the fields canopy takes, the same words as text and as HTML", async () => {
    const c = canopy(() => said(200, { status: "sent" })); expect(await send(c)).toBe(true);
    expect(c.calls).toHaveLength(1); const [{ url, method, body, claims, raw }] = c.calls;
    expect([url, method, claims.method, claims.aud, claims.body_sha256]).toEqual([AT, "POST", "POST", AT, digest(raw)]);
    expect(Object.keys(body).sort()).toEqual(["html", "idempotency_key", "subject", "text", "to"]); expect(body).toMatchObject(hello); expect(body.html).toBe(mailHtml(hello.text));
    expect(body.idempotency_key).not.toMatch(/mum|example/);
  });
  it("tries once more with the same key and a new signature when it surely did not go, or canopy can tell", async () => {
    for (const first of [down, no(502, "provider_refused"), no(409, "in_progress")]) {
      const c = canopy(first, () => said(200, { status: "sent", duplicate: true })); expect(await send(c)).toBe(true);
      expect(c.calls[1].raw).toBe(c.calls[0].raw); expect(c.calls[1].claims.jti).not.toBe(c.calls[0].claims.jti);
    }
    const c = canopy(down, down); expect(await send(c)).toBe(false); expect(c.calls).toHaveLength(2);
  });
  it("does not try again when it may have gone, or canopy will not send it; the log says why and never to whom", async () => {
    for (const [status, code] of [[502, "outcome_unknown"], [409, "suppressed"], [429, "daily_limit"], [422, "bad_recipient"], [503, "mail_off"]] as const) {
      const c = canopy(no(status, code)); expect(await send(c)).toBe(false); expect(c.calls).toHaveLength(1); expect(lines.at(-1)).toContain(`mail-${code}`);
    }
    expect(lines.join()).not.toMatch(/mum|example\.com|Hello/);
  });
  it("HTML that canopy refuses does not stop the message: the plain words go, as a new message, once", async () => {
    const c = canopy(no(422, "bad_html"), () => said(200, { status: "sent" })); expect(await send(c)).toBe(true); const [first, second] = c.calls.map((x) => x.body);
    expect(second).toMatchObject(hello); expect(second.html).toBeUndefined(); expect(second.idempotency_key).not.toBe(first.idempotency_key); expect(lines.join()).toContain("mail-bad_html");
    const d = canopy(no(422, "bad_html"), no(409, "suppressed")); expect(await send(d)).toBe(false); expect(d.calls).toHaveLength(2);
  });
  it("two messages are two messages", async () => {
    const c = canopy(() => said(200, {}), () => said(200, {})), m = canopyMailer(key, c.f); await m(hello); await m(hello);
    expect(c.calls[0].body.idempotency_key).not.toBe(c.calls[1].body.idempotency_key);
  });
});

describe("on or off", () => {
  const ready = () => said(200, { ready: true, code: "ok" }), not = (code: string) => () => said(200, { ready: false, code });
  const after = async (...answers: (() => Response)[]) => { const kv = memoryKV(), c = canopy(...answers); let n; for (const _ of answers) n = await askMail(kv, key, c.f); expect(c.calls.every((x) => x.method === "GET")).toBe(true); return n; };
  it("is off until canopy says ready, whatever goes wrong", async () => {
    for (const a of [not("not_enabled"), not("daily_limit"), no(401, "not_linked"), down, () => new Response("<html>")]) expect((await after(a))!.on).toBe(false);
    expect(await after(not("not_enabled"), ready)).toEqual({ on: true, code: "ready" });
  });
  it("only the owner's switch, or cutting the site's link, turns it off again", async () => {
    for (const a of [not("daily_limit"), not("mail_off"), no(429, "rate_limited"), down, () => new Response("<html>")]) expect((await after(ready, a))!.on).toBe(true);
    for (const a of [not("not_enabled"), no(401, "not_linked")]) expect((await after(ready, a))!.on).toBe(false);
  });
  it("a request reads the note, at most every half minute, and never asks canopy", async () => {
    vi.stubEnv("CANOPY_SIGNING_KEY", key.export({ format: "der", type: "pkcs8" }).toString("base64"));
    const kv = memoryKV(), get = vi.spyOn(kv, "get"), net = vi.spyOn(globalThis, "fetch");
    await readMail(kv, 1e9); expect(mailer()).toBeNull();
    await askMail(kv, key, canopy(ready).f); get.mockClear();
    await readMail(kv, 1e9 + 10_000); expect(mailer()).toBeNull(); expect(get).not.toHaveBeenCalled();
    await readMail(kv, 1e9 + 31_000); expect(mailer()).toBeTypeOf("function"); expect(net).not.toHaveBeenCalled();
    vi.stubEnv("CANOPY_SIGNING_KEY", ""); expect(mailer()).toBeNull();
  });
});

describe("the HTML", () => {
  const words = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  it("one link on its own line is the button, and only with words for it", () => {
    const text = "Hello,\n\nOpen this:\n\nhttps://games.marshellis.com/family#yes=a~b&c\n\nPrivacy policy: https://games.marshellis.com/privacy\n", html = mailHtml(text, "Verify my account");
    expect(html).toContain('href="https://games.marshellis.com/family#yes=a~b&amp;c"'); expect(words(html)).toBe("Marshellis Games Hello, Open this: Verify my account Privacy policy"); expect(html.match(/display:inline-block/g)).toHaveLength(1);
    expect(words(mailHtml(text))).toContain("games.marshellis.com/family#yes=a~b&c");
    expect(mailHtml("It works for 7 days:\nhttps://games.marshellis.com/x\n", "Go")).toMatch(/7 days:<\/p>\n<p[^>]*><a [^>]*>Go<\/a><\/p>/);
  });
  it("lists, bold labels, links in a sentence; nothing in a message becomes markup", () => {
    const html = mailHtml('We save: a nickname.\n\n- a child born in 2014\n- Who sees it: you\n\nLog in at https://games.marshellis.com/family. <b onclick="x">1 & 2</b>');
    expect(html).toContain("<b>We save:</b> a nickname."); expect(html).toContain("<li style=\"margin:0 0 8px\">a child born in 2014</li>"); expect(html).toContain("<b>Who sees it:</b> you");
    expect(html).toContain('<a href="https://games.marshellis.com/family" style="color:#33479e">games.marshellis.com/family</a>. &lt;b onclick=&quot;x&quot;&gt;1 &amp; 2');
  });
});

describe("our messages", () => {
  it("whoever sends a link to press names its button", async () => {
    const fs = await import("node:fs"); for (const f of ["consent", "made", "reset", "beta"]) { const src = fs.readFileSync(new URL(`../src/lib/family/${f}.ts`, import.meta.url), "utf8"); expect((src.match(/button: "/g) ?? []).length, f).toBe((src.match(/\\n\$\{link\}\\n/g) ?? []).length); }
  });
  it("no subject holds a link, a code or anything filled in: canopy lists subjects", async () => {
    const fs = await import("node:fs"), src = ["family/consent.ts", "family/reset.ts", "family/made.ts", "privacy/retention.ts"].map((f) => fs.readFileSync(new URL(`../src/lib/${f}`, import.meta.url), "utf8")).join("\n");
    const subjects = [...src.matchAll(/subject: ([`"'])(.*?)\1/g)]; expect(subjects).toHaveLength((src.match(/subject:/g) ?? []).length); expect(subjects.length).toBeGreaterThanOrEqual(5);
    for (const [, , s] of subjects) { expect(s).not.toMatch(/\$\{|https?:|\n/); expect(s.length).toBeLessThanOrEqual(200); }
  });
});
