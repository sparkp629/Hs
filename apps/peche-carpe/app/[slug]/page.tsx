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

// Blocs CTA injectables selon la stratégie de site
const CTA_BLOCKS: Record<string, string[]> = {
  "peche-carpe": ["critiques_de_choix", "erreurs_frequentes", "faq", "conclusion"],
};

// Mapping des libellés pédagogiques par bloc
const CTA_TITLES: Record<string, { eyebrow: string; title: string; text: string }> = {
  critiques_de_choix: {
    eyebrow: "Matériel testé · Amazon",
    title: "Notre sélection éditoriale",
    text: "Voici le matériel que nous avons retenu après comparaison des critères pratiques et du rapport qualité/prix.",
  },
  erreurs_frequentes: {
    eyebrow: "À éviter · Amazon",
    title: "Les pièges à connaître",
    text: "Ce que les débutants achètent souvent au mauvais moment ou pour le mauvais motif — et ce qu'il vaut mieux choisir.",
  },
  faq: {
    eyebrow: "Questions fréquentes · Amazon",
    title: "Tout est clair ?",
    text: "Voici les réponses aux questions qui reviennent le plus souvent, avec le matériel correspondant.",
  },
  conclusion: {
    eyebrow: "Lien rémunéré · Amazon",
    title: "Besoin de passer à l'action ?",
    text: "Vérifiez les options disponibles chez le marchand après avoir comparé les critères de ce guide.",
  },
};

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

  const HERO_IMG: Record<string, { src: string; alt: string }> = {
    "etang-carpe-debutant": { src: "/media/etang-carpe-backdrop.png", alt: "Étang à carpe no-kill" },
    "canne-carpe-distance": { src: "/media/canne-carpe-3lbs.png", alt: "Canne à carpe 3 lbs" },
    "annuaire-etangs-nokill": { src: "/media/etang-carpe-backdrop.png", alt: "Plan d'eau à carpe" },
    "bouillette-saison": { src: "/media/bouillette-carpe.png", alt: "Bouillette carpe" },
  };
  const hero = HERO_IMG[article.slug];

  // Injecte les blocs CTA dynamiques selon le slug
  const blocks = CTA_BLOCKS["peche-carpe"];
  const ctaComponents = blocks
    .filter((b) => {
      const link = merchantLink(article.slug, b, "peche-carpe");
      return link && link.length > 0;
    })
    .map((b) => {
      const link = merchantLink(article.slug, b, "peche-carpe");
      const label = ctaLabel(article.slug, b, "peche-carpe");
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

  return (
    <div className="article-layout">
    <article className="article-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
      <nav className="breadcrumb" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link><span>›</span><span>{article.cluster}</span></nav>
      <span className="eyebrow">{article.cluster}</span><h1>{article.title}</h1>
      {article.updated && (
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Mis à jour le {article.updated}</p>
      )}
      {hero && <img className="article-hero" src={hero.src} alt={hero.alt} width={1200} height={630} />}
      <AffiliateDisclosure />
      <ArticleEnhancements slug={article.slug} title={article.title} description={article.description} />
      <div dangerouslySetInnerHTML={{ __html: article.html }} />
      {ctaComponents}
      <InterSiteLinks slug={article.slug} siteKey="peche-carpe" />
    </article>
    <aside className="article-aside"><div className="aside-box"><strong>Dans ce guide</strong><p>Une réponse claire, des étapes concrètes et les erreurs fréquentes à éviter.</p><span>Lecture : 6-9 min</span></div><Link className="aside-help" href="/etang-carpe-debutant"><small>À lire aussi</small><strong>Bien démarrer la pêche à la carpe</strong><span>Voir le guide →</span></Link></aside>
    </div>
  );
}
