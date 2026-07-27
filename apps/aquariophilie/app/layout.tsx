import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DaProvider, TransparencyBanner, SiteNav, PartnersBar } from "@hs/ui";
import partners from "@/data/partners.json";
import "@hs/ui/globals.css";
import "./globals.css";

const NAV = [
  ["Débuter", "/demarrer-premier-aquarium"],
  ["Poissons", "/poissons-eau-douce-debutant"],
  ["Eau & entretien", "/eau-aquarium-trouble"],
  ["Matériel", "/materiel-aquarium-debutant"],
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
        <DaProvider family={3} accentOverride="#E0B33C">
          <TransparencyBanner siteName={site.name} />
          <SiteNav
            siteName={site.name}
            items={NAV.map(([label, href]) => ({ label, href }))}
            searchPlaceholder="Filtre externe 300 L, chauffage 100 W, substrat…"
          />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-shell">
              <div>
                <Link href="/" className="brand footer-brand">
                  Aqua<em>Guide</em>
                </Link>
                <p>Des conseils calmes et fiables pour un aquarium vivant, équilibré et durable.</p>
              </div>
              <div>
                <strong>Explorer</strong>
                <Link href="/demarrer-premier-aquarium">Bien débuter</Link>
                <Link href="/poissons-eau-douce-debutant">Choisir ses poissons</Link>
                <Link href="/meilleur-filtre-aquarium">Guides matériel</Link>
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
