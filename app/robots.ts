import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

/**
 * Configurable crawler directives.
 * Defaults to Disallow: / in preview builds containing provisional sample data.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true and NEXT_PUBLIC_SITE_URL on production launch.
 */
export default function robots(): MetadataRoute.Robots {
  const { allowIndexing, siteUrl } = SITE_CONFIG.seo;

  if (!allowIndexing) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/hackathon/register", "/speaker-session/register"],
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
