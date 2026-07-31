import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DaProvider, TransparencyBanner, SiteNav, PartnersBar } from "@hs/ui";
import partners from "@/data/partners.json";
import "@hs/ui/globals.css";
import "./globals.css";

const NAV = [
  ["Débuter", "/etang-carpe-debutant"],
  ["Matériel", "/canne-carpe-distance"],
  ["Étangs", "/annuaire-etangs-nokill"],
  ["Bouillette", "/bouillette-saison"],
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
        <DaProvider family={3} accentOverride="#3E7F6B">
          <TransparencyBanner siteName={site.name} />
          <SiteNav
            siteName={site.name}
            items={NAV.map(([label, href]) => ({ label, href }))}
            searchPlaceholder="Étang carpe no-kill, canne 3 lbs, bouillette…"
          />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-shell">
              <div>
                <Link href="/" className="brand footer-brand">
                  Carp<em>eGuide</em>
                </Link>
                <p>Des conseils calmes et fiables pour réussir votre pêche à la carpe, du premier étang à la prise.</p>
              </div>
              <div>
                <strong>Explorer</strong>
                <Link href="/etang-carpe-debutant">Bien débuter</Link>
                <Link href="/canne-carpe-distance">Choisir son matériel</Link>
                <Link href="/annuaire-etangs-nokill">Trouver un étang</Link>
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
