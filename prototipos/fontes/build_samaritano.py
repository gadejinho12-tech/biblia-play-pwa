# Monta filmes/samaritano.html (O Bom Samaritano) a partir de filmes/natal.html + samaritano_parts.js
# e gera falas_samaritano.json. Depois: python3 regravar_filme.py samaritano  (e rode este script de novo: ele guarda os áudios)
import json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(AQUI, '..', '..', 'filmes')
s = open(os.path.join(F, 'natal.html'), encoding='utf-8').read()
P = {m.group(1): m.group(2) for m in re.finditer(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', open(os.path.join(AQUI, 'samaritano_parts.js'), encoding='utf-8').read(), re.S)}

def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def entre(a, b, novo, manter_b=True):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + novo + (s[j:] if manter_b else s[j + len(b):])

# áudios: reaproveita os já gravados do samaritano.html (se existir); senão começa vazio
rec, dur = '{}', '{}'
if os.path.exists(os.path.join(F, 'samaritano.html')):
    velho = open(os.path.join(F, 'samaritano.html'), encoding='utf-8').read()
    rec = re.search(r'const REC = (\{.*?\});\n', velho, re.S).group(1); dur = re.search(r'const REC_DUR = (\{[^}]*\});', velho).group(1)
s = re.sub(r'const REC = \{.*?\};\n', lambda m: 'const REC = ' + rec + ';\n', s, count=1, flags=re.S)
s = re.sub(r'const REC_DUR = \{[^}]*\};', lambda m: 'const REC_DUR = ' + dur + ';', s, count=1)
# elenco, cenas, roteiro, trilha e jogo
R('const CAST={\n', 'const CAST={\n' + P['CAST'])
R('/* ================= ROTEIRO', P['SCENES'] + '/* ================= ROTEIRO')
entre('const CH=', 'let vi=0;', P['ROTEIRO'])
R("SCRIPT.forEach(l=>{ if(l.card==null && (l.sc==='viagem'||l.sc==='magos'||l.sc==='estabulo')) l.dur=Math.max(lineDur(l),7.4); });",
  "const MIN_DUR={estrada:8.6, passam:9.8, samaritano:10.6, curativo:10.4, hospedaria:7.4, caido:4.2, cuida:5, ensina:4.4, faca_mesmo:4.5}; /* tempo para a cena acontecer */\n"
  "SCRIPT.forEach(l=>{ if(l.card==null && !l.intro && MIN_DUR[l.sc]) l.dur=Math.max(lineDur(l),MIN_DUR[l.sc]); });")
entre('const MOOD=', '\nlet chordT', P['MOOD'].rstrip('\n'))
entre('/* ================= JOGO DE RECOMPENSA', '/* ================= LOOP', P['GAME'])
R("const scName=P.started? l.sc : 'estabulo';", "const scName=P.started? l.sc : 'ensina';")
R("(SC[scName]||SC.estabulo)(P.started? P.scT : 6.5)", "(SC[scName]||SC.ensina)(P.started? P.scT : 6.5)")
R("music(dt, GS.phase===1?'estabulo':(GS.phase===2?'pastores':'magos'));", "music(dt, ['cuida','samaritano','hospedaria'][GS.phase-1]||'cuida');")
s = s.replace('bp_natal_', 'bp_samaritano_')
# personagens: rosto triste, olhos fechados (descansando), roupa rasgada, dodói e curativo na perna (sem sangue)
R("  if(pose==='sleep'){", "  if(pose==='sleep'||o.sleep){")
R("  ctx.strokeStyle=C.sash; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-18,-36); ctx.quadraticCurveTo(0,-29,18,-36); ctx.stroke();",
  "  ctx.strokeStyle=C.sash; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-18,-36); ctx.quadraticCurveTo(0,-29,18,-36); ctx.stroke();\n"
  "  if(o.torn){ ctx.save(); ctx.strokeStyle=mix(C.robe[1],'#000000',.3); ctx.lineWidth=1.8; ctx.lineJoin='round'; ctx.beginPath(); ctx.moveTo(-20,-16); ctx.lineTo(-16,-24); ctx.lineTo(-12,-17); ctx.lineTo(-8,-25); ctx.lineTo(-4,-15); ctx.moveTo(8,-56); ctx.lineTo(12,-50); ctx.lineTo(9,-46); ctx.lineTo(14,-41); ctx.stroke(); ctx.fillStyle=mix(C.robe[0],'#ffffff',.35); ctx.beginPath(); ctx.moveTo(-18,-18); ctx.lineTo(-14,-23); ctx.lineTo(-10,-18); ctx.closePath(); ctx.fill(); ctx.restore(); }")
R("  ctx.translate(0,by);\n", "  if(o.band){ ctx.save(); ctx.fillStyle='#fffdf6'; ctx.strokeStyle='rgba(150,130,110,.6)'; ctx.lineWidth=1; const bx=pose==='sit'? 19 : 6, byy=pose==='sit'? -9 : -8; rr(bx-5.5,byy-5,11,10,3); ctx.fill(); ctx.stroke(); ctx.restore(); }\n"
  "  else if(o.dodoi>0){ ctx.save(); ctx.globalAlpha=Math.min(1,o.dodoi); const bx=pose==='sit'? 19 : 6, byy=pose==='sit'? -9 : -8; ell(bx,byy,4.2,3.2,'#f29a9a'); ell(bx-1,byy-1,1.8,1,'rgba(255,255,255,.55)'); ctx.restore(); }\n  ctx.translate(0,by);\n")

R("  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }",
  "  else if(o.sad){ ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,11.5,4,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); }\n"
  "  else { ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(3,6,4.5,.2*Math.PI,.8*Math.PI); ctx.stroke(); }")
# abertura: o palácio da Babilônia ao entardecer, visto de longe
R("const prim=SCRIPT.find(l=>!l.intro && l.card==null).sc, cena=SC[prim];", "const cena=SC.estrada;")
s = re.sub(r"const ABERTURA_TITULO=.*?;\n", lambda m: "const ABERTURA_TITULO='A estrada para Jericó';\n", s, count=1)
# textos da página
R('<title>O Nascimento de Jesus</title>', '<title>O Bom Samaritano</title>')
R('aria-label="Filme ilustrado: O nascimento de Jesus"', 'aria-label="Filme ilustrado: O Bom Samaritano"')
entre('<div class="screen" id="cover">', '<div id="ghud"', '''<div class="screen" id="cover">
  <div class="page cover">
    <div class="eyebrow">Clubinho do Reino · Filmes</div>
    <h1>O Bom Samaritano</h1>
    <p>Um homem ficou machucado na estrada. Dois passaram direto... mas um samaritano parou para cuidar dele. Uma história que Jesus contou sobre amar o próximo. Com narração, para assistir em família.</p>
    <button class="go" id="play">▶ Assistir o filme</button>
    <div class="row" style="margin-top:12px"><a class="ghost" href="index.html">📚 Voltar à estante</a></div>
    <div class="meta">Cerca de 2 minutos · 4 capítulos · Lucas 10:25-37<br>Depois do filme: o jogo <b>O Bom Samaritano</b>, com 3 fases diferentes 🎁</div>
    <div class="row" style="margin-top:10px"><button class="ghost" id="coverGame" hidden>🎮 Jogar O Bom Samaritano</button></div>
  </div>
</div>
''')
entre('<div class="screen" id="gwin" hidden>', '<div class="screen" id="summary" hidden>', '''<div class="screen" id="gwin" hidden>
  <div class="page cover">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow">O Bom Samaritano</div>
    <h1>Você cuidou do viajante! 💛</h1>
    <div class="stars" id="gStars">⭐⭐⭐</div>
    <p id="gRes"></p>
    <div class="verse"><q>Vá e faça o mesmo.</q><span>Lucas 10:37</span></div>
    <div class="row"><button class="go" id="gAgain">↻ Jogar de novo</button><button class="ghost" id="gFilm">🎬 Ver o filme</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
entre('<div class="screen" id="summary" hidden>', '\n<script>', '''<div class="screen" id="summary" hidden>
  <div class="page sum">
    <div class="bp-hello" hidden><img alt=""><span></span></div>
    <div class="eyebrow" style="text-align:center">Resumo da história</div>
    <h3>O que aprendemos com o bom samaritano</h3>
    <ul>
      <li><span class="ic">🩹</span><div><b>Ajudar quem precisa</b>O samaritano parou para cuidar.</div></li>
      <li><span class="ic">💛</span><div><b>Amar todo mundo</b>O próximo é qualquer pessoa, até quem é diferente de nós.</div></li>
      <li><span class="ic">🌟</span><div><b>Fazer o bem</b>Jesus quer que a gente faça como o samaritano.</div></li>
    </ul>
    <div class="verse"><q>Vá e faça o mesmo.</q><span>Lucas 10:37</span></div>
    <div class="talk"><b>Para conversar em família</b>Quem a gente pode ajudar esta semana?</div>
    <div class="row"><button class="go" id="toGame">🎁 Agora é sua vez: jogar!</button><button class="ghost" id="again">↻ Assistir de novo</button><a class="ghost" href="index.html">📚 Estante</a></div>
  </div>
</div>
''')
for velho in ('Biblinha Play', 'Bíblia Play', 'Amiguinhos', 'TV das Ovelhinhas'):
    assert velho not in s, velho
open(os.path.join(F, 'samaritano.html'), 'w', encoding='utf-8').write(s)

# falas para gravar (mesma numeração do filme: v01.. e c1..c4)
roteiro = P['ROTEIRO']
CH = re.findall(r"'([^']+)'", re.search(r'const CH=\[(.*?)\];', roteiro).group(1))
QUEM = {'N': 'Narrador', 'JES': 'Jesus', 'PRO': 'Professor da lei', 'VIA': 'Viajante', 'SAM': 'Samaritano'}
NUM = ['um', 'dois', 'três', 'quatro']
falas = []; vi = 0
for m in re.finditer(r"\{card:(\d)\}|\.\.\.(JES|PRO|VIA|SAM|N)\('((?:[^'\\]|\\.)*)'\)", roteiro):
    if m.group(1) is not None:
        c = int(m.group(1)); falas.append(['c%d' % (c + 1), 'Narrador', 'Capítulo %s. %s' % (NUM[c], CH[c] if CH[c][-1] in '?!.' else CH[c] + '.')])
    else:
        vi += 1; falas.append(['v%02d' % vi, QUEM[m.group(2)], m.group(3)])
json.dump(falas, open(os.path.join(AQUI, 'falas_samaritano.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('ok:', len(falas), 'falas')
