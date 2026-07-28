import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DaProvider, TransparencyBanner, SiteNav, PartnersBar } from "@hs/ui";
import partners from "@/data/partners.json";
import "@hs/ui/globals.css";
import "./globals.css";

const NAV = [
  ["Cardio", "/rameur-compact-appartement"],
  ["Musculation", "/halteres-ajustables"],
  ["Suivi", "/montre-connectee-sport"],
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
        <DaProvider family={8} accentOverride="#2FB6A8">
          <TransparencyBanner siteName={site.name} />
          <SiteNav
            siteName={site.name}
            items={NAV.map(([label, href]) => ({ label, href }))}
            searchPlaceholder="Tapis fitness, rameur compact, haltères ajustables…"
          />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-shell">
              <div>
                <Link href="/" className="brand footer-brand">
                  Fit<em>Home</em>
                </Link>
                <p>Des conseils calmes et fiables pour s'équiper et s'entraîner chez soi, en petit espace.</p>
              </div>
              <div>
                <strong>Explorer</strong>
                <Link href="/tapis-fitness-pliable">Bien choisir son tapis</Link>
                <Link href="/rameur-compact-appartement">Cardio en appartement</Link>
                <Link href="/halteres-ajustables">Musculation maison</Link>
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
