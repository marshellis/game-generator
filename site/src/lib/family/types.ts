import type { Beta } from "./changes";

export interface Consent { ts: number; textVersion: string;
  /** "waiting": the first email is out and the parent has not said yes yet. */
  method: "attestation" | "card-check" | "email-plus" | "waiting";
  /** When a parent who agreed before was last emailed about a new text. */
  asked?: number;
  /** Earlier versions they agreed to. */
  before?: Omit<Consent, "before" | "asked">[] }

export interface ParentRecord {
  id: string;
  email: string;
  pwHash: string;
  householdId: string;
  createdAt: number;
  consent: Consent;
  /** Invited to be a beta tester, and their yes to that (beta.ts). */
  beta?: Beta;
}

export interface Household {
  id: string;
  name: string;
  timezone: string; // IANA, decides when "a day" rolls over for allowances
  parentIds: string[];
  profiles: string[]; // child usernames (same namespace as legacy accounts)
  /** When we wrote that the family will be deleted for not being used (privacy/retention.ts). */
  noticeAt?: number;
  createdAt: number;
}

export interface ProfileRecord {
  username: string;
  householdId: string;
  birthYear: number;
  createdAt: number;
  pinHash?: string; // optional profile lock for the phone-handoff picker
  settings: ProfileSettings;
  /** The parent's separate yes to showing this child on leaderboards: when, and under which text. Gone when they switch it off. */
  publicYes?: { ts: number; textVersion: string };
}

export type Preset = "off" | "light" | "balanced" | "heavy" | "custom";

export interface ProfileSettings {
  version: 1;
  mix: {
    preset: Preset;
    /** Minutes of play earned per minute of learning (a question is counted as ~20s). */
    playPerLearn: number;
    /** Questions the parent wants done per day (a target shown in reports; also the soft cap before bonus). */
    dailyLearningTarget: number;
    /** Show a short learning break every N finished rounds (0 = only when out of play time). */
    breakEveryRounds: number;
    questionsPerBreak: number;
  };
  allowance: {
    freePlayMin: number; // given each day without learning
    maxPlayMin: number; // hard ceiling per day, free + earned
  };
  enforcement: "soft" | "hard"; // soft: out of time -> offer a learning break; hard: just stop
  subjects: Record<string, boolean>; // subject id -> enabled
  gradeOffset: number; // -2..2 relative to the grade implied by birth year
  leaderboard: boolean; // show nickname on public leaderboards
  gamesUpTo: 7 | 10 | 13; // the oldest games this child is shown and can play (lib/ages.ts)
}
