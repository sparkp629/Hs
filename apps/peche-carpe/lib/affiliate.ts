import { site } from "@/lib/site";

const searches: Record<string, string> = {
  "etang-carpe-debutant": "débuter pêche carpe étang no kill matériel",
  "canne-carpe-distance": "canne carpe 3 lbs distance lancer moulinet",
  "annuaire-etangs-nokill": "étang carpe no kill",
  "bouillette-saison": "bouillette carpe parfum saison",
};

export function merchantLink(slug: string) {
  const query = searches[slug] ?? "matériel pêche carpe";
  const params = new URLSearchParams({ k: query });
  if (site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO")) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}
