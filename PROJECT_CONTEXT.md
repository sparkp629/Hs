# REPRISE.md — Point de reprise du portefeuille SEO (mis à jour le 2026-07-27)

But : permettre une reprise fiable entre deux lancements de session Hermes, sans
dépendre du chat. Source de vérité = ce dépôt + mémoire Hermès (profil `default`).

## 1. Ce qui est vérifié VERT (build/typecheck réels, 2026-07-27)

- `pnpm install --frozen-lockfile` : OK (9 projets workspace, lockfile à jour).
- `pnpm -r typecheck` : OK sur `packages/data` et `packages/ui` (seuls packages avec script typecheck).
- Apps buildables (Next.js, `next build` exit 0) :
  - `apps/aquariophilie` (PILOTE — famille 3, archétype C) — build OK.
  - `apps/pieces-auto` (famille 1, archétype A) — build OK après correction bug (voir §3).
  - `apps/sports-extremes` (famille 8, archétype B) — build OK.
  - `apps/survivalisme` (famille 6, archétype A+C) — build OK.
- `config/monetisation.json` : `amazon_api:false` (mode NO_API) + fraîcheur 365 j.

## 2. Apps buildables (7/7 — tout le portefeuille build en vert, 2026-07-28)

- `apps/aquariophilie` (PILOTE — famille 3, archétype C) — build OK, 21 pages contenu.
- `apps/pieces-auto` (famille 1, archétype A) — build OK.
- `apps/sports-extremes` (famille 8, archétype B) — build OK.
- `apps/survivalisme` (famille 6, archétype A+C) — build OK.
- `apps/peche-carpe` (famille 3, archétype B+C) — build OK (6 pages).
- `apps/solaire-nomade` (famille 5, archétype A) — build OK (5 pages).
- `apps/sport-indoor` (famille 8 / FITNESS, archétype A) — **créé le 2026-07-28** : copie
  `pieces-auto` adaptée (DA famille 8 accent `#2FB6A8`, projet FITNESS ajouté dans
  `packages/data/src/registries.ts`). 5 pages contenu (tapis-fitness-pliable,
  rameur-compact-appartement, halteres-ajustables, velo-pliable-interieur,
  montre-connectee-sport) + 5 images produits générées dans `public/media/`
  (NEWS INSTRUCTIONS PROMPTS §images). Build OK, cohérence contenu↔registre 5/5.

### État images produit (NEWS INSTRUCTIONS — un élément par page, 2026-07-28)
Cohérence image↔slug produit **100 % sur les 7 sites** (audit scripté) :
- aquariophilie 25 médias (22 slugs produit + visuels existants), peche 7, pieces 5,
  solaire 7, sport-indoor 5, sports-extremes 3 (slugs service-non-amazon → pas d'image
  produit, normal), survivalisme 5.
