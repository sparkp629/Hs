import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Transparence",
  description: `Notre politique de transparence et d'affiliation pour ${site.name}.`,
  path: "/transparence",
});

export default function Transparence() {
  return (
    <article className="article-content">
      <span className="eyebrow">Transparence</span>
      <h1>Notre transparence</h1>
      <p>{site.affiliate.disclosure}</p>

      <h2>Ce que vous payez</h2>
      <p>
        Utiliser nos liens d’affiliation ne change rien au prix que vous payez chez le
        marchand. La commission éventuelle est prise en charge par le marchand, pas par vous.
      </p>

      <h2>Ce que nous recommandons</h2>
      <p>
        Nos conseils sont rédigés de façon indépendante. Nous recommandons un produit parce
        qu’il répond à un besoin réel, pas parce qu’il rapporte davantage. Quand une donnée
        chiffrée nous manque, nous le signalons au lieu de l’inventer.
      </p>

      <h2>Vos données</h2>
      <p>
        Voir notre <a href="/politique-confidentialite">politique de confidentialité</a>. Nous
        ne vendons aucune donnée personnelle.
      </p>
    </article>
  );
}
