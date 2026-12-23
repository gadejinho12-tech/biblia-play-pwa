# Monta filmes/rocha.html (A casa na rocha) a partir de filmes/natal.html + rocha_parts.js
# e gera falas_rocha.json. Depois: python3 regravar_filme.py rocha  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'rocha_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do rocha.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'rocha.html')):
    velho = open(os.path.join(F, 'rocha.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='monte'||l.sc==='cava'||l.sc==='chuva')")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'monte';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.monte)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['cava','rocha_casa','firme'][GS.phase-1]||'cava');")
s = s.replace('bp_natal_', 'bp_rocha_')
# personagens: rosto triste, sorrisos do rostinho, cabeça maior nas crianças, "maria-chiquinha", poses de abraço e bênção
R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else if(o.wow){ ell(3,7,3.4,4.4,'#5a2a22'); }\n"
  "  else if(C.smile===1){ ctx.fillStyle='#7a2a22'; ctx.beginPath(); ctx.arc(3,5,5,0,Math.PI); ctx.closePath(); ctx.fill(); ell(3,8.4,2.6,1.3,'#e87a7a'); }\n"
  "  else if(C.smile===2){ ctx.fillStyle='#ffffff'; ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(3,5,5.4,.05*Math.PI,.95*Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
R("  ctx.save(); ctx.translate(0,hy); if(pose==='lookup')", "  ctx.save(); ctx.translate(0,hy); if(C.kid){ ctx.translate(0,-3); ctx.scale(1.32,1.32); } if(pose==='lookup')")
R("  if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }",
  "  if(C.longhair && C.kid){ shade(0,-3,22,21,C.hair,mix(C.hair,'#000000',.3)); shade(-17,9,7,14,C.hair,mix(C.hair,'#000000',.3)); shade(17,9,7,14,C.hair,mix(C.hair,'#000000',.3)); }\n  else if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }\n  if(C.puffs){ shade(-21,-8,9,9,C.hair,mix(C.hair,'#000000',.3)); shade(21,-8,9,9,C.hair,mix(C.hair,'#000000',.3)); ell(-14,-10,3,3,'#f07a8a'); ell(14,-10,3,3,'#f07a8a'); }")
R("  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }",
  "  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }\n  else if(pose==='hug'){ h1=[-34,-42]; h2=[34,-42]; }\n  else if(pose==='bless'){ h1=[-36,-46]; h2=[30,-96]; }\n"
  "  else if(pose==='dig'){ const a=Math.sin(t*5); h1=[8,-46+a*6]; h2=[24,-32+a*8]; }\n  else if(pose==='wave'){ h1=[-22,-30]; h2=[30+Math.sin(t*8)*7,-98]; }")
R("if(pose==='sit') by=26;", "if(pose==='sit'||o.sentado) by=26;")
R("  if(pose==='sit'){ ctx.beginPath(); ctx.moveTo(-6,-22);", "  if(pose==='sit'||o.sentado){ ctx.beginPath(); ctx.moveTo(-6,-22);")
R("  if(pose==='carry'){", "  if(pose==='dig'){ const a=Math.sin(t*5); ctx.save(); ctx.translate(h1[0],h1[1]); ctx.rotate(-.42+a*.18); ctx.strokeStyle='#8a5a34'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(0,-6); ctx.lineTo(0,58); ctx.stroke(); ctx.fillStyle='#9aa4ae'; ctx.beginPath(); ctx.moveTo(-9,56); ctx.lineTo(9,56); ctx.lineTo(7,74); ctx.quadraticCurveTo(0,82,-7,74); ctx.closePath(); ctx.fill(); ctx.restore(); }\n  if(pose==='carry'){")
# celular deitado: a legenda fica em cima; a câmera desce a cena e afasta um pouco (CYX/ZX vêm do rocha_parts.js)
R("function layer(f,fn){ ctx.save(); const z=1+(cam.z*ZOOM*PZ()-1)*f; ctx.translate(W/2,H*CY);", "function layer(f,fn){ ctx.save(); const z=1+(cam.z*ZOOM*PZ()*ZX()-1)*f; ctx.translate(W/2,H*(CY+CYX()));")
# abertura: o monte visto de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.monte;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='Um monte na Galileia';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>A casa na rocha</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: A casa na rocha"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>A casa na rocha</h1>
    <p>Jesus contou a história de dois construtores: um construiu a casa na rocha, o outro na areia. Veio a chuva... qual casa ficou firme? Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Mateus 7:24-29<br>Depois do filme: o jogo <b>Construa na rocha!</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar Construa na rocha!</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">Construa na rocha!</div>
    <h1>A casa ficou firme! 🏠</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Quem ouve as minhas palavras e as pratica é como um homem prudente.</q><span>Mateus 7:24</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com Jesus</h3>
    <ul>
      <li><span class="ic">👂</span><div><b>Ouvir e fazer</b>Jesus quer que a gente ouça as palavras dele e faça o que Ele ensina.</div></li>
      <li><span class="ic">🪨</span><div><b>Firme na rocha</b>Quem segue Jesus fica firme, mesmo nos dias difíceis.</div></li>
      <li><span class="ic">⛏️</span><div><b>Sem pressa</b>O homem prudente cavou fundo, mesmo dando trabalho.</div></li>
    </ul>
    <div class="verse"><q>Quem ouve as minhas palavras e as pratica é como um homem prudente.</q><span>Mateus 7:24</span></div>
    <div class="talk"><b>Para conversar em família</b>O que Jesus ensina que a gente pode fazer hoje em casa?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'rocha.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'JES': 'Jesus', 'CRI': 'Criança da multidão', 'ROC': 'Construtor da rocha', 'ARE': 'Construtor da areia'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(JES|CRI|ROC|ARE|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s.' % (NUM[c], CH[c])])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_rocha.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
