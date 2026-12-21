import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/research/api/"],
    },
    sitemap: "https://aeriumhq.com/sitemap.xml",
  };
}
