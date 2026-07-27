# SPEC-NICHES — Spécifications de décision par niche

> Source autoritaire pour l'agent de construction (PROMPTS.md partie 2).
> Dérivé de `PROMPTS.md` MODULE 2 → TABLE P, TABLE A/B/D, et de `data/classement-final.md`.
> L'agent n'invente ni ne réordonne ces règles. Chaque niche = un mécanisme de décision
> (entrées utilisateur → indicateur normalisé → statut machine-lisible), avec exceptions
> non négociables. Aucun chiffre ici n'est une hypothèse : les valeurs chiffrées vivent dans
> `data/affiliate-programs.json` et respectent le contrat §5 (provenance/source/verifiedAt).

## 0. Résolution projet → DA (TABLE P, verrouillée)

| Projet | Famille DA | Accent verrouillé | Archétype | Récurrence | Placeholder recherche |
|---|---|---|---|---|---|
| ANIMALERIE | 3 — Eau/marin | `#E0B33C` | C — catalogue gear + consommables | Forte | `Filtre externe 300 L, chauffage 100 W, substrat…` |
| SOLAIRE | 5 — Pierre/construction | `#1E4FD8` | A — guides + comparatifs | Nulle | `Kit 200 W, régulateur MPPT, batterie LiFePO4…` |
| AUTO | 1 — Métal/forge | `#B7472A` | A — how-to + prix | Moyenne | `Plaquettes Clio 4, réglage phare, prix pare-choc…` |
| EXTREME | 8 — Corps/sport | `#2FB6A8` | B — annuaire activité × géo | Nulle | `Canyoning Hérault, saut à l'élastique, parapente biplace…` |
| PECHE | 3 — Eau/marin | `#3E7F6B` | B+C — annuaire étangs + gear | Moyenne | `Étang carpe no-kill, canne 3 lbs, bouillette…` |
| SURVIE | 6 — Feu/cuisson | `#D8A62C` | A+C — guides + gear | Moyenne | `Lyophilisé 25 ans, filtre à eau, sac 72 h…` |

Règle d'unicité : deux projets partagent la famille 3 (ANIMALERIE, PECHE) ; seul l'accent
verrouillé les différencie. Toute modification de TABLE P créant un doublon de palette → HALT.

## 1. Archétypes — ce qu'ils changent (MODULE 2 §0)

| Archétype | Objet principal | Tri par défaut | Densité | Composants activés |
|---|---|---|---|---|
| A guides/comparatifs | l'article | pertinence éditoriale | basse (mesure 66ch) | C1 C2 C3 C5 C6 C7 C8 C9 |
| B annuaire | le lieu / la session | proximité, puis note | haute (grille dense) | C1 C2 C3 C4 C5 C7 C8 C9 |
| C catalogue gear | le produit | pertinence, puis prix | moyenne | tous (C1–C9) |

Un composant non activé pour l'archétype n'est pas écrit, même en version simplifiée.

## 2. Mécanismes de décision par niche

Chaque entrée utilisateur est une **variable de décision** (jamais un attribut BDD brut).
L'indicateur normalisé est le score/résultat comparé ; il porte `critical: true` au contrat §5
(valeur manquante ⇒ option exclue, non affichée).

### 2.1 ANIMALERIE (aquariophilie + reptiles) — archétype C
- Entrées : `Volume du bac` (L), `Type d'habitant` (poisson / crustacé / plante / reptile), `Budget` (€).
- Indicateur normalisé : **adéquation volume ↔ habitant ↔ charge filtration** (ex. débit du
  filtre en multiples du volume / h). Sortie en L/h et en « fois le volume / h ».
- Tri : pertinence (besoin) → prix.
- Récurrence : **Forte** (consommables : nourriture, tests, substrat, électricité, pièces usure).
  Revenu complémentaire modélisable sur 12 mois (achats multi-bacs, multi-animaux).
- Exceptions non négociables :
  - Avertissement sécurité électrique (chauffage/filtre immergé 230V) affiché **avant** le prix.
  - Pour les reptiles : signaler la réglementation espèce CITES/annexe avant toute recommandation d'achat.
  - Statut d'homologation matériel (CE) affiché pour les appareils chauffants/filtrants.

### 2.2 SOLAIRE (entrée : solaire nomade) — archétype A
- Entrées : `Usage` (van / chalet / secours), `Puissance` (W), `Budget` (€).
- Indicateur normalisé : **% des besoins couverts** = (capacité batterie Wh × autonomie cible) /
  (consommation quotidienne estimée Wh). Sortie en % et en « heures d'autonomie ».
- Tri : pertinence → prix.
- Récurrence : **Nulle** (panier élevé, peu de conversions nécessaires — point fort pour 1000 €).
- Exceptions non négociables :
  - Avertissement sécurité (LiFePO4 : surcharge/ court-circuit) avant le prix.
  - Calcul de dimensionnement avec marge de sécurité explicite (MODULE 1 configurateur).
  - Pas de promesse de « rentabilité » sans calcul de coût complet affiché.

