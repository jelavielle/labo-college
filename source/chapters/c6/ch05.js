{
//@include /home/claude/sites/college/ckit.js
/* 6e · Chapitre 5 · Lumière et son : des signaux */
function vibre(p){const t=now();let s=R_(80,150,30,100,'#bbb')+L_(110,200,180+Math.sin(t*40)*6,200,'var(--ink)',4)+T(120,280,'haut-parleur',{s:12,b:1});
 for(let k=0;k<6;k++){const r=((t*80+k*60)%360);s+=`<path d="M${150+r} ${200-r*.45} Q${170+r*1.08} 200 ${150+r} ${200+r*.45}" style="fill:none;stroke:var(--ondes);stroke-width:2.5;opacity:${1-r/360}"/>`}
 s+=T(320,90,'un son est produit par un objet qui vibre',{s:14,b:1});if(p>.5)s+=T(320,340,'le son a besoin de matière (air, eau, solide) pour se propager',{s:14,b:1,c:'var(--mut)'});return s}
function vide(p){const t=now(),k=ease(seg(p,.2,.8));let s=`<path d="M200 300 L200 160 Q300 60 400 160 L400 300 Z" style="fill:rgba(200,230,250,${.35*(1-k)+.05});stroke:var(--ink);stroke-width:2.5"/>`+R_(180,300,240,20,'#888');
 s+=R_(275,230,50,40,'#d33')+C_(300,220,10,'#ccc')+T(300,350,k>.9?'plus d’air : on n’entend plus la sonnerie':'on retire l’air de la cloche…',{s:14,b:1});if(k<.9)for(let i=0;i<3;i++){const r=((t*60+i*40)%120);s+=`<circle cx="300" cy="230" r="${r}" style="fill:none;stroke:var(--ondes);stroke-width:2;opacity:${(1-r/120)*(1-k)}"/>`}return s}
function vites(p){let s=T(300,90,'lumière : 300 000 km/s',{s:18,b:1,c:'#e8a21a'})+T(300,140,'son dans l’air : 340 m/s',{s:18,b:1,c:'var(--ondes)'});if(p>.4)s+=T(300,200,'La lumière est presque un million de fois plus rapide que le son.',{s:14,b:1});
 if(p>.7)s+=T(300,260,'Orage : on voit l’éclair avant d’entendre le tonnerre.',{s:14})+T(300,290,'Distance (km) ≈ nombre de secondes ÷ 3',{s:16,b:1,c:'var(--acc-ink)'});return s}
function signal(p){let s='';const t=now();s+=R_(80,170,60,60,'#ffd23a')+T(110,260,'phare',{s:12,b:1});for(let i=0;i<3;i++)if(Math.floor(t*2)%2)s+=ray(140,200,320,140+i*60,'#e8a21a',2);
 s+=T(420,120,'un signal transporte une information :',{s:13,b:1});s+=T(420,150,'feu tricolore, phare, sirène, sifflet…',{s:13});return s}
const SLIDES=[SL('Le son',10,`<p>Un son est produit par un objet qui <b>vibre</b> (corde de guitare, membrane d’un haut-parleur, cordes vocales).</p>`,vibre),
 SL('Le son a besoin de matière',10,`<p>Le son se propage dans l’air, dans l’eau, dans les solides… mais <b>pas dans le vide</b>. Dans une cloche vidée de son air, on n’entend plus la sonnerie.</p>`,vide),
 SL('Lumière et son : deux vitesses',11,`<p>La lumière se propage très vite (300 000 km/s), même dans le vide. Le son est beaucoup plus lent (environ 340 m/s dans l’air).</p>`,vites),
 SL('Des signaux pour communiquer',9,`<p>La lumière et le son permettent d’envoyer des <b>signaux</b> : feux de circulation, phare, sirène, code morse…</p>`,signal)];
const EXO={vars:()=>({n:PICK([3,6,9,12,15]),m:PICK([0,1,2])}),stages:[
 QC('Production du son',`<p>On pince la corde d’une guitare.</p>`,'Le son est produit car la corde :',['vibre','chauffe','brille'],0,{},vibre),
 QC('Le vide',v=>`<p>${['Sur la Lune, il n’y a pas d’air.','Dans l’espace, deux astronautes sans radio sont face à face.','Un réveil sonne dans une cloche vidée de son air.'][v.m]}</p>`,'Peut-on entendre un son ?',['non : le son ne se propage pas dans le vide','oui : le son se propage partout'],0,{},()=>vide(.5)),
 QN('L’orage',v=>`<p>On compte ${v.n} secondes entre l’éclair et le tonnerre.</p>`,'À quelle distance est l’orage, environ ?','km',v=>v.n/3,.001,['Distance (km) ≈ secondes ÷ 3.'],vites),
 QE(['Dire qu’un son est produit par une vibration.','Dire que le son ne se propage pas dans le vide.','Comparer les vitesses de la lumière et du son.','Estimer la distance d’un orage.'],'Dans <b>Manipuler</b>, chronomètre un orage.',()=>vites(1))]};
const DEF={title:'À quelle distance est l’orage ?',kick:'Paillasse virtuelle · chronomètre',
mission(){return{d:PICK([1,1.5,2,3,4,5])}},init(){return{t:-1,flash:0,heard:0,stop:null,ans:{}}},
missionHTML:M=>`<p><b>Mission :</b> déclenche l’orage. Lance le chronomètre à l’<b>éclair</b>, arrête-le au <b>tonnerre</b>, puis estime la distance de l’orage.</p>`,objs(){return[]},
draw(S,M){const T0=M.d*1000/340;let s=R_(0,0,600,400,S.t>=0&&S.t<.25?'rgba(255,255,220,.8)':'color-mix(in srgb,#334 12%,var(--card))','none',0);
 s+=`<ellipse cx="420" cy="80" rx="120" ry="40" style="fill:#7b8290"/>`;if(S.t>=0&&S.t<.3)s+=P_('M420 110 L400 170 L430 170 L405 250','none','#ffe14a',5);
 s+=R_(60,300,80,60,'#c9a27a')+P_('M50 300 L100 260 L150 300 Z','#b0704a')+T(100,385,'maison',{s:12,b:1});
 if(S.t>=T0&&S.t<T0+1.2)s+=T(300,200,'BOUM !',{s:40,b:1,c:'var(--matiere)'});s+=lcd(220,330,160,(S.stop!=null?fr(S.stop,1):S.t>=0?fr(S.t,1):'0,0')+' s','#ffd23a');return s},
tick(dt,S,M){if(S.t<0)return false;S.t+=dt;if(S.t>M.d*1000/340+2){S.t=-1}return true},
controls(S,M){return[{label:'Expérience',items:[{t:'Déclencher l’orage',a:'go'},{t:'Stop au tonnerre',a:'stop'}]},{label:'Distance de l’orage',items:[...new Set([M.d,1,1.5,2,3,4,5])].sort((a,b)=>a-b).map(x=>({t:fr(x,1)+' km',a:'d'+x}))}]},
act(a,S,M,E){if(a==='go'){S.t=0;S.stop=null;return E.say('Éclair ! Le chronomètre tourne.')}if(a==='stop'){if(S.t<0&&S.stop==null)return E.say('Déclenche d’abord l’orage.');S.stop=Math.max(0,S.t);return E.say('Durée mesurée : '+fr(S.stop,1)+' s.')}
 if(a[0]==='d'){const x=+a.slice(1);S.ans.ok=x===M.d;return S.ans.ok?E.ok('Exact : environ '+fr(M.d*1000/340,1)+' s ÷ 3 ≈ '+fr(M.d,1)+' km.'):E.err('Divise le nombre de secondes par 3 pour avoir des kilomètres.','d')}},
hint(){return 'Le son parcourt environ 1 km en 3 secondes.'},
bilan(S,M){return{items:[[S.stop!=null,'Durée mesurée'],[!!S.ans.ok,'Distance estimée',fr(M.d,1)+' km']],html:''}},demo:[['f',(S,M,B)=>{S.stop=M.d*1000/340;B.act('d'+M.d)}]]};
CHAPTER({num:5,level:'college6',theme:'ondes',themeName:'6e · '+TN.ondes,title:'Lumière et son : des signaux',slides:SLIDES,exo:EXO,manip:DEF});
}
