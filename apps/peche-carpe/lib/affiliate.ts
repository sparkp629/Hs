import { site } from "@/lib/site";
import productsData from "@/data/affiliate-products.json";

const searches: Record<string, string> = {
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

type ProductEntry = { type?: string; url?: string };

export function merchantLink(slug: string, app = "peche-carpe"): string {
  const registry = (productsData as any).products?.[app]?.[slug] as ProductEntry | undefined;
  const tagOk = site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO");

  if (registry && registry.type !== "service-non-amazon" && registry.url) {
    return tagOk ? withTag(registry.url, site.affiliate.amazon_tag) : registry.url;
  }
  if (registry && registry.type === "service-non-amazon") return "";

  const query = searches[slug] ?? "matériel pêche carpe";
  const params = new URLSearchParams({ k: query });
  if (tagOk) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}

function withTag(url: string, tag: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}tag=${encodeURIComponent(tag)}`;
}
