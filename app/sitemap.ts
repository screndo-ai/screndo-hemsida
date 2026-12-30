import type { MetadataRoute } from "next";
import { PAGES, SITE_URL, type PagePath } from "@/lib/seo";

// sitemap.xml byggs från sidlistan i lib/seo.ts, så en ny sida där kommer
// med automatiskt. /dashboard är inte med, för den är en demo
// och har noindex. /login och /product skickas vidare (next.config.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as PagePath[]).map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: PAGES[path].changeFrequency,
    priority: PAGES[path].priority,
  }));
}
