{
/* 5e · Chapitre 1 · États de la matière et changements d’état */
const {t:T,arrow,bubble,ease,seg,lerp,plot}=G;
const fr=(x,d)=>x.toFixed(d).replace('.',',').replace('-','−');
const now=()=>performance.now()/1000;
const dot=(x,y,c,r=7)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" style="fill:${c};stroke:var(--ink);stroke-width:1.2"/>`;
/* boîte avec des particules : 0 solide, 1 liquide, 2 gaz */
function box(x,y,w,h,st,lab,seed=0){const t=now();let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`;
  const c=['var(--matiere)','var(--ondes)','var(--mouvement)'][st];
  if(st===0){for(let i=0;i<5;i++)for(let j=0;j<4;j++){const jx=Math.sin(t*14+i*3+j*7)*1.6,jy=Math.cos(t*13+i*5+j)*1.6;s+=dot(x+w/2-40+i*20+jx,y+h-18-j*20+jy,c)}}
  else if(st===1){s+=`<rect x="${x+2}" y="${y+h*.42}" width="${w-4}" height="${h*.58-2}" rx="8" style="fill:color-mix(in srgb,var(--ondes) 12%,transparent)"/>`;for(let k=0;k<20;k++){const a=k*2.399+seed,px=x+16+((k*37+Math.sin(t*.9+a)*14+t*8*(k%2?1:-1))%(w-32)+(w-32))%(w-32),py=y+h-16-(k%4)*18+Math.sin(t*2+a)*4;s+=dot(px,py,c)}}
  else{for(let k=0;k<12;k++){const a=k*1.7+seed,vx=Math.cos(a)*60,vy=Math.sin(a*1.3)*50;let px=(x+20+((k*41+vx*t)%(w-40)+(w-40)*10)%(w-40)),py=(y+20+((k*29+vy*t)%(h-40)+(h-40)*10)%(h-40));s+=dot(px,py,c)}}
  return s+T(x+w/2,y+h+24,lab,{s:15,b:1})}
function etats(p){let s='';const L=['solide','liquide','gaz'];for(let i=0;i<3;i++){if(p<i*.25)break;s+=box(30+i*190,70,160,170,i,L[i],i)}
  if(p>.8)s+=T(300,330,'Les particules sont serrées et ordonnées, serrées et désordonnées, puis éloignées et très agitées.',{s:13,c:'var(--mut)'});return s}
function props(p){let s='';// solide : forme propre ; liquide : surface libre horizontale ; gaz : occupe tout
  s+=`<rect x="50" y="150" width="80" height="80" rx="6" style="fill:#d9a352;stroke:var(--ink);stroke-width:2"/>`+T(90,270,'forme propre',{s:14,b:1});
  const tilt=Math.sin(now()*1.2)*.25*ease(seg(p,.2,.5));s+=`<g transform="rotate(${tilt*57} 300 200)"><path d="M250 120 L250 260 L350 260 L350 120" style="fill:none;stroke:var(--ink);stroke-width:3"/></g>`;
  s+=`<rect x="252" y="200" width="96" height="58" style="fill:color-mix(in srgb,var(--ondes) 35%,transparent)"/><line x1="240" x2="360" y1="200" y2="200" style="stroke:var(--ondes);stroke-width:3"/>`+T(300,290,'surface libre horizontale',{s:14,b:1});
  if(p>.5){s+=`<rect x="440" y="120" width="120" height="140" rx="10" style="fill:color-mix(in srgb,var(--mouvement) 10%,var(--card));stroke:var(--ink);stroke-width:2"/>`;for(let k=0;k<10;k++){const a=k*1.9,q=now()*.8;s+=`<circle cx="${450+((k*31+Math.cos(a)*50*q)%100+1000)%100}" cy="${130+((k*23+Math.sin(a)*40*q)%120+1200)%120}" r="5" style="fill:var(--mouvement)"/>`}s+=T(500,290,'occupe tout le volume',{s:14,b:1})}
  if(p>.8)s+=T(300,350,'Un gaz est compressible ; un liquide et un solide le sont très peu.',{s:14,c:'var(--mut)'});return s}
function noms(p){let s='';const P={S:[110,300],L:[490,300],G:[300,90]};const c={S:'var(--matiere)',L:'var(--ondes)',G:'var(--mouvement)'};
  for(const[k,[x,y]] of Object.entries(P))s+=`<circle cx="${x}" cy="${y}" r="44" style="fill:color-mix(in srgb,${c[k]} 18%,var(--card));stroke:${c[k]};stroke-width:3"/>`+T(x,y+6,{S:'solide',L:'liquide',G:'gaz'}[k],{s:16,b:1});
  const A=[['S','L','fusion',0,18],['L','S','solidification',.15,-18],['L','G','vaporisation',.3,18],['G','L','liquéfaction',.45,-18],['S','G','sublimation',.6,-18],['G','S','condensation',.75,18]];
  for(const[a,b,n,t0,off] of A){if(p<t0)continue;const[x1,y1]=P[a],[x2,y2]=P[b],dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,nx=-uy*off,ny=ux*off;
    s+=arrow(x1+ux*50+nx,y1+uy*50+ny,x2-ux*50+nx,y2-uy*50+ny,'var(--acc)');const mx=(x1+x2)/2+nx*2.4,my=(y1+y2)/2+ny*2.4;s+=T(mx,my+5,n,{s:14,b:1,c:'var(--acc-ink)'})}
  return s}
function palier(p,Tf=0,lab='eau'){const T0=Tf-12,T1=Tf+30;const pts=[];for(let i=0;i<=80;i++){const t=i/80*16;const v=t<3?T0+(Tf-T0)*t/3:t<9?Tf:Tf+(T1-Tf)*(t-9)/7;pts.push([t,v])}
  const Pl=plot(80,40,460,270,[0,16],[T0-4,T1+4],[{pts:pts.filter(q=>q[0]<=p*16+.01),c:'var(--matiere)',w:3}],'t (min)','θ (°C)',{tx:[0,4,8,12,16],ty:[T0,Tf,T1].map(v=>Math.round(v))});
  let s=Pl.svg;if(p>.45){s+=`<line x1="${Pl.X(3)}" x2="${Pl.X(9)}" y1="${Pl.Y(Tf)-14}" y2="${Pl.Y(Tf)-14}" style="stroke:var(--acc);stroke-width:2;stroke-dasharray:6 4"/>`+T(Pl.X(6),Pl.Y(Tf)-22,'palier : '+fr(Tf,1)+' °C',{s:14,b:1,c:'var(--acc-ink)'})}
  if(p>.2)s+=T(Pl.X(1.4),Pl.Y(T0)+24,'solide',{s:12,b:1});if(p>.5)s+=T(Pl.X(6),Pl.Y(Tf)+26,'solide + liquide',{s:12,b:1});if(p>.75)s+=T(Pl.X(13),Pl.Y(T1-8)+30,'liquide',{s:12,b:1});
  if(p>.9)s+=T(310,375,'Pour un corps pur ('+lab+'), la température reste constante pendant le changement d’état.',{s:13,c:'var(--mut)'});return s}
function balance(p){let s='';const k=ease(seg(p,.2,.7));// glace → eau liquide : la masse ne change pas
  s+=`<rect x="200" y="280" width="200" height="22" rx="6" style="fill:#555"/><rect x="250" y="250" width="100" height="30" rx="4" style="fill:#111"/>`+T(300,272,'100,0 g',{s:16,b:1,c:'#7fffb0'});
  s+=`<path d="M240 250 L250 140 L350 140 L360 250 Z" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`;
  const lv=lerp(0,70,k);s+=`<path d="M${244+.0} ${250-lv} L356 ${250-lv} L360 250 L240 250 Z" style="fill:color-mix(in srgb,var(--ondes) 30%,transparent)"/>`;
  for(let i=0;i<3;i++){const sz=26*(1-k);if(sz>1)s+=`<rect x="${262+i*26}" y="${246-sz-(i%2)*10}" width="${sz}" height="${sz}" rx="4" style="fill:rgba(220,240,255,.9);stroke:#7fa8c8;stroke-width:1.5"/>`}
  if(p>.75)s+=T(300,350,'La masse se conserve lors d’un changement d’état ; le volume, lui, peut changer.',{s:14,b:1});
  if(p>.9)s+=T(300,378,'1 L d’eau liquide donne environ 1,09 L de glace : la glace flotte !',{s:13,c:'var(--mut)'});return s}
const SL_C=[
 {title:'Trois états de la matière',dur:10,html:`<p>La matière existe sous trois états : <b>solide</b>, <b>liquide</b> et <b>gazeux</b>.</p><p>On la modélise par des <b>particules</b> (des molécules, pour l’eau) :</p><ul><li>solide : particules <b>serrées et ordonnées</b>, qui vibrent sur place ;</li><li>liquide : particules <b>serrées mais désordonnées</b>, qui glissent les unes sur les autres ;</li><li>gaz : particules <b>éloignées</b>, très agitées, qui se déplacent dans tout l’espace.</li></ul>`,frame:etats},
 {title:'Propriétés des trois états',dur:10,html:`<ul><li>Un <b>solide</b> a une forme propre : il ne prend pas la forme du récipient.</li><li>Un <b>liquide</b> prend la forme du récipient ; au repos, sa <b>surface libre est plane et horizontale</b>.</li><li>Un <b>gaz</b> occupe tout le volume disponible et se <b>comprime</b> facilement.</li></ul>`,frame:props},
 {title:'Les changements d’état',dur:12,html:`<p>Chaque passage d’un état à un autre a un nom :</p><ul><li>solide → liquide : <b>fusion</b> ; liquide → solide : <b>solidification</b> ;</li><li>liquide → gaz : <b>vaporisation</b> ; gaz → liquide : <b>liquéfaction</b> ;</li><li>solide → gaz : <b>sublimation</b> ; gaz → solide : <b>condensation</b>.</li></ul><p class="small">Dans la vie courante, on dit souvent « condensation » pour la liquéfaction de la vapeur d’eau (buée).</p>`,frame:noms},
 {title:'Le palier de température',dur:12,html:`<p>On chauffe de la glace et on relève sa température toutes les minutes.</p><p>Pendant toute la fusion, la température reste <b>constante</b> : c’est un <b>palier</b>. Pour l’eau pure, il se situe à <b>0 °C</b> sous la pression atmosphérique normale.</p><p>Un palier de température est la signature d’un <b>corps pur</b> ; un mélange n’en présente pas.</p>`,frame:p=>palier(p,0,'eau')},
 {title:'Masse et volume',dur:10,html:`<p>Lors d’un changement d’état, la <b>masse se conserve</b> : 100 g de glace donnent 100 g d’eau liquide, car les particules sont les mêmes.</p><p>Le <b>volume</b>, lui, change : l’eau est une exception, elle prend plus de place à l’état solide (la glace flotte, les bouteilles éclatent au congélateur).</p>`,frame:balance}];
const SUB=[{n:'l’eau',tf:0,t0:-12},{n:'le cyclohexane',tf:6.5,t0:-5},{n:'l’acide stéarique',tf:69,t0:55}];
const EXO={kick:'Exercice',vars:()=>({s:PICK([0,1,2]),m:PICK([50,120,250,400]),k:PICK([0,1,2,3])}),stages:[
 {title:'Nommer un changement d’état',kind:'choice',html:v=>`<p>${['La buée se forme sur un miroir froid de la salle de bain.','Un glaçon posé sur la table fond.','Une flaque d’eau disparaît au soleil.','De l’eau mise au congélateur devient de la glace.'][v.k]}</p>`,q:'De quel changement d’état s’agit-il ?',opts:['liquéfaction','fusion','vaporisation','solidification'],a:v=>v.k,why:v=>({0:'La vapeur d’eau (gaz) devient liquide : c’est une liquéfaction.',1:'Le solide devient liquide : c’est une fusion.',2:'Le liquide devient gaz : c’est une vaporisation.',3:'Le liquide devient solide : c’est une solidification.'}),hints:['Repère l’état de départ et l’état d’arrivée.'],frame:p=>noms(1)},
 {title:'Lire un palier',kind:'num',html:v=>`<p>On a chauffé ${SUB[v.s].n} solide et tracé sa température en fonction du temps.</p>`,q:'Lis la température de fusion sur la courbe.',u:'°C',a:v=>SUB[v.s].tf||1e-9,tol:.02,atol:.3,hints:['Cherche la partie horizontale de la courbe.','Pendant la fusion, la température reste constante : lis sa valeur sur l’axe vertical.'],frame:(p,c,v)=>palier(1,SUB[v.s].tf,SUB[v.s].n)},
 {title:'Corps pur ou mélange ?',kind:'choice',html:`<p>Pendant la solidification d’un liquide, la température baisse régulièrement, sans jamais rester constante.</p>`,q:'Ce liquide est :',opts:['un mélange','un corps pur'],a:0,why:{1:'Un corps pur présente un palier de température pendant son changement d’état.'},frame:p=>palier(1,0,'eau')},
 {title:'Conservation de la masse',kind:'num',html:v=>`<p>On met ${v.m} g d’eau liquide au congélateur. Toute l’eau se transforme en glace.</p>`,q:'Quelle est la masse de glace obtenue ?',u:'g',a:v=>v.m,tol:.001,hints:['La masse se conserve lors d’un changement d’état.'],ko:(x,v)=>x>v.m?'La glace prend plus de place, mais sa masse ne change pas.':null,frame:balance},
 {title:'Bilan',kind:'end',html:`<p>C’est terminé.</p>`,end:`<div class="q"><p class="lab">Tu sais maintenant</p><ul><li>Décrire les trois états avec le modèle particulaire.</li><li>Nommer les six changements d’état.</li><li>Lire un palier de température et reconnaître un corps pur.</li><li>Dire que la masse se conserve, pas forcément le volume.</li></ul></div><p>Dans <b>Manipuler</b>, chauffe toi-même un solide et trace sa courbe.</p>`,frame:etats}]};
/* paillasse : chauffer un solide, relever la température, trouver le palier */
const DEF={title:'Chauffer un solide et suivre sa température',kick:'Paillasse virtuelle : thermomètre et chronomètre',
mission(){const s=PICK([0,1,2]);return{s,tf:SUB[s].tf,t0:SUB[s].t0,L:5+Math.random()*2}},
init(){return{t:0,th:null,on:false,fus:0,pts:[],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> chauffe <b>${SUB[M.s].n}</b> solide au bain-marie. Allume le chauffage, relève la température <b>régulièrement</b> (au moins 8 relevés), puis donne la <b>température de fusion</b>.</p><p class="small">Le graphique se construit avec tes relevés.</p>`,
objs(){return[]},
temp(S,M){if(S.th==null)S.th=M.t0;return S.th},
draw(S,M,E){const th=DEF.temp(S,M);let s='';
  // bain-marie et tube
  s+=`<rect x="40" y="300" width="160" height="16" rx="4" style="fill:#555"/>`+(S.on?`<path d="M80 300 q10 -18 20 0 q10 -18 20 0 q10 -18 20 0" style="fill:#ff8a3c;opacity:${.6+.4*Math.sin(now()*10)}"/>`:'');
  s+=`<path d="M60 170 L60 292 L180 292 L180 170" style="fill:color-mix(in srgb,var(--ondes) 18%,transparent);stroke:var(--ink);stroke-width:2.5"/>`;
  s+=`<rect x="105" y="110" width="30" height="160" rx="15" style="fill:rgba(255,255,255,.6);stroke:var(--ink);stroke-width:2"/>`;
  const sol=1-S.fus;if(th<M.tf+.01){s+=`<rect x="109" y="${266-60}" width="22" height="58" rx="9" style="fill:${sol>.02?'#e8e4d8':'transparent'};opacity:${.35+.65*sol}"/>`}
  s+=`<rect x="109" y="${266-60}" width="22" height="58" rx="9" style="fill:color-mix(in srgb,var(--matiere) ${Math.round(40*(1-sol))}%,transparent)"/>`;
  // thermomètre numérique
  s+=`<line x1="120" y1="80" x2="120" y2="250" style="stroke:#333;stroke-width:3"/><rect x="70" y="40" width="100" height="40" rx="8" style="fill:#111"/>`+T(120,67,fr(th,1)+' °C',{s:17,b:1,c:'#7fffb0'});
  s+=`<rect x="70" y="330" width="100" height="34" rx="8" style="fill:#111"/>`+T(120,353,Math.floor(S.t/60)+' min '+String(Math.floor(S.t%60)).padStart(2,'0')+' s',{s:14,b:1,c:'#ffd23a'});
  // graphique des relevés
  const tm=Math.max(10,...S.pts.map(q=>q[0]+1)),lo=M.t0-4,hi=M.tf+25;const Pl=plot(250,30,320,280,[0,tm],[lo,hi],[{pts:S.pts,c:'var(--matiere)',w:2,dots:1}],'t (min)','θ (°C)',{tx:[0,Math.round(tm/2),Math.round(tm)],ty:[Math.round(lo),Math.round(M.tf),Math.round(hi)]});
  s+=Pl.svg;S.pts.forEach(q=>s+=`<circle cx="${Pl.X(q[0])}" cy="${Pl.Y(q[1])}" r="4.5" style="fill:var(--matiere);stroke:var(--ink)"/>`);
  if(S.pts.length)s+=T(410,345,S.pts.length+' relevé'+(S.pts.length>1?'s':''),{s:13,c:'var(--mut)'});return s},
tick(dt,S,M){if(!S.on)return false;const k=dt*30;S.t+=k;// 1 s réelle ≈ 30 s simulées
  let th=DEF.temp(S,M);if(th<M.tf){th=Math.min(M.tf,th+k*0.07)}else if(S.fus<1){S.fus=Math.min(1,S.fus+k/(M.L*60))}else{th=Math.min(M.tf+24,th+k*0.05)}S.th=th;return true},
controls(S,M){return[{label:'Chauffage',items:[{t:S.on?'Éteindre':'Allumer',a:'heat'}]},{label:'Mesure',items:[{t:'Relever θ',a:'rec'}]},{label:'Température de fusion',items:[...new Set([M.tf,0,6.5,69,100].map(String))].sort((a,b)=>+a-+b).map(x=>({t:fr(+x,1)+' °C',a:'tf_'+x}))}]},
act(a,S,M,E){if(a==='heat'){S.on=!S.on;return E.say(S.on?'Chauffage allumé : relève la température régulièrement.':'Chauffage éteint.')}
  if(a==='rec'){if(S.pts.length&&Math.abs(S.pts[S.pts.length-1][0]-S.t/60)<.4)return E.say('Attends un peu entre deux relevés.');S.pts.push([S.t/60,DEF.temp(S,M)]);return E.say('Relevé : t = '+fr(S.t/60,1)+' min, θ = '+fr(DEF.temp(S,M),1)+' °C.')}
  if(a.startsWith('tf_')){if(S.pts.length<8)return E.say('Fais au moins 8 relevés avant de conclure.');const flat=S.pts.filter(q=>Math.abs(q[1]-M.tf)<.05).length;if(flat<2)return E.say('On ne voit pas encore de palier : continue à chauffer et à relever.');S.ans.ok=+a.slice(3)===M.tf;return S.ans.ok?E.ok('Exact : le palier est à '+fr(M.tf,1)+' °C, c’est la température de fusion.'):E.err('Regarde la partie horizontale de ta courbe.','tf')}},
hint(S,M){if(!S.on&&!S.pts.length)return 'Allume le chauffage, puis clique sur « Relever θ » toutes les 30 s environ.';if(S.pts.length<8)return 'Continue tes relevés : il en faut au moins 8.';return 'Le palier est la partie horizontale : la température ne bouge plus pendant la fusion.'},
bilan(S,M,E){return{items:[[S.pts.length>=8,'Au moins 8 relevés'],[S.pts.filter(q=>Math.abs(q[1]-M.tf)<.05).length>=2,'Palier observé'],[!!S.ans.ok,'Température de fusion trouvée',fr(M.tf,1)+' °C']],html:'<p class="small">Un palier de température pendant un changement d’état : c’est un corps pur.</p>'}},
demo:[['a','heat'],['f',(S,M)=>{for(let i=0;i<10;i++){S.t+=60;DEF.tick(2,S,M);S.pts.push([S.t/60,DEF.temp(S,M)])}}],['f',(S,M,B)=>B.act('tf_'+M.tf)]]};
window.CHAP={num:1,level:'c5',drill:'none',chip:'1',theme:'matiere',themeName:'5e · Organisation et transformations de la matière',title:'États de la matière et changements d’état',tabs:[
 {id:'cours',label:'Cours animé',type:'slides',kick:'Cours',slides:SL_C},
 {id:'exercice',label:'Exercice guidé',type:'exo',...EXO},
 {id:'paillasse',label:'Manipuler 🖐',type:'manip',def:DEF}]};
}
