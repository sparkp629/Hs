# Analyse SEO des 6 niches nouvelles (Haloscan, 2026-07-28)

Source : API Haloscan (`/keywords/overview`), clé issue de `~/.claude.json` (MCP haloscan).
30 seeds (5/niche). Métriques : `volume` (recherches/mois, donnée SEO),
`allintitle_count` (pages ciblant le mot = densité SERP), `kgr` (Keyword Golden
Ratio : plus bas = opportunité), `cpc` (enrichissement ads), `competition` (ads 0-1).
Rapport brut : `data/seo-analysis.json`.

> RÈGLES APPLIQUÉES : volume ≠ potentiel commercial ; CPC élevé ≠ commission
> élevée ; une niche n'est pas "facile" sans analyser la composition SERP ; pas
> de verdict de rentabilité sans calculer sessions/conversions nécessaires ;
> scénarios commission 7/10/15 % (physique) ; données manquantes signalées.

---

## 1. Synthèse par niche (seeds échantillonnés)

| Niche | Vol total (seeds) | Vol moy/seed | Allintitle moy | KGR moy (seeds dispo) | CPC moy | Monétisation |
|---|---|---|---|---|---|---|
| peche-carpe | 2 057 | 411 | 7 130 | 2,6–12 (4 opp.) | 0,57 € | Produits Amazon (intention achat forte) |
| pieces-auto | 32 807 | 6 561 | 423 826 | 0,6 (ampoule) → 7 867 (plaquettes) | 0,72 € | Produits Amazon (gros volume, SERP dense) |
| solaire-nomade | 569 | 114 | 4 252 | 10–96 | 0,80 € | Produits Amazon (données incomplètes) |
| sport-indoor | 5 724 | 1 431 | 26 982 | 7–10 (rameur/montre) | 0,67 € | Produits Amazon (haltères volume ~nul) |
| sports-extremes | 71 640 | 14 328 | 138 840 | 1–10,5 | 0,92 € | **Prestations (0 produit Amazon)** |
| survivalisme | 3 743 | 1 248 | 17 165 | 1–15 | 0,25 € | Produits Amazon (CPC très bas) |

---

## 2. Lectures par niche

### peche-carpe — profil "Golden Ratio" (le plus sain)
Volumes modestes (94–880/seed) mais **KGR très bas** sur 4/5 seeds (moulinet 51,
bouillette 12, étang 3,2, bas de ligne 2,6). Allintitle faible (1 850–19 500).
→ Mots de niche avec peu de pages ciblées = positionnement réaliste pour un
nouveau site. Intention achat forte (canne, moulinet, montage). CPC 0,3–1,5 €.
⚠ Volume absolu faible → trafic limité ; compenser par une couverture large
(annuaires étangs, saisons, montages).

### pieces-auto — gros volume, SERP dense
Volumes énormes (ampoule H7 10 100, filtre 10 100, pare-chocs 7 071) MAIS
allintitle colossal (plaquettes 1 070 000, feux 562 000, filtre 292 000) =
concurrence éditoriale/fabricants très dense. KGR excellent sur ampoule H7
(0,61) mais désastreux sur plaquettes (7 867). CPC 0,5–1,3 €.
→ Opportunités ciblées (ampoule H7 LED homologuée, pare-chocs peints par
réf) plutôt que bataille frontale sur "plaquettes frein". Risque : pages
fabricants/OPA dominent les requêtes génériques.

### solaire-nomade — données incomplètes, volume faible
Volumes bas (59–260/seed). `kit solaire 200w` et `batterie LiFePO4 12V` sont
revenus **NA** (pas de métrique Haloscan) → à rejouer. KGR 10–96, CPC 0,4–1,15 €.
→ Niche d'intention achat réelle (vanlife, camping) mais volume faible et
données partielles : suspendre le verdict jusqu'à complément.

### sport-indoor — bon ratio, un trou
Volumes moyens (720–4 263). KGR faibles sur rameur (7) et montre (10).
**haltères ajustables : volume ~5** (mot trop générique ou mal mesuré) et
**vélo d'appartement : NA** → à rejouer. CPC 0,36–0,94 €.
→ rameur pliable, montre connectée sport, tapis = leviers sains. Haltères
sécuriser la requête ("haltères ajustables 20kg" plutôt que mot nu).

