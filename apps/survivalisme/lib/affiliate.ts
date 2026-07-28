import { site } from "@/lib/site";
import productsData from "@/data/affiliate-products.json";

const searches: Record<string, string> = {
  "filtre-eau-survie": "filtre eau survie portable",
  "lyophilise-25-ans": "ration lyophilisée 25 ans conservation",
  "sac-urgence-72h": "sac urgence 72h complet",
  // --- longue traîne (passe 6) ---
  "kit-urgence-familial": "kit d'urgence familial",
  "reserve-eau-survie": "réserve d'eau survie",
  "kit-voiture-hiver": "kit voiture hiver",
  "batterie-portable-secours": "batterie portable secours",
  "trousse-secours-verification": "trousse de secours",
  "ration-survie-25-ans": "ration de survie 25 ans",
  "kit-survie-complet": "kit de survie complet",
  "ration-survie-longue-conservation": "ration survie longue conservation",
  "eclairage-secours": "éclairage de secours",
  "sac-dos-survie": "sac à dos survie",
  "filtre-eau-gravitaire": "filtre eau gravitaire",
  "couverture-survie": "couverture de survie",
};

type ProductEntry = { type?: string; url?: string };

export function merchantLink(slug: string, app = "survivalisme"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;
  const tagOk = site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO");

  if (registry && registry.type !== "service-non-amazon" && registry.url) {
    return tagOk ? withTag(registry.url, site.affiliate.amazon_tag) : registry.url;
  }
  if (registry && registry.type === "service-non-amazon") return "";

  const query = searches[slug] ?? "matériel survie";
  const params = new URLSearchParams({ k: query });
  if (tagOk) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

function withTag(url: string, tag: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tag=${encodeURIComponent(tag)}`;
}
