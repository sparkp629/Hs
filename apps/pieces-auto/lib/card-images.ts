// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "ampoule-phare-homologation": "/media/ampoule-phare.png",
  "plaquettes-freins-compatibilite": "/media/plaquettes-frein.png",
  "pare-chocs-entretien": "/media/pare-chocs-avant.png",
  "changer-plaquettes-soi-meme-outils": "/media/outils-plaquettes.png",
  "diagnostiquer-feux-defectueux": "/media/ampoule-led-h7.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
