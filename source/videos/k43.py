from tb import *
from k65 import K, lab
# Collège : 4e, 3e, maths et brevet

VIDEOS = [("K401V1", "Rappels de 5e : Corps purs et mélanges"),
          ("K401V2", "Molécules et atomes"),
          ("K401V3", "Expliquer les états"),
          ("K402V1", "Rappels de 5e : Changements d'état"),
          ("K402V2", "Transformation chimique"),
          ("K402V3", "Équilibrer une équation"),
          ("K403V1", "Rappels de maths : Diviser et convertir"),
          ("K403V2", "La masse volumique"),
          ("K403V3", "Flotter ou couler"),
          ("K404V1", "Rappels : Solutions"),
          ("K404V2", "L'échelle de pH"),
          ("K404V3", "Ions et dilution"),
          ("K405V1", "Rappels de 5e : Vitesse"),
          ("K405V2", "Relativité du mouvement"),
          ("K405V3", "Calculer une vitesse"),
          ("K406V1", "Rappels : Actions"),
          ("K406V2", "Actions de contact et à distance"),
          ("K406V3", "Représenter une force"),
          ("K407V1", "Rappels de 5e : Série et dérivation"),
          ("K407V2", "L'intensité"),
          ("K407V3", "La tension"),
          ("K408V1", "Rappels de 6e : Le son"),
          ("K408V2", "Vitesse du son"),
          ("K408V3", "Fréquence et niveau sonore"),
          ("K301V1", "Rappels de 4e : Molécules et atomes"),
          ("K301V2", "Structure de l'atome"),
          ("K301V3", "Les ions"),
          ("K302V1", "Rappels de 4e : Le pH"),
          ("K302V2", "Tests d'ions"),
          ("K302V3", "Acides et métaux"),
          ("K303V1", "Rappels : Les atomes"),
          ("K303V2", "L'Univers et ses éléments"),
          ("K303V3", "Les distances dans l'Univers"),
          ("K304V1", "Rappels de 4e : Les forces"),
          ("K304V2", "Poids et masse"),
          ("K304V3", "La gravitation"),
          ("K305V1", "Rappels de maths : Carré d'un nombre"),
          ("K305V2", "Énergie cinétique"),
          ("K305V3", "Énergie de position"),
          ("K306V1", "Rappels de 4e : Tension et intensité"),
          ("K306V2", "La résistance"),
          ("K306V3", "La loi d'Ohm"),
          ("K307V1", "Rappels : La loi d'Ohm"),
          ("K307V2", "La puissance électrique"),
          ("K307V3", "L'énergie électrique"),
          ("K308V1", "Rappels : Lumière et son"),
          ("K308V2", "Émettre et recevoir un signal"),
          ("K308V3", "Fréquences et sécurité"),
          ("KM01V1", "La proportionnalité"),
          ("KM01V2", "Le produit en croix"),
          ("KM02V1", "Les conversions"),
          ("KM03V1", "Isoler une grandeur dans une formule"),
          ("KB01V1", "Rédiger une réponse")]

