# Analyse SEO — Passe 6 : modèle financier consolidé (longue traîne mesurée)

Complète les passes 1-5. On mesure le **volume réel** des mots de longue traîne
(related_search + questions de la passe 4) via Haloscan `/keywords/overview`
(96 mots), puis on consolide seeds (passes 1-2) + longue traîne dans un modèle
financier unique pour l'objectif **1000 € net/mois**.

Données brutes : `data/seo-passe6.json` (volumes LT) +
`data/seo-passe6-modele.json` (modèle). Crédits Haloscan utilisés ~96
(`creditKeyword` restant ~9500).

> RÈGLES APPLIQUÉES : volume ≠ potentiel commercial ; CPC ≠ commission ;
> niche non rentable sans calculer sessions/conversions ; 3 scénarios
> commission 7/10/15 % (sauf officialisé) ; données manquantes signalées (NA).

---

## 1. Hypothèses du modèle (à valider par la mesure réelle)

| Paramètre | Valeur | Note |
|---|---|---|
| Conversion clic Amazon → achat | 1,5 % / 2 % / 3 % | prudent / central / optimiste (site neuf) |
| Part de voix trafic (CTR réel par page) | 12 % | positionnement longue traîne, pas toujours #1 |
| AOV (panier moyen produits) | 80 / 45 / 180 / 120 / 70 € | peche / pieces / solaire / sport-indoor / survie |
| Commission | 7 / 10 / 15 % | scénarios physiques imposés |
| Objectif net | 1000 €/mois | après retours/annulations + coûts directs, avant impôt |

⚠ AOV et conversion sont des **hypothèses**, pas des mesures. Elles changent
le classement. À réviser dès les premières ventes Amazon Partenaires.

---

## 2. Résultats par niche (seeds + longue traîne mesurés)

`Trafic/mois` = volume total du pool × 12 % (si TOUTES les pages sont
positionnées). `Pages req.` = pages nécessaires à trafic moyen pour couvrir
les sessions requises au scénario indiqué.

| Niche | Mots pool | Vol total/mois | Trafic/mois | Comm/scène (7/10/15%) | Sess req (P/C/O) | Pages req (C) | Niche seule suffit ? |
|---|---|---|---|---|---|---|---|
| **sport-indoor** | 28 | 36 917 | 4 430 | 8,4 / 12 / 18 € | 7 937 / **4 167** / 1 852 | **26** | **OUI (central+opt)** |
| **pieces-auto** | 28 | 53 933 | 6 472 | 3,15 / 4,5 / 6,75 € | 21 164 / 11 111 / 4 938 | 48 | OUI (opt seul) |
| **survivalisme** | 22 | 21 395 | 2 567 | 4,9 / 7 / 10,5 € | 13 605 / 7 143 / 3 205 | 61 | NON |
| **peche-carpe** | 27 | 8 397 | 1 008 | 5,6 / 8 / 12 € | 11 905 / 6 250 / 2 778 | 168 | NON |
| **solaire-nomade** | 29 | 3 767 | 452 | 12,6 / 18 / 27 € | 5 291 / 2 778 / 1 235 | 178 | NON |
| sports-extremes | — | (70k+ vol) | — | **0 €** (prestation) | — | — | hors Amazon |

---

## 3. Lectures (ce que le modèle dit vraiment)

### sport-indoor — la seule niche qui tient l'objectif seule
Avec AOV 120 € et des volumes décents (vélo elliptique 24 200, rameur pliable
736+…), **26 pages bien positionnées suffisent au scénario central** (4167
sessions/mois). C'est la plus court-termiste pour 1000 € net. Déjà 5 pages en
prod (tapis, rameur, haltères, vélo pliable, montre) → il faut ~21 pages de
longue traîne en plus (ex: rameur decathlon/intersport/sous-le-lit, vélo
elliptique domyos/darty/occasion, "rameur fait-il maigrir", etc.).

