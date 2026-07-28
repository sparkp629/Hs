// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "saut-parachute-reservation": "/media/casque-parachute.png",
  "parapente-biplace-decouverte": "/media/sellette-parachute.png",
  "canyoning-encadrement": "/media/bouteille-air-parachute.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
