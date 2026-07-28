# Analyse SEO — Passe 4 : longue traîne & survivalisme (Haloscan, 2026-07-28)

Complément aux `seo-analysis-report.md` (§6) et `seo-analysis-serp-report.md`.
Source : API Haloscan `/keywords/overview` avec `related_search` +
`related_question`. Données brutes : `data/seo-passe4.json`. Crédits utilisés :
~180/9958 (`creditKeyword` restant ~9640).

---

## 1. Survivalisme — seeds NA toujours non indexés

Haloscan n'indexe quasiment pas le vocabulaire de survie précis. Variantes
testées pour les 4 seeds NA de la passe 1 :

| Seed d'origine | Variantes testées | Résultat |
|---|---|---|
| sac d'urgence 72h | kit survie 72h, sac survie 72h, sac crise 72h, bagage survie 3j | **kit survie 72h = 170 vol** (kgr NA) |
| lyophilisé 25 ans | lyophilisé militaire 25 ans, ration lyophilisée longue conservation, lyophilisé secours 25 ans | **tous NA** |
| filtre eau gravitaire | filtre eau survie gravitaire, filtre eau camping gravitaire, filtre eau potable gravitaire | **tous NA** |
| kit premier secours survie | kit premier secours complet, trousse secours survie, kit soin survie | **tous NA** |

→ Lecture : ces requêtes sont soit à volume quasi nul, soit mal couvertes par
l'outil. Deux conséquences opposées :
- **Opportunité** : si volume réellement faible ET contenu rare → SERP ouverte,
  un article expert peut se positionner facilement (peu de concurrence).
- **Risque** : si volume quasi nul, l'effort de contenu n'est pas rentabilisé
  en trafic. À confirmer via Google Search Console une fois le site en ligne.
→ La niche survie reste **à traiter prudemment** : se concentrer sur les seeds
qui marchent (kit survie 2200, ration 1333, couverture 13500) + la longue
traîne ci-dessous, et laisser les "sac 72h / lyophilisé 25 ans" en contenu
éditorial sans attendre de trafic massif.

## 2. Plan éditorial — longue traîne par niche

Mots-clés associés (related_search) et questions (related_question)
récupérés sur seeds forts. Base de plan de contenu SEO.

### peche-carpe (seeds : canne carpe, etang carpe)
- Related : canne carpe coup, canne carpe au coup, canne carpe decathlon,
  ensemble canne carpe, canne à carpe haut de gamme, canne carpe daiwa
- Questions : Quelle taille de canne à carpe ? / Quelle canne pour lancer loin ?
  / Comment et avec quoi pêcher la carpe ? / Comment avoir une carpe ?

### pieces-auto (seeds : ampoule H7 LED, filtre habitacle)
- Related : ampoule h7 led homologué, ampoule h7 xenon, ampoule led h7
  homologué, ampoule h7 led norauto, ampoule h7 led ultra puissante
- Questions : Quelles sont les meilleures ampoules H7 ? / Quel éclairage pour
  voiture ? / Comment brancher une LED ? / Quelle ampoule H7 LED choisir ?

### solaire-nomade (seeds : panneau pliable, batterie LiFePO4)
- Related : panneau solaire pliable 400w/200w/100w/300w, panneau portable 220v,
  panneau solaire souple
- Questions : Quel panneau portable choisir ? / Quels meilleurs panneaux
  souples ? / Efficacité panneau transparent ?

### sport-indoor (seeds : rameur pliable, vélo elliptique)
- Related : rameur pliable decathlon/intersport/petit espace/sous le lit/pas cher
- Questions : Est-ce que le rameur fait maigrir / perdre du ventre ? / Quel
  rameur pliable choisir ? / Appareil de musculation le plus complet ?

### sports-extremes (seeds : canyoning, saut parachute) — prestations
- Related : canyoning pyrénées/corse/ardèche/martinique/auvergne/guadeloupe
- Questions : Où faire du canyoning en France ? / Quelles chaussures ? / Quel
  âge ? / Où faire du canyoning en Guadeloupe ?
- → Contenu = guides géolocalisés (local SEO) + partenariats prestataires.
  0 produit Amazon, monétisation hors Amazon.

### survivalisme (seeds : kit survie, ration de survie)
- Related : meilleur kit de survie complet, kit survie decathlon, kit survie
  catastrophe, kit de survie complet, kit survie guerre civile
- Questions : Quel meilleur kit de survie ? / Quel sac à dos survie ? / Quel
  kit acheter ? / Où acheter un kit de survie ?

---

## 3. Synthèse actionnable (plan de contenu priorisé)

Ordre de production de contenu suggéré (volonté de trafic × facilité SERP) :
1. **sport-indoor** : rameur pliable + vélo elliptique (KGR ~1-7, AOV élevé,
   questions "maigrir/ventre" = fort trafic informationnel convertible).
2. **peche-carpe** : canne/moulinet/étang (SERP de niche, KGR d'or, intention
   achat).
3. **survivalisme** : kit/ration survie + longue traîne "quel kit acheter" (KGR
   bas, mais CPC quasi nul → dépendant commissions produits).
4. **solaire-nomade** : panneaux pliables + batteries (AOV élevé, SERP
   d'e-commerçants spécialisés ouverte).
5. **pieces-auto** : uniquement req ciblées (ampoule H7, filtre habitacle) —
   SERP saturée par OPA.
6. **sports-extremes** : guides géolocalisés + prestataires (hors Amazon).

## 4. Données RESTANTES manquantes (idempotent avec §7 du rapport principal)
- AOV réel par niche (Amazon Partenaires / premières ventes).
- Taux de commission Amazon réel par catégorie (dashboard Partenaires).
- Taux de conversion réel du site.
- Seeds survivalisme NA : confirmer volume réel via GSC une fois en ligne.
