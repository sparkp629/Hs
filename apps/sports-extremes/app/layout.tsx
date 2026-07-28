import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { DaProvider, TransparencyBanner, SiteNav, PartnersBar } from "@hs/ui";
import partners from "@/data/partners.json";
import "@hs/ui/globals.css";
import "./globals.css";

const NAV = [
  ["Parachute", "/saut-parachute-reservation"],
  ["Canyoning", "/canyoning-encadrement"],
  ["Parapente", "/parapente-biplace-decouverte"],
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
            searchPlaceholder="Canyoning Hérault, saut à l'élastique, parapente biplace…"
          />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-shell">
              <div>
                <Link href="/" className="brand footer-brand">
                  Extr<em>emeGuide</em>
                </Link>
                <p>Des conseils calmes et fiables pour vivre vos premières expériences de sports extrêmes en sécurité.</p>
              </div>
              <div>
                <strong>Explorer</strong>
                <Link href="/preparer-premier-saut-parachute">Parachute</Link>
                <Link href="/parapente-biplace-decouverte">Parapente</Link>
                <Link href="/canyoning-encadrement">Canyoning</Link>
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
