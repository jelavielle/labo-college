{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 2 · Les transformations chimiques */
const RX=[{n:'combustion du carbone',s:[['C',{C:1}],['O₂',{O:2}]],p:[['CO₂',{C:1,O:2}]],c:[1,1,1]},{n:'combustion du dihydrogène',s:[['H₂',{H:2}],['O₂',{O:2}]],p:[['H₂O',{H:2,O:1}]],c:[2,1,2]},
 {n:'combustion du méthane',s:[['CH₄',{C:1,H:4}],['O₂',{O:2}]],p:[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]],c:[1,2,1,2]},{n:'oxydation du cuivre',s:[['Cu',{Cu:1}],['O₂',{O:2}]],p:[['CuO',{Cu:1,O:1}]],c:[2,1,2]},{n:'combustion du carbone (manque de dioxygène)',s:[['C',{C:1}],['O₂',{O:2}]],p:[['CO',{C:1,O:1}]],c:[2,1,2]}];
function combu(p){let s=R_(240,110,120,200,'rgba(220,240,250,.4)','var(--ink)',18);s+=C_(300,250,18,'#222')+`<circle cx="300" cy="250" r="${24+Math.sin(now()*8)*3}" style="fill:rgba(255,120,40,.35)"/>`;
 s+=T(300,90,'carbone + dioxygène → dioxyde de carbone',{s:15,b:1});if(p>.5)s+=T(300,350,'réactifs (consommés) → produits (formés)',{s:14,b:1,c:'var(--acc-ink)'});return s}
function chaux(p){const k=ease(seg(p,.2,.8));let s=tube(220,120,.6,'rgba(230,240,245,.8)')+tube(380,120,.6,`rgba(240,240,240,${.5+.5*k})`);s+=T(220,250,'eau de chaux',{s:12,b:1})+T(380,250,'+ CO₂',{s:12,b:1});
 if(k>.5)for(let i=0;i<20;i++)s+=C_(372+rnd(i)*16,170+rnd(i,1)*40,1.6,'#fff','#bbb',.5);s+=T(300,320,k>.9?'l’eau de chaux se trouble : il y a du dioxyde de carbone':'test du dioxyde de carbone',{s:14,b:1});return s}
function equa(p){let s=T(300,90,'C + O₂ → CO₂',{s:34,b:1});s+=mol(140,200,M.C,2)+T(220,206,'+',{s:28,b:1})+mol(290,200,M.O2,2)+T(370,206,'→',{s:28,b:1})+mol(470,200,M.CO2,2);
 if(p>.5)s+=T(300,300,'Les atomes se réarrangent : ils sont tous conservés.',{s:15,b:1})+T(300,330,'La masse totale se conserve.',{s:14,c:'var(--mut)'});return s}
function conserv(p){let s=R_(150,280,300,24,'#555')+R_(240,250,120,30,'#111')+T(300,272,'152,3 g',{s:16,b:1,c:'#7fffb0'});s+=R_(255,150,90,100,'rgba(220,240,250,.4)','var(--ink)',10);if(p>.4&&p<.8)s+=`<circle cx="300" cy="225" r="14" style="fill:rgba(255,140,40,.5)"/>`;
 s+=T(300,350,'flacon fermé : la masse ne change pas pendant la transformation',{s:13,b:1});return s}
const SLIDES=[SL('Une transformation chimique',11,`<p>Lors d’une <b>transformation chimique</b>, des espèces disparaissent (les <b>réactifs</b>) et de nouvelles apparaissent (les <b>produits</b>).</p><p>Ex. : la combustion du carbone consomme du carbone et du dioxygène, et produit du dioxyde de carbone.</p>`,combu),
 SL('Identifier un produit',9,`<p>Le dioxyde de carbone <b>trouble l’eau de chaux</b>. L’eau fait bleuir le sulfate de cuivre anhydre.</p>`,chaux),
 SL('L’équation de réaction',11,`<p>On écrit la transformation sous forme d’<b>équation</b> : réactifs → produits. Les atomes ne disparaissent pas et n’apparaissent pas : ils se réarrangent. Il doit y avoir le même nombre d’atomes de chaque sorte de part et d’autre.</p>`,equa),
 SL('La masse se conserve',9,`<p>Comme les atomes sont conservés, la <b>masse totale se conserve</b> lors d’une transformation chimique (en flacon fermé).</p>`,conserv)];
