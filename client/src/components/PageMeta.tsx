import { useEffect } from "react";
import { useLocation } from "wouter";
import pageMeta from "@/lib/pageMeta.json";

type Meta = { title: string; description: string };
const PAGES = pageMeta.pages as Record<string, Meta>;
const ALIASES: Record<string, string> = { "/privacy": "/privacy-policy", "/terms": "/terms-and-conditions" };

function setTag(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Keeps the tab title, description, canonical link and social tags in step
 * with the page as visitors move around. The same words are baked into each
 * page's HTML at build time (scripts/seo-pages.mjs) for search engines.
 */
export default function PageMeta() {
  const [location] = useLocation();
  useEffect(() => {
    const path = location.replace(/\/$/, "") || "/";
    const key = ALIASES[path] ?? path;
    const meta = PAGES[key] ?? PAGES["/"];
    const url = pageMeta.site + (key in PAGES ? (key === "/" ? "/" : key) : "/");
    document.title = meta.title;
    setTag('meta[name="description"]', "content", meta.description);
    setTag('link[rel="canonical"]', "href", url);
    setTag('meta[property="og:url"]', "content", url);
    setTag('meta[property="og:title"]', "content", meta.title);
    setTag('meta[property="og:description"]', "content", meta.description);
    setTag('meta[name="twitter:title"]', "content", meta.title);
    setTag('meta[name="twitter:description"]', "content", meta.description);
  }, [location]);
  return null;
}
