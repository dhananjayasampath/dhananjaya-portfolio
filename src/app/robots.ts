import type { MetadataRoute } from "next";

const siteUrl = "https://YOUR-ACTUAL-VERCEL-DOMAIN.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}