- Règle stricte appliquée : **aucune représentation vivante** (poisson/crevette/escargot/
  humain) — pour les slugs aquario, images = MATÉRIEL seul (bac vide, siphon, nourriture,
  cachette), conformément aux NEWS INSTRUCTIONS (interdiction d'être vivant).
- Miroir racine `data/affiliate-products.json` synchronisé (section `sport-indoor` ajoutée).

### Vidéos (NEWS INSTRUCTIONS — Sora)
- **NON FAIT** : aucune vidéo générée (outil vidéo/Sora non disponible dans cet
  environnement). À produire ultérieurement selon les mêmes prompts minimalistes
  (objet seul, pas d'être vivant, pas de main féminine), un élément par page stratégique.

- `config/monetisation.json` : `amazon_api:false` (mode NO_API) + fraîcheur 365 j.

## 2b. Amorçage des scaffolds (leçon 2026-07-27)

Les scaffolds peche/solaire étaient des **copies aquariophilie non adaptées** (name package
`aquariophilie`, textes/liens morts vers slugs aquario, `lib/affiliate.ts` avec slugs aquario,
`ArticleEnhancements` codé en dur sur slugs aquario). Checklist d'amorçage :
1. `package.json` → name = nom du dossier app.
2. `config.json` → niche/tagline/description réels.
3. `app/layout.tsx` → footer + `NAV` + searchPlaceholder (slugs réels, DaProvider family/accent verrouillés TABLE P).
4. `app/page.tsx` → hero + quick-paths + CTA (slugs réels, plus texte « aquarium » → niche).
5. `app/[slug]/page.tsx` → `aside-help` (slug réel, pas `/cycle-azote-aquarium`).
6. `lib/affiliate.ts` → `searches` = slugs réels + requêtes Amazon pertinentes. ⚠️ Pas de
   corruption antislash parasite ici (celle de §3 concernait pieces-auto), mais bien copie non adaptée.
7. `components/ArticleEnhancements.tsx` → `guideData` indexé sur slugs réels (sinon fallback générique).
8. `components/AffiliateCta.tsx` → `href` défaut = slug pilier réel.
9. `app/a-propos/page.tsx` → texte de niche (souvent resté aquariophilie).
Vérifier en fin : `grep` liens morts aquario + `pnpm build`.

## 3. Correction appliquée ce jour (bug réel)

- `apps/pieces-auto/lib/affiliate.ts:15` : template literal corrompu par antislash parasites
  (`\\`https://...\\`` et `\\${`). Corrigé en template literal valide. Build repasse au vert.
  ⚠️ Avant de toucher d'autres `lib/affiliate.ts` (peche-carpe, solaire-nomade) quand on les
  amorce, vérifier qu'ils n'ont pas la même corruption.

## 4. Socle partagé (verrouillé, ne pas réinventer)

- `packages/data` : contrat de données bloquant §5 (`validateContract`, `checkFreshness`,
  `validateNumericValue`, `NumericValue`). Toute valeur numérique = value/unit/provenance/
  source/verifiedAt. Critique `manquant` ⇒ option exclue (non publiable).
- `packages/data/src/registries.ts` : 9 familles DA (TABLE A/B/D) + 6 projets/niches (TABLE P)
  avec famille, accent verrouillé, archétype, récurrence, filtres. `resolveFamily/project`.
- `packages/data/src/tokens.ts` : génération `:root` CSS par famille (6 couleurs, 3 polices,
  échelle, grille, motion). Contrat MODULE 1.
- `packages/ui` : composants C1–C9 (TransparencyBanner C1, SiteNav C2, FilterBar C3,
  PartnersBar, ProductGrid, Reviews, Cta, DaProvider…) + globals.css.
- Règles éditoriales/deploy : `PROMPTS.md` et `SPEC-NICHES.md` font foi (ne pas les résumer ici).

## 5. État d'avancement (mis à jour 2026-07-28 — reprise session)

- **PILOTE `aquariophilie` : COMPLET (21 pages)**, registre `affiliate-products.json`
  désormais **21/21 slugs cohérents** (complété le 28/07 : 15 slugs manquants ajoutés
  en type `recherche`, URLs Amazon.fr valides, aucun ASIN inventé). CTA pertinents sur
  toutes les pages (plus de fallback générique « matériel aquarium eau douce »).
- **5 autres sites** : contenu ↔ registre **cohérents** (peche 6/6, solaire 5/5,
  pieces 5/5, sports 5/5, survivalisme 5/5). Travail non commité du 27/07 (ajout 6 slugs
  peche/solaire/pieces déjà présents en contenu) validé + build vert.
- **Cohérence globale** : exécuter `python3` audit contenu↔registre → **TOUS OK**.
- **Builds** : 6/6 verts (aquariophilie 33 pages, peche 16ish, etc.) ; `pnpm -r typecheck`
  OK (packages/data + packages/ui).
- **Miroir racine** `data/affiliate-products.json` = copie de `apps/aquariophilie/...`
  (non consommé par le code, chaque app lit son propre fichier). Resynchronisé le 28/07.
- **Prochaine étape réelle** : commit des 7 fichiers `affiliate-products.json` modifiés
  + déploiement Vercel preview. ⚠️ `git push` bloqué (token codespace rejeté) — nécessite
  action utilisateur ou PAT repo-scope. Déploiement local preview validable via
  `apps/<niche>/deploy.sh preview` si `VERCEL_TOKEN` fourni dans `.env`.
- **Rapport §9** : voir section 8.

## 5b. Audit contenu↔registre (reproductible)

- **PILOTE `aquariophilie` : COMPLET (21 pages)** sur les 10–20 visés. Les 10 premières
  pages + 11 pages ajoutées (taille, coût, tropicaux, poisson rouge, cohabitation, escargots,
  eau verte, changement d'eau, chauffage, éclairage LED, aquarium tout équipé).
- **Portes §7 : VERTES** (vérifié build + preview locale http://localhost:3210, puis kill) :
  - Conformité : TransparencyBanner C1 en 1er élément ; AffiliateDisclosure avant tout CTA
    marchand dans chaque article ; liens externes `rel="sponsored nofollow noopener"` ;
    mentions légales + confidentialité + transparence accessibles.
  - Données : aucun prix affiché (NO_API) ; avertissement sécurité chauffage 230V présent
    (exception SPEC §2.1) ; pas de valeur inventée.
  - Technique : `pnpm build` exit 0, 33 pages statiques (21 /[slug] SSG), canonical +
    OpenGraph + Article JSON-LD présents, pas de Review/rating injustifié.
- **Rapport §9** : voir section 8.
- Prochaine étape : déploiement preview Vercel (URL à communiquer) puis prod si vert.
  Aquariophilie = pilote déjà en place ⇒ pages suivantes s'auto-déploient si tout est vert.
- **Puis** amorcer peche-carpe et solaire-nomade (créer `app/` en réutilisant packages/ui).

## 6. Commandes de reprise (à lancer au démarrage d'une session)

    cd /workspaces/Hs
    pnpm install --frozen-lockfile
    pnpm -r typecheck
    # build par app (les 2 scaffolds échouent volontairement) :
    for a in aquariophilie pieces-auto sports-extremes survivalisme; do
      (cd apps/$a && pnpm build) || echo "$a KO"
    done

## 8. Rapport §9 — Pilote aquariophilie (2026-07-27)

1. **URL** : prod = config domaine (`https://aquaguide.example` dans config.json, TODO à
   renseigner) ; preview locale validée http://localhost:3210 (build + 200 sur home + slugs).
   Déploiement Vercel preview à lancer (voir `apps/aquariophilie/deploy.sh` + `vercel.json`).
2. **Type de page implémenté** : articles guides/comparatifs (archétype C — catalogue gear +
   consommables) générés en SSG depuis `content/*.md` via `lib/content.ts` + `app/[slug]/page.tsx`.
3. **Composants réutilisés** (packages/ui C1–C9 + locaux) : DaProvider, TransparencyBanner
   (C1), SiteNav/SiteHeader, AffiliateCta, AffiliateDisclosure, ArticleCard, ArticleEnhancements,
   Newsletter, LeadCapture, PartnersBar. Aucun composant créé (socle verrouillé réutilisé).
4. **Contrat de données** : 0 valeur mesurée/constructeur affichée (mode NO_API par défaut) ;
   0 valeur inventée ; fourchettes éditoriales généralement admises sans prétention de provenance
   `mesuré`. Avertissement sécurité chauffage 230V + homologation CE (exception §2.1) posé avant
   le prix dans `meilleur-chauffage-aquarium`. Options exclues : aucune (pas de dataset chiffré).
5. **Tests / performance** : `pnpm build` exit 0 ; 33 pages statiques (21 /[slug] SSG) ; First
   Load JS partagé 87,3 kB (budget mobile OK) ; canonical + OpenGraph + Article JSON-LD valides.
6. **Exceptions de niche** : sécurité électrique chauffage/filtre immergé 230V + statut
   homologation CE affichés avant prix (§2.1). Pas de reptile/CITES ici (scope eau douce seul).
7. **Laisse de côté volontairement** : pas de prix réels (NO_API imposé) ; pas de comparatif
   produit avec specs chiffrées (pas de données vérifiées) ; schema Product/Review non ajouté
   (contenu ne le justifie pas encore).
8. **Prochaine page** : déploiement preview/prod du pilote. Puis amorçage peche-carpe puis
   solaire-nomade (création `app/` + réintégration des 3 `.md` de contenu déjà présents dans
   chaque dossier `content/`). ⚠️ Avant de toucher `lib/affiliate.ts` des 2 scaffolds, vérifier
   la corruption par antislash parasite (REPRISE §3).

## 7. À ne jamais inventer (règle §5 / mémoire)

- Aucune valeur numérique sans provenance + verifiedAt. `manquant` ⇒ affiché manquant.
- Taux de commission physique : 3 scénarios 7/10/15 % sauf officialisé.
- Ne jamais basculer seul en mode API Amazon (manual after 30j ventes qualifiées).
