{
//@include /home/claude/sites/college/ckit.js
/* 6e · Chapitre 2 · Mélanges et solutions */
const water='color-mix(in srgb,var(--ondes) 30%,transparent)';
function homo(p){let s=beaker(90,130,150,170,.7,water)+beaker(360,130,150,170,.7,'rgba(150,110,60,.45)');for(let i=0;i<26;i++)s+=C_(372+rnd(i)*126,200+rnd(i,1)*92,3,'#7a5a32','none',0);
 s+=T(165,330,'eau sucrée',{s:14,b:1})+T(165,352,'homogène : on ne distingue qu’un constituant',{s:12,c:'var(--mut)'})+T(435,330,'eau boueuse',{s:14,b:1})+T(435,352,'hétérogène : on distingue plusieurs constituants',{s:12,c:'var(--mut)'});return s}
function dissol(p){const k=ease(seg(p,.1,.8));let s=beaker(220,120,160,190,.7,water);for(let i=0;i<20;i++){const x=lerp(290+(i%5)*5,232+rnd(i)*136,k),y=lerp(195+Math.floor(i/5)*5,190+rnd(i,2)*110,k);s+=C_(x,y,3.5*(1-k*.5),'#fff','#999',1)}
 s+=T(300,350,k>.95?'le sel est dissous : on obtient une solution':'on ajoute du sel et on mélange',{s:15,b:1});if(p>.85)s+=T(300,90,'soluté (sel) + solvant (eau) → solution (eau salée)',{s:14,b:1,c:'var(--acc-ink)'});return s}
function filtrer(p){let s=P_('M220 110 L380 110 L300 210 Z','#fbfaf6')+L_(300,210,300,240)+beaker(250,250,100,90,ease(seg(p,.1,.9))*.6,water)+P_('M240 112 L360 112 L300 178 Z','rgba(150,110,60,.5)','none',0);
 s+=T(430,150,'le sable reste',{s:13,b:1,a:'start'})+T(430,172,'dans le filtre',{s:13,b:1,a:'start'})+T(430,300,'l’eau passe',{s:13,b:1,a:'start'});return s}
function potable(p){let s='';const st=['captage','dégrillage','décantation','filtration','désinfection','robinet'];st.forEach((t,i)=>{if(p<i*.15)return;const x=55+i*98;s+=R_(x-44,170,88,50,'var(--card)','var(--ink)',10)+T(x,200,t,{s:11,b:1});if(i)s+=arrow(x-54,195,x-46,195,'var(--ink)')});s+=T(300,120,'Une station de potabilisation enchaîne plusieurs techniques.',{s:14,b:1});return s}
const SLIDES=[SL('Homogène ou hétérogène',10,`<p>Un mélange est <b>homogène</b> si on ne peut pas distinguer ses constituants à l’œil nu (eau sucrée). Il est <b>hétérogène</b> si on en distingue au moins deux (eau boueuse, eau et huile).</p>`,homo),
 SL('Dissoudre',10,`<p>Le sel « disparaît » dans l’eau : il se <b>dissout</b>. Le mélange obtenu est une <b>solution</b>. Il est homogène.</p>`,dissol),
 SL('Séparer par filtration',9,`<p>Pour récupérer l’eau d’une eau boueuse, on la <b>filtre</b> : les grains solides restent dans le filtre, l’eau limpide passe.</p>`,filtrer),
 SL('Rendre l’eau potable',10,`<p>L’eau du robinet vient d’une rivière ou d’une nappe. Elle est traitée avant d’être bue : on enlève les gros déchets, les particules, puis on la désinfecte.</p>`,potable)];
const MX=[['eau et sable',1],['eau sucrée',0],['eau et huile',1],['jus d’orange avec pulpe',1],['eau salée',0],['sirop de menthe',0],['vinaigrette',1],['air',0],['soupe de légumes',1],['eau gazeuse',1]];
const EXO={vars:()=>({m:PICK([0,1,2,3,4,5,6,8])}),stages:[
 QC('Classer un mélange',v=>`<p>On observe : <b>${MX[v.m][0]}</b>.</p>`,'Ce mélange est :',['homogène','hétérogène'],v=>MX[v.m][1],{0:'Distingue-t-on plusieurs constituants à l’œil nu ?',1:'Distingue-t-on plusieurs constituants à l’œil nu ?'},()=>homo(0)),
 QC('Dissoudre',`<p>On mélange du sucre dans l’eau : il disparaît à l’œil.</p>`,'Le sucre :',['s’est dissous : il est toujours là','a disparu : il n’existe plus'],0,{1:'Goûte : l’eau est sucrée. Le sucre est toujours présent.'},()=>dissol(.5)),
 QC('Quelle technique ?',`<p>On veut récupérer de l’eau limpide à partir d’eau mélangée à de la terre.</p>`,'On utilise :',['la filtration','la dissolution','l’ébullition'],0,{},()=>filtrer(.4)),
 QE(['Reconnaître un mélange homogène ou hétérogène.','Expliquer ce qu’est une dissolution.','Séparer par filtration.'],'Dans <b>Manipuler</b>, trie des mélanges de la vie courante.',()=>homo(1))]};
const DEF=SORTER({title:'Trier des mélanges',mission:'classe chaque mélange : homogène ou hétérogène ?',bins:['homogène','hétérogène'],colors:['var(--ondes)','var(--matiere)'],n:8,
 items:MX.map(([t,b])=>[t,b,b?'Ici on distingue plusieurs constituants : hétérogène.':'On ne distingue qu’un seul constituant à l’œil nu : homogène.']),hint:'Regarde si tu distingues plusieurs parties à l’œil nu (bulles, grains, gouttes…).'});
CHAPTER({num:2,level:'college6',theme:'matiere',themeName:'6e · '+TN.matiere,title:'Mélanges et solutions',slides:SLIDES,exo:EXO,manip:DEF});
}
