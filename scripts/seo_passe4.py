#!/usr/bin/env python3
"""
Passe 4 SEO : continue l'analyse (donnees manquantes §rapport).
1) Survivalisme : tente variantes des seeds NA (Haloscan ne les indexe pas tels quels)
   + cartographie la longue traine via related_search sur les seeds qui marchent.
2) Plan editorial (longue traine) des 6 niches : related_search + related_question
   sur 1-2 seeds forts par niche -> idees de contenu.
Lit la cle depuis ~/.claude.json.
"""
import json, os, urllib.request, time
from urllib.parse import urlparse

cfg = json.load(open(os.path.expanduser("~/.claude.json")))
KEY = cfg["projects"]["/workspaces/Hs"]["mcpServers"]["haloscan"]["env"]["HALOSCAN_API_KEY"]
API = "https://api.haloscan.com/api"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

def call(keyword, data):
    body = json.dumps({"keyword": keyword, "requested_data": data, "lang": "fr"}).encode()
    req = urllib.request.Request(f"{API}/keywords/overview", data=body, method="POST", headers={
        "haloscan-api-key": KEY, "accept": "application/json", "content-type": "application/json", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

# 1) Variantes survivalisme NA
SURVIVAL_VARIANTS = {
    "sac d'urgence 72h": ["sac survie 72h", "sac de crise 72h", "kit survie 72h", "bagage survie 3 jours"],
    "lyophilise 25 ans": ["lyophilise militaire 25 ans", "ration lyophilisee longue conservation", "lyophilise secours 25 ans"],
    "filtre eau gravitaire": ["filtre eau survie gravitaire", "filtre a eau camping gravitaire", "filtre eau potable gravitaire"],
    "kit premier secours survie": ["kit premier secours complet", "trousse secours survie", "kit soin survie"],
}

# 2) Seeds forts par niche pour plan editorial
EDITORIAL = {
    "peche-carpe": ["canne carpe", "etang carpe"],
    "pieces-auto": ["ampoule H7 LED", "filtre habitacle"],
    "solaire-nomade": ["panneau solaire pliable", "batterie LiFePO4 12V"],
    "sport-indoor": ["rameur pliable", "velo elliptique"],
    "sports-extremes": ["canyoning", "saut en parachute"],
    "survivalisme": ["kit survie", "ration de survie"],
}

def main():
    out = {"survivalisme_variants": {}, "editorial_longtail": {}}
    # 1) variants
    print("=== SURVIVALISME : variantes des seeds NA ===")
    for base, variants in SURVIVAL_VARIANTS.items():
        found = []
        for v in variants:
            try:
                d = call(v, ["metrics"])
                sm = d.get("seo_metrics", {})
                if isinstance(sm.get("volume"), int):
                    found.append({"kw": v, "volume": sm.get("volume"), "kgr": sm.get("kgr"), "allintitle": sm.get("allintitle_count")})
                    print(f"  {base} -> '{v}': vol={sm.get('volume')} kgr={sm.get('kgr')}")
            except Exception as e:
                pass
            time.sleep(0.3)
        out["survivalisme_variants"][base] = found

    # 2) editorial longtail
    print("\n=== PLAN EDITORIAL (longue traine) par niche ===")
    for niche, seeds in EDITORIAL.items():
        print(f"\n-- {niche} --")
        nic = {"related_search": [], "questions": []}
        for s in seeds:
            try:
                d = call(s, ["related_search", "related_question"])
            except Exception as e:
                continue
            rs = d.get("related_search", {}).get("results", [])[:8]
            rq = d.get("related_question", {}).get("results", [])[:6]
            for r in rs:
                nic["related_search"].append(r.get("keyword"))
            for r in rq:
                nic["questions"].append(r.get("keyword"))
            print(f"  {s}: {len(rs)} related, {len(rq)} questions")
            time.sleep(0.4)
        out["editorial_longtail"][niche] = nic

    json.dump(out, open("data/seo-passe4.json", "w"), ensure_ascii=False, indent=2)
    print("\nPasse 4 ecrite dans data/seo-passe4.json")

if __name__ == "__main__":
    main()
