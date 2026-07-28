import Link from "next/link";
import { site } from "@/lib/site";
import { getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/ArticleCard";
import { AffiliateCta } from "@/components/AffiliateCta";
import { Newsletter } from "@/components/Newsletter";

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow"><i /> Le sport indoor, simplement</span><h1>Vous entraîner chez vous.<br /><em>Sans vous tromper d'équipement.</em></h1><p>{site.description} Des réponses concrètes, sans jargon ni raccourci.</p><div className="hero-actions"><Link className="button button-primary" href="/tapis-fitness-pliable">Choisir mon tapis <span>→</span></Link><Link className="text-button" href="/rameur-compact-appartement">Voir le cardio compact</Link></div><div className="trust-row"><span><b>✓</b> Guides indépendants</span><span><b>✓</b> Conseils vérifiés</span><span><b>✓</b> Pensé petit espace</span></div></div>
        <div className="hero-aquarium" aria-hidden="true"><div className="tank-light" /><div className="plant p1">⌇</div><div className="plant p2">⌇</div><div className="plant p3">⌇</div><div className="hero-fish f1">◖)))›</div><div className="hero-fish f2">◖))›</div><i className="pebble x1" /><i className="pebble x2" /><i className="pebble x3" /></div>
      </section>

      <section className="quick-paths section-shell"><div className="section-heading"><span className="eyebrow">Par où commencer ?</span><h2>Votre entraînement, étape par étape</h2><p>Choisissez le sujet qui correspond à votre situation aujourd'hui.</p></div><div className="path-grid">
        <Link href="/tapis-fitness-pliable"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je protège mon sol</strong><p>Tapis, épaisseur, adhérence : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
        <Link href="/rameur-compact-appartement"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je fais du cardio</strong><p>Un rameur pliable qui se range sous un lit.</p><b>Découvrir →</b></Link>
        <Link href="/haltères-ajustables"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je muscle chez moi</strong><p>Haltères ajustables : un seul jeu, toute la progression.</p><b>Résoudre →</b></Link>
        <Link href="/montre-connectee-sport"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je mesure mes progrès</strong><p>Montre connectée : cardio, sommeil, séances.</p><b>Comparer →</b></Link>
      </div></section>

      <section className="articles-section section-shell"><div className="section-heading split"><div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div><Link href="/recherche?q=sport%20indoor" className="text-button">Tous les guides →</Link></div><div className="article-grid">{articles.slice(0, 6).map((article, index) => <ArticleCard article={article} featured={index === 0} key={article.slug} />)}</div></section>

      <section className="section-shell"><AffiliateCta eyebrow="Sélection débutant" title="L'essentiel pour démarrer sans achat inutile" text="Tapis, rameur ou haltères : notre checklist explique quoi choisir selon votre espace." href="/tapis-fitness-pliable" label="Consulter la checklist" /></section>

      <Newsletter />
    </>
  );
}
