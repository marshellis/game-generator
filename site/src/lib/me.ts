// Who is signed in, asked once per page and shared by everything that needs it. null = a guest, or the site could not say.
export type Me = { username: string; avatar?: string; avatarColor?: string; /** Only for a child in a family: which games their parent lets the shelves show (lib/ages.ts). */ gamesUpTo?: number; /** A child in a family whose parent gave them a PIN. */ pin?: true; /** Their family has the game studio (docs/studio.md). */ studio?: true } | null;
let asked: Promise<Me> | undefined;
export const me = (): Promise<Me> => (asked ??= fetch("/api/me", { credentials: "same-origin" }).then((r) => (r.ok ? (r.json() as Promise<Me>) : null)).catch(() => null));
