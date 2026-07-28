// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "tapis-fitness-pliable": "/media/tapis-fitness.png",
  "rameur-compact-appartement": "/media/rameur-compact.png",
  "halteres-ajustables": "/media/halteres-ajustables.png",
  "velo-pliable-interieur": "/media/velo-interieur.png",
  "montre-connectee-sport": "/media/montre-connectee.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
