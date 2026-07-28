// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "filtre-eau-survie": "/media/filtre-eau-survie.png",
  "lyophilise-25-ans": "/media/ration-lyophilisee.png",
  "sac-urgence-72h": "/media/sac-urgence-72h.png",
  "eau-courante-filtrer-randonnee": "/media/paille-filtre-eau.png",
  "liste-courses-preparation-crise": "/media/rations-crise.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
