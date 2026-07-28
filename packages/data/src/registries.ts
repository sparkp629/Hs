/**
 * Registres typés dérivés du PROMPTS.md (MODULE 1 : TABLE A/B/D, MODULE 2 : TABLE P, C1-C9).
 * Ces valeurs verrouillent la DA et ne sont jamais réinventées par une page.
 */

/* ------------------------------------------------------------------ */
/* TABLE A — Famille → palette (6 couleurs exactement)                */
/* ------------------------------------------------------------------ */
export type FamilyId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface FamilyPalette {
  id: FamilyId;
  name: string;
  triggerKeywords: string[];
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
}

export const FAMILIES: Record<FamilyId, FamilyPalette> = {
  1: {
    id: 1,
    name: "Métal / forge",
    triggerKeywords: ["couteau", "lame", "acier", "outil", "moto", "montre", "mécanique", "usinage", "affûtage"],
    bg: "#0E1113",
    surface: "#171B1E",
    ink: "#ECEDEB",
    muted: "#8B9296",
    accent: "#B7472A",
    line: "#2A3034",
  },
  2: {
    id: 2,
    name: "Végétal / culture",
    triggerKeywords: ["jardin", "plante", "semis", "thé", "herbe", "potager", "botanique", "sol", "greffe"],
    bg: "#EEF1E9",
    surface: "#FFFFFF",
    ink: "#1B2418",
    muted: "#5E6B57",
    accent: "#2F5D3A",
    line: "#D3DACB",
  },
  3: {
    id: 3,
    name: "Eau / marin",
    triggerKeywords: ["pêche", "plongée", "voile", "aquarium", "rivière", "marée", "nautique", "corail"],
    bg: "#071A22",
    surface: "#0D2731",
    ink: "#E4F0F2",
    muted: "#7FA0A8",
    accent: "#E0B33C",
    line: "#143A47",
  },
  4: {
    id: 4,
    name: "Textile / cuir",
    triggerKeywords: ["couture", "laine", "tricot", "cuir", "tissu", "teinture", "patron", "maroquinerie"],
    bg: "#F3EFF2",
    surface: "#FFFFFF",
    ink: "#221C24",
    muted: "#6B5F70",
    accent: "#7A2E52",
    line: "#DED5E0",
  },
  5: {
    id: 5,
    name: "Pierre / construction",
    triggerKeywords: ["béton", "maçonnerie", "bricolage", "charpente", "isolation", "chantier", "rénovation"],
    bg: "#E6E7E4",
    surface: "#FFFFFF",
    ink: "#17191A",
    muted: "#5C6164",
    accent: "#1E4FD8",
    line: "#C9CCCB",
  },
  6: {
    id: 6,
    name: "Feu / cuisson",
    triggerKeywords: ["café", "torréfaction", "pain", "levain", "barbecue", "brassage", "fermentation", "four"],
    bg: "#1A1013",
    surface: "#241619",
    ink: "#F0E7E4",
    muted: "#A08D89",
    accent: "#D8A62C",
    line: "#2E1E22",
  },
  7: {
    id: 7,
    name: "Numérique / données",
    triggerKeywords: ["logiciel", "code", "API", "réseau", "crypto", "IA", "serveur", "automatisation"],
    bg: "#F5F6F8",
    surface: "#FFFFFF",
    ink: "#101418",
    muted: "#59636E",
    accent: "#4B2EC9",
    line: "#DEE2E7",
  },
  8: {
    id: 8,
    name: "Corps / sport",
    triggerKeywords: ["course", "musculation", "nutrition", "yoga", "entraînement", "récupération", "cardio"],
    bg: "#0C1524",
    surface: "#132034",
    ink: "#EAF0F8",
    muted: "#8296B0",
    accent: "#2FB6A8",
    line: "#1E2E48",
  },
  9: {
    id: 9,
    name: "Défaut",
    triggerKeywords: [],
    bg: "#F0EFF1",
    surface: "#FFFFFF",
    ink: "#1A191C",
    muted: "#605E66",
    accent: "#345C9C",
    line: "#DCDAE0",
  },
};

