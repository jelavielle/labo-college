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
    if cid in VIS:
        spec = [("t", titre), ("x", VIS[cid]), ("e",)] + list(spec)
    return type(cid, (Auto,), {"CHAP": int(cid[2:4]) if cid[2:4].isdigit() else 0, "KICK": (cid[1] + "e · " if cid[1].isdigit() else "") + kick, "TITRE": titre, "SPEC": spec})


def lab(*t):
    return ("c", [tx(x, 40) for x in t], {"size": 40})


S = {}
S["K601V1"] = ("Rappels", "Solide, liquide, gaz", [lab("Un solide a une forme propre.", "Un liquide prend la forme du récipient ; sa surface libre est plane et horizontale.", "Un gaz occupe tout l'espace disponible."), ("b", [tx("Solide, liquide, gaz : trois états de la matière")])])
S["K601V2"] = ("Cours", "La masse et le volume", [lab("La masse se mesure en kilogrammes (kg) ou en grammes (g) avec une balance.", "Le volume se mesure en litres (L) ou en $\\mathrm{m^3}$.", r"$1\ \mathrm{L} = 1\ \mathrm{dm^3} = 1\,000\ \mathrm{mL}$ ; $1\ \mathrm{mL} = 1\ \mathrm{cm^3}$"), ("b", [tx("Masse : kg, g ; volume : L, mL"), tx(r"$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$")])])
S["K601V3"] = ("Cours", "Mesurer", [lab("Éprouvette graduée : on lit le bas du ménisque, l'œil à sa hauteur.", "Balance : on fait la tare avec le récipient vide."), ("l", "Le volume d'un solide se mesure par déplacement d'eau dans une éprouvette."), ("b", [tx("Lire le bas du ménisque"), tx("Tarer la balance")])])
S["K602V1"] = ("Rappels", "L'eau et ses mélanges", [lab("Le sel ou le sucre disparaissent dans l'eau : ils se dissolvent.", "Le sable ne se dissout pas : on le voit toujours."), ("b", [tx("Dissoudre : le solide disparaît à l'œil")])])
S["K602V2"] = ("Cours", "Homogène ou hétérogène", [lab("Mélange homogène : on ne distingue qu'une seule phase (eau salée).", "Mélange hétérogène : on distingue plusieurs constituants (eau et huile, eau boueuse)."), ("b", [tx("Homogène : une phase ; hétérogène : plusieurs")])])
S["K602V3"] = ("Cours", "Dissoudre et filtrer", [lab("La filtration retient les particules solides : on obtient un filtrat limpide.", "Elle ne retire pas le sel dissous."), ("b", [tx("Filtration : sépare un solide d'un liquide")])])
S["K603V1"] = ("Rappels de maths", "Durées et distances", [lab("1 h = 60 min = 3 600 s", "1 km = 1 000 m"), ("b", [tx("1 h = 3 600 s ; 1 km = 1 000 m")])])
S["K603V2"] = ("Cours", "Trajectoire et vitesse", [lab("La trajectoire est l'ensemble des positions occupées par l'objet.", "La vitesse indique la distance parcourue pendant une durée."), ("c", [mt(r"v=\frac{d}{t}", size=60)], {"align": ORIGIN, "top": DOWN * 0.8}), ("b", [r"v=\frac dt"])])
S["K603V3"] = ("Cours", "Types de mouvements", [lab("Rectiligne : trajectoire droite.", "Circulaire : trajectoire en cercle (manège, aiguille d'une montre).", "Uniforme : la vitesse ne change pas."), ("b", [tx("Rectiligne, circulaire ; uniforme ou non")])])
S["K604V1"] = ("Rappels", "Besoins en énergie", [lab("On utilise de l'énergie pour se chauffer, s'éclairer, se déplacer, faire fonctionner des appareils."), ("b", [tx("L'énergie permet d'agir")])])
S["K604V2"] = ("Cours", "Les sources d'énergie", [lab("Soleil, vent, eau qui coule, bois : sources renouvelables.", "Pétrole, gaz, charbon, uranium : sources non renouvelables (stocks limités)."), ("b", [tx("Renouvelable : se reconstitue vite ; sinon : non renouvelable")])])
S["K604V3"] = ("Cours", "Chaînes d'énergie", [lab("Une lampe de poche : pile (énergie chimique) $\\to$ lampe $\\to$ lumière et chaleur.", "Une partie de l'énergie est toujours « perdue », souvent en chaleur."), ("b", [tx("Chaîne d'énergie : source $\\to$ convertisseur $\\to$ forme utile")])])
S["K605V1"] = ("Rappels", "Voir et entendre", [lab("On voit un objet quand de la lumière venant de lui entre dans l'œil.", "On entend un son quand il arrive à l'oreille."), ("b", [tx("Voir : la lumière entre dans l'œil")])])
S["K605V2"] = ("Cours", "Propagation de la lumière", [lab("La lumière se propage en ligne droite : on la représente par un rayon (une flèche).", "Un obstacle opaque crée une ombre."), ("b", [tx("Propagation rectiligne : rayon lumineux")])])
S["K605V3"] = ("Cours", "Le son", [lab("Un son est produit par un objet qui vibre.", "Il a besoin d'un milieu (air, eau, solide) : il ne se propage pas dans le vide."), ("b", [tx("Son : vibration, besoin d'un milieu")])])
S["K501V1"] = ("Rappels de 6e", "Les trois états", [lab("Solide : forme propre ; liquide : surface plane ; gaz : occupe tout l'espace."), ("b", [tx("Solide, liquide, gaz")])])
S["K501V2"] = ("Cours", "Les changements d'état", [lab("Solide $\\to$ liquide : fusion ; liquide $\\to$ solide : solidification.", "Liquide $\\to$ gaz : vaporisation ; gaz $\\to$ liquide : liquéfaction.", "La masse se conserve, le volume peut changer."), ("b", [tx("Fusion, solidification, vaporisation, liquéfaction"), tx("Masse conservée")])])
S["K501V3"] = ("Cours", "Le palier", [("g", {"xr": [0, 10, 2], "yr": [-20, 30, 10], "xl": "t", "yl": r"\theta\ (^\circ\mathrm{C})", "f": [(lambda t: -15 + 15 * t if t < 1 else (0 if t < 6 else 7 * (t - 6)), BLEU, None)], "dom": [0, 10],
                                                     "leg": "Pendant la fusion de la glace, la température reste à 0 °C : c'est un palier."}), ("b", [tx("Corps pur : palier de température")])])
