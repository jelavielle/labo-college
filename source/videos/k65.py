from tb import *
# Collège : 6e et 5e

VIDEOS = [("K601V1", "Rappels de l’école : solide, liquide, gaz"), ("K601V2", "La masse et le volume"), ("K601V3", "Mesurer un volume et une masse"),
          ("K602V1", "Rappels de l’école : l’eau et ses mélanges"), ("K602V2", "Mélanges homogènes et hétérogènes"), ("K602V3", "Dissoudre et filtrer"),
          ("K603V1", "Rappels de maths : lire une durée et une distance"), ("K603V2", "Trajectoire et vitesse"), ("K603V3", "Mouvements rectilignes et circulaires"),
          ("K604V1", "Rappels de l’école : se chauffer, s’éclairer, se déplacer"), ("K604V2", "Les sources d’énergie"), ("K604V3", "Les chaînes d’énergie"),
          ("K605V1", "Rappels de l’école : voir et entendre"), ("K605V2", "La lumière se propage en ligne droite"), ("K605V3", "Le son a besoin d’un milieu"),
          ("K501V1", "Rappels de 6e : les trois états"), ("K501V2", "Les changements d’état"), ("K501V3", "Le palier de température"),
          ("K502V1", "Rappels de 6e : mélanges"), ("K502V2", "Corps pur ou mélange ?"), ("K502V3", "Tests de reconnaissance"),
          ("K503V1", "Rappels de 6e : dissoudre"), ("K503V2", "Dissolution et conservation de la masse"), ("K503V3", "Solubilité et saturation"),
          ("K504V1", "Rappels : mélanges hétérogènes"), ("K504V2", "Décantation et filtration"), ("K504V3", "La distillation"),
          ("K505V1", "Rappels de maths : vitesse et conversions"), ("K505V2", "Calculer une vitesse moyenne"), ("K505V3", "Mouvement uniforme, accéléré, ralenti"),
          ("K506V1", "Rappels de 6e : sources d’énergie"), ("K506V2", "Formes et conversions d’énergie"), ("K506V3", "Énergies renouvelables ou non"),
          ("K507V1", "Rappels : le circuit simple"), ("K507V2", "Circuit en série"), ("K507V3", "Circuit en dérivation"),
          ("K508V1", "Rappels de 6e : propagation de la lumière"), ("K508V2", "Sources primaires et objets diffusants"), ("K508V3", "Ombres et vitesse de la lumière")]


def K(cid, kick, titre, spec):
    from kvis import VIS
    spec, avant = list(spec), []
    if spec[0][0] == "avant":  # étapes montrées avant l'animation
        avant = spec.pop(0)[1] + [("e",)]
    if cid in VIS:
        spec = avant + [("t", titre), ("x", VIS[cid]), ("e",)] + spec
    return type(cid, (Auto,), {"CHAP": int(cid[2:4]) if cid[2:4].isdigit() else 0, "KICK": (cid[1] + "e · " if cid[1].isdigit() else "") + kick, "TITRE": titre, "SPEC": spec})


def lab(*t):
    return ("c", [tx(x, 40) for x in t], {"size": 40})


