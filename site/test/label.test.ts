import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { loadBundles, parseManifest } from "../src/lib/arcade-manifest";
import { builtFiles, readFolder } from "../src/lib/arcade-release";
// @ts-expect-error plain JS
import { commitOf, withSource } from "../scripts/label.mjs";

const ARCADE = path.join(__dirname, "../public/arcade"), COMMIT = "a".repeat(40), label = { repo: "marshellis/x", commit: COMMIT, files: "0123456789abcdef" };

describe("which source a built game was made from", () => {
  const all = loadBundles(ARCADE);
  it("a Unity or Godot game always says it", () => {
    expect(all.filter((b) => b.engine !== "web" && !b.source).map((b) => b.id)).toEqual([]);
  });
  for (const b of all.filter((x) => x.source)) it(`${b.id}: the label is about the files that are here`, () => {
    expect(builtFiles(readFolder(path.join(ARCADE, b.id))), `${b.id} was changed after it was labelled. New build: npm run label ${b.id} <checkout of ${b.source!.repo}>. Changed here by hand: change it there instead`).toBe(b.source!.files);
  });
  it("only a whole and well-formed label is taken", () => {
    const v = (source: unknown) => parseManifest({ ...JSON.parse(fs.readFileSync(path.join(ARCADE, "bounce/game.json"), "utf8")), source }, "bounce").source;
    expect(v(label)).toEqual(label); expect(v({ ...label, commit: null })!.commit).toBeNull();
    for (const bad of [{}, { ...label, commit: "abc" }, { ...label, repo: "https://key@github.com/a/b" }, { ...label, more: 1 }, "x"]) expect(() => v(bad), JSON.stringify(bad)).toThrow(/source/);
  });
  it("writing it changes one line", () => {
    const before = '{\n  "schema": 2,\n  "engine": "unity",\n  "entries": [{ "a": 1 }]\n}\n', once = withSource(before, label);
    expect(once.split("\n")).toHaveLength(before.split("\n").length + 1); expect(withSource(once, label)).toBe(once);
    expect(JSON.parse(withSource(once, { ...label, commit: null })).source.commit).toBeNull();
  });
});

describe("the commit a checkout is at", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "label-")), git = (...a: string[]) => execFileSync("git", ["-C", dir, "-c", "user.name=t", "-c", "user.email=t@t", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));
  it("is refused with uncommitted changes or when it was never pushed, and never holds a key", () => {
    git("init", "-q"); fs.writeFileSync(path.join(dir, "a"), "1"); git("add", "."); git("commit", "-qm", "1");
    git("remote", "add", "origin", "https://secret-key@github.com/marshellis/x.git");
    expect(() => commitOf(dir)).toThrow(/not pushed/);
    const at = git("rev-parse", "HEAD"); git("update-ref", "refs/remotes/origin/main", at);
    expect(commitOf(dir)).toEqual({ repo: "marshellis/x", commit: at });
    fs.writeFileSync(path.join(dir, "a"), "2"); expect(() => commitOf(dir)).toThrow(/not committed/);
  });
});
