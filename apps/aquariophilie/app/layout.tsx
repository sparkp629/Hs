import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { LeadCapture } from "@/components/LeadCapture";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-shell">
            <div><Link href="/" className="brand footer-brand">Aqua<em>Guide</em></Link><p>Des conseils calmes et fiables pour un aquarium vivant, équilibré et durable.</p></div>
            <div><strong>Explorer</strong><Link href="/demarrer-premier-aquarium">Bien débuter</Link><Link href="/poissons-eau-douce-debutant">Choisir ses poissons</Link><Link href="/meilleur-filtre-aquarium">Guides matériel</Link></div>
            <div><strong>À propos</strong><Link href="/a-propos">Notre méthode</Link><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-confidentialite">Confidentialité</Link><span>Contact : {site.legal.contact}</span></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>{site.affiliate.disclosure}</span></div>
        </footer>
        <LeadCapture />
      </body>
    </html>
  );
}
