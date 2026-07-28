import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DaProvider, TransparencyBanner, SiteNav, PartnersBar } from "@hs/ui";
import partners from "@/data/partners.json";
import "@hs/ui/globals.css";
import "./globals.css";

const NAV = [
  ["Freinage", "/plaquettes-freins-compatibilite"],
  ["Éclairage", "/ampoule-phare-homologation"],
  ["Carrosserie", "/pare-chocs-entretien"],
] as const;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <DaProvider family={1} accentOverride="#B7472A">
          <TransparencyBanner siteName={site.name} />
          <SiteNav
            siteName={site.name}
            items={NAV.map(([label, href]) => ({ label, href }))}
            searchPlaceholder="Plaquettes Clio 4, réglage phare, prix pare-choc…"
          />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-shell">
              <div>
                <Link href="/" className="brand footer-brand">
                  Auto<em>Guide</em>
                </Link>
                <p>Des conseils calmes et fiables pour entretenir et réparer votre voiture, sans vous faire avoir.</p>
              </div>
              <div>
                <strong>Explorer</strong>
                <Link href="/plaquettes-freins-compatibilite">Freinage</Link>
                <Link href="/ampoule-phare-homologation">Éclairage</Link>
                <Link href="/pare-chocs-entretien">Carrosserie</Link>
              </div>
              <div>
                <strong>À propos</strong>
                <Link href="/a-propos">Notre méthode</Link>
                <Link href="/mentions-legales">Mentions légales</Link>
                <Link href="/politique-confidentialite">Confidentialité</Link>
                <Link href="/transparence">Transparence</Link>
                <span>Contact : {site.legal.contact}</span>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {site.name}</span>
              <span>{site.affiliate.disclosure}</span>
            </div>
          </footer>
          <PartnersBar partners={partners.partners} />
        </DaProvider>
      </body>
    </html>
  );
}
