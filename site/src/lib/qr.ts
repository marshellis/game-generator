// A QR code as an SVG, made on our own server: no other company learns which link somebody was shown.
import qrcode from "qrcode-generator";

export function qrSvg(text: string): string {
  const q = qrcode(0, "M");
  q.addData(text); q.make();
  const n = q.getModuleCount(), edge = 4, size = n + 2 * edge;
  let path = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) path += `M${x + edge} ${y + edge}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${size}v${size}H0z"/><path fill="#000" d="${path}"/></svg>`;
}
