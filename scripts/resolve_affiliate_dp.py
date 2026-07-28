#!/usr/bin/env python3
"""
Script de reprise automatique des URLs affiliate-products.json.
Usage: python3 scripts/resolve_affiliate_dp.py --report

Lit tous les apps/*/data/affiliate-products.json, liste les entrées encore en
type=recherche (non service-non-amazon), et écrit un rapport JSON des slugs
restants dans /tmp/affiliate_remaining.json ainsi qu'un résumé.
Ce script ne fait PAS de recherche web (cela est géré par l'agent cron via web_search).
Il sert à auditer l'état et à produire la liste de travail.
"""
import json, os, glob, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def collect_remaining():
    remaining = {}  # app -> [(slug, url, intention)]
    for fp in sorted(glob.glob(os.path.join(REPO, "apps/*/data/affiliate-products.json"))):
        app = os.path.basename(os.path.dirname(os.path.dirname(fp)))
        try:
            d = json.load(open(fp))
        except Exception as e:
            print(f"ERREUR lecture {fp}: {e}", file=sys.stderr)
            continue
        for niche, sec in d.get("products", {}).items():
            for slug, entry in sec.items():
                if entry.get("type") == "recherche":
                    remaining.setdefault(app, []).append((
                        slug, entry.get("url", ""), entry.get("intention", "")
                    ))
    return remaining

def main():
    remaining = collect_remaining()
    total = sum(len(v) for v in remaining.values())
    out = {
        "total_remaining": total,
        "by_app": {a: [s for s, _, _ in v] for a, v in remaining.items()},
    }
    with open("/tmp/affiliate_remaining.json", "w") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"Slugs restants en type=recherche: {total}")
    for a, v in remaining.items():
        print(f"  {a}: {len(v)} -> {[s for s,_,_ in v]}")
    return total

if __name__ == "__main__":
    main()
