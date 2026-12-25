{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Chapitre 6 · Épreuve blanche chronométrée (30 min) */
/* banque de questions : [énoncé, choix, bonne réponse, explication] ; valeurs tirées au hasard */
const BANK=[
 ()=>{const m=PICK([40,55,70]);return[`Poids d’un objet de ${m} kg (g = 9,8 N/kg) ?`,[fr(m*9.8,0)+' N',m+' N',fr(m/9.8,1)+' N'],0,'P = m × g.']},
 ()=>{const d=PICK([100,200,400]),t=PICK([10,20,25]);return[`Vitesse d’un objet qui parcourt ${d} m en ${t} s ?`,[fr(d/t,1)+' m/s',d*t+' m/s',fr(t/d,2)+' m/s'],0,'v = d ÷ t.']},
 ()=>{const v=PICK([10,15,20]);return[`${v} m/s en km/h ?`,[fr(v*3.6,0)+' km/h',fr(v/3.6,1)+' km/h',v*60+' km/h'],0,'× 3,6.']},
 ()=>{const R=PICK([10,22,47]),I=PICK([.1,.2]);return[`U aux bornes d’une résistance de ${R} Ω traversée par ${fr(I,1)} A ?`,[fr(R*I,1)+' V',fr(R/I,0)+' V',fr(I/R,3)+' V'],0,'U = R × I.']},
 ()=>{const P=PICK([1000,2000]),t=PICK([2,3]);return[`Énergie consommée par un appareil de ${P} W pendant ${t} h ?`,[P*t/1000+' kWh',P*t+' kWh',P/t+' kWh'],0,'E = P × t, en kWh avec P en kW.']},
 ()=>{const m=PICK([2,4]),v=PICK([3,5]);return[`Ec d’un objet de ${m} kg à ${v} m/s ?`,[fr(.5*m*v*v,0)+' J',fr(.5*m*v,0)+' J',m*v*v+' J'],0,'Ec = ½ m v².']},
 ()=>[`Une solution de pH 9 est :`,['basique','acide','neutre'],0,'pH > 7 : basique.'],
 ()=>[`Un précipité bleu avec l’hydroxyde de sodium révèle :`,['Cu²⁺','Fe³⁺','Cl⁻'],0,'Cu²⁺ donne un précipité bleu.'],
 ()=>[`L’eau de chaux se trouble en présence de :`,['dioxyde de carbone','dioxygène','eau'],0,'Test du CO₂.'],
 ()=>{const Z=PICK([8,11,17]);return[`Combien d’électrons dans un atome de numéro atomique Z = ${Z} ?`,[Z+'',Z*2+'',(Z+1)+''],0,'Atome neutre : Z électrons.']},
 ()=>[`L’ion Mg²⁺ provient d’un atome qui a :`,['perdu 2 électrons','gagné 2 électrons','perdu 2 protons'],0,'Charge + : électrons perdus.'],
 ()=>{const t=PICK([3,6,9]);return[`${t} s entre éclair et tonnerre : distance de l’orage ?`,[340*t+' m',fr(340/t,0)+' m',t*300000+' m'],0,'d = 340 × t.']},
 ()=>[`Le son se propage-t-il dans le vide ?`,['non','oui'],0,'Le son a besoin de matière.'],
 ()=>[`Laquelle est une source d’énergie renouvelable ?`,['le Soleil','le gaz naturel','l’uranium'],0,'Le Soleil ne s’épuise pas à notre échelle.'],
 ()=>{const m=PICK([27,54]),V=m/2.7;return[`ρ d’un objet de ${m} g et ${fr(V,0)} cm³ ?`,['2,7 g/cm³',fr(m*V,0)+' g/cm³',fr(V/m,2)+' g/cm³'],0,'ρ = m ÷ V.']},
 ()=>[`Dans un circuit en série, si une lampe grille :`,['les autres s’éteignent','les autres restent allumées'],0,'Une seule boucle : le circuit est ouvert.'],
 ()=>[`L’action de la Terre sur une pomme est une action :`,['à distance','de contact'],0,'La gravitation agit à distance.'],
 ()=>[`Formule chimique de la molécule d’eau :`,['H₂O','HO₂','H₂O₂'],0,'2 H et 1 O.']];
const DEF={title:'Épreuve blanche (30 min)',kick:'Brevet · 12 questions tirées au hasard',
mission(){const qs=BANK.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,12).map(i=>{const[q,o,a,w]=BANK[i]();const ord=o.map((_,j)=>j).sort(()=>Math.random()-.5);return{q,o:ord.map(j=>o[j]),a:ord.indexOf(a),w}});return{qs}},
init(){return{i:0,score:0,t:30*60,run:false,log:[],ans:{}}},
missionHTML:M=>`<p><b>Épreuve :</b> 12 questions, 30 minutes. Lance le chrono, réponds à chaque question ; ta note sur 20 s’affiche à la fin. Une correction est donnée après chaque réponse.</p>`,objs(){return[]},
draw(S,M){let s=lcd(220,20,160,Math.floor(S.t/60)+' min '+String(Math.floor(S.t%60)).padStart(2,'0'),S.t<300?'#ff6a5a':'#ffd23a');if(S.i>=M.qs.length||S.t<=0){const n=Math.round(S.score/M.qs.length*20*2)/2;s+=T(300,170,'Note : '+fr(n,n%1?1:0)+' sur 20',{s:36,b:1})+T(300,220,S.score+' bonne(s) réponse(s) sur '+M.qs.length,{s:15});return s}
 const Q=M.qs[S.i];s+=T(300,100,'Question '+(S.i+1)+' / '+M.qs.length,{s:13,b:1,c:'var(--mut)'});const words=Q.q.split(' ');let line='',ln=0;words.forEach(w=>{if((line+w).length>46){s+=T(300,140+ln*26,line,{s:16,b:1});line='';ln++}line+=w+' '});s+=T(300,140+ln*26,line,{s:16,b:1});
 Q.o.forEach((o,j)=>s+=T(300,230+j*34,String.fromCharCode(65+j)+'. '+o,{s:15}));s+=T(300,380,'score : '+S.score,{s:13,c:'var(--mut)'});return s},
tick(dt,S,M){if(!S.run)return false;S.t=Math.max(0,S.t-dt);if(S.t<=0)S.run=false;return true},
controls(S,M){const Q=M.qs[Math.min(S.i,M.qs.length-1)];return[{label:'Chrono',items:[{t:S.run?'En cours…':'Lancer l’épreuve',a:'go'}]},{label:'Ta réponse',items:Q.o.map((o,j)=>({t:String.fromCharCode(65+j),a:'r'+j}))}]},
act(a,S,M,E){if(a==='go'){S.run=true;return true}if(!S.run&&S.i<M.qs.length&&S.t>0)return E.say('Lance d’abord l’épreuve.');if(S.i>=M.qs.length||S.t<=0)return E.say('Épreuve terminée.');
 const Q=M.qs[S.i],j=+a.slice(1),ok=j===Q.a;if(ok)S.score++;S.log.push(ok);S.i++;if(S.i>=M.qs.length){S.run=false;S.ans.ok=true;const n=Math.round(S.score/M.qs.length*20*2)/2;return E.ok('Épreuve terminée : '+fr(n,n%1?1:0)+' / 20.')}
 return ok?E.say('Juste ! '+Q.w):E.say('Faux : la bonne réponse était '+String.fromCharCode(65+Q.a)+'. '+Q.w)},
hint(){return 'Écris la formule au brouillon avant de choisir.'},
bilan(S,M){return{items:[[!!S.ans.ok,'Épreuve terminée'],[S.score>=6,'Au moins la moyenne',S.score+' / '+M.qs.length]],html:''}},demo:[['a','go'],['f',(S,M,B)=>{M.qs.forEach(Q=>B.act('r'+Q.a))}]]};
const SLIDES=[SL('Conseils pour l’épreuve',10,`<p>L’épreuve de sciences du brevet dure 1 heure pour deux disciplines : environ <b>30 minutes</b> de physique-chimie. Lis tout le sujet, commence par ce que tu sais faire, rédige proprement et vérifie les unités.</p>`,()=>T(300,200,'30 min',{s:80,b:1,c:'var(--acc)'}))];
CHAPTER({num:6,level:'dnb',theme:'energie',themeName:'Brevet · Épreuve blanche',title:'Épreuve blanche chronométrée (30 min)',slides:SLIDES,manip:DEF});
}
