{
//@include /home/claude/sites/college/ckit.js
/* 4e · Chapitre 7 · Intensité et tension : les lois des circuits */
function serie(vals,elec=1){let s=wire([[100,200],[100,90],[500,90],[500,310],[100,310],[100,200]]);s+=pile(100,200)+lamp(240,90,1,'L1')+lamp(500,200,1,'')+T(536,205,'L2',{s:13,b:1,a:'start'});
 if(vals)s+=meter(380,90,'A',vals.I)+meter(240,165,'V',vals.U1)+L_(218,165,212,95,'var(--mut)',1.5)+L_(262,165,268,95,'var(--mut)',1.5);if(elec)s+=electrons([[100,178],[100,90],[500,90],[500,310],[100,310],[100,222]],14,55);return s}
function deriv(vals){let s=wire([[100,200],[100,90],[500,90],[500,310],[100,310],[100,200]])+wire([[300,90],[300,310]]);s+=pile(100,200)+lamp(300,200,1,'')+lamp(500,200,1,'')+T(336,205,'L1',{s:13,b:1,a:'start'})+T(536,205,'L2',{s:13,b:1,a:'start'});
 if(vals)s+=meter(200,90,'A',vals.I)+meter(300,260,'A',vals.I1)+meter(500,260,'A',vals.I2);return s}
function appareils(p){let s=serie(null,1);s+=meter(380,90,'A')+T(380,50,'ampèremètre : en série',{s:13,b:1,c:'var(--acc-ink)'});if(p>.5)s+=meter(240,165,'V')+L_(218,165,212,95,'var(--mut)',1.5)+L_(262,165,268,95,'var(--mut)',1.5)+T(240,215,'voltmètre : en dérivation',{s:13,b:1,c:'var(--acc-ink)'});return s}
const SLIDES=[SL('Mesurer I et U',11,`<p>L’<b>intensité</b> I du courant se mesure en ampères (A) avec un <b>ampèremètre</b> branché <b>en série</b>. La <b>tension</b> U se mesure en volts (V) avec un <b>voltmètre</b> branché <b>en dérivation</b> aux bornes du dipôle.</p>`,appareils),
 SL('Lois du circuit en série',12,`<p>En série :</p><ul><li><b>l’intensité est la même</b> en tout point du circuit ;</li><li><b>les tensions s’additionnent</b> : U(générateur) = U₁ + U₂ (loi d’additivité).</li></ul>`,p=>serie({I:'0,15 A',U1:'2,5 V'})+(p>.5?T(300,370,'U pile = 6,0 V = 2,5 V + 3,5 V',{s:15,b:1}):'')),
 SL('Lois du circuit en dérivation',12,`<p>En dérivation :</p><ul><li><b>la tension est la même</b> aux bornes des branches ;</li><li><b>les intensités s’additionnent</b> : I = I₁ + I₂ (loi des nœuds).</li></ul>`,p=>deriv({I:'0,50 A',I1:'0,30 A',I2:'0,20 A'})+(p>.5?T(300,370,'I = 0,30 A + 0,20 A = 0,50 A',{s:15,b:1}):''))];
const EXO={vars:()=>({UG:PICK([4.5,6,9,12]),U1:PICK([1.5,2,2.5,3]),I1:PICK([.1,.2,.25,.3]),I2:PICK([.15,.2,.35,.4]),I:PICK([.12,.2,.25])}),stages:[
 QC('Brancher un voltmètre',`<p>On veut mesurer la tension aux bornes d’une lampe.</p>`,'Le voltmètre se branche :',['en dérivation, aux bornes de la lampe','en série avec la lampe'],0,{},()=>serie(null,0)),
 QN('Additivité des tensions',v=>`<p>Circuit en série : pile de ${fr(v.UG,1)} V, U₁ = ${fr(v.U1,1)} V aux bornes de L1.</p>`,'Tension U₂ aux bornes de L2 ?','V',v=>v.UG-v.U1,.001,['En série : U pile = U₁ + U₂.'],()=>serie(null,0)),
 QN('Loi des nœuds',v=>`<p>Circuit en dérivation : I₁ = ${fr(v.I1,2)} A, I₂ = ${fr(v.I2,2)} A.</p>`,'Intensité I dans la branche principale ?','A',v=>v.I1+v.I2,.001,['En dérivation : I = I₁ + I₂.'],()=>deriv(null)),
 QN('Série : intensité',v=>`<p>Circuit en série : l’ampèremètre placé avant L1 indique ${fr(v.I,2)} A.</p>`,'Intensité entre L1 et L2 ?','A',v=>v.I,.001,['En série, l’intensité est la même partout.'],()=>serie(null,0)),
 QE(['Brancher un ampèremètre et un voltmètre.','Utiliser les lois de l’intensité et de la tension en série et en dérivation.'],'Dans <b>Manipuler</b>, mesure des tensions dans un circuit en série.',()=>appareils(1))]};
const DEF={title:'Vérifier la loi d’additivité des tensions',kick:'Paillasse virtuelle · voltmètre',
mission(){const UG=PICK([4.5,6,9]),U1=Math.round(UG*PICK([.3,.4,.45,.55,.6])*10)/10;return{UG,U1,U2:Math.round((UG-U1)*10)/10}},init(){return{at:null,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> branche le voltmètre aux bornes de la pile puis de L1. Déduis-en la tension aux bornes de <b>L2</b> sans la mesurer.</p>`,objs(){return[]},
draw(S,M){let s=serie(null,1);if(S.at){const P={G:[100,200,'pile',M.UG],L1:[240,90,'L1',M.U1]}[S.at];s+=C_(P[0]+(S.at==='G'?-60:0),P[1]+(S.at==='G'?0:70),24,'var(--card)','var(--ink)',2.5)+T(P[0]+(S.at==='G'?-60:0),P[1]+(S.at==='G'?6:76),'V',{s:16,b:1})+(S.at==='L1'?L_(222,160,214,96,'var(--mut)',1.5)+L_(258,160,266,96,'var(--mut)',1.5):L_(40,190,90,180,'var(--mut)',1.5)+L_(40,210,108,214,'var(--mut)',1.5))+lcd(380,330,170,'U = '+fr(P[3],1)+' V')}return s},
tick(){return true},controls(S,M){const o=[...new Set([M.U2,Math.round((M.U2+.5)*10)/10,M.UG,M.U1])].sort((a,b)=>a-b);return[{label:'Voltmètre aux bornes de…',items:[{t:'la pile',a:'mG'},{t:'L1',a:'mL1'}]},{label:'Tension aux bornes de L2',items:o.map(x=>({t:fr(x,1)+' V',a:'u'+x}))}]},
act(a,S,M,E){if(a==='mG'){S.at='G';S.g=1;return E.say('U(pile) = '+fr(M.UG,1)+' V.')}if(a==='mL1'){S.at='L1';S.l=1;return E.say('U₁ = '+fr(M.U1,1)+' V.')}
 if(a[0]==='u'){if(!S.g||!S.l)return E.say('Fais d’abord les deux mesures.');S.ans.ok=Math.abs(+a.slice(1)-M.U2)<1e-6;return S.ans.ok?E.ok('Exact : U₂ = '+fr(M.UG,1)+' − '+fr(M.U1,1)+' = '+fr(M.U2,1)+' V.'):E.err('En série : U pile = U₁ + U₂.','u')}},
hint(){return 'U₂ = U pile − U₁.'},
bilan(S,M){return{items:[[!!(S.g&&S.l),'Deux tensions mesurées'],[!!S.ans.ok,'U₂ déduite',fr(M.U2,1)+' V']],html:''}},demo:[['a','mG'],['a','mL1'],['f',(S,M,B)=>B.act('u'+M.U2)]]};
CHAPTER({num:7,level:'college4',theme:'energie',themeName:'4e · '+TN.energie,title:'Intensité et tension : les lois des circuits',slides:SLIDES,exo:EXO,manip:DEF});
}
