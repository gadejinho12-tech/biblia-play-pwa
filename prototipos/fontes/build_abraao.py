# Monta filmes/abraao.html (Abraão e as estrelas) a partir de filmes/natal.html + abraao_parts.js
# e gera falas_abraao.json. Depois: python3 regravar_filme.py abraao  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'abraao_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do abraao.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'abraao.html')):
    velho = open(os.path.join(F, 'abraao.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='viagem'||l.sc==='estrelas'||l.sc==='visitantes'||l.sc==='casa')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'casa';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.casa)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['viagem','estrelas','visitantes'][GS.phase-1]||'viagem');")
# no jogo, a boca do visitante mexe com a fala (a linha do resumo é da narradora)
R("if(P.started && l.card==null && (l.who==='Deus'||l.who==='Narrador')) TALK=null;", "if(MODE!=='game' && P.started && l.card==null && (l.who==='Deus'||l.who==='Narrador')) TALK=null;")
s = s.replace('bp_natal_', 'bp_abraao_')
# personagens: cabelo branquinho aparecendo debaixo do véu (Sara)
R("  shade(0,0,19,18,C.skin[0],C.skin[1]);\n", "  shade(0,0,19,18,C.skin[0],C.skin[1]);\n  if(C.fringe){ shade(0,-14,16,6,C.fringe,mix(C.fringe,'#000000',.12)); ell(-16,-4,5,9,C.fringe); ell(16,-4,4,8,C.fringe); }\n")
# abertura: o lugar onde Abraão morava, visto de longe
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='Harã, há muito tempo';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>Abraão e as estrelas</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: Abraão e as estrelas"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>Abraão e as estrelas</h1>
    <p>Deus mostrou a Abraão um céu cheinho de estrelas e fez uma promessa. A espera foi longa... mas Deus sempre cumpre o que promete! Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Gênesis 12, 15, 18 e 21<br>Depois do filme: o jogo <b>As estrelas de Abraão</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar As estrelas de Abraão</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">As estrelas de Abraão</div>
    <h1>Deus cumpriu a promessa! ⭐</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Abraão creu no Senhor.</q><span>Gênesis 15:6</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com Abraão</h3>
    <ul>
      <li><span class="ic">🐪</span><div><b>Confiar</b>Abraão foi para onde Deus mandou, mesmo sem saber o caminho.</div></li>
      <li><span class="ic">⏳</span><div><b>Esperar</b>A promessa demorou, mas chegou na hora certa.</div></li>
      <li><span class="ic">⭐</span><div><b>Deus cumpre</b>Nada é difícil demais para Deus.</div></li>
    </ul>
    <div class="verse"><q>Abraão creu no Senhor.</q><span>Gênesis 15:6</span></div>
    <div class="talk"><b>Para conversar em família</b>O que é difícil esperar? Como Deus cuida da gente enquanto esperamos?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas', 'Nascimento de Jesus'):
    assert velho not in s, velho
open(os.path.join(F, 'abraao.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'SARA': 'Sara', 'VIS': 'Visitante', 'DEUS': 'Deus'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(SARA|VIS|DEUS|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s' % (NUM[c], CH[c] if CH[c].endswith('!') else CH[c] + '.')])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_abraao.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
