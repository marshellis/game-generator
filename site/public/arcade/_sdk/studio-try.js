/* Only in a draft in the game studio, never in a published game: tells the studio page around it what the browser said while it ran, so
 * Game Maker can mend it. Text only, at most 20 lines, and the page treats it as text. */
(function (root) {
  "use strict";
  // The robot (studio-play.js) has to be there before the game is. Written into the page, a script runs before whatever comes after it.
  if (/[?&]mgplay=/.test(root.location.search)) root.document.write('<script src="/arcade/_sdk/studio-play.js"></' + "script>");
  var sent = 0;
  function tell(kind, text) {
    if (kind === "error" && ++sent > 20) return;
    try { root.parent.postMessage({ mgStudio: 1, kind: kind, text: String(text || "").slice(0, 400) }, "*"); } catch (e) { /* nobody to tell */ }
  }
  function place(file, line) { var f = String(file || "").split("/").pop(); return f ? " (" + f + (line ? ":" + line : "") + ")" : ""; }
  root.addEventListener("error", function (ev) {
    var t = ev && ev.target;
    if (t && t !== root && t.tagName) return tell("error", "could not load " + String(t.src || t.href || t.tagName).split("/").pop());
    if (ev && !/ResizeObserver/.test(String(ev.message))) tell("error", ev.message + place(ev.filename, ev.lineno));
  }, true);
  root.addEventListener("unhandledrejection", function (ev) { var r = ev && ev.reason; tell("error", "unhandled: " + ((r && r.message) || r)); });
  root.addEventListener("securitypolicyviolation", function (ev) { tell("error", "blocked: " + ev.effectiveDirective + " " + String(ev.blockedURI).slice(0, 120)); }, true);
  var error = root.console && root.console.error;
  if (error) root.console.error = function () { tell("error", "console.error: " + Array.prototype.map.call(arguments, function (x) { return (x && x.message) || String(x); }).join(" ")); return error.apply(root.console, arguments); };
  root.addEventListener("load", function () { tell("loaded", root.document.title); });
  // "press": the page tries a game nobody is playing, so somebody has to press Play, or only the title screen is ever tried.
  root.addEventListener("message", function (ev) {
    if (ev.source !== root.parent || !ev.data || ev.data.mgStudio !== 1 || ev.data.kind !== "press") return;
    var all = root.document.querySelectorAll("button, [role=button]"), i, r;
    for (i = 0; i < all.length; i++) { r = all[i].getBoundingClientRect(); if (r.width && r.height && !all[i].disabled && !/pause|mute|sound/i.test(all[i].id + (all[i].getAttribute("aria-label") || ""))) { all[i].click(); break; } }
    ["Enter", "ArrowRight"].forEach(function (k) { ["keydown", "keyup"].forEach(function (t) { (root.document.activeElement || root.document.body).dispatchEvent(new KeyboardEvent(t, { key: k, code: k, bubbles: true })); }); });
  });
})(window);
