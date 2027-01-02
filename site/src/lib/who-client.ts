// "Who's playing?" for the button at the top of every page: on a device that belongs to a family, a child picks themselves.
import { sanitizeAvatar, sanitizeColor } from "./profile/avatars";

export interface Player { username: string; avatar: string; avatarColor: string; locked: boolean }
/** The children of this device's family; empty when it belongs to none. */
export async function players(): Promise<Player[]> {
  try {
    const r = await fetch("/api/family/picker", { credentials: "same-origin" });
    return r.ok ? ((await r.json()) as { profiles: Player[] }).profiles : [];
  } catch { return []; }
}

/** Opens it. `other`: what "I'm not on this list" does. */
export function whoIsPlaying(list: Player[], other: () => void): void {
  const from = document.activeElement as HTMLElement | null, box = document.createElement("dialog");
  box.setAttribute("aria-labelledby", "mg-who");
  box.className = "dialog on-paper";
  const pic = (p: Player) => `<span aria-hidden="true" class="avatar size-10 text-2xl" style="background:${sanitizeColor(p.avatarColor)}">${sanitizeAvatar(p.avatar)}</span>`;
  const go = async (p: Player, pin?: string): Promise<string> => {
    document.dispatchEvent(new CustomEvent("player:leaving")); // what they did is sent while it is still them
    const r = await fetch("/api/family/switch", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: p.username, pin }) }).catch(() => null);
    if (r?.ok) { location.reload(); return ""; }
    return r?.status === 401 ? "That PIN did not work." : r?.status === 429 ? "Too many tries. Wait 15 minutes." : r ? "That did not work. Ask your grown-up." : "We could not reach the site. Try again.";
  };
  const names = () => {
    box.innerHTML = `<h2 id="mg-who">Who's playing?</h2>${list.map((p, i) => `<button type="button" data-p="${i}" class="choice mt-2">${pic(p)}<span>${p.username}${p.locked ? ' <span role="img" aria-label="needs a PIN">🔒</span>' : ""}</span></button>`).join("")}
      <p role="alert" class="said bad mt-2"></p><button type="button" data-other class="btn-text mt-2 w-full">I'm not on this list</button><a href="/family" class="btn-text w-full">Family account</a><button type="button" data-no class="btn-text w-full">Close</button>`;
    list.forEach((p, i) => box.querySelector(`[data-p="${i}"]`)!.addEventListener("click", async () => { if (p.locked) return pin(p); box.querySelector("[role=alert]")!.textContent = await go(p); }));
    box.querySelector("[data-other]")!.addEventListener("click", () => { box.close(); other(); });
    box.querySelector("[data-no]")!.addEventListener("click", () => box.close());
  };
  const pin = (p: Player) => {
    box.innerHTML = `<h2 id="mg-who" class="mb-3">Hi, ${p.username}!</h2><form method="post"><label class="field-label">Your PIN<input inputmode="numeric" type="password" autocomplete="off" data-1p-ignore maxlength="8" class="field text-center !text-2xl"></label>
      <p role="alert" class="said bad mt-2"></p><button class="btn-go mt-3 w-full">Play</button></form><button type="button" data-back class="btn-text w-full">Go back</button>`;
    const input = box.querySelector("input")!; input.focus();
    box.querySelector("form")!.addEventListener("submit", async (e) => { e.preventDefault(); const why = await go(p, input.value.trim()); if (why) { box.querySelector("[role=alert]")!.textContent = why; input.select(); } });
    box.querySelector("[data-back]")!.addEventListener("click", names);
  };
  names();
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("close", () => { box.remove(); from?.focus?.(); });
  document.body.append(box); box.showModal();
}