S = {}
S["K601V1"] = ("Rappels", "Solide, liquide, gaz", [lab("Un solide a une forme propre.", "Un liquide prend la forme du récipient ; sa surface libre est plane et horizontale.", "Un gaz occupe tout l'espace disponible."), ("b", [tx("Solide, liquide, gaz : trois états de la matière")])])
S["K601V2"] = ("Cours", "La masse et le volume", [lab("Le volume se mesure en litres (L) ou en $\\mathrm{m^3}$.", r"$1\ \mathrm{L} = 1\ \mathrm{dm^3} = 1\,000\ \mathrm{mL}$ ; $1\ \mathrm{mL} = 1\ \mathrm{cm^3}$"), ("b", [tx("Masse : kg, g ; volume : L, mL"), tx(r"$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$")])])
S["K601V3"] = ("Cours", "Mesurer", [("b", [tx("Lire le bas du ménisque, l'œil à sa hauteur"), tx("Volume d'un solide : par déplacement d'eau")])])
S["K602V1"] = ("Rappels", "L'eau et ses mélanges", [lab("Le sel ou le sucre disparaissent dans l'eau : ils se dissolvent.", "Le sable ne se dissout pas : on le voit toujours."), ("b", [tx("Dissoudre : le solide disparaît à l'œil")])])
S["K602V2"] = ("Cours", "Homogène ou hétérogène", [("b", [tx('Homogène : une seule phase'), tx('Hétérogène : plusieurs constituants visibles')])])
S["K602V3"] = ("Cours", "Dissoudre et filtrer", [("b", [tx("Filtration : sépare un solide d'un liquide"), tx('Elle ne retire pas le sel dissous')])])
S["K603V1"] = ("Rappels de maths", "Durées et distances", [lab("1 h = 60 min = 3 600 s", "1 km = 1 000 m"), ("b", [tx("1 h = 3 600 s ; 1 km = 1 000 m")])])
S["K603V2"] = ("Cours", "Trajectoire et vitesse", [("avant", [("t", "La trajectoire"), lab("La trajectoire est l'ensemble des positions occupées par l'objet.", "Elle peut être droite ou courbe.")]), ("b", [r"v=\frac dt"])])
S["K603V3"] = ("Cours", "Types de mouvements", [("b", [tx('Trajectoire : rectiligne ou circulaire'), tx('Mouvement : uniforme, accéléré ou ralenti')])])
S["K604V1"] = ("Rappels", "Besoins en énergie", [lab("Il en faut aussi pour s'éclairer, se déplacer et faire fonctionner des appareils."), ("b", [tx("L'énergie permet d'agir")])])
S["K604V2"] = ("Cours", "Les sources d'énergie", [lab("Les stocks de pétrole, de gaz, de charbon et d'uranium sont limités."), ("b", [tx("Renouvelable : se reconstitue vite ; sinon : non renouvelable")])])
S["K604V3"] = ("Cours", "Chaînes d'énergie", [("b", [tx("Chaîne d'énergie : source $\\to$ convertisseur $\\to$ forme utile")])])
S["K605V1"] = ("Rappels", "Voir et entendre", [lab("On entend un son quand il arrive à l'oreille."), ("b", [tx("Voir : la lumière entre dans l'œil")])])
S["K605V2"] = ("Cours", "Propagation de la lumière", [("b", [tx('La lumière se propage en ligne droite : rayon lumineux'), tx('Un obstacle opaque crée une ombre')])])
S["K605V3"] = ("Cours", "Le son", [("b", [tx("Son : une vibration, dans l'air, l'eau ou un solide"), tx('Pas de son dans le vide')])])
S["K501V1"] = ("Rappels de 6e", "Les trois états", [lab("Solide : forme propre ; liquide : surface plane ; gaz : occupe tout l'espace."), ("b", [tx("Solide, liquide, gaz")])])
S["K501V2"] = ("Cours", "Les changements d'état", [("b", [tx("Six changements d'état"), tx("Le nom dépend de l'état de départ et de l'état d'arrivée"), tx("La masse se conserve, le volume peut changer")])])
S["K501V3"] = ("Cours", "Le palier", [("g", {"xr": [0, 10, 2], "yr": [-20, 30, 10], "xl": "t", "yl": r"\theta\ (^\circ\mathrm{C})", "f": [(lambda t: -15 + 15 * t if t < 1 else (0 if t < 6 else 7 * (t - 6)), BLEU, None)], "dom": [0, 10],
                                                     "leg": "Pendant la fusion de la glace, la température reste à 0 °C : c'est un palier."}), ("b", [tx("Corps pur : palier de température")])])
