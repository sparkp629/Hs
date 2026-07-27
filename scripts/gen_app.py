#!/usr/bin/env python3
"""Génère une app Next.js complète à partir du modèle apps/aquariophilie.
Usage: python3 scripts/gen_app.py <cible> <marque> <famille> <accent> <domain> <placeholder_recherche>
Ex: python3 scripts/gen_app.py peche-carpe CarpeGuide 3 #3E7F6B https://carpeguide.example "Étang carpe no-kill, canne 3 lbs…"
"""
import sys, os, shutil, re

SRC = "apps/aquariophilie"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    if len(sys.argv) < 7:
        print("usage: gen_app.py <cible> <marque> <famille> <accent> <domain> <placeholder>")
        sys.exit(1)
    target, brand, fam, accent, domain, ph = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5], sys.argv[6]
    dst = os.path.join(ROOT, "apps", target)
    if os.path.exists(dst):
        print(f"!! {dst} existe déjà — abandon"); sys.exit(1)
    shutil.copytree(os.path.join(ROOT, SRC), dst)
    print(f"copié {SRC} -> {dst}")

    # Couleurs de la famille (TABLE A) pour le globals.css local
    FAM_COLORS = {
        "1": ("#B7472A", "#0E1113", "#171B1E", "#ECEDEB", "#8B9296", "#2A3034", "#ECEDEB"),
        "3": ("#3E7F6B", "#071A22", "#0D2731", "#E4F0F2", "#7FA0A8", "#143A47", "#E4F0F2"),
        "5": ("#1E4FD8", "#E6E7E4", "#FFFFFF", "#17191A", "#5C6164", "#C9CCCB", "#17191A"),
        "6": ("#D8A62C", "#1A1013", "#241619", "#F0E7E4", "#A08D89", "#2E1E22", "#F0E7E4"),
        "8": ("#2FB6A8", "#0C1524", "#132034", "#EAF0F8", "#8296B0", "#1E2E48", "#EAF0F8"),
    }
    coral, bg, surface, ink, muted, line, white = FAM_COLORS.get(fam, FAM_COLORS["3"])

    # Remplacements texte
    repl = [
        ("Aqua<em>Guide</em>", f"{brand[:4]}<em>{brand[4:]}</em>"),
        ("AquaGuide", brand),
        ("aquaguide.example", domain.replace("https://", "")),
        ('family={3} accentOverride="#E0B33C"', f'family={{{fam}}} accentOverride="{accent}"'),
        ('searchPlaceholder="Filtre externe 300 L, chauffage 100 W, substrat…"',
         f'searchPlaceholder="{ph}"'),
        ('"https://aquaguide.example"', f'"{domain}"'),
    ]

    for dirpath, _, files in os.walk(dst):
        for f in files:
            p = os.path.join(dirpath, f)
            if f.endswith((".tsx", ".ts", ".json", ".css", ".md", ".mjs")):
                try:
                    with open(p, encoding="utf-8") as fh:
                        txt = fh.read()
                except Exception:
                    continue
                orig = txt
                for a, b in repl:
                    txt = txt.replace(a, b)
                # globals.css local : remplacer le bloc :root des couleurs maison
                if f == "globals.css":
                    txt = re.sub(
                        r":root\{[^}]*\}",
                        f":root{{--ink:{ink};--deep:{bg};--teal:{coral};--mint:{surface};--foam:{surface};--coral:{coral};--sand:{surface};--muted:{muted};--line:{line};--white:{white};--shadow:0 18px 50px rgba(0,0,0,.09)}}",
                        txt, count=1)
                if txt != orig:
                    with open(p, "w", encoding="utf-8") as fh:
                        fh.write(txt)
    print(f"substitutions appliquées pour {brand}")

    # config.json (domain + nom)
    cfg = os.path.join(dst, "config.json")
    if os.path.exists(cfg):
        with open(cfg, encoding="utf-8") as fh:
            c = fh.read()
        c = c.replace('"AquaGuide"', f'"{brand}"')
        c = c.replace('"Aquariophilie eau douce"', f'"{brand}"')
        c = c.replace('"https://aquaguide.example"', f'"{domain}"')
        c = c.replace("Guides d'aquariophilie eau douce pour débutants", f"{brand} - guides")
        c = c.replace("Conseils clairs pour démarrer et entretenir votre aquarium d'eau douce : poissons, matériel, paramètres de l'eau.",
                      f"Guides pratiques pour {brand}.")
        with open(cfg, "w", encoding="utf-8") as fh:
            fh.write(c)
        print("config.json mis à jour")

    print(f"APP {target} prête (reste à adapter le contenu markdown + NAV).")

if __name__ == "__main__":
    main()
