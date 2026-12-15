# Monta filmes/jerico.html (As Muralhas de Jericó) a partir de filmes/natal.html + jerico_parts.js
# e gera falas_jerico.json. Depois: python3 regravar_filme.py jerico  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'jerico_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do jerico.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'jerico.html')):
    velho = open(os.path.join(F, 'jerico.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='sete_voltas'||l.sc==='caem'||l.sc==='marcha')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'cidade';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.cidade)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['marcha','josue_povo','festa'][GS.phase-1]||'cidade');")
s = s.replace('bp_natal_', 'bp_jerico_')
# personagens: quem tem trombeta (o.horn) põe o chifre na boca (o.horn=2: só segura na mão); o.soa = está tocando
R("  ctx.strokeStyle=C.skin[1]; ctx.lineWidth=8;\n", "  if(o.horn) h2= o.horn===2? [22,-44] : [30,-82];\n  ctx.strokeStyle=C.skin[1]; ctx.lineWidth=8;\n")
R("  if(id==='noe' && o.staff)", "  if(o.horn===2) chifre(false,18,-40); else if(o.horn) chifre(!!o.soa);\n  if(id==='noe' && o.staff)")
# abertura: a cidade de Jericó no meio do deserto, vista de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.cidade;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='A cidade de Jericó';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>As Muralhas de Jericó</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: As Muralhas de Jericó"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>As Muralhas de Jericó</h1>
    <p>O povo de Deus chegou a uma cidade de muralhas enormes e portões bem fechados. Deus deu um plano diferente: marchar, tocar as trombetas e gritar... e as muralhas caíram! Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Josué 6<br>Depois do filme: o jogo <b>As Muralhas de Jericó</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar As Muralhas de Jericó</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">As Muralhas de Jericó</div>
    <h1>As muralhas caíram! 🎺</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Gritem! Pois o Senhor entregou a cidade a vocês!</q><span>Josué 6:16</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos em Jericó</h3>
    <ul>
      <li><span class="ic">👂</span><div><b>Obedecer</b>O plano parecia estranho, mas o povo fez tudo como Deus mandou.</div></li>
      <li><span class="ic">⏳</span><div><b>Paciência</b>Foram sete dias marchando, sem desistir.</div></li>
      <li><span class="ic">🤝</span><div><b>Deus cumpre o que promete</b>As muralhas caíram, como Deus disse.</div></li>
    </ul>
    <div class="verse"><q>Gritem! Pois o Senhor entregou a cidade a vocês!</q><span>Josué 6:16</span></div>
    <div class="talk"><b>Para conversar em família</b>Tem alguma coisa difícil em que a gente precisa ter paciência e confiar em Deus?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'jerico.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'DEUS': 'Deus', 'JOS': 'Josué', 'MEN': 'Menino do povo'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(DEUS|JOS|MEN|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s.' % (NUM[c], CH[c])])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_jerico.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
