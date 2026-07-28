# Prompts d'images pêche-carpe (conformes PROMPTS.md — NEWS INSTRUCTIONS)

Générés le 2026-07-28. Destinés à être lancés dès qu'un moteur d'image est
réactivé (refresh `hermes model` pour la passerelle Nous/FAL, ou crédit
OpenAI, ou clé FAL directe). Stitch n'est PAS un générateur d'images produit
et ne remplace pas ces prompts.

Règles appliquées (PROMPTS.md) :
- prompt minimaliste = UNIQUEMENT les caractéristiques visibles de l'élément ;
- aucune représentation vivante (ni poisson, ni humain complet, ni insecte) ;
- main MASCULINE uniquement si main visible (jamais féminine) ;
- une génération = un élément précis ;
- ultra-réaliste, textures détaillées, confiance.

Dossier de destination recommandé (rassemblé, pas d'erreur 404) :
`apps/peche-carpe/public/media/img-peche/` (un dossier par site).

## 5 images DIRECTES (répondent à une intention précise)

### D1 — Montage pas à pas (bas de ligne carpe)
Slug cible : `confection-bas-de-ligne-carpe`
Prompt : close-up of a carp fishing hair rig: curved-shank hook, line aligner,
short coated braid and a small boilie hair, on a plain dark green mat, held
between thumb and index finger of a masculine hand, soft daylight, ultra-realistic
macro product photography, sharp detail

### D2 — Vue produit (canne carpe 12ft)
Slug cible : `canne-carpe-distance`
Prompt: a two-piece carp fishing rod, 12 foot, dark carbon blank, cork handle,
reel seat and ceramic line guides, laid horizontally on a neutral light-gray
background, ultra-realistic product photography

### D3 — Vue produit (moulinet carpe)
Slug cible : `moulinet-carpe-comment-choisir` / `moulinet-carpe-8000`
Prompt: side profile of a large carp fishing reel, black body, big front drag
knob, opened bail arm, spooled with braid, on a neutral surface, ultra-realistic
product photography

### D4 — Dimensions / échelle (boilies)
Slug cible : `bouillette-saison` / `bouillette-carpe-parfum-saison`
Prompt: a small pile of round carp fishing boilies, tan and brown, 20mm
diameter, a few pinched between thumb and index finger of a masculine hand, on a
plain neutral surface, ultra-realistic macro product photography

### D5 — Résultat / situation (poste au bord de l'eau)
Slug cible : `etang-prive-carpe-nuit` / `etang-carpe-debutant`
Prompt: a carp fishing rod pod with two rods angled toward a calm flat lake
surface, set on a grassy bank, overcast daylight, wide natural scene,
ultra-realistic photography

## 5 images INDIRECTES (aident à se projeter / problème)

### I1 — Problème avant solution (matériel emmêlé)
Slug cible : `confection-bas-de-ligne-carpe`
Prompt: a tangled carp fishing line and rig on the grass, knots and swivels
visible, overcast outdoor light, ultra-realistic photography, no person

### I2 — Mise en situation (session au bord de l'eau)
Slug cible : `etang-prive-carpe-nuit`
Prompt: a carp fishing bivvy and chair set up on a grassy lake bank at dusk,
rod pod in foreground, calm water behind, ultra-realistic outdoor photography,
no person visible

### I3 — Écosystème (matériel regroupé)
Slug cible : `ensemble-canne-carpe-moulinet`
Prompt: a carp fishing tackle layout on a mat: rod, reel, line spool, bait
box and unhooking mat, arranged neatly, neutral background, ultra-realistic
product photography

### I4 — Qualité / détail (finition du scion)
Slug cible : `canne-carpe-haut-de-gamme` / `canne-carpe-fox`
Prompt: macro of a carp rod tip section showing the tapered carbon blank, a
single line guide and the ergonomic cork handle junction, soft daylight,
ultra-realistic detail photography

### I5 — Résultat final recherché (étang adapté)
Slug cible : `etang-carpe-debutant`
Prompt: a calm well-maintained carp fishing lake at golden hour, wooden
platform and a single rod rested, peaceful scene, ultra-realistic landscape
photography, no person

## Notes
- Aucune main féminine, aucun poisson/animal/humain complet (PROMPTS.md secrets).
- Une image par élément : ne pas fusionner plusieurs visuels en un seul rendu.
- À réinjecter dans les pages via `components/ArticleEnhancements.tsx` (champ
  `image`) une fois générées et placées dans `public/media/img-peche/`.
