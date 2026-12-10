# Monta filmes/samuel.html (Samuel Ouve a Voz de Deus) a partir de filmes/natal.html + samuel_parts.js
# e gera falas_samuel.json. Depois: python3 regravar_filme.py samuel  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'samuel_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do samuel.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'samuel.html')):
    velho = open(os.path.join(F, 'samuel.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='tres'||l.sc==='tunica'||l.sc==='chegada')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'silo';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.silo)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['tunica','chegada','noite'][GS.phase-1]||'tunica');")
# no jogo, a boca de Samuel e de Eli mexe com a fala (a linha do resumo é da narradora)
R("if(P.started && l.card==null && (l.who==='Deus'||l.who==='Narrador')) TALK=null;", "if(MODE!=='game' && P.started && l.card==null && (l.who==='Deus'||l.who==='Narrador')) TALK=null;")
s = s.replace('bp_natal_', 'bp_samuel_')
# abertura: a casa de Deus em Siló, à noite, com a lamparina acesa, vista de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.silo;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='A casa de Deus em Siló';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>Samuel Ouve a Voz de Deus</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: Samuel Ouve a Voz de Deus"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>Samuel Ouve a Voz de Deus</h1>
    <p>No meio da noite, alguém chamou o menino Samuel pelo nome. Era Deus! Uma história sobre orar, ouvir e responder. Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · 1 Samuel 1–3<br>Depois do filme: o jogo <b>Fala, Senhor!</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar Fala, Senhor!</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">Fala, Senhor!</div>
    <h1>Samuel ouviu a voz de Deus! 👂</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Fala, Senhor, pois o teu servo está ouvindo.</q><span>1 Samuel 3:9-10</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com Samuel</h3>
    <ul>
      <li><span class="ic">🙏</span><div><b>Deus ouve</b>Deus ouviu a oração de Ana.</div></li>
      <li><span class="ic">🌙</span><div><b>Deus fala com as crianças</b>Deus chamou o menino Samuel pelo nome.</div></li>
      <li><span class="ic">👂</span><div><b>Ouvir a Deus</b>A gente pode dizer, como Samuel: “Fala, Senhor, estou ouvindo!”</div></li>
    </ul>
    <div class="verse"><q>Fala, Senhor, pois o teu servo está ouvindo.</q><span>1 Samuel 3:9-10</span></div>
    <div class="talk"><b>Para conversar em família</b>Como a gente pode ouvir a Deus? (orando, lendo a Bíblia, ouvindo os pais…)</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'samuel.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'ANA': 'Ana', 'SAM': 'Samuel', 'ELI': 'Eli', 'DEUS': 'Deus'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(ANA|SAM|ELI|DEUS|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s' % (NUM[c], CH[c] if CH[c].endswith('!') else CH[c] + '.')])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_samuel.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
