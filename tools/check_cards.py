# Vérifie cards.js : jetons valides, doublons, apostrophes, nombre de cartes par mode.
# Usage : python tools/check_cards.py [chemin/cards.js]
import re, sys, collections
src = open(sys.argv[1] if len(sys.argv) > 1 else 'cards.js', encoding='utf-8').read()
body = src.split('window.DECK', 1)[1]
parts = re.split(r'^  (\w+): \{', body, flags=re.M)[1:]
errs, total, seen = [], 0, collections.Counter()
strs = lambda s: [m.group(1).replace("\\'", "'") for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", s)]
for mode, chunk in zip(parts[::2], parts[1::2]):
    counts = {}
    for sect in ('vote', 'jamais', 'pref'):
        m = re.search(sect + r': \[(.*?)\n    \]', chunk, re.S)
        counts[sect] = (len(strs(m.group(1))) // (2 if sect == 'pref' else 1)) if m else 0
    cm = re.search(r'cards: \[(.*?)\n    \]', chunk, re.S)
    cards = re.findall(r"\{ t: '(\w+)', x: '((?:[^'\\]|\\.)*)'(?:, r: '((?:[^'\\]|\\.)*)')? \}", cm.group(1)) if cm else []
    raw = len(re.findall(r'\{ t:', cm.group(1))) if cm else 0
    if raw != len(cards): errs.append(f'{mode}: {raw-len(cards)} carte(s) mal formée(s) (apostrophe non échappée ?)')
    counts['cards'] = len(cards)
    for t, x, r in cards:
        if t not in {'action','defi','regle','jeu','verite','duel','tous'}: errs.append(f'{mode}: type inconnu {t}')
        if t == 'regle' and not r: errs.append(f'{mode}: règle sans fin : {x[:50]}')
        for s in (x, r):
            for tok in re.findall(r'\{[^}]*\}', s):
                if not re.fullmatch(r'\{p[1-3]\}|\{g[1-6]\}', tok): errs.append(f'{mode}: jeton invalide {tok} dans : {s[:50]}')
        seen[x.lower()] += 1
    n = sum(counts.values()); total += n
    print(f'{mode:8} {n:4} cartes  ' + '  '.join(f'{k}={v}' for k, v in counts.items()))
for x, c in seen.items():
    if c > 1: errs.append(f'doublon : {x[:60]}')
print(f'TOTAL    {total:4}')
print('\n'.join(errs) if errs else 'OK, aucune erreur')
sys.exit(1 if errs else 0)
