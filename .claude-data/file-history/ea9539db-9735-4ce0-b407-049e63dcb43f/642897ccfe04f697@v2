# Classement final — 12 niches analysées (Haloscan, 2026-07-23)

> Objectif : portefeuille SEO d'affiliation, **1000 €/mois** puis scaler.
> Méthode : head competition + longue traîne (KGR/allintitle/competition) + intention.
> Crédits consommés : ~55 / 9 992 creditKeyword. Détail par niche dans `data/keywords/*.json`.

## Verdict global : QUALITÉ > QUANTITÉ
Sur 12 niches testées, **~6 méritent un site**, pas 10-20. La donnée est sans appel : la majorité du périmètre initial est soit verrouillée par des géants, soit sans demande commerciale réelle.

## 🟢 À CONSTRUIRE (classées par priorité)

| # | Niche | Modèle | Rankabilité | Marge | Pourquoi |
|---|-------|--------|-------------|-------|----------|
| 1 | **Animalerie** (aquariophilie + reptiles) | Contenu how-to/setup + gear + consommables récurrents | Forte | Moyenne+récurrente | Seule niche à concurrence MODÉRÉE. Meilleur couple rank×récurrence. Démarrage le plus rapide. |
| 2 | **Panneaux solaires** (entrée : solaire nomade) | Guides d'achat + comparatifs kits, puis lead-gen résidentiel | Moyenne | TRÈS FORTE (CPC 3.65€) | Meilleure marge. Synergie survivalisme/camping-car (cluster autonomie). |
| 3 | **Pièces auto** (entretien how-to/prix) | Contenu how-to/prix + affiliation produits + lead garages | Forte | Moyenne | Longue traîne massive à KGR ~0 (réglage phare, prix pare-choc). |
| 4 | **Sports extrêmes** (directory activité×géo) | Annuaire réservation + guides prix/âge | Moyenne | Bonne (expériences 150-300€) | Vrai volume géo + monétisable (vs rando verrouillée). |
| 5 | **Pêche** (carpe : guides + annuaire étangs) | Comparatifs gear + directory étangs | Forte | Faible-moyenne | Volume/patience. Idéal contenu LLM de masse. |
| 6 | **Survivalisme** (guides + gear/lyophilisé) | Contenu prepping + affiliation | Moyenne-forte | Moyenne | Head presque rankable (KGR 0.87). Marché de taille moyenne. |

## 🟡 Conditionnel / fold-in
- **Camping-car** : demande fragmentée/locale. Fold-in « pièces/entretien camping-car » dans le site AUTO + éventuel volet van-life DIY basse priorité.

## ❌ ÉCARTÉES (raison data)
- **Moto** : pièces trop fragmentées (volume nul) + accessoires locaux → fold-in auto.
- **Randonnée/plongée** : annuaire verrouillé par Visorando + Decathlon, faible monétisation.
- **Trottinettes** : retail-locked (Decathlon 150) + pièces à volume nul.
- **Compléments vegan/halal** : halal = zéro demande commerciale (que du religieux/info) ; vegan = YMYL + Decathlon 201.
- **Soin barbe** : hyper-concurrentiel (Aroma-Zone 132), tendance en déclin.

## Enseignements transversaux
1. **Le transactionnel générique est toujours verrouillé** par les géants → viser le how-to/prix/comparatif de longue traîne.
2. **« Pièces détachées = inefficience » ne marche que pour l'auto** (parc mature + requêtes à vrai volume). Ailleurs : fragmenté ou retail-locked.
3. **L'archétype annuaire n'est exploitable que sur un segment orphelin** (étangs carpe, sports extrêmes géo) — pas contre un incumbent (Visorando, park4night).
4. **Intention locale (`si_local`)** = mauvais signal pour de l'affiliation nationale (moto, camping-car accessoires).
5. **Cluster de synergie** : solaire nomade + survivalisme + camping-car partagent un socle « autonomie/outdoor ».

## Chemin recommandé vers 1000 €/mois
1. **1 site pilote pour prouver la chaîne** (recherche → contenu LLM → déploiement Vercel → indexation → 1er €) : **Animalerie/aquariophilie** (ranking le plus rapide pour un domaine neuf).
2. **2e site à forte marge** : **Solaire nomade** une fois la chaîne validée.
3. Puis dérouler auto, sports extrêmes, pêche selon les résultats.
4. **Cible réaliste** : 3-5 sites sur 6-12 mois, pas 10-20. Concentrer l'effort éditorial LLM là où la donnée montre un boulevard.

## Prochaines étapes techniques (rappel gaps arborescence)
- Décider topologie : 1 app Next par site sous `/apps/` partageant `packages/`.
- Compléter `data/affiliate-programs.json` par niche (commission/panier/tracking).
- Pages légales obligatoires (mentions, RGPD, disclosure affiliation).
- Config déploiement Vercel (token) + mesure (GSC/analytics).
