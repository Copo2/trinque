# Vérifie toutes les cartes de cards/*.js : format, jetons, doublons, règles, volumes par mode.
# Usage : python tools/check_cards.py [dossier_cards]
import sys, os, re, collections
sys.path.insert(0, os.path.dirname(__file__))
from cardlib import load

folder = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'cards')
deck, parts = load(folder)
TYPES = {'action', 'defi', 'regle', 'jeu', 'verite', 'duel', 'tous'}
errs, seen, total = [], collections.Counter(), 0
modes_js = open(os.path.join(folder, '00-modes.js'), encoding='utf-8').read()
declared = re.findall(r"id: '(\w+)'", modes_js)

def tokens(s, where):
    for tok in re.findall(r'\{[^}]*\}', s):
        if not re.fullmatch(r'\{p[1-3]\}|\{g[1-6]\}', tok): errs.append(f'{where}: jeton invalide {tok} : {s[:60]}')

for mode, d in deck.items():
    if mode not in declared: errs.append(f'mode {mode} absent de 00-modes.js')
    for k in d:
        if k not in ('vote', 'jamais', 'pref', 'cards'): errs.append(f'{mode}: section inconnue {k}')
    for q in d.get('vote', []):
        tokens(q, mode); seen['v:' + q.lower()] += 1
        if q[:1].isupper(): errs.append(f'{mode}: vote doit commencer en minuscule : {q[:50]}')
    for q in d.get('jamais', []):
        tokens(q, mode); seen['j:' + q.lower()] += 1
    for p in d.get('pref', []):
        if len(p) != 2: errs.append(f'{mode}: pref doit être une paire : {p}')
        seen['p:' + ' / '.join(p).lower()] += 1
    tc = collections.Counter()
    for c in d.get('cards', []):
        t = c.get('t'); tc[t] += 1
        if t not in TYPES: errs.append(f'{mode}: type inconnu {t}')
        if t == 'regle' and not c.get('r'): errs.append(f'{mode}: règle sans fin : {c["x"][:50]}')
        tokens(c['x'], mode); tokens(c.get('r', ''), mode)
        seen['c:' + c['x'].lower()] += 1
    n = sum(len(v) for v in d.values()); total += n
    print(f"{mode:8} {n:4}  vote={len(d.get('vote',[]))} jamais={len(d.get('jamais',[]))} pref={len(d.get('pref',[]))} cards={len(d.get('cards',[]))}  ({', '.join(f'{k}={v}' for k,v in sorted(tc.items()))})")
for k, c in seen.items():
    if c > 1: errs.append(f'doublon : {k[:70]}')
print(f'TOTAL    {total:4}')
print('\n'.join(errs) if errs else 'OK, aucune erreur')
sys.exit(1 if errs else 0)
