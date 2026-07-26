---
name: gaps-arborescence-technique
description: "Manques techniques fondamentaux de l'arborescence projet Hs à combler avant de scaler"
metadata: 
  node_type: memory
  type: project
  originSessionId: ea9539db-9735-4ce0-b407-049e63dcb43f
  modified: 2026-07-24T00:16:44.822Z
---

L'arborescence monorepo (Turborepo + packages ui/seo/content-engine) proposée pour [[projet-portefeuille-seo]] est correcte mais incomplète. 4 manques fondamentaux identifiés :

1. **Couche `/data`** (fait) : stockage recherche SEO, scoring, briefs, affiliate-programs.json.
2. **Registre affiliation + conformité** : `data/affiliate-programs.json` + pages légales OBLIGATOIRES (mentions légales, RGPD/cookies, disclosure affiliation FR/UE).
3. **Topologie sites + déploiement** : décider `/apps/<site>` (1 app Next par site partageant packages) ; `.env.example` avec VERCEL_TOKEN + HALOSCAN_API_KEY.
4. **Mesure/indexation** : GSC + analytics + sitemap/robots/JSON-LD dans packages/seo.

Risque à surveiller : politique Google « scaled content abuse » → contenu IA doit être adossé à des données réelles (specs/prix/comparatifs), pas généré à vide.

Recommandation : prouver la chaîne complète sur **1 site pilote** avant de dupliquer.
