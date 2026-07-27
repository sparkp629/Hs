"use client";

import { createContext, useContext, type ReactNode } from "react";
import { daTokens, type DaTokens } from "@hs/data";

interface DaContextValue {
  family: number;
  tokens: DaTokens;
}

const DaContext = createContext<DaContextValue | null>(null);

export function useDa(): DaContextValue {
  const ctx = useContext(DaContext);
  if (!ctx) throw new Error("useDa doit être utilisé dans <DaProvider>");
  return ctx;
}

/**
 * DaProvider — verrouille la DA d'un projet (MODULE 1).
 * Applique les tokens CSS (:root équivalent) sur un wrapper et expose la famille
 * via context pour les composants qui en ont besoin. Aucune valeur littérale
 * hors des tokens ; l'accent verrouillé écrase l'accent de TABLE A.
 */
export function DaProvider({
  family,
  accentOverride,
  children,
}: {
  family: number;
  accentOverride?: string;
  children: ReactNode;
}) {
  const tokens = daTokens(family as Parameters<typeof daTokens>[0], accentOverride);
  return (
    <DaContext.Provider value={{ family, tokens }}>
      <div
        style={tokens as unknown as React.CSSProperties}
        data-family={family}
        data-accent={accentOverride ?? undefined}
      >
        {children}
      </div>
    </DaContext.Provider>
  );
}
