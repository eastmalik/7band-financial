/**
 * After `vite build`: give every page its own real HTML file, so search
 * engines get a 200 (not GitHub Pages' 404 fallback) plus the right title,
 * description, canonical link and social-preview tags without running
 * JavaScript. Also writes sitemap.xml from the same page list.
 *
 * Usage: node scripts/seo-pages.mjs dist/public
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] || "dist/public";
const meta = JSON.parse(readFileSync(new URL("../client/src/lib/pageMeta.json", import.meta.url), "utf8"));
const base = readFileSync(join(out, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render(path, { title, description }) {
  const url = meta.site + (path === "/" ? "/" : path);
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`],
  ];
  let html = base;
  for (const [re, rep] of swaps) {
    if (!re.test(html)) throw new Error(`index.html is missing a tag for ${re}`);
    html = html.replace(re, rep);
  }
  return html;
}

for (const [path, page] of Object.entries(meta.pages)) {
  const html = render(path, page);
  if (path === "/") {
    writeFileSync(join(out, "index.html"), html);
  } else {
    // GitHub Pages serves /about from about.html with no redirect.
    writeFileSync(join(out, `${path.slice(1)}.html`), html);
  }
}

// Unknown addresses still load the site (home page), but answer 404.
writeFileSync(join(out, "404.html"), render("/", meta.pages["/"]));

// Short aliases point search engines at the main address.
for (const [alias, target] of [["/privacy", "/privacy-policy"], ["/terms", "/terms-and-conditions"]]) {
  writeFileSync(join(out, `${alias.slice(1)}.html`), render(target, meta.pages[target]));
}

const today = new Date().toISOString().slice(0, 10);
// Pages marked "hidden" (the free-book download page) stay out of the sitemap.
const urls = Object.keys(meta.pages)
  .filter((p) => !meta.pages[p].hidden)
  .map((p) => `  <url><loc>${meta.site}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n");
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`SEO pages written for ${Object.keys(meta.pages).length} routes, plus 404.html and sitemap.xml`);
