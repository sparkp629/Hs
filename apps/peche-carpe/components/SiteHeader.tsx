"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const nav = [
  ["Débuter", "/etang-carpe-debutant"],
  ["Matériel", "/canne-carpe-distance"],
  ["Étangs", "/annuaire-etangs-nokill"],
  ["Bouillette", "/bouillette-saison"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (query.trim()) router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="CarpeGuide, accueil">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Carp<em>eGuide</em></span>
        </Link>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navigation principale">
          {nav.map(([label, href]) => (
            <Link className={pathname === href ? "active" : ""} href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="search-toggle" onClick={() => setSearchOpen(!searchOpen)} aria-expanded={searchOpen} aria-label="Rechercher">
            <span aria-hidden="true">⌕</span><span className="search-label">Rechercher</span>
          </button>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ouvrir le menu">{open ? "×" : "☰"}</button>
        </div>
      </div>
      {searchOpen && (
        <form className="search-panel" onSubmit={submit}>
          <label htmlFor="site-search">Que cherchez-vous pour votre pêche à la carpe ?</label>
          <div><input autoFocus id="site-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex. eau trouble, filtre, Betta…" /><button>Rechercher</button></div>
        </form>
      )}
    </header>
  );
}