### pieces-auto — volume massif mais AOV faible
53 933 vol/mois de pool, mais AOV 45 € écrase la commission (4,5 €/vente).
Scénario central exige 11 111 sessions → 48 pages. Ne tient seule qu'en
optimiste (AOV/conv hauts). La SERP est saturée par Norauto/Oscaro (passe 3)
→ ne vaut le coup que sur les requêtes ultra-ciblées (réf voiture : "filtre
habitacle clio 4" KGR 0,14, "ampoule H7 homologué" KGR 0,08).

### survivalisme — volume ok, AOV bas, CPC nul
21 395 vol/mois mais AOV 70 € → 61 pages au central. Le trafic existe (kit
2200, ration 1333, + longue traîne "kit complet/decathlon/militaire"), mais il
faut beaucoup de pages pour 1000 € net. Compléter avec les questions NA
("quel kit acheter", "où acheter") qui convertissent mieux.

### peche-carpe — golden ratio mais volume trop faible
KGR d'or (moulinet 51, bas de ligne 2,6) mais seulement 8 397 vol/mois de pool
→ 168 pages au central pour 1000 € net. Très convertible (intention achat) MAIS
le trafic brute manque. Ne tient l'objectif qu'en cumulant avec une autre niche
ou en explosant la longue traîne éditoriale (étangs, saisons, montages).

### solaire-nomade — AOV roi, volume roi limitant
AOV 180 € donne la meilleure commission (18 €/vente), mais seulement 3 767
vol/mois de pool → 178 pages au central. Niche de passion à fort panier mais
trafic trop thin pour 1000 € net seule. Garder en veille / compléter GSC.

### sports-extremes — exclue du périmètre
0 produit Amazon. 70k+ vol mais monétisation = partenaires prestataires
directs (hors modèle). Ne compte pas pour l'objectif Amazon.

---

## 4. Verdict consolidé — comment atteindre 1000 € net/mois

Aucune niche ne tient l'objectif seule au **scénario central prudent** avec ses
seeds actuels. Stratégie réaliste (portefeuille) :

1. **sport-indoor en pilote de revenue** : ~26 pages → vise 1000 € net seul
   (central). C'est le levier #1. Produire la longue traîne rameur/vélo/abdos
   + questions "maigrir/ventre" (fort trafic informationnel convertible).
2. **survivalisme + peche-carpe en complément** : ~60-170 pages chacune, mais
   cumulées elles comblent le reste si sport-indoor stagne. Survivalisme
   mieux valué (moins de pages que peche pour même objectif).
3. **pieces-auto** : uniquement requêtes ultra-ciblées (KGR<1), pas de
   bataille frontale.
4. **solaire-nomade** : veille + GSC, trop thin seul.
5. **sports-extremes** : à part (prestataires).

→ **Objectif 1000 € net atteignable** si (a) sport-indoor monte à ~26 pages
positionnées ET (b) 1-2 niches complémentaires (survie/peche) ajoutent ~50-100
pages. Le goulot = la **production de contenu longue traîne**, pas le SEO
technique (SERP ouvertes confirmées passe 3).

---

## 5. Données manquantes (qui changeraient le verdict)

- **AOV réel par niche** (mesurer sur premières ventes Amazon Partenaires).
  C'est le paramètre le plus sensible : +50 % AOV ≈ -33 % pages requises.
- **Taux de conversion réel** du site (1,5-3 % supposé).
- **Taux de commission réel** par catégorie Amazon (si >10 % officialisé).
- **~38 mots en NA** chez Haloscan (questions surtout : "quel kit acheter",
  "rameur fait-il maigrir") — fort potentiel de conversion, à mesurer via GSC
  une fois en ligne (Haloscan ne les indexe pas).
- **Part de voix 12 %** = hypothèse ; un vrai positionnement top 3 la fait
  monter (=> moins de pages requises).

## 6. Prochaine étape concrète

Plan de rédaction longue traîne prioritisé (sport-indoor d'abord) :
générer les ~21 pages manquantes de sport-indoor depuis les mots mesurés
(KGR faibles : rameur decathlon 0,11, intersport 0,02, go sport 0,06 ; vélo
elliptique muscle 0,02, decathlon 2,47) + questions informationnelles. Puis
survie/peche. Les slugs et contenus existent déjà partiellement (passe 4).
