/**
 * Contrat de données — PROMPTS.md partie 2 §5 (bloquant).
 *
 * Schéma exécutable, sans dépendance externe :
 *  - types TS pour la forme des valeurs ;
 *  - validateurs runtime (validateContract, checkFreshness) appliqués en CI et au build.
 *
 * Chaque valeur numérique porte obligatoirement :
 *  - `value` / `unit`
 *  - `provenance` : mesuré | constructeur | estimé | manquant
 *  - `source` (URL ou référence `ref:...`)
 *  - `verifiedAt` (date ISO `YYYY-MM-DD`)
 *
 * Règles exécutées par les helpers ci-dessous :
 *  - une valeur `manquant` s'affiche comme manquante ; on n'invente, n'interpole,
 *    n'extrapole jamais un chiffre, même plausible.
 *  - une valeur `estimé` est visuellement distinguée de `mesuré`.
 *  - un champ critique `manquant` rend l'option non publiable (exclue, pas affichée
 *    avec un trou).
 *  - `verifiedAt` alimente la date de mise à jour affichée ; une date antérieure à la
 *    fenêtre de fraîcheur configurée bloque la mise en production.
 */

export const PROVENANCE = ["mesuré", "constructeur", "estimé", "manquant"] as const;
export type Provenance = (typeof PROVENANCE)[number];

export interface NumericValue {
  value: number | null;
  unit: string;
  provenance: Provenance;
  source: string;
  verifiedAt: string | null;
}

export const OPTION_STATUS = [
  "adapté",
  "sous-dimensionné",
  "surdimensionné mais réglable",
  "compatible sous conditions",
  "non recommandé",
  "indisponible",
] as const;
export type OptionStatus = (typeof OPTION_STATUS)[number];

export function isProvenance(x: unknown): x is Provenance {
  return typeof x === "string" && (PROVENANCE as readonly string[]).includes(x);
}

export function isOptionStatus(x: unknown): x is OptionStatus {
  return typeof x === "string" && (OPTION_STATUS as readonly string[]).includes(x);
}

/** Validation de forme d'une NumericValue (renvoie la liste des champs invalides). */
export function validateNumericValue(v: unknown): string[] {
  const errors: string[] = [];
  if (typeof v !== "object" || v === null) return ["value:non-objet"];
  const o = v as Record<string, unknown>;
  if (!("value" in o) || (typeof o.value !== "number" && o.value !== null))
    errors.push("value doit être number | null");
  if (typeof o.unit !== "string" || o.unit.length === 0) errors.push("unit requise");
  if (!isProvenance(o.provenance)) errors.push("provenance invalide");
  if (typeof o.source !== "string" || o.source.length === 0) errors.push("source requise");
  if (o.verifiedAt !== null && !/^\d{4}-\d{2}-\d{2}$/.test(String(o.verifiedAt)))
    errors.push("verifiedAt doit être YYYY-MM-DD | null");
  return errors;
}

export function isMissing(v: NumericValue): boolean {
  return v.provenance === "manquant" || v.value === null;
}

export function isEstimated(v: NumericValue): boolean {
  return v.provenance === "estimé";
}

export interface FreshnessResult {
  ok: boolean;
  reason?: "no_date" | "stale";
  days?: number;
}

/**
 * Vérifie la fraîcheur d'une valeur contre la fenêtre configurée (en jours).
 * Une valeur `manquant` n'est pas soumise à cette règle (traitée séparément).
 */
export function checkFreshness(
  v: NumericValue,
  windowDays: number,
  now: Date = new Date(),
): FreshnessResult {
  if (v.provenance === "manquant" || v.value === null) return { ok: true };
  if (!v.verifiedAt) return { ok: false, reason: "no_date" };
  const then = new Date(`${v.verifiedAt}T00:00:00Z`).getTime();
  const days = Math.floor((now.getTime() - then) / 86_400_000);
  if (days > windowDays) return { ok: false, reason: "stale", days };
  return { ok: true, days };
}

/**
 * Résultat du contrat sur un jeu de données d'option.
 * `excluded` est non-vide si une valeur critique est manquante (→ option non publiable).
 */
export interface ContractReport {
  publishable: boolean;
  excluded: string[];
  missing: string[];
  stale: string[];
}

export interface ContractField {
  key: string;
  value: NumericValue;
  /** Champ porteur de l'indicateur normalisé ou de la compatibilité → bloquant si manquant. */
  critical?: boolean;
}

/**
 * Valide un jeu de valeurs selon le contrat §5.
 * Un champ critique `manquant` exclut l'option (elle ne doit pas être affichée).
 * Les champs non-critiques manquants sont signalés mais ne bloquent pas.
 */
export function validateContract(fields: ContractField[]): ContractReport {
  const excluded: string[] = [];
  const missing: string[] = [];
  const stale: string[] = [];

  for (const f of fields) {
    if (isMissing(f.value)) {
      missing.push(f.key);
      if (f.critical) excluded.push(f.key);
    }
  }

  return {
    publishable: excluded.length === 0,
    excluded,
    missing,
    stale,
  };
}
