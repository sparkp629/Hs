#!/usr/bin/env python3
"""
Passe 3b SEO : composition SERP via API Haloscan.
Pour chaque seed representatif : recupere la derniere date SERP dispo, puis
serp/compare pour lister les domaines positionnes (fabricant / OPA / blog).
Lit la cle depuis ~/.claude.json.
"""
import json, os, urllib.request, time

cfg = json.load(open(os.path.expanduser("~/.claude.json")))
KEY = cfg["projects"]["/workspaces/Hs"]["mcpServers"]["haloscan"]["env"]["HALOSCAN_API_KEY"]
API = "https://api.haloscan.com/api"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

# 1-2 seeds representatifs par niche (ceux dont on veut connaitre la concurrence SERP)
TARGETS = {
    "peche-carpe": ["canne carpe", "moulinet carpe"],
    "pieces-auto": ["ampoule H7 LED", "plaquettes frein"],
    "solaire-nomade": ["panneau solaire pliable", "batterie LiFePO4 12V"],
    "sport-indoor": ["rameur pliable", "velo elliptique"],
    "sports-extremes": ["canyoning", "saut en parachute"],
    "survivalisme": ["kit survie", "ration de survie"],
}

def post(endpoint, body):
    req = urllib.request.Request(f"{API}{endpoint}", data=json.dumps(body).encode(), method="POST", headers={
        "haloscan-api-key": KEY, "accept": "application/json", "content-type": "application/json", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

def domain(url):
    try:
        from urllib.parse import urlparse
        return urlparse(url).netloc.replace("www.", "")
    except Exception:
        return "?"

def main():
    out = {}
    for niche, seeds in TARGETS.items():
        print(f"\n=== {niche} ===")
        rows = []
        for s in seeds:
            try:
                dates = post("/keywords/serp/availableDates", {"keyword": s, "lang": "fr"})
                avail = dates.get("available_search_dates", [])
                if not avail:
                    print(f"  {s}: pas de date SERP"); continue
                dmax = avail[-1]
                comp = post("/keywords/serp/compare", {"keyword": s, "serp_date": dmax, "lang": "fr"})
            except Exception as e:
                print(f"  {s}: ERR {e}"); continue
            # Extraire les domaines positionnes depuis results["old_serp"]
            domains = []
            try:
                for r in comp.get("results", {}).get("old_serp", [])[:8]:
                    domains.append({"pos": r.get("position"), "domain": domain(r.get("url", ""))})
            except Exception:
                pass
            if not domains:
                try:
                    for r in comp.get("results", [])[:8]:
                        domains.append({"pos": r.get("position"), "domain": domain(r.get("url", ""))})
                except Exception:
                    pass
            row = {"seed": s, "serp_date": dmax, "top_domains": domains}
            rows.append(row)
            print(f"  {s} (SERP {dmax}): {[d['domain'] for d in domains]}")
            time.sleep(0.5)
        out[niche] = rows
    json.dump(out, open("data/seo-serp-compo.json", "w"), ensure_ascii=False, indent=2)
    print("\nComposition SERP ecrite dans data/seo-serp-compo.json")

if __name__ == "__main__":
    main()
