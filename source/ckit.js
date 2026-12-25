/* Labo Collège : petite boîte à outils commune aux chapitres (dessins, raccourcis d'étapes) */
const {t:T,arrow,bubble,ease,seg,lerp,plot}=G;
const fr=(x,d=1)=>(+x).toFixed(d).replace('.',',').replace('-','−');
const now=()=>performance.now()/1000;
const rnd=(i,j=0)=>{const x=Math.sin(i*12.9898+j*78.233)*43758.5453;return x-Math.floor(x)};
const R_=(x,y,w,h,f='var(--card)',st='var(--ink)',r=6,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" style="fill:${f};stroke:${st};stroke-width:${sw}"/>`;
const C_=(x,y,r,f='var(--card)',st='var(--ink)',sw=2)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${f};stroke:${st};stroke-width:${sw}"/>`;
const L_=(x1,y1,x2,y2,c='var(--ink)',w=2,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${c};stroke-width:${w}${d?';stroke-dasharray:'+d:''}"/>`;
const P_=(d,f='none',c='var(--ink)',w=2)=>`<path d="${d}" style="fill:${f};stroke:${c};stroke-width:${w};stroke-linejoin:round"/>`;
const dot=(x,y,c,r=7)=>C_(x,y,r,c,'var(--ink)',1.2);
const lcd=(x,y,w,txt,c='#7fffb0')=>R_(x,y,w,38,'#111','#333',8)+T(x+w/2,y+26,txt,{s:16,b:1,c});
/* électricité */
const wire=(pts,c='var(--ink)',w=3)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round"/>`;
const gen=(x,y,lab='')=>C_(x,y,24)+L_(x-24,y,x+24,y)+T(x-36,y-12,'+',{s:16,b:1})+T(x+36,y-12,'−',{s:16,b:1})+(lab?T(x,y+44,lab,{s:13,b:1}):'');
const pile=(x,y)=>L_(x-8,y-22,x-8,y+22,'var(--ink)',3)+L_(x+8,y-12,x+8,y+12,'var(--ink)',6)+T(x-18,y-26,'+',{s:14,b:1});
const lamp=(x,y,on=0,lab='')=>(on>0?`<circle cx="${x}" cy="${y}" r="${30+24*on}" style="fill:rgba(255,220,90,${.35*on})"/>`:'')+C_(x,y,20,on>0?`rgb(255,${Math.round(200+40*on)},${Math.round(90+80*on)})`:'var(--card)')+L_(x-14,y-14,x+14,y+14)+L_(x-14,y+14,x+14,y-14)+(lab?T(x,y+38,lab,{s:13,b:1}):'');
const resi=(x,y,lab='R',v=false)=>v?R_(x-10,y-28,20,56,'var(--card)','var(--ink)',3,2.5)+T(x+28,y+5,lab,{s:14,b:1}):R_(x-28,y-10,56,20,'var(--card)','var(--ink)',3,2.5)+T(x,y-17,lab,{s:14,b:1});
const meter=(x,y,l,val)=>C_(x,y,22,'var(--card)','var(--ink)',2.5)+T(x,y+6,l,{s:17,b:1})+(val!=null?T(x,y-30,val,{s:13,b:1,c:'var(--acc-ink)'}):'');
const inter=(x,y,closed)=>C_(x-24,y,3,'var(--ink)')+C_(x+24,y,3,'var(--ink)')+(closed?L_(x-24,y,x+24,y,'var(--ink)',3):L_(x-24,y,x+18,y-18,'var(--ink)',3));
const motor=(x,y,on)=>C_(x,y,22)+T(x,y+6,'M',{s:17,b:1})+(on?`<g transform="rotate(${(now()*400)%360} ${x} ${y})">${L_(x,y-34,x,y-22,'var(--acc)',3)}</g>`:'');
function electrons(path,n,sp,c='var(--energie)'){let Lt=0;const S=[];for(let i=0;i<path.length-1;i++){const[a,b]=[path[i],path[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]);S.push([a,b,Lt,d]);Lt+=d}let s='';
 if(sp<=0)return s;for(let k=0;k<n;k++){let u=((k/n)*Lt+now()*sp)%Lt;for(const[a,b,l0,d] of S){if(u<=l0+d){const q=(u-l0)/d;s+=`<circle cx="${a[0]+(b[0]-a[0])*q}" cy="${a[1]+(b[1]-a[1])*q}" r="3.5" style="fill:${c}"/>`;break}}}return s}
/* chimie */
const beaker=(x,y,w,h,lvl,col='color-mix(in srgb,var(--ondes) 30%,transparent)')=>`<rect x="${x+2}" y="${y+h-h*lvl}" width="${w-4}" height="${h*lvl-2}" style="fill:${col}"/>`+P_(`M${x} ${y} L${x} ${y+h} L${x+w} ${y+h} L${x+w} ${y}`,'none','var(--ink)',2.5);
const tube=(x,y,lvl,col)=>`<rect x="${x-11}" y="${y+90-80*lvl}" width="22" height="${80*lvl}" rx="9" style="fill:${col}"/>`+R_(x-12,y,24,100,'rgba(255,255,255,.25)','var(--ink)',11,2);
const flame=(x,y,k=1)=>`<path d="M${x-10*k} ${y} Q${x} ${y-40*k-Math.sin(now()*12)*4} ${x+10*k} ${y} Z" style="fill:#4a8cff;opacity:.85"/><path d="M${x-5*k} ${y} Q${x} ${y-22*k} ${x+5*k} ${y} Z" style="fill:#bfe0ff"/>`;
const AT={C:['#2b2b2b',13,'#fff'],O:['#e0453a',12,'#fff'],H:['#f4f4f4',8,'#222'],N:['#3a6fd8',12,'#fff'],Cl:['#3fae4a',14,'#fff'],Na:['#a86ad8',14,'#fff'],Fe:['#b0704a',14,'#fff'],Cu:['#d9823a',14,'#fff'],S:['#e8c83a',14,'#222']};
const atom=(x,y,e,k=1)=>{const[c,r,tc]=AT[e]||['#999',12,'#fff'];return C_(x,y,r*k,c,'var(--ink)',1.5)+(r*k>9?T(x,y+4*k,e,{s:10*k,b:1,c:tc}):'')};
const mol=(x,y,list,k=1)=>{let s='';for(const[a,b] of list.b||[])s+=L_(x+list.a[a][1]*k,y+list.a[a][2]*k,x+list.a[b][1]*k,y+list.a[b][2]*k,'var(--ink)',3*k);for(const[e,dx,dy] of list.a)s+=atom(x+dx*k,y+dy*k,e,k);return s};
const M={H2O:{a:[['O',0,0],['H',-18,12],['H',18,12]],b:[[0,1],[0,2]]},CO2:{a:[['C',0,0],['O',-24,0],['O',24,0]],b:[[0,1],[0,2]]},O2:{a:[['O',-11,0],['O',11,0]],b:[[0,1]]},H2:{a:[['H',-7,0],['H',7,0]],b:[[0,1]]},CH4:{a:[['C',0,0],['H',-16,-14],['H',16,-14],['H',-16,14],['H',16,14]],b:[[0,1],[0,2],[0,3],[0,4]]},N2:{a:[['N',-11,0],['N',11,0]],b:[[0,1]]},C:{a:[['C',0,0]]}};
function partBox(x,y,w,h,st,lab,seed=0,c){const t=now();let s=R_(x,y,w,h,'var(--card)','var(--ink)',10);c=c||['var(--matiere)','var(--ondes)','var(--mouvement)'][st];
 if(st===0){for(let i=0;i<5;i++)for(let j=0;j<4;j++)s+=dot(x+w/2-40+i*20+Math.sin(t*14+i*3+j*7)*1.5,y+h-18-j*20+Math.cos(t*13+i*5+j)*1.5,c)}
 else if(st===1){s+=`<rect x="${x+2}" y="${y+h*.42}" width="${w-4}" height="${h*.58-2}" rx="8" style="fill:color-mix(in srgb,${c} 12%,transparent)"/>`;for(let k=0;k<20;k++){const a=k*2.399+seed,px=x+16+((k*37+Math.sin(t*.9+a)*14+t*8*(k%2?1:-1))%(w-32)+(w-32))%(w-32);s+=dot(px,y+h-16-(k%4)*18+Math.sin(t*2+a)*4,c)}}
 else{for(let k=0;k<12;k++){const a=k*1.7+seed;s+=dot(x+20+((k*41+Math.cos(a)*60*t)%(w-40)+(w-40)*10)%(w-40),y+20+((k*29+Math.sin(a*1.3)*50*t)%(h-40)+(h-40)*10)%(h-40),c)}}
 return s+(lab?T(x+w/2,y+h+24,lab,{s:15,b:1}):'')}
/* ondes et optique */
const sun=(x,y,r=30)=>{let s='';for(let k=0;k<12;k++){const a=k/12*Math.PI*2+now()*.3;s+=L_(x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6),x+Math.cos(a)*(r+18),y+Math.sin(a)*(r+18),'#f2b01e',3)}return s+C_(x,y,r,'#ffd23a','#e8a21a',2)};
const ray=(x1,y1,x2,y2,c='#e0453a',w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),mx=(x1+x2)/2,my=(y1+y2)/2;return L_(x1,y1,x2,y2,c,w)+`<path d="M${mx+Math.cos(a)*7} ${my+Math.sin(a)*7} L${mx+Math.cos(a+2.6)*8} ${my+Math.sin(a+2.6)*8} L${mx+Math.cos(a-2.6)*8} ${my+Math.sin(a-2.6)*8} Z" style="fill:${c}"/>`};
const wave=(x0,y0,x1,amp,lambda,ph,c='var(--ondes)',w=3)=>{let d='';for(let x=x0;x<=x1;x+=3)d+=(x===x0?'M':'L')+x+' '+(y0+amp*Math.sin((x-x0)/lambda*Math.PI*2-ph)).toFixed(1);return P_(d,'none',c,w)};
const QMARK=()=>C_(300,190,90,'color-mix(in srgb,var(--acc) 10%,var(--card))','var(--acc)',3)+T(300,232,'?',{s:120,b:1,c:'var(--acc)'});
/* raccourcis pour écrire les chapitres */
const SL=(title,dur,html,frame)=>({title,dur,html,frame});
const QC=(title,html,q,opts,a,why,frame,hints)=>({title,kind:'choice',html,q,opts,a,why,frame,hints});
const QN=(title,html,q,u,a,tol,hints,frame,ko)=>({title,kind:'num',html,q,u,a,tol,hints,frame,ko});
const QE=(items,next,frame)=>({title:'Bilan',kind:'end',html:'<p>Bravo !</p>',end:`<div class="q"><p class="lab">Tu sais maintenant</p><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`+(next?`<p>${next}</p>`:''),frame});
function CHAPTER(o){window.CHAP={num:o.num,level:o.level,drill:'none',chip:String(o.num),theme:o.theme,themeName:o.themeName,title:o.title,tabs:[
 {id:'cours',label:'Cours animé',type:'slides',kick:'Cours',slides:o.slides},
 ...(o.exo?[{id:'exercice',label:'Exercice guidé',type:'exo',kick:'Exercice',...o.exo}]:[]),
 ...(o.exo2?[{id:'entraine',label:'Entraîne-toi 🎲',type:'exo',kick:'Entraînement',...o.exo2}]:[]),
 ...(o.manip?[{id:'paillasse',label:'Manipuler 🖐',type:'manip',def:o.manip}]:[])]}}
