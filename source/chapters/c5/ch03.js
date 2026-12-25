{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 3 · Dissolution et solubilité */
function dissout(p){let s=beaker(200,120,200,200,.7);const k=ease(seg(p,.15,.85)),t=now();
 for(let i=0;i<16;i++){const x0=290+(i%4)*8,y0=200+Math.floor(i/4)*8,a=i*2.4;const x=lerp(x0,215+rnd(i)*170,k)+Math.sin(t+a)*3*k,y=lerp(y0,190+rnd(i,1)*120,k);s+=C_(x,y,4,'#fff','#999',1)}
 if(k<.3)s+=R_(282,192,36,36,'rgba(255,255,255,.9)','#999',3,1.5);s+=T(300,360,k>.9?'le sucre a disparu à l’œil : il est dissous':'du sucre dans l’eau',{s:15,b:1});
 if(p>.6)s+=T(470,170,'soluté : le sucre',{s:13,b:1,a:'start'})+T(470,200,'solvant : l’eau',{s:13,b:1,a:'start'})+T(470,230,'solution : eau sucrée',{s:13,b:1,a:'start'});return s}
function masse(p){let s=R_(170,290,260,22,'#555')+R_(250,262,100,28,'#111');const k=ease(seg(p,.3,.7));s+=T(300,283,fr(250+20,1)+' g',{s:15,b:1,c:'#7fffb0'});
 s+=beaker(240,150,120,110,.6);if(k<1)s+=R_(285,110-k*20,30,30*(1-k)+1,'#fff','#999',3,1.5);if(p>.75)s+=T(300,350,'250 g d’eau + 20 g de sel = 270 g de solution : la masse se conserve.',{s:14,b:1});return s}
function sature(p){let s=beaker(200,120,200,200,.7);const n=Math.floor(ease(seg(p,0,.9))*14);s+=T(300,90,'on ajoute du sel, cuillère après cuillère',{s:14,b:1});
 if(n>8){const hh=(n-8)*5;s+=P_(`M204 318 Q300 ${318-hh*1.6} 396 318 Z`,'#e9e6df','#8a8578',1.5)}s+=T(300,360,n>8?'le sel ne se dissout plus : la solution est saturée':n+' g dissous',{s:15,b:1,c:n>8?'var(--matiere)':'var(--ink)'});
 if(p>.9)s+=T(300,385,'Solubilité du sel dans l’eau : environ 360 g par litre à 20 °C.',{s:13,c:'var(--mut)'});return s}
function miscible(p){let s=tube(200,120,.7,'rgba(240,200,80,.6)')+tube(400,120,.7,'rgba(150,200,255,.5)');s+=`<rect x="189" y="${210-56+28}" width="22" height="28" style="fill:rgba(150,200,255,.6)"/>`;
 s+=T(200,250,'eau + huile',{s:14,b:1})+T(200,272,'non miscibles : 2 phases',{s:13,c:'var(--mut)'})+T(400,250,'eau + sirop',{s:14,b:1})+T(400,272,'miscibles : 1 phase',{s:13,c:'var(--mut)'});
 if(p>.6)s+=T(300,340,'Le liquide le moins dense (l’huile) flotte au-dessus.',{s:14,b:1});return s}
const SLIDES=[SL('La dissolution',10,`<p>Quand on met du sucre dans l’eau, il « disparaît » : il se <b>dissout</b>. On obtient une <b>solution</b>.</p><ul><li>le <b>soluté</b> est l’espèce dissoute (le sucre) ;</li><li>le <b>solvant</b> est le liquide qui dissout (l’eau).</li></ul><p>Le sucre n’a pas disparu : ses particules se sont dispersées entre celles de l’eau.</p>`,dissout),
 SL('La masse se conserve',9,`<p>Lors d’une dissolution, la <b>masse totale se conserve</b> : m(solution) = m(solvant) + m(soluté).</p>`,masse),
 SL('La solubilité',10,`<p>On ne peut pas dissoudre une quantité infinie de soluté : au-delà d’une certaine masse, la solution est <b>saturée</b> et le solide reste au fond.</p><p>La <b>solubilité</b> est la masse maximale de soluté qu’on peut dissoudre dans un litre de solvant (en g/L), à une température donnée.</p>`,sature),
 SL('Liquides miscibles ou non',9,`<p>Deux liquides sont <b>miscibles</b> s’ils forment un mélange homogène (eau et sirop) ; <b>non miscibles</b> s’ils forment deux phases (eau et huile).</p>`,miscible)];
const EXO={vars:()=>({me:PICK([100,150,200,250,300]),ms:PICK([5,10,15,20,30]),V:PICK([.25,.5,1,2]),sol:PICK([360,2000,180])}),stages:[
 QC('Vocabulaire',`<p>On prépare un sirop en dissolvant du sucre dans l’eau.</p>`,'Le sucre est :',['le soluté','le solvant','la solution'],0,{1:'Le solvant est le liquide qui dissout : l’eau.',2:'La solution est le mélange obtenu : le sirop.'},()=>dissout(.55)),
 QN('Masse de la solution',v=>`<p>On dissout ${v.ms} g de sel dans ${v.me} g d’eau.</p>`,'Masse de la solution ?','g',v=>v.me+v.ms,.001,['La masse se conserve : on additionne.'],masse),
 QN('Utiliser la solubilité',v=>`<p>La solubilité d’un soluté est ${v.sol} g/L.</p>`,v=>`Masse maximale dissoute dans ${fr(v.V,2)} L ?`,'g',v=>v.sol*v.V,.01,['Masse = solubilité × volume.'],sature),
 QC('Miscibilité',`<p>On verse de l’huile dans de l’eau et on agite. Après quelques minutes, on observe deux couches.</p>`,'L’eau et l’huile sont :',['non miscibles','miscibles'],0,{1:'Miscibles : un seul liquide homogène.'},()=>miscible(1)),
 QE(['Utiliser les mots soluté, solvant, solution.','Dire que la masse se conserve lors d’une dissolution.','Utiliser la solubilité et reconnaître une solution saturée.','Distinguer liquides miscibles et non miscibles.'],'Dans <b>Manipuler</b>, mesure toi-même une solubilité.',()=>sature(1))]};
const SOLU=[['sel',360],['sucre',2000],['bicarbonate',96],['sulfate de cuivre',320]];
const DEF={title:'Mesurer la solubilité d’un solide',kick:'Paillasse virtuelle · balance et spatule',
mission(){const i=PICK([0,2,3]);return{i,s:SOLU[i][1]}},init(){return{m:0,ans:{},stir:0}},
missionHTML:M=>`<p><b>Mission :</b> dans <b>100 mL d’eau</b>, ajoute du ${SOLU[M.i][0]} par petites quantités en agitant, jusqu’à ce qu’il ne se dissolve plus. Déduis-en sa <b>solubilité en g/L</b>.</p>`,objs(){return[]},
draw(S,M){const max=M.s/10,dis=Math.min(S.m,max),rest=Math.max(0,S.m-max);let s=beaker(220,140,160,180,.62);
 for(let i=0;i<Math.min(60,dis*1.5);i++)s+=C_(232+rnd(i)*136,214+rnd(i,1)*100+Math.sin(now()*2+i)*2,1.6,'rgba(255,255,255,.8)','none',0);const hh=Math.min(40,rest*1.2);if(rest>0)s+=P_(`M224 318 Q300 ${318-hh*1.6} 376 318 Z`,'#e9e6df','#8a8578',1.5);for(let i=0;i<Math.min(40,rest*2);i++)s+=C_(240+rnd(i,3)*120,316-rnd(i,4)*hh*.7,2.2,'#fff','#8a8578',1);
 s+=lcd(420,150,140,'ajouté : '+fr(S.m,1)+' g')+T(490,215,rest>0?'il reste du solide au fond':'tout est dissous',{s:13,b:1,c:rest>0?'var(--matiere)':'var(--mouvement)'});return s},
tick(){return true},controls(S,M){return[{label:'Ajouter',items:[{t:'+ 0,5 g',a:'a05'},{t:'+ 2 g',a:'a2'},{t:'+ 5 g',a:'a5'}]},{label:'Recommencer',items:[{t:'Vider le bécher',a:'vide'}]},{label:'Solubilité',items:[...new Set([M.s,96,320,360,2000])].sort((a,b)=>a-b).map(x=>({t:x+' g/L',a:'s'+x}))}]},
act(a,S,M,E){if(a==='vide'){S.m=0;return true}if(a[0]==='a'){S.m+={a05:.5,a2:2,a5:5}[a];return E.say(S.m>M.s/10?'Une partie du solide ne se dissout plus.':'Le solide se dissout complètement.')}
 if(a[0]==='s'){if(S.m<=M.s/10)return E.say('La solution n’est pas encore saturée : continue d’ajouter.');S.ans.ok=+a.slice(1)===M.s;return S.ans.ok?E.ok('Exact : environ '+fr(M.s/10,1)+' g dans 100 mL, soit '+M.s+' g/L.'):E.err('Masse dissoute au maximum dans 100 mL, × 10 pour 1 L.','s')}},
hint(S,M){return 'Note la masse au moment où le solide commence à rester au fond, puis multiplie par 10 (100 mL → 1 L).'},
bilan(S,M){return{items:[[S.m>M.s/10,'Solution saturée obtenue'],[!!S.ans.ok,'Solubilité trouvée',M.s+' g/L']],html:''}},
demo:[['f',(S,M,B)=>{S.m=M.s/10+1;B.act('s'+M.s)}]]};
CHAPTER({num:3,level:'college5',theme:'matiere',themeName:'5e · '+TN.matiere,title:'Dissolution et solubilité',slides:SLIDES,exo:EXO,manip:DEF});
}
