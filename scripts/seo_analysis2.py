#!/usr/bin/env python3
"""
Analyse SEO passe 2 (Haloscan) : rejoue les seeds NA de la passe 1 et ajoute
une longue traine (5-7 seeds supplementaires/niche) pour densifier l'analyse.
Lit la cle depuis HALOSCAN_API_KEY (env, exportee depuis ~/.claude.json).
Agrega volume / allintitle / kgr / cpc / competition et fusionne avec
data/seo-analysis.json (passe 1) dans data/seo-analysis-p2.json.
"""
import json, os, urllib.request, time

API = "https://api.haloscan.com/api"
KEY = os.environ.get("HALOSCAN_API_KEY")
if not KEY:
    raise SystemExit("HALOSCAN_API_KEY manquante")

UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

# Seeds complements : les 5 NA + longue traine par niche
EXTRA = {
    "peche-carpe": ["canne carpe 12 pieds", "carpe night market", "fil moulinet carpe", "confection bas de ligne", "amorce carpe maison", "debuter peche carpe"],
    "pieces-auto": ["plaquettes frein avant", "kit plaquettes frein", "feu Anti-brouillard", "capteur freinage ABS", "vidange huile moteur", "filtre a huile auto"],
    "solaire-nomade": ["kit solaire 200w", "batterie LiFePO4 12V", "panneau solaire flexible", "onduleur solaire 12V", "cendrier solaire camping", "chargeur solaire pliable"],
    "sport-indoor": ["velo d'appartement pliable", "velo elliptique", "banc de musculation", "elastique fitness", "corde a sauter fitness", "presse agrume electrique sport"],
    "sports-extremes": ["saut a l'elastique", "vol en parapente", "rafting riviere", "escalade falaise", "stage wingfoil", "bungee jump france"],
    "survivalisme": ["sac d'urgence 72h", "lyophilise 25 ans", "filtre eau gravitaire", "couverture de survie", "allumette storm", "kit premier secours survie"],
}

def overview(keyword):
    body = json.dumps({"keyword": keyword, "requested_data": ["metrics", "related_search"], "lang": "fr"}).encode()
    req = urllib.request.Request(f"{API}/keywords/overview", data=body, method="POST", headers={
        "haloscan-api-key": KEY, "accept": "application/json", "content-type": "application/json", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

def main():
    # Charger passe 1
    try:
        p1 = json.load(open("data/seo-analysis.json"))
    except Exception:
        p1 = {"niches": {}}
    out = {"niches": p1.get("niches", {}), "extra_generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
    for niche, seeds in EXTRA.items():
        print(f"\n=== {niche} (passe 2) ===")
        rows = []
        for s in seeds:
            try:
                d = overview(s)
            except Exception as e:
                print(f"  {s}: ERREUR {e}"); continue
            sm = d.get("seo_metrics", {})
            am_raw = d.get("ads_metrics", {})
            am = am_raw[0] if isinstance(am_raw, list) and am_raw else (am_raw if isinstance(am_raw, dict) else {})
            row = {"seed": s, "volume_seo": sm.get("volume"), "allintitle": sm.get("allintitle_count"),
                   "kgr": sm.get("kgr"), "cpc": am.get("cpc"), "competition_ads": am.get("competition"),
                   "volume_ads": am.get("volume")}
            rows.append(row)
            print(f"  {s:30} vol={row['volume_seo']} allintitle={row['allintitle']} kgr={row['kgr']} cpc={row['cpc']} comp={row['competition_ads']}")
            time.sleep(0.4)
        # merger dans la niche existante
        niche_data = out["niches"].setdefault(niche, {"seeds": [], "agg": {}})
        exist_seeds = {r["seed"] for r in niche_data.get("seeds", [])}
        for r in rows:
            if r["seed"] not in exist_seeds:
                niche_data["seeds"].append(r)
        # recalcul agg sur l'ensemble (passe1 + passe2)
        all_rows = niche_data["seeds"]
        vols = [r["volume_seo"] for r in all_rows if isinstance(r["volume_seo"], int)]
        allins = [r["allintitle"] for r in all_rows if isinstance(r["allintitle"], int)]
        cpcs = [r["cpc"] for r in all_rows if isinstance(r["cpc"], (int, float))]
        comps = [r["competition_ads"] for r in all_rows if isinstance(r["competition_ads"], (int, float))]
        opp = [r["seed"] for r in all_rows if isinstance(r["kgr"], (int, float)) and r["kgr"] < 100 and isinstance(r["volume_seo"], int) and r["volume_seo"] >= 100]
        niche_data["agg"] = {
            "seeds_count": len(all_rows),
            "volume_total_seo": sum(vols),
            "volume_moyen_seo": round(sum(vols)/len(vols), 1) if vols else None,
            "allintitle_moyen": round(sum(allins)/len(allins), 1) if allins else None,
            "cpc_moyen": round(sum(cpcs)/len(cpcs), 2) if cpcs else None,
            "competition_ads_moyenne": round(sum(comps)/len(comps), 2) if comps else None,
            "opportunites_faible_kgr": opp,
        }
    json.dump(out, open("data/seo-analysis-p2.json", "w"), ensure_ascii=False, indent=2)
    print("\nFusion ecrite dans data/seo-analysis-p2.json")

if __name__ == "__main__":
    main()
