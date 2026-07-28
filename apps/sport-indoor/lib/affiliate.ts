import { site } from "@/lib/site";
import productsData from "@/data/affiliate-products.json";

const searches: Record<string, string> = {
  "tapis-fitness-pliable": "tapis de fitness pliable pour maison",
  "rameur-compact-appartement": "rameur compact pliable petit espace",
  "halteres-ajustables": "haltères ajustables dumbbell",
  "velo-pliable-interieur": "vélo d'appartement pliable",
  "montre-connectee-sport": "montre connectée cardio gps",
};

type ProductEntry = { type?: string; url?: string };

// Renvoie l'URL produit spécifique du registre (taguée si amazon_tag configuré),
// ou "" pour les slugs sans produit Amazon (prestations), ou une recherche Amazon sinon.
export function merchantLink(slug: string, app = "sport-indoor"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;
  const tagOk = site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO");

  if (registry && registry.type !== "service-non-amazon" && registry.url) {
    return tagOk ? withTag(registry.url, site.affiliate.amazon_tag) : registry.url;
  }
  if (registry && registry.type === "service-non-amazon") return "";

  const query = searches[slug] ?? "matériel sport indoor";
  const params = new URLSearchParams({ k: query });
  if (tagOk) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

function withTag(url: string, tag: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tag=${encodeURIComponent(tag)}`;
}
