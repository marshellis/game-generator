// Where counts wait until they are reported: a few Redis hashes and counters of different people (HyperLogLog, which keeps no list
// of who). Everything is under `rep:`, expires on its own, and is left out of the backup.
import { redisClient } from "../family/kv";
import { e2eMemory } from "../e2e";

export type Op =
  | ["hincrby", string, string, number] | ["hset", string, string, string] | ["hsetnx", string, string, string]
  | ["pfadd", string, string] | ["expire", string, number];

export interface ReportStore {
  /** Writes, sent together. */
  write(ops: Op[]): Promise<void>;
  hgetall(key: string): Promise<Record<string, string>>;
  pfcount(key: string): Promise<number>;
  get(key: string): Promise<string | null>;
  set(key: string, value: string, o?: { nx?: boolean; ttlSec?: number }): Promise<boolean>;
  /** False when there is nothing to rename. */
  rename(from: string, to: string): Promise<boolean>;
  del(...keys: string[]): Promise<void>;
}

export function memoryReportStore(): ReportStore & { dump(): Record<string, unknown> } {
  const m = new Map<string, any>();
  const hash = (k: string): Record<string, string> => { if (!m.has(k)) m.set(k, {}); return m.get(k); };
  return {
    async write(ops) {
      for (const op of ops) {
        if (op[0] === "hincrby") { const h = hash(op[1]); h[op[2]] = String(Number(h[op[2]] ?? 0) + op[3]); }
        else if (op[0] === "hset") hash(op[1])[op[2]] = op[3];
        else if (op[0] === "hsetnx") hash(op[1])[op[2]] ??= op[3];
        else if (op[0] === "pfadd") { if (!m.has(op[1])) m.set(op[1], new Set()); m.get(op[1]).add(op[2]); }
      }
    },
    async hgetall(k) { return { ...(m.get(k) ?? {}) }; },
    async pfcount(k) { return m.get(k)?.size ?? 0; },
    async get(k) { return m.get(k) ?? null; },
    async set(k, v, o) { if (o?.nx && m.has(k)) return false; m.set(k, v); return true; },
    async rename(a, b) { if (!m.has(a)) return false; m.set(b, m.get(a)); m.delete(a); return true; },
    async del(...ks) { ks.forEach((k) => m.delete(k)); },
    dump() { return Object.fromEntries(m); },
  };
}

const str = (v: unknown): string => (typeof v === "string" ? v : JSON.stringify(v)); // the client parses JSON and numbers on read
let memory: ReportStore | null = null;
export function reportStore(): ReportStore {
  if (e2eMemory()) return (memory ??= memoryReportStore());
  return {
    async write(ops) {
      if (!ops.length) return;
      const p = redisClient().pipeline();
      for (const op of ops) {
        if (op[0] === "hincrby") p.hincrby(op[1], op[2], op[3]);
        else if (op[0] === "hset") p.hset(op[1], { [op[2]]: op[3] });
        else if (op[0] === "hsetnx") p.hsetnx(op[1], op[2], op[3]);
        else if (op[0] === "pfadd") p.pfadd(op[1], op[2]);
        else p.expire(op[1], op[2]);
      }
      await p.exec();
    },
    async hgetall(k) { return Object.fromEntries(Object.entries((await redisClient().hgetall(k)) ?? {}).map(([f, v]) => [f, str(v)])); },
    async pfcount(k) { return redisClient().pfcount(k); },
    async get(k) { const v = await redisClient().get(k); return v === null || v === undefined ? null : str(v); },
    async set(k, v, o) { return (await redisClient().set(k, v, { ...(o?.nx ? { nx: true } : {}), ...(o?.ttlSec ? { ex: o.ttlSec } : {}) } as never)) === "OK"; },
    async rename(a, b) { if (!(await redisClient().exists(a))) return false; await redisClient().rename(a, b); return true; },
    async del(...ks) { if (ks.length) await redisClient().del(...ks); },
  };
}
