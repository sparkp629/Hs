import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site ${site.name}.`,
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <article>
      <h1>Mentions légales</h1>
      <h2>Éditeur</h2>
      <p>{site.legal.editeur} — Contact : {site.legal.contact}</p>
      <h2>Hébergeur</h2>
      <p>{site.legal.hebergeur}</p>
      <h2>Partenariats commerciaux</h2>
      <p>{site.affiliate.disclosure}</p>
      <h2>Propriété intellectuelle</h2>
      <p>L'ensemble des contenus de ce site est protégé. Toute reproduction sans autorisation est interdite.</p>
    </article>
  );
}
