import type { APIRoute } from "astro";
import { redisClient, upstashKV } from "../../../lib/family/kv";
import { mailer, readMail } from "../../../lib/mail";
import { lastRun, retention, type Timers } from "../../../lib/privacy/retention";
import { upstashStore } from "../../../lib/profile/store";
import { forgetWaiting } from "../../../lib/studio/forget";
import { answer, authorized } from "../../../lib/report/admin";
import { inMemory } from "../../../lib/e2e";

export const prerender = false;

const timers = (): Timers | undefined => (inMemory() ? undefined : { ttl: (k) => redisClient().ttl(k), expire: (k, s) => redisClient().expire(k, s) });
const go = async (run: boolean) => (await readMail(upstashKV(), Date.now()), retention({ kv: upstashKV(), store: upstashStore(), now: Date.now(), timers: timers(), mail: mailer(), deleting: process.env.RETENTION_DELETE === "on" }, run));

/** The daily clean-up (docs/data-retention.md). GET only looks: what would happen now, and what the last run did. Numbers only. */
export const GET: APIRoute = async ({ request }) => (authorized(request) ? answer(200, { would: await go(false), last: await lastRun(upstashKV()) }) : answer(401, { error: "unauthorized" }));
export const POST: APIRoute = async ({ request }) => (authorized(request) ? (await forgetWaiting({ kv: upstashKV(), store: upstashStore(), secret: "", now: Date.now() }), answer(200, await go(true))) : answer(401, { error: "unauthorized" }));
