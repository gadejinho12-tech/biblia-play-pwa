# Resolve os conflitos de merge quando dois filmes novos mexem nas mesmas listas (estante, pais, bônus, robôs da Mesa...).
# Rode o merge com diff3: git -c merge.conflictStyle=diff3 merge <ramo>
# Uso: python3 prototipos/fontes/juntar_conflitos.py <arquivo>... (roda depois de um `git merge` com conflito)
# Regras: linha com lista -> junta os itens dos dois lados (sem repetir, na ordem); dicionário JSON (KB) -> junta;
# blocos de código -> os dois, um depois do outro. jogos-filmes.js é tratado à parte (robô inteiro do outro lado).
import json, re, subprocess, sys

def itens(linha):  # devolve (itens, início, fim) da lista na linha
    aninhada = re.search(r"\[\s*\[|\]\s*,\s*\[", linha)
    its = list(re.finditer(r"\[[^\[\]]*'[^\[\]]*\]" if aninhada else r"'[^']*'", linha))
    if not its: return None
    return [m.group(0) for m in its], its[0].start(), its[-1].end()

def chave(it): return re.search(r"'([^']*)'", it).group(1)

def uniao(a, b):
    res = list(a); ids = [chave(x) for x in res]
    for i, it in enumerate(b):
        if chave(it) in ids: continue
        ant = chave(b[i-1]) if i else None
        pos = ids.index(ant) + 1 if ant in ids else len(res)
        res.insert(pos, it); ids.insert(pos, chave(it))
    return res

def junta_linha(o, t):
    if o == t: return o
    mo = re.search(r'(\{.*\})', o); mt = re.search(r'(\{.*\})', t)
    if mo and mt and o.lstrip().startswith('const KB'):
        d = json.loads(mo.group(1)); d.update(json.loads(mt.group(1)))
        return o[:mo.start()] + json.dumps(d, ensure_ascii=False) + o[mo.end():]
    eh_lista = lambda x: re.match(r"\s*(const \w+\s*=\s*)?\[", x) or re.match(r"\s*'\./", x)
    a, b = (itens(o), itens(t)) if eh_lista(o) and eh_lista(t) else (None, None)
    if a and b:
        return o[:a[1]] + ','.join(uniao(a[0], b[0])) + o[a[2]:]
    return None

def junta_robos(o, t):  # "  criacao, noe, davi, rute, pesca," + "..., filho,"
    a = [x.strip() for x in o.strip().rstrip(',').split(',')]; b = [x.strip() for x in t.strip().rstrip(',').split(',')]
    for x in b:
        if x not in a: a.append(x)
    return '  ' + ', '.join(a) + ',\n'

def resolve(txt, nome):
    out = []; i = 0; L = txt.splitlines(keepends=True)
    while i < len(L):
        if not L[i].startswith('<<<<<<< '): out.append(L[i]); i += 1; continue
        j = i + 1; o = []; base = None
        while not L[j].startswith('======='):
            if L[j].startswith('||||||| '): base = []
            elif base is not None: base.append(L[j])
            else: o.append(L[j])
            j += 1
        k = j + 1; t = []
        while not L[k].startswith('>>>>>>> '): t.append(L[k]); k += 1
        i = k + 1
        if base is not None and o == base: out += t; continue   # só o outro lado mudou
        if base is not None and t == base: out += o; continue   # só este lado mudou
        if len(o) == len(t) and all(junta_linha(a, b) is not None or re.match(r'\s*criacao, ', a) for a, b in zip(o, t)):
            for a, b in zip(o, t):
                out.append(junta_robos(a, b) if re.match(r'\s*criacao, ', a) else junta_linha(a, b))
        else:  # blocos diferentes: os dois, sem repetir as linhas iguais
            out += o + [x for x in t if x not in o or not x.strip()]
    return ''.join(out)

def junta_mesa(caminho):  # robôs da Mesa: pega o arquivo de cá e acrescenta o robô novo do outro lado
    o = subprocess.check_output(['git', 'show', ':2:' + caminho]).decode(); t = subprocess.check_output(['git', 'show', ':3:' + caminho]).decode()
    lista = lambda s: [x.strip() for x in re.search(r'const ROBOS = \{\n(.*?),\n', s).group(1).split(',')]
    for nome in [x for x in lista(t) if x not in lista(o)]:
        fn = re.search(r'// ---------- ' + nome + r'\b.*?\n}\n', t, re.S).group(0)
        o.replace('const ROBOS = {', fn + '\nconst ROBOS = {', 1)
        com = re.search(r'//   ' + nome + r' <-[^\n]*\n', t)
        if com: o = o.replace('// Cada robô recebe', com.group(0) + '// Cada robô recebe', 1)
        o = re.sub(r'(const ROBOS = \{\n.*?),\n', lambda m: m.group(1) + ', ' + nome + ',\n', o, count=1, flags=re.S)
    open(caminho, 'w', encoding='utf-8').write(o); print('ok', caminho)

if __name__ == '__main__':
    for f in sys.argv[1:]:
        if f.endswith('jogos-filmes.js'): junta_mesa(f); continue
        s = open(f, encoding='utf-8').read()
        s = resolve(s, f)
        open(f, 'w', encoding='utf-8').write(s)
        print('ok', f, '(sobrou conflito!)' if '<<<<<<<' in s else '')


def junta_pdfs(caminho, ramo):  # gerar-pdfs.js: fica a versão de cá + os acentos novos do outro ramo
    o = subprocess.check_output(['git', 'show', 'HEAD:' + caminho]).decode(); t = subprocess.check_output(['git', 'show', ramo + ':' + caminho]).decode()
    m = re.search(r"LEAO:'LEÃO'(.*?) \}, DADOS\.ACENTO\);", t).group(1)
    for k, v in re.findall(r"(\w+):'([^']*)'", m):
        if k + ':' not in o and 'ACENTO.' + k not in o: o = re.sub(r"(LEAO:'LEÃO'[^}]*?) \}, DADOS\.ACENTO\);", lambda x: x.group(1) + ", %s:'%s' }, DADOS.ACENTO);" % (k, v), o, count=1)
    for linha in re.findall(r"^(?:ACENTO\.\w+ = .*|Object\.assign\(ACENTO, .*)$", t, re.M):
        if linha not in o: o = o.replace('\n/* ---------- caça-palavras', '\n' + linha + '\n\n/* ---------- caça-palavras', 1) if False else re.sub(r"(const ACENTO = [^\n]*\n)", lambda x: x.group(1) + linha + '\n', o, count=1)
    open(caminho, 'w', encoding='utf-8').write(o); print('ok', caminho)

def junta_robo(caminho, ramo, nome):  # robô da Mesa do outro ramo, inteiro, antes de ROBOS
    o = subprocess.check_output(['git', 'show', 'HEAD:' + caminho]).decode(); t = subprocess.check_output(['git', 'show', ramo + ':' + caminho]).decode()
    i = t.index('async function %s(J)' % nome); s = t.rfind('\n}\n', 0, i) + 3; e = t.index('\n}\n', i) + 3
    o = o.replace('const ROBOS = {', t[s:e].lstrip('\n') + '\nconst ROBOS = {', 1)
    c = re.search(r'//   ' + nome + r' <-[^\n]*\n', t)
    if c: o = o.replace('// Cada robô recebe', c.group(0) + '// Cada robô recebe', 1)
    o = re.sub(r'(const ROBOS = \{\n  [^\n]*?),\n', lambda m: m.group(1) + ', ' + nome + ',\n', o, count=1)
    open(caminho, 'w', encoding='utf-8').write(o); print('ok', caminho)
