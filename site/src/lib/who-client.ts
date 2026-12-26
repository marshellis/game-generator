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
const row = "display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:60px;padding:8px 14px;margin-top:8px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;font-size:18px;font-weight:700;color:#0f172a;cursor:pointer;text-align:left;";
const link = "display:block;box-sizing:border-box;width:100%;min-height:44px;padding:11px 0;border:none;background:none;text-align:center;font-size:16px;font-weight:600;color:#4338ca;cursor:pointer;";

/** Opens it. `other`: what "I'm not on this list" does. */
export function whoIsPlaying(list: Player[], other: () => void): void {
  const from = document.activeElement as HTMLElement | null, box = document.createElement("dialog");
  box.setAttribute("aria-labelledby", "mg-who");
  box.style.cssText = "margin:auto;width:calc(100% - 48px);max-width:360px;box-sizing:border-box;max-height:calc(100dvh - 32px);overflow:auto;padding:24px;border:none;border-radius:16px;background:#fff;color:#0f172a;box-shadow:0 20px 50px rgba(0,0,0,.35);font-family:var(--font-sans);";
  const pic = (p: Player) => `<span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border-radius:50%;font-size:24px;background:${sanitizeColor(p.avatarColor)}">${sanitizeAvatar(p.avatar)}</span>`;
  const go = async (p: Player, pin?: string): Promise<string> => {
    const r = await fetch("/api/family/switch", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: p.username, pin }) }).catch(() => null);
    if (r?.ok) { location.reload(); return ""; }
    return r?.status === 401 ? "That PIN did not work." : r?.status === 429 ? "Too many tries. Wait 15 minutes." : r ? "That did not work. Ask your grown-up." : "We could not reach the site. Try again.";
  };
  const names = () => {
    box.innerHTML = `<h2 id="mg-who" style="margin:0 0 8px;font-size:24px;">Who's playing?</h2>${list.map((p, i) => `<button type="button" data-p="${i}" style="${row}">${pic(p)}<span>${p.username}${p.locked ? ' <span role="img" aria-label="needs a PIN">🔒</span>' : ""}</span></button>`).join("")}
      <p role="alert" style="margin:8px 0 0;font-size:16px;color:#b91c1c;"></p><button type="button" data-other style="${link}margin-top:8px;">I'm not on this list</button><a href="/family" style="${link}">For parents</a><button type="button" data-no style="${link}color:#475569;">Close</button>`;
    list.forEach((p, i) => box.querySelector(`[data-p="${i}"]`)!.addEventListener("click", async () => { if (p.locked) return pin(p); box.querySelector("[role=alert]")!.textContent = await go(p); }));
    box.querySelector("[data-other]")!.addEventListener("click", () => { box.close(); other(); });
    box.querySelector("[data-no]")!.addEventListener("click", () => box.close());
  };
  const pin = (p: Player) => {
    box.innerHTML = `<h2 id="mg-who" style="margin:0 0 12px;font-size:24px;">Hi, ${p.username}!</h2><form><label style="display:block;font-size:16px;font-weight:700;">Your PIN<input inputmode="numeric" type="password" autocomplete="off" maxlength="8" style="display:block;width:100%;box-sizing:border-box;min-height:52px;margin-top:4px;padding:10px 12px;border:2px solid #64748b;border-radius:12px;font-size:24px;text-align:center;"></label>
      <p role="alert" style="margin:8px 0 0;font-size:16px;color:#b91c1c;"></p><button style="${row}justify-content:center;border-color:#4f46e5;background:#4f46e5;color:#fff;">Play</button></form><button type="button" data-back style="${link}">Go back</button>`;
    const input = box.querySelector("input")!; input.focus();
    box.querySelector("form")!.addEventListener("submit", async (e) => { e.preventDefault(); const why = await go(p, input.value.trim()); if (why) { box.querySelector("[role=alert]")!.textContent = why; input.select(); } });
    box.querySelector("[data-back]")!.addEventListener("click", names);
  };
  names();
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("close", () => { box.remove(); from?.focus?.(); });
  document.body.append(box); box.showModal();
}
