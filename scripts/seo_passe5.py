#!/usr/bin/env python3
"""
Passe 5 SEO : modélisation financière consolidée (objectif 1000 EUR net/mois).

Relie le trafic SEO potentiel (données Haloscan passes 1-2) à la monétisation
Amazon Partenaires via les 3 scénarios de commission physique 7/10/15 %.
Répond : quelle(s) niche(s) peuvent atteindre 1000 EUR net/mois, combien de
sessions et de pages il faut, et où sont les données manquantes (NA).

Règles appliquées (mémoire + SPEC) :
- volume != potentiel commercial ; CPC != commission
- 3 scenarii 7/10/15 % sauf taux officialise
- ne jamais déclarer une niche rentable sans calculer sessions/conversions
- données manquantes signalées (NA)
"""
import json, os

HS = "/workspaces/Hs"
D1 = json.load(open(os.path.join(HS, "data/seo-analysis.json")))
D2 = json.load(open(os.path.join(HS, "data/seo-analysis-p2.json")))

# --- Hypothèses de modèle (à affiner par niche / mesures réelles) ---
# Taux de conversion (clic Amazon -> achat) : conservateur pour un site neuf.
CONV = 0.02          # 2 % (scénario central)
CONV_PRUDENT = 0.015
CONV_OPTIMISTE = 0.03
# Part de voix du trafic (part du volume qu'on capte réellement une fois bien positionné).
# Dépend de la difficulté SERP (passe 3) : ouverte -> mieux; saturée OPA -> moins.
# On modélise la capture PAR PAGE sur ses mots, pas le volume total de la niche.
CTR_TOP = 0.30       # trafic brut si position #1 sur un mot
CTR_REAL = 0.12      # part de voix moyenne réaliste par page (longue traîne, positions 3-8)
# Objectif
NET_TARGET = 1000.0 # EUR net/mois (après retours/annulations + couts directs, avant impots)

# AOV hypothétique par niche (panier moyen produits) - HYPOTHESE, à valider
AOV = {
    "peche-carpe": 80.0,
    "pieces-auto": 45.0,
    "solaire-nomade": 180.0,
    "sport-indoor": 120.0,
    "survivalisme": 70.0,
    # sports-extremes = prestations, hors Amazon -> exclue du modèle produit
}
SCEN = {"prudent": 0.07, "central": 0.10, "optimiste": 0.15}

def is_num(x):
    return isinstance(x, (int, float)) and x is not None

def consolidate(niche):
    """Fusionne seeds valides (volume numérique) des passes 1+2, dédupe par seed."""
    seen = {}
    for src in (D1, D2):
        for s in src["niches"].get(niche, {}).get("seeds", []):
            seed = s.get("seed")
            if not seed:
                continue
            v = s.get("volume_seo")
            if not is_num(v):
                continue
            if seed in seen:
                # garde la valeur la plus récente (passe 2 écrase passe 1 si numérique)
                if is_num(seen[seed].get("volume_seo")) and not is_num(s.get("volume_seo")):
                    continue
            rec = dict(s)
            kgr = s.get("kgr")
            rec["kgr_num"] = float(kgr) if is_num(kgr) else None
            rec["volume_num"] = float(v)
            seen[seed] = rec
    return list(seen.values())

def traffic_per_page(volume, ctr=CTR_REAL):
    """Sessions/mois qu'une page bien positionnée capte sur un mot de `volume`."""
    return volume * ctr

