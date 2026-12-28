# Lecture des fichiers de cartes Trinque (JS restreint) sans Node.
# Chaque fichier cards/*.js contient des appels : addCards('mode', { vote: [...], jamais: [...], pref: [...], cards: [...] });
import json, re, os, glob

def _js_to_json(s, i):
    """Convertit le littéral JS qui commence à s[i] ('{' ou '[') en texte JSON. Renvoie (json_text, fin)."""
    out, depth, n = [], 0, len(s)
    while i < n:
        c = s[i]
        if c in "'\"":
            q, j, buf = c, i + 1, []
            while s[j] != q:
                if s[j] == '\\':
                    nx = s[j + 1]
                    buf.append({'n': '\n', 't': '\t'}.get(nx, nx)); j += 2
                else:
                    buf.append(s[j]); j += 1
            out.append(json.dumps(''.join(buf), ensure_ascii=False)); i = j + 1; continue
        if s.startswith('//', i):
            i = s.index('\n', i); continue
        if c in '{[':
            depth += 1
        elif c in '}]':
            depth -= 1
            # supprime la virgule finale
            k = len(out) - 1
            while k >= 0 and out[k].strip() == '': k -= 1
            if k >= 0 and out[k] == ',': out[k] = ''
            out.append(c); i += 1
            if depth == 0: return ''.join(out), i
            continue
        m = re.match(r'[A-Za-z_]\w*', s[i:])
        if m:
            w = m.group(0); i += len(w)
            out.append(json.dumps(w) if w not in ('true', 'false', 'null') else w); continue
        out.append(c); i += 1
    raise ValueError('littéral non fermé')

def load(folder):
    """Renvoie {mode: {vote:[], jamais:[], pref:[], cards:[]}} et la liste des (fichier, mode, objet)."""
    deck, parts = {}, []
    for f in sorted(glob.glob(os.path.join(folder, '*.js'))):
        src = open(f, encoding='utf-8').read()
        for m in re.finditer(r"addCards\('(\w+)',\s*", src):
            txt, _ = _js_to_json(src, m.end())
            obj = json.loads(txt)
            parts.append((os.path.basename(f), m.group(1), obj))
            d = deck.setdefault(m.group(1), {})
            for k, v in obj.items(): d.setdefault(k, []).extend(v)
    return deck, parts

def js_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"

def dump(mode, obj):
    """Écrit un appel addCards au format maison (une carte par ligne)."""
    L = [f"addCards('{mode}', {{"]
    keys = [k for k in ('vote', 'jamais', 'pref', 'cards') if obj.get(k)]
    for ki, k in enumerate(keys):
        L.append(f'  {k}: [')
        items = obj[k]
        for ii, it in enumerate(items):
            end = ',' if ii < len(items) - 1 else ''
            if k == 'pref': L.append(f'    [{js_str(it[0])}, {js_str(it[1])}]{end}')
            elif k == 'cards':
                r = f", r: {js_str(it['r'])}" if it.get('r') else ''
                L.append(f"    {{ t: '{it['t']}', x: {js_str(it['x'])}{r} }}{end}")
            else: L.append(f'    {js_str(it)}{end}')
        L.append('  ]' + (',' if ki < len(keys) - 1 else ''))
    L.append('});')
    return '\n'.join(L)
