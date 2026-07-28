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
    author: "Sarah M.",
    initials: "SM",
    rating: 5,
    context: "Appartement · rameur",
    quote: "Le comparatif rameur pliable m'a évité d'acheter un modèle qui ne passait pas sous mon lit. Parfait en 25 m².",
    verified: true,
  },
  {
    author: "Yanis K.",
    initials: "YK",
    rating: 4,
    context: "Haltères ajustables",
    quote: "Les haltères ajustables : un seul jeu pour toute ma progression. Le guide m'a aidé à choisir le pas de charge.",
    verified: true,
  },
  {
    author: "Élodie R.",
    initials: "ÉR",
    rating: 5,
    context: "Montre connectée",
    quote: "La section montre connectée m'a aidée à ne pas payer pour des fonctions que je n'utilise pas.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Coin fitness d'intérieur">
        <ArticleImage
          src="/media/banner-sport-indoor.png"
          alt="Coin fitness d'intérieur au sol : rameur pliable, haltères ajustables et tapis, sans personne."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Votre salle, chez vous."
          overlayText="Tapis, rameur, haltères, montre : choisissez le bon équipement pour petit espace — sans acheter à l'aveugle."
          overlayCta={{ href: "/tapis-fitness-pliable", label: "Équiper mon espace →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> Le sport indoor, simplement</span>
          <h1>Le <em>bon équipement</em>, pas le plus cher.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — tapis, rameur, haltères et montre, comparés pour petit espace.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/tapis-fitness-pliable">Choisir mon tapis <span>→</span></Link>
            <Link className="text-button" href="/rameur-compact-appartement">Voir le cardio compact</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Conseils vérifiés</span>
            <span><b>✓</b> Pensé petit espace</span>
          </div>
        </div>
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre entraînement, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre situation aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/tapis-fitness-pliable"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je protège mon sol</strong><p>Tapis, épaisseur, adhérence : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
          <Link href="/rameur-compact-appartement"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je fais du cardio</strong><p>Un rameur pliable qui se range sous un lit.</p><b>Découvrir →</b></Link>
          <Link href="/haltères-ajustables"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je muscle chez moi</strong><p>Haltères ajustables : un seul jeu, toute la progression.</p><b>Résoudre →</b></Link>
          <Link href="/montre-connectee-sport"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je mesure mes progrès</strong><p>Montre connectée : cardio, sommeil, séances.</p><b>Comparer →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=sport%20indoor" className="text-button">Tous les guides →</Link>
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
          title="L'essentiel pour démarrer sans achat inutile"
          text="Tapis, rameur ou haltères : notre checklist explique quoi choisir selon votre espace."
          href="/tapis-fitness-pliable"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours d'utilisateurs qui se sont équipés avec nos guides. Les témoignages vérifiés proviennent d'achats effectués via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/tapis-fitness-pliable" ctaLabel="Voir l'équipement recommandé" />

      <Newsletter />
    </>
  );
}