const TN={matiere:'Organisation et transformations de la matière',mouvement:'Mouvement et interactions',energie:'L’énergie et ses conversions',ondes:'Des signaux pour observer et communiquer'};
/* manip « trier des cartes » : items [[texte, n° de bac, explication]], bacs [noms] */
function SORTER(o){const nb=o.bins.length,W=560/nb;return{title:o.title,kick:o.kick||'Paillasse virtuelle · tri',
 mission(){const idx=o.items.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,o.n||8);return{idx}},init(){return{sel:null,pl:{},err:0,ans:{}}},
 missionHTML:M=>`<p><b>Mission :</b> ${o.mission} Clique sur une carte, puis sur le bon bac.</p>`,objs(){return[]},
 draw(S,M){let s='';o.bins.forEach((b,j)=>{const x=20+j*W;s+=R_(x+4,150,W-8,240,`color-mix(in srgb,${o.colors?.[j]||'var(--acc)'} 8%,var(--card))`,'var(--ink)',12)+T(x+W/2,176,b,{s:14,b:1});
   M.idx.filter(i=>S.pl[i]===j).forEach((i,k)=>s+=T(x+W/2,204+k*22,o.items[i][0],{s:12}))});
  const rest=M.idx.filter(i=>S.pl[i]==null);rest.forEach((i,k)=>{const x=20+(k%4)*140,y=20+Math.floor(k/4)*54;s+=R_(x,y,132,44,S.sel===i?'color-mix(in srgb,var(--acc) 25%,var(--card))':'var(--card)',S.sel===i?'var(--acc)':'var(--ink)',8,S.sel===i?3:1.5)+T(x+66,y+27,o.items[i][0].length>18?o.items[i][0].slice(0,17)+'…':o.items[i][0],{s:12,b:1})});
  if(!rest.length)s+=T(300,80,'Toutes les cartes sont triées !',{s:16,b:1,c:'var(--mouvement)'});return s},
 tick(){return false},controls(S,M){return[{label:'Cartes',items:M.idx.filter(i=>S.pl[i]==null).map(i=>({t:o.items[i][0],a:'c'+i}))},{label:'Bacs',items:o.bins.map((b,j)=>({t:'→ '+b,a:'b'+j}))}]},
 act(a,S,M,E){if(a[0]==='c'){S.sel=+a.slice(1);return E.say('Carte choisie : '+o.items[S.sel][0]+'. Choisis un bac.')}
  if(a[0]==='b'){if(S.sel==null)return E.say('Choisis d’abord une carte.');const it=o.items[S.sel],j=+a.slice(1);if(it[1]!==j){S.err++;return E.err(it[2]||'Ce n’est pas le bon bac.','b'+S.sel)}
   S.pl[S.sel]=j;S.sel=null;if(M.idx.every(i=>S.pl[i]!=null)){S.ans.ok=true;return E.ok('Bravo, tout est trié'+(S.err?' ('+S.err+' erreur'+(S.err>1?'s':'')+' en route).':' sans erreur !'))}return E.say('Bien placé.')}},
 hint(){return o.hint||'Relis la définition de chaque bac.'},bilan(S){return{items:[[!!S.ans.ok,'Toutes les cartes triées'],[S.err===0,'Sans erreur',S.err+' erreur(s)']],html:''}},
 demo:[['f',(S,M,B)=>{M.idx.forEach(i=>{B.act('c'+i);B.act('b'+o.items[i][1])})}]]}}
