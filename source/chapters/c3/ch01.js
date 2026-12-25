{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 1 · Structure de l’atome et ions */
const EL={H:['hydrogène',1],He:['hélium',2],C:['carbone',6],N:['azote',7],O:['oxygène',8],Na:['sodium',11],Mg:['magnésium',12],Al:['aluminium',13],Cl:['chlore',17],Ca:['calcium',20],Fe:['fer',26],Cu:['cuivre',29]};
function atomeM(x,y,Z,charge=0,k=1){let s='';const ne=Z-charge,t=now();const shells=[2,8,8,18];let left=ne,r=40*k;s+=C_(x,y,14*k,'var(--matiere)','var(--ink)',1.5)+T(x,y+5*k,'+'+Z,{s:11*k,b:1,c:'#fff'});
 for(const cap of shells){if(left<=0)break;const n=Math.min(cap,left);s+=`<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:var(--mut);stroke-width:1;stroke-dasharray:3 4"/>`;
  for(let i=0;i<n;i++){const a=i/n*6.283+t*.6/(r/40);s+=C_(x+r*Math.cos(a),y+r*Math.sin(a),4*k,'var(--ondes)','var(--ink)',1)}left-=n;r+=26*k}return s}
function modele(p){let s=atomeM(220,200,6);s+=T(420,120,'noyau : contient les charges +',{s:13,b:1,a:'start',c:'var(--matiere)'})+T(420,150,'(Z charges positives)',{s:12,a:'start'});
 if(p>.4)s+=T(420,220,'électrons : charges −',{s:13,b:1,a:'start',c:'var(--ondes)'})+T(420,250,'autour du noyau',{s:12,a:'start'});if(p>.7)s+=T(300,370,'Z charges + et Z électrons : l’atome est électriquement neutre.',{s:14,b:1});return s}
function taille(p){let s=C_(300,200,150,'none','var(--mut)',1,'')+C_(300,200,3,'var(--matiere)','none',0)+T(300,380,'si le noyau était une bille de 1 cm, l’atome ferait 100 m : l’atome est surtout du vide',{s:13,b:1});
 return s+T(300,60,'atome ≈ 100 000 fois plus grand que son noyau',{s:15,b:1})}
function ions(p){let s=atomeM(150,200,11,0,.7)+T(150,350,'atome Na : 11 e⁻',{s:13,b:1});if(p>.3)s+=arrow(255,200,345,200,'var(--ink)')+T(300,184,'perd 1 e⁻',{s:12,b:1});if(p>.4)s+=atomeM(450,200,11,1,.7)+T(450,350,'ion Na⁺ : 10 e⁻',{s:13,b:1});
 if(p>.7)s+=T(300,40,'Un ion est un atome qui a perdu ou gagné des électrons.',{s:14,b:1});return s}
const SLIDES=[SL('Le modèle de l’atome',11,`<p>Un atome est formé d’un <b>noyau</b>, chargé positivement, autour duquel se déplacent des <b>électrons</b>, chargés négativement. Le noyau porte <b>Z</b> charges positives, Z est le numéro atomique ; l’atome possède aussi Z électrons : il est <b>neutre</b>.</p>`,modele),
 SL('L’atome est surtout du vide',8,`<p>Le noyau est environ 100 000 fois plus petit que l’atome. Presque toute la masse est dans le noyau ; entre le noyau et les électrons, il y a du <b>vide</b>.</p>`,taille),
 SL('Les ions',12,`<p>Un <b>ion</b> est un atome (ou groupe d’atomes) qui a perdu ou gagné un ou plusieurs électrons :</p><ul><li>perte d’électrons → ion positif (<b>cation</b>) : Na⁺, Cu²⁺, Fe³⁺ ;</li><li>gain d’électrons → ion négatif (<b>anion</b>) : Cl⁻, O²⁻.</li></ul>`,ions)];
const IO=[['Na',1],['Cl',-1],['Mg',2],['Cu',2],['Fe',3],['O',-2],['Al',3],['Ca',2],['Fe',2]];
const sup=c=>c===0?'':(Math.abs(c)>1?['','','²','³'][Math.abs(c)]:'')+(c>0?'⁺':'⁻');
const EXO={vars:()=>({e:PICK(['C','N','O','Na','Al','Cl']),i:PICK([0,1,2,3,4,5,6,7])}),stages:[
 QN('Électrons d’un atome',v=>`<p>L’atome de ${EL[v.e][0]} a pour numéro atomique Z = ${EL[v.e][1]}.</p>`,'Combien d’électrons possède-t-il ?','',v=>EL[v.e][1],.001,['Un atome est neutre : autant d’électrons que de charges + dans le noyau.'],QMARK),
 QN('Électrons d’un ion',v=>`<p>L’ion ${IO[v.i][0]}${sup(IO[v.i][1])} provient de l’atome de ${EL[IO[v.i][0]][0]} (Z = ${EL[IO[v.i][0]][1]}).</p>`,'Combien d’électrons possède cet ion ?','',v=>EL[IO[v.i][0]][1]-IO[v.i][1],.001,['Un ion positif a perdu des électrons, un ion négatif en a gagné.','Nombre d’électrons = Z − charge.'],(p,c,v)=>atomeM(300,200,EL[IO[v.i][0]][1],0,.6)),
 QC('Gagné ou perdu ?',`<p>L’ion chlorure s’écrit Cl⁻.</p>`,'L’atome de chlore a :',['gagné 1 électron','perdu 1 électron','gagné 1 charge +'],0,{1:'Une charge − en plus signifie un électron en plus.'},()=>ions(.5)),
 QE(['Décrire le modèle de l’atome.','Utiliser le numéro atomique Z.','Relier la charge d’un ion aux électrons gagnés ou perdus.'],'Dans <b>Manipuler</b>, fabrique des ions.',()=>ions(1))]};
const DEF={title:'Fabriquer un ion',kick:'Paillasse virtuelle · modèle de l’atome',
mission(){const i=PICK([0,1,2,3,4,5,6,7]);return{e:IO[i][0],c:IO[i][1]}},init(M){return{ne:EL[M.e][1],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> voici un atome de <b>${EL[M.e][0]}</b> (Z = ${EL[M.e][1]}). Ajoute ou retire des électrons pour obtenir l’ion <b>${M.e}${sup(M.c)}</b>.</p>`,objs(){return[]},
draw(S,M){const Z=EL[M.e][1],ch=Z-S.ne;let s=atomeM(260,200,Z,ch,Z>18?.55:Z>10?.7:.9);s+=lcd(430,120,150,'charges + : '+Z,'#ff9a8a')+lcd(430,170,150,'électrons : '+S.ne,'#8ad0ff')+lcd(430,220,150,'charge : '+(ch>0?'+':'')+ch,'#ffd23a');
 s+=T(505,300,ch===0?'atome neutre':M.e+sup(ch),{s:22,b:1});return s},
tick(){return true},controls(){return[{label:'Électrons',items:[{t:'+ 1 électron',a:'+'},{t:'− 1 électron',a:'-'}]},{label:'Vérifier',items:[{t:'C’est l’ion demandé',a:'go'}]}]},
act(a,S,M,E){if(a==='+'){S.ne=Math.min(EL[M.e][1]+3,S.ne+1);return true}if(a==='-'){S.ne=Math.max(EL[M.e][1]-4,S.ne-1);return true}
 const ch=EL[M.e][1]-S.ne;S.ans.ok=ch===M.c;return S.ans.ok?E.ok('Bravo : '+M.e+sup(M.c)+' possède '+S.ne+' électrons.'):E.err(M.c>0?'Un ion positif a perdu des électrons.':'Un ion négatif a gagné des électrons.','c')},
hint(S,M){return 'Charge de l’ion = nombre de charges + du noyau − nombre d’électrons.'},
bilan(S){return{items:[[!!S.ans.ok,'Ion obtenu']],html:''}},demo:[['f',(S,M,B)=>{S.ne=EL[M.e][1]-M.c;B.act('go')}]]};
CHAPTER({num:1,level:'c3',theme:'matiere',themeName:'3e · '+TN.matiere,title:'Structure de l’atome et ions',slides:SLIDES,exo:EXO,manip:DEF});
}
