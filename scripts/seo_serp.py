#!/usr/bin/env python3
"""
Passe 3 SEO : exploite l'API Haloscan (creditKeyword dispo) pour completer
l'analyse C demandee par le client :
 1) rejouer les seeds NA (volumes manquants)
 2) recuperer la composition SERP (requested_data=["serp"]) pour voir qui
    positionne (fabricants / OPA / blogs) -> element clé du verdict de difficulte
Lit la cle depuis ~/.claude.json (meme source que le MCP haloscan).
"""
import json, os, urllib.request, time

cfg = json.load(open(os.path.expanduser("~/.claude.json")))
KEY = cfg["projects"]["/workspaces/Hs"]["mcpServers"]["haloscan"]["env"]["HALOSCAN_API_KEY"]
API = "https://api.haloscan.com/api"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

# Seeds NA a rejouer + ciblage SERP sur les opportunites des 6 niches
TARGETS = {
    "survivalisme": ["sac d'urgence 72h", "lyophilise 25 ans", "filtre eau gravitaire", "kit premier secours survie", "ration de survie", "kit survie", "couverture de survie"],
    "solaire-nomade": ["kit solaire 200w", "batterie LiFePO4 12V", "panneau solaire flexible", "chargeur solaire pliable"],
    "sport-indoor": ["velo d'appartement pliable", "velo elliptique", "banc de musculation"],
    "peche-carpe": ["moulinet carpe", "bouillette carpe", "bas de ligne carpe"],
    "pieces-auto": ["ampoule H7 LED", "pare chocs avant", "feu Anti-brouillard"],
    "sports-extremes": ["canyoning", "saut en parachute", "escalade falaise"],
}

def call(keyword, data):
    body = json.dumps({"keyword": keyword, "requested_data": data, "lang": "fr"}).encode()
    req = urllib.request.Request(f"{API}/keywords/overview", data=body, method="POST", headers={
        "haloscan-api-key": KEY, "accept": "application/json", "content-type": "application/json", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

def main():
    out = {}
    for niche, seeds in TARGETS.items():
        print(f"\n=== {niche} ===")
        rows = []
        for s in seeds:
            try:
                d = call(s, ["metrics", "serp", "related_search"])
            except Exception as e:
                print(f"  {s}: ERR {e}"); continue
            sm = d.get("seo_metrics", {})
            serp = d.get("serp", {})
            # top sites positionnes
            sites = []
            try:
                for r in serp.get("results", [])[:5]:
                    sites.append({"pos": r.get("position"), "url": r.get("url"), "title": (r.get("title") or "")[:60]})
            except Exception:
                pass
            row = {"seed": s, "volume_seo": sm.get("volume"), "allintitle": sm.get("allintitle_count"),
                   "kgr": sm.get("kgr"), "serp_top5": sites}
            rows.append(row)
            dom = [ (x["url"].split("/")[2] if x.get("url") else "?") for x in sites ]
            print(f"  {s:26} vol={row['volume_seo']} kgr={row['kgr']} -> SERP: {dom}")
            time.sleep(0.4)
        out[niche] = rows
    os.makedirs("data", exist_ok=True)
    json.dump(out, open("data/seo-serp.json", "w"), ensure_ascii=False, indent=2)
    print("\nSERP ecrit dans data/seo-serp.json")

if __name__ == "__main__":
    main()
