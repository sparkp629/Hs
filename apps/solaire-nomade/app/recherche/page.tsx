import Link from "next/link";
import { getAllArticles } from "@/lib/content";

export const metadata = { title: "Recherche" };

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? "").trim().toLocaleLowerCase("fr");
  const results = q ? getAllArticles().filter((article) => `${article.title} ${article.description} ${article.cluster}`.toLocaleLowerCase("fr").includes(q)) : [];
  return <div className="search-results"><span className="eyebrow">Bibliothèque SolaireGuide</span><h1>{q ? `Résultats pour « ${searchParams.q} »` : "Rechercher un guide"}</h1><p>{results.length} guide{results.length > 1 ? "s" : ""} trouvé{results.length > 1 ? "s" : ""}.</p><div className="result-list">{results.map((article) => <Link href={`/${article.slug}`} key={article.slug}><small>{article.cluster}</small><strong>{article.title}</strong><span>{article.description}</span></Link>)}</div>{q && results.length === 0 && <div className="empty-state">Essayez un terme plus simple, comme « filtre », « eau » ou « poisson ».</div>}</div>;
}
