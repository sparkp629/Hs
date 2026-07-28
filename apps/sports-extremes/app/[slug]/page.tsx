import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllSlugs, getArticle } from "@/lib/content";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { AffiliateCta } from "@/components/AffiliateCta";
import Link from "next/link";
import { ArticleEnhancements } from "@/components/ArticleEnhancements";
import { merchantLink } from "@/lib/affiliate";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.description, path: `/${article.slug}` });
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  return (
    <div className="article-layout">
    <article className="article-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
      <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span>›</span><span>{article.cluster}</span></nav>
      <span className="eyebrow">{article.cluster}</span><h1>{article.title}</h1>
      {article.updated && (
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Mis à jour le {article.updated}</p>
      )}
      <AffiliateDisclosure />
      <ArticleEnhancements slug={article.slug} title={article.title} description={article.description} />
      <div dangerouslySetInnerHTML={{ __html: article.html }} />
      {(() => {
        const serviceSlugs = ["saut-parachute-reservation", "parapente-biplace-decouverte", "canyoning-encadrement"];
        const isService = serviceSlugs.includes(article.slug);
        return (
          <AffiliateCta
            eyebrow={isService ? "Prestation encadrée" : "Lien rémunéré · Amazon"}
            title={isService ? "Prêt à réserver votre activité ?" : "Besoin de passer à l’action ?"}
            text={isService ? "Comparez les prestataires certifiés (brevet d’État, avis vérifiés) avant de réserver votre session." : "Vérifiez les options disponibles chez le marchand après avoir comparé les critères de ce guide."}
            href={merchantLink(article.slug)}
            label="Voir le prix et la disponibilité"
          />
        );
      })()}
    </article>
    <aside className="article-aside"><div className="aside-box"><strong>Dans ce guide</strong><p>Une réponse claire, des étapes concrètes et les erreurs fréquentes à éviter.</p><span>Lecture : 6–9 min</span></div><Link className="aside-help" href="/parapente-biplace-decouverte"><small>À lire aussi</small><strong>Découvrir le parapente en biplace</strong><span>Voir le guide →</span></Link></aside>
    </div>
  );
}
