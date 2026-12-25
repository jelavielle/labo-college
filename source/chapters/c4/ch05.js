{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 5 · Vitesse et relativité du mouvement */
const car=(x,y,c='var(--mouvement)')=>R_(x-30,y-22,60,24,c,'var(--ink)',7)+R_(x-16,y-34,32,14,'color-mix(in srgb,'+c+' 60%,#fff)','var(--ink)',4)+C_(x-16,y+3,7,'#333')+C_(x+16,y+3,7,'#333');
function formule(p){let s=T(300,110,'v = d ÷ t',{s:48,b:1});if(p>.3)s+=T(300,170,'d en m et t en s → v en m/s',{s:16,b:1,c:'var(--acc-ink)'})+T(300,200,'d en km et t en h → v en km/h',{s:16,b:1,c:'var(--acc-ink)'});
 if(p>.6)s+=R_(150,240,300,70,'color-mix(in srgb,var(--energie) 12%,var(--card))','var(--ink)',12)+T(300,270,'1 m/s = 3,6 km/h',{s:20,b:1})+T(300,296,'m/s × 3,6 → km/h   ·   km/h ÷ 3,6 → m/s',{s:12});return s}
function relat(p){const x=100+ease(seg(p,0,1))*360;let s=L_(40,300,560,300,'var(--ink)',3)+car(x,288,'var(--energie)')+C_(x+8,252,8,'#f2c49a');s+=C_(520,262,9,'#f2c49a')+R_(513,271,14,28,'#3a8a3a');s+=C_(80,262,9,'#f2c49a')+R_(73,271,14,28,'#2457b0');
 if(p>.3)s+=bubble(30,60,260,'Le passager est immobile par rapport à la voiture.');if(p>.6)s+=bubble(310,60,260,'Il est en mouvement par rapport au piéton.');return s}
function chrono(p,kind,hide){const pos=i=>kind===0?60+i*50:kind===1?60+i*i*5:560-i*(20-i)*2.6-(560-60-250);let s='';const n=Math.floor(ease(seg(p,0,.8))*10);for(let i=0;i<=n;i++)s+=dot([60+i*50,60+i*i*5,60+i*(20-i)*2.6][kind],200,'var(--mouvement)',7);
 s+=L_(40,230,560,230,'var(--mut)',1);if(!hide)s+=T(300,140,['mouvement uniforme','mouvement accéléré','mouvement ralenti'][kind],{s:16,b:1});return s}
const SLIDES=[SL('Calculer une vitesse',11,`<p>La vitesse moyenne se calcule par <b>v = d ÷ t</b>. Pour passer des m/s aux km/h, on multiplie par 3,6 (1 h = 3 600 s et 1 km = 1 000 m).</p>`,formule),
 SL('Uniforme, accéléré, ralenti',10,`<p>Un mouvement est <b>uniforme</b> si la vitesse reste constante, <b>accéléré</b> si elle augmente, <b>ralenti</b> si elle diminue.</p>`,p=>chrono(p,Math.min(2,Math.floor(p*3)))),
 SL('Relativité du mouvement',11,`<p>Le mouvement d’un objet dépend de l’<b>objet de référence</b> choisi. Le passager d’une voiture est immobile par rapport à la voiture et en mouvement par rapport à la route.</p>`,relat)];
const EXO={vars:()=>({d:PICK([150,300,450,600,900]),t:PICK([30,60,90]),ms:PICK([5,10,15,20,25,30]),kmh:PICK([36,54,72,90,108])}),stages:[
 QN('Vitesse en m/s',v=>`<p>Un cycliste parcourt ${v.d} m en ${v.t} s.</p>`,'Vitesse ?','m/s',v=>v.d/v.t,.01,['v = d ÷ t.'],formule),
 QN('Convertir en km/h',v=>`<p>Une voiture roule à ${v.ms} m/s.</p>`,'Sa vitesse en km/h ?','km/h',v=>v.ms*3.6,.01,['m/s × 3,6 = km/h.'],formule),
 QN('Convertir en m/s',v=>`<p>Un train roule à ${v.kmh} km/h.</p>`,'Sa vitesse en m/s ?','m/s',v=>v.kmh/3.6,.01,['km/h ÷ 3,6 = m/s.'],formule),
 QC('Relativité',`<p>Dans un escalator qui monte, Léa reste immobile sur sa marche.</p>`,'Par rapport au sol du magasin, Léa est :',['en mouvement','immobile'],0,{1:'Par rapport à la marche oui ; par rapport au sol, elle monte.'},()=>relat(.2)),
 QE(['Calculer une vitesse v = d ÷ t.','Convertir m/s et km/h.','Décrire un mouvement par rapport à un objet de référence.'],'Dans <b>Manipuler</b>, deviens radar !',()=>formule(1))]};
const DEF={title:'Contrôle radar devant l’école',kick:'Paillasse virtuelle · deux repères et un chronomètre',
mission(){return{v:PICK([8,10,12,14,15,16])}},init(){return{run:false,t:0,t1:null,t2:null,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> deux repères sont espacés de <b>50 m</b>. Mesure la durée mise par la voiture pour aller de l’un à l’autre, calcule sa vitesse en km/h et dis si elle respecte la limite de <b>50 km/h</b>.</p>`,objs(){return[]},
draw(S,M){let s=L_(20,300,580,300,'var(--ink)',3)+L_(150,200,150,320,'var(--matiere)',3)+L_(450,200,450,320,'var(--matiere)',3)+T(150,190,'repère A',{s:12,b:1})+T(450,190,'repère B',{s:12,b:1})+T(300,330,'50 m',{s:13,b:1})+arrow(160,320,440,320,'var(--mut)');
 const x=-40+M.v*S.t*6;s+=car(x,288);s+=lcd(220,60,160,S.t1!=null?fr((S.t2??S.t)-S.t1,2)+' s':'0,00 s','#ffd23a');return s},
tick(dt,S,M){if(!S.run)return false;S.t+=dt;const x=-40+M.v*S.t*6;if(S.t1==null&&x>=150)S.t1=S.t;if(S.t2==null&&x>=450)S.t2=S.t;if(x>640)S.run=false;return true},
controls(){return[{label:'Expérience',items:[{t:'Faire passer la voiture',a:'go'}]},{label:'La voiture…',items:[{t:'respecte la limite',a:'ok1'},{t:'est en excès de vitesse',a:'ok0'}]}]},
act(a,S,M,E){if(a==='go'){S.run=true;S.t=0;S.t1=S.t2=null;return E.say('La voiture arrive…')}if(S.t2==null)return E.say('Mesure d’abord la durée entre A et B.');const kmh=M.v*3.6,ok=kmh<=50;S.ans.ok=(a==='ok1')===ok;
 return S.ans.ok?E.ok('Exact : v = 50 ÷ '+fr(50/M.v,2)+' ≈ '+fr(M.v,1)+' m/s ≈ '+fr(kmh,0)+' km/h.'):E.err('Calcule v = 50 m ÷ durée, puis multiplie par 3,6.','v')},
hint(){return 'v (m/s) = 50 ÷ durée ; v (km/h) = v (m/s) × 3,6.'},
bilan(S,M){return{items:[[S.t2!=null,'Durée mesurée'],[!!S.ans.ok,'Bonne conclusion',fr(M.v*3.6,0)+' km/h']],html:''}},demo:[['f',(S,M,B)=>{S.t1=0;S.t2=50/M.v;B.act(M.v*3.6<=50?'ok1':'ok0')}]]};
CHAPTER({num:5,level:'college4',theme:'mouvement',themeName:'4e · '+TN.mouvement,title:'Vitesse et relativité du mouvement',slides:SLIDES,exo:EXO,manip:DEF});
}
