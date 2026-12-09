# Monta filmes/jose.html (José e a Túnica Colorida) a partir de filmes/natal.html + jose_parts.js
# e gera falas_jose.json. Depois: python3 regravar_filme.py jose  (e rode este script de novo: ele guarda os áudios)
# Elenco com chaves próprias (joseMenino, joseEgito, jaco, irmao1..11, farao): o José do Natal (jose) continua igual.
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'jose_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do jose.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'jose.html')):
    velho = open(os.path.join(F, 'jose.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("(l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')) l.dur=Math.max(lineDur(l),7.4)", "(l.sc==='buraco'||l.sc==='sonho'||l.sc==='abraco')) l.dur=Math.max(lineDur(l),l.sc==='buraco'? 11 : 8)")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'canaa';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.canaa)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['tunica','explica','abraco'][GS.phase-1]||'canaa');")
s = s.replace('bp_natal_', 'bp_jose_')
# personagens: a túnica colorida, o colar de ouro, o lenço do faraó, rosto triste, abraço e os irmãos falando juntos
R("  const talk = TALK===id ? MOUTH : 0;", "  const talk = (TALK===id || (TALK==='irmaos' && id.indexOf('irmao')===0)) ? MOUTH : 0;")
R("  ctx.fillStyle=vgrad(-70,-8,[[0,C.robe[0]],[1,C.robe[1]]]); ctx.fill();\n",
  "  ctx.fillStyle=vgrad(-70,-8,[[0,C.robe[0]],[1,C.robe[1]]]); ctx.fill();\n"
  "  if(o.tunica!=null? o.tunica : C.tunica){ const cs=o.cores||TCORES; ctx.save(); ctx.clip(); cs.forEach((c,i)=>{ ctx.fillStyle=c||'#fbf7ee'; ctx.fillRect(-34,-72+i*64/cs.length,68,64/cs.length+.6); }); ctx.restore(); }\n")
R("  ctx.strokeStyle=C.sash; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-18,-36); ctx.quadraticCurveTo(0,-29,18,-36); ctx.stroke();\n",
  "  ctx.strokeStyle=C.sash; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-18,-36); ctx.quadraticCurveTo(0,-29,18,-36); ctx.stroke();\n"
  "  if(o.colar!=null? o.colar : C.colar){ ctx.strokeStyle='#f2c24a'; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(-15,-68); ctx.quadraticCurveTo(0,-50,15,-68); ctx.stroke(); ctx.strokeStyle='#3f8fd8'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-12,-63); ctx.quadraticCurveTo(0,-50,12,-63); ctx.stroke(); }\n")
R("  if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }",
  "  if(C.nemes){ ctx.fillStyle='#f2c24a'; ctx.beginPath(); ctx.moveTo(-19,-14); ctx.lineTo(19,-14); ctx.lineTo(27,30); ctx.lineTo(-27,30); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#3f6fc8'; ctx.lineWidth=3; for(let k=0;k<5;k++){ const yy=-4+k*8; ctx.beginPath(); ctx.moveTo(-21-k*1.4,yy); ctx.lineTo(21+k*1.4,yy); ctx.stroke(); } }\n"
  "  if(C.longhair){ shade(0,6,22,27,C.hair,mix(C.hair,'#000000',.3)); }")
R("  if(C.helmet){", "  if(C.nemes){ ctx.fillStyle='#f2c24a'; ctx.beginPath(); ctx.ellipse(0,-8,21,14,0,Math.PI,0); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#3f6fc8'; ctx.lineWidth=3; ctx.beginPath(); for(const r of [8,14]){ ctx.moveTo(-r-6,-8); ctx.quadraticCurveTo(0,-8-r*1.4,r+6,-8); } ctx.stroke(); ctx.fillStyle='#3f6fc8'; ctx.fillRect(-21,-10,42,4); ell(0,-22,3.5,4.5,'#e8503a'); }\n  if(C.helmet){")
R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
R("  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }", "  else if(pose==='hug'){ h1=[24,-58]; h2=[34,-50]; }\n  else if(pose==='kneel'){ h1=[22,-24]; h2=[30,-20]; }")
# abertura: o acampamento de tendas em Canaã, visto de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.canaa;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='A terra de Canaã';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>José e a Túnica Colorida</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: José e a Túnica Colorida"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>José e a Túnica Colorida</h1>
    <p>José ganhou do pai uma túnica de muitas cores. Os irmãos ficaram com ciúme e José foi parar bem longe, no Egito... mas Deus estava com ele! Uma história de perdão, com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Gênesis 37–45<br>Depois do filme: o jogo <b>A Túnica de José</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar A Túnica de José</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">A Túnica de José</div>
    <h1>A família junta de novo! 🤗</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Deus me mandou na frente para salvar a vida de muita gente.</q><span>Gênesis 45:5</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com José</h3>
    <ul>
      <li><span class="ic">🙏</span><div><b>Deus está junto</b>Mesmo longe de casa, Deus cuidou de José.</div></li>
      <li><span class="ic">🤗</span><div><b>Perdoar</b>José perdoou os irmãos que fizeram mal a ele.</div></li>
      <li><span class="ic">🌾</span><div><b>Deus transforma</b>Deus usou uma coisa triste para salvar muita gente.</div></li>
    </ul>
    <div class="verse"><q>Deus me mandou na frente para salvar a vida de muita gente.</q><span>Gênesis 45:5</span></div>
    <div class="talk"><b>Para conversar em família</b>Tem alguém que a gente precisa perdoar?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'jose.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'JM': 'José menino', 'JE': 'José adulto', 'IRM': 'Irmãos', 'FAR': 'Faraó'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(JM|JE|IRM|FAR|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s.' % (NUM[c], CH[c])])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_jose.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
