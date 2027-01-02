import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { getAllSpeakerSessionSlugs } from "@/config/speaker-session";

/**
 * Static sitemap using configurable NEXT_PUBLIC_SITE_URL.
 * Omits dynamic lastModified dates to stay compatible with Cache Components prerendering.
 * Emits an empty sitemap when preview indexing is disabled so unconfirmed sample content
 * is not advertised as verified structured routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl, allowIndexing } = SITE_CONFIG.seo;
  if (!siteUrl || !allowIndexing) return [];

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/hackathon`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/speaker-session`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/job-fair`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const detailRoutes: MetadataRoute.Sitemap = getAllSpeakerSessionSlugs().map(
    (slug) => ({
      url: `${siteUrl}/speaker-session/${slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  return [...coreRoutes, ...detailRoutes];
}
