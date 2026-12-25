{
//@include /home/claude/sites/college/ckit.js
/* 6e · Chapitre 1 · La matière qui nous entoure : états, masse et volume */
const water='color-mix(in srgb,var(--ondes) 32%,transparent)';
/* éprouvette graduée de 0 à 100 mL : y(0)=330, y(100)=90 */
const yv=v=>330-v*2.4;
function eprouv(x,v,stone=0,zoom=0){let s=`<rect x="${x-24}" y="${yv(v)}" width="48" height="${330-yv(v)}" style="fill:${water}"/>`;
 s+=P_(`M${x-26} 70 L${x-26} 334 L${x+26} 334 L${x+26} 70`,'none','var(--ink)',2.5)+R_(x-50,334,100,10,'var(--ink)','var(--ink)',3);
 for(let g=0;g<=100;g+=5)s+=L_(x+26,yv(g),x+(g%10?16:10),yv(g),'var(--ink)',1.4)+(g%20?'':T(x+34,yv(g)+4,g,{s:10,a:'start'}));
 s+=P_(`M${x-24} ${yv(v)} Q${x} ${yv(v)+5} ${x+24} ${yv(v)}`,'none','#2a6fa8',1.6);
 if(stone)s+=P_(`M${x-14} 322 Q${x-18} 306 ${x-4} 300 Q${x+14} 296 ${x+16} 312 Q${x+12} 330 ${x-14} 322 Z`,'#8a8578','var(--ink)',1.5);return s}
function etats(p){const t=now();let s=R_(60,140,140,160)+R_(230,140,140,160)+R_(400,140,140,160);
 s+=R_(95,210,70,70,'#c9b48a','var(--ink)',4)+T(130,330,'solide',{s:15,b:1})+T(130,352,'forme propre',{s:12,c:'var(--mut)'});
 s+=`<path d="M232 230 L368 230 L368 298 L232 298 Z" style="fill:${water}"/>`+L_(232,230,368,230,'#2a6fa8',2)+T(300,330,'liquide',{s:15,b:1})+T(300,352,'surface libre plane et horizontale',{s:12,c:'var(--mut)'});
 for(let k=0;k<14;k++){const a=k*2.3;s+=C_(410+((k*37+t*30*(k%2?1:-1))%120+120)%120,150+((k*53+t*24)%140),3,'#9ab','none',0)}s+=T(470,330,'gaz',{s:15,b:1})+T(470,352,'occupe tout l’espace',{s:12,c:'var(--mut)'});return s}
function masse(p){let s=R_(150,280,300,26,'#555')+R_(240,250,120,30,'#111');const k=ease(seg(p,.2,.6));s+=T(300,272,(k>.99?'125,0':fr(125*k,1))+' g',{s:16,b:1,c:'#7fffb0'});
 s+=R_(255,180,90,70,'#c9b48a','var(--ink)',6)+T(300,220,'?',{s:20,b:1});if(p>.7)s+=T(300,360,'La masse se mesure avec une balance, en grammes (g) ou kilogrammes (kg).',{s:14,b:1});return s}
function volume(p){let s=eprouv(200,60);s+=C_(330,180,62,'var(--card)','var(--ink)',2)+`<clipPath id="cz"><circle cx="330" cy="180" r="60"/></clipPath><g clip-path="url(#cz)"><rect x="268" y="${180}" width="124" height="70" style="fill:${water}"/>`+P_('M268 180 Q330 192 392 180','none','#2a6fa8',2)+L_(268,180,392,180,'var(--matiere)',1.5,'4 3')+`</g>`+L_(226,yv(60),268,180,'var(--mut)',1,'3 3');
 s+=T(470,140,'on lit le volume',{s:13,b:1,a:'start'})+T(470,162,'au bas du ménisque,',{s:13,b:1,a:'start'})+T(470,184,'l’œil à sa hauteur',{s:13,b:1,a:'start'})+T(470,230,'V = 60 mL',{s:16,b:1,a:'start',c:'var(--acc-ink)'});return s}
function caillou(p){const k=ease(seg(p,.2,.7));let s=eprouv(190,50)+eprouv(410,50+20*k,k>.05);s+=T(190,370,'V₁ = 50 mL',{s:14,b:1})+T(410,370,k>.99?'V₂ = 70 mL':'',{s:14,b:1});
 if(p>.8)s+=T(300,40,'V(caillou) = V₂ − V₁ = 20 mL',{s:16,b:1,c:'var(--acc-ink)'});return s}
const SLIDES=[SL('Trois états de la matière',11,`<p>La matière existe sous trois états :</p><ul><li><b>solide</b> : il a une forme propre ;</li><li><b>liquide</b> : il prend la forme du récipient, sa surface libre est plane et horizontale ;</li><li><b>gaz</b> : il occupe tout l’espace disponible.</li></ul>`,etats),
 SL('La masse',8,`<p>La <b>masse</b> d’un objet se mesure avec une <b>balance</b>. Son unité est le kilogramme (kg) ; on utilise souvent le gramme (g) : 1 kg = 1 000 g.</p>`,masse),
 SL('Le volume d’un liquide',10,`<p>Le <b>volume</b> d’un liquide se mesure avec une <b>éprouvette graduée</b>. Unités : le litre (L) et le millilitre (mL) : 1 L = 1 000 mL. On lit au bas du ménisque, l’œil à sa hauteur.</p>`,volume),
 SL('Le volume d’un solide',10,`<p>Pour mesurer le volume d’un caillou, on le plonge dans l’eau d’une éprouvette : le niveau monte. Le volume du caillou est la différence V₂ − V₁.</p>`,caillou)];
const EXO={vars:()=>({v:PICK([25,35,40,55,65,80]),v1:PICK([30,40,50]),dv:PICK([10,15,25]),kg:PICK([1.5,2,3.2,.75]),e:PICK([0,1,2])}),stages:[
 QC('Quel état ?',v=>`<p>${['Le lait dans une bouteille prend sa forme et sa surface est horizontale.','Un glaçon garde sa forme, même posé sur une assiette.','La vapeur d’eau s’étale dans toute la salle de bain.'][v.e]}</p>`,'Il s’agit d’un :',['liquide','solide','gaz'],v=>v.e,{},QMARK),
 QN('Lire une éprouvette',`<p>Lis le volume d’eau contenu dans cette éprouvette.</p>`,'Volume ?','mL',v=>v.v,.001,['Chaque petite graduation vaut 5 mL.','Lis au bas du ménisque.'],(p,c,v)=>eprouv(300,v.v)),
 QN('Volume d’un caillou',v=>`<p>Le niveau de l’eau passe de ${v.v1} mL à ${v.v1+v.dv} mL quand on plonge un caillou.</p>`,'Volume du caillou ?','mL',v=>v.dv,.001,['V(caillou) = V₂ − V₁.'],(p,c,v)=>eprouv(200,v.v1)+eprouv(400,v.v1+v.dv,1)),
 QN('Convertir',v=>`<p>Un melon a une masse de ${fr(v.kg,2)} kg.</p>`,'Sa masse en grammes ?','g',v=>v.kg*1000,.001,['1 kg = 1 000 g.'],masse),
 QE(['Reconnaître les trois états de la matière.','Mesurer une masse et un volume.','Mesurer le volume d’un solide par déplacement d’eau.'],'Dans <b>Manipuler</b>, mesure le volume d’un caillou mystère.',()=>caillou(1))]};
const DEF={title:'Mesurer le volume d’un caillou',kick:'Paillasse virtuelle · éprouvette graduée',
mission(){return{v1:PICK([30,40,45,50]),vc:PICK([10,15,20,25,30])}},init(){return{in:0,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> lis le volume d’eau, plonge le caillou dans l’éprouvette, lis le nouveau volume et déduis le <b>volume du caillou</b>.</p>`,objs(){return[]},
draw(S,M){let s=eprouv(260,M.v1+(S.in?M.vc:0),S.in);if(!S.in)s+=P_('M470 300 Q466 284 480 278 Q498 274 500 290 Q496 308 470 300 Z','#8a8578','var(--ink)',1.5)+T(485,330,'caillou',{s:12,b:1});
 s+=C_(440,170,56,'var(--card)','var(--ink)',2)+`<clipPath id="cz2"><circle cx="440" cy="170" r="54"/></clipPath><g clip-path="url(#cz2)"><g transform="translate(${440-260*2.2} ${170-yv(M.v1+(S.in?M.vc:0))*2.2}) scale(2.2)">${eprouv(260,M.v1+(S.in?M.vc:0))}</g></g>`;return s+T(440,250,'loupe',{s:11,c:'var(--mut)'})},
tick(){return false},controls(S,M){const opts=[...new Set([M.vc,M.vc+5,M.vc-5>0?M.vc-5:M.vc+10,M.v1+M.vc])].sort((a,b)=>a-b);return[{label:'Expérience',items:[{t:S.in?'Retirer le caillou':'Plonger le caillou',a:'in'}]},{label:'Volume du caillou',items:opts.map(x=>({t:x+' mL',a:'v'+x}))}]},
act(a,S,M,E){if(a==='in'){S.in^=1;return E.say(S.in?'Le niveau de l’eau est monté.':'Caillou retiré.')}if(a[0]==='v'){const x=+a.slice(1);S.ans.ok=x===M.vc;return S.ans.ok?E.ok('Exact : '+(M.v1+M.vc)+' − '+M.v1+' = '+M.vc+' mL.'):x===M.v1+M.vc?E.err('C’est le volume d’eau + caillou. Retire le volume d’eau seul.','v'):E.err('Fais la différence entre les deux lectures.','v')}},
hint(){return 'Volume du caillou = volume lu avec le caillou − volume lu sans le caillou.'},
bilan(S,M){return{items:[[!!S.ans.ok,'Volume du caillou trouvé',M.vc+' mL']],html:''}},demo:[['a','in'],['f',(S,M,B)=>B.act('v'+M.vc)]]};
CHAPTER({num:1,level:'college6',theme:'matiere',themeName:'6e · '+TN.matiere,title:'La matière qui nous entoure : états, masse et volume',slides:SLIDES,exo:EXO,manip:DEF});
}
