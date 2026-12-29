/** Elements from parts. Every text goes in as text, so what a family or Game Maker wrote is never read as a page. */
type Part = Node | string | null | undefined | false;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...parts: Part[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (k.startsWith("on")) e.addEventListener(k.slice(2), v as EventListener); else if (v === true) e.setAttribute(k, ""); else if (v !== false && v !== undefined && v !== null) e.setAttribute(k, String(v));
  e.append(...parts.filter((p): p is Node | string => p !== null && p !== undefined && p !== false)); return e;
}
export async function api(method: string, path: string, body?: object): Promise<{ status: number; ok: boolean; json: any }> {
  try {
    const r = await fetch(`/api/family/studio${path}`, { method, credentials: "same-origin", ...(body && { headers: { "content-type": "application/json" }, body: JSON.stringify(body) }) });
    return { status: r.status, ok: r.ok, json: await r.json().catch(() => null) };
  } catch { return { status: 0, ok: false, json: null }; }
}
