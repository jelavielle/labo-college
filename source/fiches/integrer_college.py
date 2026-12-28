"""Copie les fiches méthode compilées (dossiers /tmp/mc_<niveau>) dans le site collège et écrit docs_<niveau>.json.
Usage : python3 integrer_college.py <racine sources (config.json)> <racine du site>"""
import json, glob, os, re, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src, site = sys.argv[1], sys.argv[2]
for lv in ['c6', 'c5', 'c4', 'c3', 'dnb']:
    M = __import__('meth_' + lv); dst = f'{site}/docs/{lv}/fiches-methode'
    if os.path.isdir(dst): shutil.rmtree(dst)
    os.makedirs(dst); d = {}
    for f in sorted(glob.glob(f'/tmp/mc_{lv}/Fiche-methode-*.pdf')):
        shutil.copy(f, dst); m = re.match(r'Fiche-methode-(\d+)-(\d+)-', os.path.basename(f))
        k = (int(m[1]), int(m[2])); t = M.F[k]['titre'].replace('$', '').replace('\\', '')
        d.setdefault(str(k[0]), []).append(['Fiche méthode %d.%d : %s' % (k[0], k[1], t), f'docs/{lv}/fiches-methode/' + os.path.basename(f)])
    json.dump(d, open(f'{src}/docs_{lv}.json', 'w'), ensure_ascii=False, indent=1); print(lv, sum(len(v) for v in d.values()))
