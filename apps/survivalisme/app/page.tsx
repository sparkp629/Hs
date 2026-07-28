import Link from "next/link";
import { site } from "@/lib/site";
import { getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/ArticleCard";
import { AffiliateCta } from "@/components/AffiliateCta";
import { Newsletter } from "@/components/Newsletter";
import { ArticleImage } from "@/components/ArticleImage";
import { Reviews, BrandBanner } from "@hs/ui";
import partners from "@/data/partners.json";

const REVIEWS = [
  {
    author: "Nadia F.",
    initials: "NF",
    rating: 5,
    context: "Sac 72h · famille",
    quote: "La checklist du sac 72h m'a évité d'oublier le filtre à eau. Prêt en une après-midi.",
    verified: true,
  },
  {
    author: "Olivier G.",
    initials: "OG",
    rating: 4,
    context: "Filtre eau rando",
    quote: "Le comparatif de filtres m'a aidé à choisir un modèle fiable pour mes randos en autonomie.",
    verified: true,
  },
  {
    author: "Sophie M.",
    initials: "SM",
    rating: 5,
    context: "Lyophilisé réserve",
    quote: "La partie réserve lyophilisée m'a aidée à calculer la ration sans surstock inutile.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Sac d'urgence de survie">
        <ArticleImage
          src="/media/banner-survivalisme.png"
          alt="Sac d'urgence 72h ouvert au sol : eau, couverture de survie, lampe et filtre, sans personne."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Être prêt, sans parano."
          overlayText="Eau, sac 72h, lyophilisé : préparez l'essentiel de façon rationnelle — sans acheter pour ne rien utiliser."
          overlayCta={{ href: "/sac-urgence-72h", label: "Préparer mon sac →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> La préparation, simplement</span>
          <h1>L'<em>essentiel</em>, pas le superflu.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — eau, sac 72h et réserve, comparés rationnellement.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/sac-urgence-72h">Préparer mon sac <span>→</span></Link>
            <Link className="text-button" href="/filtre-eau-survie">Voir le filtre à eau</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Préparation rationnelle</span>
            <span><b>✓</b> Pensé famille</span>
          </div>
        </div>
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre préparation, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre situation aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/sac-urgence-72h"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je prépare mon sac</strong><p>Le contenu du sac 72h, sans oubli.</p><b>Commencer →</b></Link>
          <Link href="/filtre-eau-survie"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je filtre l'eau</strong><p>Filtres, capacité, entretien.</p><b>Découvrir →</b></Link>
          <Link href="/eau-courante-filtrer-randonnee"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je reste en eau</strong><p>Eau courante en randonnée.</p><b>Comprendre →</b></Link>
          <Link href="/lyophilise-25-ans"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je constitue ma réserve</strong><p>Lyophilisé : calculer la ration.</p><b>Comparer →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=survie" className="text-button">Tous les guides →</Link>
        </div>
        <div className="article-grid">
          {articles.slice(0, 6).map((article, index) => (
            <ArticleCard article={article} featured={index === 0} key={article.slug} />
          ))}
        </div>
      </section>

      <section className="section-shell">
        <AffiliateCta
          eyebrow="Sélection débutant"
          title="L'essentiel pour démarrer sans vous tromper"
          text="Sac 72h, filtre, réserve : notre checklist explique quoi choisir selon votre foyer."
          href="/sac-urgence-72h"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours de familles qui se sont préparées avec nos guides. Les témoignages vérifiés proviennent d'achats effectués via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/sac-urgence-72h" ctaLabel="Voir le matériel recommandé" />

      <Newsletter />
    </>
  );
}
