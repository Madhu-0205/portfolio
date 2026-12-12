import type { MetadataRoute } from "next";
import { siteMetadata } from "@/content/metadata";

export default function robots(): MetadataRoute.Robots {
  const base = siteMetadata.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/lab"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
