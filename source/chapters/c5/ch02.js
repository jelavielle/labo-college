{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 2 · Corps purs et mélanges */
function modele(p){let s='';const t=now();
 s+=R_(40,70,160,180)+T(120,280,'corps pur',{s:15,b:1});for(let k=0;k<12;k++)s+=mol(60+(k%4)*38+Math.sin(t+k)*3,100+Math.floor(k/4)*50+Math.cos(t*1.3+k)*3,M.H2O,.9);
 if(p>.35){s+=R_(220,70,160,180)+T(300,280,'mélange homogène',{s:15,b:1});for(let k=0;k<12;k++){const x=240+(k%4)*38+Math.sin(t+k)*3,y=100+Math.floor(k/4)*50;s+=k%3===1?C_(x,y,9,'#a86ad8')+T(x,y+4,'+',{s:10,b:1,c:'#fff'}):mol(x,y,M.H2O,.9)}}
 if(p>.65){s+=R_(400,70,160,180)+T(480,280,'mélange hétérogène',{s:15,b:1});s+=`<rect x="402" y="72" width="156" height="60" style="fill:rgba(240,200,80,.5)"/>`;for(let k=0;k<6;k++)s+=mol(420+(k%3)*50,170+Math.floor(k/3)*40,M.H2O,.9)}
 if(p>.9)s+=T(300,340,'Un corps pur : une seule sorte de particules. Un mélange : plusieurs.',{s:14,b:1});return s}
function etiquette(p){let s=R_(160,40,280,300,'#fdfbf4');s+=T(300,80,'Eau minérale naturelle',{s:18,b:1})+T(300,104,'composition moyenne en mg/L',{s:13,c:'var(--mut)'});
 const L=[['Calcium Ca²⁺','78'],['Magnésium Mg²⁺','24'],['Sodium Na⁺','5'],['Hydrogénocarbonates','357'],['Sulfates','10'],['Nitrates','3,8']];L.forEach(([a,b],i)=>{if(p>i*.12){s+=T(190,145+i*30,a,{s:14,a:'start'})+T(410,145+i*30,b,{s:14,b:1,a:'end'})}});
 if(p>.8)s+=bubble(150,350,300,'l’eau minérale est un mélange');return s}
function sulfate(p){let s='';const k=ease(seg(p,.25,.6));s+=R_(150,250,300,14,'#ccc')+T(300,300,'sulfate de cuivre anhydre',{s:14,b:1});
 s+=`<ellipse cx="300" cy="245" rx="70" ry="10" style="fill:rgb(${Math.round(240-200*k)},${Math.round(240-110*k)},${Math.round(240-10*k)});stroke:var(--ink)"/>`;
 if(p<.6){const y=lerp(80,235,ease(seg(p,0,.3)));s+=`<path d="M300 ${y-14} q-8 10 0 14 q8 -4 0 -14" style="fill:var(--ondes)"/>`}
 s+=R_(270,40,60,40,'rgba(220,240,255,.6)');if(p>.7)s+=T(300,350,'Blanc → bleu : il y a de l’eau. Ce test ne dit pas si l’eau est pure !',{s:14,b:1});return s}
function evap(p){let s=flame(300,320)+R_(230,250,140,10,'#888');const k=ease(seg(p,.1,.8));s+=P_('M240 250 Q300 300 360 250','rgba(220,220,220,.4)','var(--ink)',2.5);
 if(k<1)s+=P_(`M${245+k*20} 254 Q300 ${290-k*30} ${355-k*20} 254`,'color-mix(in srgb,var(--ondes) 35%,transparent)','none',0);
 if(k>.85)for(let i=0;i<8;i++)s+=C_(275+i*7,264+Math.sin(i)*3,2.5,'#fff','#bbb',1);for(let i=0;i<4;i++){const q=(now()*.5+i/4)%1;s+=P_(`M${280+i*12} ${240-q*60} q6 -8 0 -16`,'none',`rgba(150,150,150,${(1-q)*(1-k)})`,2)}
 if(p>.85)s+=T(300,380,'Un résidu solide après évaporation : le liquide était un mélange.',{s:14,b:1});return s}
const SLIDES=[SL('Corps pur ou mélange ?',10,`<p>Un <b>corps pur</b> est constitué d’une seule espèce chimique (une seule sorte de particules) : eau distillée, sel, sucre…</p><p>Un <b>mélange</b> contient plusieurs espèces chimiques : eau du robinet, air, jus d’orange…</p>`,modele),
 SL('Homogène ou hétérogène ?',8,`<ul><li>Dans un mélange <b>homogène</b>, on ne distingue pas les constituants à l’œil nu (eau salée, eau minérale, air).</li><li>Dans un mélange <b>hétérogène</b>, on distingue au moins deux constituants (eau et huile, jus avec pulpe, eau boueuse).</li></ul>`,modele),
 SL('L’eau minérale',9,`<p>L’étiquette d’une eau minérale indique les espèces dissoutes, en milligrammes par litre (mg/L). L’eau minérale est donc un <b>mélange homogène</b>.</p>`,etiquette),
 SL('Tester la présence d’eau',9,`<p>Le <b>sulfate de cuivre anhydre</b>, blanc, devient <b>bleu</b> au contact de l’eau. Ce test montre la présence d’eau… mais pas qu’elle est pure.</p>`,sulfate),
 SL('L’évaporation révèle un mélange',9,`<p>Après évaporation complète d’une eau minérale ou salée, il reste un <b>résidu solide</b> : les espèces qui étaient dissoutes. L’eau distillée, corps pur, ne laisse aucun résidu.</p>`,evap)];
const OBJ=[['l’eau distillée','corps pur',0],['l’air','mélange homogène',1],['l’eau et l’huile','mélange hétérogène',2],['le sel de cuisine','corps pur',0],['l’eau salée','mélange homogène',1],['un jus d’orange avec pulpe','mélange hétérogène',2]];
const EXO={vars:()=>({o:PICK([0,1,2,3,4,5]),ca:PICK([45,78,120,240,486]),v:PICK([25,33,50,75,150])}),stages:[
 QC('Classer',v=>`<p>On considère ${OBJ[v.o][0]}.</p>`,'Il s’agit :',['d’un corps pur','d’un mélange homogène','d’un mélange hétérogène'],v=>OBJ[v.o][2],{},()=>modele(1),['Une seule espèce chimique : corps pur. Plusieurs constituants visibles : hétérogène.']),
 QN('Lire une étiquette',v=>`<p>Une eau minérale contient ${v.ca} mg de calcium par litre.</p>`,v=>`Quelle masse de calcium boit-on avec une bouteille de ${v.v} cL ?`,'mg',v=>v.ca*v.v/100,.02,['1 L = 100 cL.','Masse = concentration × volume, avec le volume en litres.'],etiquette),
 QC('Le test au sulfate de cuivre',`<p>Une goutte d’un liquide incolore fait bleuir le sulfate de cuivre anhydre.</p>`,'On peut conclure :',['le liquide contient de l’eau','le liquide est de l’eau pure'],0,{1:'Le test montre la présence d’eau, mais une eau salée le fait aussi bleuir.'},()=>sulfate(1)),
 QC('Après évaporation',`<p>Après évaporation complète d’un liquide, il ne reste rien dans la coupelle.</p>`,'Ce liquide était probablement :',['un corps pur','un mélange'],0,{1:'Un mélange d’eau et de solides dissous laisse un résidu.'},()=>evap(1)),
 QE(['Distinguer corps pur et mélange.','Distinguer mélange homogène et hétérogène.','Lire une étiquette d’eau minérale.','Utiliser le test au sulfate de cuivre anhydre.'],'Dans <b>Manipuler</b>, retrouve le flacon d’eau distillée.',()=>modele(1))]};
const FL=['eau distillée','eau minérale','eau salée','alcool (éthanol)'];
const DEF={title:'Retrouver le flacon d’eau distillée',kick:'Paillasse virtuelle · tests et évaporation',
mission(){const o=[0,1,2,3].sort(()=>Math.random()-.5);return{o}},init(){return{sel:0,tests:{},ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> quatre flacons incolores, A à D, ont perdu leur étiquette. Un seul contient de l’<b>eau distillée</b>. Utilise le test au sulfate de cuivre anhydre et l’évaporation pour le retrouver.</p>`,objs(){return[]},
draw(S,M){let s='';for(let i=0;i<4;i++){const x=90+i*130,on=S.sel===i;s+=R_(x-30,110,60,110,on?'color-mix(in srgb,var(--acc) 15%,var(--card))':'rgba(230,240,250,.6)',on?'var(--acc)':'var(--ink)',10,on?3:2)+T(x,250,'ABCD'[i],{s:20,b:1});
  const r=S.tests[i]||{};if(r.cu!=null)s+=`<ellipse cx="${x}" cy="285" rx="28" ry="7" style="fill:${r.cu?'#3a7fd8':'#eee'};stroke:var(--ink)"/>`+T(x,308,r.cu?'bleu':'blanc',{s:12});if(r.ev!=null)s+=T(x,330,r.ev?'résidu':'aucun résidu',{s:12,b:1,c:r.ev?'var(--matiere)':'var(--mouvement)'})}
 return s+T(300,370,'Clique sur un flacon dans les commandes, puis teste-le.',{s:13,c:'var(--mut)'})},
tick(){return true},
controls(S,M){return[{label:'Flacon',items:[0,1,2,3].map(i=>({t:'ABCD'[i],a:'s'+i}))},{label:'Tests',items:[{t:'Sulfate de cuivre',a:'cu'},{t:'Évaporer',a:'ev'}]},{label:'L’eau distillée est dans',items:[0,1,2,3].map(i=>({t:'le flacon '+'ABCD'[i],a:'r'+i}))}]},
act(a,S,M,E){if(a[0]==='s'){S.sel=+a[1];return true}const f=M.o[S.sel];S.tests[S.sel]=S.tests[S.sel]||{};
 if(a==='cu'){S.tests[S.sel].cu=f!==3;return E.say('Flacon '+'ABCD'[S.sel]+' : le sulfate de cuivre '+(f!==3?'bleuit : il y a de l’eau.':'reste blanc : pas d’eau.'))}
 if(a==='ev'){S.tests[S.sel].ev=f===1||f===2;return E.say('Flacon '+'ABCD'[S.sel]+' : '+(f===1||f===2?'il reste un résidu solide.':'il ne reste rien.'))}
 if(a[0]==='r'){const i=+a[1];if(Object.keys(S.tests).length<2)return E.say('Fais d’abord des tests.');S.ans.ok=M.o[i]===0;return S.ans.ok?E.ok('Bravo : le flacon '+'ABCD'[i]+' fait bleuir le sulfate de cuivre et ne laisse aucun résidu.'):E.err('Il faut deux conditions : de l’eau (sulfate bleu) et aucun résidu.','r')}},
hint(S,M){return 'L’eau distillée bleuit le sulfate de cuivre et ne laisse pas de résidu. L’alcool s’évapore sans résidu mais ne bleuit pas le sulfate.'},
bilan(S,M){return{items:[[Object.keys(S.tests).length>=3,'Plusieurs flacons testés'],[!!S.ans.ok,'Eau distillée retrouvée','flacon '+'ABCD'[M.o.indexOf(0)]]],html:'<p class="small">Corps pur : une seule espèce chimique, aucun résidu à l’évaporation.</p>'}},
demo:[['f',(S,M,B)=>{for(let i=0;i<4;i++){B.act('s'+i);B.act('cu');B.act('ev')}B.act('r'+M.o.indexOf(0))}]]};
CHAPTER({num:2,level:'college5',theme:'matiere',themeName:'5e · '+TN.matiere,title:'Corps purs et mélanges',slides:SLIDES,exo:EXO,manip:DEF});
}