/* ------------------------------------------------------------------ */
/* TABLE B — Famille → typographies (3 familles exactement)           */
/* ------------------------------------------------------------------ */
export interface FamilyType {
  id: FamilyId;
  display: string;
  text: string;
  utility: string;
  /** Usage restreint du display : h1, h2, signature (et jamais < --t-lg). */
  fontLink: string;
}

export const TYPOGRAPHIES: Record<FamilyId, FamilyType> = {
  1: { id: 1, display: "Archivo Narrow", text: "Source Serif 4", utility: "IBM Plex Mono", fontLink: "family=Archivo+Narrow:wght@700&family=Source+Serif+4:wght@400&family=IBM+Plex+Mono:wght@500" },
  2: { id: 2, display: "Fraunces", text: "Karla", utility: "IBM Plex Mono", fontLink: "family=Fraunces:opsz,wght@9..144,600&family=Karla:wght@400&family=IBM+Plex+Mono:wght@500" },
  3: { id: 3, display: "Bricolage Grotesque", text: "Newsreader", utility: "Space Mono", fontLink: "family=Bricolage+Grotesque:wght@700&family=Newsreader:wght@400&family=Space+Mono:wght@400" },
  4: { id: 4, display: "Instrument Serif", text: "Work Sans", utility: "Courier Prime", fontLink: "family=Instrument+Serif&family=Work+Sans:wght@400&family=Courier+Prime" },
  5: { id: 5, display: "Oswald", text: "Inter", utility: "Roboto Mono", fontLink: "family=Oswald:wght@600&family=Inter:wght@400&family=Roboto+Mono:wght@500" },
  6: { id: 6, display: "Anton", text: "Lora", utility: "JetBrains Mono", fontLink: "family=Anton&family=Lora:wght@400&family=JetBrains+Mono:wght@500" },
  7: { id: 7, display: "Space Grotesk", text: "Inter", utility: "JetBrains Mono", fontLink: "family=Space+Grotesk:wght@700&family=Inter:wght@400&family=JetBrains+Mono:wght@500" },
  8: { id: 8, display: "Barlow Condensed", text: "Public Sans", utility: "Roboto Mono", fontLink: "family=Barlow+Condensed:wght@700&family=Public+Sans:wght@400&family=Roboto+Mono:wght@500" },
  9: { id: 9, display: "DM Serif Display", text: "DM Sans", utility: "DM Mono", fontLink: "family=DM+Serif+Display&family=DM+Sans:wght@400&family=DM+Mono:wght@500" },
};

/* ------------------------------------------------------------------ */
/* TABLE D — Famille → rayon et séparateurs                           */
/* ------------------------------------------------------------------ */
export type Radius = "0px" | "2px" | "6px";
export interface FamilyShape {
  id: FamilyId;
  radius: Radius;
  borders: "filet-liste" | "espacement" | "filet-carte";
}

export const SHAPES: Record<FamilyId, FamilyShape> = {
  1: { id: 1, radius: "0px", borders: "filet-liste" },
  3: { id: 3, radius: "0px", borders: "filet-liste" },
  5: { id: 5, radius: "0px", borders: "filet-liste" },
  6: { id: 6, radius: "0px", borders: "filet-liste" },
  2: { id: 2, radius: "6px", borders: "espacement" },
  4: { id: 4, radius: "6px", borders: "espacement" },
  8: { id: 8, radius: "6px", borders: "espacement" },
  7: { id: 7, radius: "2px", borders: "filet-carte" },
  9: { id: 9, radius: "2px", borders: "filet-carte" },
};

/* ------------------------------------------------------------------ */
/* MODULE 2 — TABLE P : Projet → famille DA, archétype, lexique       */
/* ------------------------------------------------------------------ */
export type Archetype = "A" | "B" | "C" | `A+${"B" | "C"}` | `B+${"A" | "C"}` | `C+${"A" | "B"}`;
export type ProjectId =
  | "ANIMALERIE"
  | "SOLAIRE"
  | "AUTO"
  | "EXTREME"
  | "PECHE"
  | "SURVIE"
  | "FITNESS";

export interface ProjectSpec {
  id: ProjectId;
  family: FamilyId;
  accentLocked: string;
  archetype: Archetype;
  recurrence: "Forte" | "Nulle" | "Moyenne";
  searchPlaceholder: string;
  /** Filtres de décision (3 max, C3). */
  filters: [string, string, string];
}

