import Link from "next/link";
import type { ArticleMeta } from "@/lib/content";

const tone: Record<string, string> = {
  "Eau & paramètres": "water",
  "Poissons": "fish",
  "Débuter": "plants",
  "Matériel": "gear",
  "Crevettes & invertébrés": "shrimp",
};

export function ArticleCard({ article, featured = false }: { article: ArticleMeta; featured?: boolean }) {
  const visual = tone[article.cluster] ?? "water";
  return (
    <article className={`article-card ${featured ? "featured" : ""}`}>
      <Link className={`card-visual ${visual}`} href={`/${article.slug}`} aria-label={article.title}>
        <span className="bubble b1" /><span className="bubble b2" /><span className="bubble b3" />
        <span className="visual-symbol" aria-hidden="true">{visual === "fish" ? "◖)))›" : visual === "gear" ? "✦" : visual === "shrimp" ? "⌁" : "⌇"}</span>
      </Link>
      <div className="card-body"><span className="card-tag">{article.cluster}</span><h3><Link href={`/${article.slug}`}>{article.title}</Link></h3><p>{article.description}</p><Link className="read-link" href={`/${article.slug}`}>Lire le guide <span>→</span></Link></div>
    </article>
  );
}
