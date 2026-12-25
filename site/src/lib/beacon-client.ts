// One "this kind of page was opened" per page (docs/logging.md): the area's name and nothing else. Not from automated browsers.
const area = document.body.dataset.area;
if (area && !navigator.webdriver) navigator.sendBeacon?.("/api/beacon", JSON.stringify({ area }));
export {};
