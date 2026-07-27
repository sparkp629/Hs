import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/a-propos", "/mentions-legales", "/politique-confidentialite"].map((p) => ({
    url: site.domain + p,
    lastModified: new Date(),
  }));
  const articles = getAllArticles().map((a) => ({
    url: `${site.domain}/${a.slug}`,
    lastModified: a.updated ? new Date(a.updated) : new Date(),
  }));
  return [...staticPages, ...articles];
}
