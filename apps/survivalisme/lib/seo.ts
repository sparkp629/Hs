import type { Metadata } from "next";
import { site } from "@/lib/site";
import type { Article } from "@/lib/content";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = site.domain + (opts.path ?? "");
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
  };
}

export function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.updated || undefined,
    inLanguage: site.locale,
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.domain}/${article.slug}`,
  };
}
