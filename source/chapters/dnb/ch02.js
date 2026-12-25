{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Chapitre 2 · Sujets types : matière et transformations */
const water='color-mix(in srgb,var(--ondes) 28%,transparent)';
function bague(p){let s=C_(180,200,60,'none','#d8b030',14)+T(180,300,'bague',{s:13,b:1});s+=R_(330,130,180,140,'var(--card)','var(--ink)',10)+T(420,160,'Doc. : masses volumiques',{s:12,b:1});[['or','19,3 g/cm³'],['argent','10,5 g/cm³'],['cuivre','8,9 g/cm³'],['laiton','8,5 g/cm³']].forEach(([a,b],i)=>s+=T(350,190+i*20,a,{s:12,a:'start'})+T(490,190+i*20,b,{s:12,a:'end'}));return s}
function combu(p){let s=R_(240,110,120,200,'rgba(220,240,250,.4)','var(--ink)',18)+C_(300,250,16,'#222')+`<circle cx="300" cy="250" r="${22+Math.sin(now()*8)*3}" style="fill:rgba(255,120,40,.35)"/>`;s+=T(300,80,'C + O₂ → CO₂',{s:22,b:1});return s}
function sujet(p){let s=R_(60,60,480,280,'var(--card)','var(--ink)',12)+T(300,95,'Sujet : « La bague de grand-mère »',{s:17,b:1});['1. Calculer la masse volumique de la bague.','2. Identifier le métal.','3. Le cuivre noircit à l’air : transformation physique ou chimique ?','4. Écrire l’équation de la combustion du carbone.'].forEach((t,i)=>s+=T(90,140+i*44,t,{s:13,a:'start'}));return s}
const SLIDES=[SL('Un sujet type',10,`<p>Les exercices de chimie du brevet mêlent souvent : masse volumique, transformations physiques ou chimiques, équations de réaction, ions et pH. Voici un sujet complet à traiter dans l’onglet Exercice.</p>`,sujet),
 SL('Rappels utiles',11,`<ul><li>ρ = m ÷ V ; 1 mL = 1 cm³ ;</li><li>transformation chimique : de nouvelles espèces apparaissent ; physique : mêmes espèces (changement d’état, dissolution) ;</li><li>équation ajustée : autant d’atomes de chaque sorte de part et d’autre ;</li><li>pH &lt; 7 acide, = 7 neutre, &gt; 7 basique.</li></ul>`,bague)];
const MET=[['or',19.3],['argent',10.5],['cuivre',8.9],['laiton',8.5]];
const EXO={vars:()=>({k:PICK([0,1,2,3]),V:PICK([.4,.5,.8,1.2])}),stages:[
 QN('Question 1',v=>`<p>La bague a une masse de ${fr(MET[v.k][1]*v.V,2)} g. Plongée dans une éprouvette, elle fait monter l’eau de ${fr(v.V,1)} mL.</p>`,'Masse volumique de la bague ?','g/cm³',v=>MET[v.k][1],.02,['ρ = m ÷ V, avec V = '+'volume d’eau déplacé (1 mL = 1 cm³).'],bague),
 QC('Question 2',v=>`<p>La masse volumique trouvée vaut ${fr(MET[v.k][1],1)} g/cm³.</p>`,'D’après le document, la bague est en :',MET.map(m=>m[0]),v=>v.k,{},bague),
 QC('Question 3',`<p>Un objet en cuivre se couvre d’une couche noire d’oxyde de cuivre.</p>`,'C’est une transformation :',['chimique','physique'],0,{1:'Une nouvelle espèce (oxyde de cuivre) apparaît.'},QMARK),
 QC('Question 4',`<p>Le carbone brûle dans le dioxygène et forme du dioxyde de carbone.</p>`,'L’équation correcte est :',['C + O₂ → CO₂','C + O → CO₂','CO₂ → C + O₂'],0,{},combu),
 QC('Question 5',`<p>Une solution a un pH de 3.</p>`,'Elle est :',['acide','neutre','basique'],0,{},QMARK),
 QE(['Calculer et utiliser une masse volumique.','Distinguer transformation physique et chimique.','Écrire une équation.','Interpréter un pH.'],'',()=>sujet(1))]};
const EXO2={vars:()=>({m:PICK([12,24,36]),ph:PICK([2,5,7,9,12])}),stages:[
 QN('Conservation de la masse',v=>`<p>On brûle ${v.m} g de carbone avec ${v.m*8/3} g de dioxygène (tout réagit).</p>`,'Masse de CO₂ formée ?','g',v=>v.m*11/3,.01,['La masse se conserve.'],combu),
 QC('Ions',`<p>Avec l’hydroxyde de sodium, une solution donne un précipité bleu.</p>`,'Elle contient l’ion :',['Cu²⁺','Fe²⁺','Fe³⁺','Cl⁻'],0,{},QMARK),
 QC('Dilution',v=>`<p>On dilue une solution de pH 2.</p>`,'Son pH :',['augmente vers 7','diminue','ne change pas'],0,{},QMARK),
 QE(['Utiliser la conservation de la masse.','Identifier un ion.','Prévoir l’effet d’une dilution.'],'',()=>sujet(1))]};
CHAPTER({num:2,level:'dnb',theme:'matiere',themeName:'Brevet · '+TN.matiere,title:'Sujets types : matière et transformations',slides:SLIDES,exo:EXO,exo2:EXO2});
}
