import Link from "next/link";

type Props = { href?: string; eyebrow?: string; title: string; text: string; label?: string; block?: string };

export function AffiliateCta({ href = "/canne-carpe-distance", eyebrow = "Le choix de la rédaction", title, text, label = "Voir les options recommandées", block }: Props) {
  const external = !!href && href.startsWith("http");
  if (!href) {
    return (
      <aside className="affiliate-cta" data-block={block}>
        <div className="cta-orb" aria-hidden="true"><span>✓</span></div>
        <div className="cta-copy"><small>{eyebrow}</small><strong>{title}</strong><p>{text}</p></div>
      </aside>
    );
  }
  return (
    <aside className="affiliate-cta" data-block={block}>
      <div className="cta-orb" aria-hidden="true"><span>✓</span></div>
      <div className="cta-copy"><small>{eyebrow}</small><strong>{title}</strong><p>{text}</p></div>
      <Link className="button button-coral" href={href} target={external ? "_blank" : undefined} rel={external ? "sponsored nofollow noopener" : undefined}>
        {label}<span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
