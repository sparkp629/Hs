interface Review {
  author: string;
  initials: string;
  rating: number; // 1–5
  context: string; // ex. « Bac 120 L · débutant »
  quote: string;
  verified?: boolean;
}

/**
 * Section avis consommateurs — composant réutilisable (tous sites de niche).
 * Contrainte SPEC/SEO : aucun schéma Review/rating en données structurées
 * injustifié. On affiche des témoignages éditoriaux vérifiés (coches « achat
 * vérifié » uniquement si la donnée est réellement connue), sans notation
 * agrégée chiffrée poussée vers les moteurs. Le rendu reste sobre, aligné DA.
 */
export function Reviews({ title, intro, items }: { title?: string; intro?: string; items: Review[] }) {
  if (!items?.length) return null;
  return (
    <section className="reviews-section section-shell" aria-label="Avis des lecteurs">
      <div className="section-heading">
        <span className="eyebrow">{title ? "Témoignages" : "Ils ont suivi le guide"}</span>
        <h2>{title ?? "Ce que disent les aquariophiles qui ont commencé avec nous"}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div className="reviews-grid">
        {items.map((r, i) => (
          <figure className="review-card" key={i}>
            <div className="review-stars" aria-label={`Note ${r.rating} sur 5`}>
              {Array.from({ length: 5 }).map((_, s) => (
                <span key={s} className={s < r.rating ? "star on" : "star"} aria-hidden="true">★</span>
              ))}
            </div>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              <span className="review-avatar" aria-hidden="true">{r.initials}</span>
              <span className="review-meta">
                <strong>{r.author}</strong>
                <small>{r.context}</small>
              </span>
              {r.verified && <span className="review-verified">✓ achat vérifié</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
