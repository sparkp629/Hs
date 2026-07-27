#!/usr/bin/env python3
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SEED = {
"pieces-auto": {
"plaquettes-freins-compatibilite.md": """---
title: "Plaquettes de frein : compatibilité par modèle et niveau"
description: "Comment choisir ses plaquettes de frein selon le modèle, la finition et l'année, et les vérifier après montage."
cluster: "Freinage auto"
updated: "2026-07-27"
---

Les plaquettes de frein s'usent et se remplacent. La bonne pièce dépend de **votre modèle exact**, pas d'une référence générique.

## 1. Compatibilité

- Identifiez **modèle + finition + année** (plaquette avant/arrière différente).
- Vérifiez la **homologation** : pour les feux comme pour le freinage, la conformité compte.
- Une plaquette « sous-dimensionnée » n'est pas recommandée.

## 2. Statut de compatibilité

| Cas | Statut |
|---|---|
| Référence correspondant au modèle | adapté |
| Référence proche, finition différente | compatible sous conditions |
| Référence inconnue / pas de source | indisponible |

## 3. Après montage

Contrôle obligatoire : rodage, absence de bruit, efficacité progressive. Le diagnostic ne pousse une pièce que si la cause est bien le freinage.

> Placeholders : références par modèle → `provenance` + `verifiedAt` ([[DONNÉE: plaquettes Clio 4 2019 ref X]]).
""",
"ampoule-phare-homologation.md": """---
title: "Changer une ampoule : réglage phare et homologation"
description: "Remplacer une ampoule de phare selon le modèle, vérifier le faisceau et la conformité (marquage E)."
cluster: "Éclairage auto"
updated: "2026-07-27"
---

Le remplacement d'ampoule semble simple, mais la conformité détermine la sécurité et le contrôle technique.

## 1. Choisir l'ampoule

- Type (H7, H4, LED selon ancienneté) défini par le modèle.
- **Marquage E** obligatoire pour la route (feu homologué).

## 2. Réglage après changement

Un phare mal réglé éblouit : contrôle du faisceau requis après montage.

## 3. Sécurité

Ampoule + phare : avertissement « contrôle après montage » et conformité d'homologation affichés avant le prix (SPEC-NICHES §2.3).

> Placeholders : références ampoule par modèle → `provenance` + `verifiedAt` ([[DONNÉE: ampoule H7 modèle X]]).
""",
"pare-chocs-entretien.md": """---
title: "Pare-chocs et carrosserie : prix et pièces d'usure"
description: "Comprendre le remplacement de pare-chocs et les pièces d'usure courantes (filtres, ampoules) pour entretenir son véhicule."
cluster: "Carrosserie & entretien"
updated: "2026-07-27"
---

La carrosserie et l'entretien courant sont le cœur de la récurrence auto (plaquettes, filtres, ampoules).

## 1. Pare-chocs

Prix très variable selon finition (peint vs brut). Vérifiez la compatibilité au modèle avant achat.

## 2. Pièces d'usure

- **Filtres** (huile, air, habitacle) : à intervalles réguliers.
- **Plaquettes / ampoules** : à surveiller.

## 3. Récurrence

Une fois le véhicule équipé, les pièces d'usure génèrent un complément récurrent (conforme à la note « Moyenne » de SPEC-NICHES).

> Placeholders : prix par référence → `provenance` + `verifiedAt` ([[DONNÉE: pare-chocs Clio 4 prix]]).
""",
},
"sports-extremes": {
"saut-parachute-reservation.md": """---
title: "Saut en parachute : réserver par département et limites"
description: "Comment réserver un saut en parachute selon le département, l'âge minimum, le poids et les conditions encadrées."
cluster: "Parachutisme"
updated: "2026-07-27"
---

Le saut en parachute se réserve, il ne s'achète pas en produit. Les critères sont humains et réglementaires.

## 1. Avant le prix : les limites

- **Âge minimum** : généralement 15–18 ans selon structure (affiché avant le prix, non négociable).
- **Poids maximum** : encadrement et sécurité.
- **Restrictions médicales** : à déclarer.

## 2. Choix par département

Proximité puis note de la structure. Une disponibilité « confirmée » diffère d'une disponibilité « indicative ».

## 3. Encadrement

Structure diplômée (BPJEPS) obligatoire pour les activités à risque. Vérifiez avant toute réservation.

> Placeholders : structures par département → `provenance` + `verifiedAt` ([[DONNÉE: structure 34 dispo]], [[DONNÉE: âge min structure X]]).
""",
"canyoning-encadrement.md": """---
title: "Canyoning : activité, département et encadrement"
description: "Comprendre le canyoning : niveaux, départements propices, et l'importance d'un encadrement diplômé."
cluster: "Canyoning"
updated: "2026-07-27"
---

Le canyoning combine nage, saut et descente de rappel. Activité à encadrement obligatoire.

## 1. Niveaux

Initiation (famille) à engagement sportif. Le bon niveau évite les accidents.

## 2. Département

Hérault, Ariège, Pyrénées… selon proximité et période (débit d'eau).

## 3. Sécurité

Encadrement diplômé BPJEPS, matériel vérifié. Avertissement de sécurité affiché avant le prix.

> Placeholders : sites par département → `provenance` + `verifiedAt` ([[DONNÉE: canyon 34 dispo]]).
""",
"parapente-biplace-decouverte.md": """---
title: "Parapente biplace : découvrir en vol accompagné"
description: "Réserver un vol en parapente biplace : département, conditions, et rôle du pilote diplômé."
cluster: "Parapente"
updated: "2026-07-27"
---

Le parapente biplace fait découvrir le vol sans brevet. Le pilote est responsable.

## 1. Réserver

Proximité (département) puis note de l'école. Conditions météo déterminantes.

## 2. Encadrement

Pilote biplace diplômé obligatoire. Vérifiez avant paiement.

## 3. Limites

Âge et poids affichés avant le prix (non négociable, SPEC-NICHES §2.4).

> Placeholders : écoles par département → `provenance` + `verifiedAt` ([[DONNÉE: école 34 dispo]]).
""",
},
"survivalisme": {
"lyophilise-25-ans.md": """---
title: "Lyophilisé 25 ans : comprendre la conservation"
description: "Pourquoi certains lyophilisés annoncent 25 ans, et ce que la source constructeur permet d'afficher comme mesuré."
cluster: "Alimentation longue conservation"
updated: "2026-07-27"
---

Le lyophilisé de survie affiche souvent 25 ans de conservation. Cette durée n'est valable que si source constructeur.

## 1. Durée mesurée vs estimée

- **Mesuré** : source constructeur, affiché tel quel.
- **Estimé** : visuellement distinct, jamais présenté comme factuel.

## 2. Autonomie couverte

L'autonomie = (kcal/jour stock) / besoin. Un sac de 72 h couvre quelques jours, pas des semaines.

## 3. Avertissement

Le matériel ne remplace pas une formation (premiers secours). Durée affichée = mesurée, sinon placeholder.

> Placeholders : durée par produit → `provenance` + `verifiedAt` ([[DONNÉE: lyophilisé X 25 ans source]]).
""",
"filtre-eau-survie.md": """---
title: "Filtre à eau de survie : autonomie et usage"
description: "Choisir un filtre à eau de survie : débit, volume filtré et limites (pas un traitement chimique complet)."
cluster: "Eau & survie"
updated: "2026-07-27"
---

Le filtre à eau traite les particules et nombreux pathogènes. Il ne remplace pas une désinfection chimique systématique.

## 1. Critères

- **Volume filtré total** (ex. 1000–4000 L selon modèle).
- **Débit** (L/min) : vitesse d'usage.
- **Pore** (µm) : taille filtrée.

## 2. Autonomie

Eau filtrée / jour ÷ besoin. Un filtre seul ne couvre pas une longue autonomie sans rechange.

## 3. Avertissement

Matériel ≠ formation. Ne remplace pas les premiers secours.

> Placeholders : volume/débit par modèle → `provenance` + `verifiedAt` ([[DONNÉE: filtre X volume L]], [[DONNÉE: débit modèle Y]]).
""",
"sac-urgence-72h.md": """---
title: "Sac d'urgence 72h : que mettre dedans"
description: "Composer un sac d'urgence 72h : eau, nourriture, chaleur, lumière et documents, sans surcharger."
cluster: "Préparation"
updated: "2026-07-27"
---

Un sac 72h vise l'autonomie courte après un aléa. Il ne prétend pas à la survie longue.

## 1. Les bases

- Eau : 3 L/jour/personne (min).
- Nourriture : lyophilisé, barres.
- Chaleur : couverture de survie, vêtements.
- Lumière : lampe, piles.

## 2. Poids

Un sac trop lourd n'est pas emporté. Visez le ratio besoin/poids.

## 3. Avertissement

Le matériel ne remplace pas une formation. Durée affichée = mesurée.

> Placeholders : contenance/poids par modèle → `provenance` + `verifiedAt` ([[DONNÉE: sac X poids kg]]).
""",
},
"solaire-nomade": {
"kit-solaire-200w.md": """---
title: "Dimensionner un kit solaire nomade 200 W"
description: "Choisir un kit solaire nomade : régulateur MPPT, batterie LiFePO4 et calcul d'autonomie."
cluster: "Solaire nomade"
updated: "2026-07-27"
---

Le solaire nomade alimente van, chalet ou secours. Le dimensionnement évite les panneaux sous-dimensionnés.

## 1. Calcul d'autonomie

% besoins couverts = (capacité batterie Wh × autonomie cible) / consommation quotidienne Wh.

## 2. Composants

- **Panneau** : 100–200 W selon usage.
- **Régulateur MPPT** : meilleur rendement que PWM.
- **Batterie LiFePO4** : sûre, cycles nombreux.

## 3. Sécurité

LiFePO4 : risque surcharge/court-circuit → avertissement avant le prix. Dimensionnement avec marge de sécurité.

> Placeholders : Wh par modèle → `provenance` + `verifiedAt` ([[DONNÉE: batterie X Wh]], [[DONNÉE: panneau Y W]]).
""",
"mppt-vs-pwm.md": """---
title: "Régulateur MPPT vs PWM : lequel choisir"
description: "Comprendre la différence MPPT / PWM pour un kit solaire nomade et quel rendement attendre."
cluster: "Solaire nomade"
updated: "2026-07-27"
---

Le régulateur gère le flux panneau→batterie. MPPT et PWM ne sont pas équivalents.

## 1. MPPT

Rendement ~95–98 %. Meilleur pour panneaux de puissance et batteries 12/24V.

## 2. PWM

Plus simple, moins cher, rendement plus bas. Convenable en petit kit.

## 3. Choix

Selon budget et perte acceptée. Pas de promesse de « rentabilité » sans coût complet affiché.

> Placeholders : rendement par modèle → `provenance` + `verifiedAt` ([[DONNÉE: MPPT X rendement %]]).
""",
"batterie-lifepo4.md": """---
title: "Batterie LiFePO4 : sécurité et cycles"
description: "Comprendre la batterie LiFePO4 pour solaire nomade : cycles, sécurité et entretien."
cluster: "Solaire nomade"
updated: "2026-07-27"
---

La LiFePO4 domine le solaire nomade : cycles nombreux, sûre chimiquement.

## 1. Cycles

2000–4000 cycles selon usage (bien plus que plomb).

## 2. Sécurité

Surchauffe/court-circuit : avertissement avant le prix. BMS intégré recommandé.

## 3. Entretien

Pas d'entretien lourd, mais protection contre décharge profonde.

> Placeholders : cycles par modèle → `provenance` + `verifiedAt` ([[DONNÉE: LiFePO4 X cycles]]).
""",
},
}

for app, files in SEED.items():
    d = os.path.join(ROOT, "apps", app, "content")
    os.makedirs(d, exist_ok=True)
    for name, content in files.items():
        with open(os.path.join(d, name), "w", encoding="utf-8") as fh:
            fh.write(content)
    print(f"{app}: {len(files)} articles seed écrits")
print("DONE")
