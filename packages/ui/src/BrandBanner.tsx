import Link from "next/link";
import type { Partner } from "./PartnersBar";

/**
 * BrandBanner — bandeau exposant les marques / marchands partenaires.
 * Réutilisable sur tous les sites. Affiche au moins un partenaire (même un
 * seul, comme demandé). Aucune attraction trompeuse : pas d'étoiles ni de
 * promesse de réduction. Le logo est optionnel (fallback = nom stylé).
 */
export function BrandBanner({ partners, ctaHref, ctaLabel }: {
  partners: Partner[];
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const active = partners.filter((p) => p.active);
  if (active.length === 0) return null;
  return (
    <section className="brand-banner" aria-label="Marques et marchands partenaires">
      <div className="brand-banner-shell">
        <div className="brand-banner-head">
          <span className="eyebrow">Marchands partenaires</span>
          <p>Nous sélectionnons les produits de façon indépendante. Quand vous commandez via nos liens, le marchand peut nous verser une commission, sans surcoût pour vous.</p>
        </div>
        <ul className="brand-banner-logos">
          {active.map((p) => (
            <li key={p.slug} className="brand-chip">
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="brand-logo" width={96} height={32} loading="lazy" />
              ) : (
                <span className="brand-logo-text">{p.name}</span>
              )}
              <span className="brand-relation">{p.relation}</span>
            </li>
          ))}
        </ul>
        {ctaHref && ctaLabel && (
          <Link href={ctaHref} className="button button-coral brand-banner-cta">{ctaLabel}</Link>
        )}
      </div>
    </section>
  );
}