S["K502V1"] = ("Rappels de 6e", "Mélanges", [("b", [tx('Homogène : une seule phase'), tx('Hétérogène : plusieurs constituants visibles')])])
S["K502V2"] = ("Cours", "Corps pur ou mélange", [lab("L'eau minérale est un mélange : elle contient des sels dissous."), ("b", [tx("Corps pur : une espèce ; mélange : plusieurs")])])
S["K502V3"] = ("Cours", "Tests", [("b", [tx("Test de l'eau : sulfate de cuivre anhydre"), tx('Test du $\\ce{CO2}$ : eau de chaux')])])
S["K503V1"] = ("Rappels de 6e", "Dissoudre", [("b", [tx('Solution = soluté + solvant'), tx("Ici, le sucre est le soluté et l'eau est le solvant")])])
S["K503V2"] = ("Cours", "Conservation de la masse", [("b", [r"m_{\text{solution}}=m_{\text{eau}}+m_{\text{sucre}}", tx("Dissolution : la masse se conserve")])])
S["K503V3"] = ("Cours", "Solubilité", [lab("La solubilité est la quantité maximale que l'on peut dissoudre.", "Dans l'eau à 20 °C, on dissout au plus environ 360 g de sel par litre."), ("b", [tx("Solution saturée : on ne peut plus dissoudre")])])
S["K504V1"] = ("Rappels", "Mélanges hétérogènes", [("b", [tx('Hétérogène : on distingue les constituants')])])
S["K504V2"] = ("Cours", "Décantation et filtration", [("b", [tx('Décanter : laisser reposer'), tx('Filtrer : retenir les particules solides')])])
S["K504V3"] = ("Cours", "La distillation", [("b", [tx('Distillation : vaporiser puis liquéfier')])])
S["K505V1"] = ("Rappels de maths", "Conversions", [("d", [(r"1\ \mathrm{m/s}=3{,}6\ \mathrm{km/h}", "Pour passer des m/s aux km/h, on multiplie par 3,6."), (r"36\ \mathrm{km/h}=10\ \mathrm{m/s}", "Et on divise par 3,6 dans l'autre sens.")]), ("b", [tx("m/s $\\times$ 3,6 = km/h")])])
S["K505V2"] = ("Cours", "Vitesse moyenne", [("b", [tx("Vitesse moyenne : distance divisée par durée"), r"v=\frac dt"])])
S["K505V3"] = ("Cours", "Uniforme, accéléré, ralenti", [("b", [tx('Écarts égaux : la vitesse ne change pas'), tx('Écarts qui grandissent : la vitesse augmente')])])
S["K506V1"] = ("Rappels de 6e", "Sources d'énergie", [("b", [tx('Deux familles : renouvelable ou non renouvelable')])])
S["K506V2"] = ("Cours", "Formes et conversions", [lab("Formes : électrique, thermique, lumineuse, chimique, mouvement (cinétique).", "Un convertisseur transforme une forme d'énergie en une autre."), ("b", [tx("L'énergie se convertit, elle ne disparaît pas")])])
S["K506V3"] = ("Cours", "Bien choisir", [lab("Les énergies renouvelables limitent la pollution et l'épuisement des ressources.", "Économiser l'énergie : isoler, éteindre, choisir des appareils efficaces."), ("b", [tx("Renouvelables et économies d'énergie")])])
S["K507V1"] = ("Rappels", "Le circuit simple", [("b", [tx('Circuit fermé : le courant circule')])])
S["K507V2"] = ("Cours", "Le circuit en série", [("b", [tx('Série : une seule boucle'), tx("Une lampe dévissée : tout s'éteint")])])
S["K507V3"] = ("Cours", "Le circuit en dérivation", [("b", [tx('Dérivation : plusieurs boucles, branches indépendantes')])])
S["K508V1"] = ("Rappels de 6e", "Propagation", [("b", [tx('Rayon lumineux : une droite avec une flèche')])])
S["K508V2"] = ("Cours", "Sources et objets diffusants", [("b", [tx('Source primaire : le Soleil, une lampe allumée'), tx('Objet diffusant : la Lune, un livre')])])
S["K508V3"] = ("Cours", "Ombres et vitesse", [("b", [tx("Ombre propre : partie non éclairée de l'objet"), tx('Ombre portée : zone sombre derrière lui'), tx('Vitesse de la lumière : $300\\,000$ km/s')])])

for cid, (kick, titre, spec) in S.items():
    globals()[cid] = K(cid, kick, titre, spec)
