{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 8 · Le son : émission, propagation, vitesse */
function freq(p){const f=p<.5?1.5:4;let s=wave(40,140,560,40,520/(f*2),now()*6,'var(--ondes)',3)+T(300,80,p<.5?'son grave : fréquence faible':'son aigu : fréquence élevée',{s:15,b:1});
 s+=T(300,240,'fréquence f en hertz (Hz) : nombre de vibrations par seconde',{s:14,b:1,c:'var(--acc-ink)'});return s}
function audible(p){let s='';const X=f=>40+Math.log10(f)/5*520;[[1,20,'infrasons','var(--mut)'],[20,20000,'audibles par l’humain','var(--ondes)'],[20000,100000,'ultrasons','var(--mut)']].forEach(([a,b,t,c])=>s+=R_(X(a),160,X(b)-X(a),50,`color-mix(in srgb,${c} 25%,var(--card))`,'var(--ink)',4)+T((X(a)+X(b))/2,190,t,{s:12,b:1}));
 [20,20000].forEach(f=>s+=T(X(f),235,f+' Hz',{s:12,b:1}));if(p>.5)s+=T(300,300,'chien : jusqu’à 40 000 Hz · chauve-souris : jusqu’à 100 000 Hz',{s:13,c:'var(--mut)'});return s}
function vit(p){let s=T(300,100,'air : 340 m/s',{s:20,b:1})+T(300,150,'eau : 1 500 m/s',{s:20,b:1})+T(300,200,'acier : 5 000 m/s',{s:20,b:1})+T(300,250,'vide : le son ne se propage pas',{s:16,b:1,c:'var(--matiere)'});if(p>.6)s+=T(300,320,'Le son va plus vite dans les solides et les liquides que dans l’air.',{s:14});return s}
function echo(p){const t=now();let s=R_(500,100,60,240,'#a89a86')+C_(90,230,14,'#f2c49a')+R_(82,244,16,40,'#2457b0');const q=(t*.5)%1,x=q<.5?100+q*2*400:500-(q-.5)*2*400;
 s+=`<path d="M${x} 210 Q${x+(q<.5?14:-14)} 230 ${x} 250" style="fill:none;stroke:var(--ondes);stroke-width:3"/>`;s+=T(300,80,'écho : le son revient après avoir rebondi',{s:14,b:1});if(p>.5)s+=T(300,370,'aller-retour : distance = v × t ÷ 2',{s:16,b:1,c:'var(--acc-ink)'});return s}
const SLIDES=[SL('Fréquence d’un son',10,`<p>Un son est une vibration qui se propage. Sa <b>fréquence</b>, en hertz (Hz), est le nombre de vibrations par seconde. Un son grave a une fréquence faible, un son aigu une fréquence élevée.</p>`,freq),
 SL('Sons audibles',9,`<p>L’oreille humaine perçoit les sons de fréquence comprise entre <b>20 Hz et 20 000 Hz</b>. En dessous : infrasons ; au-dessus : ultrasons.</p>`,audible),
 SL('Vitesse du son',10,`<p>Le son a besoin d’un milieu matériel. Sa vitesse dépend du milieu : environ <b>340 m/s dans l’air</b>, 1 500 m/s dans l’eau.</p>`,vit),
 SL('L’écho',10,`<p>Un son qui rebondit sur un obstacle revient : c’est l’<b>écho</b>. Le son fait l’aller et le retour : distance de l’obstacle = v × t ÷ 2. Le sonar des bateaux utilise ce principe.</p>`,echo)];
const EXO={vars:()=>({f:PICK([10,50,440,8000,25000,40000]),t:PICK([2,3,5,10]),te:PICK([.2,.4,.6,1])}),stages:[
 QC('Audible ?',v=>`<p>Un son a une fréquence de ${v.f} Hz.</p>`,'L’humain peut-il l’entendre ?',['oui','non'],v=>v.f>=20&&v.f<=20000?0:1,{},audible),
 QN('Distance parcourue',v=>`<p>Un son se propage dans l’air pendant ${v.t} s.</p>`,'Distance parcourue ?','m',v=>340*v.t,.001,['d = v × t avec v = 340 m/s.'],vit),
 QN('Écho',v=>`<p>Face à une falaise, on entend l’écho ${fr(v.te,1)} s après avoir crié.</p>`,'Distance de la falaise ?','m',v=>340*v.te/2,.001,['Le son fait l’aller-retour.','d = 340 × t ÷ 2.'],echo),
 QE(['Relier fréquence et hauteur d’un son.','Connaître le domaine audible.','Utiliser la vitesse du son et l’écho.'],'Dans <b>Manipuler</b>, mesure la distance d’une falaise.',()=>echo(1))]};
const DEF={title:'À quelle distance est la falaise ?',kick:'Paillasse virtuelle · chronomètre',
mission(){return{d:PICK([85,102,136,170,204,255])}},init(){return{t:-1,stop:null,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> crie face à la falaise, arrête le chronomètre quand l’écho revient, puis calcule la distance (v = 340 m/s).</p>`,objs(){return[]},
draw(S,M){const T0=2*M.d/340;let s=P_('M520 60 L600 60 L600 360 L500 360 Q480 260 520 60 Z','#a89a86')+L_(0,360,600,360,'var(--ink)',3)+C_(90,300,14,'#f2c49a')+R_(82,314,16,40,'#2457b0');
 if(S.t>=0&&S.t<=T0){const q=S.t/T0,x=q<.5?110+q*2*390:500-(q-.5)*2*390;s+=`<path d="M${x} 280 Q${x+(q<.5?14:-14)} 300 ${x} 320" style="fill:none;stroke:var(--ondes);stroke-width:3"/>`}
 if(S.t>=0&&S.t<.4)s+=T(140,260,'Ohé !',{s:18,b:1,a:'start'});if(S.t>=T0&&S.t<T0+.6)s+=T(140,260,'…ohé !',{s:18,b:1,a:'start',c:'var(--mut)'});s+=lcd(220,40,160,fr(S.stop!=null?S.stop:Math.max(0,S.t),2)+' s','#ffd23a');return s},
tick(dt,S,M){if(S.t<0)return false;S.t+=dt;if(S.t>2*M.d/340+1.5)S.t=-1;return true},
controls(S,M){return[{label:'Expérience',items:[{t:'Crier',a:'go'},{t:'Stop à l’écho',a:'stop'}]},{label:'Distance de la falaise',items:[...new Set([M.d,M.d*2,85,136,204,255])].sort((a,b)=>a-b).map(x=>({t:x+' m',a:'d'+x}))}]},
act(a,S,M,E){if(a==='go'){S.t=0;S.stop=null;return E.say('Le son part vers la falaise…')}if(a==='stop'){if(S.t<0&&S.stop==null)return E.say('Crie d’abord.');S.stop=Math.max(0,S.t);return E.say('Durée de l’aller-retour : '+fr(S.stop,2)+' s.')}
 if(a[0]==='d'){const x=+a.slice(1);S.ans.ok=x===M.d;return S.ans.ok?E.ok('Exact : 340 × '+fr(2*M.d/340,2)+' ÷ 2 = '+M.d+' m.'):x===2*M.d?E.err('C’est la distance aller-retour : divise par 2.','d'):E.err('d = 340 × t ÷ 2.','d')}},
hint(){return 'Le son fait l’aller et le retour : on divise par 2.'},
bilan(S,M){return{items:[[S.stop!=null,'Durée mesurée'],[!!S.ans.ok,'Distance trouvée',M.d+' m']],html:''}},demo:[['f',(S,M,B)=>{S.stop=2*M.d/340;B.act('d'+M.d)}]]};
CHAPTER({num:8,level:'college4',theme:'ondes',themeName:'4e · '+TN.ondes,title:'Le son : émission, propagation, vitesse',slides:SLIDES,exo:EXO,manip:DEF});
}
