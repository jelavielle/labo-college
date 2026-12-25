{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 5 · Décrire un mouvement : trajectoire et vitesse */
function traj(p){let s='';const T0=[['rectiligne',i=>[60+i*50,90]],['circulaire',i=>[300+70*Math.cos(i*.6),210+70*Math.sin(i*.6)]],['curviligne',i=>[60+i*50,330-60*Math.sin(i*.4)]]];
 T0.forEach(([n,f],r)=>{if(p<r*.25)return;const k=Math.floor(ease(seg(p,r*.25,r*.25+.3))*10);for(let i=0;i<=k&&i<11;i++){const[x,y]=f(i);s+=dot(x,y,['var(--mouvement)','var(--acc)','var(--energie)'][r],5)}const[x,y]=f(0);s+=T(r===1?300:x+40,r===1?210:y-18,n,{s:14,b:1,a:r===1?'middle':'start'})});return s}
function chrono(p,k='uniforme',hide){let s='';const pos=i=>k==='uniforme'?60+i*48:k==='accéléré'?60+i*i*4.8:60+i*(20-i)*2.6;const n=Math.floor(ease(seg(p,0,.8))*10);
 for(let i=0;i<=n;i++)s+=dot(pos(i),200,'var(--mouvement)',6)+T(pos(i),228,'',{s:10});s+=L_(40,240,560,240,'var(--mut)',1);if(!hide)s+=T(300,140,'mouvement '+k,{s:16,b:1});
 if(p>.85&&!hide)s+=T(300,300,k==='uniforme'?'positions régulièrement espacées : vitesse constante':k==='accéléré'?'écarts de plus en plus grands : la vitesse augmente':'écarts de plus en plus petits : la vitesse diminue',{s:14,c:'var(--mut)'});return s}
function vit(p){let s='';s+=T(300,110,'v = d ÷ t',{s:44,b:1});if(p>.3)s+=T(300,170,'d en mètres (m) · t en secondes (s) · v en m/s',{s:16,b:1,c:'var(--acc-ink)'});if(p>.55)s+=T(300,225,'ou : d en km, t en h → v en km/h',{s:16,b:1});
 if(p>.75){const x=60+((now()*120)%480);s+=R_(x-26,280,52,24,'var(--mouvement)','var(--ink)',6)+C_(x-14,306,6,'#333')+C_(x+14,306,6,'#333')+L_(40,312,560,312)}return s}
function ref(p){let s='';const x=80+ease(seg(p,0,1))*360;s+=L_(40,300,560,300,'var(--ink)',3);s+=R_(x-70,220,140,60,'var(--energie)','var(--ink)',10)+C_(x-40,290,12,'#333')+C_(x+40,290,12,'#333');
 s+=C_(x,205,12,'#f2c49a')+R_(x-10,215,20,30,'#2457b0','var(--ink)',4);s+=C_(500,265,10,'#f2c49a')+R_(493,275,14,25,'#3a8a3a','var(--ink)',3);
 if(p>.4)s+=bubble(40,40,250,'pour le conducteur, le passager est immobile');if(p>.7)s+=bubble(320,40,250,'pour le piéton, le passager bouge');return s}
const SLIDES=[SL('La trajectoire',10,`<p>La <b>trajectoire</b> est l’ensemble des positions occupées successivement par un objet. Elle peut être <b>rectiligne</b> (droite), <b>circulaire</b> (cercle) ou <b>curviligne</b> (courbe quelconque).</p>`,traj),
 SL('Uniforme, accéléré, ralenti',12,`<p>Sur une <b>chronophotographie</b>, on note les positions à intervalles de temps égaux :</p><ul><li>écarts égaux : mouvement <b>uniforme</b> ;</li><li>écarts croissants : mouvement <b>accéléré</b> ;</li><li>écarts décroissants : mouvement <b>ralenti</b>.</li></ul>`,p=>chrono(p,['uniforme','accéléré','ralenti'][Math.min(2,Math.floor(p*3))])),
 SL('La vitesse',10,`<p>La <b>vitesse moyenne</b> est la distance parcourue divisée par la durée du parcours :</p><p style="text-align:center;font-size:20px"><b>v = d ÷ t</b></p><p>Pour passer des m/s aux km/h, on multiplie par 3,6.</p>`,vit),
 SL('Un mouvement est relatif',10,`<p>Un même objet peut être immobile pour un observateur et en mouvement pour un autre : on décrit toujours un mouvement <b>par rapport à un objet de référence</b>.</p>`,ref)];
const EXO={vars:()=>({d:PICK([100,200,400,800,1500]),t:PICK([20,40,50,80,100]),km:PICK([12,30,45,90,150]),h:PICK([.5,1.5,2,3]),k:PICK(['uniforme','accéléré','ralenti'])}),stages:[
 QC('Nature du mouvement',v=>`<p>Voici la chronophotographie d’une bille.</p>`,'Le mouvement est :',['uniforme','accéléré','ralenti'],v=>['uniforme','accéléré','ralenti'].indexOf(v.k),{},(p,c,v)=>chrono(1,v.k,1)),
 QN('Vitesse en m/s',v=>`<p>Un coureur parcourt ${v.d} m en ${v.t} s.</p>`,'Calcule sa vitesse moyenne.','m/s',v=>v.d/v.t,.01,['v = d ÷ t.'],vit),
 QN('Vitesse en km/h',v=>`<p>Un car parcourt ${v.km} km en ${fr(v.h,1)} h.</p>`,'Calcule sa vitesse moyenne.','km/h',v=>v.km/v.h,.01,['v = d ÷ t, avec d en km et t en h.'],vit),
 QC('Relativité',`<p>Tu es assis dans un train qui roule.</p>`,'Par rapport au quai, tu es :',['en mouvement','immobile'],0,{1:'Par rapport au train, oui ; par rapport au quai, tu bouges avec le train.'},()=>ref(.3)),
 QE(['Décrire une trajectoire.','Reconnaître un mouvement uniforme, accéléré ou ralenti.','Calculer une vitesse moyenne v = d ÷ t.','Dire qu’un mouvement dépend de l’objet de référence.'],'Dans <b>Manipuler</b>, chronomètre une petite voiture.',()=>chrono(1,'uniforme'))]};
const DEF={title:'Mesurer la vitesse d’une petite voiture',kick:'Paillasse virtuelle · mètre ruban et chronomètre',
mission(){return{v:PICK([.4,.5,.6,.8,1,1.2])}},init(){return{run:false,t:0,x:0,stop:null,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> la petite voiture roule à vitesse constante sur une piste de <b>2,00 m</b>. Lance-la et le chronomètre, arrête-le à l’arrivée, puis calcule sa vitesse.</p>`,objs(){return[]},
draw(S,M){let s=L_(40,250,560,250,'var(--ink)',3);for(let i=0;i<=10;i++)s+=L_(60+i*48,250,60+i*48,i%5?258:264)+(i%5?'':T(60+i*48,282,fr(i*.2,1)+' m',{s:11,c:'var(--mut)'}));s+=L_(540,150,540,250,'var(--matiere)',3)+T(540,140,'arrivée',{s:12,b:1});
 const x=60+Math.min(2,S.x)*240;s+=R_(x-26,214,52,26,'var(--mouvement)','var(--ink)',6)+C_(x-14,242,6,'#333')+C_(x+14,242,6,'#333');s+=lcd(220,60,160,fr(S.stop!=null?S.stop:S.t,2)+' s','#ffd23a');return s},
tick(dt,S,M){if(!S.run)return false;S.t+=dt;S.x=M.v*S.t;if(S.x>=2.4){S.run=false}return true},
controls(S,M){return[{label:'Expérience',items:[{t:'Lancer',a:'go'},{t:'Stop chrono',a:'stop'}]},{label:'Vitesse',items:[...new Set([M.v,.4,.5,.6,.8,1,1.2])].sort((a,b)=>a-b).map(v=>({t:fr(v,1)+' m/s',a:'v'+v}))}]},
act(a,S,M,E){if(a==='go'){S.run=true;S.t=0;S.x=0;S.stop=null;return true}if(a==='stop'){if(!S.run&&S.stop==null)return E.say('Lance d’abord la voiture.');S.stop=S.t;S.run=false;return E.say(Math.abs(S.x-2)<.15?'Chrono arrêté à '+fr(S.t,2)+' s.':'Arrête le chrono quand la voiture passe la ligne d’arrivée.')}
 if(a[0]==='v'){S.ans.ok=Math.abs(+a.slice(1)-M.v)<1e-9;return S.ans.ok?E.ok('Exact : v = 2,00 m ÷ '+fr(2/M.v,2)+' s = '+fr(M.v,1)+' m/s.'):E.err('v = d ÷ t avec d = 2,00 m et la durée mesurée.','v')}},
hint(){return 'Divise la longueur de la piste par la durée lue sur le chronomètre.'},
bilan(S,M){return{items:[[S.stop!=null,'Durée mesurée'],[!!S.ans.ok,'Vitesse trouvée',fr(M.v,1)+' m/s']],html:''}},demo:[['f',(S,M,B)=>{S.stop=2/M.v;S.x=2;B.act('v'+M.v)}]]};
CHAPTER({num:5,level:'college5',theme:'mouvement',themeName:'5e · '+TN.mouvement,title:'Décrire un mouvement : trajectoire et vitesse',slides:SLIDES,exo:EXO,manip:DEF});
}
