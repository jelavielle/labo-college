# Labo Collège

Cours animés, exercices guidés à valeurs aléatoires et paillasses virtuelles de physique-chimie pour le collège : 6e (sciences et technologie), 5e, 4e, 3e et préparation au brevet.

Site : https://jerlav.forge.apps.education.fr/labo-college/

Site frère pour le lycée : [Labo Lycée](https://jerlav.forge.apps.education.fr/labo-lycee-langevin/).

- Aucun compte, aucune donnée élève, aucun traceur : tout est hébergé sur le site.
- Le dossier `source/` contient les chapitres (`source/chapters/<niveau>/chNN.js`) et le générateur (`source/kit/gen.py`).

Code sous licence (voir `LICENSE`), contenus pédagogiques : voir `LICENCE-CONTENUS.md`.

## Fabriqué avec

Site réalisé par J. L. avec l’aide de Claude, l’IA d’Anthropic (https://claude.ai). La page `apropos.html` détaille tout :

- les bibliothèques embarquées : three.js, polices Atkinson Hyperlegible et Fredoka ;
- les outils de fabrication : Python, Manim Community, LuaLaTeX, FFmpeg, Playwright ;
- les skills IA : manimce-best-practices (https://github.com/adithya-s-k/manim_skill) et Scientific Agent Skills (https://github.com/K-Dense-AI/scientific-agent-skills).

Pour contribuer :

- Flashcards : `source/flash/data/college.txt`, avec une carte par ligne au format `question :: réponse` ; les formules s’écrivent en LaTeX entre `$…$` (vecteurs : `\overrightarrow{F}`), rendues par KaTeX à la génération (installer une fois avec `npm install` dans `source/flash`, Node requis). Régénérer ensuite avec `python3 source/flash/mkflash.py college flash`.
- Vidéos : scripts Manim dans `source/videos/`.
