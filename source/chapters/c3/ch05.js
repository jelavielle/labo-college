{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 5 · Énergie cinétique et énergie de position */
function ec(p){let s=T(300,100,'Ec = ½ × m × v²',{s:40,b:1});if(p>.3)s+=T(300,160,'Ec en joules (J) · m en kg · v en m/s',{s:15,b:1,c:'var(--acc-ink)'});if(p>.6)s+=T(300,220,'vitesse × 2 → énergie cinétique × 4',{s:16,b:1,c:'var(--matiere)'})+T(300,250,'d’où des distances de freinage bien plus longues',{s:13,c:'var(--mut)'});return s}
function chute(p){const t=(now()*.5)%1.4,h=Math.max(0,1-t*t),y=80+(1-h)*240,v=Math.sqrt(1-h);let s=L_(100,330,500,330,'var(--ink)',3)+C_(200,y,16,'var(--matiere)');
 s+=R_(330,120,40,200,'var(--card)')+`<rect x="332" y="${320-198*h}" width="36" height="${198*h}" style="fill:var(--ondes)"/>`+T(350,345,'Ep',{s:13,b:1});s+=R_(410,120,40,200,'var(--card)')+`<rect x="412" y="${320-198*v*v}" width="36" height="${198*v*v}" style="fill:var(--matiere)"/>`+T(430,345,'Ec',{s:13,b:1});
 s+=T(300,60,'en tombant, l’énergie de position se convertit en énergie cinétique',{s:14,b:1});return s}
function freinage(p){let s='';[[30,'30 km/h',.25],[50,'50 km/h',.6],[90,'90 km/h',1]].forEach(([v,l,k],i)=>{const y=110+i*90;s+=T(40,y+5,l,{s:14,b:1,a:'start'})+R_(130,y-12,380*k*ease(seg(p,i*.2,i*.2+.4)),24,`color-mix(in srgb,var(--matiere) ${30+i*25}%,var(--card))`,'var(--ink)',4)});
 return s+T(300,380,'distance d’arrêt = distance de réaction + distance de freinage',{s:13,b:1})}
const SLIDES=[SL('L’énergie cinétique',11,`<p>Un objet en mouvement possède une <b>énergie cinétique</b> :</p><p style="text-align:center;font-size:20px"><b>Ec = ½ × m × v²</b></p><p>Elle dépend de la masse et surtout de la vitesse (au carré).</p>`,ec),
 SL('Énergie de position',11,`<p>Un objet en hauteur possède une <b>énergie de position</b> (potentielle), d’autant plus grande qu’il est haut et lourd. Lors d’une chute, elle se convertit en énergie cinétique.</p>`,chute),
 SL('Sécurité routière',10,`<p>Quand la vitesse double, l’énergie cinétique est multipliée par 4 : la distance de freinage est multipliée par 4. La distance d’arrêt = distance de réaction + distance de freinage.</p>`,freinage)];
const EXO={vars:()=>({m:PICK([2,5,60,80,1000,1200]),v:PICK([2,4,10,15,20,25])}),stages:[
 QN('Calculer une énergie cinétique',v=>`<p>Un objet de masse ${v.m} kg se déplace à ${v.v} m/s.</p>`,'Énergie cinétique ?','J',v=>.5*v.m*v.v*v.v,.01,['Ec = ½ × m × v².','N’oublie pas de mettre la vitesse au carré.'],ec,(x,V)=>Math.abs(x-.5*V.m*V.v)<1e-6?'Tu n’as pas mis la vitesse au carré.':Math.abs(x-V.m*V.v*V.v)<1e-6?'Tu as oublié le ½.':null),
 QC('Vitesse doublée',`<p>Une voiture passe de 50 km/h à 100 km/h.</p>`,'Son énergie cinétique est multipliée par :',['4','2','8'],0,{1:'Ec dépend du carré de la vitesse : 2² = 4.'},freinage),
 QC('Conversion',`<p>Une pomme tombe d’un arbre.</p>`,'Pendant la chute :',['l’énergie de position diminue, l’énergie cinétique augmente','les deux énergies augmentent','l’énergie cinétique diminue'],0,{},chute),
 QE(['Calculer Ec = ½ m v².','Décrire la conversion énergie de position → énergie cinétique.','Relier vitesse et distance de freinage.'],'Dans <b>Manipuler</b>, lâche une bille de différentes hauteurs.',()=>chute(1))]};
const DEF={title:'Énergie d’une bille qui tombe',kick:'Paillasse virtuelle : chute libre',
mission(){return{h:PICK([1,2,3,5]),m:PICK([.1,.2,.5])}},init(){return{t:-1,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> la bille de ${M.m*1000} g est lâchée de <b>${M.h} m</b>. Lâche-la : la vitesse est mesurée juste avant le sol. Calcule son énergie cinétique à l’arrivée.</p>`,objs(){return[]},
draw(S,M){const g=9.8,T0=Math.sqrt(2*M.h/g),t=S.t<0?0:Math.min(S.t,T0),y=60+(.5*g*t*t)/M.h*260,v=g*t;let s=L_(80,330,520,330,'var(--ink)',3)+L_(120,60,120,320,'var(--mut)',1,'4 4')+T(110,190,M.h+' m',{s:13,b:1,a:'end'})+C_(200,y,12,'var(--matiere)');
 s+=lcd(330,100,200,'v = '+fr(S.t>=T0?g*T0:v,2)+' m/s');return s},
tick(dt,S,M){if(S.t<0)return false;S.t+=dt*.6;return S.t<Math.sqrt(2*M.h/9.8)+.5},
controls(S,M){const v=Math.sqrt(2*9.8*M.h),E=.5*M.m*v*v,o=[...new Set([E,.5*M.m*v,M.m*v*v,E*2].map(x=>Math.round(x*100)/100))].sort((a,b)=>a-b);return[{label:'Expérience',items:[{t:'Lâcher la bille',a:'go'}]},{label:'Énergie cinétique au sol',items:o.map(x=>({t:fr(x,2)+' J',a:'e'+x}))}]},
act(a,S,M,E){if(a==='go'){S.t=0;S.go=1;return true}if(!S.go)return E.say('Lâche d’abord la bille.');const v=Math.sqrt(2*9.8*M.h),Ec=Math.round(.5*M.m*v*v*100)/100;S.ans.ok=Math.abs(+a.slice(1)-Ec)<1e-6;
 return S.ans.ok?E.ok('Exact : Ec = ½ × '+fr(M.m,1)+' × '+fr(v,2)+'² ≈ '+fr(Ec,2)+' J.'):E.err('Ec = ½ × m × v², avec m en kg.','e')},
hint(){return 'La masse doit être en kg (100 g = 0,1 kg) et la vitesse au carré.'},
bilan(S){return{items:[[!!S.go,'Bille lâchée'],[!!S.ans.ok,'Énergie calculée']],html:''}},demo:[['a','go'],['f',(S,M,B)=>{const v=Math.sqrt(2*9.8*M.h);B.act('e'+Math.round(.5*M.m*v*v*100)/100)}]]};
CHAPTER({num:5,level:'c3',theme:'energie',themeName:'3e · '+TN.energie,title:'Énergie cinétique et énergie de position',slides:SLIDES,exo:EXO,manip:DEF});
}
