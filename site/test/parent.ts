// A parent in a test without email: the account, and then the yes, which is a step of its own (consent.ts `agree`).
import { signupParent, type FamilyDeps } from "../src/lib/family/accounts";
import { agree, CONSENT_VERSION } from "../src/lib/family/consent";

export async function signedUp(input: Parameters<typeof signupParent>[0], d: FamilyDeps) {
  const s = await signupParent(input, d);
  if (s.status === 201) await agree({ parent: s.cookies![0]!.value }, { version: CONSENT_VERSION }, d);
  return s;
}
