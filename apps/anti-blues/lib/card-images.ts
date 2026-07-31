// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "lampe-luminotherapie-choix": "/media/lampe-luminotherapie-bureau.png",
  "couverture-lestee-bien-etre": "/media/couverture-lestee-hiver.png",
  "lampe-luminotherapie-marque": "/media/lampe-luminotherapie-bureau.png",
  "couverture-lestee-poids-15kg": "/media/couverture-lestee-hiver.png",
  "luminotherapie-hiver-difficile": "/media/lampe-luminotherapie-bureau.png",
  "couverture-lestee-nuit-blanche": "/media/couverture-lestee-hiver.png",
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
