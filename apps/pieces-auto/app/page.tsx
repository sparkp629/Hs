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
    author: "Marc L.",
    initials: "ML",
    rating: 5,
    context: "Clio 4 · freinage",
    quote: "Le guide de compatibilité m'a évité de commander la mauvaise référence de plaquettes. Premier montage réussi.",
    verified: true,
  },
  {
    author: "Amélie V.",
    initials: "AV",
    rating: 4,
    context: "Golf 7 · éclairage",
    quote: "Le comparatif d'ampoules LED homologuées m'a aidée à rester dans la légalité. Éclairage nettement meilleur.",
    verified: true,
  },
  {
    author: "Karim S.",
    initials: "KS",
    rating: 5,
    context: "308 · carrosserie",
    quote: "La checklist avant de changer un pare-chocs m'a fait gagner une demi-journée au garage.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Pièces auto neuves">
        <ArticleImage
          src="/media/banner-pieces.png"
          alt="Pièces auto neuves posées au sol : disques de frein, plaquettes, ampoule et clé, sans personne."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Réparez juste, pas au prix fort."
          overlayText="Plaquettes, ampoules, pare-chocs : identifiez la bonne référence et le bon prix avant de commander — pièces compatibles, pas de retour inutile."
          overlayCta={{ href: "/plaquettes-freins-compatibilite", label: "Trouver la pièce →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> L'auto, simplement</span>
          <h1>La <em>bonne pièce</em>, au bon prix.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — compatibilité, prix et difficulté de remplacement, comparés par pièce.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/plaquettes-freins-compatibilite">Choisir mes plaquettes <span>→</span></Link>
            <Link className="text-button" href="/ampoule-phare-homologation">Voir l'éclairage</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Référence vérifiée</span>
            <span><b>✓</b> Pensé bricoleur</span>
          </div>
        </div>
        <div className="hero-media" aria-hidden="true">
          <span className="hero-glyph">🔧</span>
        </div>
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre voiture, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre intervention aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/plaquettes-freins-compatibilite"><span className="path-number">01</span><i className="path-icon">◖›</i><strong>Je freine</strong><p>Plaquettes, référence, prix : la pièce adaptée à votre modèle.</p><b>Choisir →</b></Link>
          <Link href="/ampoule-phare-homologation"><span className="path-number">02</span><i className="path-icon">✦</i><strong>J'éclaire</strong><p>Ampoule LED homologuée : légale et performante.</p><b>Comparer →</b></Link>
          <Link href="/pare-chocs-entretien"><span className="path-number">03</span><i className="path-icon">⌂</i><strong>Je répare</strong><p>Pare-chocs : choix, peinture et pose.</p><b>Voir →</b></Link>
          <Link href="/changer-plaquettes-soi-meme-outils"><span className="path-number">04</span><i className="path-icon">⚙</i><strong>Je me forme</strong><p>Outils et gestes pour changer soi-même.</p><b>Apprendre →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=pi%C3%A8ce" className="text-button">Tous les guides →</Link>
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
          title="L'essentiel pour ne pas vous tromper de référence"
          text="Plaquettes, ampoules, pare-chocs : notre checklist explique quoi vérifier selon votre véhicule."
          href="/plaquettes-freins-compatibilite"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours d'automobilistes qui ont commandé la bonne pièce avec nos guides. Les témoignages vérifiés proviennent d'achats effectués via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/plaquettes-freins-compatibilite" ctaLabel="Voir les pièces recommandées" />

      <Newsletter />
    </>
  );
}
