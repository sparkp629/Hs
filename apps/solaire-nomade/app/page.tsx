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
    author: "Lucas B.",
    initials: "LB",
    rating: 5,
    context: "Van · 200 W",
    quote: "Le calculateur d'autonomie m'a évité de surdimensionner la batterie. 200 W suffisent pour mon frigo.",
    verified: true,
  },
  {
    author: "Claire D.",
    initials: "CD",
    rating: 4,
    context: "Camping · MPPT",
    quote: "Le comparatif MPPT vs PWM m'a fait économiser sur 3 jours de festival. Le rendement en vaut la peine.",
    verified: true,
  },
  {
    author: "Hugo P.",
    initials: "HP",
    rating: 5,
    context: "Bateau · LiFePO4",
    quote: "Le guide LiFePO4 m'a rassuré sur la sécurité. J'ai choisi la bonne capacité du premier coup.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Station solaire portable">
        <ArticleImage
          src="/media/banner-solaire.png"
          alt="Station solaire portable posée au sol : panneau pliable, batterie et régulateur, sans personne."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Votre énergie, partout."
          overlayText="Panneau, régulateur, batterie : dimensionnez la bonne installation du premier coup — sans surcoût ni incompatibilité."
          overlayCta={{ href: "/kit-solaire-200w", label: "Dimensionner mon kit →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> Le solaire nomade, simplement</span>
          <h1>La <em>bonne installation</em>, pas la plus chère.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — panneau, régulateur et batterie, comparés selon votre autonomie.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/kit-solaire-200w">Démarrer mon kit <span>→</span></Link>
            <Link className="text-button" href="/mppt-vs-pwm">Voir le matériel essentiel</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Dimensionnement réel</span>
            <span><b>✓</b> Pensé autonomie</span>
          </div>
        </div>
        <img className="hero-media" src="/media/van-solaire-backdrop.png" alt="Fourgon avec panneau solaire sur le toit" width={840} height={605} />
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre installation, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre situation aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/kit-solaire-200w"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je me lance</strong><p>Kit, panneau, batterie : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
          <Link href="/mppt-vs-pwm"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je choisis mon régulateur</strong><p>MPPT ou PWM : le rendement qui compte.</p><b>Découvrir →</b></Link>
          <Link href="/batterie-lifepo4"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je comprends la batterie</strong><p>LiFePO4, cycles, sécurité : le cœur du système.</p><b>Comprendre →</b></Link>
          <Link href="/kit-solaire-200w"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je dimensionne</strong><p>Autonomie et marge : le calcul sans surcoût.</p><b>Comparer →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=solaire" className="text-button">Tous les guides →</Link>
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
          text="Panneau, régulateur, batterie : notre checklist explique quoi choisir selon votre autonomie."
          href="/kit-solaire-200w"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours d'utilisateurs qui ont dimensionné leur installation avec nos guides. Les témoignages vérifiés proviennent d'achats effectués via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/kit-solaire-200w" ctaLabel="Voir le matériel recommandé" />

      <Newsletter />
    </>
  );
}
