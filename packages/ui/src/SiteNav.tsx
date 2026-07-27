"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

export interface NavItem {
  label: string;
  href: string;
}

/**
 * C2 — Navigation principale. Recherche interne sérialisée dans l'URL (?q=).
 * Mobile d'abord : menu repliable, un seul CTA persistant.
 */
export function SiteNav({
  siteName,
  items,
  searchPlaceholder,
}: {
  siteName: string;
  items: NavItem[];
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (query.trim()) router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="site-nav" data-component="C2">
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label={`${siteName}, accueil`}>
          <span>Aqua<em>Guide</em></span>
        </Link>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navigation principale">
          {items.map((it) => (
            <Link href={it.href} key={it.href} onClick={() => setOpen(false)}>
              {it.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="search-toggle"
            aria-expanded={searchOpen}
            aria-label="Rechercher"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <span aria-hidden="true">⌕</span>
            <span className="search-label">Rechercher</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label="Ouvrir le menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
      {searchOpen && (
        <form className="search-panel" onSubmit={submit}>
          <label htmlFor="site-search">{searchPlaceholder ?? "Que cherchez-vous ?"}</label>
          <div>
            <input
              autoFocus
              id="site-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder ?? "Votre recherche…"}
            />
            <button type="submit">Rechercher</button>
          </div>
        </form>
      )}
    </header>
  );
}