const EXO={vars:()=>({m1:PICK([12,24,36]),q:PICK([0,1])}),stages:[
 QC('Réactifs et produits',`<p>Lors de la combustion du méthane, on obtient du dioxyde de carbone et de l’eau.</p>`,'Les réactifs sont :',['le méthane et le dioxygène','le dioxyde de carbone et l’eau','le méthane et l’eau'],0,{},()=>combu(.3)),
 QC('Test',`<p>On verse de l’eau de chaux dans un flacon où a brûlé une bougie : elle se trouble.</p>`,'On a mis en évidence :',['du dioxyde de carbone','de l’eau','du dioxygène'],0,{},()=>chaux(1)),
 QN('Conservation de la masse',v=>`<p>${v.m1} g de carbone réagissent avec ${v.m1*8/3} g de dioxygène.</p>`,'Masse de dioxyde de carbone formée ?','g',v=>v.m1*11/3,.001,['La masse se conserve : additionne les masses des réactifs.'],conserv),
 QC('Ajuster une équation',`<p>On veut ajuster : … H₂ + O₂ → … H₂O</p>`,'Les bons nombres sont :',['2 H₂ + O₂ → 2 H₂O','H₂ + O₂ → H₂O','H₂ + 2 O₂ → 2 H₂O'],0,{1:'Compte les atomes d’oxygène : 2 à gauche, 1 à droite.'},equa),
 QE(['Identifier réactifs et produits.','Mettre en évidence le dioxyde de carbone.','Écrire et ajuster une équation simple.','Utiliser la conservation de la masse.'],'Dans <b>Manipuler</b>, ajuste toi-même des équations.',()=>equa(1))]};
const fmt=(c,sp)=>(c>1?c+' ':'')+sp;
const DEF={title:'Ajuster une équation de réaction',kick:'Paillasse virtuelle · compter les atomes',
mission(){return{r:PICK([0,1,2,3,4])}},init(M){return{c:RX[M.r].c.map(()=>1),ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> ${RX[M.r].n}. Choisis les nombres devant chaque formule pour que <b>chaque sorte d’atome soit autant à gauche qu’à droite</b>.</p>`,objs(){return[]},
draw(S,M){const R=RX[M.r],all=[...R.s,...R.p];if(S.c.length!==all.length)S.c=all.map(()=>1);const L=R.s.map((x,i)=>fmt(S.c[i],x[0])).join(' + '),Rr=R.p.map((x,i)=>fmt(S.c[R.s.length+i],x[0])).join(' + ');let s=T(300,80,L+'  →  '+Rr,{s:26,b:1});
 const cnt=side=>{const o={};(side?R.p:R.s).forEach((x,i)=>{for(const e in x[1])o[e]=(o[e]||0)+x[1][e]*S.c[(side?R.s.length:0)+i]});return o};const g=cnt(0),d=cnt(1),els=[...new Set([...Object.keys(g),...Object.keys(d)])];
 s+=T(150,150,'à gauche',{s:14,b:1})+T(450,150,'à droite',{s:14,b:1});els.forEach((e,k)=>{const y=190+k*44,ok=g[e]===d[e];s+=T(150,y,(g[e]||0)+' '+e,{s:18,b:1,c:ok?'var(--mouvement)':'var(--matiere)'})+T(300,y,ok?'=':'≠',{s:20,b:1,c:ok?'var(--mouvement)':'var(--matiere)'})+T(450,y,(d[e]||0)+' '+e,{s:18,b:1,c:ok?'var(--mouvement)':'var(--matiere)'})});return s},
tick(){return false},controls(S,M){const R=RX[M.r],all=[...R.s,...R.p];return[{label:'Nombres',items:all.flatMap((x,i)=>[{t:'− '+x[0],a:'-'+i},{t:'+ '+x[0],a:'+'+i}])},{label:'Vérifier',items:[{t:'L’équation est ajustée',a:'go'}]}]},
act(a,S,M,E){const R=RX[M.r];if(a[0]==='+'||a[0]==='-'){const i=+a.slice(1);S.c[i]=Math.max(1,Math.min(6,S.c[i]+(a[0]==='+'?1:-1)));return true}
 if(a==='go'){const all=[...R.s,...R.p],o={};all.forEach((x,i)=>{for(const e in x[1])o[e]=(o[e]||0)+(i<R.s.length?1:-1)*x[1][e]*S.c[i]});const bad=Object.keys(o).find(e=>o[e]);if(bad)return E.err('Les atomes de '+bad+' ne sont pas conservés.','c');
  const best=R.c,ratio=S.c[0]/best[0];if(!S.c.every((c,i)=>c===best[i]))return E.err('C’est ajusté, mais on cherche les plus petits nombres entiers possibles.','min');S.ans.ok=true;return E.ok('Bravo : équation ajustée !')}},
hint(S,M){return 'Commence par l’atome qui n’apparaît que dans une espèce de chaque côté, garde l’oxygène pour la fin.'},
bilan(S){return{items:[[!!S.ans.ok,'Équation ajustée']],html:''}},demo:[['f',(S,M,B)=>{S.c=RX[M.r].c.slice();B.act('go')}]]};
CHAPTER({num:2,level:'college4',theme:'matiere',themeName:'4e · '+TN.matiere,title:'Les transformations chimiques',slides:SLIDES,exo:EXO,manip:DEF});
}
