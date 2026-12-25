{
//@include /home/claude/sites/college/ckit.js
/* Brevet · Chapitre 5 · Sujets types : signaux lumineux et sonores */
function sujet(p){let s=R_(60,60,480,280,'var(--card)','var(--ink)',12)+T(300,95,'Sujet : « L’orage et le sonar »',{s:17,b:1});['1. Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?','2. Distance de l’orage.','3. Le son dans le vide.','4. Profondeur mesurée par un sonar.','5. Un son de 30 kHz est-il audible ?'].forEach((t,i)=>s+=T(90,135+i*40,t,{s:13,a:'start'}));return s}
function orage(p){let s=`<ellipse cx="420" cy="80" rx="110" ry="36" style="fill:#7b8290"/>`+P_('M420 110 L400 170 L430 170 L405 250','none','#ffe14a',5)+R_(60,300,80,60,'#c9a27a')+P_('M50 300 L100 260 L150 300 Z','#b0704a');
 return s+T(300,370,'lumière : 3 × 10⁸ m/s · son : 340 m/s',{s:14,b:1})}
const SLIDES=[SL('Un sujet type',10,`<p>Les exercices sur les signaux portent sur : vitesses de la lumière et du son, d = v × t, écho et sonar (aller-retour), fréquences audibles.</p>`,sujet),
 SL('Rappels utiles',11,`<ul><li>lumière : 3 × 10⁸ m/s ; son : 340 m/s dans l’air, 1 500 m/s dans l’eau ;</li><li>le son ne se propage pas dans le vide ;</li><li>d = v × t ; écho : d = v × t ÷ 2 ;</li><li>audible : de 20 Hz à 20 000 Hz.</li></ul>`,orage)];
const EXO={vars:()=>({t:PICK([3,5,6,9]),ts:PICK([.4,.8,1.2,2]),f:PICK([30000,5000,15])}),stages:[
 QC('Question 1',`<p>Lors d’un orage, l’éclair et le tonnerre sont produits en même temps.</p>`,'On voit l’éclair avant d’entendre le tonnerre car :',['la lumière va beaucoup plus vite que le son','le son va plus vite que la lumière','l’éclair est plus proche'],0,{},orage),
 QN('Question 2',v=>`<p>On compte ${v.t} s entre l’éclair et le tonnerre (v = 340 m/s).</p>`,'Distance de l’orage ?','m',v=>340*v.t,.01,['d = v × t.'],orage),
 QC('Question 3',`<p>Deux astronautes sont dans l’espace, sans radio.</p>`,'Peuvent-ils s’entendre crier ?',['non, le son ne se propage pas dans le vide','oui'],0,{},sujet),
 QN('Question 4',v=>`<p>Un sonar reçoit l’écho ${fr(v.ts,1)} s après l’émission (v = 1 500 m/s dans l’eau).</p>`,'Profondeur ?','m',v=>1500*v.ts/2,.01,['Aller-retour : d = v × t ÷ 2.'],sujet,(x,V)=>Math.abs(x-1500*V.ts)<1e-6?'Divise par 2 : le son fait l’aller-retour.':null),
 QC('Question 5',v=>`<p>Un son a une fréquence de ${v.f} Hz.</p>`,'L’humain l’entend-il ?',['oui','non'],v=>v.f>=20&&v.f<=20000?0:1,{},sujet),
 QE(['Comparer vitesses de la lumière et du son.','Utiliser d = v × t et l’écho.','Domaine audible.'],'',sujet)]};
const EXO2={vars:()=>({d:PICK([150,384000])}),stages:[
 QN('Lune',`<p>La Lune est à 384 000 km ; la lumière va à 300 000 km/s.</p>`,'Durée du trajet ?','s',1.28,.01,['t = d ÷ v.'],QMARK),
 QC('Fréquence',`<p>Un son aigu a une fréquence…</p>`,'Réponse :',['élevée','faible'],0,{},QMARK),
 QE(['S’entraîner sur des questions courtes.'],'',QMARK)]};
CHAPTER({num:5,level:'dnb',theme:'ondes',themeName:'Brevet · '+TN.ondes,title:'Sujets types : signaux lumineux et sonores',slides:SLIDES,exo:EXO,exo2:EXO2});
}