S = {}
S["K401V1"] = ("Rappels de 5e", "Corps purs et mélanges", [("b", [tx('Corps pur : une seule espèce chimique'), tx('Mélange : plusieurs espèces chimiques')])])
S["K401V2"] = ("Cours", "Molécules et atomes", [("b", [tx("La matière est faite de molécules, elles-mêmes faites d'atomes"), tx("Formule : nature et nombre d'atomes")])])
S["K401V3"] = ("Cours", "Expliquer les états", [("b", [tx('Solide : particules serrées et ordonnées'), tx('Liquide : serrées et désordonnées'), tx('Gaz : espacées et très agitées')])])
S["K402V1"] = ("Rappels de 5e", "Changements d'état", [("b", [tx("Changement d'état : transformation physique"), tx("Les molécules restent les mêmes, la masse se conserve")])])
S["K402V2"] = ("Cours", "Transformation chimique", [("b", [tx('Des réactifs disparaissent, des produits apparaissent'), tx('Les atomes et la masse se conservent')])])
S["K402V3"] = ("Cours", "Équilibrer une équation", [("d", [(r"\ce{CH4 + O2 -> CO2 + H2O}", "On compte les atomes de chaque côté…"), (r"\ce{CH4 + 2\,O2 -> CO2 + 2\,H2O}", "…et on ajuste avec des nombres devant les formules.")]), ("b", [tx("Même nombre de chaque atome des deux côtés")])])
S["K403V1"] = ("Rappels de maths", "Diviser et convertir", [lab(r"$1\ \mathrm{L} = 1\,000\ \mathrm{mL}$ ; $1\ \mathrm{kg} = 1\,000\ \mathrm{g}$", r"$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$"), ("b", [tx("Convertir avant de calculer")])])
S["K403V2"] = ("Cours", "La masse volumique", [("d", [(r"\rho_{eau}=1\ \mathrm{g/mL}=1\,000\ \mathrm{g/L}", "Pour l'eau, une valeur à connaître.")]), ("b", [r"\rho=\frac mV"])])
S["K403V3"] = ("Cours", "Flotter ou couler", [lab("L'huile flotte sur l'eau ; un caillou coule."), ("b", [tx("$\\rho_{objet} < \\rho_{liquide}$ : flotte")])])
S["K404V1"] = ("Rappels", "Solutions", [("b", [tx('Solution = soluté + solvant'), tx('Soluté : ce qui est dissous ; solvant : le liquide')])])
S["K404V2"] = ("Cours", "L'échelle de pH", [("b", [tx('Acide < 7 < basique'), tx("Le pH de l'eau pure est de 7")])])
S["K404V3"] = ("Cours", "Ions et dilution", [lab(r"Acide : beaucoup d'ions $\ce{H+}$ ; basique : beaucoup d'ions $\ce{HO-}$.", "Les gants et les lunettes protègent des solutions acides ou basiques."), ("b", [tx("Diluer un acide : son pH augmente vers 7")])])
S["K405V1"] = ("Rappels de 5e", "Vitesse", [("b", [r"v=\frac dt"])])
S["K405V2"] = ("Cours", "Relativité du mouvement", [("b", [tx('On précise toujours le référentiel : bus ou trottoir'), tx('Mouvement : par rapport à un référentiel')])])
S["K405V3"] = ("Cours", "Calculer une vitesse", [("d", [(r"10\times3{,}6=36\ \mathrm{km/h}", "Pour convertir des m/s en km/h, on multiplie par 3,6.")]), ("b", [r"v=\frac dt", tx("m/s $\\times$ 3,6 = km/h")])])
S["K406V1"] = ("Rappels", "Actions", [("b", [tx('Une action met en mouvement, dévie ou déforme')])])
S["K406V2"] = ("Cours", "Actions de contact et à distance", [("b", [tx('De contact : la main, le sol, une corde'), tx("À distance : l'attraction de la Terre, un aimant")])])
S["K406V3"] = ("Cours", "Représenter une force", [lab("Diagramme objet-interactions : qui agit sur qui."), ("b", [tx("Force : flèche, valeur en N")])])
S["K407V1"] = ("Rappels de 5e", "Série et dérivation", [("b", [tx('Série : une boucle ; dérivation : plusieurs boucles')])])
S["K407V2"] = ("Cours", "L'intensité", [lab("Série : même intensité partout. Dérivation : $I = I_1 + I_2$."), ("b", [tx("Ampèremètre en série"), r"I=I_1+I_2"])])
S["K407V3"] = ("Cours", "La tension", [lab("Série : $U = U_1 + U_2$. Dérivation : même tension aux bornes des branches."), ("b", [tx("Voltmètre en dérivation"), r"U=U_1+U_2"])])
S["K408V1"] = ("Rappels de 6e", "Le son", [("b", [tx('Son : une vibration dans un milieu')])])
S["K408V2"] = ("Cours", "Vitesse du son", [("avant", [("t", "Une valeur à connaître"), ("c", [mt(r"v_{\text{air}}\approx340\ \mathrm{m/s}", size=56)], {"align": ORIGIN}), ("l", "Dans l'air, le son parcourt environ 340 mètres chaque seconde.")]), ("b", [tx("Air : 340 m/s ; eau : 1 500 m/s")])])
S["K408V3"] = ("Cours", "Fréquence et niveau sonore", [lab("Le niveau sonore se mesure en décibels (dB).", "Au-delà de 85 dB, il y a danger pour l'oreille."), ("b", [tx("Hz : hauteur ; dB : intensité")])])
S["K301V1"] = ("Rappels de 4e", "Molécules et atomes", [("b", [tx("Molécule = assemblage d'atomes")])])
S["K301V2"] = ("Cours", "Structure de l'atome", [("b", [tx('Noyau : protons et neutrons ; autour : électrons'), tx("Atome neutre : autant de protons que d'électrons")])])
S["K301V3"] = ("Cours", "Les ions", [("b", [tx('Ion : atome qui a perdu ou gagné des électrons'), tx('Cation : charge positive ; anion : charge négative')])])
S["K302V1"] = ("Rappels de 4e", "Le pH", [("b", [tx('Échelle de pH : acide < 7 < basique')])])
S["K302V2"] = ("Cours", "Tests d'ions", [lab("Soude + ion cuivre : précipité bleu ; ion fer(II) : vert ; ion fer(III) : rouille.", "Nitrate d'argent + ion chlorure : précipité blanc qui noircit à la lumière."), ("b", [tx("Précipités de couleurs caractéristiques")])])
S["K302V3"] = ("Cours", "Acides et métaux", [("b", [tx('Acide chlorhydrique + fer $\\to$ dihydrogène + ions fer(II)'), tx('Test du dihydrogène : petite détonation')])])
S["K303V1"] = ("Rappels", "Les atomes", [("b", [tx("Tableau périodique : une centaine d'éléments")])])
S["K303V2"] = ("Cours", "L'Univers et ses éléments", [lab("Hydrogène et hélium sont les plus abondants dans l'Univers."), ("b", [tx("Nous sommes faits de poussières d'étoiles")])])
S["K303V3"] = ("Cours", "Les distances dans l'Univers", [("b", [tx("Année-lumière : une distance, pas une durée"), tx("1 a.l. $\\approx 9{,}5\\times10^{12}$ km")])])
S["K304V1"] = ("Rappels de 4e", "Les forces", [("b", [tx('Force : une flèche, une valeur en newtons (N)')])])
S["K304V2"] = ("Cours", "Poids et masse", [("d", [(r"P=m\times g", r"Le poids (N) est proportionnel à la masse (kg) ; $g = 9{,}8$ N/kg sur Terre."), (r"P=60\times9{,}8\approx590\ \mathrm{N}", "Exemple : une personne de 60 kg.")]), ("l", "Sur la Lune, g est environ 6 fois plus petit : le poids change, la masse non."), ("b", [r"P=mg", tx("Masse : kg ; poids : N")])])
S["K304V3"] = ("Cours", "La gravitation", [("b", [tx('Gravitation : attraction entre deux masses'), tx('Elle maintient la Lune autour de la Terre')])])
S["K305V1"] = ("Rappels de maths", "Carré d'un nombre", [lab(r"$v^2 = v \times v$ ; doubler $v$ multiplie $v^2$ par 4."), ("b", [tx("$v^2 = v\\times v$")])])
S["K305V2"] = ("Cours", "Énergie cinétique", [("c", [mt(r"E_c=\frac12\,m\,v^{2}", size=60)], {"align": ORIGIN}), ("l", "En joules, avec m en kg et v en m/s."), ("b", [r"E_c=\frac12mv^2"])])
S["K305V3"] = ("Cours", "Énergie de position", [("b", [tx('Plus un objet est haut, plus son énergie de position est grande'), tx('Chute : énergie de position $\\to$ énergie cinétique')])])
S["K306V1"] = ("Rappels de 4e", "Tension et intensité", [("b", [tx('Tension en volts : voltmètre en dérivation'), tx('Intensité en ampères : ampèremètre en série')])])
S["K306V2"] = ("Cours", "La résistance", [lab("Une résistance s'oppose au passage du courant ; elle se mesure en ohms ($\\Omega$) avec un ohmmètre.", "Plus la résistance est grande, plus l'intensité est faible."), ("b", [tx("Résistance en ohms")])])
S["K306V3"] = ("Cours", "La loi d'Ohm", [("d", [(r"I=\frac{U}{R}=\frac{6\ \mathrm{V}}{300\ \Omega}=0{,}020\ \mathrm{A}", "La même loi donne l'intensité quand on connaît U et R.")]), ("b", [r"U=RI"])])
S["K307V1"] = ("Rappels", "La loi d'Ohm", [("b", [r"U=RI"])])
S["K307V2"] = ("Cours", "La puissance électrique", [("d", [(r"P=U\times I", "Puissance en watts (W)."), (r"P=230\times10=2\,300\ \mathrm{W}", "Un radiateur traversé par 10 A.")]), ("b", [r"P=UI"])])
S["K307V3"] = ("Cours", "L'énergie électrique", [("d", [(r"E=P\times t", r"En joules (W $\times$ s) ou en kilowattheures (kW $\times$ h)."), (r"E=2\ \mathrm{kW}\times3\ \mathrm{h}=6\ \mathrm{kWh}", "C'est ce qu'on paie sur la facture.")]), ("b", [r"E=Pt", tx("1 kWh = 3,6 millions de J")])])
S["K308V1"] = ("Rappels", "Lumière et son", [lab("La lumière va beaucoup plus vite que le son : 300 000 km/s contre 340 m/s."), ("b", [tx("Lumière beaucoup plus rapide")])])
S["K308V2"] = ("Cours", "Émettre et recevoir un signal", [lab("La fibre optique guide la lumière ; les ondes radio et le wifi transportent l'information."), ("b", [tx("Émetteur, signal, récepteur")])])
S["K308V3"] = ("Cours", "Fréquences et sécurité", [lab("Ultrasons (au-delà de 20 kHz) : échographie, sonar.", "Protéger son audition et ses yeux (lasers, UV)."), ("b", [tx("Ultrasons : au-delà de 20 kHz")])])
S["KM01V1"] = ("Maths", "La proportionnalité", [("g", {"xr": [0, 5, 1], "yr": [0, 10, 2], "xl": "x", "yl": "y", "f": [(lambda x: 2 * x, BLEU, r"y=2x")], "dom": [0, 5], "labx": 0.6, "leg": "Deux grandeurs proportionnelles : le graphique est une droite qui passe par l'origine."}), ("b", [tx("Proportionnel : droite passant par l'origine")])])
S["KM01V2"] = ("Maths", "Le produit en croix", [("d", [(r"\frac{3}{6}=\frac{5}{x}", "On cherche x dans un tableau de proportionnalité."), (r"3\times x=6\times5", "Les produits en croix sont égaux."), (r"x=\frac{6\times5}{3}=10", "On divise par 3.")]), ("b", [r"\frac ab=\frac cx\Rightarrow x=\frac{b\,c}{a}"])])
S["KM02V1"] = ("Maths", "Les conversions", [lab("km, hm, dam, m, dm, cm, mm : on multiplie par 10 à chaque rang.", "L, dL, cL, mL ; 1 L = 1 000 mL.", "1 h = 60 min = 3 600 s."), ("b", [tx("Un tableau de conversion évite les erreurs")])])
S["KM03V1"] = ("Maths", "Isoler une grandeur dans une formule", [("d", [(r"U=R\times I", "On veut I."), (r"\frac{U}{R}=\frac{R\times I}{R}", "On divise les deux côtés par R…"), (r"I=\frac{U}{R}", "…R se simplifie.")]), ("l", "Règle d'or : ce qu'on fait à gauche, on le fait à droite."), ("b", [tx("Même opération des deux côtés")])])
S["KB01V1"] = ("Brevet", "Rédiger une réponse", [lab("1. Écrire la formule littérale.", "2. Remplacer par les valeurs, dans les bonnes unités.", "3. Donner le résultat avec son unité.", "4. Répondre à la question par une phrase."), ("b", [tx("Formule, application numérique, unité, phrase")])])

for cid, (kick, titre, spec) in S.items():
    if cid[1] in "M":
        globals()[cid] = type(cid, (Auto,), {"CHAP": "maths", "KICK": "Collège", "TITRE": titre, "SPEC": spec})
    elif cid[1] == "B":
        globals()[cid] = type(cid, (Auto,), {"CHAP": "brevet", "KICK": "Méthode", "TITRE": titre, "SPEC": spec})
    else:
        globals()[cid] = K(cid, kick, titre, spec)
    globals()[cid].__module__ = __name__
