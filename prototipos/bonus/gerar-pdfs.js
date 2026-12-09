// Gera os kits em PDF (filmes/bonus/<id>.pdf) e as miniaturas (filmes/bonus/<id>.png).
// Antes: node extrair-dados.js ; ./capturar-todas.sh ; python3 limpar-linhas.py
// Uso: node gerar-pdfs.js [id ...]      (sem id = todas as histórias)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const HIST = require('./historias.js');
const DES = require('./desenhos.js');
const DADOS = require('./dados.json');

const AQUI = __dirname, RAIZ = path.join(AQUI, '../..'), FILMES = path.join(RAIZ, 'filmes');
const SAI = path.join(FILMES, 'bonus'); fs.mkdirSync(SAI, { recursive: true });
const HTML = path.join(AQUI, 'gerado', 'html'); fs.mkdirSync(HTML, { recursive: true });
const url = f => 'file://' + f;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// cenas (2 por história) em cenas.txt
const CENAS = {};
for(const l of fs.readFileSync(path.join(AQUI, 'cenas.txt'), 'utf8').split('\n')){
  if(!l.trim() || l.startsWith('#')) continue; const [h, ...c] = l.trim().split(/\s+/); CENAS[h] = c.map(x => x.split(':')[0]); }

// sorteio que sempre dá o mesmo resultado para a mesma história
function rng(seed){ let h = 1779033703 ^ seed.length; for(const ch of seed){ h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
const shuffle = (a, r) => { a = a.slice(); for(let i = a.length-1; i > 0; i--){ const j = Math.floor(r()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ACENTO = Object.assign({ NOEMI:'NOEMI', BELEM:'BELÉM', FAMILIA:'FAMÍLIA', LEAO:'LEÃO' }, DADOS.ACENTO);
Object.assign(ACENTO, { PERDAO:'PERDÃO', ABRACO:'ABRAÇO' });
ACENTO.MOISES = 'MOISÉS';

/* ---------- caça-palavras ---------- */
function cacaPalavras(id, lista){
  const N = 10;
  for(let tent = 0; tent < 400; tent++){
    const r = rng(id + ':' + tent);
    const ws = lista.filter(w => w.length <= N).slice(0, 8).sort((a, b) => b.length - a.length);
    const g = Array.from({ length:N }, () => Array(N).fill(''));
    const pos = []; let ok = true, diag = 0;
    for(const w of ws){
      let feito = false;
      for(let k = 0; k < 300 && !feito; k++){
        const dirs = diag < 1 && w.length <= 6 && r() < .2 ? [[1,1]] : [[0,1],[1,0]];
        const [dr, dc] = dirs[Math.floor(r()*dirs.length)];
        const r0 = Math.floor(r()*(N - dr*(w.length-1))), c0 = Math.floor(r()*(N - dc*(w.length-1)));
        let cabe = true; for(let i = 0; i < w.length; i++){ const v = g[r0+dr*i][c0+dc*i]; if(v && v !== w[i]){ cabe = false; break; } }
        if(!cabe) continue;
        for(let i = 0; i < w.length; i++) g[r0+dr*i][c0+dc*i] = w[i];
        pos.push({ w, r0, c0, dr, dc }); if(dr && dc) diag++; feito = true;
      }
      if(!feito){ ok = false; break; }
    }
    if(!ok) continue;
    const AL = 'AAABCDEEEFGHIIJLMNOOOPQRRSSTTUUVZ';
    for(const row of g) for(let c = 0; c < N; c++) if(!row[c]) row[c] = AL[Math.floor(r()*AL.length)];
    const ordem = lista.filter(w => pos.some(p => p.w === w));
    return { N, g, pos, ordem };
  }
  throw new Error('caça-palavras não coube: ' + id);
}
function gradeSVG(cp, tam, resp){
  const c = tam / cp.N; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tam} ${tam}" class="grade">`;
  s += `<rect x="1" y="1" width="${tam-2}" height="${tam-2}" rx="${c*.35}" fill="#fff" stroke="#2B3A55" stroke-width="2"/>`;
  for(let i = 1; i < cp.N; i++){ s += `<path d="M${i*c} 4 V${tam-4} M4 ${i*c} H${tam-4}" stroke="#C9D6E3" stroke-width="1"/>`; }
  if(resp) for(const p of cp.pos){
    const x0 = (p.c0+.5)*c, y0 = (p.r0+.5)*c, x1 = (p.c0+p.dc*(p.w.length-1)+.5)*c, y1 = (p.r0+p.dr*(p.w.length-1)+.5)*c;
    s += `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="#FFC93C" stroke-width="${c*.78}" stroke-linecap="round" opacity=".85"/>`; }
  cp.g.forEach((row, r) => row.forEach((ch, k) => { s += `<text x="${(k+.5)*c}" y="${(r+.5)*c}" dy=".36em" text-anchor="middle">${ch}</text>`; }));
  return s + '</svg>';
}

/* ---------- labirinto ---------- */
function labirinto(id, C = 6, R = 7){
  const r = rng('lab:' + id);
  const viz = Array.from({ length:R*C }, () => ({ N:1, S:1, L:1, O:1 })), vis = new Set([0]), pilha = [0];
  while(pilha.length){
    const i = pilha[pilha.length-1], y = Math.floor(i/C), x = i % C;
    const op = [['N',0,-1,'S'],['S',0,1,'N'],['L',1,0,'O'],['O',-1,0,'L']].filter(([, dx, dy]) => { const nx = x+dx, ny = y+dy; return nx >= 0 && ny >= 0 && nx < C && ny < R && !vis.has(ny*C+nx); });
    if(!op.length){ pilha.pop(); continue; }
    const [d, dx, dy, inv] = op[Math.floor(r()*op.length)], j = (y+dy)*C + x+dx;
    viz[i][d] = 0; viz[j][inv] = 0; vis.add(j); pilha.push(j);
  }
  viz[0].N = 0; viz[R*C-1].S = 0; // entrada em cima à esquerda, saída embaixo à direita
  // caminho certo (para a página de respostas)
  const prev = new Map([[0, -1]]), fila = [0];
  while(fila.length){ const i = fila.shift(), y = Math.floor(i/C), x = i % C;
    for(const [d, dx, dy] of [['N',0,-1],['S',0,1],['L',1,0],['O',-1,0]]){ if(viz[i][d]) continue; const nx = x+dx, ny = y+dy; if(nx < 0 || ny < 0 || nx >= C || ny >= R) continue; const j = ny*C+nx; if(!prev.has(j)){ prev.set(j, i); fila.push(j); } } }
  const cam = []; for(let i = R*C-1; i !== -1; i = prev.get(i)) cam.unshift(i);
  return { C, R, viz, cam };
}
function labSVG(lab, cel, esp, resp){
  const { C, R, viz } = lab, w = C*cel, h = R*cel, m = esp;
  let d = '';
  viz.forEach((v, i) => { const x = (i % C)*cel + m, y = Math.floor(i/C)*cel + m;
    if(v.N) d += `M${x} ${y}H${x+cel}`; if(v.O) d += `M${x} ${y}V${y+cel}`;
    if(i % C === C-1 && v.L) d += `M${x+cel} ${y}V${y+cel}`; if(Math.floor(i/C) === R-1 && v.S) d += `M${x} ${y+cel}H${x+cel}`; });
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w+2*m} ${h+2*m}" class="lab">`;
  if(resp){ const pts = lab.cam.map(i => [((i % C)+.5)*cel + m, (Math.floor(i/C)+.5)*cel + m]);
    s += `<path d="M${pts[0][0]} ${m-cel*.4} L${pts.map(p => p.join(' ')).join(' L')} L${pts[pts.length-1][0]} ${h+m+cel*.4}" fill="none" stroke="#FF8A3D" stroke-width="${cel*.22}" stroke-linecap="round" stroke-linejoin="round"/>`; }
  return s + `<path d="${d}" fill="none" stroke="#2B3A55" stroke-width="${esp}" stroke-linecap="round"/></svg>`;
}

/* ---------- páginas ---------- */
const LILI = fs.readFileSync(path.join(FILMES, 'lili.svg'), 'utf8');
const SELO = url(path.join(FILMES, 'marca', 'um-projeto-para-fundo-claro.svg'));
function rodape(n, total){ return `<div class="rod"><span>Clubinho <b>do Reino</b> · clubinhodoreino</span><span>${n} / ${total}</span></div>`; }
function topo(h, tipo){ return `<div class="topo"><span class="chip">${esc(h.titulo)}</span><span class="tipo">${tipo}</span><span class="nome">Nome: <i></i></span></div>`; }

function kitHTML(h){
  const lista = h.palavras || DADOS.WORDS[h.id];
  const cp = cacaPalavras(h.id, lista);
  const qs = (h.perguntas ? h.perguntas.map(([q, ...a]) => ({ q, a })) : DADOS.QS.filter(q => q.s === h.id).slice(0, 5)).map((q, i) => {
    const r = rng('quiz:' + h.id + i); const op = shuffle(q.a.slice(0, 3), r); return { q:q.q, op, certa:op.indexOf(q.a[0]) }; });
  if(qs.length < (h.perguntas ? 3 : 5)) throw new Error('faltam perguntas: ' + h.id);
  const lab = labirinto(h.id);
  const cenas = CENAS[h.id];
  const imgs = [...cenas.map(c => url(path.join(AQUI, 'gerado', 'colorir', `${h.id}-${c}.png`))), 'svg:' + h.id];
  const total = 8; let n = 0; const pg = [];

  // 1. capa
  pg.push(`<section class="pag capa">
    <div class="sol"></div><div class="nuv n1"></div><div class="nuv n2"></div>
    <div class="marca">Clubinho <b>do Reino</b></div>
    <div class="lili">${LILI}</div>
    <p class="eyebrow">Kit para imprimir e colorir</p>
    <h1>${esc(h.titulo)}</h1>
    <p class="ref">${esc(h.ref)}</p>
    <ul class="tem"><li>3 desenhos para colorir</li><li>Caça-palavras</li><li>Quiz da história</li><li>${h.contar ? esc(h.contar[1]) : 'Labirinto'}</li><li>Respostas para os adultos</li></ul>
    <div class="grama"></div>
    <img class="selo" src="${SELO}" alt="Um projeto Bennet Four">
    ${rodape(++n, total)}</section>`);

  // 2-4. colorir
  imgs.forEach((src, i) => {
    const leg = h.legendas[i], m = leg.match(/^(.*)\s+\(([^)]+)\)\s*$/) || [0, leg, ''];
    const fig = src.startsWith('svg:') ? DES.svg(h.id) : `<img src="${src}" alt="">`;
    pg.push(`<section class="pag">${topo(h, 'Pinte o desenho')}
      <div class="quadro">${fig}</div>
      <p class="leg">${esc(m[1])}<small>${esc(m[2])}</small></p>
      ${rodape(++n, total)}</section>`);
  });

  // 5. caça-palavras
  const dirTxt = cp.pos.some(p => p.dr && p.dc) ? 'As palavras estão escondidas → para o lado, ↓ para baixo e ↘ na diagonal.' : 'As palavras estão escondidas → para o lado e ↓ para baixo.';
  pg.push(`<section class="pag">${topo(h, 'Caça-palavras')}
    <h2>Encontre as palavras</h2><p class="inst">${dirTxt} Pinte cada palavra que achar!</p>
    <div class="cp">${gradeSVG(cp, 600, false)}</div>
    <ul class="pal">${cp.ordem.map(w => `<li><i></i>${esc(ACENTO[w] || w)}</li>`).join('')}</ul>
    ${rodape(++n, total)}</section>`);

  // 6. quiz
  pg.push(`<section class="pag">${topo(h, 'Quiz da história')}
    <h2>Marque a resposta certa</h2><p class="inst">Um adulto lê a pergunta. A criança pinta o quadradinho da resposta.</p>
    <ol class="quiz">${qs.map(q => `<li><p>${esc(q.q)}</p><div class="ops">${q.op.map(o => `<span><i></i>${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>
    ${rodape(++n, total)}</section>`);

  // 7. labirinto (ou, se a história pede, "conte os peixes": contar = [quantos, título])
  if(h.contar) pg.push(`<section class="pag">${topo(h, esc(h.contar[1]))}
    <h2>${esc(h.contar[2])}</h2><p class="inst">Conte os peixinhos, pinte cada um e escreva quantos são no quadrado.</p>
    <div class="quadro conta">${DES.contar(h.contar[0])}</div>
    <p class="leg">São <span class="caixa"></span> peixinhos!</p>
    ${rodape(++n, total)}</section>`);
  else pg.push(`<section class="pag">${topo(h, 'Labirinto')}
    <h2>${esc(h.labirinto[2] || 'Ajude a Lili a chegar até ' + h.labirinto[1])}</h2><p class="inst">Comece ${h.labirinto[4] || 'na Lili'} e passe o lápis pelo caminho, sem atravessar as paredes.</p>
    <div class="labw"><div class="ini">${h.labirinto[3] ? DES.icone(h.labirinto[3]) : LILI}</div>${labSVG(lab, 100, 14, false)}<div class="fim">${DES.icone(h.labirinto[0])}</div></div>
  // 7. labirinto
  pg.push(`<section class="pag">${topo(h, 'Labirinto')}
    <h2>${esc(h.labirinto[2] || 'Ajude a Lili a chegar até ' + h.labirinto[1])}</h2><p class="inst">Comece ${h.labirinto[4] || 'na Lili'} e passe o lápis pelo caminho, sem atravessar as paredes.</p>
    <div class="labw"><div class="ini">${h.labirinto[3] ? DES.icone(h.labirinto[3]) : LILI}</div>${labSVG(lab, 100, 14, false)}<div class="fim">${DES.icone(h.labirinto[0])}</div></div>
    ${rodape(++n, total)}</section>`);

  // 8. respostas
  pg.push(`<section class="pag resp">${topo(h, 'Respostas')}
    <h2>Respostas <small>(para os adultos)</small></h2>
    <div class="rgrid">
      <div><h3>Caça-palavras</h3>${gradeSVG(cp, 600, true)}</div>
      ${h.contar ? `<div><h3>${esc(h.contar[1])}</h3><p class="leg">${h.contar[0]} peixinhos</p></div>` : `<div><h3>Labirinto</h3>${labSVG(lab, 100, 14, true)}</div>`}
    </div>
    <h3>Quiz</h3>
    <ol class="rq">${qs.map(q => `<li>${esc(q.q)} <b>${esc(q.op[q.certa])}</b></li>`).join('')}</ol>
    <p class="fim-txt">Que tal conversar sobre a história? Pergunte: “O que você mais gostou?” e “O que Deus nos ensina aqui?”</p>
    ${rodape(++n, total)}</section>`);

  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>${esc(h.titulo)} — Kit para imprimir</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800&display=swap">
<style>${CSS}</style><body>${pg.join('\n')}</body></html>`;
}

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff;color:#2B3A55;font-family:Nunito,system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pag{width:210mm;height:297mm;position:relative;overflow:hidden;padding:12mm 14mm 16mm;page-break-after:always;display:flex;flex-direction:column;align-items:center}
.pag:last-child{page-break-after:auto}
.rod{position:absolute;left:14mm;right:14mm;bottom:7mm;display:flex;justify-content:space-between;font:700 8.5pt Nunito,sans-serif;color:#7C8AA5}
.rod b{color:#FF8A3D;font-weight:800}
.topo{width:100%;display:flex;align-items:center;gap:4mm;margin-bottom:4mm}
.chip{font:800 11pt 'Baloo 2',sans-serif;background:#FFF3CF;border:1.4pt solid #FFC93C;border-radius:99px;padding:1mm 4mm}
.tipo{font:800 13pt 'Baloo 2',sans-serif;color:#FF8A3D}
.nome{margin-left:auto;font:700 10pt Nunito,sans-serif;display:flex;align-items:flex-end;gap:2mm}
.nome i{display:inline-block;width:48mm;border-bottom:1.2pt solid #2B3A55;height:5mm}
.quadro{width:178mm;height:217mm;border:2.2pt solid #2B3A55;border-radius:7mm;overflow:hidden;display:flex}
.quadro img,.quadro svg{width:100%;height:100%;display:block;object-fit:cover}
.leg{margin:5mm 0 0;text-align:center;font:800 15pt/1.25 Nunito,sans-serif;max-width:170mm}
.quadro.conta{height:180mm}.caixa{display:inline-block;width:22mm;height:14mm;border:1.8pt solid #2B3A55;border-radius:3mm;vertical-align:middle;margin:0 2mm}
.leg small{display:block;font:700 10.5pt Nunito,sans-serif;color:#5B6A86;margin-top:1mm}
h2{font:800 22pt/1.1 'Baloo 2',sans-serif;margin:2mm 0 1mm;text-align:center}
h2 small{font-size:12pt;color:#5B6A86}
h3{font:800 13pt 'Baloo 2',sans-serif;margin:3mm 0 2mm}
.inst{margin:0 0 5mm;font:700 11.5pt/1.4 Nunito,sans-serif;color:#5B6A86;text-align:center;max-width:165mm}
.cp .grade{width:158mm;height:158mm;display:block}
.grade text{font:800 34px 'Baloo 2',sans-serif;fill:#2B3A55}
.pal{list-style:none;margin:7mm 0 0;padding:0;display:grid;grid-template-columns:repeat(4,auto);gap:3mm 7mm;justify-content:center}
.pal li{font:800 14pt 'Baloo 2',sans-serif;display:flex;align-items:center;gap:2.2mm}
.pal i,.ops i{display:inline-block;width:6mm;height:6mm;border:1.6pt solid #2B3A55;border-radius:1.6mm;flex:none}
.quiz{margin:0;padding:0;list-style:none;counter-reset:q;width:100%;display:grid;gap:4mm}
.quiz li{counter-increment:q;border:1.4pt solid #D8E2EC;border-radius:5mm;padding:3mm 5mm 3.2mm 16mm;position:relative}
.quiz li::before{content:counter(q);position:absolute;left:4mm;top:2.6mm;width:9mm;height:9mm;border-radius:50%;background:#4FB8EE;color:#fff;font:800 14pt/9mm 'Baloo 2',sans-serif;text-align:center}
.quiz p{margin:0 0 2mm;font:800 13.5pt/1.3 Nunito,sans-serif}
.ops{display:flex;flex-direction:column;gap:1.6mm}
.ops span{display:flex;align-items:center;gap:3mm;font:700 12.5pt Nunito,sans-serif}
.ops i{width:7mm;height:7mm}
.labw{position:relative;width:150mm;display:flex;flex-direction:column;align-items:center;margin-top:16mm}
.labw .lab{width:150mm;display:block}
.ini{position:absolute;left:-2mm;top:-22mm;width:30mm}
.fim{position:absolute;right:-6mm;bottom:-27mm;width:34mm}
.ini svg,.fim svg{width:100%;height:auto;display:block}
.resp .rgrid{display:grid;grid-template-columns:1fr 1fr;gap:10mm;width:100%;align-items:start}
.resp .rgrid svg{width:100%;height:auto;display:block}
.resp .grade text{font-size:40px}
.resp h3{align-self:flex-start}
.rq{margin:0;padding-left:6mm;font:700 11pt/1.55 Nunito,sans-serif;align-self:flex-start}
.rq b{color:#2E8B2E;margin-left:1.5mm}
.fim-txt{margin-top:6mm;font:700 11pt/1.5 Nunito,sans-serif;color:#5B6A86;text-align:center;border-top:1pt dashed #D8E2EC;padding-top:4mm;width:100%}
/* capa */
.capa{justify-content:flex-start;text-align:center;background:linear-gradient(#DDF3FF,#fff 55%)}
.capa .sol{position:absolute;right:16mm;top:14mm;width:30mm;height:30mm;border-radius:50%;background:#FFC93C;box-shadow:0 0 0 5mm #FFE9A8}
.capa .nuv{position:absolute;background:#fff;border-radius:99px;height:11mm}
.capa .nuv::before,.capa .nuv::after{content:"";position:absolute;background:#fff;border-radius:50%}
.capa .n1{left:14mm;top:30mm;width:40mm}.capa .n1::before{width:16mm;height:16mm;left:7mm;top:-8mm}.capa .n1::after{width:20mm;height:20mm;left:16mm;top:-12mm}
.capa .n2{right:52mm;top:56mm;width:30mm}.capa .n2::before{width:12mm;height:12mm;left:5mm;top:-6mm}.capa .n2::after{width:15mm;height:15mm;left:12mm;top:-9mm}
.marca{position:relative;margin-top:22mm;font:800 22pt 'Baloo 2',sans-serif}
.marca b{color:#FF8A3D}
.capa .lili{position:relative;width:100mm;margin-top:14mm}
.capa .lili svg{width:100%;height:auto;display:block}
.eyebrow{margin:12mm 0 0;font:800 13pt Nunito,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#FF8A3D}
.capa h1{font:800 46pt/1.02 'Baloo 2',sans-serif;margin:2mm 0 0;max-width:175mm}
.capa .ref{margin:2mm 0 0;font:700 14pt Nunito,sans-serif;color:#5B6A86}
.tem{list-style:none;padding:0;margin:12mm 0 0;display:flex;flex-wrap:wrap;justify-content:center;gap:3mm;max-width:165mm}
.tem li{font:800 11.5pt Nunito,sans-serif;background:#fff;border:1.2pt solid #D8E2EC;border-radius:99px;padding:1.8mm 4.5mm}
.capa .grama{position:absolute;left:0;right:0;bottom:0;height:34mm;background:#62BD45;border-radius:50% 50% 0 0/14mm 14mm 0 0}
.capa .selo{position:absolute;bottom:17mm;left:50%;transform:translateX(-50%);width:82mm;background:#fff;border-radius:99px;padding:2.5mm 6mm}
.capa .rod{color:#fff}.capa .rod b{color:#FFF3CF}
`;

(async () => {
  const ids = process.argv.slice(2);
  const lista = HIST.filter(h => !ids.length || ids.includes(h.id));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for(const h of lista){
    const f = path.join(HTML, h.id + '.html');
    fs.writeFileSync(f, kitHTML(h));
    await page.goto(url(f), { waitUntil:'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const pdf = path.join(SAI, h.id + '.pdf');
    await page.pdf({ path:pdf, format:'A4', printBackground:true, preferCSSPageSize:true });
    console.log('pdf', h.id, (fs.statSync(pdf).size/1024).toFixed(0) + ' KB');
  }
  await browser.close();
})();
