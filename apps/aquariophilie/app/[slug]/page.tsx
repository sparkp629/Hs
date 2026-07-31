import { notFound } from "next/navigation";
import { InterSiteLinks } from "@/components/InterSiteLinks";
import type { Metadata } from "next";
import { getAllSlugs, getArticle } from "@/lib/content";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { AffiliateCta } from "@/components/AffiliateCta";
import Link from "next/link";
import { ArticleEnhancements } from "@/components/ArticleEnhancements";
import { merchantLink, ctaLabel } from "@/lib/affiliate";
// === Stratégie CTA multiple - injecté par système d'orchestration ===
const CTA_BLOCKS: Record<string, string[]> = {
  "aquariophilie": ["critiques_de_choix", "erreurs_frequentes", "conclusion"],
};
const CTA_TITLES: Record<string, { eyebrow: string; title: string; text: string }> = {
  critiques_de_choix: { eyebrow: "Matériel testé · Amazon", title: "Notre sélection éditoriale", text: "Voici le matériel que nous avons retenu après comparaison des critères pratiques et du rapport qualité/prix." },
  erreurs_frequentes: { eyebrow: "À éviter · Amazon", title: "Les pièges à connaître", text: "Ce que les débutants achètent souvent au mauvais moment ou pour le mauvais motif — et ce qu'il vaut mieux choisir." },
  conclusion: { eyebrow: "Lien rémunéré · Amazon", title: "Besoin de passer à l'action ?", text: "Vérifiez les options disponibles chez le marchand après avoir comparé les critères de ce guide." }
};
// === Fin stratégie CTA ===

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
  const blocks = CTA_BLOCKS["aquariophilie"] || [];
  return blocks
    .filter((b) => {
      const link = merchantLink(article.slug, b, "aquariophilie");
      return link && link.length > 0;
    })
    .map((b) => {
      const link = merchantLink(article.slug, b, "aquariophilie");
      const label = ctaLabel(article.slug, b, "aquariophilie");
      const { eyebrow, title, text } = CTA_TITLES[b] || CTA_TITLES["conclusion"];
      return (
        <AffiliateCta
          key={b}
          block={b}
          eyebrow={eyebrow}
          title={title}
          text={text}
          href={link}
          label={label}
        />
      );
    });
})()}
      <InterSiteLinks slug={article.slug} siteKey="aquariophilie" />
    </article>
    <aside className="article-aside"><div className="aside-box"><strong>Dans ce guide</strong><p>Une réponse claire, des étapes concrètes et les erreurs fréquentes à éviter.</p><span>Lecture : 6–9 min</span></div><Link className="aside-help" href="/cycle-azote-aquarium"><small>À lire aussi</small><strong>Comprendre le cycle de l’azote</strong><span>Voir le guide →</span></Link></aside>
    </div>
  );
}
