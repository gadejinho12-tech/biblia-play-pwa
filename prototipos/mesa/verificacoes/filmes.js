// B) FILMES — áudio de cada fala, elenco só pt-BR, abertura, resumo com versículo e "Para conversar em família",
// pular até o fim NÃO pode marcar como assistido, controles ficam ≥4 s na tela, botão Pular clicável,
// indicador de progresso, legenda com espaços entre as palavras e fotos de 4 cenas (iPhone em pé e deitado).
const fs = require('fs'), path = require('path');
const { abrir, APARELHOS, sleep } = require('../lib/navegador');
const { fila } = require('../lib/fila');

const G = 'B. Filmes';
const D = {
  audio: 'Toda fala narrada do roteiro (SCRIPT) tem áudio gravado (REC) e duração (REC_DUR). Sem isso o aparelho lê com voz robótica.',
  elenco: 'Só vozes pt-BR no elenco (prototipos/fontes/gerar_vozes_edge.py): narradora Francisca, homens Antônio, mulheres Thalita. Todo personagem do filme está no elenco.',
  abertura: 'O filme começa com a abertura do Clubinho (linha intro no começo do roteiro).',
  formato: '4 capítulos e cerca de 2 minutos no total (modelo aprovado).',
  resumo: 'O resumo final tem versículo com referência e o quadro "Para conversar em família".',
  pular: 'Na primeira vez o "Pular ⏭" não aparece e o jogo fica trancado até o fim do filme. Se aparecer, apertar Pular NÃO pode marcar ✓ ASSISTIDO nem dar as moedinhas.',
  controles: 'Depois de um toque na tela, os controles (e o ✕ / Pular) ficam visíveis por pelo menos 4 segundos, e o "Pular" dá para tocar.',
  progresso: 'Existe um indicador de progresso/tempo para a família saber quanto falta.',
  legenda: 'O texto da legenda (o que o leitor de tela lê) tem espaço entre as palavras: nada de "palavra.Outra" grudado.',
  fotos: 'Fotos de 4 cenas (uma por capítulo) no iPhone em pé e deitado, para uma pessoa conferir se algum personagem ficou cortado na borda. A máquina não julga isso sozinha.',
  erros: 'Nenhum erro de JavaScript enquanto o filme roda.',
};

