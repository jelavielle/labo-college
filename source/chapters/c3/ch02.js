{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 2 · Identifier des ions, acides et métaux */
const TEST=[['Cu²⁺','hydroxyde de sodium','précipité bleu','#2f7ad8'],['Fe²⁺','hydroxyde de sodium','précipité vert','#4f8a3a'],['Fe³⁺','hydroxyde de sodium','précipité rouille','#b0602a'],['Cl⁻','nitrate d’argent','précipité blanc qui noircit à la lumière','#eeeeee'],['H⁺','papier pH','pH inférieur à 7','#d8302a']];
function prec(x,y,col,k){let s=tube(x,y,.6,'color-mix(in srgb,var(--ondes) 22%,transparent)');for(let i=0;i<Math.round(40*k);i++)s+=C_(x-8+rnd(i)*16,y+44+rnd(i,1)*44,2.4,col,'none',0);return s}
function tests(p){let s='';TEST.slice(0,4).forEach((t,i)=>{if(p<i*.2)return;const x=90+i*140;s+=prec(x,100,t[3],ease(seg(p,i*.2,i*.2+.2)))+T(x,235,t[0],{s:16,b:1})+T(x,258,t[2].split(' ').slice(0,2).join(' '),{s:12})});s+=T(300,320,'réactif : hydroxyde de sodium (ions Cu²⁺, Fe²⁺, Fe³⁺) ; nitrate d’argent (ions Cl⁻)',{s:12,c:'var(--mut)'});return s}
function acideMetal(p){const k=ease(seg(p,.1,.9));let s=tube(220,110,.6,'color-mix(in srgb,#d8302a 18%,transparent)')+R_(212,180,16,16,'#7d7f84');for(let i=0;i<Math.round(12*k);i++){const q=(now()*.8+i/12)%1;s+=C_(214+rnd(i)*12,190-q*80,2.5,'#fff','#9ab',1)}
 s+=T(220,250,'acide chlorhydrique + fer',{s:12,b:1});if(p>.5)s+=`<circle cx="420" cy="150" r="30" style="fill:rgba(255,200,80,${.3+.3*Math.sin(now()*20)})"/>`+T(420,215,'« pop » : dihydrogène H₂',{s:13,b:1});
 if(p>.75)s+=T(300,330,'L’acide réagit avec le fer : il se forme du dihydrogène et des ions Fe²⁺.',{s:13,b:1});return s}
function solion(p){let s=beaker(200,120,200,200,.7,'color-mix(in srgb,var(--ondes) 22%,transparent)');for(let i=0;i<8;i++){s+=T(222+rnd(i)*150,200+rnd(i,1)*100,'Na⁺',{s:12,b:1,c:'var(--matiere)'})+T(222+rnd(i,2)*150,200+rnd(i,3)*100,'Cl⁻',{s:12,b:1,c:'var(--ondes)'})}
 s+=T(300,360,'eau salée : autant de charges + que de charges − (solution neutre)',{s:13,b:1});return s}
const SLIDES=[SL('Solutions ioniques',10,`<p>Une solution ionique contient des ions positifs et négatifs. Elle est électriquement neutre. Ex. : l’eau salée contient des ions sodium Na⁺ et chlorure Cl⁻.</p>`,solion),
 SL('Tests d’identification',13,`<p>On identifie certains ions par un <b>précipité</b> coloré :</p><ul><li>hydroxyde de sodium : bleu → Cu²⁺ ; vert → Fe²⁺ ; rouille → Fe³⁺ ;</li><li>nitrate d’argent : blanc qui noircit à la lumière → Cl⁻.</li></ul><p>Une solution acide contient des ions H⁺ (pH &lt; 7).</p>`,tests),
 SL('Acide et métal',11,`<p>Une solution acide réagit avec certains métaux (fer, zinc, aluminium). Il se forme du <b>dihydrogène</b>, qui détonne à l’approche d’une flamme (« pop »), et des ions métalliques.</p>`,acideMetal)];
const EXO={vars:()=>({t:PICK([0,1,2,3])}),stages:[
 QC('Interpréter un test',v=>`<p>On ajoute le réactif dans une solution : on observe un <b>${TEST[v.t][2]}</b>${v.t<3?' avec l’hydroxyde de sodium':' avec le nitrate d’argent'}.</p>`,'La solution contient l’ion :',['Cu²⁺','Fe²⁺','Fe³⁺','Cl⁻'],v=>v.t,{},(p,c,v)=>prec(300,100,TEST[v.t][3],1)),
 QC('Choisir le réactif',`<p>On veut savoir si l’eau du robinet contient des ions chlorure.</p>`,'On utilise :',['le nitrate d’argent','l’hydroxyde de sodium','l’eau de chaux'],0,{},QMARK),
 QC('Le gaz formé',`<p>On met du zinc dans de l’acide chlorhydrique : des bulles se forment. Une allumette approchée produit une petite détonation.</p>`,'Le gaz est :',['du dihydrogène','du dioxygène','du dioxyde de carbone'],0,{},()=>acideMetal(1)),
 QE(['Identifier les ions Cu²⁺, Fe²⁺, Fe³⁺, Cl⁻ et H⁺.','Décrire la réaction d’un acide avec un métal.'],'Dans <b>Manipuler</b>, identifie les ions de solutions inconnues.',()=>tests(1))]};
const SOLN=[['sulfate de cuivre',[0]],['chlorure de cuivre',[0,3]],['sulfate de fer II',[1]],['chlorure de fer III',[2,3]],['eau salée',[3]],['chlorure de fer II',[1,3]]];
const DEF={title:'Identifier les ions d’une solution',kick:'Paillasse virtuelle · tests aux réactifs',
mission(){return{s:PICK([0,1,2,3,4,5])}},init(){return{tst:{},sel:{},ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> le flacon a perdu son étiquette. Fais les tests nécessaires, puis coche les ions présents et valide.</p>`,objs(){return[]},
draw(S,M){const io=SOLN[M.s][1];let s=tube(110,100,.6,'color-mix(in srgb,var(--ondes) 22%,transparent)')+T(110,232,'flacon ?',{s:12,b:1});
 const R=[['soude','hydroxyde de sodium',[0,1,2]],['nitrate','nitrate d’argent',[3]]];R.forEach(([k,n,ids],j)=>{const x=280+j*170;if(S.tst[k]){const hit=io.find(i=>ids.includes(i));s+=prec(x,100,hit!=null?TEST[hit][3]:'transparent',hit!=null?1:0)+T(x,232,n,{s:11,b:1})+T(x,252,hit!=null?TEST[hit][2]:'aucun précipité',{s:11})}else s+=T(x,150,n,{s:11,b:1,c:'var(--mut)'})+T(x,170,'pas encore testé',{s:11,c:'var(--mut)'})});
 s+=T(300,320,'ions cochés : '+(Object.keys(S.sel).filter(k=>S.sel[k]).map(k=>TEST[k][0]).join(', ')||'aucun'),{s:14,b:1});return s},
tick(){return false},controls(){return[{label:'Tests',items:[{t:'Ajouter de l’hydroxyde de sodium',a:'soude'},{t:'Ajouter du nitrate d’argent',a:'nitrate'}]},{label:'Ions présents',items:[0,1,2,3].map(i=>({t:TEST[i][0],a:'i'+i}))},{label:'Conclure',items:[{t:'Valider',a:'go'}]}]},
act(a,S,M,E){if(a==='soude'||a==='nitrate'){S.tst[a]=1;return true}if(a[0]==='i'){const i=+a[1];S.sel[i]=!S.sel[i];return true}
 if(!S.tst.soude||!S.tst.nitrate)return E.say('Fais les deux tests avant de conclure.');const io=SOLN[M.s][1],got=[0,1,2,3].filter(i=>S.sel[i]);S.ans.ok=got.join()===io.slice().sort().join();
 return S.ans.ok?E.ok('Exact : c’est une solution de '+SOLN[M.s][0]+'.'):E.err('Relis les observations : chaque précipité révèle un ion.','i')},
hint(){return 'Précipité bleu : Cu²⁺ ; vert : Fe²⁺ ; rouille : Fe³⁺ ; blanc avec le nitrate d’argent : Cl⁻.'},
bilan(S){return{items:[[!!(S.tst.soude&&S.tst.nitrate),'Deux tests réalisés'],[!!S.ans.ok,'Ions identifiés']],html:''}},demo:[['a','soude'],['a','nitrate'],['f',(S,M,B)=>{SOLN[M.s][1].forEach(i=>B.act('i'+i));B.act('go')}]]};
CHAPTER({num:2,level:'c3',theme:'matiere',themeName:'3e · '+TN.matiere,title:'Identifier des ions, acides et métaux',slides:SLIDES,exo:EXO,manip:DEF});
}
