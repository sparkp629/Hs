import Link from "next/link";
import Image from "next/image";
import type { ArticleMeta } from "@/lib/content";
import { cardImage } from "@/lib/card-images";

export function ArticleCard({ article, featured = false }: { article: ArticleMeta; featured?: boolean }) {
  const img = cardImage(article.slug);
  return (
    <article className={`article-card ${featured ? "featured" : ""}`}>
      <Link className="card-visual" href={`/${article.slug}`} aria-label={article.title}>
        {img ? (
          <Image src={img} alt={article.title} width={600} height={400} className="card-img" sizes="(max-width:768px) 100vw, 360px" />
        ) : (
          <span className="visual-symbol" aria-hidden="true">◖)))›</span>
        )}
      </Link>
      <div className="card-body"><span className="card-tag">{article.cluster}</span><h3><Link href={`/${article.slug}`}>{article.title}</Link></h3><p>{article.description}</p><Link className="read-link" href={`/${article.slug}`}>Lire le guide <span>→</span></Link></div>
    </article>
  );
}
