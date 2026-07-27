"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "hs:transparency:closed";
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

/**
 * C1 — Bannière de transparence (premier élément du body, non-sticky).
 * Règle stricte : elle INFORMENT, ne doit jamais attirer l'œil →aucun usage de
 * --c-accent. Bouton fermer 44×44, souvenir 30 jours. La mention reste dans le
 * footer (composant séparé) même après fermeture.
 */
export function TransparencyBanner({ siteName }: { siteName: string }) {
  const [closed, setClosed] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const { at } = JSON.parse(raw) as { at: number };
        if (Date.now() - at < THIRTY_DAYS) setClosed(true);
        else setClosed(false);
      } else {
        setClosed(false);
      }
    } catch {
      setClosed(false);
    }
  }, []);

  function close() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now() }));
    } catch {
      /* stockage indisponible : on ferme simplement */
    }
    setClosed(true);
  }

  if (closed) return null;

  return (
    <div className="transparency-banner" role="note">
      <p>
        {siteName} utilise des liens d’affiliation. En achetant via ces liens, vous ne payez
        rien de plus ; une commission peut nous être versée et aide à financer le contenu
        éditorial indépendant.
      </p>
      <button
        type="button"
        className="transparency-close"
        aria-label="Fermer l’avertissement de transparence"
        onClick={close}
      >
        ×
      </button>
    </div>
  );
}
