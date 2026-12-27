{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Boîte à outils · Questions flash : une question au hasard sur tout le programme, réponse immédiate */
/* banque : [thème, () => [énoncé, choix, n° bonne réponse, explication]] ; valeurs tirées au hasard */
const PK=a=>a[Math.floor(Math.random()*a.length)];
const Q=(th,f)=>[th,typeof f==='function'?f:()=>f];
const BANK=[
 /* matière */
 Q('matiere',['Une solution de pH 3 est :',['acide','basique','neutre'],0,'pH < 7 : acide.']),
 Q('matiere',['Une solution de pH 11 est :',['basique','acide','neutre'],0,'pH > 7 : basique.']),
 Q('matiere',['L’eau pure a un pH de :',['7','0','14'],0,'L’eau pure est neutre : pH = 7.']),
 Q('matiere',['Quand on dilue un acide, son pH :',['augmente vers 7','diminue','ne change pas'],0,'Moins d’ions H⁺ : la solution est moins acide.']),
 Q('matiere',['Un précipité bleu avec la soude révèle l’ion :',['cuivre Cu²⁺','fer Fe³⁺','chlorure Cl⁻'],0,'Cu²⁺ : précipité bleu.']),
 Q('matiere',['Un précipité rouille avec la soude révèle l’ion :',['fer III Fe³⁺','fer II Fe²⁺','cuivre Cu²⁺'],0,'Fe³⁺ : rouille ; Fe²⁺ : vert.']),
 Q('matiere',['Le nitrate d’argent donne un précipité blanc avec l’ion :',['chlorure Cl⁻','cuivre Cu²⁺','sodium Na⁺'],0,'Test des ions chlorure.']),
 Q('matiere',['L’eau de chaux se trouble en présence de :',['dioxyde de carbone','dioxygène','dihydrogène'],0,'Test du CO₂.']),
 Q('matiere',['Le sulfate de cuivre anhydre bleuit en présence :',['d’eau','de dioxygène','de sel'],0,'Test de l’eau.']),
 Q('matiere',['Une flamme approchée produit une petite détonation : le gaz est :',['du dihydrogène','du dioxygène','du CO₂'],0,'Test du dihydrogène H₂.']),
 Q('matiere',['Formule de la molécule de dioxyde de carbone :',['CO₂','C₂O','CO'],0,'1 atome C et 2 atomes O.']),
 Q('matiere',['Combien d’atomes dans la molécule de méthane CH₄ ?',['5','4','2'],0,'1 C + 4 H = 5 atomes.']),
 Q('matiere',['Lors d’une transformation chimique, la masse totale :',['se conserve','augmente','diminue'],0,'Les atomes se réarrangent, aucun ne disparaît.']),
 Q('matiere',()=>{const Z=PK([6,8,11,13,17]);return[`Un atome de numéro atomique Z = ${Z} possède :`,[`${Z} électrons`,`${2*Z} électrons`,`${Z+1} électrons`],0,'Atome neutre : autant d’électrons que de protons (Z).']}),
 Q('matiere',['L’ion Na⁺ provient d’un atome qui a :',['perdu 1 électron','gagné 1 électron','perdu 1 proton'],0,'Charge + : un électron en moins.']),
 Q('matiere',['L’ion Cl⁻ provient d’un atome qui a :',['gagné 1 électron','perdu 1 électron','gagné 1 proton'],0,'Charge − : un électron en plus.']),
 Q('matiere',['Le noyau d’un atome contient :',['des protons et des neutrons','des électrons','seulement des neutrons'],0,'Les électrons sont autour du noyau.']),
 Q('matiere',()=>{const m=PK([27,54,81]),V=m/2.7;return[`Un objet de ${m} g a un volume de ${fr(V,0)} cm³. Sa masse volumique :`,['2,7 g/cm³',fr(m*V,0)+' g/cm³',fr(V/m,2)+' g/cm³'],0,'ρ = m ÷ V.']}),
 Q('matiere',['Un objet flotte sur l’eau si sa masse volumique est :',['inférieure à 1 g/cm³','supérieure à 1 g/cm³','égale à 7,9 g/cm³'],0,'ρ(eau) = 1 g/cm³.']),
 Q('matiere',['Pendant le changement d’état d’un corps pur, la température :',['reste constante (palier)','augmente','diminue toujours'],0,'C’est le palier de changement d’état.']),
 Q('matiere',['Le passage de l’état liquide à l’état gazeux s’appelle :',['la vaporisation','la liquéfaction','la fusion'],0,'Liquide → gaz : vaporisation.']),
 /* mouvement */
 Q('mouvement',()=>{const d=PK([100,200,400]),t=PK([10,20,25]);return[`Un objet parcourt ${d} m en ${t} s. Sa vitesse moyenne :`,[fr(d/t,1)+' m/s',d*t+' m/s',fr(t/d,2)+' m/s'],0,'v = d ÷ t.']}),
 Q('mouvement',()=>{const v=PK([10,20,25]);return[`${v} m/s en km/h :`,[fr(v*3.6,0)+' km/h',fr(v/3.6,1)+' km/h',v*60+' km/h'],0,'m/s → km/h : × 3,6.']}),
 Q('mouvement',()=>{const v=PK([36,72,90]);return[`${v} km/h en m/s :`,[fr(v/3.6,0)+' m/s',fr(v*3.6,0)+' m/s',v*1000+' m/s'],0,'km/h → m/s : ÷ 3,6.']}),
 Q('mouvement',()=>{const v=PK([50,80,90]),t=PK([2,3]);return[`Une voiture roule à ${v} km/h pendant ${t} h. Distance :`,[v*t+' km',fr(v/t,0)+' km',v+t+' km'],0,'d = v × t.']}),
 Q('mouvement',['Des points de plus en plus espacés sur une chronophotographie : le mouvement est :',['accéléré','uniforme','ralenti'],0,'La distance parcourue à chaque intervalle augmente.']),
 Q('mouvement',['Le mouvement d’une roue de vélo autour de son axe est :',['circulaire','rectiligne','immobile'],0,'Chaque point décrit un cercle.']),
 Q('mouvement',['Assis dans un train qui roule, par rapport au train tu es :',['immobile','en mouvement'],0,'Le mouvement dépend du référentiel.']),
 Q('mouvement',()=>{const m=PK([10,40,55,70]);return[`Poids d’un objet de ${m} kg sur Terre (g = 9,8 N/kg) :`,[fr(m*9.8,0)+' N',m+' N',fr(m/9.8,1)+' N'],0,'P = m × g.']}),
 Q('mouvement',['La masse d’un astronaute sur la Lune :',['est la même que sur Terre','est 6 fois plus petite','est nulle'],0,'La masse ne change pas ; c’est le poids qui change.']),
 Q('mouvement',['Le poids s’exprime en :',['newtons (N)','kilogrammes (kg)','joules (J)'],0,'Une force se mesure en newtons.']),
 Q('mouvement',['L’attraction de la Terre sur la Lune est une action :',['à distance','de contact'],0,'La gravitation agit à distance.']),
 Q('mouvement',['Quand deux objets s’éloignent, l’attraction gravitationnelle entre eux :',['diminue','augmente','reste la même'],0,'Elle diminue avec la distance.']),
 Q('mouvement',['On représente une force par :',['un segment fléché','un point','un cercle'],0,'Point d’application, direction, sens, valeur.']),
 /* énergie */
 Q('energie',()=>{const m=PK([2,4,10]),v=PK([3,5,10]);return[`Énergie cinétique d’un objet de ${m} kg à ${v} m/s :`,[fr(.5*m*v*v,0)+' J',fr(.5*m*v,0)+' J',m*v*v+' J'],0,'Ec = ½ × m × v².']}),
 Q('energie',['Si la vitesse double, l’énergie cinétique est multipliée par :',['4','2','8'],0,'Ec dépend de v².']),
 Q('energie',['Un objet qui tombe convertit son énergie de position en :',['énergie cinétique','énergie chimique','énergie lumineuse'],0,'Il prend de la vitesse en descendant.']),
 Q('energie',()=>{const P=PK([1000,2000,2500]),t=PK([2,3]);return[`Énergie consommée par un appareil de ${P} W pendant ${t} h :`,[fr(P*t/1000,1)+' kWh',P*t+' kWh',fr(P/t,0)+' kWh'],0,'E = P × t, avec P en kW et t en h.']}),
 Q('energie',()=>{const U=PK([6,12]),I=PK([.5,2]);return[`Puissance d’un appareil sous ${U} V parcouru par ${fr(I,1)} A :`,[fr(U*I,0)+' W',fr(U/I,0)+' W',fr(U+I,1)+' W'],0,'P = U × I.']}),
 Q('energie',['Laquelle est une source d’énergie renouvelable ?',['le vent','le pétrole','le charbon'],0,'Le vent se renouvelle rapidement.']),
 Q('energie',['Laquelle n’est pas renouvelable ?',['l’uranium','le Soleil','la biomasse'],0,'Le stock d’uranium est limité.']),
 Q('energie',['Dans une lampe, l’énergie électrique est convertie en :',['énergie lumineuse et thermique','énergie chimique','énergie cinétique seulement'],0,'Une partie part toujours en chaleur.']),
 Q('energie',()=>{const R=PK([10,22,47,100]),I=PK([.1,.2]);return[`Tension aux bornes d’une résistance de ${R} Ω parcourue par ${fr(I,1)} A :`,[fr(R*I,1)+' V',fr(R/I,0)+' V',fr(I/R,3)+' V'],0,'U = R × I (loi d’Ohm).']}),
 Q('energie',['Dans un circuit en série, l’intensité :',['est la même partout','s’additionne','est nulle dans la lampe'],0,'Une seule boucle : même courant partout.']),
 Q('energie',['Dans un circuit en dérivation, si une lampe grille, les autres :',['restent allumées','s’éteignent'],0,'Chaque branche a sa propre boucle.']),
 Q('energie',['L’ampèremètre se branche :',['en série','en dérivation'],0,'Il mesure le courant qui le traverse.']),
 Q('energie',['Le voltmètre se branche :',['en dérivation','en série'],0,'Il mesure une tension aux bornes d’un dipôle.']),
 Q('energie',['L’unité de la résistance électrique est :',['l’ohm (Ω)','le volt (V)','l’ampère (A)'],0,'R se mesure en ohms.']),
 /* signaux */
 Q('ondes',['Le son peut-il se propager dans le vide ?',['non','oui'],0,'Le son a besoin d’un milieu matériel.']),
 Q('ondes',['La lumière peut-elle se propager dans le vide ?',['oui','non'],0,'La lumière du Soleil traverse l’espace.']),
 Q('ondes',['Vitesse du son dans l’air :',['environ 340 m/s','300 000 km/s','3 m/s'],0,'v(son) ≈ 340 m/s.']),
 Q('ondes',['Vitesse de la lumière dans le vide :',['300 000 km/s','340 m/s','300 km/s'],0,'c = 3 × 10⁸ m/s.']),
 Q('ondes',()=>{const t=PK([3,6,9]);return[`${t} s entre l’éclair et le tonnerre : l’orage est à :`,[340*t+' m',fr(340/t,0)+' m',3*t+' km'],0,'d = v × t = 340 × t.']}),
 Q('ondes',['Un son aigu a une fréquence :',['élevée','faible'],0,'Grave : basse fréquence ; aigu : haute fréquence.']),
 Q('ondes',['L’oreille humaine entend les sons de fréquence :',['20 Hz à 20 000 Hz','0 à 20 Hz','plus de 20 000 Hz'],0,'Au-delà : ultrasons ; en dessous : infrasons.']),
 Q('ondes',['Au-delà de quel niveau sonore l’oreille est-elle en danger ?',['85 dB','30 dB','10 dB'],0,'Protège tes oreilles au-dessus de 85 dB.']),
 Q('ondes',['On voit un objet qui n’émet pas de lumière parce qu’il :',['diffuse la lumière qu’il reçoit','produit sa propre lumière','absorbe toute la lumière'],0,'C’est un objet diffusant.']),
 Q('ondes',['La lumière se propage dans un milieu homogène :',['en ligne droite','en zigzag','en cercle'],0,'Propagation rectiligne : on dessine des rayons.']),
 Q('ondes',['Une année-lumière est :',['une distance','une durée','une vitesse'],0,'La distance parcourue par la lumière en un an.']),
 Q('ondes',['Un signal transporte :',['une information','de la matière','une force'],0,'De l’émetteur vers le récepteur.'])];
const THN={tout:'Tout le programme',matiere:'Matière',mouvement:'Mouvement',energie:'Énergie',ondes:'Signaux'};
const THC={matiere:'var(--matiere)',mouvement:'var(--mouvement)',energie:'var(--energie)',ondes:'var(--ondes)'};
function tirer(S){const L=BANK.map((b,i)=>i).filter(i=>S.th==='tout'||BANK[i][0]===S.th).filter(i=>i!==S.last);const i=PK(L);S.last=i;const[q,o,a,w]=BANK[i][1]();const ord=o.map((_,j)=>j).sort(()=>Math.random()-.5);S.q={th:BANK[i][0],q,o:ord.map(j=>o[j]),a:ord.indexOf(a),w};S.rep=null}
let REC=0;try{REC=+localStorage.getItem('dnb-flash-record')||0}catch(e){}
const DEF={title:'Questions flash',kick:'Brevet · une question au hasard, réponse immédiate',
mission(){return{}},
init(){const S={th:'tout',n:0,ok:0,serie:0,rec:REC,last:-1,ans:{}};tirer(S);return S},
missionHTML:M=>`<p><b>Mission :</b> réponds le plus vite possible. La correction s’affiche tout de suite. Choisis un thème ou mélange tout le programme, et essaie de battre ton record de bonnes réponses d’affilée.</p>`,objs(){return[]},
draw(S){const Qn=S.q;let s=R_(20,14,560,40,'var(--card)','var(--line)',10)+T(110,40,THN[S.th],{s:14,b:1,c:'var(--mut)'})+T(330,40,'série : '+S.serie,{s:15,b:1,c:'var(--acc)'})+T(490,40,'record : '+S.rec,{s:14,b:1});
 s+=R_(20,70,560,6,'var(--line)','none',3)+R_(20,70,560*Math.min(1,S.serie/10),6,THC[Qn.th],'none',3);
 const words=Qn.q.split(' ');let line='',ln=0;words.forEach(w=>{if((line+w).length>44){s+=T(300,116+ln*26,line,{s:17,b:1});line='';ln++}line+=w+' '});s+=T(300,116+ln*26,line,{s:17,b:1});
 Qn.o.forEach((o,j)=>{const y=188+j*50,etat=S.rep==null?0:(j===Qn.a?1:(j===S.rep?2:0));s+=R_(80,y,440,40,etat===1?'color-mix(in srgb,var(--mouvement) 25%,var(--card))':etat===2?'color-mix(in srgb,#e0453a 25%,var(--card))':'var(--card)',etat===1?'var(--mouvement)':etat===2?'#e0453a':'var(--ink)',10,etat?3:1.5)+T(300,y+26,String.fromCharCode(65+j)+'.  '+o,{s:15,b:etat?1:0})});
 if(S.rep!=null)s+=T(300,372,(S.rep===Qn.a?'Juste ! ':'Pas tout à fait. ')+Qn.w,{s:14,b:1,c:S.rep===Qn.a?'var(--mouvement)':'#e0453a'});
 s+=T(300,396,S.ok+' bonne(s) réponse(s) sur '+S.n,{s:12,c:'var(--mut)'});return s},
tick(){return false},
controls(S){return[{label:'Ta réponse',items:S.q.o.map((o,j)=>({t:String.fromCharCode(65+j),a:'r'+j}))},{label:'Suite',items:[{t:'Question suivante →',a:'next'}]},{label:'Thème',items:Object.keys(THN).map(k=>({t:THN[k],a:'t-'+k}))}]},
act(a,S,M,E){if(a==='next'){tirer(S);return true}
 if(a.startsWith('t-')){S.th=a.slice(2);S.serie=0;tirer(S);return E.say('Thème : '+THN[S.th]+'.')}
 if(S.rep!=null)return E.say('Passe à la question suivante.');
 const j=+a.slice(1),ok=j===S.q.a;S.rep=j;S.n++;if(ok){S.ok++;S.serie++;if(S.serie>S.rec){S.rec=S.serie;REC=S.rec;try{localStorage.setItem('dnb-flash-record',S.rec)}catch(e){}}}else S.serie=0;
 if(S.ok>=10)S.ans.ok=true;return ok?E.say('Juste ! '+S.q.w):E.say('Faux : la bonne réponse était '+String.fromCharCode(65+S.q.a)+'. '+S.q.w)},
hint(S){return 'Écris la formule au brouillon, puis vérifie l’unité de la réponse.'},
bilan(S){return{items:[[S.ok>=10,'10 bonnes réponses',S.ok+' / '+S.n],[S.rec>=5,'Une série de 5 d’affilée','record : '+S.rec]],html:''}},demo:[['f',(S,M,B)=>{for(let k=0;k<3;k++){B.act('r'+S.q.a);B.act('next')}}]]};
const SLIDES=[SL('Questions flash',8,`<p>Une question au hasard sur tout le programme de physique-chimie du collège : la <b>matière</b>, le <b>mouvement</b>, l’<b>énergie</b> et les <b>signaux</b>. Les valeurs changent à chaque tirage.</p><p>Va dans l’onglet <b>Manipuler</b> pour commencer. Quelques minutes par jour suffisent pour tout revoir avant le brevet.</p>`,()=>C_(300,190,95,'color-mix(in srgb,var(--acc) 10%,var(--card))','var(--acc)',3)+L_(300,190,300,120,'var(--acc)',5)+L_(300,190,350,215,'var(--acc)',5)+T(300,330,'une question · une réponse · tout de suite',{s:15,b:1}))];
CHAPTER({num:'⏱',level:'dnb',theme:'energie',themeName:'Brevet · Boîte à outils',title:'Questions flash du brevet',slides:SLIDES,manip:DEF});window.CHAP.sub='Brevet · Boîte à outils';
}
