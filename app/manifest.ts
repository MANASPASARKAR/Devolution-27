import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.edition.name} — ${SITE_CONFIG.organizer.name}`,
    short_name: SITE_CONFIG.edition.name,
    description: SITE_CONFIG.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#090909",
    theme_color: "#090909",
    icons: [
      {
        src: SITE_CONFIG.assets.icon192,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: SITE_CONFIG.assets.icon512,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
