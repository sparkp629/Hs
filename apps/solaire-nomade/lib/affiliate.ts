import { site } from "@/lib/site";

const searches: Record<string, string> = {
  "materiel-aquarium-debutant": "kit aquarium débutant 80 litres filtre chauffage",
  "meilleur-filtre-aquarium": "filtre aquarium eau douce",
  "nitrites-nitrates-ph-aquarium": "test gouttes aquarium nitrites nitrates ph",
  "eau-aquarium-trouble": "test eau aquarium gouttes",
  "cycle-azote-aquarium": "test nitrites aquarium gouttes",
  "combattant-betta-prix-entretien": "aquarium betta filtre chauffage",
  "crevettes-eau-douce-aquarium": "filtre exhausteur crevettes aquarium",
};

export function merchantLink(slug: string) {
  const query = searches[slug] ?? "matériel aquarium eau douce";
  const params = new URLSearchParams({ k: query });
  if (site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO")) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}
