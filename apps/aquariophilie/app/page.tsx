import Link from "next/link";
import { site } from "@/lib/site";
import { getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/ArticleCard";
import { AffiliateCta } from "@/components/AffiliateCta";
import { Newsletter } from "@/components/Newsletter";
import { ArticleImage } from "@/components/ArticleImage";

export default function Home() {
  const articles = getAllArticles();
  return (
    <>
      <section className="home-banner">
        <ArticleImage src="/media/banner-aquarium.png" alt="Aquarium d'eau douce planté, eau claire, équipement discret visible, sans poisson ni animal." caption="" priority />
      </section>

      <section className="hero">
        <div className="hero-copy"><span className="eyebrow"><i /> L’aquariophilie, simplement</span><h1>Un aquarium vivant.<br /><em>Sans naviguer à vue.</em></h1><p>{site.description} Des réponses concrètes, sans jargon ni raccourci.</p><div className="hero-actions"><Link className="button button-primary" href="/demarrer-premier-aquarium">Démarrer mon aquarium <span>→</span></Link><Link className="text-button" href="/materiel-aquarium-debutant">Voir le matériel essentiel</Link></div><div className="trust-row"><span><b>✓</b> Guides indépendants</span><span><b>✓</b> Conseils vérifiés</span><span><b>✓</b> Pensé débutants</span></div></div>
        <div className="hero-aquarium" aria-hidden="true"><div className="tank-light" /><div className="plant p1">⌇</div><div className="plant p2">⌇</div><div className="plant p3">⌇</div><div className="hero-fish f1">◖)))›</div><div className="hero-fish f2">◖))›</div><i className="pebble x1" /><i className="pebble x2" /><i className="pebble x3" /></div>
      </section>

      <section className="section-shell home-result">
        <ArticleImage src="/media/aquarium-plante-eau-claire.png" alt="Aquarium d’eau douce planté, eau claire, avec équipement visible, sans poisson ni animal." caption="Un aquarium équilibré : eau claire, plantes saines, équipement discret." />
      </section>

      <section className="quick-paths section-shell"><div className="section-heading"><span className="eyebrow">Par où commencer ?</span><h2>Votre aquarium, étape par étape</h2><p>Choisissez le sujet qui correspond à votre situation aujourd’hui.</p></div><div className="path-grid">
        <Link href="/demarrer-premier-aquarium"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je me lance</strong><p>Volume, emplacement, cycle : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
        <Link href="/poissons-eau-douce-debutant"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je choisis mes poissons</strong><p>Des espèces adaptées à votre bac et à votre niveau.</p><b>Découvrir →</b></Link>
        <Link href="/eau-aquarium-trouble"><span className="path-number">03</span><i className="path-icon">◌</i><strong>J’ai un problème d’eau</strong><p>Eau trouble, nitrites, pH : diagnostiquez avant d’agir.</p><b>Résoudre →</b></Link>
        <Link href="/materiel-aquarium-debutant"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je m’équipe</strong><p>Le matériel utile, comparé selon vos vrais besoins.</p><b>Comparer →</b></Link>
      </div></section>

      <section className="articles-section section-shell"><div className="section-heading split"><div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div><Link href="/recherche?q=aquarium" className="text-button">Tous les guides →</Link></div><div className="article-grid">{articles.slice(0, 6).map((article, index) => <ArticleCard article={article} featured={index === 0} key={article.slug} />)}</div></section>

      <section className="section-shell"><AffiliateCta eyebrow="Sélection débutant" title="L’essentiel pour démarrer sans achat inutile" text="Filtration, tests d’eau, chauffage : notre checklist explique quoi choisir selon votre volume." href="/materiel-aquarium-debutant" label="Consulter la checklist" /></section>

      <Newsletter />
    </>
  );
}
