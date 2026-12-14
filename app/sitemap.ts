import type { MetadataRoute } from "next";

import { newsArticleSlugs } from "@/lib/news/articles";

const siteUrl = "https://ajoracle.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/account-deletion",
    "/contact",
    "/news",
    "/privacy",
    "/releases",
    "/terms",
    "/videos",
  ];

  return [
    ...staticRoutes.map((path) => ({ url: `${siteUrl}${path}` })),
    ...newsArticleSlugs.map((slug) => ({
      url: `${siteUrl}/news/${slug}`,
    })),
  ];
}
