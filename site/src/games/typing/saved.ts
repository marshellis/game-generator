// Where typing progress is kept on this device. Small on purpose: the profile page uses it too.
export const savedKey = (who: string | null): string => `typing:v1:${who ?? "~guest"}`; // "~" can't be in a player name
/** A player changed nickname (`to`), or deleted their account (null): their progress goes with them, or goes. */
export function moveSaved(box: Pick<Storage, "getItem" | "setItem" | "removeItem">, from: string, to: string | null): void {
  try { const v = box.getItem(savedKey(from)); if (v && to) box.setItem(savedKey(to), v); box.removeItem(savedKey(from)); } catch { /* storage blocked */ }
}
