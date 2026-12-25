{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 4 · Séparer les constituants d’un mélange */
const muddy='rgba(150,110,60,.55)',clear='color-mix(in srgb,var(--ondes) 28%,transparent)';
function decant(p){let s='';const k=ease(seg(p,.1,.8));s+=beaker(220,110,160,210,.75,`rgba(150,110,60,${.55*(1-k)+.08})`);
 s+=`<rect x="222" y="${318-26*k}" width="156" height="${26*k}" style="fill:rgba(110,80,40,.9)"/>`;for(let i=0;i<30*(1-k);i++)s+=C_(232+((i*31)%136),180+((i*47)%120)+k*40,2.5,'#7a5a32','none',0);
 s+=T(300,360,k>.9?'les particules solides sont tombées au fond':'eau boueuse au repos',{s:15,b:1});return s}
function filtre(p){let s='';s+=P_('M220 110 L380 110 L300 210 Z','rgba(250,250,245,.9)','var(--ink)',2.5)+L_(300,210,300,240,'var(--ink)',3);s+=beaker(240,250,120,100,.0);
 const k=ease(seg(p,.1,.9));s+=`<rect x="242" y="${348-60*k}" width="116" height="${60*k}" style="fill:${clear}"/>`;s+=P_('M240 112 L360 112 L300 180 Z',muddy,'none',0);
 for(let i=0;i<4;i++){const q=(now()*1.5+i/4)%1;s+=C_(300,214+q*40,3,'var(--ondes)','none',0)}s+=T(450,150,'résidu (reste dans le filtre)',{s:13,b:1,a:'start'})+T(450,300,'filtrat (limpide)',{s:13,b:1,a:'start'});return s}
function distil(p){let s='';s+=flame(150,330)+C_(150,260,46,'rgba(230,240,250,.6)')+`<path d="M108 270 A46 46 0 0 0 192 270 Z" style="fill:${clear}"/>`+L_(150,214,150,170,'var(--ink)',3)+L_(150,170,420,250,'var(--ink)',8)+L_(150,170,420,250,'#e8f4fb',4);
 s+=R_(140,140,20,30,'#ddd')+T(150,130,'thermomètre',{s:12,b:1});s+=beaker(420,260,80,80,ease(seg(p,.2,.95))*.6);for(let i=0;i<5;i++){const q=(now()*.6+i/5)%1;s+=C_(lerp(155,415,q),lerp(172,252,q),3,'rgba(120,170,220,.7)','none',0)}
 for(let i=0;i<4;i++){const q=(now()*.8+i/4)%1;s+=C_(130+i*14,300-q*40,2.5,'rgba(255,255,255,.8)','#9bb',1)}if(p>.6)s+=T(300,380,'L’eau s’évapore, se liquéfie dans le réfrigérant : on récupère de l’eau pure (distillat).',{s:13,b:1});return s}
function chroma(p){let s=R_(220,60,160,280,'#fbfaf6');const k=ease(seg(p,.1,.9));s+=`<rect x="222" y="${338-40}" width="156" height="40" style="fill:${clear}"/>`;s+=L_(220,300,380,300,'var(--mut)',1,'4 4');
 const C=[['#3a6fd8',.8],['#e0453a',.55],['#f2c230',.3]];C.forEach(([c,f],i)=>{s+=`<ellipse cx="300" cy="${300-200*f*k}" rx="12" ry="7" style="fill:${c};opacity:.85"/>`});s+=T(450,200,'un colorant vert = du bleu + du jaune (+ du rouge)',{s:13,b:1,a:'start'});return s}
const SLIDES=[SL('La décantation',9,`<p>On laisse reposer un mélange hétérogène : les particules solides, plus denses, tombent au fond. C’est la <b>décantation</b>.</p><p>Le liquide au-dessus est plus clair, mais pas encore limpide.</p>`,decant),
 SL('La filtration',10,`<p>On verse le mélange sur un <b>filtre</b> en papier posé dans un entonnoir. Les particules solides restent dans le filtre (le <b>résidu</b>) ; le liquide qui passe est le <b>filtrat</b>, limpide.</p><p class="small">Le filtrat limpide peut encore contenir des espèces dissoutes : c’est un mélange homogène.</p>`,filtre),
 SL('La distillation',12,`<p>Pour séparer l’eau des espèces dissoutes, on <b>distille</b> : on chauffe, l’eau se vaporise, puis se liquéfie dans un tube refroidi. Le liquide récupéré, le <b>distillat</b>, est de l’eau pure.</p>`,distil),
 SL('La chromatographie',10,`<p>Une goutte d’encre déposée sur un papier, dont le bas trempe dans l’eau : l’eau monte et entraîne les colorants plus ou moins loin. Un colorant <b>pur</b> donne une seule tache ; un <b>mélange</b> de colorants en donne plusieurs.</p>`,chroma)];
const EXO={vars:()=>({k:PICK([0,1,2])}),stages:[
 QC('Quelle technique ?',v=>`<p>${['On veut récupérer le sable mélangé à de l’eau.','On veut obtenir de l’eau pure à partir d’eau salée.','On veut savoir si l’encre d’un feutre noir contient plusieurs colorants.'][v.k]}</p>`,'Quelle technique utiliser ?',['la filtration','la distillation','la chromatographie'],v=>v.k,{},()=>filtre(1)),
 QC('Le filtrat',`<p>On filtre de l’eau boueuse salée.</p>`,'Le filtrat est :',['limpide, mais encore salé','de l’eau pure'],0,{1:'La filtration ne retient pas les espèces dissoutes comme le sel.'},()=>filtre(1)),
 QC('Ordre des étapes',`<p>On dispose d’eau boueuse et salée et on veut de l’eau pure.</p>`,'Dans quel ordre procéder ?',['décantation, filtration, distillation','distillation, filtration, décantation','filtration, décantation, distillation'],0,{},()=>distil(1)),
 QC('Lire une chromatographie',`<p>Une encre donne trois taches sur le papier.</p>`,'Cette encre est :',['un mélange de trois colorants','un colorant pur'],0,{1:'Un colorant pur donne une seule tache.'},()=>chroma(1)),
 QE(['Choisir entre décantation, filtration, distillation.','Nommer résidu, filtrat, distillat.','Lire un chromatogramme.'],'Dans <b>Manipuler</b>, rends limpide puis pure une eau boueuse salée.',()=>distil(1))]};
const DEF={title:'Obtenir de l’eau pure à partir d’eau boueuse salée',kick:'Paillasse virtuelle · séparation des constituants',
mission(){return{}},init(){return{st:[],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> l’eau d’une flaque contient de la terre et du sel. Applique les techniques dans le bon ordre pour obtenir de l’<b>eau pure</b>. Après chaque étape, observe le liquide.</p>`,objs(){return[]},
draw(S){const d=S.st.includes('dec'),f=S.st.includes('fil'),di=S.st.includes('dis');let col=di?'rgba(200,230,250,.35)':f?clear:d?'rgba(150,110,60,.3)':muddy;let s=beaker(240,130,120,180,.7,col);
 s+=T(300,350,di?'eau pure (distillat)':f?'limpide, mais encore salée':d?'plus claire, encore trouble':'eau boueuse et salée',{s:15,b:1});s+=T(470,160,'étapes faites :',{s:13,b:1,a:'start'});S.st.forEach((e,i)=>s+=T(470,186+i*22,(i+1)+'. '+{dec:'décantation',fil:'filtration',dis:'distillation',eva:'évaporation'}[e],{s:13,a:'start'}));return s},
tick(){return false},controls(){return[{label:'Techniques',items:[{t:'Décanter',a:'dec'},{t:'Filtrer',a:'fil'},{t:'Distiller',a:'dis'},{t:'Évaporer',a:'eva'}]},{label:'Recommencer',items:[{t:'Nouvelle eau',a:'raz'}]}]},
act(a,S,M,E){if(a==='raz'){S.st=[];return true}if(S.st.includes('dis'))return E.say('Tu as déjà de l’eau pure.');
 if(a==='eva'){S.st.push('eva');S.st=[];return E.err('En évaporant, l’eau part dans l’air : tu ne la récupères pas ! Il reste du sel et de la terre. Recommence.','eva')}
 if(a==='dis'&&!S.st.includes('fil'))return E.err('On ne distille pas un liquide boueux : la terre boucherait le montage. Filtre d’abord.','dis');
 if(a==='fil'&&!S.st.includes('dec')){S.st.push('dec');}
 if(!S.st.includes(a))S.st.push(a);if(a==='dis'){S.ans.ok=true;return E.ok('Bravo : décantation, filtration puis distillation donnent de l’eau pure.')}return E.say({dec:'Les plus grosses particules sont au fond.',fil:'Le filtrat est limpide, mais le sel est toujours dissous.'}[a])},
hint(){return 'Commence par enlever les solides, termine par la technique qui sépare l’eau des espèces dissoutes.'},
bilan(S){return{items:[[!!S.ans.ok,'Eau pure obtenue']],html:''}},demo:[['a','dec'],['a','fil'],['a','dis']]};
CHAPTER({num:4,level:'college5',theme:'matiere',themeName:'5e · '+TN.matiere,title:'Séparer les constituants d’un mélange',slides:SLIDES,exo:EXO,manip:DEF});
}
