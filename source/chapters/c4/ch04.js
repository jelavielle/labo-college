{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 4 · Acides, bases et pH */
const PHC=['#c0182b','#d8302a','#e8582a','#f08a2a','#f2b52a','#e5d23a','#a8c83a','#5fae3e','#2f9a6a','#2a8aa0','#2a6fb8','#3a55b8','#4a3aa8','#5a2a98','#4a1a7a'];
function echelle(p,mark){let s='';for(let i=0;i<=14;i++)s+=R_(40+i*37,150,37,44,PHC[i],'none',0)+T(58+i*37,215,i,{s:12,b:1});s+=R_(40,150,555,44,'none','var(--ink)',4);
 s+=T(130,250,'acide',{s:15,b:1,c:PHC[1]})+T(318,250,'neutre (7)',{s:15,b:1})+T(500,250,'basique',{s:15,b:1,c:PHC[12]});if(mark!=null)s+=P_(`M${58+mark*37} 140 l-8 -14 l16 0 Z`,'var(--ink)');return s}
function dilu(p){let s='';const ph=[2,3,4,5];ph.forEach((v,i)=>{if(p<i*.2)return;const x=100+i*130;s+=beaker(x-40,180,80,110,.6,`color-mix(in srgb,${PHC[v]} ${60-i*14}%,transparent)`)+T(x,320,'pH '+v,{s:14,b:1})+(i?arrow(x-88,240,x-46,240,'var(--mut)'):'')});
 s+=T(300,130,'en diluant un acide, son pH augmente et se rapproche de 7',{s:14,b:1});return s}
function danger(p){let s=`<polygon points="300,90 380,230 220,230" style="fill:#fff;stroke:#c0182b;stroke-width:6"/>`+T(300,200,'!',{s:60,b:1});s+=T(300,280,'acides et bases concentrés sont corrosifs',{s:15,b:1})+T(300,310,'lunettes, gants, blouse ; on verse l’acide dans l’eau',{s:13,c:'var(--mut)'});return s}
const SLIDES=[SL('L’échelle de pH',10,`<p>Le <b>pH</b> est un nombre entre 0 et 14 :</p><ul><li>pH &lt; 7 : solution <b>acide</b> ;</li><li>pH = 7 : solution <b>neutre</b> ;</li><li>pH &gt; 7 : solution <b>basique</b>.</li></ul>`,p=>echelle(p)),
 SL('Mesurer un pH',9,`<p>On dépose une goutte de solution sur du <b>papier pH</b> et on compare sa couleur à l’échelle de teintes. Un pH-mètre donne une mesure plus précise.</p>`,p=>{const k=ease(seg(p,.2,.6));return tube(140,40,.6,'rgba(255,240,200,.6)')+T(140,160,'vinaigre',{s:12,b:1})+R_(300,40,24,110,k>.5?PHC[3]:'#e9d9a8','var(--ink)',3)+T(380,100,k>.5?'pH ≈ 3 : acide':'on dépose une goutte',{s:14,b:1,a:'start'})+`<g transform="translate(0,110)">${echelle(1,k>.5?3:null)}</g>`}),
 SL('Diluer',9,`<p>Diluer une solution acide (ajouter de l’eau) fait augmenter son pH, qui se rapproche de 7. Diluer une base fait diminuer son pH vers 7.</p>`,dilu),
 SL('Sécurité',8,`<p>Les solutions acides ou basiques concentrées sont <b>corrosives</b> : on porte lunettes, gants et blouse. Pour diluer, on verse toujours l’acide dans l’eau, jamais l’inverse.</p>`,danger)];
const SOL=[['vinaigre',3],['jus de citron',2],['eau pure',7],['eau savonneuse',10],['soda',3],['eau de Javel',12],['lait',6.5],['déboucheur',14],['eau salée',7],['bicarbonate dissous',8.5]];
const cls=ph=>ph<6.8?0:ph>7.2?2:1;
const EXO={vars:()=>({s:PICK([0,1,2,3,5,7]),ph:PICK([1,4,7,9,13])}),stages:[
 QC('Acide, neutre ou basique ?',v=>`<p>Une solution a un pH de <b>${v.ph}</b>.</p>`,'Elle est :',['acide','neutre','basique'],v=>cls(v.ph),{},(p,c,v)=>`<g transform="translate(0,20)">${echelle(1)}</g>`),
 QC('Une solution de la maison',v=>`<p>Le papier pH donne ${SOL[v.s][1]} pour ${SOL[v.s][0]}.</p>`,'Cette solution est :',['acide','neutre','basique'],v=>cls(SOL[v.s][1]),{},(p,c,v)=>`<g transform="translate(0,20)">${echelle(1,Math.round(SOL[v.s][1]))}</g>`),
 QC('Dilution',`<p>On dilue dix fois une solution de pH 3.</p>`,'Son nouveau pH peut valoir :',['4','2','3','10'],0,{},dilu),
 QE(['Utiliser l’échelle de pH.','Mesurer un pH avec du papier pH.','Prévoir l’effet d’une dilution.','Respecter les règles de sécurité.'],'Dans <b>Manipuler</b>, teste des solutions de la maison.',()=>echelle(1))]};
const DEF={title:'Tester des solutions de la maison',kick:'Paillasse virtuelle · papier pH',
mission(){return{idx:[0,1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5).slice(0,6)}},init(){return{tested:{},sel:null,cl:{},err:0,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> teste chaque flacon avec le papier pH, puis classe-le : <b>acide, neutre ou basique</b>.</p>`,objs(){return[]},
draw(S,M){let s='';M.idx.forEach((i,k)=>{const x=60+k*96,ph=SOL[i][1];s+=tube(x,60,.6,'color-mix(in srgb,var(--ondes) 25%,transparent)')+T(x,182,SOL[i][0].split(' ')[0],{s:11,b:1})+T(x,198,SOL[i][0].split(' ').slice(1).join(' '),{s:10});
  if(S.tested[i])s+=R_(x-10,208,20,40,PHC[Math.round(ph)],'var(--ink)',3)+T(x,266,'pH '+fr(ph,ph%1?1:0),{s:11,b:1});if(S.cl[i]!=null)s+=T(x,290,['acide','neutre','basique'][S.cl[i]],{s:11,b:1,c:'var(--mouvement)'});if(S.sel===i)s+=R_(x-22,52,44,112,'none','var(--acc)',8,3)});
 return s+`<g transform="translate(60,190) scale(.8)">${echelle(1)}</g>`},
tick(){return false},controls(S,M){return[{label:'Flacon',items:M.idx.map(i=>({t:SOL[i][0],a:'s'+i}))},{label:'Action',items:[{t:'Tester au papier pH',a:'test'},{t:'Acide',a:'c0'},{t:'Neutre',a:'c1'},{t:'Basique',a:'c2'}]}]},
act(a,S,M,E){if(a[0]==='s'){S.sel=+a.slice(1);return E.say('Flacon choisi : '+SOL[S.sel][0]+'.')}if(S.sel==null)return E.say('Choisis d’abord un flacon.');
 if(a==='test'){S.tested[S.sel]=1;return E.say('Le papier indique pH '+fr(SOL[S.sel][1],SOL[S.sel][1]%1?1:0)+'.')}
 if(a[0]==='c'){if(!S.tested[S.sel])return E.say('Teste d’abord ce flacon.');const c=+a[1];if(c!==cls(SOL[S.sel][1])){S.err++;return E.err('Compare le pH à 7.','c')}S.cl[S.sel]=c;if(M.idx.every(i=>S.cl[i]!=null)){S.ans.ok=true;return E.ok('Bravo : tous les flacons sont classés.')}return E.say('Bien classé.')}},
hint(){return 'pH inférieur à 7 : acide ; égal à 7 : neutre ; supérieur à 7 : basique.'},
bilan(S){return{items:[[!!S.ans.ok,'Tous les flacons classés'],[S.err===0,'Sans erreur']],html:''}},demo:[['f',(S,M,B)=>{M.idx.forEach(i=>{B.act('s'+i);B.act('test');B.act('c'+cls(SOL[i][1]))})}]]};
CHAPTER({num:4,level:'college4',theme:'matiere',themeName:'4e · '+TN.matiere,title:'Acides, bases et pH',slides:SLIDES,exo:EXO,manip:DEF});
}
