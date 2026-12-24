import { timingSafeEqual } from "node:crypto";
/** Machine endpoints: `Authorization: Bearer $REPORT_TOKEN`. */
export function authorized(request: Request, token = process.env.REPORT_TOKEN ?? ""): boolean {
  const got = Buffer.from(request.headers.get("authorization") ?? ""), want = Buffer.from(`Bearer ${token}`);
  return token.length >= 32 && got.length === want.length && timingSafeEqual(got, want);
}
export const answer = (status: number, o: unknown) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
