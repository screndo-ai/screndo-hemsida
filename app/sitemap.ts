import type { MetadataRoute } from "next";
import { PAGES, SITE_URL, type PagePath } from "@/lib/seo";

// sitemap.xml byggs från sidlistan i lib/seo.ts, så en ny sida där kommer
// med automatiskt. /dashboard, /login och /product är inte med: de är
// demo- och inloggningssidor och har noindex (next.config.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as PagePath[]).map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: PAGES[path].changeFrequency,
    priority: PAGES[path].priority,
  }));
}
