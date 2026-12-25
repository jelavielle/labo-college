{
//@include /home/claude/sites/college/ckit.js
/* 5e · Chapitre 8 · La lumière : sources et propagation */
const bulb=(x,y)=>`<circle cx="${x}" cy="${y}" r="34" style="fill:rgba(255,220,90,.35)"/>`+C_(x,y,14,'#ffe27a','#c99a1a',2);
function sourcesL(p){let s=sun(120,140,34)+T(120,215,'Soleil',{s:13,b:1})+bulb(300,140)+T(300,215,'lampe',{s:13,b:1})+`<path d="M470 160 Q480 120 470 100 Q490 120 485 160 Z" style="fill:#ffb02e"/>`+R_(466,160,22,40,'#f5efe0')+T(478,215,'bougie',{s:13,b:1});
 s+=T(300,60,'sources primaires : elles produisent leur lumière',{s:14,b:1,c:'var(--energie)'});if(p>.5){s+=C_(160,300,30,'#d8d8d8','var(--ink)',2)+T(160,350,'Lune',{s:13,b:1})+R_(270,275,60,50,'#c7a27a')+T(300,350,'livre',{s:13,b:1})+C_(450,300,26,'#ffcfa8')+T(450,350,'visage',{s:13,b:1});s+=T(300,250,'objets diffusants : ils renvoient la lumière reçue',{s:14,b:1,c:'var(--mut)'})}return s}
function rectil(p){let s=bulb(90,200);const k=ease(seg(p,0,.8));for(let i=-2;i<=2;i++){const a=i*.18;s+=ray(90,200,90+460*k*Math.cos(a),200+460*k*Math.sin(a),'#e8a21a',2.5)}
 s+=T(300,360,'La lumière se propage en ligne droite : on la représente par des rayons.',{s:14,b:1});if(p>.85)s+=T(300,80,'v ≈ 300 000 km/s dans le vide et dans l’air',{s:16,b:1,c:'var(--acc-ink)'});return s}
function ombre(p,d=200,h=40,D=460,show=1){let s=bulb(60,200);const top=200-h/2,bot=200+h/2;const H=h*(D-60)/(d-60);
 s+=R_(d-6,top,12,h,'#555','var(--ink)',3);s+=L_(D,40,D,360,'var(--ink)',4);const yt=200-H/2,yb=200+H/2;
 s+=`<polygon points="${d},${top} ${D},${Math.max(40,yt)} ${D},${Math.min(360,yb)} ${d},${bot}" style="fill:rgba(0,0,0,.12)"/>`;
 s+=ray(60,200,D,Math.max(40,yt),'#e8a21a',1.8)+ray(60,200,D,Math.min(360,yb),'#e8a21a',1.8);s+=L_(D,Math.max(40,yt),D,Math.min(360,yb),'#222',8);
 if(show)s+=T(d,top-12,'objet',{s:12,b:1})+T(D+10,30,'écran',{s:12,b:1,a:'end'})+T(D-20,Math.min(360,yb)+18>380?370:Math.min(360,yb)+18,'ombre portée',{s:12,b:1,a:'end'});return s}
function annee(p){let s=sun(90,200,30)+C_(510,200,16,'#3a6fd8');const k=(now()*.25)%1;s+=C_(lerp(124,494,k),200,5,'#e8a21a','none',0)+L_(124,200,494,200,'var(--mut)',1,'4 6');s+=T(300,150,'8 minutes et 20 secondes',{s:16,b:1})+T(300,260,'150 millions de km',{s:14,c:'var(--mut)'});return s}
const SLIDES=[SL('Sources et objets diffusants',11,`<p>Une <b>source primaire</b> produit la lumière qu’elle émet (Soleil, lampe, flamme). Un <b>objet diffusant</b> renvoie dans toutes les directions une partie de la lumière qu’il reçoit (Lune, livre, visage).</p><p>Pour voir un objet, il faut que de la lumière venant de cet objet entre dans l’œil.</p>`,sourcesL),
 SL('Propagation rectiligne',10,`<p>Dans un milieu transparent et homogène, la lumière se propage <b>en ligne droite</b>. On représente son trajet par un <b>rayon lumineux</b>, une droite fléchée.</p>`,rectil),
 SL('Ombre propre, ombre portée',12,`<p>Un objet opaque éclairé présente une partie sombre, son <b>ombre propre</b>. Il empêche la lumière d’atteindre une zone de l’écran derrière lui : c’est l’<b>ombre portée</b>.</p><p>Plus l’objet est proche de la lampe, plus l’ombre portée est grande.</p>`,p=>ombre(p,lerp(300,150,ease(p)))),
 SL('La vitesse de la lumière',9,`<p>La lumière va très vite : environ <b>300 000 km/s</b>. Elle met tout de même plus de 8 minutes pour venir du Soleil jusqu’à la Terre.</p>`,annee)];
const EXO={vars:()=>({o:PICK([0,1,2,3,4,5]),t:PICK([1,2,4,8])}),stages:[
 QC('Source ou objet diffusant ?',v=>`<p>On considère <b>${['le Soleil','la Lune','une bougie allumée','un écran de cinéma','une lampe torche allumée','une feuille de papier'][v.o]}</b>.</p>`,'C’est :',['une source primaire','un objet diffusant'],v=>[0,1,0,1,0,1][v.o],{},()=>rectil(.6)),
 QC('Taille de l’ombre',`<p>On rapproche l’objet de la lampe, l’écran restant fixe.</p>`,'L’ombre portée devient :',['plus grande','plus petite','identique'],0,{},()=>ombre(1,160)),
 QN('Distance parcourue',v=>`<p>La lumière parcourt environ 300 000 km chaque seconde.</p>`,v=>`Quelle distance parcourt-elle en ${v.t} s ?`,'km',v=>300000*v.t,.001,['Distance = vitesse × durée.'],annee),
 QE(['Distinguer source primaire et objet diffusant.','Représenter la lumière par des rayons rectilignes.','Expliquer l’ombre portée.','Citer la vitesse de la lumière.'],'Dans <b>Manipuler</b>, règle la taille d’une ombre.',()=>ombre(1,200))]};
const DEF={title:'Régler la taille d’une ombre',kick:'Paillasse virtuelle · lampe, objet, écran',
mission(){return{H:PICK([80,100,120,160,200])}},init(){return{d:380,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> l’objet mesure 4 cm. Déplace-le entre la lampe et l’écran pour obtenir une ombre portée de <b>${M.H/10} cm</b> (à 0,5 cm près), puis valide.</p>`,objs(){return[]},
draw(S){const H=40*(460-60)/(S.d-60);let s=ombre(1,S.d,40,460);s+=lcd(200,20,200,'ombre : '+fr(H/10,1)+' cm');s+=T(S.d,385,'lampe-objet : '+Math.round((S.d-60)/10)+' cm',{s:12,c:'var(--mut)'});return s},
tick(){return false},controls(){return[{label:'Déplacer l’objet',items:[{t:'◀◀ vers la lampe',a:'-50'},{t:'◀',a:'-10'},{t:'▶',a:'+10'},{t:'vers l’écran ▶▶',a:'+50'}]},{label:'Conclure',items:[{t:'Valider la position',a:'ok'}]}]},
act(a,S,M,E){if(a==='ok'){const H=40*400/(S.d-60);S.ans.ok=Math.abs(H-M.H)<=5;return S.ans.ok?E.ok('Bravo : ombre de '+fr(H/10,1)+' cm.'):E.err(H<M.H?'Ombre trop petite : rapproche l’objet de la lampe.':'Ombre trop grande : éloigne l’objet de la lampe.','d')}
 S.d=Math.max(110,Math.min(440,S.d+(+a)));return true},
hint(S,M){return 'Plus l’objet est près de la lampe, plus son ombre est grande.'},
bilan(S){return{items:[[!!S.ans.ok,'Ombre de la bonne taille']],html:''}},demo:[['f',(S,M,B)=>{S.d=60+40*400/M.H;B.act('ok')}]]};
CHAPTER({num:8,level:'college5',theme:'ondes',themeName:'5e · '+TN.ondes,title:'La lumière : sources et propagation',slides:SLIDES,exo:EXO,manip:DEF});
}
