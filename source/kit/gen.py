"""Générateur commun des sites « Labo » (collège, prépa) : même moteur et même présentation que Labo Lycée Langevin.
Usage : python3 gen.py ../college   (lit config.json et chapters/<niveau>/chNN.js, écrit dans site/)"""
import json,os,re,sys,glob,shutil
K='/home/claude/chapkit';ROOT=os.path.abspath(sys.argv[1]);C=json.load(open(ROOT+'/config.json'));OUT=ROOT+'/site'
R=lambda p:open(os.path.join(K,p)).read()
theme=R('theme.css').replace('__FONTS__','../fonts');css=R('chapkit.css')
TY=R('frac.js')+'\n'+R('typo.js')+'\n'+R('mobile.js')
G=R('frac.js')+'\n'+R('glass.js')+'\n'+R('bench.js')+'\n'+R('manip.js')+'\n'+open('/home/claude/outils/mathkit.js').read()+'\n'+open('/home/claude/outils/mathgraph.js').read()
KK=R('diag.js')+'\n'+R('orgakit.js')+'\n'+R('chapkit.js')+'\n'+R('drills.js').replace('/*LEVELDRILLS*/','')
def inc(t,base):return re.sub(r'^//@include (\S+)\s*$',lambda m:inc(open(m.group(1) if os.path.exists(m.group(1)) else os.path.join(K,m.group(1))).read(),base),t,flags=re.M)
os.makedirs(OUT,exist_ok=True)
for d in ['assets','fonts']:
    if not os.path.exists(f'{OUT}/{d}'):shutil.copytree(f'/home/claude/site/{d}',f'{OUT}/{d}',ignore=shutil.ignore_patterns('pdfjs','OrbitControls.js','three-LICENSE.txt'))
pages={}
for lv in C['levels']:
    for f in sorted(glob.glob(f"{ROOT}/chapters/{lv['id']}/*.js")):
        n=os.path.basename(f)[:-3];src=inc(open(f).read(),ROOT);title=re.search(r"title:'([^']*)',(?:tabs|slides)",src).group(1)
        html=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{lv['short']} · {title} · {C['title']}</title><link href="../assets/fonts.css" rel="stylesheet"><style>{theme}{css}</style></head><body>
<noscript>Cette page nécessite JavaScript.</noscript>
<script>{G}</script><script>{KK}</script><script>{src}</script><script>addDrills(window.CHAP);Chap(window.CHAP);</script><script>{TY}</script></body></html>'''
        os.makedirs(f"{OUT}/{lv['id']}",exist_ok=True);open(f"{OUT}/{lv['id']}/{n}.html",'w').write(html);pages[(lv['id'],n)]=1;print('built',lv['id'],n)
# activités d’une page (pour le panneau de l’accueil)
def acts(lv,n):
    if (lv,n) not in pages:return []
    s=open(f'{OUT}/{lv}/{n}.html').read();out=[]
    if 'CHAPTER({num:' in s:
        call=s[s.rindex('CHAPTER({num:'):];call=call[:call.index('});')]
        out=[['exo','Exercice guidé',f'{lv}/{n}.html#exercice']] if 'exo:' in call else []
        if 'exo2:' in call:out.append(['exo','Entraîne-toi',f'{lv}/{n}.html#entraine'])
        if 'manip:' in call:out.append(['manip','Paillasse : Manipuler',f'{lv}/{n}.html#paillasse'])
        return out
    for tid,lab,ty in re.findall(r"\{id:'([\w-]+)',label:'([^']+)',type:'(\w+)'",s):
        lab=re.sub(r'\s*[🖐🎲]','',lab).strip()
        if ty=='slides' and tid!='cours':out.append(['anim','Animation : '+lab,f'{lv}/{n}.html#{tid}'])
        elif ty=='exo':out.append(['exo',lab,f'{lv}/{n}.html#{tid}'])
        elif ty=='manip':out.append(['manip','Paillasse : '+lab,f'{lv}/{n}.html#{tid}'])
    return out
data={};INGR={l for g in C['groups'] for l in g['levels']}
for lv in C['levels']:
    if lv['id'] not in INGR:continue
    L=[]
    for c in lv['chapters']:
        key=c.get('file') or f"ch{c['n']:02d}";src=c.get('from',lv['id'])
        page=f"{src}/{key}.html" if (src,key) in pages else (c.get('href'))
        _dp=ROOT+f"/docs_{lv['id']}.json";_DJ=json.load(open(_dp)) if os.path.exists(_dp) else {}
        L.append({'n':c['n'],'th':c['th'],'t':c['t'],'fam':c.get('fam'),'page':page,'acts':acts(src,key),'labs':[],'docs':_DJ.get(str(c['n']),[]),'ece':[],'note':c.get('note','')})
    data[lv['id']]=L
TH=C['themes'];HERO=R('hero.js')
home=open(os.path.join(os.path.dirname(__file__),'home.tpl.html')).read()
rep={'__TITLE__':C['title'],'__DESC__':C['desc'],'__KICK__':C['kick'],'__FOOT__':C['footer'],'__THEME__':R('theme.css').replace('__FONTS__','fonts'),
 '__LEGEND__':''.join(f'<span><i style="background:var(--{k})"></i>{v}</span>' for k,v in TH.items()),
 '__TABS__':''.join(f'<button role="tab" data-g="{g["id"]}">{g["label"]}</button>' for g in C['groups']),
 '__DATA__':json.dumps(data,ensure_ascii=False),'__TH__':json.dumps(TH,ensure_ascii=False),'__LN__':json.dumps({l['id']:l['name'] for l in C['levels']},ensure_ascii=False),
 '__GR__':json.dumps({g['id']:g['levels'] for g in C['groups']},ensure_ascii=False),'__SUBL__':json.dumps({l['id']:l.get('sub',l['name']) for l in C['levels']},ensure_ascii=False),
 '__FAM__':json.dumps(C.get('fam',{}),ensure_ascii=False),'__DEF__':C['default'],'__EXTRA__':json.dumps(C.get('extra',{}),ensure_ascii=False),'__HERO__':HERO,'__TY__':TY,'__FLC__':open(os.path.join(ROOT,'flash_counts.json')).read() if os.path.exists(os.path.join(ROOT,'flash_counts.json')) else '{}','__VIDS__':open(os.path.join(ROOT,'videos_counts.json')).read() if os.path.exists(os.path.join(ROOT,'videos_counts.json')) else '{}'}
for a,b in rep.items():home=home.replace(a,b)
open(OUT+'/index.html','w').write(home);print('home ok')
