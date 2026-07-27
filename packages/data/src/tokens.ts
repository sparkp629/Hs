import type { FamilyId } from "./registries";
import { FAMILIES, TYPOGRAPHIES, SHAPES } from "./registries";

/**
 * Génère le bloc CSS `:root` d'une famille DA, conforme au CONTRAT MODULE 1 :
 *  - exactement 6 couleurs (celles de TABLE A, accent verrouillé si projet) ;
 *  - les 3 polices de TABLE B ;
 *  - échelle typographique, espacement, grille, motion de la CONSTANTE ;
 *  - aucune valeur littérale hors :root.
 *
 * Le helper renvoie un objet (et non du CSS brut) pour être injesté côté Next
 * via `style={{ ...tokens }}` ou via un module CSS généré. On expose aussi une
 * chaîne prête à l'emploi pour le mode statique (MODULE 1, index.html).
 */
export interface DaTokens {
  "--c-bg": string;
  "--c-surface": string;
  "--c-ink": string;
  "--c-muted": string;
  "--c-accent": string;
  "--c-line": string;
  "--c-family-id": string;
  "--font-display": string;
  "--font-text": string;
  "--font-utility": string;
  "--r": string;
}

const SCALE = {
  "--t-xs": ".8rem",
  "--t-sm": ".9rem",
  "--t-base": "1rem",
  "--t-lg": "1.25rem",
  "--t-xl": "1.563rem",
  "--t-2xl": "1.953rem",
  "--t-3xl": "2.441rem",
  "--t-4xl": "3.052rem",
  "--lh-title": "1.05",
  "--lh-body": "1.6",
  "--lh-label": "1.2",
  "--ls-display": "-.02em",
  "--ls-label": ".08em",
  "--measure": "66ch",
  "--s1": ".25rem",
  "--s2": ".5rem",
  "--s3": ".75rem",
  "--s4": "1rem",
  "--s6": "1.5rem",
  "--s8": "2rem",
  "--s12": "3rem",
  "--s16": "4rem",
  "--s24": "6rem",
  "--s32": "8rem",
  "--rythme": "var(--s24)",
  "--max": "1200px",
  "--gout": "var(--s6)",
  "--cols": "12",
  "--d1": "150ms",
  "--d2": "250ms",
  "--d3": "400ms",
  "--ease": "cubic-bezier(.2,.7,.3,1)",
};

export function daTokens(family: FamilyId, accentOverride?: string): DaTokens {
  const f = FAMILIES[family];
  const t = TYPOGRAPHIES[family];
  const s = SHAPES[family];
  return {
    "--c-bg": f.bg,
    "--c-surface": f.surface,
    "--c-ink": f.ink,
    "--c-muted": f.muted,
    "--c-accent": accentOverride ?? f.accent,
    "--c-line": f.line,
    "--c-family-id": String(family),
    "--font-display": `"${t.display}", system-ui, sans-serif`,
    "--font-text": `"${t.text}", system-ui, sans-serif`,
    "--font-utility": `"${t.utility}", ui-monospace, monospace`,
    "--r": s.radius,
  };
}

/** `:root{ ... }` prêt à l'emploi (mode statique MODULE 1 / pages Next globals). */
export function daTokensCss(family: FamilyId, accentOverride?: string): string {
  const tokens = daTokens(family, accentOverride);
  const lines = Object.entries({ ...tokens, ...SCALE }).map(([k, v]) => `  ${k}:${v};`);
  return `:root{\n${lines.join("\n")}\n}`;
}

export { SCALE };
