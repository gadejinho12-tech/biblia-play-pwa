# Monta filmes/pascoa.html (Jesus vive! — Páscoa) a partir de filmes/natal.html + pascoa_parts.js
# e gera falas_pascoa.json. Depois: python3 regravar_filme.py pascoa  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'pascoa_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do pascoa.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'pascoa.html')):
    velho = open(os.path.join(F, 'pascoa.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='caminho'||l.sc==='correm'||l.sc==='pedro'||l.sc==='pedra_rolada')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'jardim_longe';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.jardim_longe)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['caminho','anjos','correm'][GS.phase-1]||'caminho');")
s = s.replace('bp_natal_', 'bp_pascoa_')
# personagens: rosto preocupado, sorriso e "uau"; correr; jarrinho de perfume na mão
R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else if(o.uau){ ell(3,8,3,3.8,'#5a2a22'); }\n"
  "  else if(o.smile){ ctx.fillStyle='#7a2a22'; ctx.beginPath(); ctx.arc(3,5,5,0,Math.PI); ctx.closePath(); ctx.fill(); ell(3,8.4,2.6,1.3,'#e87a7a'); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
R("const walk=pose==='walk'? t*7 : 0;", "const walk=pose==='walk'? t*7 : (pose==='run'? t*12 : 0);")
R("const sw=Math.sin(walk)*10;", "const sw=Math.sin(walk)*(pose==='run'? 15 : 10);")
R("  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }",
  "  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }\n  else if(pose==='run'){ const sw=Math.sin(walk)*16; h1=[-26+sw,-46]; h2=[26-sw,-46]; }")
R("  ell(h1[0],h1[1],5,5,C.skin[0]); ell(h2[0],h2[1],5,5,C.skin[0]);", "  ell(h1[0],h1[1],5,5,C.skin[0]); ell(h2[0],h2[1],5,5,C.skin[0]); if(o.jar) jarrinho(h2[0],h2[1]);")
# abertura: a vila vista de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.jardim_longe;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='Um jardim em Jerusalém';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>Jesus vive!</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: Jesus vive! (Páscoa)"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>Jesus vive!</h1>
    <p>No domingo bem cedinho, as mulheres foram ao túmulo... e a pedra já estava rolada! Jesus ressuscitou, e apareceu aos amigos: "Paz seja com vocês!" Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Lucas 24<br>Depois do filme: o jogo <b>Jesus vive!</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar Jesus vive!</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">Jesus vive!</div>
    <h1>Jesus está vivo! 🌅</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Ele não está aqui; ressuscitou!</q><span>Lucas 24:6</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos na Páscoa</h3>
    <ul>
      <li><span class="ic">🌅</span><div><b>Jesus está vivo</b>O túmulo ficou vazio, porque Jesus ressuscitou.</div></li>
      <li><span class="ic">🏃‍♀️</span><div><b>Uma notícia para contar</b>As mulheres correram para contar a todo mundo.</div></li>
      <li><span class="ic">🕊️</span><div><b>Alegria e paz</b>Jesus disse aos amigos: "Paz seja com vocês!"</div></li>
    </ul>
    <div class="verse"><q>Ele não está aqui; ressuscitou!</q><span>Lucas 24:6</span></div>
    <div class="talk"><b>Para conversar em família</b>Qual é a notícia mais feliz que você já contou para alguém?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'pascoa.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'JES': 'Jesus', 'MM': 'Maria Madalena', 'ANJ': 'Anjos'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(JES|MM|ANJ|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s' % (NUM[c], CH[c]) + ('' if CH[c][-1] in '!?.' else '.')])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
# falas do jogo com a voz de cada personagem (as casas da fase 3)
for k, t, quem in re.findall(r"\['(r\d+)','([^']*)','([^']*)','[a-z]+'\]", P['GAME']): falas.append([k, quem, t])
json.dump(falas, open(os.path.join(AQUI, 'falas_pascoa.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