// Elenco do gerador de vozes (leitura estática do .py)
function lerElenco(raiz) {
  const f = path.join(raiz, 'prototipos/fontes/gerar_vozes_edge.py');
  if (!fs.existsSync(f)) return null;
  const s = fs.readFileSync(f, 'utf8'); const el = {};
  const bloco = (s.match(/ELENCO\s*=\s*\{([\s\S]*?)\n\}/) || [])[1] || '';
  for (const m of bloco.matchAll(/'([^']+)'\s*:\s*\(\s*'([^']+)'/g)) el[m[1]] = m[2];
  const homens = (s.match(/HOMENS\s*=\s*\(\s*'([^']+)'/) || [])[1];
  const todas = [...s.matchAll(/'([a-z]{2}-[A-Z]{2}-[A-Za-z]+Neural)'/g)].map(m => m[1]);
  return { el, homens, todas };
}

async function estatico(ctx, id, elenco) {
  const { c, p, erros } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: 'pc', esperar: 600 });
  const r = { id };
  try {
    const info = await p.evaluate(() => {
      const L = SCRIPT.map((l, i) => ({ i, sc: l.sc, card: l.card, intro: !!l.intro, summary: !!l.summary, who: l.who, rec: l.rec, dur: l.dur,
        text: (l.text || '').slice(0, 80), temRec: !!(l.rec && REC[l.rec]), recOk: !!(l.rec && /^data:audio\/[a-z0-9]+;base64,.{800}/.test(REC[l.rec] || '')), recDur: l.rec ? REC_DUR[l.rec] : undefined }));
      const sum = document.getElementById('summary');
      const verso = sum && sum.querySelector('.verse q'), ref = sum && sum.querySelector('.verse span, .verse small');
      const talk = sum && sum.querySelector('.talk');
      return { L, CH: typeof CH !== 'undefined' ? CH.length : null, TOTAL: typeof TOTAL !== 'undefined' ? TOTAL : null,
        verso: verso ? verso.textContent.trim() : '', ref: ref ? ref.textContent.trim() : '', talk: talk ? talk.textContent.trim() : '',
        subAria: (() => { const s = document.getElementById('sub'); return s ? { live: s.getAttribute('aria-live'), role: s.getAttribute('role') } : null; })() };
    });
    r.info = info;
    // legenda: entra em cada fala narrada e lê o texto que o leitor de tela recebe
    const grudes = [];
    for (const l of info.L) { if (l.intro || l.card != null || l.summary) continue;
      const t = await p.evaluate(i => { __enter(i); const s = document.querySelector('#sub .txt') || document.getElementById('sub'); if(!s) return ''; const c = s.cloneNode(true); c.querySelectorAll('[aria-hidden="true"]').forEach(e => e.remove()); return c.textContent; }, l.i); // só o que o leitor de tela lê (sem o que está escondido com aria-hidden)
      const m = t.match(/[\p{Ll}\d][.,!?;:…»"”)]*[\p{Lu}(]/u) || t.match(/[.,!?;:…][\p{L}]/u);
      if (m) grudes.push({ i: l.i, trecho: t.slice(Math.max(0, m.index - 18), m.index + 20).replace(/\s+/g, ' '), ref: /\d+:\d+/.test(t.slice(m.index, m.index + 40)) });
    }
    r.grudes = grudes;
  } catch (e) { erros.push('Falhou ao ler o roteiro: ' + e.message.split('\n')[0]); }
  r.erros = erros; await c.close();

  // ---- avaliar
  const res = ctx.res, alvo = id;
  if (!r.info) { res.add({ grupo: G, alvo, titulo: 'Roteiro legível', desc: 'A mesa precisa ler o SCRIPT do filme.', cor: 'vermelho', detalhes: erros }); return; }
  const { L } = r.info;
  const falta = L.filter(l => !l.intro && (l.card != null || l.text) && !(l.temRec && l.recOk && l.recDur > 0))
    .map(l => `linha ${l.i}${l.card != null ? ' (título do capítulo)' : ''} ${l.who ? '[' + l.who + '] ' : ''}"${l.text}" → ${!l.rec ? 'sem rec' : !l.temRec ? 'REC["' + l.rec + '"] não existe' : !l.recOk ? 'REC["' + l.rec + '"] não parece áudio' : 'sem REC_DUR'}`);
  res.conferir({ grupo: G, alvo, titulo: 'Áudio de todas as falas', desc: D.audio }, falta, 'vermelho', `${L.filter(l => l.temRec).length} falas com áudio gravado`);

  if (elenco) {
    const probs = [];
    const naoPt = [...new Set(elenco.todas.filter(v => !/^pt-BR-/.test(v)))];
    if (naoPt.length) probs.push(['vermelho', 'vozes que não são pt-BR no gerador: ' + naoPt.join(', ')]);
    if (!/Francisca/.test(elenco.el['Narrador'] || '')) probs.push(['vermelho', 'a narradora não é a Francisca: ' + elenco.el['Narrador']]);
    const quem = [...new Set(L.map(l => l.who).filter(w => w && w !== 'Narrador' && w !== 'Narradora'))];
    for (const w of quem) if (!elenco.el[w]) probs.push(['amarelo', `"${w}" não está no ELENCO: vai sair com a voz padrão de homem (${elenco.homens}). Se for mulher/criança, inclua no elenco.`]);
    res.add({ grupo: G, alvo, titulo: 'Elenco só pt-BR', desc: D.elenco, cor: probs.some(x => x[0] === 'vermelho') ? 'vermelho' : probs.length ? 'amarelo' : 'verde',
      detalhes: probs.length ? probs.map(x => x[1]) : ['personagens: ' + (quem.map(w => w + ' → ' + (elenco.el[w] || '').replace(/^pt-BR-|Neural$/g, '')).join(', ') || 'só narradora')] });
  }
  res.conferir({ grupo: G, alvo, titulo: 'Abertura', desc: D.abertura }, L[0] && L[0].intro ? [] : ['a primeira linha do roteiro não é a abertura (intro:true)'], 'vermelho', 'abertura presente');
  const fp = [];
  if (r.info.CH !== 4) fp.push(`${r.info.CH} capítulos (o modelo é 4)`);
  if (r.info.TOTAL && (r.info.TOTAL < 90 || r.info.TOTAL > 180)) fp.push(`duração total ${Math.round(r.info.TOTAL)} s (o modelo é ~2 min)`);
  res.conferir({ grupo: G, alvo, titulo: '4 capítulos, ~2 min', desc: D.formato }, fp, 'amarelo', `${r.info.CH} capítulos, ${Math.round(r.info.TOTAL || 0)} s`);
  const rp = [];
  if (!L.some(l => l.summary)) rp.push('o roteiro não tem a linha de resumo (summary:true)');
  if (!r.info.verso) rp.push('resumo sem versículo'); else if (!/\d+[.:]\d+/.test(r.info.ref)) rp.push('versículo sem referência (ex.: Rute 1:16)');
  if (!/Para conversar em fam[ií]lia/i.test(r.info.talk)) rp.push('falta o quadro "Para conversar em família"');
  else if (r.info.talk.replace(/Para conversar em fam[ií]lia/i, '').trim().length < 10) rp.push('"Para conversar em família" sem pergunta');
  res.conferir({ grupo: G, alvo, titulo: 'Resumo com versículo e conversa', desc: D.resumo }, rp, 'vermelho', `"${r.info.verso.slice(0, 60)}" (${r.info.ref})`);
  const gr = r.grudes || [];
  const corG = gr.length ? 'vermelho' : 'verde'; // o leitor de tela lê "triste.Rute 1:3" como uma palavra só
  const detG = gr.slice(0, 6).map(g => `linha ${g.i}: "…${g.trecho}…"${g.ref ? ' (referência bíblica grudada na fala)' : ''}`);
  if (gr.length > 6) detG.push(`…e mais ${gr.length - 6} falas`);
  if (r.info.subAria && !r.info.subAria.live) detG.push('obs.: a legenda (#sub) não tem aria-live; o leitor de tela não anuncia as falas sozinho');
  res.add({ grupo: G, alvo, titulo: 'Legenda com espaços (leitor de tela)', desc: D.legenda, cor: corG, detalhes: detG.length ? detG : ['nenhuma palavra grudada'] });
  return r.erros;
}

// Pular até o fim: não pode marcar ✓ ASSISTIDO
async function pular(ctx, id, ap) {
  const { c, p, erros, toque, vw, vh } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: ap, esperar: 500 });
  const out = { erros, fotos: [] };
  try {
    await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
    if (toque) await p.tap('#play'); else await p.click('#play');
    await sleep(1200);
    const vis = await p.evaluate(() => { const x = document.getElementById('xskip'); if (!x) return 'sem'; const b = document.getElementById('xbar'); return (b && !b.hidden && !b.classList.contains('hide') && !x.hidden) ? 'ok' : 'escondido'; });
    // primeira vez assistindo: o Pular nem aparece e o jogo fica trancado (padrão novo)
    const pv = await p.evaluate(() => { const x = document.getElementById('xskip'), g = document.getElementById('toGame'); return { skipEscondido: !!x && x.hidden, jogoTrancado: !!g && g.disabled }; });
    if (vis === 'sem') { out.semBotao = true; }
    else if (pv.skipEscondido) { out.primeiraVez = pv; }
    else {
      if (vis !== 'ok') { await p.mouse.click(vw / 2, vh / 2); await sleep(300); }
      if (toque) await p.tap('#xskip', { timeout: 3000 }); else await p.click('#xskip', { timeout: 3000 });
      await sleep(1500);
      out.st = await p.evaluate(id => ({ visto: localStorage.getItem('bp_' + id + '_visto'), moeda: localStorage.getItem('bp_' + id + '_moeda'), moedas: localStorage.getItem('bp_moedas'), resumo: !document.getElementById('summary').hidden }), id);
      const f = ctx.res.foto(`filme-${id}-${ap}-depois-de-pular.png`); await p.screenshot({ path: f }); out.fotos.push(f);
    }
  } catch (e) { out.falha = e.message.split('\n')[0]; }
  await c.close(); return out;
}