export const PROJECTS: Record<ProjectId, ProjectSpec> = {
  ANIMALERIE: {
    id: "ANIMALERIE",
    family: 3,
    accentLocked: "#E0B33C",
    archetype: "C",
    recurrence: "Forte",
    searchPlaceholder: "Filtre externe 300 L, chauffage 100 W, substrat…",
    filters: ["Volume du bac", "Type d'habitant", "Budget"],
  },
  SOLAIRE: {
    id: "SOLAIRE",
    family: 5,
    accentLocked: "#1E4FD8",
    archetype: "A",
    recurrence: "Nulle",
    searchPlaceholder: "Kit 200 W, régulateur MPPT, batterie LiFePO4…",
    filters: ["Usage", "Puissance", "Budget"],
  },
  AUTO: {
    id: "AUTO",
    family: 1,
    accentLocked: "#B7472A",
    archetype: "A",
    recurrence: "Moyenne",
    searchPlaceholder: "Plaquettes Clio 4, réglage phare, prix pare-choc…",
    filters: ["Modèle du véhicule", "Type d'intervention", "Niveau requis"],
  },
  EXTREME: {
    id: "EXTREME",
    family: 8,
    accentLocked: "#2FB6A8",
    archetype: "B",
    recurrence: "Nulle",
    searchPlaceholder: "Canyoning Hérault, saut à l'élastique, parapente biplace…",
    filters: ["Département", "Activité", "Âge minimum"],
  },
  PECHE: {
    id: "PECHE",
    family: 3,
    accentLocked: "#3E7F6B",
    archetype: "B+C",
    recurrence: "Moyenne",
    searchPlaceholder: "Étang carpe no-kill, canne 3 lbs, bouillette…",
    filters: ["Département", "Type de plan d'eau", "Réglementation"],
  },
  SURVIE: {
    id: "SURVIE",
    family: 6,
    accentLocked: "#D8A62C",
    archetype: "A+C",
    recurrence: "Moyenne",
    searchPlaceholder: "Lyophilisé 25 ans, filtre à eau, sac 72 h…",
    filters: ["Durée d'autonomie", "Poids", "Budget"],
  },
  FITNESS: {
    id: "FITNESS",
    family: 8,
    accentLocked: "#2FB6A8",
    archetype: "A",
    recurrence: "Moyenne",
    searchPlaceholder: "Tapis fitness, rameur compact, haltères ajustables…",
    filters: ["Espace dispo", "Objectif", "Budget"],
  },
};

/** Famille DA effective d'un projet (l'accent verrouillé écrase l'accent de TABLE A). */
export function resolveFamily(project: ProjectId): FamilyPalette {
  const spec = PROJECTS[project];
  const base = FAMILIES[spec.family];
  return { ...base, accent: spec.accentLocked };
}

export function resolveTypography(project: ProjectId) {
  return TYPOGRAPHIES[PROJECTS[project].family];
}

export function resolveShape(project: ProjectId) {
  return SHAPES[PROJECTS[project].family];
}

/* ------------------------------------------------------------------ */
/* Composants C1-C9 (inventaire fermé, MODULE 2 §2 / §C5)              */
/* ------------------------------------------------------------------ */
export type ComponentId =
  | "C1"
  | "C2"
  | "C3"
  | "C4"
  | "C5"
  | "C6"
  | "C7"
  | "C8"
  | "C9";

export const COMPONENTS: ComponentId[] = [
  "C1",
  "C2",
  "C3",
  "C4",
  "C5",
  "C6",
  "C7",
  "C8",
  "C9",
];

/** Composants activés par archétype (MODULE 2 §0). */
export function componentsFor(archetype: Archetype | `${Archetype}+${Archetype}`): ComponentId[] {
  if (archetype === "A") return ["C1", "C2", "C3", "C5", "C6", "C7", "C8", "C9"];
  if (archetype === "B") return ["C1", "C2", "C3", "C4", "C5", "C7", "C8", "C9"];
  // C (catalogue) → tous
  return COMPONENTS;
}

export { FAMILIES as families, TYPOGRAPHIES as typographies, SHAPES as shapes, PROJECTS as projects };
