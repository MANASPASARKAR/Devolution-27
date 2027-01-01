import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.seo.title,
    template: `%s | ${SITE_CONFIG.edition.name}`,
  },
  description: SITE_CONFIG.seo.description,
  keywords: SITE_CONFIG.seo.keywords,
  applicationName: SITE_CONFIG.edition.name,
  icons: {
    icon: [
      { url: SITE_CONFIG.assets.icon192, sizes: "192x192", type: "image/png" },
      { url: SITE_CONFIG.assets.icon512, sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: SITE_CONFIG.assets.icon192, sizes: "192x192", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    siteName: SITE_CONFIG.edition.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#090909] text-[#F3F2EE]">
        {children}
      </body>
    </html>
  );
}