// Controles: tempo visíveis depois de um toque e "Pular" clicável
async function controles(ctx, id, ap) {
  const { c, p, erros, toque, cdp, vw, vh } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: ap, esperar: 500 });
  const out = { erros, fotos: [] };
  // quem já assistiu uma vez vê o Pular: é esse caso que importa para o toque
  try { await p.evaluate(id => { try { localStorage.setItem('bp_' + id + '_visto', '1'); } catch (e) {} }, id); await p.reload(); await sleep(500); } catch (e) {}
  const estado = () => p.evaluate(() => {
    const vis = el => { if (!el || el.hidden || el.closest('[hidden]')) return false; let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o > .5 && getComputedStyle(el).pointerEvents !== 'none'; };
    const x = document.getElementById('xskip'), r = x && x.getBoundingClientRect();
    let clic = false; if (r && r.width) { const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); clic = !!h && (h === x || x.contains(h)) && vis(x); }
    const bar = document.getElementById('bar');
    const tempo = [...document.querySelectorAll('#ctrl *, #top, [role=progressbar], progress')].some(e => /\b\d{1,2}:\d{2}\b/.test(e.textContent || '')) || !!document.querySelector('#ctrl [role=progressbar], #ctrl progress, [role=timer]');
    return { ctrl: vis(document.getElementById('ctrl')), xbar: vis(document.getElementById('xbar')), clic, xw: r ? Math.round(r.width) : 0, xh: r ? Math.round(r.height) : 0,
      barra: !!(bar && bar.children.length), nBarra: bar ? bar.children.length : 0, tempo };
  });
  try {
    if (toque) await p.tap('#play'); else await p.click('#play');
    // espera os controles sumirem sozinhos
    const t0 = Date.now(); let st;
    while (Date.now() - t0 < 12000) { st = await estado(); if (!st.ctrl && !st.xbar) break; await sleep(200); }
    out.someEm = (Date.now() - t0) / 1000;
    out.sumiu = !st.ctrl && !st.xbar;
    // um toque no meio da tela (a criança/o adulto querendo os controles)
    if (cdp) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: vw / 2, y: vh * .4, id: 1 }] }); await sleep(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
    else await p.mouse.click(vw / 2, vh * .4);
    const t1 = Date.now(); await sleep(600); // deixa a transição (0,4 s) terminar
    out.logo = await estado();
    const f = ctx.res.foto(`filme-${id}-${ap}-controles.png`); await p.screenshot({ path: f }); out.fotos.push(f);
    let visivel = 0;
    while (Date.now() - t1 < 7000) { const s = await estado(); if (!s.ctrl || !s.xbar) break; visivel = (Date.now() - t1) / 1000; await sleep(150); }
    out.visivel = visivel;
  } catch (e) { out.falha = e.message.split('\n')[0]; }
  await c.close(); return out;
}

