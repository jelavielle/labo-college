{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Chapitre 3 · Sujets types : mouvement et forces */
function sujet(p){let s=R_(60,60,480,280,'var(--card)','var(--ink)',12)+T(300,95,'Sujet : « Le saut en parachute »',{s:17,b:1});['1. Nature du mouvement d’après la chronophotographie.','2. Vitesse moyenne de la chute.','3. Poids du parachutiste.','4. Diagramme objet-interaction.','5. Poids sur la Lune.'].forEach((t,i)=>s+=T(90,135+i*40,t,{s:13,a:'start'}));return s}
function chrono(p,k,hide){let s='';for(let i=0;i<9;i++){const y=[40+i*38,40+i*i*4.4,40+i*(18-i)*2.3][k];s+=dot(300,y,'var(--mouvement)',7)}if(!hide)s+=T(420,200,['uniforme','accéléré','ralenti'][k],{s:15,b:1});return s}
function doi(p){let s='';[[300,200,'parachutiste'],[140,100,'Terre'],[460,100,'air'],[300,330,'parachute']].forEach(([x,y,t])=>s+=`<ellipse cx="${x}" cy="${y}" rx="64" ry="26" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`+T(x,y+5,t,{s:13,b:1}));
 s+=L_(250,186,180,122,'var(--ink)',2,'6 5')+L_(350,186,420,122,'var(--ink)',2.5)+L_(300,226,300,304,'var(--ink)',2.5);return s+T(300,40,'trait plein : contact · pointillés : à distance',{s:12,c:'var(--mut)'})}
const SLIDES=[SL('Un sujet type',10,`<p>Les exercices de mécanique du brevet portent sur : nature d’un mouvement, vitesse (v = d ÷ t et conversions), poids (P = m × g), diagramme objet-interaction, interaction gravitationnelle.</p>`,sujet),
 SL('Rappels utiles',11,`<ul><li>v = d ÷ t ; m/s × 3,6 = km/h ;</li><li>P = m × g ; g(Terre) ≈ 9,8 N/kg ; g(Lune) ≈ 1,6 N/kg ;</li><li>la masse ne dépend pas du lieu, le poids si ;</li><li>diagramme objet-interaction : contact (trait plein), à distance (pointillés).</li></ul>`,doi)];
const EXO={vars:()=>({k:PICK([0,1,2]),h:PICK([1000,1200,1500]),t:PICK([20,25,30]),m:PICK([70,80,90])}),stages:[
 QC('Question 1',`<p>Voici la chronophotographie des premières secondes de chute (intervalles de temps égaux).</p>`,'Le mouvement est :',['uniforme','accéléré','ralenti'],v=>v.k,{},(p,c,v)=>chrono(1,v.k,1)),
 QN('Question 2',v=>`<p>Le parachutiste descend de ${v.h} m en ${v.t} s.</p>`,'Vitesse moyenne ?','m/s',v=>v.h/v.t,.01,['v = d ÷ t.'],sujet),
 QN('Question 2 bis',v=>`<p>Sa vitesse moyenne est ${fr(v.h/v.t,1)} m/s.</p>`,'En km/h ?','km/h',v=>v.h/v.t*3.6,.01,['× 3,6.'],sujet),
 QN('Question 3',v=>`<p>Masse du parachutiste équipé : ${v.m} kg ; g = 9,8 N/kg.</p>`,'Son poids ?','N',v=>v.m*9.8,.01,['P = m × g.'],sujet),
 QC('Question 4',`<p>Dans le diagramme objet-interaction, quelle action est à distance ?</p>`,'Réponse :',['celle de la Terre','celle de l’air','celle du parachute'],0,{},doi),
 QN('Question 5',v=>`<p>Sur la Lune, g = 1,6 N/kg.</p>`,v=>`Poids du parachutiste de ${v.m} kg sur la Lune ?`,'N',v=>v.m*1.6,.01,['La masse ne change pas : P = m × g(Lune).'],sujet),
 QE(['Nature d’un mouvement.','Vitesse et conversions.','Poids et masse.','Diagramme objet-interaction.'],'',()=>sujet(1))]};
const EXO2={vars:()=>({d:PICK([42,21,10]),t:PICK([2,3,4])}),stages:[
 QN('Marathon',v=>`<p>Un coureur parcourt ${v.d} km en ${v.t} h.</p>`,'Vitesse moyenne en km/h ?','km/h',v=>v.d/v.t,.01,['v = d ÷ t.'],QMARK),
 QC('Relativité',`<p>Un passager est assis dans un avion en vol.</p>`,'Par rapport à son siège, il est :',['immobile','en mouvement'],0,{},QMARK),
 QC('Gravitation',`<p>La Lune tourne autour de la Terre.</p>`,'Ce mouvement est dû à :',['l’attraction gravitationnelle de la Terre','l’air','le Soleil seulement'],0,{},QMARK),
 QE(['S’entraîner sur des questions courtes.'],'',QMARK)]};
CHAPTER({num:3,level:'dnb',theme:'mouvement',themeName:'Brevet · '+TN.mouvement,title:'Sujets types : mouvement et forces',slides:SLIDES,exo:EXO,exo2:EXO2});
}
