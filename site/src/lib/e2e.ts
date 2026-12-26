/**
 * Local end-to-end mode: `E2E_MEMORY=1` swaps Redis for in-memory storage and drops the Secure cookie flag so a
 * browser test can run the REAL site on http://localhost with no external services. It can never activate on Vercel
 * (VERCEL is set there) so a stray env var cannot disable production storage.
 */
export const e2eMemory = (): boolean => process.env.E2E_MEMORY === "1" && !process.env.VERCEL;
/**
 * A test copy: the whole site with one change in it, on an address of its own, for trying the change on a phone before it goes live
 * (docs/testing.md § A link to try a change; Vercel calls it a preview). It never touches what real families have: its storage is memory,
 * empty at the start and forgotten after a while, whatever database settings it was given. Production is "production", never this.
 */
export const testCopy = (): boolean => process.env.VERCEL_ENV === "preview";
/** Storage that is not the real one. */
export const inMemory = (): boolean => e2eMemory() || testCopy();
export const cookieSecure = (): boolean => !e2eMemory();
