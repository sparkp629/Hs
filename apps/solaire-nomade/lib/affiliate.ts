import { site } from "@/lib/site";
import productsData from "@/data/affiliate-products.json";

const searches: Record<string, string> = {
  "kit-solaire-200w": "kit solaire nomade 200w batterie lifepo4 mppt",
  "mppt-vs-pwm": "régulateur solaire mppt vs pwm",
  "batterie-lifepo4": "batterie lifepo4 solaire nomade cycles",
  "kit-solaire-hiver-camping-car": "kit solaire hiver camping-car 200w",
  "autonomie-electrique-winter-van": "autonomie électrique hiver van batterie lifepo4",
  "kit-solar-camping-car-setup": "kit solaire camping-car installation setup",
};

type CtaBlock = {
  type?: string;
  url?: string;
  label?: string;
  intention?: string;
};

type ProductEntry = {
  type?: string;
  url?: string;
  cta_blocks?: Record<string, CtaBlock>;
};

/**
 * Retourne l'URL taguée pour un bloc CTA donné d'un article.
 * Format: ctaBlocks.{block_name}.url
 * Si le bloc n'existe pas, fallback sur l'ancien format products.{slug}.url
 */
export function merchantLink(slug: string, block: string, app = "solaire-nomade"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;

  if (registry?.cta_blocks?.[block]) {
    const blk = registry.cta_blocks[block];
    if (blk.type === "service-non-amazon" || !blk.url) return "";
    return withTag(blk.url, site.affiliate.amazon_tag);
  }

  // Fallback: legacy format ou recherche
  if (registry && registry.type !== "service-non-amazon" && registry.url) {
    return withTag(registry.url, site.affiliate.amazon_tag);
  }
  if (registry && registry.type === "service-non-amazon") return "";

  const query = searches[slug] ?? "kit solaire nomade";
  const params = new URLSearchParams({ k: query });
  if (site.affiliate.amazon_tag) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

/**
 * Retourne le libellé du bouton pour un bloc CTA donné.
 */
export function ctaLabel(slug: string, block: string, app = "solaire-nomade"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;

  if (registry?.cta_blocks?.[block]?.label) {
    return registry.cta_blocks[block].label!;
  }

  // Fallbacks par type de bloc
  const fallbacks: Record<string, string> = {
    critiques_de_choix: "Voir le meilleur rapport qualité/prix",
    erreurs_frequentes: "Éviter les pièges : quel matériel choisir",
    faq: "Réponse aux questions fréquentes",
    conclusion: "Voir le prix et la disponibilité",
  };
  return fallbacks[block] || "Voir l'offre";
}

function withTag(url: string, tag: string): string {
  if (!tag) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tag=${encodeURIComponent(tag)}`;
}
