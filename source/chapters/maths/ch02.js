{
//@include /home/claude/sites/college/ckit.js
/* Maths du collégien · 2 · Conversions d’unités */
const A='var(--mouvement)',O='var(--matiere)';
const UL=['km','hm','dam','m','dm','cm','mm'],UM=['kg','hg','dag','g','dg','cg','mg'],UV=['kL','hL','daL','L','dL','cL','mL'];
/* tableau de conversion ; digits : chiffres placés, comma : colonne de la virgule (après la colonne) */
function ctab(units,digits={},comma=null,hl=null){const x0=40,cw=74;let s='';units.forEach((u,j)=>{s+=R_(x0+j*cw,110,cw,40,j===hl?'#ffe2b8':'color-mix(in srgb,var(--acc) 10%,var(--card))','var(--ink)',0,1.5)+T(x0+j*cw+cw/2,136,u,{s:16,b:1})+R_(x0+j*cw,150,cw,60,'var(--card)','var(--ink)',0,1.5);
 if(digits[j]!=null)s+=T(x0+j*cw+cw/2,190,digits[j],{s:24,b:1})});if(comma!=null)s+=C_(x0+(comma+1)*cw-4,198,5,O,'none',0);return s}
function principe(p){const k=Math.min(3,Math.floor(p*4));let s=ctab(UL,{3:'2',4:'5',5:'0',6:'0'}.constructor===Object?(k<1?{3:'2',4:'5'}:{3:'2',4:'5',5:'0',6:'0'}):{},k<1?3:k<2?3:6,k<1?3:6);
 s+=T(300,70,k<1?'2,5 m : le chiffre des unités dans la colonne « m »':k<2?'on veut des mm : on complète avec des 0':'on place la virgule après la colonne « mm »',{s:15,b:1});if(k>=3)s+=T(300,270,'2,5 m = 2 500 mm',{s:26,b:1,c:A});return s}
function volumes(p){let s=T(300,60,'Les volumes',{s:18,b:1})+R_(70,100,460,60,'var(--card)','var(--ink)',10)+T(300,138,'1 L = 1 000 mL     1 mL = 1 cm³     1 L = 1 dm³',{s:20,b:1,c:A});
 if(p>.4)s+=R_(70,190,460,60,'var(--card)','var(--ink)',10)+T(300,228,'1 m³ = 1 000 L',{s:20,b:1,c:A});if(p>.7)s+=T(300,300,'une brique de lait : 1 L = 1 dm³ (un cube de 10 cm de côté)',{s:14});return s}
function temps(p){let s=T(300,60,'Les durées ne se convertissent pas avec des 10 !',{s:16,b:1,c:O});const L=[['1 h','= 60 min'],['1 min','= 60 s'],['1 h','= 3 600 s'],['1 jour','= 24 h']];L.forEach(([a,b],i)=>{if(p>=i*.15)s+=T(230,120+i*44,a,{s:20,b:1,a:'end'})+T(250,120+i*44,b,{s:20,a:'start'})});
 if(p>.7)s+=T(300,330,'1,5 h = 1 h 30 min (et non 1 h 50 min !)',{s:16,b:1,c:A});return s}
function vitesses(p){let s=T(300,90,'m/s  →  km/h : × 3,6',{s:28,b:1,c:A})+T(300,150,'km/h  →  m/s : ÷ 3,6',{s:28,b:1,c:A});if(p>.5)s+=T(300,220,'car 1 m/s = 3 600 m par heure = 3,6 km/h',{s:15})+T(300,260,'exemple : 10 m/s = 36 km/h',{s:16,b:1});return s}
const SLIDES=[SL('Le tableau de conversion',13,`<p>Pour les longueurs (m), les masses (g) et les volumes (L), chaque unité est <b>10 fois plus grande</b> que celle à sa droite.</p><p>On place le chiffre des unités dans la colonne de l’unité de départ, on complète avec des 0 si besoin, puis on place la virgule après la colonne de l’unité d’arrivée.</p>`,principe),
 SL('Les volumes',10,`<p>Deux familles d’unités de volume : les litres (L, mL…) et les mètres cubes (m³, dm³, cm³). Il faut retenir les correspondances.</p>`,volumes),
 SL('Les durées',10,`<p>Les durées se convertissent avec 60 (et 24 pour les jours). Attention aux heures décimales : 0,5 h = 30 min.</p>`,temps),
 SL('Les vitesses',9,`<p>Pour passer des m/s aux km/h, on multiplie par 3,6 ; pour l’inverse, on divise par 3,6.</p>`,vitesses)];
const CONV=[()=>{const v=PICK([2.5,0.75,12,0.04,3.2]);return['m','cm',v,v*100,UL,3,5]},()=>{const v=PICK([250,1500,35,4]);return['mm','m',v,v/1000,UL,6,3]},()=>{const v=PICK([1.2,0.5,3.75,0.02]);return['kg','g',v,v*1000,UM,0,3]},
 ()=>{const v=PICK([750,25,1250,5]);return['mg','g',v,v/1000,UM,6,3]},()=>{const v=PICK([1.5,0.33,2,0.25]);return['L','mL',v,v*1000,UV,3,6]},()=>{const v=PICK([330,50,1500,20]);return['mL','L',v,v/1000,UV,6,3]},()=>{const v=PICK([4.2,0.6,15]);return['km','m',v,v*1000,UL,0,3]}];
const EXO={vars:()=>{const c=CONV[Math.floor(Math.random()*CONV.length)]();const c2=CONV[Math.floor(Math.random()*CONV.length)]();return{c,c2,h:PICK([1.5,2.25,0.75,3.5]),ms:PICK([5,10,15,20,25]),kmh:PICK([36,72,90,54]),mL:PICK([250,500,1500])}},stages:[
 QN('Avec le tableau',v=>`<p>Convertis ${fr(v.c[2],3).replace(/,?0+$/,'')} ${v.c[0]} en ${v.c[1]}.</p>`,'Résultat ?',v=>v.c[1],v=>v.c[3],.001,['Place le chiffre des unités dans la colonne « '+'unité de départ » puis complète avec des zéros.'],(p,c,v)=>ctab(v.c[4],{},null,v.c[5])),
 QN('Encore une',v=>`<p>Convertis ${fr(v.c2[2],3).replace(/,?0+$/,'')} ${v.c2[0]} en ${v.c2[1]}.</p>`,'Résultat ?',v=>v.c2[1],v=>v.c2[3],.001,['Utilise le tableau de conversion.'],(p,c,v)=>ctab(v.c2[4],{},null,v.c2[5])),
 QN('Volume',v=>`<p>Un verre contient ${v.mL} mL.</p>`,'Volume en cm³ ?','cm³',v=>v.mL,.001,['1 mL = 1 cm³.'],volumes),
 QN('Durée',v=>`<p>Un trajet dure ${fr(v.h,2)} h.</p>`,'Durée en minutes ?','min',v=>v.h*60,.001,['1 h = 60 min : multiplie par 60.'],temps,(x,V)=>Math.abs(x-V.h*100)<1e-6?'Une heure fait 60 minutes, pas 100 !':null),
 QN('Vitesse',v=>`<p>Un coureur va à ${v.ms} m/s.</p>`,'Vitesse en km/h ?','km/h',v=>v.ms*3.6,.001,['m/s × 3,6 = km/h.'],vitesses),
 QE(['Utiliser le tableau de conversion.','Convertir des volumes, des durées et des vitesses.'],'Dans <b>Manipuler</b>, place toi-même les chiffres dans le tableau.',()=>principe(1))]};
const DEF={title:'Le tableau de conversion',kick:'Paillasse virtuelle · déplacer la virgule',
mission(){const c=CONV[Math.floor(Math.random()*CONV.length)]();return{c}},init(M){return{col:M.c[5],ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> convertis <b>${fr(M.c[2],3).replace(/,?0+$/,'')} ${M.c[0]}</b> en <b>${M.c[1]}</b>. Le nombre est déjà placé (chiffre des unités dans la colonne « ${M.c[0]} »). Déplace la virgule jusqu’à la bonne colonne, puis valide.</p>`,objs(){return[]},
draw(S,M){const U=M.c[4],j0=M.c[5];const str=String(M.c[2]).replace('.',',');const [ent,dec='']=str.split(',');const dig={};
 for(let i=0;i<ent.length;i++)dig[j0-(ent.length-1-i)]=ent[i];for(let i=0;i<dec.length;i++)dig[j0+1+i]=dec[i];
 const lo=Math.min(S.col,...Object.keys(dig).map(Number)),hi=Math.max(S.col,...Object.keys(dig).map(Number));const first=Object.keys(dig).map(Number).filter(k=>dig[k]!=='0'||true);
 const full={};for(let k=Math.min(S.col,...Object.keys(dig).map(Number));k<=Math.max(S.col,...Object.keys(dig).map(Number));k++)full[k]=dig[k]??'0';
 let s=ctab(U,full,S.col,S.col);const read=lire(full,S.col);s+=T(300,280,'on lit : '+read+' '+U[S.col],{s:22,b:1,c:A});return s},
tick(){return false},controls(S,M){return[{label:'Virgule',items:[{t:'◀ vers la gauche',a:'L'},{t:'vers la droite ▶',a:'R'}]},{label:'Vérifier',items:[{t:'Valider la conversion',a:'go'}]}]},
act(a,S,M,E){if(a==='L'){S.col=Math.max(0,S.col-1);return true}if(a==='R'){S.col=Math.min(6,S.col+1);return true}const want=M.c[4].indexOf(M.c[1]);S.ans.ok=S.col===want;
 return S.ans.ok?E.ok('Exact : '+fr(M.c[2],3).replace(/,?0+$/,'')+' '+M.c[0]+' = '+fr(M.c[3],4).replace(/,?0+$/,'')+' '+M.c[1]+'.'):E.err('La virgule se place juste après la colonne de l’unité voulue : '+M.c[1]+'.','col')},
hint(){return 'La virgule se place toujours juste après la colonne de l’unité dans laquelle on veut le résultat.'},
bilan(S){return{items:[[!!S.ans.ok,'Conversion réussie']],html:''}},demo:[['f',(S,M,B)=>{S.col=M.c[4].indexOf(M.c[1]);B.act('go')}]]};
function lire(full,col){const ks=Object.keys(full).map(Number).sort((a,b)=>a-b);let e='',d='';ks.forEach(k=>{if(k<=col)e+=full[k];else d+=full[k]});e=e.replace(/^0+(?=\d)/,'');d=d.replace(/0+$/,'');return (e||'0')+(d?','+d:'')}
CHAPTER({num:2,level:'maths',theme:'mouvement',themeName:'Les maths du collégien',title:'Conversions d’unités',slides:SLIDES,exo:EXO,manip:DEF});
}
