// Bringing a studio version of one of our games into git (scripts/studio.mjs).
import { describe, expect, it } from "vitest";
import { fetchVersion, missing } from "../scripts/studio.mjs";
import { releaseOf } from "../src/lib/arcade-release";

const files = new Map([["index.html", Buffer.from("<p>hi")], ["art/a b.png", Buffer.from([1, 2])]]), release = releaseOf(files);
const at = `/arcade/_g/p/${"a".repeat(12)}/${release}/`, a = { release, at, files: [...files.keys()] };
const get = (all = files) => (async (u: string) => { const f = all.get(decodeURIComponent(u.split(`${release}/`)[1]!)); return { ok: !!f, status: f ? 200 : 404, arrayBuffer: async () => f! }; }) as never;
describe("a studio version", () => {
  it("is missing until git holds it or has taken it in", () => {
    expect(missing({ flappy: a }, {}, () => "old")).toEqual(["flappy"]); expect(missing({ flappy: a }, {}, () => release)).toEqual([]); expect(missing({ flappy: a }, { flappy: release }, () => "newer")).toEqual([]);
  });
  it("comes whole and unchanged, or not at all, and never outside the folder", async () => {
    expect(releaseOf(await fetchVersion(a, get()))).toBe(release);
    await expect(fetchVersion(a, get(new Map([...files, ["index.html", Buffer.from("other")]])))).rejects.toThrow(/named after/); await expect(fetchVersion(a, get(new Map()))).rejects.toThrow(/404/);
    for (const bad of ["../x.js", ".github/x.yml", "a//b", "/etc/x"]) await expect(fetchVersion({ ...a, files: [bad] }, get())).rejects.toThrow(/not what it should be/);
    await expect(fetchVersion({ ...a, at: "/elsewhere/" }, get())).rejects.toThrow(/not what it should be/);
  });
});
