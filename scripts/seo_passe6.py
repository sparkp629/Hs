#!/usr/bin/env python3
"""
Passe 6 SEO : volumes reels de la longue traine (related_search passe 4) via
Haloscan /keywords/overview, puis modele financier consolidé (seeds + longue
traine) pour l'objectif 1000 EUR net/mois.

Combine les seeds valides (passes 1-2) + les mots de longue traine (passe 4)
dont on mesure ici le volume/kgr. Produit data/seo-passe6.json et met a jour
le modele de la passe 5 (data/seo-passe5.json conserve en brut).

Regles : 3 scenarii commission 7/10/15 % ; CPC != commission ; volume !=
potentiel commercial ; NA signales.
"""
import json, os, urllib.request, time
from urllib.parse import urlparse

cfg = json.load(open(os.path.expanduser("~/.claude.json")))
KEY = cfg["projects"]["/workspaces/Hs"]["mcpServers"]["haloscan"]["env"]["HALOSCAN_API_KEY"]
API = "https://api.haloscan.com/api"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

# Hypothese de modele (identiques passe 5)
CONV = {"prudent": 0.015, "central": 0.02, "optimiste": 0.03}
CTR_REAL = 0.12
NET_TARGET = 1000.0
AOV = {"peche-carpe": 80.0, "pieces-auto": 45.0, "solaire-nomade": 180.0,
       "sport-indoor": 120.0, "survivalisme": 70.0}
SCEN = {"prudent": 0.07, "central": 0.10, "optimiste": 0.15}

D1 = json.load(open("/workspaces/Hs/data/seo-analysis.json"))
D2 = json.load(open("/workspaces/Hs/data/seo-analysis-p2.json"))
P4 = json.load(open("/workspaces/Hs/data/seo-passe4.json"))

def call(keyword, data):
    body = json.dumps({"keyword": keyword, "requested_data": data, "lang": "fr"}).encode()
    req = urllib.request.Request(f"{API}/keywords/overview", data=body, method="POST", headers={
        "haloscan-api-key": KEY, "accept": "application/json",
        "content-type": "application/json", "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

def seeds_valides(niche):
    seen = {}
    for src in (D1, D2):
        for s in src["niches"].get(niche, {}).get("seeds", []):
            seed = s.get("seed")
            if not seed:
                continue
            v = s.get("volume_seo")
            if isinstance(v, (int, float)) and v is not None:
                rec = dict(s)
                kgr = s.get("kgr")
                rec["kgr_num"] = float(kgr) if isinstance(kgr, (int, float)) else None
                rec["volume_num"] = float(v)
                seen[seed] = rec
    return list(seen.values())

def main():
    lt = P4["editorial_longtail"]
    longtail_measured = {}
    credit_before = None
    print("=== Mesure volumes longue traine (passe 6) ===")
    for niche, v in lt.items():
        print(f"\n-- {niche} --")
        words = [x for x in ((v.get('related_search') or []) + (v.get('questions') or [])) if x]
        longtail_measured[niche] = []
        for w in words:
            try:
                d = call(w, ["metrics"])
                sm = d.get("seo_metrics", {})
                vol = sm.get("volume")
                kgr = sm.get("kgr")
                rec = {"kw": w, "volume": vol, "kgr": kgr,
                       "allintitle": sm.get("allintitle_count"),
                       "cpc": sm.get("cpc")}
                longtail_measured[niche].append(rec)
                if isinstance(vol, int):
                    print(f"  '{w}': vol={vol} kgr={kgr}")
            except Exception as e:
                longtail_measured[niche].append({"kw": w, "volume": "NA", "kgr": "NA", "err": str(e)[:60]})
            time.sleep(0.35)

    json.dump(longtail_measured, open("/workspaces/Hs/data/seo-passe6.json", "w"),
              ensure_ascii=False, indent=2)
    print("\nVolumes longue traine ecrits -> data/seo-passe6.json")

    # --- Modele financier combine (seeds + longue traine) ---
    out = {"hypotheses": {"conversion": CONV, "ctr_part_de_voix": CTR_REAL,
                          "net_target_eur": NET_TARGET, "aov_hypothetique": AOV,
                          "commission_scenarii": SCEN},
           "niches": {}, "manquantes": {}}
    for niche in AOV:
        seeds = seeds_valides(niche)
        lt_m = [r for r in longtail_measured.get(niche, []) if isinstance(r.get("volume"), int)]
        # volume total combiné (seeds + LT), dedupe par mot exact
        pool = {}
        for s in seeds:
            pool[s["seed"]] = s["volume_num"]
        for r in lt_m:
            if r["kw"] not in pool:
                pool[r["kw"]] = r["volume"]
        vol_total = sum(pool.values())
        n_mots = len(pool)
        # trafic atteignable si toutes pages positionnées
        trafic = vol_total * CTR_REAL
        aov = AOV[niche]
        res = {}
        for nom, r in SCEN.items():
            comm = aov * r
            ventes = NET_TARGET / comm
            conv = CONV[nom]
            sess_req = ventes / conv
            pages = (sess_req / (trafic / n_mots)) if trafic > 0 and n_mots else None
            res[nom] = {
                "commission_eur_par_vente": round(comm, 2),
                "ventes_mois_requises": round(ventes, 1),
                "sessions_mois_requises": round(sess_req),
                "pages_requises_estimees": round(pages, 1) if pages else None,
                "niche_seule_suffit": (trafic >= sess_req) if trafic else False,
            }
        res["_trafic_niche_si_toutes_pages_ok"] = round(trafic)
        res["_mots_total_pool"] = n_mots
        out["niches"][niche] = {
            "seeds_valides": len(seeds),
            "longue_traine_mesuree": len(lt_m),
            "mots_total_pool": n_mots,
            "volume_total_pool_mois": int(vol_total),
            "trafic_atteignable_mois": round(trafic),
            "modele": res,
        }
        na = [r["kw"] for r in longtail_measured.get(niche, []) if r.get("volume") == "NA"]
        if na:
            out["manquantes"][niche] = na

    out["niches"]["sports-extremes"] = {"monetisation": "prestations hors Amazon",
        "longue_traine_mesuree": len([r for r in longtail_measured.get("sports-extremes", []) if isinstance(r.get("volume"), int)]),
        "modele": "exclue perimetre Amazon - partenaires prestataires directs"}

    json.dump(out, open("/workspaces/Hs/data/seo-passe6-modele.json", "w"), ensure_ascii=False, indent=2)
    print("Modele combine ecrit -> data/seo-passe6-modele.json")

    # Résumé console
    print(f"\n{'Niche':<16}{'Mots':>5}{'Vol pool':>9}{'Traf/mois':>10}{'Sess req#1':>11}{'Pages req#1':>12}")
    for n, d in out["niches"].items():
        if "modele" in d and isinstance(d["modele"], dict) and "_" not in list(d["modele"].keys())[0] if d.get("modele") else False:
            pass
    for n in AOV:
        d = out["niches"][n]
        m = d["modele"]
        print(f"{n:<16}{d['mots_total_pool']:>5}{d['volume_total_pool_mois']:>9}"
              f"{d['trafic_atteignable_mois']:>10}{m['central']['sessions_mois_requises']:>11}"
              f"{str(m['central']['pages_requises_estimees']):>12}")

if __name__ == "__main__":
    main()
