{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 4 · Poids, masse et gravitation */
const AST=[['Terre',9.8,'#3a6fd8'],['Lune',1.6,'#bbb'],['Mars',3.7,'#d8582a'],['Jupiter',24.8,'#d8a87a']];
const F=(x,y,dy,c,lab)=>L_(x,y,x,y+dy-Math.sign(dy)*10,c,4)+`<path d="M${x} ${y+dy} l-8 ${-Math.sign(dy)*14} l16 0 Z" style="fill:${c}"/>`+T(x+14,y+dy/2,lab,{s:14,b:1,c,a:'start'});
function gravit(p){let s=C_(150,200,60,'#3a6fd8')+C_(450,200,20,'#bbb')+T(150,290,'Terre',{s:13,b:1})+T(450,250,'Lune',{s:13,b:1});s+=arrow(430,200,330,200,'var(--matiere)')+arrow(210,200,310,200,'var(--matiere)');
 s+=T(300,90,'deux objets qui ont une masse s’attirent',{s:15,b:1});if(p>.5)s+=T(300,350,'attraction plus forte si les masses sont grandes et la distance petite',{s:13,c:'var(--mut)'});return s}
function poids(p){let s=L_(100,300,500,300,'var(--ink)',3)+R_(260,240,80,60,'#c9a27a');s+=F(300,270,ease(seg(p,.2,.6))*100,'var(--matiere)','P');s+=T(470,120,'P = m × g',{s:30,b:1});if(p>.6)s+=T(470,170,'P en newtons (N)',{s:13,a:'middle'})+T(470,192,'m en kg',{s:13})+T(470,214,'g ≈ 9,8 N/kg sur Terre',{s:13});return s}
function compare(p){let s='';AST.forEach(([n,g,c],i)=>{const x=90+i*140;s+=C_(x,150,18+i*4,c)+T(x,210,n,{s:13,b:1})+T(x,232,'g = '+fr(g,1)+' N/kg',{s:12})+F(x,260,Math.min(110,g*4.5),'var(--matiere)','')});s+=T(300,60,'même masse (1 kg), poids différents',{s:15,b:1});return s}
const SLIDES=[SL('La gravitation',10,`<p>Deux objets qui ont une masse s’attirent : c’est l’<b>interaction gravitationnelle</b>. Elle est attractive, à distance, et d’autant plus forte que les masses sont grandes et la distance petite. Elle maintient la Lune autour de la Terre et les planètes autour du Soleil.</p>`,gravit),
 SL('Le poids',11,`<p>Le <b>poids</b> P d’un objet est la force d’attraction exercée par la Terre sur lui. Il est vertical, vers le bas (vers le centre de la Terre) et vaut :</p><p style="text-align:center;font-size:20px"><b>P = m × g</b></p>`,poids),
 SL('Masse et poids',11,`<p>La <b>masse</b> (en kg) ne dépend pas du lieu. Le <b>poids</b> (en N) dépend de l’astre : sur la Lune, g ≈ 1,6 N/kg, on pèse six fois moins lourd… mais on a la même masse.</p>`,compare)];
const EXO={vars:()=>({m:PICK([2,5,10,45,60,70]),a:PICK([1,2,3])}),stages:[
 QN('Poids sur Terre',v=>`<p>Un objet a une masse de ${v.m} kg. On prend g = 9,8 N/kg.</p>`,'Son poids ?','N',v=>v.m*9.8,.01,['P = m × g.'],poids,(x,V)=>Math.abs(x-V.m)<1e-9?'Tu as recopié la masse : multiplie par g.':null),
 QN('Poids ailleurs',v=>`<p>Un astronaute de ${v.m} kg (avec combinaison) se pose sur ${['','la Lune','Mars','Jupiter'][v.a]} (g = ${fr(AST[v.a][1],1)} N/kg).</p>`,'Son poids là-bas ?','N',v=>v.m*AST[v.a][1],.01,['P = m × g avec le g de l’astre.'],compare),
 QC('Masse sur la Lune',`<p>Un sac a une masse de 10 kg sur Terre. On l’emporte sur la Lune.</p>`,'Sa masse sur la Lune vaut :',['10 kg','1,6 kg','60 kg'],0,{1:'La masse ne change pas d’un lieu à l’autre ; c’est le poids qui change.'},compare),
 QE(['Décrire l’interaction gravitationnelle.','Calculer un poids P = m × g.','Distinguer masse et poids.'],'Dans <b>Manipuler</b>, détermine g sur un astre mystère.',()=>poids(1))]};
const DEF={title:'Mesurer g sur un astre mystère',kick:'Paillasse virtuelle · dynamomètre',
mission(){return{a:PICK([0,1,2,3])}},init(){return{m:null,ans:{},n:0}},
missionHTML:M=>`<p><b>Mission :</b> tu es sur un astre inconnu. Accroche des masses au dynamomètre, lis le poids, calcule g = P ÷ m et identifie l’astre.</p>`,objs(){return[]},
draw(S,M){const g=AST[M.a][1];let s=R_(270,40,60,20,'#888')+R_(285,60,30,140,'#e9e6df','var(--ink)',6);const P=S.m?S.m*g:0;const ext=Math.min(120,P*3.5);for(let i=0;i<=10;i++)s+=L_(287,70+i*12,297,70+i*12,'var(--ink)',1);
 s+=L_(300,200,300,200+ext,'var(--ink)',2)+(S.m?R_(280,200+ext,40,34,'#7d7f84','var(--ink)',4)+T(300,222+ext,S.m*1000+' g',{s:10,b:1,c:'#fff'}):'');s+=lcd(400,100,160,'P = '+fr(P,2)+' N');
 return s+T(110,200,'astre ?',{s:18,b:1,c:'var(--mut)'})+C_(110,280,40,'color-mix(in srgb,var(--mut) 30%,var(--card))')},
tick(){return false},controls(){return[{label:'Masse accrochée',items:[.1,.2,.5,1].map(m=>({t:m*1000+' g',a:'m'+m}))},{label:'L’astre est…',items:AST.map((x,i)=>({t:x[0]+' ('+fr(x[1],1)+' N/kg)',a:'a'+i}))}]},
act(a,S,M,E){if(a[0]==='m'){S.m=+a.slice(1);S.n++;return E.say('Poids lu : '+fr(S.m*AST[M.a][1],2)+' N.')}if(!S.n)return E.say('Fais d’abord une mesure.');const i=+a.slice(1);S.ans.ok=i===M.a;
 return S.ans.ok?E.ok('Exact : g = P ÷ m = '+fr(AST[M.a][1],1)+' N/kg : '+AST[M.a][0]+'.'):E.err('Calcule g = P ÷ m (m en kg !).','a')},
hint(){return 'Attention : 200 g = 0,2 kg. g = P ÷ m.'},
bilan(S,M){return{items:[[S.n>0,'Poids mesuré'],[!!S.ans.ok,'Astre identifié',AST[M.a][0]]],html:''}},demo:[['a','m0.5'],['f',(S,M,B)=>B.act('a'+M.a)]]};
CHAPTER({num:4,level:'c3',theme:'mouvement',themeName:'3e · '+TN.mouvement,title:'Poids, masse et gravitation',slides:SLIDES,exo:EXO,manip:DEF});
}
