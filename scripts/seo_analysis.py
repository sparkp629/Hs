#!/usr/bin/env python3
"""
Analyse SEO des 6 niches nouvelles via l'API Haloscan.
Lit la clé depuis la var d'env HALOSCAN_API_KEY (exportée par le shell depuis
~/.claude.json > projects > /workspaces/Hs > mcpServers > haloscan > env).
Pour chaque seed de chaque niche, appelle POST /api/keywords/overview et agrège
volume / concurrence (allintitle) / KGR / CPC / competition.
Produit un rapport JSON dans data/seo-analysis.json et un résumé console.
"""
import json, os, urllib.request, urllib.error, time

API = "https://api.haloscan.com/api"
KEY = os.environ.get("HALOSCAN_API_KEY")
if not KEY:
    raise SystemExit("HALOSCAN_API_KEY manquante en env")

# Seeds représentatifs par niche (dérivés des slugs de contenu existants)
SEEDS = {
    "peche-carpe": ["canne carpe", "moulinet carpe", "bouillette carpe", "étang carpe", "bas de ligne carpe"],
    "pieces-auto": ["plaquettes frein", "ampoule H7 LED", "pare chocs avant", "feu arrière", "filtre habitacle"],
    "solaire-nomade": ["panneau solaire pliable", "kit solaire 200w", "régulateur MPPT", "batterie LiFePO4 12V", "panneau solaire van"],
    "sport-indoor": ["tapis de fitness", "rameur pliable", "haltères ajustables", "vélo d'appartement", "montre connectée sport"],
    "sports-extremes": ["saut en parachute", "parapente biplace", "canyoning", "stage parachute", "saut tandem"],
    "survivalisme": ["filtre à eau survie", "ration de survie", "sac d'urgence 72h", "lyophilisé 25 ans", "kit survie"],
}

def overview(keyword):
    url = f"{API}/keywords/overview"
    body = json.dumps({
        "keyword": keyword,
        "requested_data": ["metrics", "related_search", "related_question"],
        "lang": "fr",
    }).encode()
    req = urllib.request.Request(url, data=body, method="POST", headers={
        "haloscan-api-key": KEY,
        "accept": "application/json",
        "content-type": "application/json",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

def main():
    report = {"niches": {}, "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
    for niche, seeds in SEEDS.items():
        print(f"\n=== {niche} ===")
        rows = []
        for s in seeds:
            try:
                d = overview(s)
            except Exception as e:
                print(f"  {s}: ERREUR {e}")
                continue
            sm = d.get("seo_metrics", {})
            am_raw = d.get("ads_metrics", {})
            am = am_raw[0] if isinstance(am_raw, list) and am_raw else (am_raw if isinstance(am_raw, dict) else {})
            row = {
                "seed": s,
                "volume_seo": sm.get("volume"),
                "allintitle": sm.get("allintitle_count"),
                "kgr": sm.get("kgr"),
                "kvi": sm.get("keyword_visibility_index"),
                "cpc": am.get("cpc"),
                "competition_ads": am.get("competition"),
                "volume_ads": am.get("volume"),
            }
            rows.append(row)
            print(f"  {s:28} vol={row['volume_seo']} allintitle={row['allintitle']} kgr={row['kgr']} cpc={row['cpc']} comp={row['competition_ads']}")
            time.sleep(0.4)  # politesse API
        # Agrégation
        vols = [r["volume_seo"] for r in rows if isinstance(r["volume_seo"], int)]
        allins = [r["allintitle"] for r in rows if isinstance(r["allintitle"], int)]
        cpcs = [r["cpc"] for r in rows if isinstance(r["cpc"], (int, float))]
        comps = [r["competition_ads"] for r in rows if isinstance(r["competition_ads"], (int, float))]
        # Opportunité = seeds avec KGR faible (<100) et volume décent (>100)
        opp = [r for r in rows if isinstance(r["kgr"], (int, float)) and r["kgr"] < 100 and isinstance(r["volume_seo"], int) and r["volume_seo"] >= 100]
        report["niches"][niche] = {
            "seeds": rows,
            "agg": {
                "seeds_count": len(rows),
                "volume_total_seo": sum(vols),
                "volume_moyen_seo": round(sum(vols)/len(vols), 1) if vols else None,
                "allintitle_moyen": round(sum(allins)/len(allins), 1) if allins else None,
                "cpc_moyen": round(sum(cpcs)/len(cpcs), 2) if cpcs else None,
                "competition_ads_moyenne": round(sum(comps)/len(comps), 2) if comps else None,
                "opportunites_faible_kgr": [r["seed"] for r in opp],
            },
        }
    os.makedirs("data", exist_ok=True)
    with open("data/seo-analysis.json", "w") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print("\nRapport écrit dans data/seo-analysis.json")

if __name__ == "__main__":
    main()
