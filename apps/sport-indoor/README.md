# FitHome — site pilote

Site de contenu SEO (Next.js 14, App Router, TypeScript) pour la niche **sport indoor, équipements et entraînement à la maison**.
Site de suivi dans le portefeuille (voir `../../data/classement-final.md`).

## Fonctionnement
- **Contenu** : fichiers Markdown dans `content/*.md` (frontmatter : `title`, `description`, `cluster`, `updated`).
- **Rendu** : pages statiques générées au build (`app/[slug]/page.tsx`).
- **SEO intégré** : `sitemap.xml`, `robots.txt`, JSON-LD Article, canonical, OpenGraph.
- **Conformité** : `/mentions-legales`, `/politique-confidentialite`, disclosure d'affiliation.
- **Config site** : `config.json` (nom, domaine, tag Amazon, infos légales — remplir les `TODO`).

## Ajouter un article
Créer `content/mon-article.md` avec le frontmatter. Il apparaît automatiquement (accueil + sitemap).
Arborescence éditoriale cible : `../../data/content-architecture-sport-indoor.md`.

## Développement
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
```

## Déploiement Vercel
App déployable seule (Root Directory = `apps/sport-indoor`). Renseigner le domaine dans `config.json`
et le tag d'affiliation avant mise en production. Ajouter un bandeau cookies si cookies non essentiels.
