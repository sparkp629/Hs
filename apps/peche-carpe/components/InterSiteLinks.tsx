import Link from "next/link";
import interSiteLinks from "@/data/inter-site-links.json";

type InterSiteLink = {
  target_site: string;
  target_slug: string;
  anchor: string;
  context: string;
  type: string;
};

// Configuration des domaines par site (à ajuster selon déploiement)
const SITE_DOMAINS: Record<string, string> = {
  "anti-blues": "https://anti-blues.fr",
  "aquariophilie": "https://aquariophilie.fr",
  "peche-carpe": "https://peche-carpe.fr",
  "pieces-auto": "https://pieces-auto.fr",
  "solaire-nomade": "https://solaire-nomade.fr",
  "sport-indoor": "https://sport-indoor.fr",
  "sports-extremes": "https://sports-extremes.fr",
  "survivalisme": "https://survivalisme.fr",
};

export type SiteConfig = {
  siteKey: string;
};

export function InterSiteLinks({ slug, siteKey }: SiteConfig & { slug: string }) {
  const links = getInterSiteLinks(slug, siteKey);
  if (!links || links.length === 0) return null;

  return (
    <aside className="inter-site-links">
      <div className="inter-site-header">
        <span className="inter-site-badge">Articles connexes</span>
        <small>Des réponses complémentaires sur d’autres thématiques du portefeuille</small>
      </div>
      <ul className="inter-site-list">
        {links.map((link, i) => {
          const domain = SITE_DOMAINS[link.target_site];
          // External link to another domain in the portfolio
          if (domain) {
            const href = `${domain}/${link.target_slug}`;
            return (
              <li key={`${link.target_site}-${link.target_slug}-${i}`} className="inter-site-item">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inter-site-anchor"
                >
                  <span className="inter-site-context">{link.context}</span>
                  <span className="inter-site-target">
                    <strong>{link.anchor}</strong>
                    <span className="inter-site-domain"> ({link.target_site.replace(/-/g, " ")})</span>
                  </span>
                </a>
              </li>
            );
          }
          // Same site fallback (internal link)
          return (
            <li key={`${link.target_site}-${link.target_slug}-${i}`} className="inter-site-item">
              <Link href={`/${link.target_slug}`} className="inter-site-anchor">
                <span className="inter-site-context">{link.context}</span>
                <span className="inter-site-target">
                  <strong>{link.anchor}</strong>
                  <span className="inter-site-domain"> ({link.target_site.replace(/-/g, " ")})</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export function getInterSiteLinks(slug: string, siteKey: string): InterSiteLink[] {
  try {
    const linksData = interSiteLinks as unknown as {
      inter_site_links: Record<string, Record<string, InterSiteLink[]>>;
    };
    const siteLinks = linksData?.inter_site_links?.[siteKey]?.[slug];
    if (!siteLinks) return [];
    return siteLinks;
  } catch {
    return [];
  }
}
