{
/* 3e · Chapitre 6 · Résistance et loi d’Ohm */
const {t:T,arrow,bubble,ease,seg,lerp,plot}=G;
const fr=(x,d)=>x.toFixed(d).replace('.',',');
const now=()=>performance.now()/1000;
/* petits dessins de circuit */
const wire=(pts,c='var(--ink)',w=3)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round"/>`;
const res=(x,y,lab='R',vert=false)=>vert?`<rect x="${x-10}" y="${y-28}" width="20" height="56" rx="3" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/>`+T(x+26,y+5,lab,{s:15,b:1}):`<rect x="${x-28}" y="${y-10}" width="56" height="20" rx="3" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/>`+T(x,y-18,lab,{s:15,b:1});
const meter=(x,y,l,val)=>`<circle cx="${x}" cy="${y}" r="22" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/>`+T(x,y+6,l,{s:17,b:1})+(val!=null?T(x,y-30,val,{s:13,b:1,c:'var(--acc-ink)'}):'');
const gen=(x,y)=>`<circle cx="${x}" cy="${y}" r="24" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/><line x1="${x-24}" y1="${y}" x2="${x+24}" y2="${y}" style="stroke:var(--ink);stroke-width:2"/>`+T(x-36,y-12,'+',{s:16,b:1})+T(x+36,y-12,'−',{s:16,b:1});
function electrons(path,n,sp,c='var(--energie)'){// points qui circulent le long d’un chemin fermé
  let L=0;const seg2=[];for(let i=0;i<path.length-1;i++){const[a,b]=[path[i],path[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]);seg2.push([a,b,L,d]);L+=d}let s='';
  for(let k=0;k<n;k++){let u=((k/n)*L+now()*sp)%L;for(const[a,b,l0,d] of seg2){if(u<=l0+d){const q=(u-l0)/d;s+=`<circle cx="${a[0]+(b[0]-a[0])*q}" cy="${a[1]+(b[1]-a[1])*q}" r="3.5" style="fill:${c}"/>`;break}}}return s}
function circuit(p,R=100,U=6){const I=U/R;let s='';const P=[[120,120],[480,120],[480,300],[120,300],[120,120]];s+=wire(P);
  s+=gen(120,210)+res(300,120,'R = '+R+' Ω')+meter(480,210,'A',p>.4?fr(I*1000,0)+' mA':null);
  if(p>.6)s+=meter(300,200,'V',fr(U,1)+' V')+wire([[278,200],[260,200],[260,130]],'var(--mut)',2)+wire([[322,200],[340,200],[340,130]],'var(--mut)',2);
  s+=electrons(P,14,60*Math.min(1,I*30));if(p>.85)s+=T(300,360,'Ampèremètre en série, voltmètre en dérivation.',{s:14,b:1});return s}
function rolee(p){let s='';const Rs=[47,100,220];Rs.forEach((R,i)=>{if(p<i*.25)return;const y=80+i*100,I=6/R;s+=wire([[80,y],[520,y]],'var(--ink)',2.5)+res(250,y,R+' Ω')+meter(420,y,'A',fr(I*1000,0)+' mA');s+=electrons([[80,y],[520,y]],8,40*I*30)});
  if(p>.8)s+=T(300,370,'Plus la résistance est grande, plus l’intensité du courant est faible.',{s:14,b:1});return s}
function carac(p,R=100){const pts=[];for(let u=0;u<=10;u+=.5)pts.push([u,u/R*1000]);const Imax=10/R*1000;
  const Pl=plot(90,40,440,280,[0,10],[0,Imax*1.1],[{pts:pts.filter(q=>q[0]<=p*10+.01),c:'var(--energie)',w:3}],'U (V)','I (mA)',{tx:[0,2,4,6,8,10],ty:[0,Math.round(Imax/2),Math.round(Imax)]});
  let s=Pl.svg;if(p>.6){const u=6,i=u/R*1000;s+=`<line x1="${Pl.X(u)}" x2="${Pl.X(u)}" y1="${Pl.Y(0)}" y2="${Pl.Y(i)}" style="stroke:var(--acc);stroke-dasharray:5 4;stroke-width:2"/><line x1="${Pl.X(0)}" x2="${Pl.X(u)}" y1="${Pl.Y(i)}" y2="${Pl.Y(i)}" style="stroke:var(--acc);stroke-dasharray:5 4;stroke-width:2"/>`}
  if(p>.8)s+=bubble(130,50,330,'droite passant par l’origine : U et I sont proportionnelles');return s}
function ohm(p){let s='';s+=T(300,120,'U = R × I',{s:46,b:1});if(p>.3)s+=T(300,190,'U en volts (V) · R en ohms (Ω) · I en ampères (A)',{s:17,b:1,c:'var(--acc-ink)'});
  if(p>.55)s+=T(300,250,'R = U ÷ I        I = U ÷ R',{s:22,b:1});if(p>.8)s+=T(300,320,'Attention : I en ampères ! 25 mA = 0,025 A',{s:18,b:1,c:'var(--energie)'});return s}
function chauffe(p){let s='';const glow=ease(seg(p,.1,.7));// effet Joule : grille-pain
  s+=`<rect x="170" y="110" width="260" height="160" rx="20" style="fill:#c9c9c4;stroke:var(--ink);stroke-width:2.5"/><rect x="200" y="90" width="80" height="30" rx="6" style="fill:#333"/><rect x="320" y="90" width="80" height="30" rx="6" style="fill:#333"/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${205+i*13} 115 q6 70 0 140" style="fill:none;stroke:rgb(${Math.round(120+135*glow)},${Math.round(60+40*glow)},40);stroke-width:3"/><path d="M${325+i*13} 115 q6 70 0 140" style="fill:none;stroke:rgb(${Math.round(120+135*glow)},${Math.round(60+40*glow)},40);stroke-width:3"/>`;
  for(let k=0;k<5;k++){const q=(now()*.4+k/5)%1;s+=`<path d="M${230+k*35} ${85-q*60} q8 -10 0 -20 q-8 -10 0 -20" style="fill:none;stroke:rgba(150,150,150,${(1-q)*glow});stroke-width:3"/>`}
  if(p>.7)s+=T(300,320,'Une résistance traversée par un courant chauffe : c’est l’effet Joule.',{s:15,b:1});return s}
const SL_C=[
 {title:'Mesurer tension et intensité',dur:10,html:`<p>Dans ce circuit, un générateur alimente une <b>résistance</b> (ou « conducteur ohmique »).</p><ul><li>L’<b>ampèremètre</b> se branche <b>en série</b> : il mesure l’intensité I du courant, en ampères (A).</li><li>Le <b>voltmètre</b> se branche <b>en dérivation</b> aux bornes de la résistance : il mesure la tension U, en volts (V).</li></ul>`,frame:p=>circuit(p)},
 {title:'Le rôle d’une résistance',dur:10,html:`<p>Avec le même générateur, plus la résistance R est <b>grande</b>, plus l’intensité du courant est <b>faible</b> : la résistance s’oppose au passage du courant.</p><p>La résistance se mesure en <b>ohms (Ω)</b>, avec un ohmmètre, hors circuit.</p>`,frame:rolee},
 {title:'La caractéristique U(I)',dur:11,html:`<p>On fait varier la tension U et on mesure à chaque fois l’intensité I.</p><p>Pour une résistance, le graphique est une <b>droite qui passe par l’origine</b> : la tension et l’intensité sont <b>proportionnelles</b>.</p>`,frame:p=>carac(p)},
 {title:'La loi d’Ohm',dur:10,html:`<p>La tension U aux bornes d’une résistance est égale au produit de sa résistance R par l’intensité I du courant qui la traverse :</p><p style="font-size:20px;text-align:center"><b>U = R × I</b></p><p>avec U en volts, R en ohms et I en <b>ampères</b>.</p>`,frame:ohm},
 {title:'L’effet Joule',dur:9,html:`<p>Une résistance traversée par un courant <b>s’échauffe</b> : l’énergie électrique est convertie en énergie thermique. C’est l’<b>effet Joule</b>.</p><p>Il est utile (radiateur, grille-pain, bouilloire) ou gênant (pertes dans les câbles, appareils qui chauffent).</p>`,frame:chauffe}];
const EXO={kick:'Exercice',vars:()=>({R:PICK([47,68,100,150,220,330,470]),I:PICK([10,15,20,25,30,40]),U:PICK([3,4.5,6,9,12]),R2:PICK([100,200,300,500])}),stages:[
 {title:'Brancher les appareils',kind:'choice',html:`<p>On veut mesurer la tension aux bornes d’une résistance.</p>`,q:'Comment brancher le voltmètre ?',opts:['en dérivation aux bornes de la résistance','en série avec la résistance'],a:0,why:{1:'C’est l’ampèremètre qui se branche en série. Le voltmètre se branche en dérivation.'},frame:p=>circuit(1)},
 {title:'Calculer une tension',kind:'num',html:v=>`<p>Une résistance R = ${v.R} Ω est traversée par un courant d’intensité I = ${v.I} mA.</p>`,q:'Calcule la tension U à ses bornes.',u:'V',a:v=>v.R*v.I/1000,tol:.02,hints:['Convertis d’abord l’intensité en ampères : 1 mA = 0,001 A.','U = R × I.'],frame:ohm},
 {title:'Calculer une intensité',kind:'num',html:v=>`<p>On applique une tension U = ${fr(v.U,1)} V aux bornes d’une résistance R = ${v.R2} Ω.</p>`,q:'Calcule l’intensité I, en mA.',u:'mA',a:v=>v.U/v.R2*1000,tol:.02,hints:['I = U ÷ R donne l’intensité en ampères.','Multiplie par 1 000 pour l’avoir en mA.'],frame:(p,c,v)=>carac(1,v.R2)},
 {title:'Lire une caractéristique',kind:'num',html:v=>`<p>La caractéristique d’une résistance passe par le point U = 6 V, I = ${fr(6/v.R*1000,0)} mA.</p>`,q:'Déduis-en la valeur de R.',u:'Ω',a:v=>6/(Math.round(6/v.R*1000)/1000),tol:.03,hints:['R = U ÷ I, avec I en ampères.'],frame:(p,c,v)=>carac(1,v.R)},
 {title:'Bilan',kind:'end',html:`<p>C’est terminé.</p>`,end:`<div class="q"><p class="lab">Tu sais maintenant</p><ul><li>Brancher un ampèremètre et un voltmètre.</li><li>Tracer et lire la caractéristique d’une résistance.</li><li>Utiliser la loi d’Ohm U = R × I, avec I en ampères.</li><li>Expliquer l’effet Joule.</li></ul></div><p>Dans <b>Manipuler</b>, trace toi-même la caractéristique d’une résistance inconnue.</p>`,frame:ohm}]};
/* paillasse : générateur réglable, ampèremètre, voltmètre, résistance inconnue */
const DEF={title:'Tracer la caractéristique d’une résistance inconnue',kick:'Paillasse virtuelle : générateur réglable et multimètres',
mission(){const L=[47,68,82,100,120,150,180,220,270,330],R=PICK(L);const o=new Set([R]);while(o.size<5)o.add(PICK(L));return{R,opts:[...o].sort((a,b)=>a-b)}},
init(){return{U:0,on:false,pts:[],cal:'mA',ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> la résistance R est inconnue. Règle la tension du générateur, relève à chaque fois la tension U et l’intensité I, puis trouve <b>R</b> grâce à la loi d’Ohm.</p><p class="small">Fais au moins 5 mesures différentes : le graphique se construit tout seul.</p>`,
objs(){return[]},
I(S,M){return S.on?S.U/M.R:0},
draw(S,M,E){let s='';const I=DEF.I(S,M);const P=[[90,110],[510,110],[510,280],[90,280],[90,110]];s+=wire(P,'var(--ink)',3);
  s+=gen(90,195)+T(48,240,fr(S.U,1)+' V',{s:13,b:1,c:'var(--acc-ink)'})+res(300,110,'R = ?');
  s+=meter(510,195,'A',S.on?fr(I*1000,1)+' mA':'0,0 mA')+meter(300,190,'V',S.on?fr(S.U,2)+' V':'0,00 V')+wire([[278,190],[255,190],[255,120]],'var(--mut)',2)+wire([[322,190],[345,190],[345,120]],'var(--mut)',2);
  if(S.on)s+=electrons(P,14,25+500*I);
  const Im=Math.max(20,...S.pts.map(q=>q[1]*1.15));const Pl=plot(340,300,230,90,[0,12],[0,Im],[{pts:S.pts.slice().sort((a,b)=>a[0]-b[0]),c:'var(--energie)',w:2}],'U (V)','I (mA)',{tx:[0,6,12],ty:[0,Math.round(Im)]});s+=Pl.svg;S.pts.forEach(q=>s+=`<circle cx="${Pl.X(q[0])}" cy="${Pl.Y(q[1])}" r="4" style="fill:var(--energie);stroke:var(--ink)"/>`);
  if(S.pts.length){s+=T(150,315,'mesures',{s:13,b:1});S.pts.slice(-4).forEach((q,i)=>s+=T(150,335+i*16,'U = '+fr(q[0],2)+' V ; I = '+fr(q[1],1)+' mA',{s:12}))}return s},
tick(dt,S,M){return !!S.on},
controls(S,M){return[{label:'Générateur',items:[{t:S.on?'Éteindre':'Allumer',a:'on'},{t:'U − 1 V',a:'m'},{t:'U + 1 V',a:'p'}]},{label:'Mesure',items:[{t:'Relever U et I',a:'rec'}]},{label:'Valeur de R',items:M.opts.map(r=>({t:r+' Ω',a:'r_'+r}))}]},
act(a,S,M,E){if(a==='on'){S.on=!S.on;return E.say(S.on?'Générateur allumé.':'Générateur éteint.')}
  if(a==='m'||a==='p'){S.U=Math.max(0,Math.min(12,S.U+(a==='p'?1:-1)));return true}
  if(a==='rec'){if(!S.on)return E.say('Allume d’abord le générateur.');if(S.pts.some(q=>q[0]===S.U))return E.say('Tu as déjà une mesure à cette tension : change U.');S.pts.push([S.U,DEF.I(S,M)*1000]);return E.say('Mesure : U = '+fr(S.U,2)+' V, I = '+fr(DEF.I(S,M)*1000,1)+' mA.')}
  if(a.startsWith('r_')){if(S.pts.length<5)return E.say('Fais au moins 5 mesures avant de conclure.');S.ans.ok=+a.slice(2)===M.R;return S.ans.ok?E.ok('Exact : R = '+M.R+' Ω (U = R × I).'):E.err('Calcule R = U ÷ I avec I en ampères, pour un de tes points.','R')}},
hint(S,M){if(!S.on)return 'Allume le générateur, choisis une tension, puis clique sur « Relever U et I ».';if(S.pts.length<5)return 'Change la tension et refais une mesure : il en faut au moins 5.';return 'Prends un point : R = U ÷ I. Attention, I en ampères (mA ÷ 1 000).'},
bilan(S,M,E){return{items:[[S.pts.length>=5,'Au moins 5 mesures'],[!!S.ans.ok,'Valeur de R trouvée','R = '+M.R+' Ω']],html:'<p class="small">La caractéristique d’une résistance est une droite qui passe par l’origine : U = R × I.</p>'}},
demo:[['a','on'],['a','p'],['a','p'],['a','rec'],['a','p'],['a','p'],['a','rec'],['a','p'],['a','p'],['a','rec'],['a','p'],['a','p'],['a','rec'],['a','p'],['a','p'],['a','rec'],['f',(S,M,B)=>B.act('r_'+M.R)]]};
window.CHAP={num:6,level:'c3',drill:'none',chip:'6',theme:'energie',themeName:'3e · L’énergie et ses conversions',title:'Résistance et loi d’Ohm',tabs:[
 {id:'cours',label:'Cours animé',type:'slides',kick:'Cours',slides:SL_C},
 {id:'exercice',label:'Exercice guidé',type:'exo',...EXO},
 {id:'paillasse',label:'Manipuler 🖐',type:'manip',def:DEF}]};
}
