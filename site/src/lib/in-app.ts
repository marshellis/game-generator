// The site inside our own phone app (marshellis/marshellis-games-app). The app adds `MarshellisGamesApp/<version>` to the browser's name;
// Base.astro then puts `in-app` on <html> before anything is drawn, and styles/in-app.css does the rest. In every other browser nothing here
// changes anything. What is different in the app, and why:
//   - no camera games: the first version has no camera permission, so they are off the shelves and their page says so
//   - nothing is sold here: a store's rules want its own purchase, which the app has. The server refuses a checkout too (family/billing.ts)
//   - no printing and no file downloads: a web view can do neither
export const APP_NAME = "MarshellisGamesApp";
/** For the server: the browser's name comes with every request. */
export const isApp = (userAgent: string | null | undefined): boolean => new RegExp(`\\b${APP_NAME}/\\d`).test(userAgent ?? "");
/** For code in the page. */
export const inApp = (): boolean => document.documentElement.classList.contains("in-app");
