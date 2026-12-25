{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 7 · Le circuit électrique : série et dérivation */
/* circuit série : pile à gauche, L1 en haut, L2 à droite ; dérivation : deux branches */
function serie(on1=1,on2=1,closed=1,elec=1){const ok=closed&&on1&&on2;let s=wire([[100,200],[100,90],[500,90],[500,310],[100,310],[100,200]]);s+=pile(100,200)+lamp(240,90,ok&&on1?1:0,on1?'L1':'L1 dévissée')+lamp(500,200,ok&&on2?1:0,'')+T(536,205,on2?'L2':'L2 dévissée',{s:13,b:1,a:'start'})+R_(332,300,56,20,'var(--card)','none',0)+inter(360,310,closed);
 if(!on1)s+=R_(222,72,36,36,'var(--card)','none',0)+C_(240,90,18,'var(--card)','var(--mut)',2);if(!on2)s+=R_(482,182,36,36,'var(--card)','none',0)+C_(500,200,18,'var(--card)','var(--mut)',2);
 if(ok&&elec)s+=electrons([[100,178],[100,90],[500,90],[500,310],[100,310],[100,222]],14,60);return s}
function deriv(on1=1,on2=1,closed=1,elec=1){let s=wire([[100,200],[100,90],[500,90],[500,310],[100,310],[100,200]])+wire([[300,90],[300,310]]);s+=pile(100,200)+R_(180,300,56,20,'var(--card)','none',0)+inter(208,310,closed);
 s+=lamp(300,200,closed&&on1?1:0,'')+lamp(500,200,closed&&on2?1:0,'')+T(336,205,on1?'L1':'L1 dévissée',{s:13,b:1,a:'start'})+T(536,205,on2?'L2':'L2 dévissée',{s:13,b:1,a:'start'});if(!on1)s+=R_(282,182,36,36,'var(--card)','none',0)+C_(300,200,18,'var(--card)','var(--mut)',2);if(!on2)s+=R_(482,182,36,36,'var(--card)','none',0)+C_(500,200,18,'var(--card)','var(--mut)',2);
 if(closed&&elec){s+=electrons([[100,178],[100,90],[300,90]],5,50);if(on1)s+=electrons([[300,90],[300,310]],5,50);if(on2)s+=electrons([[300,90],[500,90],[500,310],[300,310]],8,50);s+=electrons([[300,310],[100,310],[100,222]],5,50)}return s}
function sens(p){let s=serie(1,1,1,1);s+=arrow(320,60,400,60,{c:'var(--matiere)'})+T(360,46,'sens conventionnel : de + vers −, à l’extérieur de la pile',{s:13,b:1,c:'var(--matiere)'});return s}
function court(p){let s=serie(1,1,1,0);const k=seg(p,.3,.5)>0;if(k){s+=wire([[200,90],[200,310]],'var(--matiere)',4)+T(300,360,'court-circuit : le courant passe par le fil, la lampe s’éteint, la pile chauffe !',{s:14,b:1,c:'var(--matiere)'})}return s}
const SLIDES=[SL('Un circuit électrique',10,`<p>Un circuit comporte un <b>générateur</b> (pile), des <b>récepteurs</b> (lampe, moteur), un <b>interrupteur</b> et des fils de connexion. Le courant ne circule que si le circuit est <b>fermé</b>.</p><p>Par convention, le courant sort par la borne + du générateur.</p>`,sens),
 SL('Le circuit en série',11,`<p>Dans un circuit en <b>série</b>, les dipôles forment <b>une seule boucle</b>. Si on dévisse une lampe, le circuit est ouvert : <b>l’autre lampe s’éteint aussi</b>.</p><p>L’ordre des dipôles n’a pas d’importance.</p>`,p=>serie(1,p<.55,1)),
 SL('Le circuit en dérivation',11,`<p>Dans un circuit en <b>dérivation</b>, il y a plusieurs boucles. Les branches sont indépendantes : si on dévisse une lampe, <b>l’autre reste allumée</b>.</p><p>Les prises d’une maison sont montées en dérivation.</p>`,p=>deriv(p<.55,1,1)),
 SL('Danger : le court-circuit',9,`<p>Un fil qui relie directement les deux bornes d’un dipôle le <b>court-circuite</b>. Un court-circuit de la pile est <b>dangereux</b> : le courant devient très intense, les fils chauffent (risque d’incendie).</p>`,court)];
const EXO={vars:()=>({m:PICK([0,1]),u:PICK([1,2])}),stages:[
 QC('Reconnaître le montage',`<p>Observe le schéma.</p>`,'Les deux lampes sont montées :',['en série','en dérivation'],v=>v.m,{},(p,c,v)=>v.m?deriv(1,1,1,0):serie(1,1,1,0)),
 QC('Une lampe dévissée',v=>`<p>Dans ce circuit, on dévisse la lampe L${v.u}.</p>`,'L’autre lampe :',['s’éteint','reste allumée'],v=>v.m,{0:'Revois : y a-t-il un autre chemin pour le courant ?',1:'Revois : y a-t-il un autre chemin pour le courant ?'},(p,c,v)=>v.m?deriv(1,1,1,0):serie(1,1,1,0)),
 QC('La maison',`<p>Dans une maison, quand une ampoule grille, les autres continuent de fonctionner.</p>`,'Les lampes d’une maison sont branchées :',['en dérivation','en série'],0,{},()=>deriv(0,1,1)),
 QC('Sécurité',`<p>Un élève relie avec un fil les deux bornes de la pile.</p>`,'Que se passe-t-il ?',['un court-circuit : la pile chauffe, c’est dangereux','rien de particulier','les lampes brillent plus'],0,{},()=>court(1)),
 QE(['Reconnaître un circuit en série et en dérivation.','Prévoir l’effet d’une lampe dévissée.','Identifier un court-circuit et son danger.'],'Dans <b>Manipuler</b>, monte les lampes d’un escalier !',()=>deriv(1,1,1))]};
const DEF={title:'Choisir le bon montage',kick:'Paillasse virtuelle · deux lampes et une pile',
mission(){return{want:PICK([0,1])}},init(){return{m:0,on1:1,on2:1,k:1,ans:{},tested:0}},
missionHTML:M=>`<p><b>Mission :</b> ${M.want?'dans une chambre, il faut que <b>chaque lampe continue de briller si l’autre grille</b>.':'pour une guirlande simple, on veut que <b>les deux lampes s’éteignent ensemble</b> si l’une est dévissée.'} Choisis le montage, teste en dévissant une lampe, puis valide.</p>`,objs(){return[]},
draw(S){let s=S.m?deriv(S.on1,S.on2,S.k):serie(S.on1,S.on2,S.k);return s+T(300,370,S.m?'montage en dérivation':'montage en série',{s:15,b:1})},
tick(){return true},controls(){return[{label:'Montage',items:[{t:'Série',a:'m0'},{t:'Dérivation',a:'m1'}]},{label:'Tester',items:[{t:'Dévisser / revisser L1',a:'l1'},{t:'Dévisser / revisser L2',a:'l2'},{t:'Interrupteur',a:'k'}]},{label:'Conclure',items:[{t:'Ce montage convient',a:'ok'}]}]},
act(a,S,M,E){if(a==='m0'||a==='m1'){S.m=+a[1];S.on1=S.on2=1;return true}if(a==='l1'){S.on1^=1;S.tested=1;return E.say(S.on1?'L1 revissée.':'L1 dévissée : regarde L2.')}if(a==='l2'){S.on2^=1;S.tested=1;return E.say(S.on2?'L2 revissée.':'L2 dévissée : regarde L1.')}if(a==='k'){S.k^=1;return true}
 if(a==='ok'){S.ans.ok=S.m===M.want;return S.ans.ok?E.ok(M.want?'Exact : en dérivation, chaque lampe a sa propre branche.':'Exact : en série, une seule boucle ; une lampe dévissée ouvre tout le circuit.'):E.err('Teste en dévissant une lampe : le résultat correspond-il à la mission ?','m')}},
hint(S,M){return 'En série, une seule boucle. En dérivation, plusieurs boucles indépendantes.'},
bilan(S){return{items:[[!!S.tested,'Montage testé'],[!!S.ans.ok,'Bon montage choisi']],html:''}},demo:[['f',(S,M,B)=>{B.act('m'+M.want);B.act('l1');B.act('l1');B.act('ok')}]]};
CHAPTER({num:7,level:'college5',theme:'energie',themeName:'5e · '+TN.energie,title:'Le circuit électrique : série et dérivation',slides:SLIDES,exo:EXO,manip:DEF});
}
