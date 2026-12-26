// Every game tells parents what is in it, and says when other people can turn up.
import { describe, expect, it } from "vitest";
import { ARCADE_DIR } from "../src/lib/arcade";
import { loadBundles } from "../src/lib/arcade-manifest";
import { catalogue, byId } from "../src/lib/catalogue";
import { forParents, parentNotes } from "../src/lib/parents";

const games = loadBundles(ARCADE_DIR).flatMap((b) => b.entries);
describe("what parents need to know", () => {
  it("every game has a note, and no note is for a game that is gone", () => {
    for (const g of games) expect(parentNotes[g.slug], `${g.slug}: add it to src/data/parents.json (docs/ages.md says how)`).toMatchObject({ inside: expect.stringMatching(/.{10,}/), practice: expect.stringMatching(/.{5,}/) });
    expect(Object.keys(parentNotes).filter((k) => k !== "_").sort()).toEqual(games.map((g) => g.slug).sort());
  });
  it("an online game says who you can meet, and only an online one", () => {
    for (const g of games) expect(["anyone", "code"].includes(parentNotes[g.slug]!.meet!), g.slug).toBe(!!g.players?.online);
  });
  it("a sign on the card is never contradicted by the note", () => {
    for (const g of games) if (g.notes.includes("Blood")) expect(parentNotes[g.slug]!.inside, g.slug).toMatch(/blood|red (puff|splash)/i);
  });
  it("a game nobody wrote about yet still says what holds for all", () => {
    const words = forParents({ ...byId("flappy")!, id: "brand-new" }).map(([t]) => t);
    expect(words).toEqual(["Ads and money"]);
    expect(forParents(catalogue().find((g) => g.id === "eye-racer")!).map(([t]) => t)).toContain("The camera");
  });
});
