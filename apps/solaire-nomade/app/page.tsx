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
        <ArticleImage src="/media/banner-solaire.png" alt="Station solaire portable posée au sol, panneau pliable, batterie et régulateur, sans personne." caption="" priority />
      </section>

      <section className="hero">
        <div className="hero-copy"><span className="eyebrow"><i /> Le solaire nomade, simplement</span><h1>De l'énergie au bord.<br /><em>Sans naviguer à vue.</em></h1><p>{site.description} Des réponses concrètes, sans jargon ni raccourci.</p><div className="hero-actions"><Link className="button button-primary" href="/kit-solaire-200w">Démarrer mon kit <span>→</span></Link><Link className="text-button" href="/mppt-vs-pwm">Voir le matériel essentiel</Link></div><div className="trust-row"><span><b>✓</b> Guides indépendants</span><span><b>✓</b> Conseils vérifiés</span><span><b>✓</b> Pensé débutants</span></div></div>
        <img className="hero-media" src="/media/van-solaire-backdrop.png" alt="Fourgon avec panneau solaire" width={840} height={605} />
      </section>

      <section className="quick-paths section-shell"><div className="section-heading"><span className="eyebrow">Par où commencer ?</span><h2>Votre installation, étape par étape</h2><p>Choisissez le sujet qui correspond à votre situation aujourd’hui.</p></div><div className="path-grid">
        <Link href="/kit-solaire-200w"><span className="path-number">01</span><i className="path-icon">⌂</i><strong>Je me lance</strong><p>Kit, panneau, batterie : partez sur de bonnes bases.</p><b>Commencer →</b></Link>
        <Link href="/mppt-vs-pwm"><span className="path-number">02</span><i className="path-icon">◖›</i><strong>Je choisis mon régulateur</strong><p>MPPT ou PWM : le rendement qui compte.</p><b>Découvrir →</b></Link>
        <Link href="/batterie-lifepo4"><span className="path-number">03</span><i className="path-icon">◌</i><strong>Je comprend la batterie</strong><p>LiFePO4, cycles, sécurité : le cœur du système.</p><b>Comprendre →</b></Link>
        <Link href="/kit-solaire-200w"><span className="path-number">04</span><i className="path-icon">✦</i><strong>Je dimensionne</strong><p>Autonomie et marge : le calcul sans surcoût.</p><b>Comparer →</b></Link>
      </div></section>

      <section className="articles-section section-shell"><div className="section-heading split"><div><span className="eyebrow">Guides du moment</span><h2>Les réponses que vous cherchez</h2></div><Link href="/recherche?q=solaire" className="text-button">Tous les guides →</Link></div><div className="article-grid">{articles.slice(0, 6).map((article, index) => <ArticleCard article={article} featured={index === 0} key={article.slug} />)}</div></section>

      <section className="section-shell"><AffiliateCta eyebrow="Sélection débutant" title="L’essentiel pour démarrer sans achat inutile" text="Panneau, régulateur, batterie : notre checklist explique quoi choisir selon votre autonomie." href="/kit-solaire-200w" label="Consulter la checklist" /></section>

      <Newsletter />
    </>
  );
}
