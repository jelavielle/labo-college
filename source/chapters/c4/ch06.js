{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 6 · Forces et actions mécaniques */
const F=(x,y,dx,dy,c='var(--matiere)',lab='')=>{const x2=x+dx,y2=y+dy,a=Math.atan2(dy,dx);return L_(x,y,x2-Math.cos(a)*10,y2-Math.sin(a)*10,c,4)+`<path d="M${x2} ${y2} L${x2-Math.cos(a-.4)*16} ${y2-Math.sin(a-.4)*16} L${x2-Math.cos(a+.4)*16} ${y2-Math.sin(a+.4)*16} Z" style="fill:${c}"/>`+C_(x,y,4,c,'none',0)+(lab?T(x2+14*Math.sign(dx||1),y2+(dy>0?18:-8),lab,{s:14,b:1,c,a:dx<0?'end':'start'}):'')};
function actions(p){let s='';s+=R_(80,150,80,60,'#c9a27a')+P_('M40 180 L80 180','none','var(--ink)',3)+T(120,240,'pousser : contact',{s:13,b:1});s+=C_(300,170,22,'#bbb')+R_(275,250,50,16,'#d33')+T(300,240,'',{});
 s+=`<path d="M300 192 L300 248" style="stroke:var(--mut);stroke-width:1.5;stroke-dasharray:4 4"/>`+T(300,300,'aimant : à distance',{s:13,b:1});s+=C_(480,140,20,'#3a6fd8')+L_(400,320,560,320,'var(--ink)',3)+T(480,300,'la Terre attire : à distance',{s:13,b:1});
 if(p>.6)s+=T(300,370,'action de contact ou action à distance',{s:15,b:1,c:'var(--acc-ink)'});return s}
function modele(p){let s=L_(150,80,450,80,'var(--ink)',4)+L_(300,80,300,180,'var(--ink)',2)+C_(300,210,30,'#c87533');const k=ease(seg(p,.2,.6));s+=F(300,180,0,-110*k,'var(--matiere)',k>.9?'F (fil)':'');if(p>.6)s+=F(300,210,0,110,'var(--ondes)','P (Terre)');
 s+=T(470,180,'direction : verticale',{s:12,a:'start'})+T(470,202,'sens : vers le haut',{s:12,a:'start'})+T(470,224,'point d’application',{s:12,a:'start'})+T(470,246,'valeur (en newtons, N)',{s:12,a:'start'});return s}
function doi(p){let s='';const B=[[300,200,'balle'],[150,110,'main'],[450,110,'Terre'],[300,330,'air']];B.forEach(([x,y,t],i)=>{if(p<i*.2)return;s+=`<ellipse cx="${x}" cy="${y}" rx="58" ry="28" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`+T(x,y+5,t,{s:14,b:1})});
 if(p>.3)s+=L_(250,186,190,128,'var(--ink)',2.5)+T(200,170,'contact',{s:11,c:'var(--mut)'});if(p>.5)s+=L_(350,186,410,128,'var(--ink)',2,'6 5')+T(400,170,'à distance',{s:11,c:'var(--mut)'});if(p>.7)s+=L_(300,228,300,302,'var(--ink)',2.5);return s}
const SLIDES=[SL('Les actions mécaniques',10,`<p>Une action mécanique peut mettre un objet en mouvement, modifier son mouvement ou le déformer. Elle est <b>de contact</b> (pousser, tirer) ou <b>à distance</b> (aimant, attraction de la Terre).</p>`,actions),
 SL('Le diagramme objet-interaction',11,`<p>On représente l’objet étudié au centre, entouré des objets qui agissent sur lui. Un trait plein indique une action de contact, un trait pointillé une action à distance.</p>`,doi),
 SL('Modéliser par une force',12,`<p>Une action mécanique est modélisée par une <b>force</b>, représentée par une flèche :</p><ul><li>son origine : le point d’application ;</li><li>sa direction et son sens ;</li><li>sa longueur, proportionnelle à sa <b>valeur</b> en newtons (N).</li></ul>`,modele)];
const EXO={vars:()=>({a:PICK([0,1,2,3]),n:PICK([2,3,4,5,6])}),stages:[
 QC('Contact ou distance ?',v=>`<p>${['Le pied frappe le ballon.','Un aimant attire un clou.','La Terre attire une pomme.','Le vent pousse une voile.'][v.a]}</p>`,'C’est une action :',['de contact','à distance'],v=>[0,1,1,0][v.a],{},actions),
 QN('Échelle',v=>`<p>Échelle : 1 cm pour 1 N. Une flèche mesure ${v.n} cm.</p>`,'Valeur de la force ?','N',v=>v.n,.001,['1 cm représente 1 N.'],(p,c,v)=>F(150,200,v.n*50,0,'var(--matiere)','F')),
 QC('Le poids',`<p>On modélise l’action de la Terre sur une pomme.</p>`,'La flèche est dirigée :',['verticalement vers le bas','verticalement vers le haut','horizontalement'],0,{},()=>modele(.1)),
 QE(['Distinguer actions de contact et à distance.','Construire un diagramme objet-interaction.','Représenter une force par une flèche.'],'Dans <b>Manipuler</b>, dessine des forces.',()=>modele(1))]};
const SIT=[{t:'Une boule est suspendue à un fil. Le fil exerce une force de 3 N.',o:[300,170],d:'u',v:3,draw:()=>L_(150,60,450,60,'var(--ink)',4)+L_(300,60,300,170)+C_(300,200,30,'#c87533')},
 {t:'Un enfant tire une luge vers la droite avec une force de 4 N.',o:[340,250],d:'r',v:4,draw:()=>R_(180,250,160,30,'#b0704a')+L_(40,300,560,300,'var(--ink)',3)},
 {t:'La Terre attire un livre posé sur la table : son poids vaut 5 N.',o:[300,230],d:'d',v:5,draw:()=>R_(250,200,100,30,'#2457b0')+L_(150,240,450,240,'var(--ink)',5)},
 {t:'Un ressort pousse une bille vers la gauche avec une force de 2 N.',o:[250,220],d:'l',v:2,draw:()=>C_(230,220,20,'#bbb')+P_('M270 220 l10 -15 l10 30 l10 -30 l10 30 l10 -30 l10 15 L420 220','none','var(--ink)',2.5)+L_(420,180,420,260,'var(--ink)',5)}];
const DV={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const DEF={title:'Représenter une force',kick:'Paillasse virtuelle · échelle 1 cm ↔ 1 N',
mission(){return{s:PICK([0,1,2,3])}},init(){return{d:null,v:1,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> ${SIT[M.s].t} Choisis la direction, le sens et la longueur de la flèche (échelle : <b>1 carreau = 1 N</b>).</p>`,objs(){return[]},
draw(S,M){const Z=SIT[M.s];let s='';for(let x=0;x<=600;x+=30)s+=L_(x,0,x,400,'color-mix(in srgb,var(--mut) 18%,transparent)',1);for(let y=0;y<=400;y+=30)s+=L_(0,y,600,y,'color-mix(in srgb,var(--mut) 18%,transparent)',1);s+=Z.draw();
 if(S.d){const[dx,dy]=DV[S.d];s+=F(Z.o[0],Z.o[1],dx*S.v*30,dy*S.v*30,'var(--matiere)',fr(S.v,0)+' N')}else s+=C_(Z.o[0],Z.o[1],5,'var(--matiere)','none',0);return s},
tick(){return false},controls(){return[{label:'Sens',items:[{t:'↑',a:'du'},{t:'↓',a:'dd'},{t:'←',a:'dl'},{t:'→',a:'dr'}]},{label:'Longueur',items:[{t:'− 1 carreau',a:'v-'},{t:'+ 1 carreau',a:'v+'}]},{label:'Vérifier',items:[{t:'Valider la force',a:'go'}]}]},
act(a,S,M,E){const Z=SIT[M.s];if(a[0]==='d'){S.d=a[1];return true}if(a==='v-'){S.v=Math.max(1,S.v-1);return true}if(a==='v+'){S.v=Math.min(8,S.v+1);return true}
 if(a==='go'){if(!S.d)return E.say('Choisis d’abord un sens.');if(S.d!==Z.d)return E.err('Le sens n’est pas le bon : relis la situation.','d');if(S.v!==Z.v)return E.err('La longueur ne correspond pas à la valeur : 1 carreau = 1 N.','v');S.ans.ok=true;return E.ok('Bravo : la force est bien représentée.')}},
hint(){return 'Une force a un point d’application, une direction, un sens et une valeur (la longueur de la flèche).'},
bilan(S){return{items:[[!!S.ans.ok,'Force correctement représentée']],html:''}},demo:[['f',(S,M,B)=>{const Z=SIT[M.s];B.act('d'+Z.d);S.v=Z.v;B.act('go')}]]};
CHAPTER({num:6,level:'college4',theme:'mouvement',themeName:'4e · '+TN.mouvement,title:'Forces et actions mécaniques',slides:SLIDES,exo:EXO,manip:DEF});
}
