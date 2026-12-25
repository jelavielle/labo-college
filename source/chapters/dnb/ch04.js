{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Chapitre 4 · Sujets types : énergie et électricité */
function sujet(p){let s=R_(60,60,480,280,'var(--card)','var(--ink)',12)+T(300,95,'Sujet : « La trottinette électrique »',{s:17,b:1});['1. Chaîne énergétique du moteur.','2. Énergie cinétique en roulant.','3. Puissance du chargeur (P = U × I).','4. Énergie stockée dans la batterie (E = P × t).','5. Résistance d’un composant (U = R × I).'].forEach((t,i)=>s+=T(90,135+i*40,t,{s:13,a:'start'}));return s}
function chaine(p){let s=`<ellipse cx="90" cy="200" rx="64" ry="26" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`+T(90,205,'batterie',{s:13,b:1})+arrow(154,200,224,200,'#d9a400')+T(190,186,'électrique',{s:11,b:1});
 s+=R_(226,178,130,44,'color-mix(in srgb,var(--energie) 18%,var(--card))','var(--ink)',10)+T(291,206,'moteur',{s:14,b:1})+arrow(356,192,440,150,'#2a7ab8')+T(500,150,'cinétique (utile)',{s:12,b:1})+arrow(356,208,440,250,'#e0453a')+T(500,255,'thermique (perdue)',{s:12,b:1});return s}
const SLIDES=[SL('Un sujet type',10,`<p>Les exercices d’énergie du brevet portent sur : chaînes énergétiques, conservation de l’énergie, énergie cinétique, loi d’Ohm, puissance et énergie électriques.</p>`,sujet),
 SL('Rappels utiles',12,`<ul><li>Ec = ½ × m × v² (m en kg, v en m/s) ;</li><li>U = R × I ; P = U × I ;</li><li>E = P × t (J avec W et s ; kWh avec kW et h) ;</li><li>l’énergie se conserve : reçue = utile + perdue.</li></ul>`,chaine)];
const EXO={vars:()=>({m:PICK([80,90,100]),v:PICK([4,5,6]),U:PICK([36,42]),I:PICK([2,3,4]),h:PICK([2,3,4]),R:PICK([10,47,100]),Ir:PICK([.1,.2,.05])}),stages:[
 QC('Question 1',`<p>Le moteur électrique de la trottinette reçoit de l’énergie de la batterie.</p>`,'Quelle forme d’énergie utile produit-il ?',['cinétique','électrique','lumineuse'],0,{},sujet),
 QN('Question 2',v=>`<p>Masse (trottinette + conducteur) : ${v.m} kg ; vitesse : ${v.v} m/s.</p>`,'Énergie cinétique ?','J',v=>.5*v.m*v.v*v.v,.01,['Ec = ½ × m × v².'],sujet,(x,V)=>Math.abs(x-.5*V.m*V.v)<1e-6?'La vitesse doit être au carré.':null),
 QN('Question 3',v=>`<p>Le chargeur délivre ${v.U} V et ${v.I} A.</p>`,'Puissance ?','W',v=>v.U*v.I,.01,['P = U × I.'],sujet),
 QN('Question 4',v=>`<p>La charge dure ${v.h} h avec cette puissance (${v.U*v.I} W).</p>`,'Énergie reçue en Wh ?','Wh',v=>v.U*v.I*v.h,.01,['E = P × t avec P en W et t en h.'],sujet),
 QN('Question 5',v=>`<p>Une résistance est traversée par ${fr(v.Ir,2)} A sous ${fr(v.R*v.Ir,1)} V.</p>`,'Valeur de la résistance ?','Ω',v=>v.R,.01,['R = U ÷ I.'],sujet),
 QE(['Chaîne énergétique.','Énergie cinétique.','P = U × I et E = P × t.','Loi d’Ohm.'],'',chaine)]};
const EXO2={vars:()=>({P:PICK([1000,1500,2000]),t:PICK([.5,2,3])}),stages:[
 QN('Facture',v=>`<p>Un radiateur de ${v.P} W fonctionne ${fr(v.t,1)} h. Le kWh coûte 0,25 €.</p>`,'Coût ?','€',v=>v.P/1000*v.t*.25,.02,['E (kWh) = P (kW) × t (h).','Coût = E × 0,25.'],QMARK),
 QC('Conservation',`<p>Une lampe reçoit 100 J et émet 20 J de lumière.</p>`,'Énergie thermique perdue :',['80 J','120 J','20 J'],0,{},QMARK),
 QC('Sources',`<p>Laquelle est renouvelable ?</p>`,'Réponse :',['le vent','le pétrole','le charbon'],0,{},QMARK),
 QE(['S’entraîner sur des questions courtes.'],'',QMARK)]};
CHAPTER({num:4,level:'dnb',theme:'energie',themeName:'Brevet · '+TN.energie,title:'Sujets types : énergie et électricité',slides:SLIDES,exo:EXO,exo2:EXO2});
}
