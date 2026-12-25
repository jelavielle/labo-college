{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 3 · La masse volumique */
const MAT=[['aluminium',2.7,'#c8ccd2'],['fer',7.9,'#7d7f84'],['cuivre',8.9,'#c87533'],['plomb',11.3,'#5a5f6a'],['bois (chêne)',0.7,'#a8743e'],['PVC',1.4,'#e9e6df']];
const water='color-mix(in srgb,var(--ondes) 30%,transparent)';
function formule(p){let s=T(300,120,'ρ = m ÷ V',{s:50,b:1});if(p>.3)s+=T(300,180,'ρ : masse volumique · m : masse · V : volume',{s:15,b:1,c:'var(--acc-ink)'});if(p>.55)s+=T(300,230,'en g/cm³ (avec m en g et V en cm³) ou en kg/m³',{s:15});
 if(p>.75)s+=T(300,290,'eau : ρ = 1 g/cm³ = 1 g/mL = 1 000 kg/m³',{s:16,b:1,c:'var(--ondes)'});return s}
function compare(p){let s='';[[0,'aluminium'],[3,'plomb']].forEach(([m,n],i)=>{const x=170+i*260;s+=R_(x-40,170,80,80,MAT[m][2],'var(--ink)',4)+T(x,280,n+' · 1 cm³',{s:13,b:1})+T(x,304,'m = '+fr(MAT[m][1],1)+' g',{s:13})});
 s+=T(300,110,'même volume, masses différentes',{s:15,b:1});return s}
function flotte(p){let s=beaker(140,120,320,220,.6,water);const t=now();const y=252+Math.sin(t*2)*2;s+=R_(190,y-20,60,40,'#a8743e')+R_(340,296,50,36,'#7d7f84');
 s+=T(220,y-30,'bois : ρ < 1 g/cm³ → flotte',{s:12,b:1})+T(365,286,'fer : ρ > 1 → coule',{s:12,b:1});return s}
const SLIDES=[SL('Définition',10,`<p>La <b>masse volumique</b> ρ (« rhô ») d’une matière est la masse d’un volume unité de cette matière :</p><p style="text-align:center;font-size:20px"><b>ρ = m ÷ V</b></p>`,formule),
 SL('Une propriété de la matière',10,`<p>Chaque matière a sa masse volumique : elle permet de l’<b>identifier</b>. 1 cm³ de plomb est beaucoup plus lourd que 1 cm³ d’aluminium.</p>`,compare),
 SL('Flotter ou couler',9,`<p>Un objet plein <b>flotte</b> sur l’eau si sa masse volumique est inférieure à celle de l’eau (1 g/cm³), il <b>coule</b> sinon.</p>`,flotte)];
const EXO={vars:()=>({k:PICK([0,1,2,3,4]),V:PICK([10,20,25,40,50])}),stages:[
 QN('Calculer une masse volumique',v=>`<p>Un objet en ${MAT[v.k][0]} a une masse de ${fr(MAT[v.k][1]*v.V,1)} g et un volume de ${v.V} cm³.</p>`,'Masse volumique ?','g/cm³',v=>MAT[v.k][1],.01,['ρ = m ÷ V.'],formule),
 QN('Calculer une masse',v=>`<p>On a ${v.V} cm³ d’${MAT[0][0]} (ρ = 2,7 g/cm³).</p>`,'Masse ?','g',v=>2.7*v.V,.01,['m = ρ × V.'],compare),
 QC('Flotte ou coule ?',v=>`<p>Un bouchon a une masse volumique de 0,24 g/cm³.</p>`,'Dans l’eau, il :',['flotte','coule'],0,{1:'Compare 0,24 g/cm³ à la masse volumique de l’eau, 1 g/cm³.'},flotte),
 QE(['Calculer ρ = m ÷ V et l’utiliser.','Identifier une matière par sa masse volumique.','Prévoir si un objet flotte.'],'Dans <b>Manipuler</b>, identifie le métal d’un cube.',()=>compare(1))]};
const eprouv=(x,v,obj)=>{const yv=q=>330-q*2.2;let s=`<rect x="${x-24}" y="${yv(v)}" width="48" height="${330-yv(v)}" style="fill:${water}"/>`+P_(`M${x-26} 90 L${x-26} 334 L${x+26} 334 L${x+26} 90`,'none','var(--ink)',2.5);
 for(let g=0;g<=100;g+=5)s+=L_(x+26,yv(g),x+(g%10?18:12),yv(g),'var(--ink)',1.2)+(g%20?'':T(x+34,yv(g)+4,g,{s:10,a:'start'}));if(obj)s+=R_(x-12,306,24,24,obj,'var(--ink)',3);return s+T(x,360,'mL',{s:11,c:'var(--mut)'})};
const DEF={title:'Identifier un métal',kick:'Paillasse virtuelle · balance et éprouvette',
mission(){const k=PICK([0,1,2,3,5]);return{k,V:PICK([8,10,12,15,20])}},init(){return{m:false,in:false,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> un petit bloc inconnu est sur la paillasse. Pèse-le, mesure son volume (1 mL = 1 cm³), calcule sa masse volumique et identifie la matière.</p>`,objs(){return[]},
draw(S,M){const c=MAT[M.k][2];let s=R_(40,300,200,22,'#555')+R_(90,270,100,30,'#111')+T(140,292,S.m?fr(MAT[M.k][1]*M.V,1)+' g':'0,0 g',{s:15,b:1,c:'#7fffb0'});if(S.m&&!S.in)s+=R_(124,238,32,32,c,'var(--ink)',3);
 s+=eprouv(420,40+(S.in?M.V:0),S.in?c:0);if(!S.m&&!S.in)s+=R_(270,300,32,32,c,'var(--ink)',3)+T(286,350,'bloc',{s:11,b:1});return s},
tick(){return false},controls(){return[{label:'Mesures',items:[{t:'Poser sur la balance',a:'m'},{t:'Plonger dans l’éprouvette',a:'in'}]},{label:'La matière est…',items:MAT.map((m,i)=>({t:m[0]+' ('+fr(m[1],1)+')',a:'k'+i}))}]},
act(a,S,M,E){if(a==='m'){S.m=true;S.in=false;S.wm=1;return E.say('Masse : '+fr(MAT[M.k][1]*M.V,1)+' g.')}if(a==='in'){S.in=true;S.wv=1;return E.say('Le niveau passe de 40 mL à '+(40+M.V)+' mL.')}
 if(a[0]==='k'){const i=+a.slice(1);if(!S.wm||!S.wv)return E.say('Fais d’abord les deux mesures.');S.ans.ok=i===M.k;return S.ans.ok?E.ok('Exact : ρ = '+fr(MAT[M.k][1]*M.V,1)+' ÷ '+M.V+' = '+fr(MAT[M.k][1],1)+' g/cm³ : '+MAT[M.k][0]+'.'):E.err('Calcule ρ = m ÷ V et compare au tableau.','k')}},
hint(){return 'Volume du bloc = niveau avec le bloc − 40 mL. Puis ρ = m ÷ V.'},
bilan(S,M){return{items:[[!!(S.wm&&S.wv),'Masse et volume mesurés'],[!!S.ans.ok,'Matière identifiée',MAT[M.k][0]]],html:''}},demo:[['a','m'],['a','in'],['f',(S,M,B)=>B.act('k'+M.k)]]};
CHAPTER({num:3,level:'college4',theme:'matiere',themeName:'4e · '+TN.matiere,title:'La masse volumique',slides:SLIDES,exo:EXO,manip:DEF});
}
