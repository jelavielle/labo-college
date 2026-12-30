{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 8 · Signaux lumineux et sonores pour communiquer */
function signaux(p){const t=now();let s=R_(70,160,50,90,'#333','var(--ink)',8);['#e0453a','#f2b52a','#3fae4a'].forEach((c,i)=>s+=C_(95,180+i*25,9,Math.floor(t)%3===i?c:'#555','none',0));s+=T(95,280,'feu tricolore',{s:12,b:1});
 s+=R_(260,180,80,40,'#e9e6df')+T(300,205,'... --- ...',{s:14,b:1})+T(300,280,'morse (SOS)',{s:12,b:1});s+=wave(420,200,560,20,25,t*8,'var(--ondes)',2.5)+T(490,280,'onde sonore, radio',{s:12,b:1});
 return s+T(300,80,'un signal transporte une information d’un émetteur vers un récepteur',{s:14,b:1})}
function vitesses(p){let s=T(300,110,'lumière (vide, air) : 300 000 km/s = 3 × 10⁸ m/s',{s:16,b:1,c:'#e8a21a'})+T(300,160,'son (air) : 340 m/s',{s:16,b:1,c:'var(--ondes)'});if(p>.5)s+=T(300,230,'d = v × t',{s:36,b:1})+T(300,280,'durée de propagation : t = d ÷ v',{s:14});return s}
function fibre(p){const t=now();let s=R_(60,180,480,40,'color-mix(in srgb,var(--ondes) 12%,var(--card))','var(--ink)',20);let d='';for(let x=60;x<=540;x+=40)d+=(x===60?'M':'L')+x+' '+((x/40)%2?184:216);s+=P_(d,'none','#e8a21a',2);
 const q=(t*.4)%1;s+=C_(60+480*q,200+(Math.floor(q*12)%2?-14:14)*(((q*12)%1)*2-1),4,'#e8a21a','none',0);return s+T(300,140,'fibre optique : la lumière est guidée par réflexions',{s:14,b:1})}
function freq(p){let s='';const L=[['infrasons',' < 20 Hz'],['audibles','20 Hz – 20 kHz'],['ultrasons','> 20 kHz']];L.forEach(([a,b],i)=>s+=R_(40+i*180,170,170,60,`color-mix(in srgb,var(--ondes) ${15+i*15}%,var(--card))`,'var(--ink)',8)+T(125+i*180,197,a,{s:14,b:1})+T(125+i*180,218,b,{s:12}));
 return s+T(300,300,'échographie et sonar utilisent les ultrasons',{s:13,b:1})}
const SLIDES=[SL('Signaux et information',10,`<p>Un <b>signal</b> lumineux ou sonore transporte une information d’un émetteur vers un récepteur : feux, morse, sirène, wifi, radio, fibre optique…</p>`,signaux),
 SL('Vitesses de propagation',11,`<p>La lumière se propage à 3 × 10⁸ m/s dans le vide (et presque autant dans l’air). Le son se propage à environ 340 m/s dans l’air et ne se propage pas dans le vide. On utilise <b>d = v × t</b>.</p>`,vitesses),
 SL('Fréquences sonores',9,`<p>La fréquence d’un son se mesure en hertz (Hz). L’oreille humaine entend de 20 Hz à 20 000 Hz. Au-delà : ultrasons (sonar, échographie).</p>`,freq),
 SL('La fibre optique',9,`<p>Dans une fibre optique, la lumière est guidée sur de grandes distances : elle transporte des données (internet) à très grande vitesse.</p>`,fibre)];
const EXO={vars:()=>({d:PICK([680,1020,1700,3400]),dl:PICK([384000,150000000]),t:PICK([.2,.5,1.5,4])}),stages:[
 QN('Durée du son',v=>`<p>Un son parcourt ${v.d} m dans l’air (v = 340 m/s).</p>`,'Durée de propagation ?','s',v=>v.d/340,.01,['t = d ÷ v.'],vitesses),
 QN('Lumière Terre-Lune',`<p>La Lune est à 384 000 km. La lumière va à 300 000 km/s.</p>`,'Durée du trajet de la lumière Terre-Lune ?','s',384000/300000,.01,['t = d ÷ v.'],vitesses),
 QN('Sonar',v=>`<p>Un sonar reçoit l’écho ${fr(v.t,1)} s après l’émission. Dans l’eau, v = 1 500 m/s.</p>`,'Profondeur du fond ?','m',v=>1500*v.t/2,.01,['Le signal fait l’aller-retour.','d = v × t ÷ 2.'],freq,(x,V)=>Math.abs(x-1500*V.t)<1e-6?'C’est la distance aller-retour : divise par 2.':null),
 QE(['Décrire un signal et son trajet.','Utiliser d = v × t pour la lumière et le son.','Connaître le domaine des sons audibles.'],'Dans <b>Manipuler</b>, envoie un message en morse.',()=>signaux(1))]};
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
const WORDS=['SOS','LABO','SON','ONDE','PHARE','RADIO','LUNE'];
const DEF={title:'Envoyer un message en morse',kick:'Paillasse virtuelle : lampe de signalisation',
mission(){return{w:PICK(WORDS)}},init(){return{cur:'',out:[],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> envoie le mot <b>${M.w}</b> en morse avec la lampe : point = flash court, trait = flash long ; « lettre suivante » entre deux lettres.</p>`,objs(){return[]},
draw(S,M){let s='';const tab=Object.entries(MORSE).filter(([l])=>M.w.includes(l));tab.forEach(([l,c],i)=>s+=T(60+i*90,60,l+' : '+c,{s:15,b:1,a:'start'}));const k=M.w.length;
 s+=C_(300,170,40,S.flash>0?'#ffe14a':'#555','var(--ink)',3);s+=T(300,260,S.out.join(' ')+(S.cur?' '+S.cur:''),{s:22,b:1});s+=T(300,300,'lettres envoyées : '+S.out.map(c=>Object.keys(MORSE).find(l=>MORSE[l]===c)||'?').join(''),{s:15,b:1,c:'var(--acc-ink)'});return s},
tick(dt,S){if(S.flash>0){S.flash-=dt;return true}return false},controls(){return[{label:'Lampe',items:[{t:'· point',a:'.'},{t:'— trait',a:'-'},{t:'Lettre suivante',a:'n'},{t:'Effacer',a:'raz'}]},{label:'Envoyer',items:[{t:'Message terminé',a:'go'}]}]},
act(a,S,M,E){if(a==='.'||a==='-'){S.cur+=a;S.flash=a==='.'?.2:.6;return true}if(a==='raz'){S.cur='';S.out=[];return true}if(a==='n'){if(S.cur){S.out.push(S.cur);S.cur=''}return true}
 if(S.cur){S.out.push(S.cur);S.cur=''}const word=S.out.map(c=>Object.keys(MORSE).find(l=>MORSE[l]===c)||'?').join('');S.ans.ok=word===M.w;return S.ans.ok?E.ok('Message reçu : '+word+' !'):E.err('Le récepteur a lu « '+word+' ». Vérifie chaque lettre dans le tableau.','m')},
hint(){return 'Utilise le tableau en haut : envoie les signes d’une lettre, puis « lettre suivante ».'},
bilan(S){return{items:[[!!S.ans.ok,'Message transmis']],html:''}},demo:[['f',(S,M,B)=>{for(const l of M.w){for(const c of MORSE[l])B.act(c);B.act('n')}B.act('go')}]]};
CHAPTER({num:8,level:'c3',theme:'ondes',themeName:'3e · '+TN.ondes,title:'Signaux lumineux et sonores pour communiquer',slides:SLIDES,exo:EXO,manip:DEF});
}
