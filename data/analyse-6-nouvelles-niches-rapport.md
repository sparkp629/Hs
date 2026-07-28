# Analyse SEO des 6 nouvelles niches (novembre) — décision de garde

Date : 2026-07-28. Source : mesures Haloscan `/keywords/overview` (volume réel,
KGR = ratio volume / allintitle_count, concurrence). CPC non fourni par
l'endpoint → marqué « ND » (jamais assimilé à une commission). Données brutes :
`data/analyse-6-nouvelles-niches.json`.

## Rappel des règles appliquées (mémoire SEO)
- Volume ≠ potentiel commercial. KGR bas ≠ opportunity si AOV nul.
- CPC ≠ commission Amazon. On utilise 3 scénarii 7/10/15 % (produits physiques).
- Une niche YMYL santé = risque (qualifs Amazon + interdiction d'allégation).
- Garder seulement si : produit physique Amazon-friendly, KGR favorable sur
  au moins 1-2 seeds, AOV décent, urgence commerciale légitime, faible risque.

## Grille de décision (KGR : <1 or, 1-3 bon, 3-10 moyen, >10 dur)

### 1. Immunité — YMYL santé (ingestible)
| kw | vol | KGR | note |
|---|---|---|---|
| vitamine d3 | 2258 | 32.2 | dur |
| vitamine d3 k2 | 5100 | 1.26 | correct |
| zinc cure | 210 | ND | faible vol |
| complement immunite | 106 | ND | faible vol |
| ravintsara huile essentielle | 7400 | 0.66 | excellent (mais HE) |

Verdict : **ÉCARTÉE en site autonome.** Tout est ingestible/santé = YMYL.
L'utilisateur a explicitement dit « je préfère pas trop m'aventurer sur des
niches qui touchent à la santé ». Les gros volumes (d3, d3k2) sont saturés par
les labos/vitrinier. Seul angle viable = HE ravintsara (KGR 0.66) mais produit
accessoire. → Si ouverture : uniquement en cluster « bien-être hiver » sans
aucune allégation santé, jamais site autonome.

### 2. Dépression saisonnière / anti-blues — MATÉRIEL non-YMYL
| kw | vol | KGR | note |
|---|---|---|---|
| lampe luminotherapie | 100 | 5.04 | vol minuscule |
| couverture lestee | 2600 | 0.12 | **or** |
| omega 3 | 50400 | 65.9 | dur (ingestible) |
| vitamine b3 | 5400 | 0.89 | bon (ingestible) |
| luminotherapie saisonniere | ND | ND | NA |

Verdict : **GARDÉE (focus matériel).** Couverture lestée (KGR 0.12) et lampe
luminothérapie sont des produits physiques, non-ingestibles, Amazon-friendly,
faible risque. Écarter les compléments (oméga 3 / B3 = YMYL + saturé). Urgence
légitime : hiver, moral. AOV ~60-120 €.

### 3. Soins peau & cheveux — YMYL dermo
| kw | vol | KGR | note |
|---|---|---|---|
| creme ceramide visage | ND | ND | NA |
| serum hydratant visage | 223 | 3.61 | moyen |
| huile cheveux | 6750 | 9.45 | dur |
| bonnet soie cheveux | 2769 | 90.3 | saturé |
| complement pousse cheveux | 24 | 5.71 | vol nul |

Verdict : **ÉCARTÉE.** Cosmétiques = YMYL + marques établies (L'Oréal, etc.)
qui dominent. KGR défavorable sauf volumes ridicules. Pas viable sans budget
marque. Risque YMYL réel.

### 4. Cocooning — textile/déco non-santé
| kw | vol | KGR | note |
|---|---|---|---|
| plaid cocooning | 6000 | 0.23 | **or** |
| coussin decoratif | 20 | 85.5 | mort |
| bougie parfumee | 32 | 312 | mort |
| diffuseur huile essentielle | 1207 | 29.4 | dur |
| textile premier prix | ND | ND | NA |

Verdict : **GARDÉE (focus plaid).** « plaid cocooning » = volume décent +
KGR d'or, produit physique Amazon-classique, zéro YMYL, urgence hiver/cocon.
Écarter bougies/diffuseurs (saturés). AOV ~30-80 €, récurrence saisonnière.

### 5. Économies d'énergie — matériel domestique non-santé
| kw | vol | KGR | note |
|---|---|---|---|
| thermostat connecte | 1645 | 0.24 | **or** |
| prise connectee | 825 | 0.65 | bon |
| rideau thermique | 3115 | 0.34 | **or** |
| kit isolation fenetre | 50 | ND | faible vol |
| pompe a chaleur | 6700 | 4.51 | moyen |

Verdict : **GARDÉE (meilleure niche).** 3 seeds en KGR d'or, produits chers
(AOV ~80-200 €), urgence commerciale légitime (facture énergie réelle),
Amazon-friendly, zéro YMYL. Récurrence (renouvellement, cadeaux).

### 6. Sport indoor — DÉJÀ TRAITÉE
Déjà dans le portefeuille (26 pages, longue traîne faite). Non concernée.

## SYNTHÈSE — lesquelles garder
| Niche | Décision | Raison |
|---|---|---|
| Anti-blues (matériel) | **GARDER** | KGR or (couverture lestée), non-YMYL, accessible |
| Cocooning (plaid) | **GARDER** | KGR or (plaid), zéro risque, Amazon-friendly |
| Économies d'énergie | **GARDER** | 3 seeds KGR or, AOV élevé, urgence légale |
| Immunité | **ÉCARTER** (sauf cluster HE) | YMYL ingestible, saturée, refus utilisateur santé |
| Peau & cheveux | **ÉCARTER** | YMYL dermo, marques dominantes, KGR dur |
| Sport indoor | Déjà traitée | dans le portefeuille |

→ 3 nouvelles niches retenues : **anti-blues, cocooning, économies d'énergie**.
Les 2 écartées le sont pour risque YMYL + difficulté SERP, conformément à la
consigne utilisateur (pas d'aventure santé à risque) et aux règles SEO.

## Manquantes / à creuser (données NA)
- creme ceramide visage, textile premier prix, luminotherapie saisonniere,
  kit isolation fenetre : volume non mesuré par Haloscan → à re-tester ou
  reformuler (longue traîne) avant ouverture.
- CPC : non dispo via l'endpoint → ne pas utiliser pour le modèle financier.

## Prochaine étape (si accord)
Créer les 3 apps (apps/anti-blues, apps/cocooning, apps/economies-energie),
générer la longue traîne sur les seeds KGR favorables, brancher affiliate.
(NB : pages des 3 sites RESTANTS du portefeuille — pieces-auto, solaire-nomade,
sports-extremes — pas encore faites non plus ; à planifier.)
