// The product's line to canopy: each request signed with the site's own key (docs/logging.md; contract: canopy's connecting-a-product.md).
import { createHash, createPrivateKey, createPublicKey, randomUUID, sign, type KeyObject } from "node:crypto";

export const PRODUCT = "marshellis-games", SITE = "marshellis-games", WORKSPACE = "marshellis";
export const CANOPY = "https://canopy.dimagi.com";
const b64 = (x: string | Buffer) => Buffer.from(x).toString("base64url");
const sha = (x: string) => createHash("sha256").update(x).digest("hex");
export const digest = sha;

/** CANOPY_SIGNING_KEY: an Ed25519 private key, PKCS#8 DER in base64. Null when unset or unreadable: then nothing is sent. */
export function signingKey(env: Record<string, string | undefined> = process.env): KeyObject | null {
  try {
    const k = createPrivateKey({ key: Buffer.from(env.CANOPY_SIGNING_KEY ?? "", "base64"), format: "der", type: "pkcs8" });
    return k.asymmetricKeyType === "ed25519" ? k : null;
  } catch { return null; }
}
export function publicJwk(key: KeyObject): Record<string, string> {
  const { x } = createPublicKey(key).export({ format: "jwk" }) as { x: string };
  const kid = createHash("sha256").update(`{"crv":"Ed25519","kty":"OKP","x":"${x}"}`).digest("base64url"); // RFC 7638
  return { kty: "OKP", crv: "Ed25519", x, kid, alg: "EdDSA", use: "sig" };
}
export function requestToken(key: KeyObject, method: "GET" | "POST", url: string, body: string, nowMs: number): string {
  const [aud, query = ""] = url.split("?"), iat = Math.floor(nowMs / 1000);
  const head = { alg: "EdDSA", typ: "canopy-product-request+jwt", kid: publicJwk(key).kid };
  const claims = { iss: SITE, product: PRODUCT, aud, iat, exp: iat + 60, jti: randomUUID(), body_sha256: sha(body), method, query_sha256: sha(query), canopy_workspace: WORKSPACE };
  const payload = `${b64(JSON.stringify(head))}.${b64(JSON.stringify(claims))}`;
  return `${payload}.${b64(sign(null, Buffer.from(payload), key))}`;
}

/** canopy's own word for why it refused. */
export async function refusal(r: Response): Promise<string> {
  const code = String(((await r.json().catch(() => ({}))) as { detail?: unknown }).detail ?? "").split(":")[0];
  return /^[a-z_]{3,40}$/.test(code) ? code : "refused";
}
/** `code` is canopy's own word for a refusal ("not_linked"), or "unreachable". */
export interface Answer { ok: boolean; status: number; code: string }
export type Send = (call: "errors" | "area-usage" | "manifest", body: object) => Promise<Answer>;
export function canopySend(key: KeyObject, doFetch: typeof fetch = fetch, now: () => number = Date.now): Send {
  return async (call, payload) => {
    const url = `${CANOPY}/api/product/v1/${call}`, body = JSON.stringify(payload);
    try {
      const r = await doFetch(url, { method: "POST", body, headers: { "content-type": "application/json", authorization: `Bearer ${requestToken(key, "POST", url, body, now())}` }, signal: AbortSignal.timeout(10_000) });
      if (r.ok) return { ok: true, status: r.status, code: "ok" };
      return { ok: false, status: r.status, code: await refusal(r) };
    } catch { return { ok: false, status: 0, code: "unreachable" }; }
  };
}
