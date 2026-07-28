// Mapping slug -> image réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Images dans public/media/. Aucun être vivant (conformément aux consignes images).
export const CARD_IMAGES: Record<string, string> = {
  "etang-carpe-debutant": "/media/etang-carpe-backdrop.png",
  "canne-carpe-distance": "/media/canne-carpe-3lbs.png",
  "annuaire-etangs-nokill": "/media/etang-carpe-backdrop.png",
  "bouillette-saison": "/media/bouillette-carpe.png",
  "moulinet-carpe-comment-choisir": "/media/moulinet-carpe-comment-choisir.png",
  "base-de-ligne-carpe-montee": "/media/base-de-ligne-carpe-montee.png"
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
