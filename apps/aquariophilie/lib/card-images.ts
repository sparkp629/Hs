// Mapping slug -> image produit réelle (NEWS INSTRUCTIONS PROMPTS : un élément par page).
// Les fichiers sont dans public/media/. Aucun être vivant (poisson/escargot/crevette) :
// les visuels montrent le matériel / bac aménagé / équipement seul.
export const CARD_IMAGES: Record<string, string> = {
  "eau-aquarium-trouble": "/media/aquarium-eau-trouble.png",
  "cycle-azote-aquarium": "/media/test-eau-thermometre.png",
  "materiel-aquarium-debutant": "/media/ecosysteme-aquarium-equipe.png",
  "meilleur-filtre-aquarium": "/media/comparaison-filtre-interne-externe.png",
  "meilleur-chauffage-aquarium": "/media/securite-230v-joint-chauffage.png",
  "eau-verte-algues-aquarium": "/media/aquarium-algues-vitres.png",
  "nitrites-nitrates-ph-aquarium": "/media/test-eau-thermometre.png",
  "eclairage-led-aquarium": "/media/rampe-led-aquarium.png",
  "quelle-taille-aquarium-choisir": "/media/bac-80l-dimensions.png",
  "demarrer-premier-aquarium": "/media/montage-filtre-externe-etape1.png",
  "changement-eau-aquarium": "/media/changement-eau-aquarium.png",
  "cohabitation-poissons-aquarium": "/media/cohabitation-poissons-aquarium.png",
  "combien-coute-aquarium": "/media/combien-coute-aquarium.png",
  "crevettes-eau-douce-aquarium": "/media/crevettes-eau-douce-aquarium.png",
  "escargots-aquarium-utiles-nuisibles": "/media/escargots-aquarium-utiles-nuisibles.png",
  "poisson-rouge-verites": "/media/poisson-rouge-verites.png",
  "poissons-eau-froide-sans-chauffage": "/media/poissons-eau-froide-sans-chauffage.png",
  "poissons-eau-chaude-tropicaux": "/media/poissons-eau-chaude-tropicaux.png",
  "poissons-eau-douce-debutant": "/media/poissons-eau-douce-debutant.png",
  "combattant-betta-prix-entretien": "/media/combattant-betta-prix-entretien.png",
  "meilleur-aquarium-debutant": "/media/meilleur-aquarium-debutant.png",
};

export function cardImage(slug: string): string | undefined {
  return CARD_IMAGES[slug];
}
