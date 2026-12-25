{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 1 · Molécules et atomes */
const MOLS={H2O:['eau','H₂O',{H:2,O:1}],CO2:['dioxyde de carbone','CO₂',{C:1,O:2}],O2:['dioxygène','O₂',{O:2}],H2:['dihydrogène','H₂',{H:2}],CH4:['méthane','CH₄',{C:1,H:4}],N2:['diazote','N₂',{N:2}],NH3:['ammoniac','NH₃',{N:1,H:3}],C2H6O:['éthanol','C₂H₆O',{C:2,H:6,O:1}]};
const M2={...M,NH3:{a:[['N',0,0],['H',-18,12],['H',18,12],['H',0,-20]],b:[[0,1],[0,2],[0,3]]},C2H6O:{a:[['C',-16,0],['C',16,0],['O',40,-10],['H',-30,-16],['H',-30,16],['H',-16,22],['H',16,22],['H',16,-22],['H',56,0]],b:[[0,1],[1,2],[0,3],[0,4],[0,5],[1,6],[1,7],[2,8]]}};
function atomes(p){let s='';const L=[['H','hydrogène'],['C','carbone'],['O','oxygène'],['N','azote']];L.forEach(([e,n],i)=>{if(p<i*.15)return;const x=90+i*140;s+=atom(x,170,e,2.2)+T(x,240,n,{s:14,b:1})+T(x,262,'symbole '+e,{s:12,c:'var(--mut)'})});
 if(p>.7)s+=T(300,330,'Toute la matière est faite d’atomes, représentés par des symboles.',{s:14,b:1});return s}
function molec(p){let s='';const L=['H2O','CO2','O2','CH4'];L.forEach((k,i)=>{if(p<i*.2)return;const x=90+i*140;s+=mol(x,170,M2[k],1.6)+T(x,240,MOLS[k][1],{s:18,b:1})+T(x,264,MOLS[k][0],{s:12,c:'var(--mut)'})});return s}
function formule(p){let s=mol(160,190,M2.CO2,2.4)+T(160,270,'1 atome de carbone',{s:13})+T(160,292,'2 atomes d’oxygène',{s:13});s+=T(430,190,'CO₂',{s:56,b:1});if(p>.5)s+=T(430,250,'le chiffre en indice compte',{s:13,b:1})+T(430,272,'les atomes de l’élément qui précède',{s:13,b:1});return s}
function melange(p){let s=R_(70,110,200,200)+R_(330,110,200,200);for(let i=0;i<6;i++)s+=mol(100+rnd(i)*140,140+rnd(i,1)*140,M2.H2O,1.1);for(let i=0;i<3;i++)s+=mol(360+rnd(i,2)*140,140+rnd(i,3)*140,M2.H2O,1.1);for(let i=0;i<3;i++)s+=mol(360+rnd(i,4)*140,140+rnd(i,5)*140,M2.CO2,1.1);
 s+=T(170,340,'corps pur : une seule sorte de molécules',{s:12,b:1})+T(430,340,'mélange : plusieurs sortes',{s:12,b:1});return s}
const SLIDES=[SL('Les atomes',10,`<p>La matière est constituée d’<b>atomes</b>, si petits qu’on ne peut pas les voir. Chaque sorte d’atome a un nom et un <b>symbole</b> : H (hydrogène), C (carbone), O (oxygène), N (azote).</p>`,atomes),
 SL('Les molécules',10,`<p>Une <b>molécule</b> est un assemblage d’atomes liés entre eux. On la représente par un modèle moléculaire (boules) et par une <b>formule chimique</b>.</p>`,molec),
 SL('Lire une formule',10,`<p>Dans une formule, chaque symbole indique la sorte d’atome ; le chiffre en indice, écrit <b>après</b> le symbole, indique le nombre d’atomes (on n’écrit pas le 1).</p>`,formule),
 SL('Corps pur et mélange',9,`<p>Un <b>corps pur</b> ne contient qu’une seule sorte de molécules ; un <b>mélange</b> en contient plusieurs.</p>`,melange)];
const KS=['H2O','CO2','CH4','NH3','C2H6O'];
const EXO={vars:()=>({k:PICK(KS),e:PICK(['C','H','O'])}),stages:[
 QN('Compter les atomes',v=>`<p>Voici la molécule de ${MOLS[v.k][0]}, de formule <b>${MOLS[v.k][1]}</b>.</p>`,'Combien d’atomes au total ?','',v=>Object.values(MOLS[v.k][2]).reduce((a,b)=>a+b,0),.001,['Additionne les indices (1 quand il n’y a pas de chiffre).'],(p,c,v)=>mol(300,190,M2[v.k],2.4)),
 QC('Nom d’un symbole',v=>`<p>On lit le symbole <b>${v.e}</b>.</p>`,'Il désigne l’atome de :',['carbone','hydrogène','oxygène'],v=>({C:0,H:1,O:2})[v.e],{},(p,c,v)=>atom(300,190,v.e,3)),
 QC('Écrire la formule',`<p>Une molécule contient 1 atome de carbone et 4 atomes d’hydrogène.</p>`,'Sa formule est :',['CH₄','C₄H','4CH','CH4₁'],0,{},()=>mol(300,190,M2.CH4,2.4)),
 QE(['Nommer les atomes H, C, O, N.','Lire et écrire une formule chimique.','Distinguer corps pur et mélange à l’échelle des molécules.'],'Dans <b>Manipuler</b>, construis des molécules.',()=>molec(1))]};
const EL=['C','H','O','N'];
const DEF={title:'Construire une molécule',kick:'Paillasse virtuelle · boîte de modèles moléculaires',
mission(){return{k:PICK(['H2O','CO2','CH4','NH3','O2','C2H6O'])}},init(){return{n:{C:0,H:0,O:0,N:0},ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> prends dans la boîte les atomes nécessaires pour construire une molécule de <b>${MOLS[M.k][0]}</b>, de formule <b>${MOLS[M.k][1]}</b>.</p>`,objs(){return[]},
draw(S,M){let s=R_(40,240,520,130,'color-mix(in srgb,var(--acc) 6%,var(--card))','var(--ink)',12)+T(300,262,'sur la paillasse',{s:12,c:'var(--mut)'});let i=0;EL.forEach(e=>{for(let k=0;k<S.n[e];k++){s+=atom(80+(i%12)*40,300+Math.floor(i/12)*40,e,1.3);i++}});
 if(S.ans.ok)s+=mol(300,130,M2[M.k],2.6)+T(300,210,MOLS[M.k][1],{s:22,b:1});else s+=T(300,130,EL.filter(e=>S.n[e]).map(e=>e+(S.n[e]>1?S.n[e]:'')).join(' ')||'…',{s:30,b:1,c:'var(--mut)'});return s},
tick(){return false},controls(){return[{label:'Ajouter un atome',items:EL.map(e=>({t:'+ '+e,a:'+'+e}))},{label:'Retirer',items:EL.map(e=>({t:'− '+e,a:'-'+e})).concat([{t:'Tout vider',a:'raz'}])},{label:'Vérifier',items:[{t:'Assembler la molécule',a:'go'}]}]},
act(a,S,M,E){if(a==='raz'){S.n={C:0,H:0,O:0,N:0};S.ans={};return true}if(a[0]==='+'){S.n[a[1]]++;return true}if(a[0]==='-'){S.n[a[1]]=Math.max(0,S.n[a[1]]-1);return true}
 if(a==='go'){const w=MOLS[M.k][2];const bad=EL.find(e=>(w[e]||0)!==S.n[e]);if(bad)return E.err('Compte les atomes de '+bad+' : la formule en demande '+(w[bad]||0)+', tu en as '+S.n[bad]+'.','n');S.ans.ok=true;return E.ok('Bravo : voici la molécule '+MOLS[M.k][1]+' !')}},
hint(S,M){return 'Lis la formule : chaque chiffre en indice compte les atomes du symbole juste avant.'},
bilan(S){return{items:[[!!S.ans.ok,'Molécule construite']],html:''}},demo:[['f',(S,M,B)=>{const w=MOLS[M.k][2];for(const e in w)for(let i=0;i<w[e];i++)B.act('+'+e);B.act('go')}]]};
CHAPTER({num:1,level:'college4',theme:'matiere',themeName:'4e · '+TN.matiere,title:'Molécules et atomes',slides:SLIDES,exo:EXO,manip:DEF});
}
