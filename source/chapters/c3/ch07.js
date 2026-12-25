{
//@include /home/claude/sites/college/ckit.js
/* 3e · Chapitre 7 · Puissance et énergie électriques */
const APP=[['lampe LED',8,'💡'],['télévision',100,'📺'],['ordinateur portable',60,'💻'],['bouilloire',2000,'☕'],['radiateur',1500,'🔥'],['réfrigérateur',150,'❄'],['sèche-cheveux',1200,'💨'],['four',2500,'🍕']];
function puis(p){let s=T(300,100,'P = U × I',{s:44,b:1});if(p>.3)s+=T(300,160,'P en watts (W) · U en volts (V) · I en ampères (A)',{s:15,b:1,c:'var(--acc-ink)'});if(p>.6)s+=R_(150,210,300,60,'color-mix(in srgb,var(--energie) 12%,var(--card))','var(--ink)',10)+T(300,247,'plaque : 230 V – 1 200 W',{s:17,b:1});return s}
function energie(p){let s=T(300,100,'E = P × t',{s:44,b:1});if(p>.3)s+=T(300,160,'E en joules (J) si P en W et t en s',{s:15,b:1,c:'var(--acc-ink)'})+T(300,190,'E en kilowattheures (kWh) si P en kW et t en h',{s:15,b:1,c:'var(--acc-ink)'});if(p>.6)s+=T(300,250,'1 kWh = 3 600 000 J',{s:18,b:1});return s}
function compteur(p){let s=R_(200,110,200,180,'#f5f5f0','var(--ink)',14)+R_(230,150,140,50,'#111','#333',6)+T(300,184,'1 2 4 5 7 ,3',{s:20,b:1,c:'#7fffb0'})+T(300,240,'kWh',{s:16,b:1});s+=T(300,340,'Le compteur mesure l’énergie consommée ; on paie environ 0,25 € par kWh.',{s:13,b:1});return s}
function fusible(p){const k=seg(p,.3,.6)>0;let s=wire([[80,200],[80,100],[520,100],[520,300],[80,300],[80,200]])+gen(80,200)+lamp(240,100,1)+lamp(380,100,1)+lamp(520,200,1);s+=R_(270,290,60,20,k?'#f2b0a0':'#ddd')+(k?L_(285,300,315,300,'var(--matiere)',3,'4 3'):L_(275,300,325,300,'var(--ink)',2))+T(300,335,'fusible',{s:12,b:1});
 s+=T(300,50,k?'trop d’appareils : I trop grande, le fusible fond et coupe le circuit':'les appareils d’une maison sont en dérivation',{s:13,b:1,c:k?'var(--matiere)':'var(--ink)'});return s}
const SLIDES=[SL('La puissance',11,`<p>La <b>puissance</b> électrique d’un appareil, en watts (W), est indiquée sur sa plaque signalétique. En courant continu (et pour une lampe ou un radiateur) : <b>P = U × I</b>.</p>`,puis),
 SL('L’énergie électrique',11,`<p>L’énergie consommée par un appareil dépend de sa puissance et de sa durée de fonctionnement : <b>E = P × t</b>. On l’exprime en joules ou en kilowattheures.</p>`,energie),
 SL('Le compteur et la facture',9,`<p>Le compteur électrique mesure l’énergie consommée en kWh. Le fournisseur facture chaque kWh.</p>`,compteur),
 SL('Sécurité : le fusible',10,`<p>Les appareils d’une maison sont branchés en dérivation : plus on en allume, plus l’intensité dans le circuit principal augmente. Un <b>fusible</b> (ou disjoncteur) coupe le courant si l’intensité devient dangereuse.</p>`,fusible)];
const EXO={vars:()=>({a:PICK([1,2,3,4,6]),h:PICK([.5,1,2,3,5]),U:PICK([230]),I:PICK([2,5,8,10])}),stages:[
 QN('Puissance',v=>`<p>Un appareil alimenté sous ${v.U} V est traversé par un courant de ${v.I} A.</p>`,'Sa puissance ?','W',v=>v.U*v.I,.01,['P = U × I.'],puis),
 QN('Énergie en kWh',v=>`<p>Un(e) ${APP[v.a][0]} de ${APP[v.a][1]} W fonctionne ${fr(v.h,1)} h.</p>`,'Énergie consommée ?','kWh',v=>APP[v.a][1]/1000*v.h,.01,['Convertis la puissance en kW : divise par 1 000.','E = P × t.'],energie,(x,V)=>Math.abs(x-APP[V.a][1]*V.h)<1e-6?'Tu as obtenu des Wh : divise par 1 000 pour des kWh.':null),
 QN('Coût',v=>`<p>Le kWh coûte 0,25 €. On consomme ${fr(APP[v.a][1]/1000*v.h,2)} kWh.</p>`,'Coût ?','€',v=>.25*APP[v.a][1]/1000*v.h,.02,['Coût = énergie × prix du kWh.'],compteur),
 QE(['Calculer P = U × I.','Calculer E = P × t en J et en kWh.','Estimer le coût d’une consommation.','Expliquer le rôle du fusible.'],'Dans <b>Manipuler</b>, gère la consommation d’une maison.',()=>fusible(1))]};
const DEF={title:'Éviter que le disjoncteur saute',kick:'Paillasse virtuelle · tableau électrique',
mission(){return{Imax:PICK([20,25,32])}},init(){return{on:{},trip:false,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> le disjoncteur coupe au-delà de <b>${M.Imax} A</b> (sous 230 V). Allume le plus d’appareils possible <b>sans dépasser</b> cette intensité, et en gardant au moins la bouilloire et le four allumés.</p>`,objs(){return[]},
draw(S,M){const P=APP.reduce((a,x,i)=>a+(S.on[i]?x[1]:0),0),I=P/230;let s='';APP.forEach((x,i)=>{const cx=60+(i%4)*140,cy=80+Math.floor(i/4)*120;s+=R_(cx-50,cy-40,120,80,S.on[i]?'color-mix(in srgb,var(--energie) 22%,var(--card))':'var(--card)','var(--ink)',10)+T(cx+10,cy-2,x[0],{s:12,b:1})+T(cx+10,cy+20,x[1]+' W',{s:12})});
 s+=lcd(60,320,220,'P = '+P+' W','#ffd23a')+lcd(320,320,220,'I = '+fr(I,1)+' A',I>M.Imax?'#ff6a5a':'#7fffb0');return s},
tick(){return false},controls(){return[{label:'Appareils',items:APP.map((x,i)=>({t:x[0],a:'o'+i}))},{label:'Conclure',items:[{t:'Configuration terminée',a:'go'}]}]},
act(a,S,M,E){if(a[0]==='o'){const i=+a.slice(1);S.on[i]=!S.on[i];const I=APP.reduce((s,x,j)=>s+(S.on[j]?x[1]:0),0)/230;return I>M.Imax?E.err('Disjoncteur ! I = '+fr(I,1)+' A dépasse '+M.Imax+' A.','I'):true}
 const P=APP.reduce((s,x,j)=>s+(S.on[j]?x[1]:0),0),I=P/230;if(!S.on[3]||!S.on[7])return E.say('Il faut au moins la bouilloire et le four.');if(I>M.Imax)return E.err('Trop d’appareils : I = '+fr(I,1)+' A.','I');
 S.ans.ok=true;return E.ok('Bravo : P = '+P+' W, I = P ÷ U = '+fr(I,1)+' A ≤ '+M.Imax+' A.')},
hint(){return 'I = P ÷ U : additionne les puissances des appareils allumés, puis divise par 230.'},
bilan(S){return{items:[[!!S.ans.ok,'Configuration sans coupure']],html:''}},demo:[['f',(S,M,B)=>{B.act('o3');B.act('o7');let P=4500;[0,2,1,5].forEach(i=>{if((P+APP[i][1])/230<=M.Imax){B.act('o'+i);P+=APP[i][1]}});B.act('go')}]]};
CHAPTER({num:7,level:'c3',theme:'energie',themeName:'3e · '+TN.energie,title:'Puissance et énergie électriques',slides:SLIDES,exo:EXO,manip:DEF});
}