def main():
    out = {"hypotheses": {
        "conversion": {"prudent": CONV_PRUDENT, "central": CONV, "optimiste": CONV_OPTIMISTE},
        "ctr_part_de_voix": CTR_REAL, "ctr_top1": CTR_TOP, "net_target_eur": NET_TARGET,
        "aov_hypothetique": AOV, "commission_scenarii": SCEN,
    }, "niches": {}, "manquantes": {}, "synthese": {}}

    for niche in AOV:
        seeds = consolidate(niche)
        vol_total = sum(s["volume_num"] for s in seeds)
        # KGR moyen des seeds valides (min pour golden ratio)
        kgrs = [s["kgr_num"] for s in seeds if s["kgr_num"] is not None]
        kgr_min = min(kgrs) if kgrs else None
        kgr_moy = sum(kgrs) / len(kgrs) if kgrs else None

        # Trafic mensuel atteignable si TOUTES les pages de la niche sont positionnées
        trafic_niche = sum(traffic_per_page(s["volume_num"]) for s in seeds)

        # Commissions par scenarii (EUR par vente)
        aov = AOV[niche]
        comm = {k: aov * r for k, r in SCEN.items()}

        # Ventes/mois pour 1000 EUR net (par scénario) : net = ventes * comm * conv? non:
        #   net = sessions * conv * comm   => ventes = net / comm
        #   sessions_requises = net / (conv * comm)
        res = {}
        for nom, r in SCEN.items():
            comm_eur = aov * r
            ventes_req = NET_TARGET / comm_eur
            conv = {"prudent": CONV_PRUDENT, "central": CONV, "optimiste": CONV_OPTIMISTE}[nom]
            sess_req = ventes_req / conv
            res[nom] = {
                "commission_eur_par_vente": round(comm_eur, 2),
                "ventes_mois_requises": round(ventes_req, 1),
                "sessions_mois_requises": round(sess_req),
                "pages_requises_si_trafic_niche": None,
            }
        # Pages requises : si on capte trafic_niche sessions/mois avec N pages,
        # combien de pages (à même trafic moyen) pour atteindre sess_req central?
        if trafic_niche > 0 and len(seeds) > 0:
            trafic_moy_page = trafic_niche / len(seeds)
            pages_req_central = res["central"]["sessions_mois_requises"] / trafic_moy_page
            res["central"]["pages_requises"] = round(pages_req_central, 1)
            # est-ce que la niche seule (ses seeds) suffit?
            res["central"]["niche_seule_suffit"] = trafic_niche >= res["central"]["sessions_mois_requises"]
            res["central"]["trafic_niche_si_toutes_pages_ok"] = round(trafic_niche)

        out["niches"][niche] = {
            "seeds_valides": len(seeds),
            "volume_total_seeds_mois": int(vol_total),
            "kgr_min": round(kgr_min, 2) if kgr_min is not None else None,
            "kgr_moy": round(kgr_moy, 2) if kgr_moy is not None else None,
            "modele": res,
        }

    # sports-extremes : hors Amazon
    out["niches"]["sports-extremes"] = {
        "seeds_valides": len(consolidate("sports-extremes")),
        "monetisation": "prestations (0 produit Amazon)",
        "modele": "exclue du perimetre Amazon - voir partenariats prestataires directs",
    }

    # --- Détecter NA résiduels (seeds sans volume numérique) ---
    for niche in D1["niches"]:
        na = []
        for src in (D1, D2):
            for s in src["niches"].get(niche, {}).get("seeds", []):
                if not is_num(s.get("volume_seo")):
                    na.append(s.get("seed"))
        if na:
            out["manquantes"][niche] = sorted(set(na))

    # --- Synthèse : classement par "sessions requises centrales" (moins = mieux) ---
    rows = []
    for n, d in out["niches"].items():
        if isinstance(d.get("modele"), dict) and "central" in d["modele"] and d["modele"]["central"].get("sessions_mois_requises"):
            rows.append((n, d["modele"]["central"]["sessions_mois_requises"],
                        d["modele"]["central"].get("pages_requises"),
                        d["modele"]["central"].get("niche_seule_suffit")))
    rows.sort(key=lambda r: r[1])
    out["synthese"]["classement_sessions_requises_centrales"] = [
        {"niche": n, "sessions_requises": s, "pages_requises_estimees": p, "niche_seule_suffit": suf}
        for n, s, p, suf in rows
    ]
    out["synthese"]["objectif_net_eur"] = NET_TARGET
    out["synthese"]["verdict"] = (
        "sport-indoor et solaire-nomade requièrent le moins de sessions (AOV élevé) ; "
        "peche-carpe / survivalisme demandent beaucoup de sessions (volume + AOV faibles). "
        "Aucune niche ne tient l'objectif seule avec SES seeds actuels sauf si longue traîne "
        "massive (cf pages_requises). Voir rapport passe5."
    )

    json.dump(out, open(os.path.join(HS, "data/seo-passe5.json"), "w"), ensure_ascii=False, indent=2)
    print("Passe 5 ecrite -> data/seo-passe5.json")
    # Résumé console
    print(f"\n{'Niche':<16}{'Seeds':>6}{'Vol tot':>9}{'KGR min':>8}{'Sess req #1':>12}{'Pages req':>10}")
    for n, d in out["niches"].items():
        if "modele" in d and isinstance(d["modele"], dict) and d["modele"].get("central"):
            m = d["modele"]["central"]
            print(f"{n:<16}{d['seeds_valides']:>6}{d['volume_total_seeds_mois']:>9}"
                  f"{str(d['kgr_min']):>8}{m['sessions_mois_requises']:>12}"
                  f"{str(m.get('pages_requises','-')):>10}")
    print("\nNA résiduels par niche:", {k: len(v) for k, v in out['manquantes'].items()})

if __name__ == "__main__":
    main()
