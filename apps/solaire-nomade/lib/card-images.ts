// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "kit-solaire-200w": "/media/panneau-solaire-200w.png",
  "mppt-vs-pwm": "/media/regulateur-mppt.png",
  "batterie-lifepo4": "/media/batterie-lifepo4.png",
  "panneau-solaire-pliable-ou-rigide": "/media/panneau-solaire-pliable-ou-rigide.png",
  "entretien-installation-solaire-van": "/media/entretien-installation-solaire-van.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
