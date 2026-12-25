{
//@include /home/claude/sites/college/ckit.js
/* 6e · Chapitre 4 · L’énergie autour de nous */
const box=(x,y,w,txt,f='var(--card)')=>R_(x,y,w,44,f,'var(--ink)',10)+T(x+w/2,y+28,txt,{s:13,b:1});
function besoins(p){let s='';const L=[['se déplacer','voiture, vélo'],['s’éclairer','lampe'],['se chauffer','radiateur, poêle'],['communiquer','téléphone'],['vivre','aliments']];L.forEach(([a,b],i)=>{if(p<i*.15)return;const x=70+(i%3)*230,y=110+Math.floor(i/3)*130;s+=box(x-60,y,170,a,'color-mix(in srgb,var(--energie) 15%,var(--card))')+T(x+25,y+66,b,{s:12,c:'var(--mut)'})});
 return s+T(300,60,'Nous avons besoin d’énergie pour…',{s:16,b:1})}
function srcs(p){const t=now();let s=sun(110,130,30)+T(110,200,'Soleil',{s:12,b:1});s+=`<g transform="rotate(${t*90%360} 300 130)">${L_(300,130,300,85,'var(--ink)',4)+L_(300,130,339,152,'var(--ink)',4)+L_(300,130,261,152,'var(--ink)',4)}</g>`+L_(300,130,300,200,'var(--ink)',4)+T(300,215,'vent',{s:12,b:1});
 s+=P_('M460 190 Q470 120 500 110 Q530 120 540 190 Z','#3d3d3d')+T(500,215,'pétrole',{s:12,b:1});s+=T(170,270,'renouvelables : Soleil, vent, eau, bois',{s:14,b:1,c:'var(--mouvement)'})+T(170,300,'(ils ne s’épuisent pas)',{s:12,c:'var(--mut)',});
 if(p>.4)s+=T(440,270,'non renouvelables : pétrole, gaz, charbon',{s:14,b:1,c:'var(--matiere)'})+T(440,300,'(stocks limités)',{s:12,c:'var(--mut)'});return s}
function chaine(p){let s=`<ellipse cx="100" cy="200" rx="66" ry="26" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`+T(100,205,'pile',{s:13,b:1});if(p>.3)s+=arrow(166,200,226,200,'#d9a400')+T(196,186,'électrique',{s:11,b:1});
 if(p>.2)s+=box(228,178,130,'lampe','color-mix(in srgb,var(--energie) 18%,var(--card))');if(p>.55)s+=arrow(358,192,430,150,'#e8a21a')+T(490,150,'lumière',{s:13,b:1});if(p>.75)s+=arrow(358,208,430,250,'#e0453a')+T(490,255,'chaleur',{s:13,b:1});return s}
const SLIDES=[SL('Nos besoins en énergie',9,`<p>Se déplacer, s’éclairer, se chauffer, faire fonctionner un appareil : tout cela demande de l’<b>énergie</b>. Notre corps aussi en a besoin : il la tire des aliments.</p>`,besoins),
 SL('Les sources d’énergie',11,`<p>Les <b>sources d’énergie renouvelables</b> se renouvellent sans cesse (Soleil, vent, eau qui coule, bois). Les <b>non renouvelables</b> existent en quantité limitée dans le sol (pétrole, gaz, charbon).</p>`,srcs),
 SL('Un objet convertit l’énergie',10,`<p>Une lampe reçoit de l’énergie électrique de la pile et la transforme en lumière (et un peu de chaleur). On dit qu’elle <b>convertit</b> l’énergie.</p>`,chaine)];
const SR=[['Soleil',0],['vent',0],['pétrole',1],['charbon',1],['eau d’une rivière',0],['gaz naturel',1],['bois',0],['uranium',1],['marées',0],['chaleur de la Terre',0]];
const EXO={vars:()=>({s:PICK([0,1,2,3,4,5,6,7]),d:PICK([0,1,2])}),stages:[
 QC('Renouvelable ?',v=>`<p>Source d’énergie : <b>${SR[v.s][0]}</b>.</p>`,'Elle est :',['renouvelable','non renouvelable'],v=>SR[v.s][1],{},()=>besoins(1)),
 QC('Que produit l’appareil ?',v=>`<p>${['Une lampe allumée.','Un radiateur électrique.','Un ventilateur.'][v.d]}</p>`,'Il produit surtout :',['de la lumière','de la chaleur','du mouvement'],v=>v.d,{},()=>chaine(.4)),
 QE(['Citer nos besoins en énergie.','Distinguer sources renouvelables et non renouvelables.','Dire qu’un objet convertit l’énergie.'],'Dans <b>Manipuler</b>, trie des sources d’énergie.',()=>srcs(1))]};
const DEF=SORTER({title:'Trier les sources d’énergie',mission:'range chaque source d’énergie dans le bon bac.',bins:['renouvelable','non renouvelable'],colors:['var(--mouvement)','var(--matiere)'],n:8,
 items:SR.map(([t,b])=>[t,b,b?'Cette source vient d’un stock qui s’épuise : non renouvelable.':'Cette source se renouvelle sans cesse : renouvelable.']),hint:'Une source non renouvelable a été formée dans le sol en des millions d’années.'});
CHAPTER({num:4,level:'college6',theme:'energie',themeName:'6e · '+TN.energie,title:'L’énergie autour de nous',slides:SLIDES,exo:EXO,manip:DEF});
}
