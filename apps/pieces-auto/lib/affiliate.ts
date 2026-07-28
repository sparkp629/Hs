import { site } from "@/lib/site";
import productsData from "@/data/affiliate-products.json";

const searches: Record<string, string> = {
  "ampoule-phare-homologation": "ampoule phare homologuée ece voiture",
  "plaquettes-freins-compatibilite": "plaquettes frein avant compatibilité immatriculation",
  "pare-chocs-entretien": "pare chocs avant voiture peint",
};

type ProductEntry = { type?: string; url?: string };

export function merchantLink(slug: string, app = "pieces-auto"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;
  const tagOk = site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO");

  if (registry && registry.type !== "service-non-amazon" && registry.url) {
    return tagOk ? withTag(registry.url, site.affiliate.amazon_tag) : registry.url;
  }
  if (registry && registry.type === "service-non-amazon") return "";

  const query = searches[slug] ?? "pièces auto entretien";
  const params = new URLSearchParams({ k: query });
  if (tagOk) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

function withTag(url: string, tag: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tag=${encodeURIComponent(tag)}`;
}