### 2.3 AUTO (pièces + entretien) — archétype A
- Entrées : `Modèle du véhicule`, `Type d'intervention` (freinage / éclairage / carrosserie / entretien), `Niveau requis` ( débutant / confirmé).
- Indicateur normalisé : **compatibilité pièce ↔ modèle/finition/année**. Statut machine-lisible
  obligatoire (`adapté` / `sous-dimensionné` / `compatible sous conditions` / `indisponible`).
- Tri : pertinence (modèle) → prix.
- Récurrence : **Moyenne** (pièces d'usure : plaquettes, filtres, ampoules).
- Exceptions non négociables :
  - Pour l'éclairage/ freinage : avertissement « contrôle après montage » et conformité
    homologation (pour les feux, marquage E obligatoire) avant le prix.
  - Le diagnostic ne pousse un produit que si la cause probable est le produit (sinon guide seul).

### 2.4 EXTREME (sports extrêmes) — archétype B
- Entrées : `Département`, `Activité` (parachute / parapente / canyoning / élastic / hélico), `Âge minimum`.
- Indicateur normalisé : **proximité** (distance du département) puis **note prestation**.
- Tri : Le plus proche → Le mieux noté.
- Récurrence : **Nulle** (expérience ponctuelle 150–300 €).
- Exceptions non négociables :
  - Restrictions d'âge et de poids affichées **avant** le prix (obligatoire, non négociable).
  - Avertissement sécurité / encadrement diplômé BPJEPS pour les activités à risque.
  - Distinction claire disponibilité confirmée vs indicative (C4 annuaire).

### 2.5 PECHE (carpe : guides + annuaire) — archétype B+C
- Entrées : `Département`, `Type de plan d'eau` (étang / rivière / lac), `Réglementation` (no-kill / carnassier / nuit autorisée).
- Indicateur normalisé : **adéquation matériel ↔ distance de lancer ↔ type d'étang**.
- Tri : pertinence → prix (catalogue) ; proximité (annuaire étangs).
- Récurrence : **Moyenne** (consommables : bouillette, bas de ligne, hameçons).
- Exceptions non négociables :
  - Saisonnalité factuelle (ouverture/fermeture pêche) en encadré pédagogique, **aucun** décompte.
  - Carte étangs : disponibilité confirmée vs indicative (jamais de dispo inventée).

### 2.6 SURVIE (guides + gear) — archétype A+C
- Entrées : `Durée d'autonomie` (h/j), `Poids` (kg), `Budget` (€).
- Indicateur normalisé : **autonomie couverte** = (kcal/ jour stock) / (besoin journalier) et
  (eau filtrée / jour) / besoin.
- Tri : pertinence → prix.
- Récurrence : **Moyenne** (consommables : lyophilisé, filtres, piles).
- Exceptions non négociables :
  - Avertissement : le matériel ne remplace pas une formation (premiers secours, survie réelle).
  - Durée de conservation affichée comme mesurée (ex. « 25 ans » uniquement si source constructeur).

## 3. Contrat de données (bloquant, partie 2 §5)

Pour chaque valeur numérique affichée (débit, Wh, prix, note, distance, durée…) :
- `value` + `unit` ;
- `provenance` : `mesuré` | `constructeur` | `estimé` | `manquant` ;
- `source` (URL ou `ref:...`) ;
- `verifiedAt` (YYYY-MM-DD).

Valeur `manquant` ⇒ affichée comme manquante, jamais interpolée. Valeur `estimé` ⇒ visuellement
distincte de `mesuré`. Champ critique `manquant` ⇒ option exclue (non publiable). Date `verifiedAt`
antérieure à la fenêtre de fraîcheur configurée ⇒ bloque la production.

Implémenté dans `@hs/data` (`validateContract`, `checkFreshness`).

## 4. Urgence & prix (MODULE 1 §C6, partie 2 §6)
- **NO_API par défaut** (`config/monetisation.json → amazon_api:false`) : aucun prix affiché,
  CTA « Voir le prix sur Amazon ». L'agent ne bascule pas seul en mode API.
- Urgence licite uniquement si `data/urgency-events.json` contient `end_at` ISO + `source_url`
  + `verified_at`. Toute entrée périmée disparaît (jamais prolongée automatiquement).
- Interdictions bloquantes : compte à rebours sans date réelle, « plus que N en stock » sans API
  stock, preuve sociale non mesurée, prix barré sans référence réelle, refus culpabilisant,
  précochage d'options.

## 5. Pilotage
- Pilote recommandé (classement-final.md) : **ANIMALERIE/aquariophilie** — rankabilité la plus
  rapide pour un domaine neuf, récurrence forte.
- Une page à la fois en production (partie 2 §8). Première page d'une niche jamais publiée et
  première page d'un type jamais implémenté ⇒ **validation humaine explicite** requise.
- Rollback immédiat si : erreur serveur, lien marchand cassé, avertissement de sécurité absent,
  ou donnée affichée sans provenance.
