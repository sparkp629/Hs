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

  "kit-urgence-voiture-hiver": "kit voiture hiver",
  "kit-urgence-voyage-extreme": "kit urgence voyage extreme",
  "survie-en-milieu-isole": "kit survie milieu isolé",

  "etang-carpe-debutant": "débuter pêche carpe étang no kill matériel",
  "canne-carpe-distance": "canne carpe 3 lbs distance lancer moulinet",
  "annuaire-etangs-nokill": "étang carpe no kill",
  "bouillette-saison": "bouillette carpe parfum saison",
  // --- longue traîne (passe 6) ---
  "canne-carpe-au-coup": "canne carpe au coup feeder",
  "ensemble-canne-carpe-moulinet": "ensemble canne carpe moulinet",
  "canne-carpe-haut-de-gamme": "canne carpe haut de gamme",
  "canne-carpe-daiwa": "canne carpe daiwa",
  "canne-carpe-fox": "canne carpe fox",
  "canne-carpe-10-pieds-decathlon": "canne carpe 10 pieds decathlon",
  "etang-prive-carpe-nuit": "étang privé carpe de nuit",
  "etang-carpe-nord": "étang carpe nord",
  "etang-prive-carpe-region-centre": "étang privé carpe région centre",
  "confection-bas-de-ligne-carpe": "confection bas de ligne carpe",
  "bouillette-carpe-parfum-saison": "bouillette carpe parfum saison",
  "moulinet-carpe-8000": "moulinet carpe 8000",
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
export function merchantLink(slug: string, block: string, app = "survivalisme"): string {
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

  const query = searches[slug] ?? "matériel survie";
  const params = new URLSearchParams({ k: query });
  if (site.affiliate.amazon_tag) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

/**
 * Retourne le libellé du bouton pour un bloc CTA donné.
 */
export function ctaLabel(slug: string, block: string, app = "survivalisme"): string {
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
