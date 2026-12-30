{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 3 · L’Univers et ses éléments chimiques */
function echelles(p){const L=[['atome','10⁻¹⁰ m'],['cellule','10⁻⁵ m'],['humain','1 m'],['Terre','10⁷ m'],['système solaire','10¹³ m'],['galaxie','10²¹ m']];let s=L_(40,200,560,200,'var(--ink)',2);
 L.forEach(([n,v],i)=>{if(p<i*.13)return;const x=60+i*96;s+=C_(x,200,6+i*2,'var(--acc)','var(--ink)',1)+T(x,170-i*0,n,{s:12,b:1})+T(x,240,v,{s:12})});s+=T(300,100,'des tailles très différentes : on utilise les puissances de 10',{s:14,b:1});return s}
function systeme(p){const t=now();let s=sun(80,200,40);const P=[[130,.9,4,'#aaa'],[170,.6,6,'#e8c07a'],[215,.45,6,'#3a6fd8'],[260,.35,5,'#d8582a'],[340,.18,14,'#d8a87a'],[420,.13,12,'#e0c890']];
 P.forEach(([r,w,sz,c])=>{s+=`<path d="M${80+r} 60 A${r} ${r} 0 0 1 ${80+r} 340" style="fill:none;stroke:var(--mut);stroke-width:1;stroke-dasharray:3 5"/>`;const a=Math.sin(t*w)*.9;s+=C_(80+r*Math.cos(a),200+r*Math.sin(a),sz,c,'var(--ink)',1)});return s+T(420,370,'le système solaire : le Soleil et 8 planètes',{s:13,b:1})}
function lumannee(p){let s=T(300,110,'1 année-lumière (a.l.)',{s:24,b:1})+T(300,160,'= distance parcourue par la lumière en un an',{s:15})+T(300,200,'≈ 9 500 milliards de km',{s:18,b:1,c:'var(--acc-ink)'});if(p>.5)s+=T(300,270,'Étoile la plus proche du Soleil : 4,2 a.l.',{s:15})+T(300,300,'Voir loin, c’est voir dans le passé.',{s:15,b:1});return s}
function elements(p){let s='';const L=[['H',74],['He',24],['O',1],['C',.5],['autres',.5]];let x=40;L.forEach(([e,v],i)=>{const w=Math.max(18,v*5.2);s+=R_(x,170,w,60,['#7ab8ff','#ffd23a','#e0453a','#555','#aaa'][i],'var(--ink)',3)+T(x+w/2,260,e,{s:13,b:1})+T(x+w/2,280,v+' %',{s:11});x+=w+4});
 s+=T(300,110,'Univers : surtout de l’hydrogène et de l’hélium',{s:15,b:1});if(p>.5)s+=T(300,340,'Les éléments plus lourds sont fabriqués au cœur des étoiles.',{s:14,b:1});return s}
const SLIDES=[SL('Des échelles immenses',10,`<p>Du noyau d’un atome à une galaxie, les tailles s’étendent sur plus de 30 puissances de 10. On les écrit en <b>notation scientifique</b>.</p>`,echelles),
 SL('Le système solaire',10,`<p>Le système solaire comprend le Soleil, une étoile, et les objets qui tournent autour : 8 planètes, leurs satellites, des astéroïdes, des comètes. Il fait partie de notre galaxie, la Voie lactée.</p>`,systeme),
 SL('L’année-lumière',11,`<p>Une <b>année-lumière</b> est la distance parcourue par la lumière en un an : environ 9,5 × 10¹² km. La lumière d’une étoile lointaine est partie il y a longtemps : on voit l’étoile telle qu’elle était.</p>`,lumannee),
 SL('Les éléments chimiques',11,`<p>Les mêmes éléments chimiques se retrouvent dans tout l’Univers. Les plus abondants sont l’hydrogène et l’hélium. Les autres (carbone, oxygène, fer…) se sont formés dans les étoiles : nous sommes faits de « poussières d’étoiles ».</p>`,elements)];
const EXO={vars:()=>({n:PICK([2,3,4,5,8]),k:PICK([0,1,2])}),stages:[
 QC('Classer par taille',`<p>Range du plus petit au plus grand : noyau, atome, Terre, galaxie, système solaire.</p>`,'Le bon ordre est :',['noyau, atome, Terre, système solaire, galaxie','atome, noyau, Terre, galaxie, système solaire','noyau, atome, système solaire, Terre, galaxie'],0,{},()=>echelles(.2)),
 QN('L’année-lumière',v=>`<p>Une étoile est à ${v.n} années-lumière.</p>`,'Depuis combien d’années sa lumière voyage-t-elle ?','ans',v=>v.n,.001,['1 année-lumière : distance parcourue en 1 an.'],lumannee),
 QC('Élément le plus abondant',`<p>On analyse la composition de l’Univers.</p>`,'L’élément le plus abondant est :',['l’hydrogène','l’oxygène','le carbone','le fer'],0,{},QMARK),
 QE(['Comparer des tailles avec les puissances de 10.','Décrire le système solaire.','Utiliser l’année-lumière.','Dire que les éléments chimiques sont les mêmes partout dans l’Univers.'],'Dans <b>Manipuler</b>, range les objets de l’Univers.',()=>elements(1))]};
const SUP=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||(c==='-'?'⁻':c)).join('');
const OBJ=[['noyau d’atome',-15],['atome',-10],['virus',-7],['cellule',-5],['fourmi',-3],['humain',0],['tour Eiffel',2],['Terre',7],['Soleil',9],['système solaire',13],['Voie lactée',21]];
const DEF={title:'Ranger les objets de l’Univers',kick:'Paillasse virtuelle : puissances de 10',
mission(){return{idx:OBJ.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,6)}},init(){return{order:[],ans:{},err:0}},
missionHTML:M=>`<p><b>Mission :</b> clique sur les objets <b>du plus petit au plus grand</b>.</p>`,objs(){return[]},
draw(S,M){let s=L_(40,300,560,300,'var(--ink)',2)+T(40,330,'petit',{s:12,a:'start',c:'var(--mut)'})+T(560,330,'grand',{s:12,a:'end',c:'var(--mut)'});S.order.forEach((i,k)=>s+=C_(70+k*92,300,8,'var(--acc)')+T(70+k*92,270,OBJ[i][0],{s:11,b:1})+T(70+k*92,350,(OBJ[i][1]?'10'+SUP(OBJ[i][1]):'1')+' m',{s:11}));
 M.idx.filter(i=>!S.order.includes(i)).forEach((i,k)=>s+=R_(30+k*92,80,86,40,'var(--card)','var(--ink)',8)+T(73+k*92,105,OBJ[i][0],{s:11,b:1}));return s},
