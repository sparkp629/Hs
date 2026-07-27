#!/usr/bin/env python3
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

NAV = {
"pieces-auto": [
    ["Freinage", "/plaquettes-freins-compatibilite"],
    ["Éclairage", "/ampoule-phare-homologation"],
    ["Carrosserie", "/pare-chocs-entretien"],
],
"sports-extremes": [
    ["Parachute", "/saut-parachute-reservation"],
    ["Canyoning", "/canyoning-encadrement"],
    ["Parapente", "/parapente-biplace-decouverte"],
],
"survivalisme": [
    ["Alimentation", "/lyophilise-25-ans"],
    ["Eau", "/filtre-eau-survie"],
    ["Préparation", "/sac-urgence-72h"],
],
"solaire-nomade": [
    ["Kit 200W", "/kit-solaire-200w"],
    ["Régulateur", "/mppt-vs-pwm"],
    ["Batterie", "/batterie-lifepo4"],
],
}

OLD = (
    '  ["Débuter", "/demarrer-premier-aquarium"],\n'
    '  ["Poissons", "/poissons-eau-douce-debutant"],\n'
    '  ["Eau & entretien", "/eau-aquarium-trouble"],\n'
    '  ["Matériel", "/materiel-aquarium-debutant"],\n'
)
OLD_HEADER = (
    '  ["Débuter", "/demarrer-premier-aquarium"],\n'
    '  ["Poissons", "/poissons-eau-douce-debutant"],\n'
    '  ["Eau & entretien", "/eau-aquarium-trouble"],\n'
    '  ["Matériel", "/materiel-aquarium-debutant"],\n'
)

for app, items in NAV.items():
    new = "".join(f'  ["{l}", "{h}"],\n' for l, h in items)
    for path in [f"apps/{app}/app/layout.tsx", f"apps/{app}/components/SiteHeader.tsx"]:
        p = os.path.join(ROOT, path)
        with open(p, encoding="utf-8") as fh:
            txt = fh.read()
        if OLD in txt:
            txt = txt.replace(OLD, new)
        elif OLD_HEADER in txt:
            txt = txt.replace(OLD_HEADER, new)
        else:
            print(f"  !! motif NAV non trouvé dans {path}")
            continue
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(txt)
    print(f"{app}: NAV mise à jour")
print("DONE")
