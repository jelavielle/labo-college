{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 6 · Sources et formes d’énergie */
const FORM={chi:['chimique','#8a5a2b'],ele:['électrique','#d9a400'],lum:['lumineuse','#e8a21a'],the:['thermique','#e0453a'],cin:['cinétique (mouvement)','#2a7ab8'],ray:['rayonnante (soleil)','#f2b01e']};
const box=(x,y,w,txt,f='var(--card)')=>R_(x,y,w,44,f,'var(--ink)',10)+T(x+w/2,y+28,txt,{s:14,b:1});
const oval=(x,y,txt)=>`<ellipse cx="${x}" cy="${y}" rx="64" ry="24" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`+T(x,y+5,txt,{s:13,b:1});
function chain(src,conv,outs,p=1,y=180){let s=oval(84,y+22,src)+box(230,y,140,conv,'color-mix(in srgb,var(--energie) 18%,var(--card))');
 if(p>.25)s+=arrow(168,y+22,228,y+22,'var(--ink)');outs.forEach(([k,useful],i)=>{if(p<.45+i*.2)return;const yy=y-50+i*100;s+=arrow(372,y+22,450,yy+22,FORM[k][1])+oval(506,yy+22,FORM[k][0].split(' ')[0])+T(506,yy+60,useful?'utile':'perdue',{s:12,c:useful?'var(--mouvement)':'var(--mut)',b:1})});return s}
function formes(p){let s='';const L=[['chi',90,110,'pile, aliments'],['ele',300,110,'prise, pile'],['lum',510,110,'lampe, soleil'],['the',90,280,'radiateur'],['cin',300,280,'vélo, vent'],['ray',510,280,'soleil']];
 L.forEach(([k,x,y,ex],i)=>{if(p<i*.13)return;s+=C_(x,y,46,`color-mix(in srgb,${FORM[k][1]} 22%,var(--card))`,FORM[k][1],3)+T(x,y+5,FORM[k][0].split(' ')[0],{s:14,b:1})+T(x,y+70,ex,{s:12,c:'var(--mut)'})});return s}
function sources(p){let s=T(150,70,'renouvelables',{s:16,b:1,c:'var(--mouvement)'})+T(450,70,'non renouvelables',{s:16,b:1,c:'var(--matiere)'})+L_(300,50,300,360,'var(--mut)',1,'5 5');
 const R=['soleil','vent','eau (barrage)','bois','géothermie'],N=['pétrole','gaz naturel','charbon','uranium'];R.forEach((t,i)=>p>i*.1&&(s+=box(70,100+i*52,160,t)));N.forEach((t,i)=>p>.5+i*.1&&(s+=box(370,100+i*52,160,t)));return s}
function conserv(p){let s=chain('pile','lampe',[['lum',1],['the',0]],p,150);if(p>.85)s+=T(300,330,'énergie reçue = énergie lumineuse + énergie thermique',{s:15,b:1})+T(300,356,'L’énergie ne disparaît pas : elle se convertit.',{s:14,c:'var(--mut)'});return s}
const SLIDES=[SL('Les formes d’énergie',10,`<p>L’énergie existe sous plusieurs <b>formes</b> : chimique (dans les aliments, les piles, le carburant), électrique, lumineuse, thermique, de mouvement (cinétique), rayonnante (lumière du Soleil)…</p>`,formes),
 SL('Les sources d’énergie',11,`<p>Une <b>source d’énergie</b> est renouvelable si elle se reconstitue rapidement à l’échelle humaine (Soleil, vent, eau, bois). Elle est <b>non renouvelable</b> si son stock s’épuise (pétrole, gaz, charbon, uranium).</p>`,sources),
 SL('La chaîne énergétique',12,`<p>Un <b>convertisseur</b> reçoit de l’énergie sous une forme et la restitue sous d’autres formes. On le représente par une <b>chaîne énergétique</b> : réservoir (ovale) → convertisseur (rectangle) → formes d’énergie produites.</p><p>Une lampe convertit l’énergie électrique en énergie lumineuse (utile) et thermique (perdue).</p>`,p=>chain('pile','lampe',[['lum',1],['the',0]],p)),
 SL('L’énergie se conserve',9,`<p>L’énergie ne se crée pas et ne disparaît pas : elle se <b>conserve</b>. L’énergie reçue par un convertisseur est égale à la somme des énergies qu’il restitue.</p>`,conserv)];
const DEV=[{n:'une lampe de poche',src:'pile',c:'lampe',o:[['lum',1],['the',0]],in:'chi'},{n:'une éolienne',src:'vent',c:'éolienne',o:[['ele',1],['the',0]],in:'cin'},
 {n:'un panneau solaire',src:'Soleil',c:'panneau',o:[['ele',1],['the',0]],in:'ray'},{n:'un sèche-cheveux',src:'secteur',c:'sèche-cheveux',o:[['the',1],['cin',1]],in:'ele'},{n:'un moteur électrique',src:'pile',c:'moteur',o:[['cin',1],['the',0]],in:'ele'}];
const EXO={vars:()=>({d:PICK([0,1,2,4]),r:PICK([0,1,2,3,4,5,6,7,8]),E:PICK([100,200,500,1000]),pc:PICK([10,20,25,40])}),stages:[
 QC('Renouvelable ?',v=>`<p>On considère : <b>${['le soleil','le vent','le bois','l’eau d’un barrage','le pétrole','le gaz naturel','le charbon','l’uranium','la géothermie'][v.r]}</b>.</p>`,'Cette source d’énergie est :',['renouvelable','non renouvelable'],v=>[0,0,0,0,1,1,1,1,0][v.r],{},()=>formes(1)),
 QC('Énergie utile',v=>`<p>On s’intéresse à ${DEV[v.d].n}.</p>`,'Quelle est la forme d’énergie utile produite ?',['électrique','lumineuse','cinétique (mouvement)','thermique'],v=>({ele:0,lum:1,cin:2,the:3})[DEV[v.d].o[0][0]],{},(p,c,v)=>chain(DEV[v.d].src,DEV[v.d].c,[],1)),
 QN('Conservation',v=>`<p>Une lampe reçoit ${v.E} J d’énergie électrique. Elle restitue ${v.pc} % de cette énergie sous forme lumineuse.</p>`,'Énergie thermique perdue ?','J',v=>v.E*(100-v.pc)/100,.001,['Énergie lumineuse = '+'pourcentage × énergie reçue ; le reste est thermique.','L’énergie se conserve : reçue = lumineuse + thermique.'],p=>conserv(1)),
 QE(['Citer des formes d’énergie.','Classer une source en renouvelable ou non.','Construire une chaîne énergétique.','Dire que l’énergie se conserve.'],'Dans <b>Manipuler</b>, construis toi-même des chaînes énergétiques.',()=>chain('vent','éolienne',[['ele',1],['the',0]],1))]};
const DEF={title:'Construire une chaîne énergétique',kick:'Paillasse virtuelle · convertisseurs',
mission(){return{d:PICK([0,1,2,3,4])}},init(){return{inp:null,out:[],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> construis la chaîne énergétique de <b>${DEV[M.d].n}</b>. Choisis la forme d’énergie <b>reçue</b>, puis les formes d’énergie <b>produites</b> (utile et perdue), puis valide.</p>`,objs(){return[]},
draw(S,M){const D=DEV[M.d];let s=oval(84,202,D.src)+box(230,180,140,D.c,'color-mix(in srgb,var(--energie) 18%,var(--card))');
 if(S.inp)s+=arrow(168,202,228,202,FORM[S.inp][1])+T(198,180,FORM[S.inp][0].split(' ')[0],{s:12,b:1,c:FORM[S.inp][1]});
 S.out.forEach((k,i)=>{const yy=110+i*90;s+=arrow(372,202,450,yy+22,FORM[k][1])+oval(506,yy+22,FORM[k][0].split(' ')[0])});if(S.ans.ok)s+=T(300,360,'Chaîne correcte !',{s:16,b:1,c:'var(--mouvement)'});return s},
tick(){return false},controls(){const K=Object.keys(FORM);return[{label:'Énergie reçue',items:K.map(k=>({t:FORM[k][0].split(' ')[0],a:'i'+k}))},{label:'Énergies produites',items:K.map(k=>({t:FORM[k][0].split(' ')[0],a:'o'+k}))},{label:'Vérifier',items:[{t:'Valider la chaîne',a:'valid'},{t:'Effacer',a:'raz'}]}]},
act(a,S,M,E){const D=DEV[M.d];if(a==='raz'){S.inp=null;S.out=[];S.ans={};return true}
 if(a[0]==='i'){S.inp=a.slice(1);return true}if(a[0]==='o'&&FORM[a.slice(1)]){const k=a.slice(1);if(S.out.includes(k))S.out=S.out.filter(x=>x!==k);else if(S.out.length<3)S.out.push(k);return true}
 if(a==='valid'){if(!S.inp||!S.out.length)return E.say('Complète d’abord la chaîne.');if(S.inp!==D.in)return E.err('Quelle forme d’énergie entre dans '+D.c+' ? Pense à ce qui l’alimente : '+D.src+'.','in');
  const want=D.o.map(o=>o[0]).sort().join(),got=[...S.out].sort().join();if(want!==got)return E.err(D.o.some(o=>!o[1])&&!S.out.includes(D.o.find(o=>!o[1])?.[0])?'N’oublie pas l’énergie perdue : le convertisseur chauffe.':'Revois les formes produites par '+D.c+'.','out');
  S.ans.ok=true;return E.ok('Bravo : '+D.src+' → '+D.c+' → '+D.o.map(o=>FORM[o[0]][0].split(' ')[0]+(o[1]?' (utile)':' (perdue)')).join(' + ')+'.')}},
hint(S,M){return 'Presque tous les convertisseurs chauffent un peu : il y a souvent de l’énergie thermique perdue.'},
bilan(S){return{items:[[!!S.ans.ok,'Chaîne énergétique correcte']],html:''}},
demo:[['f',(S,M,B)=>{const D=DEV[M.d];B.act('i'+D.in);D.o.forEach(o=>B.act('o'+o[0]));B.act('valid')}]]};
CHAPTER({num:6,level:'college5',theme:'energie',themeName:'5e · '+TN.energie,title:'Sources et formes d’énergie',slides:SLIDES,exo:EXO,manip:DEF});
}
