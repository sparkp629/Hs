import Link from "next/link";

export interface Partner {
  slug: string;
  name: string;
  logo?: string;
  relation: string;
  commission_note?: string;
  active: boolean;
  since?: string;
}

/**
 * C5 — Barre des partenaires commerciaux (pied de page).
 * Information, sans attraction : n'utilise pas --c-accent.
 */
export function PartnersBar({ partners }: { partners: Partner[] }) {
  const active = partners.filter((p) => p.active);
  if (active.length === 0) return null;
  return (
    <section className="partners-bar" data-component="C5" aria-label="Partenaires commerciaux">
      <h2>Partenaires</h2>
      <ul>
        {active.map((p) => (
          <li key={p.slug}>
            <span className="partner-name">{p.name}</span>
            <span className="partner-relation">{p.relation}</span>
            {p.commission_note && p.commission_note.includes("DONNÉE") ? null : (
              <span className="partner-note">{p.commission_note}</span>
            )}
            {p.since && <span className="partner-since">depuis {p.since}</span>}
          </li>
        ))}
      </ul>
      <p className="partners-disclaimer">
        Les liens vers ces partenaires peuvent nous faire percevoir une commission, sans
        surcoût pour vous.
      </p>
    </section>
  );
}
