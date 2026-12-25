// The screens someone without a family sees: a brain break that keeps nothing, and "make a profile", which is never done inside a game.
import { afterEach, describe, expect, it } from "vitest";
import { ARCADE_ORIGIN, createWorld } from "./world";
import { flush, openTab, type Tab } from "./dom";
const tabs: Tab[] = []; afterEach(() => { for (const t of tabs.splice(0)) t.close(); });

describe("a brain break for a guest", () => {
  it("serves three questions with their answers and writes nothing at all", async () => {
    const w = createWorld(), b = w.browser(), before = JSON.stringify(w.kv.dump());
    for (const g of [1, 3, 6, 99, -1, "x"]) {
      const { items } = (await b.get(`/api/family/learn/sample?grade=${g}`)).json;
      expect(items).toHaveLength(3);
      for (const it of items) { expect(it.choices).toContain(it.answer); expect(Object.keys(it).sort()).toEqual(["answer", "choices", "how", "prompt"]); }
    }
    expect(JSON.stringify(w.kv.dump())).toBe(before); expect(b.cookie("mg_guest")).toBeUndefined();
  });
});

describe("a new profile", () => {
  it("a game's sign-up call only opens an offer on our page: no account, no cookie, nothing typed goes further", async () => {
    const w = createWorld(), b = w.browser(), sent: string[] = [];
    w.tap = (m, u) => sent.push(`${m} ${u}`);
    const host = openTab(w, b); tabs.push(host);
    const game = openTab(w, b, { parent: host, crossOrigin: true, compat: true, url: `${ARCADE_ORIGIN}/arcade/bounce/index.html` }); tabs.push(game);
    host.sdk({ game: "bounce", host: true, frame: game.frame }); await flush(20);
    const ask = () => game.w.fetch("/api/auth/signup", { method: "POST", body: JSON.stringify({ username: "emma", pin: "7391" }) });
    expect((await ask()).status).toBe(400); await flush(5);
    const ov = host.doc.querySelector(".mg-ov")!;
    expect(ov.querySelector("a")!.getAttribute("href")).toBe("/profile#new");
    await ask(); expect(host.doc.querySelectorAll(".mg-ov")).toHaveLength(1); // a game cannot stack screens
    ov.querySelector<HTMLButtonElement>("button.mg-go")!.click(); await flush(5); await ask();
    expect(host.doc.querySelectorAll(".mg-ov")).toHaveLength(0); // or bring it back at once
    expect(sent.filter((s) => s.includes("signup"))).toEqual([]); expect(await w.store.getUser("emma")).toBeNull();
  });
});
