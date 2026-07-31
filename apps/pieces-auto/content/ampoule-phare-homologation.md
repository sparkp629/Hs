---
title: "Changer une ampoule : réglage phare et homologation"
description: "Remplacer une ampoule de phare selon le modèle, vérifier le faisceau et la conformité (marquage E)."
cluster: "Éclairage auto"
updated: "2026-07-28"
---

Le remplacement d'une ampoule de phare paraît anodin, mais c'est la conformité qui garantit la sécurité au quotidien et le passage du contrôle technique. Un feu non homologué ou mal réglé éblouit les autres usagers et vous expose à une contre-visite.

> ⚠️ **Contrôle obligatoire après montage.** Tout remplacement d'ampoule ou de feu doit être suivi d'une vérification du faisceau et de la conformité d'homologation (marquage **E** sur la pièce). Cette mention figure avant tout prix ou lien produit, conformément à la SPEC-NICHES §2.3 (éclairage/freinage).

## 1. Critères de choix de l'ampoule

- **Type de culot** : défini par le modèle et l'année (H7, H4, H11, H1, HB3/HB4…). L'LED n'est pas toujours autorisé en remplacement d'une halogène d'origine.

Pour un diagnostic de feux défectueux, voir [diagnostiquer des feux défectueux](/diagnostiquer-feux-defectueux).
- **Température de couleur** : entre 4 300 K (blanc neutre) et 6 000 K (blanc froid). Au-delà, le rendu bleuté n'est généralement pas homologué pour la route.
- **Puissance** : respecter la valeur d'origine. Une surpuissance sans faisceau adapté disperse la lumière.
- **Marquage E** : la lettre dans un cercle (ex. **E1**, **E4**) atteste l'homologation européenne. Sans cela, l'ampoule est réservée au hors-piste / compétition.
- **Paire systématique** : remplacer les deux phares en même temps pour un faisceau uniforme.

## 2. Tableau de compatibilité (références à vérifier)

| Modèle (exemple) | Position | Type d'origine | Référence indicative |
|---|---|---|---|
| Citadine — génération 4 | Phare avant | H7 | [[DONNÉE: ampoule H7 modèle X ref]] |
| Berline — finition standard | Phare avant | H4 | [[DONNÉE: ampoule H4 modèle Y ref]] |
| SUV compact — année 2020+ | Feu de croisement | H11 | [[DONNÉE: ampoule H11 modèle Z ref]] |
| Utilitaire — phase 2 | Feu antibrouillard | H8/H11 | [[DONNÉE: ampoule H8 modèle U ref]] |

> Les références ci-dessus sont des placeholders : renseignez-les via `provenance` + `verifiedAt` depuis la documentation constructeur ou le catalogue d'origine.

## 3. Réglage du faisceau après changement

Un phare mal réglé éblouit. Après montage :

1. Stationner sur sol plat, à 5 m d'un mur clair, pleins phares allumés.
2. Repérer la coupure du faisceau : elle doit être nette, côté gauche plus bas que le trafic opposé.
3. Ajuster les vis de calibrage si la ligne déborde vers le haut.
4. Refaire la vérification de nuit sur route déserte.

## 4. Erreurs fréquentes à éviter

- Installer une ampoule **LED sans homologation** dans un projecteur halogène d'origine.
- Toucher le verre de l'ampoule avec les doigts (trace grasse → surchauffe localisée).
- Ne remplacer qu'un seul côté (déséquilibre d'éclairement).
- Oublier le **contrôle après montage** avant de reprendre la route.

## 5. FAQ

**Une ampoule LED peut-elle remplacer une halogène ?** Uniquement si le projecteur est prévu pour et si l'ampoule porte le marquage E routier. Sinon, c'est non conforme au contrôle technique.

**Le marquage E est-il obligatoire ?** Oui pour tout éclairage routier. Un feu sans marquage E n'est pas autorisé sur route ouverte.

**Faut-il régler le phare après chaque changement ?** Oui. Le faisceau bouge si l'ampoule n'est pas positionnée à l'identique.

## 6. Quand confier la tâche à un professionnel

- Projecteur xénon/LED d'origine : démarreur et niveau auto, manipulations à risque (haute tension).
- Feu combiné complexe (clignotant + LED + jour) où l'accès exige le démontage du bouclier.
- Doute sur le réglage malgré la vérification mur : un contrôle au banc est plus fiable.

## 7. À retenir

Ampoule = produit simple, mais la **conformité (E)** et le **réglage** font toute la différence pour la sécurité et le contrôle technique. Comparez les critères de ce guide, puis vérifiez la disponibilité chez le marchand.

> Placeholders : références ampoule par modèle → `provenance` + `verifiedAt` ([[DONNÉE: ampoule H7 modèle X]]).
