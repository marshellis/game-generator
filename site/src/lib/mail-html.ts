// The same message for mail programs that show HTML, made from our plain text, so the two never say different things. The one link on a line of its own is
// the button. Only what canopy takes (its connecting-a-product.md § 6): no pictures, no <style>, no scripts; a button is a link with a background.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const NIGHT = "#141c4a", P = "margin:0 0 16px", SMALL = "margin:24px 0 0;font-size:13px;color:#46527f", FINE = "margin:0 0 8px;font-size:13px;color:#46527f";
const LINE_LINK = /^https:\/\/\S+$/, POLICY = /^(?:Our full p|P)rivacy policy: (https:\/\/\S+)$/;
const a = (href: string, words: string, style = "color:#33479e") => `<a href="${esc(href)}" style="${style}">${esc(words)}</a>`;
/** Words with their links; an address of a page is shown without https://. */
const inline = (s: string) => s.split(/(https:\/\/[^\s]*[^\s.,:;)])/).map((part, i) => (i % 2 ? a(part, part.slice(8)) : esc(part))).join("");
/** "We save: a nickname": the words before the colon in bold, as on the page. */
const labelled = (s: string) => { const at = s.search(/: /); return at > 3 && at < 60 && /^[A-Z][^.:]*$/.test(s.slice(0, at)) && !s.includes("https://") ? `<b>${esc(s.slice(0, at + 1))}</b>${inline(s.slice(at + 1))}` : inline(s); };
const button = (href: string, words: string) => `<p style="margin:24px 0">${a(href, words, `display:inline-block;padding:14px 24px;background:#ffd23f;color:${NIGHT};border:2px solid ${NIGHT};border-radius:8px;font-weight:bold;text-decoration:none`)}</p>`;

export function mailHtml(text: string, go?: string): string {
  let fine = false;   // everything below the line "The small print:" is small
  const blocks = text.trim().split(/\n{2,}/).map((block) => {
    const lines = block.split("\n"), policy = POLICY.exec(block);
    if (policy) return `<p style="${SMALL}">${a(policy[1]!, "Privacy policy")}</p>`;
    if (block === "The small print:") { fine = true; return `<p style="${SMALL}"><b>${esc(block)}</b></p>`; }
    if (lines.every((l) => l.startsWith("- "))) return `<ul style="margin:0 0 16px;padding-left:20px">${lines.map((l) => `<li style="margin:0 0 8px">${labelled(l.slice(2))}</li>`).join("")}</ul>`;
    return lines.map((l) => (go && LINE_LINK.test(l) ? button(l, go) : `<p style="${fine ? FINE : P}">${labelled(l)}</p>`)).join("\n");
  });
  return `<table role="presentation" width="100%" style="max-width:560px;border-collapse:collapse"><tr><td style="padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:${NIGHT};background:#ffffff">\n` +
    `<p style="margin:0 0 20px;font-size:18px;font-weight:bold">Marshellis Games</p>\n${blocks.join("\n")}\n</td></tr></table>`;
}
