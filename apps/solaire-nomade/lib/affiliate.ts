import { site } from "@/lib/site";

const searches: Record<string, string> = {
  "kit-solaire-200w": "kit solaire nomade 200w batterie lifepo4 mppt",
  "mppt-vs-pwm": "régulateur solaire mppt vs pwm",
  "batterie-lifepo4": "batterie lifepo4 solaire nomade cycles",
};

export function merchantLink(slug: string) {
  const query = searches[slug] ?? "kit solaire nomade";
  const params = new URLSearchParams({ k: query });
  if (site.affiliate.amazon_tag && !site.affiliate.amazon_tag.startsWith("TODO")) params.set("tag", site.affiliate.amazon_tag);
  return `https://www.amazon.fr/s?${params.toString()}`;
}
