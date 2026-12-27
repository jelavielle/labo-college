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
S["K401V1"] = ("Rappels de 5e", "Corps purs et mélanges", [lab("Un corps pur ne contient qu'une seule espèce chimique."), ("b", [tx("Corps pur : une espèce")])])
S["K401V2"] = ("Cours", "Molécules et atomes", [lab("La matière est faite de molécules, elles-mêmes faites d'atomes.", r"$\ce{H2O}$ : 2 atomes d'hydrogène et 1 d'oxygène ; $\ce{CO2}$ : 1 carbone et 2 oxygènes."), ("b", [tx("Formule : nature et nombre d'atomes")])])
S["K401V3"] = ("Cours", "Expliquer les états", [lab("Solide : molécules serrées et ordonnées.", "Liquide : serrées mais désordonnées.", "Gaz : éloignées et très agitées."), ("b", [tx("Modèle moléculaire des trois états")])])
S["K402V1"] = ("Rappels de 5e", "Changements d'état", [lab("Lors d'un changement d'état, les molécules ne changent pas."), ("b", [tx("Transformation physique : mêmes molécules")])])
S["K402V2"] = ("Cours", "Transformation chimique", [lab("Des réactifs disparaissent, des produits apparaissent.", "Les atomes se réarrangent : ils se conservent, la masse aussi."), ("c", [ce(r"C + O2 -> CO2", 52)], {"align": ORIGIN, "top": DOWN * 1.0}), ("b", [tx("Atomes et masse conservés")])])
S["K402V3"] = ("Cours", "Équilibrer une équation", [("d", [(r"\ce{CH4 + O2 -> CO2 + H2O}", "On compte les atomes de chaque côté…"), (r"\ce{CH4 + 2\,O2 -> CO2 + 2\,H2O}", "…et on ajuste avec des nombres devant les formules.")]), ("b", [tx("Même nombre de chaque atome des deux côtés")])])
S["K403V1"] = ("Rappels de maths", "Diviser et convertir", [lab(r"$1\ \mathrm{L} = 1\,000\ \mathrm{mL}$ ; $1\ \mathrm{kg} = 1\,000\ \mathrm{g}$", r"$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$"), ("b", [tx("Convertir avant de calculer")])])
S["K403V2"] = ("Cours", "La masse volumique", [("d", [(r"\rho=\frac{m}{V}", "Masse divisée par volume."), (r"\rho_{eau}=1\ \mathrm{g/mL}=1\,000\ \mathrm{g/L}", "Valeur à connaître.")]), ("b", [r"\rho=\frac mV"])])
S["K403V3"] = ("Cours", "Flotter ou couler", [lab("Un objet flotte sur l'eau si sa masse volumique est plus petite que celle de l'eau.", "L'huile flotte sur l'eau ; un caillou coule."), ("b", [tx("$\\rho_{objet} < \\rho_{liquide}$ : flotte")])])
S["K404V1"] = ("Rappels", "Solutions", [lab("Une solution contient un soluté dissous dans un solvant."), ("b", [tx("Soluté + solvant")])])
S["K404V2"] = ("Cours", "L'échelle de pH", [lab("pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.", "On le mesure avec du papier pH ou un pH-mètre."), ("b", [tx("Acide < 7 < basique")])])
S["K404V3"] = ("Cours", "Ions et dilution", [lab(r"Acide : beaucoup d'ions $\ce{H+}$ ; basique : beaucoup d'ions $\ce{HO-}$.", "Diluer un acide rapproche son pH de 7."), ("b", [tx("Diluer : pH vers 7"), tx("Sécurité : lunettes et gants")])])
S["K405V1"] = ("Rappels de 5e", "Vitesse", [("c", [mt(r"v=\frac dt", size=60)], {"align": ORIGIN}), ("b", [r"v=\frac dt"])])
S["K405V2"] = ("Cours", "Relativité du mouvement", [lab("Un passager est immobile par rapport au bus, en mouvement par rapport au trottoir.", "On doit toujours préciser le référentiel."), ("b", [tx("Mouvement : par rapport à un référentiel")])])
S["K405V3"] = ("Cours", "Calculer une vitesse", [("d", [(r"v=\frac{d}{t}=\frac{100\ \mathrm{m}}{10\ \mathrm{s}}=10\ \mathrm{m/s}", "Un sprinteur."), (r"10\times3{,}6=36\ \mathrm{km/h}", "Conversion.")]), ("b", [tx("m/s $\\times$ 3,6 = km/h")])])
S["K406V1"] = ("Rappels", "Actions", [lab("Pousser, tirer, attirer : une action peut mettre en mouvement ou déformer."), ("b", [tx("Action : met en mouvement, déforme")])])
S["K406V2"] = ("Cours", "Actions de contact et à distance", [lab("Contact : main, sol, corde.", "À distance : attraction de la Terre, aimant."), ("b", [tx("Contact ou à distance")])])
S["K406V3"] = ("Cours", "Représenter une force", [lab("Par une flèche : point d'application, direction, sens, valeur (en newtons, N).", "Diagramme objet-interactions : qui agit sur qui."), ("b", [tx("Force : flèche, valeur en N")])])
S["K407V1"] = ("Rappels de 5e", "Série et dérivation", [lab("Série : une boucle ; dérivation : plusieurs boucles."), ("b", [tx("Série / dérivation")])])
S["K407V2"] = ("Cours", "L'intensité", [lab("Elle se mesure en ampères (A) avec un ampèremètre branché en série.", "Série : même intensité partout. Dérivation : $I = I_1 + I_2$."), ("b", [tx("Ampèremètre en série"), r"I=I_1+I_2"])])
S["K407V3"] = ("Cours", "La tension", [lab("Elle se mesure en volts (V) avec un voltmètre branché en dérivation.", "Série : $U = U_1 + U_2$. Dérivation : même tension aux bornes des branches."), ("b", [tx("Voltmètre en dérivation"), r"U=U_1+U_2"])])
S["K408V1"] = ("Rappels de 6e", "Le son", [lab("Un son est produit par une vibration et a besoin d'un milieu."), ("b", [tx("Vibration + milieu")])])
S["K408V2"] = ("Cours", "Vitesse du son", [("d", [(r"v_{air}\approx340\ \mathrm{m/s}", "Dans l'air."), (r"d=v\times t=340\times3=1\,020\ \mathrm{m}", "L'orage est à 1 km si le tonnerre arrive 3 s après l'éclair.")]), ("b", [tx("Air : 340 m/s ; eau : 1 500 m/s")])])
S["K408V3"] = ("Cours", "Fréquence et niveau sonore", [lab("Fréquence (Hz) : grave ou aigu. Audible : 20 Hz à 20 000 Hz.", "Niveau sonore (dB) : danger au-delà de 85 dB."), ("b", [tx("Hz : hauteur ; dB : intensité")])])
S["K301V1"] = ("Rappels de 4e", "Molécules et atomes", [lab("Les molécules sont faites d'atomes."), ("b", [tx("Molécule = assemblage d'atomes")])])
S["K301V2"] = ("Cours", "Structure de l'atome", [lab("Un noyau (protons et neutrons) et des électrons autour.", "L'atome est électriquement neutre : autant de protons que d'électrons."), ("b", [tx("Noyau + électrons ; atome neutre")])])
S["K301V3"] = ("Cours", "Les ions", [lab(r"Un ion est un atome qui a perdu ou gagné des électrons : $\ce{Na+}$, $\ce{Cl-}$, $\ce{Cu^{2+}}$.", "Cation : charge positive ; anion : charge négative."), ("b", [tx("Cation $+$ ; anion $-$")])])
S["K302V1"] = ("Rappels de 4e", "Le pH", [lab("pH < 7 : acide ; pH > 7 : basique."), ("b", [tx("Échelle de pH")])])
S["K302V2"] = ("Cours", "Tests d'ions", [lab("Soude + ion cuivre : précipité bleu ; ion fer(II) : vert ; ion fer(III) : rouille.", "Nitrate d'argent + ion chlorure : précipité blanc qui noircit à la lumière."), ("b", [tx("Précipités de couleurs caractéristiques")])])
S["K302V3"] = ("Cours", "Acides et métaux", [lab("L'acide chlorhydrique attaque le fer : il se forme du dihydrogène (petite détonation au contact d'une flamme).", "Les ions fer(II) apparaissent dans la solution."), ("b", [tx("Acide + métal $\\to$ dihydrogène + ions métalliques")])])
S["K303V1"] = ("Rappels", "Les atomes", [lab("Il existe une centaine d'éléments chimiques, rangés dans le tableau périodique."), ("b", [tx("Tableau périodique")])])
S["K303V2"] = ("Cours", "L'Univers et ses éléments", [lab("Les éléments ont été formés dans les étoiles.", "Hydrogène et hélium sont les plus abondants dans l'Univers."), ("b", [tx("Nous sommes faits de poussières d'étoiles")])])
S["K303V3"] = ("Cours", "Les distances dans l'Univers", [lab("Année-lumière : distance parcourue par la lumière en un an, environ $9{,}5\\times10^{12}$ km."), ("b", [tx("1 a.l. $\\approx 9{,}5\\times10^{12}$ km")])])
S["K304V1"] = ("Rappels de 4e", "Les forces", [lab("Une force se représente par une flèche ; sa valeur est en newtons."), ("b", [tx("Force en N")])])
S["K304V2"] = ("Cours", "Poids et masse", [("d", [(r"P=m\times g", r"Le poids (N) est proportionnel à la masse (kg) ; $g = 9{,}8$ N/kg sur Terre."), (r"P=60\times9{,}8\approx590\ \mathrm{N}", "Exemple : une personne de 60 kg.")]), ("l", "Sur la Lune, g est environ 6 fois plus petit : le poids change, la masse non."), ("b", [r"P=mg", tx("Masse : kg ; poids : N")])])
S["K304V3"] = ("Cours", "La gravitation", [lab("Deux objets qui ont une masse s'attirent.", "Cette attraction diminue quand la distance augmente ; elle maintient la Lune autour de la Terre."), ("b", [tx("Gravitation : attraction entre masses")])])
S["K305V1"] = ("Rappels de maths", "Carré d'un nombre", [lab(r"$v^2 = v \times v$ ; doubler $v$ multiplie $v^2$ par 4."), ("b", [tx("$v^2 = v\\times v$")])])
S["K305V2"] = ("Cours", "Énergie cinétique", [("c", [mt(r"E_c=\frac12\,m\,v^{2}", size=60)], {"align": ORIGIN}), ("l", "En joules, avec m en kg et v en m/s. À 100 km/h, l'énergie est 4 fois plus grande qu'à 50 km/h : distance de freinage plus longue."), ("b", [r"E_c=\frac12mv^2"])])
S["K305V3"] = ("Cours", "Énergie de position", [lab("Plus un objet est haut, plus son énergie de position est grande.", "En tombant, elle se convertit en énergie cinétique."), ("b", [tx("Chute : position $\\to$ cinétique")])])
S["K306V1"] = ("Rappels de 4e", "Tension et intensité", [lab("Tension en V (voltmètre en dérivation) ; intensité en A (ampèremètre en série)."), ("b", [tx("V et A")])])
S["K306V2"] = ("Cours", "La résistance", [lab("Une résistance s'oppose au passage du courant ; elle se mesure en ohms ($\\Omega$) avec un ohmmètre.", "Plus la résistance est grande, plus l'intensité est faible."), ("b", [tx("Résistance en ohms")])])
S["K306V3"] = ("Cours", "La loi d'Ohm", [("d", [(r"U=R\times I", r"Tension (V) = résistance ($\Omega$) $\times$ intensité (A)."), (r"R=\frac{U}{I}=\frac{6\ \mathrm{V}}{0{,}020\ \mathrm{A}}=300\ \Omega", "Exemple.")]), ("b", [r"U=RI"])])
S["K307V1"] = ("Rappels", "La loi d'Ohm", [("c", [mt(r"U=R\times I", size=56)], {"align": ORIGIN}), ("b", [r"U=RI"])])
S["K307V2"] = ("Cours", "La puissance électrique", [("d", [(r"P=U\times I", "Puissance en watts (W)."), (r"P=230\times10=2\,300\ \mathrm{W}", "Un radiateur traversé par 10 A.")]), ("b", [r"P=UI"])])
S["K307V3"] = ("Cours", "L'énergie électrique", [("d", [(r"E=P\times t", r"En joules (W $\times$ s) ou en kilowattheures (kW $\times$ h)."), (r"E=2\ \mathrm{kW}\times3\ \mathrm{h}=6\ \mathrm{kWh}", "C'est ce qu'on paie sur la facture.")]), ("b", [r"E=Pt", tx("1 kWh = 3,6 millions de J")])])
S["K308V1"] = ("Rappels", "Lumière et son", [lab("La lumière va beaucoup plus vite que le son : 300 000 km/s contre 340 m/s."), ("b", [tx("Lumière beaucoup plus rapide")])])
S["K308V2"] = ("Cours", "Émettre et recevoir un signal", [lab("Un signal est émis par un émetteur et capté par un récepteur.", "La fibre optique guide la lumière ; les ondes radio et le wifi transportent l'information."), ("b", [tx("Émetteur, signal, récepteur")])])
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
