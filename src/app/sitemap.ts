import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import pageDates from "@/lib/page-dates.json";

/**
 * Every indexable page of the site. When you add a page (including static
 * landing pages in /public such as /breathizen), add it here too — and to the
 * PAGES map in scripts/page-dates.mjs, which is where <lastmod> comes from.
 *
 * lastModified is the date of the last commit that touched the page's source,
 * regenerated on every build. Don't hardcode dates here: a lastmod that never
 * changes stops telling Google anything, and one that changes without the page
 * changing teaches it to ignore the field.
 */
const dates: Record<string, string> = pageDates;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  ) => {
    const lastModified = dates[path];
    return { url: absoluteUrl(path), priority, changeFrequency, ...(lastModified ? { lastModified } : {}) };
  };

  return [
    page("/", 1, "weekly"),
    page("/reviews", 0.8, "weekly"),
    // Health-topic hubs (src/lib/niches.ts).
    page("/reviews/brain", 0.8, "weekly"),
    page("/best-brain-supplement", 0.9, "monthly"),
    // Static landing pages served from /public.
    page("/glucotex", 0.9, "monthly"),
    page("/glucotex/se", 0.9, "monthly"),
    page("/glucotex/at", 0.8, "monthly"),
    page("/glucotex/de", 0.9, "monthly"),
    page("/thermoignite", 0.9, "monthly"),
    page("/neweraprotect", 0.9, "monthly"),
    page("/klaronail", 0.9, "monthly"),
    page("/kerafirmpro", 0.9, "monthly"),
    page("/dermaessential", 0.9, "monthly"),
    page("/phytomemone", 0.9, "monthly"),
    page("/manforcex", 0.9, "monthly"),
    page("/villora", 0.9, "monthly"),
    page("/vapolung", 0.9, "monthly"),
    page("/honeyharmony", 0.9, "monthly"),
    page("/audifort", 0.9, "monthly"),
    page("/gelatinesculpt", 0.9, "monthly"),
    page("/nervealive", 0.9, "monthly"),
    page("/sugardefender", 0.9, "monthly"),
    page("/dentavive", 0.9, "monthly"),
    page("/gelagen", 0.9, "monthly"),
    page("/slimtide", 0.9, "monthly"),
    page("/memohoney", 0.9, "monthly"),
    page("/memodyne", 0.9, "monthly"),
    page("/vapocept", 0.9, "monthly"),
    page("/sodatide", 0.9, "monthly"),
    page("/sodapeak", 0.9, "monthly"),
    page("/breathizen", 0.9, "monthly"),
    page("/about", 0.4, "yearly"),
    page("/methodology", 0.5, "yearly"),
    page("/contact", 0.4, "yearly"),
    page("/disclaimer", 0.3, "yearly"),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
  ];
}
