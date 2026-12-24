import type { APIRoute } from "astro";
import { upstashKV } from "../../../lib/family/kv";
import { upstashStore } from "../../../lib/profile/store";
import { answer, authorized } from "../../../lib/report/admin";
import { usageCounts } from "../../../lib/report/usage";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => (authorized(request) ? answer(200, await usageCounts(upstashKV(), upstashStore(), Date.now())) : answer(401, { error: "unauthorized" }));