tick(){return false},controls(S,M){return[{label:'Objet suivant (plus grand)',items:M.idx.filter(i=>!S.order.includes(i)).map(i=>({t:OBJ[i][0],a:'o'+i}))},{label:'Recommencer',items:[{t:'Effacer',a:'raz'}]}]},
act(a,S,M,E){if(a==='raz'){S.order=[];return true}const i=+a.slice(1),rest=M.idx.filter(j=>!S.order.includes(j)),min=rest.reduce((m,j)=>OBJ[j][1]<OBJ[m][1]?j:m,rest[0]);
 if(i!==min){S.err++;return E.err('Il reste un objet plus petit que '+OBJ[i][0]+'.','o')}S.order.push(i);if(S.order.length===M.idx.length){S.ans.ok=true;return E.ok('Exact : objets bien rangés.')}return E.say('Bien.')},
hint(){return 'Atome (10⁻¹⁰ m) < cellule (10⁻⁵ m) < humain (1 m) < Terre (10⁷ m) < système solaire < galaxie.'},
bilan(S){return{items:[[!!S.ans.ok,'Objets rangés'],[S.err===0,'Sans erreur']],html:''}},demo:[['f',(S,M,B)=>{M.idx.slice().sort((a,b)=>OBJ[a][1]-OBJ[b][1]).forEach(i=>B.act('o'+i))}]]};
CHAPTER({num:3,level:'c3',theme:'matiere',themeName:'3e · '+TN.matiere,title:'L’Univers et ses éléments chimiques',slides:SLIDES,exo:EXO,manip:DEF});
}
