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
    author: "Thomas L.",
    initials: "TL",
    rating: 5,
    context: "Parachute · 1er saut",
    quote: "Le guide du 1er saut m'a rassuré sur le déroulé. J'ai réservé en connaissance de cause, sans stress inutile.",
    verified: true,
  },
  {
    author: "Inès B.",
    initials: "IB",
    rating: 4,
    context: "Parapente biplace",
    quote: "Comparer les centres par région m'a fait gagner du temps et trouver un vol au lever du soleil.",
    verified: true,
  },
  {
    author: "Marc D.",
    initials: "MD",
    rating: 5,
    context: "Canyoning encadré",
    quote: "La partie encadrement m'a aidé à choisir une sortie adaptée à mon niveau, pas au-dessus.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Équipement de sports extrêmes">
        <ArticleImage
          src="/media/banner-sports.png"
          alt="Équipement de parachutisme posé au sol : parachute, casque et masque, sans personne."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Votre premier saut, sans à-coup."
          overlayText="Parachute, parapente, canyoning : comprenez le déroulé et choisissez l'encadrement avant de réserver — en toute sérénité."
          overlayCta={{ href: "/preparer-premier-saut-parachute", label: "Préparer mon saut →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> Les sports extrêmes, simplement</span>
          <h1>Vivre l'<em>expérience</em>, pas le doute.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — parachute, parapente et canyoning, comparés et encadrés.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/preparer-premier-saut-parachute">Préparer mon saut <span>→</span></Link>
            <Link className="text-button" href="/choisir-centre-parachute-region">Choisir mon centre</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Encadrement vérifié</span>
            <span><b>✓</b> Pensé première fois</span>
          </div>
        </div>
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre aventure, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre projet aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/preparer-premier-saut-parachute"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je saute</strong><p>Le déroulé du 1er saut, sans surprise.</p><b>Commencer →</b></Link>
          <Link href="/choisir-centre-parachute-region"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je choisis un centre</strong><p>Comparer les centres par région.</p><b>Découvrir →</b></Link>
          <Link href="/parapente-biplace-decouverte"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je survole</strong><p>Parapente biplace : la découverte en vol.</p><b>Comprendre →</b></Link>
          <Link href="/canyoning-encadrement"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je descends</strong><p>Canyoning encadré : le bon niveau.</p><b>Comparer →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=sport%20extr%C3%AAme" className="text-button">Tous les guides →</Link>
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
          title="L'essentiel pour réserver sans vous tromper"
          text="Parachute, parapente, canyoning : notre checklist explique quoi vérifier avant de réserver."
          href="/preparer-premier-saut-parachute"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours d'aventuriers qui se sont lancés avec nos guides. Les témoignages vérifiés proviennent de réservations effectuées via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/preparer-premier-saut-parachute" ctaLabel="Voir les prestataires recommandés" />

      <Newsletter />
    </>
  );
}
