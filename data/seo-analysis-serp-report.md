# Analyse SEO — Composition SERP (Haloscan, passe 3, 2026-07-28)

Complément à `seo-analysis-report.md` §6-7. Source : API Haloscan
`/keywords/serp/compare` (dernière date de capture dispo par mot-clé).
But : voir QUI positionne (fabricant / OPA / e-commerçant spécialisé / blog /
gouv) → élément clé du verdict de difficulté (absent des allintitle bruts).
Données brutes : `data/seo-serp-compo.json`.

> RÈGLE : une SERP saturée par des OPA/géants (Amazon, Decathlon, Norauto en
> tête de façon écrasante) = difficile pour un nouveau blog ; une SERP de
> petits e-commerçants spécialisés ou de blogs = ouverte.

---

## Composition SERP par niche (top 8)

### peche-carpe
- canne carpe : pecheur.com, pacificpeche.com, decathlon.fr, cotesetlacs.fr,
  terreseteaux.fr, chronocarpe.com, hainaut-peche.com, idealo.fr
- moulinet carpe : pecheur.com, chronocarpe.com, fr.daiwacarp.com,
  pacificpeche.com, carpeconcept.com, decathlon.fr, terreseteaux.fr, pechepromo.fr
→ **SERP de niche pure** : sites de pêche spécialisés (pas de géant écrasant).
  Très ouverte pour un contenu de passionné. Confirmé "facile à attaquer".

### pieces-auto
- ampoule H7 LED : ledperf, next-tech-france, **norauto.fr**, france-xenon,
  **amazon.fr**, cnjy-led, mister-auto, carter-cash
- plaquettes frein : carter-cash, feuvert, **norauto.fr**, autodistribution,
  roady, **oscaro.com**, cowboy, ultraperformance
→ **SERP saturée par OPA/spécialistes auto** (Norauto, Oscaro, Feuvert, Roady).
  Difficile pour un blog éditorial pur ; ne percer qu'en ciblant des requêtes
  très spécifiques (réf précise, comparatif, "pour ma voiture X").

### solaire-nomade
- panneau solaire pliable : myshop-solaire, batterie-solarie, mon-fourgon.shop,
  decathlon, solaris-store, ase-energy, **ecoflow**, eza
- batterie LiFePO4 12V : redodopower, batteryempire, svb-marine, litime,
  **amazon.fr**, ipowerqueen, power-manutention, masolise
→ **SERP d'e-commerçants spécialisés** (pas de géant hors Decathlon/Ecoflow).
  Ouverte ; un blog expert (vanlife, off-grid) peut percer sur l'intention
  "comment choisir / monter son installation".

### sport-indoor
- rameur pliable : decathlon, carefitness, **amazon.fr**, skandika, idealo,
  coach-rameur.com (blog), fitnessboutique, machinemusculation.com (blog)
- vélo elliptique : carefitness, decathlon, salter, fitnessboutique,
  nordictrack, sport-passion, intersport, fitpark
→ **Mix commerçant + blogs** (coach-rameur, machinemusculation positionnés).
  SERP ouverte : les blogs ont déjà leur place → content marketing viable.

### sports-extremes
- canyoning : **wikipedia**, maisonducanyoning, adrenactive, annecycanyoning,
  tignes.net, ospeed, ariegepyrenees, vertical-aventure
- saut en parachute : funbooker, 4000m, vendee-evasion, verticaltair,
  sport-decouverte, accel-air, aair-parachutisme, abeilleparachutisme
→ **100 % prestataires locaux / OPA loisirs** + Wikipédia. Confirme : 0 produit
  Amazon, monétisation uniquement via partenariats prestataires directs.

### survivalisme
- kit survie : **info.gouv.fr**, **securite-civile.interieur.gouv.fr**,
  lyophilise.fr, oxsitis, amazon.fr, materiel-aventure, lyo-emergency, soldat.fr
- ration de survie : lyophilise.fr, amazon.fr, lyo-emergency, livingactive,
  medisafe, inuka, soldat.fr, mouton-resilient
→ Gouv.fr en tête (intention "que mettre dans un kit" = info officielle), mais
  lyophilise.fr / amazon / soldat.fr juste derrière = **intention achat
  accessible** pour un blog qui se positionne sur la partie "où acheter".

---

## Lecture difficulté (mise à jour du verdict §7)

| Niche | Type de SERP | Difficulté SEO | Recommandation |
|---|---|---|---|
| peche-carpe | Sites de niche | **Faible** | Attaquer en priorité #2 (facile + intention achat) |
| sport-indoor | Commerçants + blogs | **Faible/Moyenne** | Attaquer #1 (blogs déjà présents) |
| solaire-nomade | E-commerçants spécialisés | **Moyenne** | Contenu expert "comment monter" ; veille |
| survivalisme | Gouv + e-commerçants | **Moyenne** | Viser intention "où acheter", pas "que mettre" |
| pieces-auto | OPA auto (Norauto/Oscaro) | **Élevée** | Uniquement requêtes ultra-ciblées |
| sports-extremes | Prestataires | **Hors Amazon** | Partenariats prestataires directs seulement |

→ Le verdict §7 est **confirmé et affiné** : peche-carpe et sport-indoor sont
  les plus ouverts (SERP non saturée par géants) ; pieces-auto est la plus
  dure (OPA dominants) ; sports-extremes reste hors périmètre Amazon.

## Données RESTANTES manquantes (toujours bloquantes pour le modèle financier)
1. **AOV réel par niche** (panier moyen) — à estimer depuis Amazon Partenaires
   (panier moyen des catégories) ou à mesurer sur vos premières ventes.
2. **Taux de commission Amazon réel** par catégorie — dashboard Amazon
   Partenaires (si officialisé > 7/10/15%, l'utiliser ; sinon scénarios
   prudent/central/optimiste maintenus).
3. **Taux de conversion réel** du site (objectif 1-3 % neuf, à confirmer).
4. **Seeds survivalisme NA** chez Haloscan (sac 72h, lyophilisé 25 ans,
   filtre gravitaire, kit premier secours) — outil ne les indexe pas ;
   à compléter par recherche manuelle / Google Search Console.
