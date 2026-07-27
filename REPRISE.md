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

## 2. Apps NON buildables (scaffolding uniquement, pas une régression)

- `apps/peche-carpe` : seul `lib/` présent (affiliate/content/seo/site), PAS de dossier `app/`.
- `apps/solaire-nomade` : seul `lib/` présent, PAS de dossier `app/`.

→ `pnpm -r build` et `next lint` échouent SUR CES DEUX dossiers (Next exige app/ ou pages/).
  Ce n'est pas un bug : ce sont les prochaines niches à amorcer. À ne pas traiter comme rouge.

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

## 5. Prochain jalon logique (roadmap PROMPTS.md §9.1)

1. Compléter le contenu du PILOTE `aquariophilie` (10–20 pages) selon SPEC-NICHES §2.1.
2. Déployer en preview, exécuter les portes §7 (conformité / données / technique).
3. Première page d'une niche jamais publiée ⇒ **validation humaine explicite** requise (§7).
4. Puis amorcer peche-carpe et solaire-nomade (créer `app/` en réutilisant packages/ui).

## 6. Commandes de reprise (à lancer au démarrage d'une session)

    cd /workspaces/Hs
    pnpm install --frozen-lockfile
    pnpm -r typecheck
    # build par app (les 2 scaffolds échouent volontairement) :
    for a in aquariophilie pieces-auto sports-extremes survivalisme; do
      (cd apps/$a && pnpm build) || echo "$a KO"
    done

## 7. À ne jamais inventer (règle §5 / mémoire)

- Aucune valeur numérique sans provenance + verifiedAt. `manquant` ⇒ affiché manquant.
- Taux de commission physique : 3 scénarios 7/10/15 % sauf officialisé.
- Ne jamais basculer seul en mode API Amazon (manual after 30j ventes qualifiées).