// 4 cenas (meio de cada capítulo) + abertura
async function fotos(ctx, id, ap) {
  const { c, p, erros, toque } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: ap, esperar: 500 });
  const out = { erros, fotos: [] };
  try {
    if (toque) await p.tap('#play'); else await p.click('#play');
    await sleep(1600);
    let f = ctx.res.foto(`filme-${id}-${ap}-abertura.png`); await p.screenshot({ path: f }); out.fotos.push(f);
    const linhas = await p.evaluate(() => { const st = typeof chapterStarts !== 'undefined' ? chapterStarts : SCRIPT.map((l, i) => l.card != null ? i : -1).filter(i => i >= 0);
      return st.map((s, k) => { const e = k + 1 < st.length ? st[k + 1] : SCRIPT.findIndex(l => l.summary); const fal = []; for (let i = s; i < (e > s ? e : SCRIPT.length); i++) if (SCRIPT[i].card == null && !SCRIPT[i].summary && !SCRIPT[i].intro) fal.push(i); return fal[Math.floor(fal.length / 2)]; }).filter(i => i != null); });
    for (const [k, i] of linhas.entries()) {
      const sc = await p.evaluate(i => { let t = 0; for (let k = i - 1; k >= 0; k--) { const q = SCRIPT[k]; if (q.card != null || q.sc !== SCRIPT[i].sc) break; t += q.dur; }
        enterLine(i); P.scT = t + SCRIPT[i].dur * .55; P.lt = SCRIPT[i].dur * .3; togglePlay(false); return SCRIPT[i].sc; }, i);
      await sleep(400);
      f = ctx.res.foto(`filme-${id}-${ap}-cap${k + 1}-${sc}.png`); await p.screenshot({ path: f }); out.fotos.push(f);
    }
  } catch (e) { out.falha = e.message.split('\n')[0]; }
  await c.close(); return out;
}

