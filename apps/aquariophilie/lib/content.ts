import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  cluster: string;
  updated: string;
};

export type Article = ArticleMeta & { html: string };

export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getArticle(slug: string): Article | null {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    cluster: String(data.cluster ?? "Divers"),
    updated: String(data.updated ?? ""),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getAllArticles(): Article[] {
  return getAllSlugs()
    .map(getArticle)
    .filter((a): a is Article => a !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
}
