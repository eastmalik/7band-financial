/**
 * After the site is built: open every page in a headless browser and save
 * the finished page text into that page's HTML file, so AI tools, search
 * engines and link previews can read it without running the site's code.
 * Visitors see no difference: the app starts and replaces the saved copy.
 *
 * Usage:
 *   node scripts/prerender.mjs <outDir> --site <https://...> [--llms <intro.md>] <route> [<route> ...]
 *
 * - Writes "/" to index.html and "/about" to about.html. GitHub Pages serves
 *   about.html at /about with no redirect.
 * - If a page's HTML file already exists (for example one written by
 *   seo-pages.mjs with its own title), the text is added to that file.
 * - With --llms, also writes llms.txt: the intro file, then every page's
 *   title, address and description. A route written as "!/page" is saved
 *   but left out of llms.txt (thank-you pages and the like).
 * - Browser: CHROME_PATH if set, else the Google Chrome that GitHub's
 *   Ubuntu runners include.
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const out = args.shift();
let site = "";
let llms = "";
const routes = [];
while (args.length) {
  const a = args.shift();
  if (a === "--site") site = args.shift().replace(/\/$/, "");
  else if (a === "--llms") llms = args.shift();
  else routes.push(a.startsWith("!") ? { route: a.slice(1), list: false } : { route: a, list: true });
}
if (!out || !site || !routes.length) {
  console.error("usage: prerender.mjs <outDir> --site <url> [--llms intro.md] <route>...");
  process.exit(1);
}

const pristine = readFileSync(join(out, "index.html"), "utf8");
if (!pristine.includes('<div id="root"></div>')) throw new Error('index.html has no empty <div id="root"></div>');

const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".pdf": "application/pdf",
};

// A small local copy of GitHub Pages; unknown addresses get the untouched app.
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const file = join(out, path);
  const isFile = (f) => existsSync(f) && statSync(f).isFile();
  // Page addresses always get the untouched app, so each page is drawn fresh.
  const pick = isFile(file) && extname(file) !== ".html" ? file : null;
  if (pick) {
    res.writeHead(200, { "Content-Type": TYPES[extname(pick)] || "application/octet-stream" });
    return res.end(readFileSync(pick));
  }
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(pristine);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
// Only the site's own files load. Outside services (booking forms, video,
// fonts) keep connections open forever and aren't saved into the page anyway.
await context.route(/^https?:\/\/(?!127\.0\.0\.1[:/])/, (r) => r.abort());
// Keep first-visit pop-ups (welcome cards) out of the saved copy.
await context.addInitScript(() => {
  window.__PRERENDER__ = true;
  try {
    localStorage.setItem("7band-guide-welcomed", "1");
  } catch {}
});

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pristineTitle = pristine.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
const pristineDesc = pristine.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
const pages = [];
const errors = [];

for (const { route, list } of routes) {
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(`${route}: ${e.message}`));
  await page.goto(base + route, { waitUntil: "load", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(600);
  const snap = await page.evaluate(() => {
    const root = document.getElementById("root").cloneNode(true);
    // Embedded forms and scripts load again when the app starts; don't save them twice.
    root.querySelectorAll("script, iframe, noscript").forEach((n) => n.remove());
    const desc = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
    // innerText of the live heading keeps line breaks as spaces ("of<br>Your").
    const h1 = document.querySelector("#root h1")?.innerText.replace(/\s+/g, " ").trim() ?? "";
    return { html: root.innerHTML, title: document.title, desc, h1, words: root.textContent.trim().split(/\s+/).length };
  });
  await page.close();
  if (snap.words < 20) throw new Error(`${route} rendered almost no text (${snap.words} words)`);

  const target = join(out, route === "/" ? "index.html" : `${route.slice(1)}.html`);
  let html = existsSync(target) ? readFileSync(target, "utf8") : pristine;
  html = html.replace('<div id="root"></div>', () => `<div id="root">${snap.html}</div>`);
  // Pages that set their own title in the browser get it in the file too.
  if (snap.title && html.includes(`<title>${pristineTitle}</title>`) && snap.title !== pristineTitle) {
    html = html.replace(`<title>${pristineTitle}</title>`, `<title>${esc(snap.title)}</title>`);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  // Sites that use one title everywhere: name the page by its main heading in llms.txt.
  const label = route !== "/" && snap.title === pristineTitle && snap.h1 ? snap.h1 : snap.title;
  pages.push({ route, list, title: label, desc: snap.desc, words: snap.words });
  console.log(`  ${route.padEnd(28)} ${String(snap.words).padStart(5)} words  ${snap.title}`);
}

await browser.close();
server.close();

if (llms) {
  const intro = readFileSync(llms, "utf8").trim();
  const list = pages
    .filter((p) => p.list)
    // A page that only repeats the home page's description gets none.
    .map((p) => ({ ...p, desc: p.route !== "/" && p.desc === pristineDesc ? "" : p.desc }))
    .map((p) => `- [${p.title}](${site}${p.route === "/" ? "/" : p.route})${p.desc ? `: ${p.desc}` : ""}`)
    .join("\n");
  writeFileSync(join(out, "llms.txt"), `${intro}\n\n## Pages\n\n${list}\n`);
}

if (errors.length) console.log(`Browser errors while saving pages:\n${errors.join("\n")}`);
console.log(`Saved the text of ${pages.length} pages${llms ? " and llms.txt" : ""}.`);
