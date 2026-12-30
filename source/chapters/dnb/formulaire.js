{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Boîte à outils · Le formulaire du brevet : toutes les formules du collège, avec unités et exemples */
/* formules : [thème, formule, ce qu’elle donne, [[symbole, grandeur, unité]], exemple] */
const F=[
 ['mouvement','v = d ÷ t','la vitesse moyenne',[['v','vitesse','m/s ou km/h'],['d','distance','m ou km'],['t','durée','s ou h']],'100 m en 10 s : v = 10 m/s'],
 ['mouvement','d = v × t','la distance parcourue',[['d','distance','m ou km'],['v','vitesse','m/s ou km/h'],['t','durée','s ou h']],'90 km/h pendant 2 h : d = 180 km'],
 ['mouvement','P = m × g','le poids',[['P','poids','N'],['m','masse','kg'],['g','pesanteur','N/kg : 9,8 sur Terre']],'60 kg : P = 60 × 9,8 ≈ 590 N'],
 ['mouvement','1 m/s = 3,6 km/h','la conversion des vitesses',[['× 3,6','des m/s vers les km/h',''],['÷ 3,6','des km/h vers les m/s','']],'20 m/s = 72 km/h'],
 ['matiere','ρ = m ÷ V','la masse volumique',[['ρ','masse volumique','g/cm³ ou kg/m³'],['m','masse','g ou kg'],['V','volume','cm³ ou m³']],'27 g pour 10 cm³ : ρ = 2,7 g/cm³'],
 ['matiere','m = ρ × V','la masse',[['m','masse','g ou kg'],['ρ','masse volumique','g/cm³'],['V','volume','cm³']],'1 L d’eau : m = 1 × 1 000 = 1 000 g'],
 ['matiere','1 L = 1 dm³ = 1 000 cm³','la conversion des volumes',[['1 mL','= 1 cm³',''],['1 m³','= 1 000 L','']],'250 mL = 250 cm³'],
 ['matiere','acide < pH 7 < basique','le caractère d’une solution',[['pH','sans unité','de 0 à 14'],['7','neutre (eau pure)','']],'jus de citron : pH ≈ 2,5, acide'],
 ['energie','Ec = ½ × m × v²','l’énergie cinétique',[['Ec','énergie cinétique','J'],['m','masse','kg'],['v','vitesse','m/s']],'2 kg à 3 m/s : Ec = 9 J'],
 ['energie','U = R × I','la tension (loi d’Ohm)',[['U','tension','V'],['R','résistance','Ω'],['I','intensité','A']],'100 Ω et 0,05 A : U = 5 V'],
 ['energie','P = U × I','la puissance électrique',[['P','puissance','W'],['U','tension','V'],['I','intensité','A']],'230 V et 2 A : P = 460 W'],
 ['energie','E = P × t','l’énergie électrique',[['E','énergie','J ou kWh'],['P','puissance','W ou kW'],['t','durée','s ou h']],'2 kW pendant 3 h : E = 6 kWh'],
 ['energie','1 kWh = 3 600 000 J','la conversion des énergies',[['kWh','kilowattheure','énergie'],['J','joule','énergie']],'0,5 kWh = 1 800 000 J'],
 ['ondes','d = v × t','la distance parcourue par un signal',[['d','distance','m'],['v','vitesse du signal','m/s'],['t','durée','s']],'son : 340 m/s × 3 s = 1 020 m'],
 ['ondes','v(son) ≪ c(lumière)','les vitesses à connaître',[['son','dans l’air','≈ 340 m/s'],['lumière','dans le vide','300 000 km/s']],'la lumière est presque 1 million de fois plus rapide'],
 ['ondes','f = 1 ÷ T','la fréquence',[['f','fréquence','Hz'],['T','période','s']],'T = 0,01 s : f = 100 Hz']];
const THN={matiere:'Matière',mouvement:'Mouvement et interactions',energie:'Énergie',ondes:'Signaux'};
const THC={matiere:'var(--matiere)',mouvement:'var(--mouvement)',energie:'var(--energie)',ondes:'var(--ondes)'};
/* une carte de formule, dessinée en SVG */
function carte(f,x,y,w,p=1){const[th,fo,quoi,sy,ex]=f,c=THC[th];let s=R_(x,y,w,56+sy.length*17,'color-mix(in srgb,'+c+' 9%,var(--card))',c,12,2);
 s+=T(x+w/2,y+28,fo,{s:fo.length>22?16:20,b:1,c})+T(x+w/2,y+48,'donne '+quoi,{s:11,c:'var(--mut)'});
 const dx=Math.max(40,9*Math.max(...sy.map(z=>z[0].length))+16);sy.forEach(([a,b,u],i)=>{if(p>.2+i*.15)s+=T(x+16,y+66+i*17,a,{s:13,b:1,a:'start'})+T(x+16+dx,y+66+i*17,b+(u?' ('+u+')':''),{s:12,a:'start'})});return s}
function page(th){const L=F.filter(f=>f[0]===th);return p=>{let s=T(300,26,THN[th],{s:18,b:1,c:THC[th]});const col=L.length>2?2:1,w=col===2?272:420;
 L.forEach((f,i)=>{if(p<i/L.length*.8)return;const cx=col===2?20+(i%2)*288:90,cy=44+Math.floor(i/col)*118;s+=carte(f,cx,cy,w,Math.min(1,(p-i/L.length*.8)*4))});return s}}
const SLIDES=[
 SL('Comment utiliser le formulaire',10,`<p>Toutes les formules de physique-chimie du collège, rangées par thème. Pour chacune : ce qu’elle permet de calculer, la signification de chaque lettre et son <b>unité</b>.</p><p>Au brevet, on t’en redonne parfois une partie dans le sujet, mais il faut savoir <b>choisir</b> la bonne et <b>convertir</b> les unités avant de calculer.</p>`,p=>{let s='';const L=[F[0],F[9]];L.forEach((f,i)=>{if(p>i*.4)s+=carte(f,20+i*288,90,272,1)});return s+(p>.8?T(300,330,'1. la formule · 2. les unités · 3. le calcul · 4. une phrase',{s:15,b:1,c:'var(--acc)'}):'')}),
 SL('Mouvement et interactions',14,`<p>Vitesse, distance, durée, et le poids. Pense à la conversion : <b>× 3,6</b> pour passer des m/s aux km/h.</p>`,page('mouvement')),
 SL('Matière',14,`<p>Masse volumique, volumes, pH. Un objet flotte dans l’eau si sa masse volumique est inférieure à <b>1 g/cm³</b>.</p>`,page('matiere')),
 SL('Énergie et électricité',16,`<p>Énergie cinétique, loi d’Ohm, puissance et énergie électrique. Pour une facture, E en <b>kWh</b> avec P en kW et t en heures.</p>`,page('energie')),
 SL('Signaux',12,`<p>Distance parcourue par un son ou une lumière, vitesses à connaître et fréquence.</p>`,page('ondes'))];
/* « Retrouve la formule » : questions générées à partir du formulaire */
const PK=a=>a[Math.floor(Math.random()*a.length)];
const CALC=F.filter(f=>f[3].length===3);
function question(){const k=Math.random();if(k<.5){const f=PK(CALC),aut=CALC.filter(g=>g[1]!==f[1]&&g[2]!==f[2]).sort(()=>Math.random()-.5).slice(0,2);return{q:'Quelle formule donne '+f[2]+' ?',o:[f[1],aut[0][1],aut[1][1]],a:0,w:f[1]+' ; exemple : '+f[4]+'.'}}
 const f=PK(CALC),[sy,gr,u]=PK(f[3]),autres=['N','J','W','V','A','Ω','m/s','kg','g/cm³','Hz','s','m'].filter(x=>!u.includes(x)).sort(()=>Math.random()-.5).slice(0,2);return{q:'Dans '+f[1]+', quelle est l’unité de '+sy+' ('+gr+') ?',o:[u,...autres],a:0,w:sy+' : '+gr+', en '+u+'.'}}
function tirer(S){const Q=question(),ord=Q.o.map((_,j)=>j).sort(()=>Math.random()-.5);S.q={q:Q.q,o:ord.map(j=>Q.o[j]),a:ord.indexOf(Q.a),w:Q.w};S.rep=null}
const DEF={title:'Retrouve la formule',kick:'Brevet · formules et unités',mission(){return{}},
init(){const S={n:0,ok:0,ans:{}};tirer(S);return S},
missionHTML:M=>`<p><b>Mission :</b> pour chaque question, choisis la bonne formule ou la bonne unité. Vise 8 bonnes réponses.</p>`,objs(){return[]},
draw(S){const Qn=S.q;let s=T(300,40,S.ok+' bonne(s) réponse(s) sur '+S.n,{s:14,b:1,c:'var(--acc)'});const words=Qn.q.split(' ');let line='',ln=0;words.forEach(w=>{if((line+w).length>44){s+=T(300,96+ln*26,line,{s:17,b:1});line='';ln++}line+=w+' '});s+=T(300,96+ln*26,line,{s:17,b:1});
 Qn.o.forEach((o,j)=>{const y=170+j*54,e=S.rep==null?0:(j===Qn.a?1:(j===S.rep?2:0));s+=R_(80,y,440,44,e===1?'color-mix(in srgb,var(--mouvement) 25%,var(--card))':e===2?'color-mix(in srgb,#e0453a 25%,var(--card))':'var(--card)',e===1?'var(--mouvement)':e===2?'#e0453a':'var(--ink)',10,e?3:1.5)+T(300,y+28,String.fromCharCode(65+j)+'.  '+o,{s:16,b:1})});
 if(S.rep!=null)s+=T(300,360,Qn.w,{s:14,b:1,c:S.rep===Qn.a?'var(--mouvement)':'#e0453a'});return s},
tick(){return false},
controls(S){return[{label:'Ta réponse',items:S.q.o.map((o,j)=>({t:String.fromCharCode(65+j),a:'r'+j}))},{label:'Suite',items:[{t:'Question suivante →',a:'next'}]}]},
act(a,S,M,E){if(a==='next'){tirer(S);return true}if(S.rep!=null)return E.say('Passe à la question suivante.');const j=+a.slice(1),ok=j===S.q.a;S.rep=j;S.n++;if(ok)S.ok++;if(S.ok>=8)S.ans.ok=true;return ok?E.say('Juste !'):E.say('Faux : la bonne réponse était '+String.fromCharCode(65+S.q.a)+'.')},
hint(){return 'Regarde l’onglet Cours animé : chaque carte donne la formule et les unités.'},
bilan(S){return{items:[[S.ok>=8,'8 bonnes réponses',S.ok+' / '+S.n]],html:''}},demo:[['f',(S,M,B)=>{for(let k=0;k<3;k++){B.act('r'+S.q.a);B.act('next')}}]]};
CHAPTER({num:'∑',level:'dnb',theme:'energie',themeName:'Brevet · Boîte à outils',title:'Le formulaire du brevet',slides:SLIDES,manip:DEF});window.CHAP.sub='Brevet · Boîte à outils';
}
