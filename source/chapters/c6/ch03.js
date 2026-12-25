{
//@include /home/claude/sites/college/ckit.js
/* 6e · Chapitre 3 · Décrire un mouvement */
function trajs(p){let s='';const t=now();const k=(t*.25)%1;
 s+=L_(40,90,560,90,'var(--mut)',1,'4 5')+dot(40+520*k,90,'var(--mouvement)',9)+T(300,70,'trajectoire rectiligne',{s:13,b:1});
 s+=C_(160,250,70,'none','var(--mut)',1)+dot(160+70*Math.cos(k*6.283),250+70*Math.sin(k*6.283),'var(--acc)',9)+T(160,345,'circulaire',{s:13,b:1});
 let d='';for(let x=300;x<=560;x+=5)d+=(x===300?'M':'L')+x+' '+(250-70*Math.sin((x-300)/260*Math.PI));s+=P_(d,'none','var(--mut)',1)+dot(300+260*k,250-70*Math.sin(k*Math.PI),'var(--energie)',9)+T(430,345,'curviligne',{s:13,b:1});return s}
function chrono(p,kind=0,hide){let s='';const pos=i=>[60+i*50,60+i*i*5,60+i*(20-i)*2.6][kind];const n=Math.floor(ease(seg(p,0,.8))*10);for(let i=0;i<=n;i++)s+=dot(pos(i),200,'var(--mouvement)',7);s+=L_(40,230,560,230,'var(--mut)',1);
 if(!hide)s+=T(300,140,['vitesse constante','vitesse qui augmente','vitesse qui diminue'][kind],{s:16,b:1});return s}
function vitesse(p){const t=now();let s='';const R=[['escargot',.02,'#8a5a2b'],['cycliste',.18,'#2a7ab8'],['voiture',.45,'#e0453a']];R.forEach(([n,v,c],i)=>{const y=110+i*90,x=60+((t*v*400)%480);s+=L_(40,y+16,560,y+16,'var(--mut)',1)+R_(x-18,y-6,36,22,c,'var(--ink)',6)+T(40,y-12,n,{s:13,b:1,a:'start'})});
 if(p>.6)s+=T(300,380,'Pour une même durée, le plus rapide parcourt la plus grande distance.',{s:14,b:1});return s}
const SLIDES=[SL('La trajectoire',10,`<p>La <b>trajectoire</b> est le chemin suivi par un objet. Elle peut être <b>rectiligne</b> (une ligne droite), <b>circulaire</b> (un cercle) ou <b>curviligne</b> (une courbe).</p>`,trajs),
 SL('Vitesse constante ou variable',11,`<p>On photographie un objet à intervalles de temps réguliers.</p><ul><li>points régulièrement espacés : la vitesse est <b>constante</b> ;</li><li>écarts qui augmentent : la vitesse <b>augmente</b> ;</li><li>écarts qui diminuent : la vitesse <b>diminue</b>.</li></ul>`,p=>chrono(p,Math.min(2,Math.floor(p*3)))),
 SL('Comparer des vitesses',9,`<p>Pendant une même durée, l’objet le plus rapide parcourt la plus grande distance. Pour une même distance, le plus rapide met le moins de temps.</p>`,vitesse)];
const EXO={vars:()=>({k:PICK([0,1,2]),tr:PICK([0,1,2]),da:PICK([60,80,100]),ta:PICK([10,12,20])}),stages:[
 QC('Trajectoire',v=>`<p>${['Une bille qui roule sur une règle bien droite.','La pointe d’une aiguille de montre.','Un ballon lancé vers un panier de basket.'][v.tr]}</p>`,'Sa trajectoire est :',['rectiligne','circulaire','curviligne'],v=>v.tr,{},trajs),
 QC('Lire une chronophotographie',`<p>Voici les positions d’un objet, à intervalles de temps égaux.</p>`,'Sa vitesse :',['est constante','augmente','diminue'],v=>v.k,{},(p,c,v)=>chrono(1,v.k,1)),
 QC('Qui est le plus rapide ?',v=>`<p>Lucas court 100 m en 15 s. Inès court 100 m en 13 s.</p>`,'Le plus rapide est :',['Inès','Lucas'],0,{1:'Pour la même distance, le plus rapide met le moins de temps.'},vitesse),
 QE(['Reconnaître une trajectoire rectiligne, circulaire, curviligne.','Dire si une vitesse est constante, augmente ou diminue.','Comparer des vitesses.'],'Dans <b>Manipuler</b>, organise une course.',()=>chrono(1,0))]};
const RUN=[['Tortue',.25,'#3a8a3a'],['Lapin',2.5,'#b0704a'],['Chat',1.2,'#555'],['Cheval',4,'#8a5a2b'],['Enfant',1.6,'#2457b0']];
const DEF={title:'La course des animaux',kick:'Paillasse virtuelle · chronomètres',
mission(){const ids=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,3);return{ids,v:ids.map(i=>RUN[i][1]*(0.8+Math.random()*.4))}},init(){return{t:0,run:false,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> lance la course sur <b>20 m</b>. Observe les arrivées puis classe les coureurs, du <b>plus rapide</b> au plus lent.</p>`,objs(){return[]},
draw(S,M){let s=L_(520,60,520,350,'var(--matiere)',3)+T(520,50,'arrivée',{s:12,b:1});M.ids.forEach((id,k)=>{const y=110+k*90,d=Math.min(20,M.v[k]*S.t),x=60+d*23;s+=L_(40,y+18,560,y+18,'var(--mut)',1)+R_(x-20,y-6,40,24,RUN[id][2],'var(--ink)',8)+T(40,y-12,RUN[id][0],{s:13,b:1,a:'start'});
 if(d>=20)s+=T(545,y+10,fr(20/M.v[k],1)+' s',{s:12,b:1,a:'start'})});return s+lcd(230,345,140,fr(S.t,1)+' s','#ffd23a')},
tick(dt,S,M){if(!S.run)return false;S.t+=dt*4;if(M.v.every(v=>v*S.t>=20)){S.run=false}return true},
controls(S,M){return[{label:'Course',items:[{t:'Départ !',a:'go'}]},{label:'Le plus rapide est…',items:M.ids.map((id,k)=>({t:RUN[id][0],a:'r'+k}))}]},
act(a,S,M,E){if(a==='go'){S.t=0;S.run=true;return E.say('Partez !')}if(a[0]==='r'){const k=+a.slice(1),best=M.v.indexOf(Math.max(...M.v));S.ans.ok=k===best;return S.ans.ok?E.ok('Exact : '+RUN[M.ids[k]][0]+' met le moins de temps pour 20 m.'):E.err('Regarde les temps d’arrivée : le plus rapide met le moins de temps.','r')}},
hint(){return 'Même distance pour tous : le plus rapide est celui qui arrive en premier.'},
bilan(S){return{items:[[!!S.ans.ok,'Le plus rapide trouvé']],html:''}},demo:[['f',(S,M,B)=>{S.t=99;B.act('r'+M.v.indexOf(Math.max(...M.v)))}]]};
CHAPTER({num:3,level:'college6',theme:'mouvement',themeName:'6e · '+TN.mouvement,title:'Décrire un mouvement',slides:SLIDES,exo:EXO,manip:DEF});
}