async function rodar(ctx) {
  const elenco = lerElenco(ctx.raiz);
  const errosPorFilme = {};
  // aparelhos dos testes dinâmicos: o primeiro com toque (iPhone em pé) e, no modo completo, todos
  const apsCtrl = ctx.aparelhos;
  const tarefas = [];
  for (const id of ctx.filmes) {
    tarefas.push({ id, tipo: 'estatico', f: () => estatico(ctx, id, elenco) });
    tarefas.push({ id, tipo: 'pular', ap: 'iphone-empe', f: () => pular(ctx, id, 'iphone-empe') });
    for (const ap of apsCtrl) tarefas.push({ id, tipo: 'controles', ap, f: () => controles(ctx, id, ap) });
    for (const ap of ['iphone-empe', 'iphone-deitado']) tarefas.push({ id, tipo: 'fotos', ap, f: () => fotos(ctx, id, ap) });
  }
  const saidas = await fila(tarefas.map(t => t.f), ctx.paralelo, (n, tot) => ctx.log(`  filmes: ${n}/${tot}`));
  for (const id of ctx.filmes) {
    const de = tipo => tarefas.map((t, i) => [t, saidas[i]]).filter(([t]) => t.id === id && t.tipo === tipo);
    const erros = [];
    for (const [t, s] of tarefas.map((t, i) => [t, saidas[i]]).filter(([t]) => t.id === id)) {
      if (!s) continue; if (s.erroInterno) erros.push('erro interno da mesa (' + t.tipo + '): ' + s.erroInterno.split('\n')[0]);
      if (Array.isArray(s)) erros.push(...s); else if (s.erros) erros.push(...s.erros);
    }
    // pular
    const [[, pu]] = de('pular');
    if (pu.semBotao) ctx.res.add({ grupo: G, alvo: id, titulo: 'Pular não marca assistido', desc: D.pular, cor: 'amarelo', detalhes: ['o filme não tem botão #xskip'] });
    else if (pu.primeiraVez) ctx.res.add({ grupo: G, alvo: id, titulo: 'Pular não marca assistido', desc: D.pular, cor: pu.primeiraVez.jogoTrancado ? 'verde' : 'amarelo',
      detalhes: ['na primeira vez o Pular não aparece' + (pu.primeiraVez.jogoTrancado ? ' e o jogo fica trancado até o fim do filme' : ' (mas o botão do jogo no resumo não está trancado)')] });
    else if (pu.falha || !pu.st) ctx.res.add({ grupo: G, alvo: id, titulo: 'Pular não marca assistido', desc: D.pular, cor: 'vermelho', detalhes: ['não consegui apertar o Pular: ' + (pu.falha || pu.erroInterno || '?')], fotos: pu.fotos });
    else {
      const det = [];
      if (pu.st.visto) det.push(`depois de pular, localStorage "bp_${id}_visto" = "${pu.st.visto}": a estante mostra ✓ ASSISTIDO sem a criança ter visto`);
      if (pu.st.moeda) det.push(`ganhou as moedinhas de assistir só por pular (bp_${id}_moeda, total ${pu.st.moedas})`);
      if (!pu.st.resumo) det.push('(o Pular não abriu o resumo)');
      ctx.res.add({ grupo: G, alvo: id, titulo: 'Pular não marca assistido', desc: D.pular, cor: (pu.st.visto || pu.st.moeda) ? 'vermelho' : pu.st.resumo ? 'verde' : 'amarelo',
        detalhes: det.length ? det : ['pulou até o resumo e o filme continua NÃO assistido'], fotos: pu.fotos });
    }
    // controles
    const cd = [], fotosC = []; let corC = 'verde', corP = 'verde'; const detP = [];
    for (const [t, s] of de('controles')) { const nm = APARELHOS[t.ap].nome; fotosC.push(...(s.fotos || []));
      if (s.falha || s.erroInterno) { corC = 'vermelho'; cd.push(nm + ': falhou: ' + (s.falha || s.erroInterno.split('\n')[0])); continue; }
      if (!s.logo.ctrl || !s.logo.xbar) { corC = 'vermelho'; cd.push(`${nm}: um toque na tela NÃO mostrou os controles${!s.logo.xbar ? ' (✕/Pular continuam escondidos)' : ''}`); continue; }
      if (s.visivel < 4) { corC = 'vermelho'; cd.push(`${nm}: os controles somem ${s.visivel.toFixed(1)} s depois do toque (mínimo 4 s)`); }
      else cd.push(`${nm}: visíveis por ${s.visivel >= 6.9 ? 'mais de 7' : s.visivel.toFixed(1)} s depois do toque`);
      if (!s.logo.clic) { corC = 'vermelho'; cd.push(`${nm}: o botão Pular não recebe o toque (algo por cima ou invisível)`); }
      else if (s.logo.xw < 44 || s.logo.xh < 44) { if (corC === 'verde') corC = 'amarelo'; cd.push(`${nm}: botão Pular pequeno (${s.logo.xw}x${s.logo.xh}px, mínimo 44)`); }
      if (!s.logo.barra && !s.logo.tempo) { corP = 'amarelo'; detP.push(nm + ': nenhum indicador de progresso'); }
      else if (!s.logo.tempo) { corP = 'amarelo'; detP.push(`${nm}: tem a barra dos ${s.logo.nBarra} capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)`); }
      else detP.push(nm + ': mostra o tempo');
    }
    ctx.res.add({ grupo: G, alvo: id, titulo: 'Controles ≥4 s e Pular clicável', desc: D.controles, cor: corC, detalhes: cd, fotos: fotosC.slice(0, 2) });
    ctx.res.add({ grupo: G, alvo: id, titulo: 'Indicador de progresso/tempo', desc: D.progresso, cor: corP, detalhes: [...new Set(detP.map(d => d.replace(/^[^:]+: /, '')))] });
    // fotos
    const ff = []; const fd = [];
    for (const [t, s] of de('fotos')) { ff.push(...(s.fotos || [])); if (s.falha || s.erroInterno) fd.push(APARELHOS[t.ap].nome + ': ' + (s.falha || s.erroInterno.split('\n')[0])); }
    ctx.res.add({ grupo: G, alvo: id, titulo: 'Fotos das cenas (revisão humana)', desc: D.fotos, cor: fd.length ? 'vermelho' : 'amarelo', detalhes: fd.length ? fd : [`${ff.length} fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda`], fotos: ff });
    ctx.res.conferir({ grupo: G, alvo: id, titulo: 'Sem erros de JavaScript', desc: D.erros }, [...new Set(erros)].slice(0, 6), 'vermelho', 'nenhum erro');
  }
}
module.exports = { rodar, lerElenco, _t: { estatico: (c, id) => estatico(c, id, lerElenco(c.raiz)), pular, controles, fotos } };