### sports-extremes — volume max, mais 0 commission Amazon
Volumes très élevés (canyoning 50 400, saut 20 200) et KGR très bas (1–10,5).
MAIS ce sont des **prestations** (saut, parapente, canyoning) = `service-non-amazon`
dans le registre → **aucune commission produit Amazon**. Concurrence ads faible
(0,1–0,44) = peu d'annonceurs = monétisation ads aussi limitée.
→ Ne pas confondre volume avec revenu : cette niche ne rapporte que via
partenariats prestataires directs (hors Amazon), à négocier à part.

### survivalisme — CPC quasi nul
Volumes moyens (ration 1 333, kit 2 200). KGR faibles (1–15). **CPC 0,24–0,26 €**
→ valeur pub très basse (peu d'annonceurs). `sac 72h` et `lyophilisé 25 ans`
sont revenus **NA** → à rejouer.
→ Monétisation principalement via commissions produits (filtres, rations,
kits), pas via ads. Volume décent mais faible valeur clic.

---

## 3. Modèle financier indicatif (hypothèses à valider)

Commission physique imposée : **3 scénarios 7% / 10% / 15%** (sauf officialisé).
Estimation illustrative (AOV hypothétique 60 €, taux de conversion 1,5 %,
CTR position #1 ~30 %) — **chiffres sensibles, à affiner par niche/AOV réel** :

| Niche | AOV hyp. | Comm/scène (7/10/15%) | Sessions/mois pour 100 € comm | 1 000 € net/mois ≈ ventes/mois |
|---|---|---|---|---|
| peche-carpe | 80 € | 5,6 / 8 / 12 € | 1 786 / 1 250 / 833 | 89 / 63 / 42 |
| pieces-auto | 45 € | 3,2 / 4,5 / 6,8 € | 3 125 / 2 222 / 1 471 | 156 / 111 / 74 |
| solaire-nomade | 180 € | 12,6 / 18 / 27 € | 794 / 556 / 370 | 40 / 28 / 19 |
| sport-indoor | 120 € | 8,4 / 12 / 18 € | 1 190 / 833 / 556 | 60 / 42 / 28 |
| sports-extremes | — | **0 € (prestation)** | — | via partenaires directs |
| survivalisme | 70 € | 4,9 / 7 / 10,5 € | 2 041 / 1 429 / 952 | 102 / 71 / 48 |

→ **solaire-nomade** et **sport-indoor** ont l'AOV le plus élevé (gros
équipements) → potentiel de commission/session supérieur malgré volume plus
faible. **peche-carpe** et **survivalisme** : volume faible + AOV modeste →
beaucoup de sessions pour 1 000 € net. **pieces-auto** : volume massif mais AOV
faible et SERP dense.

---

## 4. Verdict (non définitif — données partielles)

- **Les plus saines à attaquer en SEO pur** : peche-carpe (KGR d'or),
  sport-indoor (rameur/montre), survivalisme (KGR bas) — volumes modestes mais
  positionnement réaliste.
- **Potentiel commissionnel le plus élevé** : solaire-nomade & sport-indoor
  (AOV gros équipements), à confirmer volume.
- **Volume trompeur** : sports-extremes (0 commission Amazon) et pieces-auto
  (SERP saturée par fabricants).
- **À COMPLÉTER avant verdict définitif** : rejouer les seeds NA (solaire :
  kit 200w, batterie LiFePO4 ; sport-indoor : vélo d'appartement ; survivalisme
  : sac 72h, lyophilisé 25 ans) + élargir à 10–15 seeds/niche pour la longue
  traîne.

## 5. Données manquantes (qui changeraient le verdict)
1. Seeds `NA` chez solaire-nomade / sport-indoor / survivalisme (rejouer).
2. AOV réel par niche et taux de conversion réel (pour le modèle §3).
3. Composition SERP réelle (types de pages positionnées) — le `allintitle`
   seul ne dit pas si ce sont des fabricants, OPA ou blogs.
4. Taux de commission Amazon réel par catégorie (si officialisé > 7/10/15%).

---

## 6. ANNEXE — Passe 2 (2026-07-28, données fusionnées)

Rejoué les seeds `NA` de la passe 1 + ajout longue traîne (~6 seeds/niche).
Total : 63 seeds sur 6 niches. Détail complet : `data/seo-analysis-p2.json`.

Agrégats fusionnés (passe 1 + 2) :

| Niche | Seeds | Vol total | Vol moy | Allintitle moy | CPC moy | Comp moy | # opp (KGR<100 & vol≥100) |
|---|---|---|---|---|---|---|---|
| peche-carpe | 11 | 2 347 | 293 | 7 130 | 0,47 € | 0,75 | 4 |
| pieces-auto | 11 | 33 468 | 3 719 | 305 804 | 0,79 € | 0,81 | 4 |
| solaire-nomade | 9 | 712 | 89 | 4 636 | 0,71 € | 1,0 | 1 |
| sport-indoor | 11 | 32 496 | 3 611 | 22 203 | 0,62 € | 1,0 | 7 |
| sports-extremes | 11 | 72 962 | 7 296 | 95 145 | 1,02 € | 0,44 | 6 |
| survivalisme | 10 | 17 243 | 4 311 | 13 650 | 0,27 € | 1,0 | 3 |

Faits marquants passe 2 :
- **sport-indoor** se confirme comme la niche la plus dense en opportunités :
  le **vélo d'appartement pliable** (vol 450, KGR 0,64) et l'**vélo elliptique**
  (vol 24 200, KGR 1,24) sont d'excellents golden ratio, avec un AOV élevé
  (gros équipements) → meilleur potentiel commissionnel net.
- **survivalisme** : le vocabulaire précis ("sac 72h", "lyophilisé 25 ans",
  "filtre gravitaire", "kit premier secours") reste **NA chez Haloscan** →
  niche mal indexée par l'outil = SERP potentiellement plus ouverte, mais
  volume mesurable faible. La couverture de survie (couverture 13 500 vol, KGR
  0,49) confirme un socle. CPC toujours très bas (0,27 €) = monétisation ads
  faible, dépendante des commissions produits.
- **solaire-nomade** : volumes toujours faibles (89/seed) et plusieurs NA
  persistants → niche de passion à fort AOV mais trafic limité ; à confirmer
  via recherche complémentaire (Google Search Console à lancer).
- **sports-extremes** : confirmé volume massif + KGR bas, MAIS prestations
  (0 commission Amazon). Les opportunités listées (saut, parapente, canyoning,
  escalade) ne rapportent qu'en partenariat prestataire direct.

## 7. VERDICT ACTUALISÉ (3-6 niches prioritaires)

Ordre d'attaque recommandé (SEO pur + potentiel commissionnel) :
1. **sport-indoor** — densité d'opportunités (7 seeds KGR<100), AOV élevé,
   volumes décents. Meilleur ratio effort/commission.
2. **peche-carpe** — golden ratio sur 4 seeds, intention achat forte, concurrence
   SERP faible. Trafic modeste mais très convertible.
3. **survivalisme** — KGR bas, AOV produit correct, mais outil mal indexé
   (volume mesurable faible) et CPC quasi nul. À sécuriser via contenu longue
   traîne + GSC.
4. **pieces-auto** — volume énorme mais SERP saturée par fabricants/OPA ;
   attaquer uniquement les opportunités ciblées (ampoule H7, pare-chocs peints,
   feux anti-brouillard), pas la tête de pont.
5. **solaire-nomade** — fort AOV, mais volume faible + données incomplètes ;
   garder en veille, lancer GSC.
6. **sports-extremes** — exclue du périmètre Amazon (prestations) ; ne traiter
   que si partenariats prestataires négociés à part.

⚠ Tout verdict reste conditionné aux données manquantes §5 (AOV/conversion
réels, composition SERP, seeds NA résiduels). Le modèle financier §3 reste
indicatif (hypothèses AOV 60-180 €, conv 1,5 %).
