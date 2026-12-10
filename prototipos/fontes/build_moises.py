# Monta filmes/moises.html (Moisés e o Mar Aberto) a partir de filmes/natal.html + moises_parts.js
# e gera falas_moises.json. Depois: python3 regravar_filme.py moises  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'moises_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do moises.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'moises.html')):
    velho = open(os.path.join(F, 'moises.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='chao_seco'||l.sc==='coluna'||l.sc==='mar_abre')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'acampamento';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.acampamento)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['coluna','mar_abre','festa'][GS.phase-1]||'coluna');")
s = s.replace('bp_natal_', 'bp_moises_')
# personagens: cajado de Moisés (na mão da frente) e rosto preocupado
R("  if(id==='noe' && o.staff)", "  if(o.cajado){ ctx.save(); ctx.translate(h2[0],h2[1]); ctx.rotate(o.cajadoA||0); ctx.strokeStyle='#8a5a34'; ctx.lineWidth=4.5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,40); ctx.lineTo(0,-52); ctx.arc(7,-52,7,Math.PI,0); ctx.stroke(); ell(0,0,5,5,C.skin[0]); ctx.restore(); }\n  if(id==='noe' && o.staff)")
R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
# abertura: o acampamento no deserto, perto do mar, visto de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.acampamento;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='O deserto do Egito';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>Moisés e o Mar Aberto</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: Moisés e o Mar Aberto"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>Moisés e o Mar Aberto</h1>
    <p>Na frente, o mar. Atrás, o faraó. Moisés confiou, Deus mandou um vento forte... e o mar se abriu, com o chão sequinho no meio! Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Êxodo 13–15<br>Depois do filme: o jogo <b>O Caminho no Mar</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar O Caminho no Mar</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">O Caminho no Mar</div>
    <h1>Todos atravessaram! 🌊</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>O Senhor lutará por vocês.</q><span>Êxodo 14:14</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com Moisés</h3>
    <ul>
      <li><span class="ic">☁️</span><div><b>Deus vai na frente</b>A nuvem e o fogo mostravam o caminho.</div></li>
      <li><span class="ic">🌊</span><div><b>Não ter medo</b>Quando parece que não tem saída, Deus abre um caminho.</div></li>
      <li><span class="ic">🎶</span><div><b>Agradecer</b>O povo cantou para Deus depois de atravessar.</div></li>
    </ul>
    <div class="verse"><q>O Senhor lutará por vocês.</q><span>Êxodo 14:14</span></div>
    <div class="talk"><b>Para conversar em família</b>Quando você teve medo, como Deus cuidou de você?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'moises.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'MOI': 'Moisés', 'DEUS': 'Deus', 'POV': 'O povo', 'MEN': 'Menina'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(MOI|DEUS|POV|MEN|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s.' % (NUM[c], CH[c])])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_moises.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