S["K502V1"] = ("Rappels de 6e", "Mélanges", [lab("Homogène : une seule phase ; hétérogène : plusieurs."), ("b", [tx("Homogène ou hétérogène")])])
S["K502V2"] = ("Cours", "Corps pur ou mélange", [lab("Un corps pur ne contient qu'une seule espèce chimique (eau distillée).", "L'eau minérale est un mélange : elle contient des sels dissous."), ("b", [tx("Corps pur : une espèce ; mélange : plusieurs")])])
S["K502V3"] = ("Cours", "Tests", [lab("Sulfate de cuivre anhydre : blanc, devient bleu avec l'eau.", "Eau de chaux : se trouble avec le dioxyde de carbone."), ("b", [tx("Test de l'eau : sulfate de cuivre"), tx("Test du $\\ce{CO2}$ : eau de chaux")])])
S["K503V1"] = ("Rappels de 6e", "Dissoudre", [lab("Le sucre se dissout dans l'eau : on obtient une solution."), ("b", [tx("Solution = soluté + solvant")])])
S["K503V2"] = ("Cours", "Conservation de la masse", [("c", [mt(r"m_{\text{solution}}=m_{\text{eau}}+m_{\text{sucre}}", size=48)], {"align": ORIGIN}), ("l", "Le sucre est toujours là, même si on ne le voit plus : la masse se conserve."), ("b", [tx("Dissolution : la masse se conserve")])])
S["K503V3"] = ("Cours", "Solubilité", [lab("Au-delà d'une certaine quantité, le solide ne se dissout plus : la solution est saturée.", "Dans l'eau à 20 °C, on dissout au plus environ 360 g de sel par litre."), ("b", [tx("Saturation : on ne peut plus dissoudre")])])
S["K504V1"] = ("Rappels", "Mélanges hétérogènes", [lab("Eau boueuse, eau et huile : on voit plusieurs constituants."), ("b", [tx("Hétérogène : on distingue les constituants")])])
S["K504V2"] = ("Cours", "Décantation et filtration", [lab("Décantation : on laisse reposer, les particules lourdes tombent au fond.", "Filtration : le filtre retient les particules solides."), ("b", [tx("Décanter puis filtrer")])])
S["K504V3"] = ("Cours", "La distillation", [lab("On chauffe le mélange : le liquide le plus volatil se vaporise,", "puis se liquéfie dans le réfrigérant : on récupère le distillat."), ("b", [tx("Distillation : vaporiser puis liquéfier")])])
S["K505V1"] = ("Rappels de maths", "Conversions", [("d", [(r"1\ \mathrm{m/s}=3{,}6\ \mathrm{km/h}", "Pour passer des m/s aux km/h, on multiplie par 3,6."), (r"36\ \mathrm{km/h}=10\ \mathrm{m/s}", "Et on divise par 3,6 dans l'autre sens.")]), ("b", [tx("m/s $\\times$ 3,6 = km/h")])])
S["K505V2"] = ("Cours", "Vitesse moyenne", [("d", [(r"v=\frac{d}{t}", "Distance divisée par durée."), (r"v=\frac{120\ \mathrm{km}}{2\ \mathrm{h}}=60\ \mathrm{km/h}", "Exemple.")]), ("b", [r"v=\frac dt"])])
S["K505V3"] = ("Cours", "Uniforme, accéléré, ralenti", [lab("Uniforme : les points d'une chronophotographie sont régulièrement espacés.", "Accéléré : ils s'écartent ; ralenti : ils se rapprochent."), ("b", [tx("Écart entre les points : vitesse")])])
S["K506V1"] = ("Rappels de 6e", "Sources d'énergie", [lab("Renouvelables : soleil, vent, eau. Non renouvelables : pétrole, gaz, charbon."), ("b", [tx("Renouvelable ou non")])])
S["K506V2"] = ("Cours", "Formes et conversions", [lab("Formes : électrique, thermique, lumineuse, chimique, mouvement (cinétique).", "Un convertisseur transforme une forme d'énergie en une autre."), ("b", [tx("L'énergie se convertit, elle ne disparaît pas")])])
S["K506V3"] = ("Cours", "Bien choisir", [lab("Les énergies renouvelables limitent la pollution et l'épuisement des ressources.", "Économiser l'énergie : isoler, éteindre, choisir des appareils efficaces."), ("b", [tx("Renouvelables et économies d'énergie")])])
S["K507V1"] = ("Rappels", "Le circuit simple", [lab("Un circuit fermé : générateur, fils, récepteurs. Un interrupteur ouvert coupe le courant."), ("b", [tx("Circuit fermé : le courant circule")])])
S["K507V2"] = ("Cours", "Le circuit en série", [lab("Une seule boucle : les dipôles sont les uns après les autres.", "Si une lampe est dévissée, tout s'éteint."), ("b", [tx("Série : une boucle")])])
S["K507V3"] = ("Cours", "Le circuit en dérivation", [lab("Plusieurs boucles : chaque branche est indépendante.", "C'est le montage des prises de la maison."), ("b", [tx("Dérivation : branches indépendantes")])])
S["K508V1"] = ("Rappels de 6e", "Propagation", [lab("La lumière se propage en ligne droite."), ("b", [tx("Rayon lumineux")])])
S["K508V2"] = ("Cours", "Sources et objets diffusants", [lab("Source primaire : produit sa lumière (Soleil, lampe).", "Objet diffusant : renvoie la lumière qu'il reçoit (Lune, livre)."), ("b", [tx("Source primaire / objet diffusant")])])
S["K508V3"] = ("Cours", "Ombres et vitesse", [lab("Ombre propre : partie non éclairée de l'objet ; ombre portée : zone sombre derrière lui.", r"Vitesse de la lumière : $300\,000$ km/s."), ("b", [tx("Ombre propre, ombre portée"), tx("$c = 300\\,000$ km/s")])])

for cid, (kick, titre, spec) in S.items():
    globals()[cid] = K(cid, kick, titre, spec)
