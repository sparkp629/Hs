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
    author: "Thomas D.",
    initials: "TD",
    rating: 5,
    context: "Carpe · débutant",
    quote: "La checklist avant première session m'a évité d'oublier le détecteur. Première nuit sans casse.",
    verified: true,
  },
  {
    author: "Nadia M.",
    initials: "NM",
    rating: 4,
    context: "Carpe · 2 ans",
    quote: "Le comparatif canne 3 lbs vs 3,5 lbs m'a aidée à choisir selon mon étang. Explications claires.",
    verified: true,
  },
  {
    author: "Julien R.",
    initials: "JR",
    rating: 5,
    context: "Carpe · no-kill",
    quote: "L'annuaire m'a fait gagner un week-end : j'ai trouvé un étang no-kill ouvert près de chez moi.",
    verified: false,
  },
];

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner" aria-label="Matériel de pêche à la carpe">
        <ArticleImage
          src="/media/banner-peche.png"
          alt="Matériel de pêche à la carpe posé au sol : canne, moulinet et détecteur, sans poisson."
          caption=""
          priority
          fill
          overlay
          overlayTitle="Réussissez votre première carpe."
          overlayText="Canne, moulinet, tresse et étang : des guides comparatifs pour choisir le bon matériel selon votre plan d'eau — sans acheter à l'aveugle."
          overlayCta={{ href: "/etang-carpe-debutant", label: "Démarrer ma pêche →" }}
        />
      </section>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> La pêche à la carpe, simplement</span>
          <h1>Choisissez le <em>bon matériel</em>, pas le plus cher.</h1>
          <p>{site.description} Des réponses concrètes, sans jargon ni raccourci — canne, moulinet, tresse et amorce, comparés selon votre étang.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/etang-carpe-debutant">Démarrer ma pêche <span>→</span></Link>
            <Link className="text-button" href="/canne-carpe-distance">Voir le matériel essentiel</Link>
          </div>
          <div className="trust-row">
            <span><b>✓</b> Guides indépendants</span>
            <span><b>✓</b> Conseils vérifiés</span>
            <span><b>✓</b> Pensé débutants</span>
          </div>
        </div>
        <img className="hero-media" src="/media/etang-carpe-backdrop.png" alt="Étang à carpe ensoleillé, sans personne" width={840} height={605} />
      </section>

      <section className="quick-paths section-shell">
        <div className="section-heading">
          <span className="eyebrow">Par où commencer ?</span>
          <h2>Votre pêche, étape par étape</h2>
          <p>Choisissez le sujet qui correspond à votre situation aujourd'hui.</p>
        </div>
        <div className="path-grid">
          <Link href="/etang-carpe-debutant"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je me lance</strong><p>Étang, matériel, règles : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
          <Link href="/canne-carpe-distance"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je choisis mon matériel</strong><p>Canne, moulinet, tresse : l'adéquation selon la distance.</p><b>Découvrir →</b></Link>
          <Link href="/annuaire-etangs-nokill"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je cherche un étang</strong><p>No-kill, accès, saison : trouvez le bon plan d'eau.</p><b>Trouver →</b></Link>
          <Link href="/bouillette-saison"><span className="path-number">04</span><i className="path-icon">✦</i><strong>J'amorce</strong><p>Bouillette, parfums et saison : l'esche qui fonctionne.</p><b>Comparer →</b></Link>
        </div>
      </section>

      <section className="articles-section section-shell">
        <div className="section-heading split">
          <div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div>
          <Link href="/recherche?q=carpe" className="text-button">Tous les guides →</Link>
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
          text="Canne, moulinet, tresse : notre checklist explique quoi choisir selon votre étang."
          href="/canne-carpe-distance"
          label="Consulter la checklist"
        />
      </section>

      <Reviews
        intro="Des retours de pêcheurs qui ont préparé leur session avec nos guides. Les témoignages vérifiés proviennent d'achats effectués via nos liens."
        items={REVIEWS}
      />

      <BrandBanner partners={partners.partners} ctaHref="/canne-carpe-distance" ctaLabel="Voir le matériel recommandé" />

      <Newsletter />
    </>
  );
}
