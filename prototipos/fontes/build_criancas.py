# Monta filmes/criancas.html (Jesus e as Crianças) a partir de filmes/natal.html + criancas_parts.js
# e gera falas_criancas.json. Depois: python3 regravar_filme.py criancas  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'criancas_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do criancas.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'criancas.html')):
    velho = open(os.path.join(F, 'criancas.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')", "(l.sc==='correm'||l.sc==='caminho'||(l.sc==='vila'&&!l.talk))")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'vila';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.vila)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['vila','colo','festa'][GS.phase-1]||'vila');")
s = s.replace('bp_natal_', 'bp_criancas_')
# personagens: rosto triste, sorrisos do rostinho, cabeça maior nas crianças, "maria-chiquinha", poses de abraço e bênção
R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else if(C.smile===1){ ctx.fillStyle='#7a2a22'; ctx.beginPath(); ctx.arc(3,5,5,0,Math.PI); ctx.closePath(); ctx.fill(); ell(3,8.4,2.6,1.3,'#e87a7a'); }\n"
  "  else if(C.smile===2){ ctx.fillStyle='#ffffff'; ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(3,5,5.4,.05*Math.PI,.95*Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
R("  ctx.save(); ctx.translate(0,hy); if(pose==='lookup')", "  ctx.save(); ctx.translate(0,hy); if(C.kid){ ctx.translate(0,-3); ctx.scale(1.32,1.32); } if(pose==='lookup')")
R("  if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }",
  "  if(C.longhair && C.kid){ shade(0,-3,22,21,C.hair,mix(C.hair,'#000000',.3)); shade(-17,9,7,14,C.hair,mix(C.hair,'#000000',.3)); shade(17,9,7,14,C.hair,mix(C.hair,'#000000',.3)); }\n  else if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }\n  if(C.puffs){ shade(-21,-8,9,9,C.hair,mix(C.hair,'#000000',.3)); shade(21,-8,9,9,C.hair,mix(C.hair,'#000000',.3)); ell(-14,-10,3,3,'#f07a8a'); ell(14,-10,3,3,'#f07a8a'); }")
R("  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }",
  "  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }\n  else if(pose==='hug'){ h1=[-34,-42]; h2=[34,-42]; }\n  else if(pose==='bless'){ h1=[-36,-46]; h2=[30,-96]; }")
R("if(pose==='sit') by=26;", "if(pose==='sit'||o.sentado) by=26;")
R("  if(pose==='sit'){ ctx.beginPath(); ctx.moveTo(-6,-22);", "  if(pose==='sit'||o.sentado){ ctx.beginPath(); ctx.moveTo(-6,-22);")
# abertura: a vila vista de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.vila;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='Uma vila da Judeia';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>Jesus e as Crianças</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: Jesus e as crianças"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>Jesus e as Crianças</h1>
    <p>Umas mães levaram os filhos até Jesus. Os discípulos disseram "agora não"... mas Jesus abriu os braços: "Deixem as crianças virem até mim!" Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Marcos 10:13-16<br>Depois do filme: o jogo <b>Venham até Jesus</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar Venham até Jesus</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">Venham até Jesus</div>
    <h1>Jesus ama você! 💛</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Deixem as crianças virem até mim.</q><span>Marcos 10:14</span></div>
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
      <li><span class="ic">🤗</span><div><b>Jesus ama as crianças</b>Ele parou tudo para receber cada uma.</div></li>
      <li><span class="ic">⏰</span><div><b>Você é importante</b>Jesus sempre tem tempo para você.</div></li>
      <li><span class="ic">🙌</span><div><b>Confiar como criança</b>Jesus disse que o Reino de Deus é de quem confia como uma criança.</div></li>
    </ul>
    <div class="verse"><q>Deixem as crianças virem até mim.</q><span>Marcos 10:14</span></div>
    <div class="talk"><b>Para conversar em família</b>O que você gostaria de contar para Jesus hoje?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'criancas.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'JES': 'Jesus', 'MAE': 'Mamãe', 'MEA': 'Menina', 'MEO': 'Menino', 'DIS': 'Discípulos'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(JES|MAE|MEA|MEO|DIS|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s.' % (NUM[c], CH[c])])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_criancas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
