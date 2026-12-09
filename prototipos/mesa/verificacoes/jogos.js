// C) JOGOS — joga cada jogo até a tela de vitória com toque de verdade, em cada aparelho,
// e confere alvos (na tela e ≥44px), botão de sair durante o jogo e erros de JavaScript.
const path = require('path');
const { abrir, APARELHOS, sleep } = require('../lib/navegador');
const { fila, juntar } = require('../lib/fila');
const { ROBOS, AJUDA } = require('../robos/jogos-filmes');

const G = 'C. Jogos';
// corre contra o relógio sem deixar o timer prendendo o node no fim
function comLimite(prom, ms) { let t; return Promise.race([prom, new Promise(ok => { t = setTimeout(() => ok(false), ms); })]).finally(() => clearTimeout(t)); }
const D = {
  vence: 'O robô joga as 3 fases com o dedo (toque real) e precisa chegar à tela de vitória.',
  alvos: 'Tudo o que a criança precisa tocar está dentro da tela e tem pelo menos 44px (tamanho de um dedinho).',
  sair: 'Durante o jogo existe um botão visível para sair (✕ / Sair / Estante). Sem ele a criança fica presa no jogo.',
  erros: 'Nenhum erro de JavaScript enquanto joga.',
};

// procura, na tela atual, um botão/link visível e clicável que tire a criança do jogo
async function botaoSair(p) {
  return p.evaluate(() => {
    const vw = innerWidth, vh = innerHeight, out = [];
    for (const el of document.querySelectorAll('a[href],button,[role=button]')) {
      const t = ((el.getAttribute('aria-label') || '') + ' ' + (el.textContent || '')).trim().replace(/\s+/g, ' ');
      if (!/sair|✕|×|voltar|estante|fechar|in[ií]cio/i.test(t)) continue;
      if (el.closest('[hidden]')) continue;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.bottom < 0 || r.right < 0 || r.left > vw || r.top > vh) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.pointerEvents === 'none') continue;
      let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { o *= +getComputedStyle(e).opacity; if (getComputedStyle(e).pointerEvents === 'none' && e !== el) o = 0; }
      if (o < .5) continue;
      const hit = document.elementFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2)));
      if (!(hit === el || el.contains(hit))) continue;
      out.push(t.slice(0, 40) + ' (' + Math.round(r.width) + 'x' + Math.round(r.height) + ')');
    }
    return out;
  });
}

async function jogoDoFilme(ctx, id, ap) {
  const nomeAp = APARELHOS[ap].nome;
  const { c, p, erros, T, cdp, toque, vw, vh } = await abrir(ctx.base, '/filmes/' + id + '.html#jogo', { aparelho: ap, esperar: 700 });
  const fotos = [], notas = { vermelho: new Set(), amarelo: new Set() }; let menor = Infinity, nAlvos = 0;
  const J = {
    p, T, cdp, toque, vw, vh,
    dentro: (q, m = 4) => q && q.x >= m && q.y >= m && q.x <= vw - m && q.y <= vh - m,
    nota: (t, cor = 'amarelo') => notas[cor].add(t),
    alvo(f, nome, q) { if (!q) return; nAlvos++;
      if (!J.dentro(q, 4)) J.nota(`Fase ${f}: ${nome} fora da tela (${Math.round(q.x)},${Math.round(q.y)} numa tela ${vw}x${vh})`, 'vermelho');
      if (q.r != null && isFinite(q.r)) { menor = Math.min(menor, q.r * 2); if (q.r * 2 < 44) J.nota(`Fase ${f}: ${nome} pequeno (${Math.round(q.r * 2)}px)`, 'amarelo'); } },
    async foto(n) { const f = ctx.res.foto(`jogo-${id}-${ap}-${n}.png`); await p.screenshot({ path: f }).catch(() => {}); fotos.push(f); },
  };
  let venceu = false, sair = [], t0 = Date.now();
  try {
    await p.evaluate(AJUDA);
    await p.evaluate(() => { window.__cancel = 0; addEventListener('pointercancel', () => __cancel++); });
    await p.click('#coverGame', { timeout: 5000 });
    await sleep(1500);
    sair = await botaoSair(p); await J.foto('durante-o-jogo'); const fotoSair = fotos[fotos.length - 1]; J.fotoSair = fotoSair;
    venceu = await comLimite(ROBOS[id](J), ctx.limiteJogo);
    if (!venceu) venceu = await p.evaluate(() => !document.getElementById('gwin').hidden);
    if (venceu) await J.foto('vitoria');
    const nc = await p.evaluate(() => window.__cancel || 0);
    if (nc) J.nota(`O navegador cancelou ${nc} toque(s)/arrasto(s) (pointercancel)`, 'amarelo');
  } catch (e) { J.nota('O robô falhou: ' + e.message.split('\n')[0], 'vermelho'); await J.foto('falha'); }
  const seg = Math.round((Date.now() - t0) / 1000);
  await c.close();
  return {
    aparelho: nomeAp,
    vence: { cor: venceu ? 'verde' : 'vermelho', detalhes: [venceu ? `venceu em ${seg}s (${toque ? 'toque' : 'mouse'})` : `NÃO chegou à vitória em ${seg}s`], fotos },
    alvos: { cor: notas.vermelho.size ? 'vermelho' : notas.amarelo.size ? 'amarelo' : 'verde',
      detalhes: [...notas.vermelho, ...notas.amarelo].concat([(isFinite(menor) ? `menor alvo medido: ${Math.round(menor)}px; ` : "") + `${nAlvos} alvos conferidos`]) },
    sair: { cor: sair.length ? 'verde' : 'vermelho', detalhes: [sair.length ? 'achou: ' + sair.join(', ') : 'nenhum botão de sair visível durante o jogo'], fotos: J.fotoSair ? [J.fotoSair] : [] },
    erros: { cor: erros.length ? 'vermelho' : 'verde', detalhes: [...new Set(erros)].slice(0, 5) },
  };
}

// ---------- jogos clássicos (de prototipos/pente-fino/jogos-{quiz,memoria,caca}.js)
async function confere(p, sel, nome) {
  return p.evaluate(([sel, nome]) => { const out = [], vw = innerWidth;
    for (const el of document.querySelectorAll(sel)) { const r = el.getBoundingClientRect(); if (!r.width) continue;
      if (r.width < 44 || r.height < 44) out.push(['amarelo', nome + ' pequeno ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (el.textContent || '').trim().slice(0, 20) + '"']);
      if (r.left < -1 || r.right > vw + 1) out.push(['vermelho', nome + ' fora da tela na horizontal']); }
    return out; }, [sel, nome]);
}
const CLASSICOS = {
  async quiz(J) { const { p } = J; (await confere(p, '.choice', 'escolha')).forEach(J.prob); (await confere(p, '.top .pill', 'topo')).forEach(J.prob);
    const n = await p.locator('#stories .choice').count(); let rod = 0;
    for (let i = 0; i < n; i++) { await p.locator('#stories .choice').nth(i).click(); await p.waitForSelector('#opts .opt', { timeout: 6000 });
      if (i === 0) J.sair.push(...await botaoSair(p));
      let k = 0; while (true) { await p.waitForSelector('#opts .opt'); (await confere(p, '.opt', 'resposta')).forEach(J.prob);
        const nok = await p.evaluate(() => [...document.querySelectorAll('#opts .opt')].filter(b => b.dataset.ok === '1').length); if (nok !== 1) J.prob(['vermelho', 'pergunta com ' + nok + ' respostas certas']);
        await p.locator(k === 0 ? '#opts .opt[data-ok="0"]' : '#opts .opt[data-ok="1"]').first().click({ timeout: 3000 });
        await p.locator('#next').click({ timeout: 3000 }); k++; await sleep(80);
        if (await p.locator('#win').isVisible()) break; if (k > 15) { J.prob(['vermelho', 'rodada ' + (i + 1) + ' não terminou']); break; } }
      if (await p.locator('#win').isVisible()) rod++;
      if (i === n - 1) await J.foto('fim');
      await p.locator('#other').click(); }
    return rod === n && n > 0; },
  async memoria(J) { const { p } = J; (await confere(p, '.choice', 'nível')).forEach(J.prob);
    const n = await p.locator('#levels .choice').count(); let ok = 0;
    for (let i = 0; i < n; i++) { await p.locator('#levels .choice').nth(i).click(); await sleep(300);
      if (i === 0) J.sair.push(...await botaoSair(p));
      const info = await p.evaluate(() => { const bd = document.getElementById('board').getBoundingClientRect(); return { fim: bd.top + bd.height, vh: innerHeight }; });
      if (info.fim > info.vh + 1) J.prob(['amarelo', 'nível ' + (i + 1) + ': tabuleiro passa da tela (precisa rolar)']);
      (await confere(p, '#board .card', 'carta')).forEach(x => J.prob([x[0], 'nível ' + (i + 1) + ': ' + x[1]]));
      const ids = await p.evaluate(() => [...document.querySelectorAll('#board .card')].map(e => e.dataset.id));
      const pares = {}; ids.forEach((id, k) => (pares[id] = pares[id] || []).push(k)); const ks = Object.values(pares);
      await p.locator('#board .card').nth(ks[0][0]).click(); await p.locator('#board .card').nth(ks[1][0]).click(); await sleep(1200);
      for (const [a, b] of ks) { await p.locator('#board .card').nth(a).click(); await p.locator('#board .card').nth(b).click(); await sleep(420); }
      await sleep(1200); const won = await p.locator('#win').isVisible(); if (won) ok++; if (i === n - 1) await J.foto('fim');
      if (won) await p.locator('#other').click(); else await p.goto(p.url()); }
    return ok === n && n > 0; },
  async cacapalavras(J) { const { p } = J; (await confere(p, '#stories .choice', 'história')).forEach(J.prob); (await confere(p, '#lvl button', 'nível')).forEach(J.prob);
    const ns = await p.locator('#stories .choice').count(); let wins = 0, total = 0;
    for (let L = 0; L < 3; L++) for (let s = 0; s < ns; s++) { if (J.rapido && s > 1) continue; total++;
      await p.locator('#lvl button').nth(L).click(); await p.locator('#stories .choice').nth(s).click(); await sleep(150);
      if (L === 0 && s === 0) J.sair.push(...await botaoSair(p));
      const pl = await p.evaluate(() => __cp.placed.map(q => ({ ...q }))); const N = await p.evaluate(() => __cp.lv.size);
      for (const q of pl) { const a = p.locator('#grid .cell').nth(q.r0 * N + q.c0), z = p.locator('#grid .cell').nth(q.r1 * N + q.c1);
        await a.scrollIntoViewIfNeeded(); const ra = await a.boundingBox(), rz = await z.boundingBox();
        if (rz.y < 0 || rz.y + rz.height > J.vh || ra.y < 0) J.prob(['amarelo', 'palavra sai da tela ao arrastar (nível ' + (L + 1) + ')']);
        if (ra.width < 28) J.prob(['amarelo', 'letras pequenas no nível ' + (L + 1) + ' (' + Math.round(ra.width) + 'px)']);
        await J.T.drag([{ x: ra.x + ra.width / 2, y: ra.y + ra.height / 2 }, { x: rz.x + rz.width / 2, y: rz.y + rz.height / 2 }], 0, 6); await sleep(40); }
      let won = true; try { await p.locator('#win').waitFor({ state: 'visible', timeout: 2500 }); } catch (e) { won = false; }
      if (won) wins++; else J.prob(['vermelho', 'não venceu nível ' + (L + 1) + ' história ' + (s + 1)]);
      if (L === 2 && s === Math.min(ns - 1, J.rapido ? 1 : ns - 1)) await J.foto('fim');
      if (won) await p.locator('#other').click(); else { await p.goto(p.url()); await sleep(300); } }
    return wins === total && total > 0; },
};

async function jogoClassico(ctx, id, ap) {
  const { c, p, erros, T, vw, vh } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: ap, esperar: 400 });
  const fotos = [], probs = new Map(), sair = [];
  const J = { p, T, vw, vh, sair, rapido: ctx.rapido, prob: ([cor, t]) => { if (!probs.has(t) || cor === 'vermelho') probs.set(t, cor); },
    async foto(n) { const f = ctx.res.foto(`jogo-${id}-${ap}-${n}.png`); await p.screenshot({ path: f }).catch(() => {}); fotos.push(f); } };
  let venceu = false; const t0 = Date.now();
  try { venceu = await comLimite(CLASSICOS[id](J), ctx.limiteJogo); }
  catch (e) { J.prob(['vermelho', 'O robô falhou: ' + e.message.split('\n')[0]]); }
  await c.close();
  const pr = [...probs.entries()];
  return {
    aparelho: APARELHOS[ap].nome,
    vence: { cor: venceu ? 'verde' : 'vermelho', detalhes: [venceu ? `venceu todas as rodadas em ${Math.round((Date.now() - t0) / 1000)}s` : 'NÃO venceu todas as rodadas'], fotos },
    alvos: { cor: pr.some(x => x[1] === 'vermelho') ? 'vermelho' : pr.length ? 'amarelo' : 'verde', detalhes: pr.map(x => x[0]) },
    sair: { cor: sair.length ? 'verde' : 'vermelho', detalhes: [sair.length ? 'achou: ' + [...new Set(sair)].join(', ') : 'nenhum botão de sair visível durante o jogo'] },
    erros: { cor: erros.length ? 'vermelho' : 'verde', detalhes: [...new Set(erros)].slice(0, 5) },
  };
}

async function rodar(ctx) {
  const filmes = ctx.filmes.filter(id => ROBOS[id]);
  for (const id of ctx.filmes.filter(id => !ROBOS[id]))
    ctx.res.add({ grupo: G, alvo: 'jogo de ' + id, titulo: 'Robô para o jogo', desc: 'Cada jogo novo precisa de um robô em prototipos/mesa/robos/jogos-filmes.js.', cor: 'amarelo', detalhes: ['Este filme ainda não tem robô: o jogo não foi jogado pela mesa. Teste à mão e peça um robô.'] });
  const classicos = ctx.so ? Object.keys(CLASSICOS).filter(k => ctx.so.includes(k)) : Object.keys(CLASSICOS);
  const tarefas = [];
  for (const id of filmes) for (const ap of ctx.aparelhos) tarefas.push({ id, ap, f: () => jogoDoFilme(ctx, id, ap) });
  for (const id of classicos) for (const ap of ctx.aparelhos) tarefas.push({ id, ap, f: () => jogoClassico(ctx, id, ap) });
  const saidas = await fila(tarefas.map(t => t.f), ctx.paralelo, (n, tot) => ctx.log(`  jogos: ${n}/${tot}`));
  for (const id of [...filmes, ...classicos]) {
    const partes = saidas.filter((s, i) => tarefas[i].id === id).map((s, i) => s.erroInterno ? { aparelho: '?', vence: { cor: 'vermelho', detalhes: ['erro interno da mesa: ' + s.erroInterno.split('\n')[0]] } } : s);
    const alvo = (filmes.includes(id) ? 'jogo de ' : '') + id;
    juntar(ctx.res, { grupo: G, alvo, titulo: 'Chega à vitória', desc: D.vence }, partes.map(p => p.vence && { ...p.vence, aparelho: p.aparelho }));
    juntar(ctx.res, { grupo: G, alvo, titulo: 'Alvos na tela e grandes', desc: D.alvos }, partes.map(p => p.alvos && { ...p.alvos, aparelho: p.aparelho }));
    juntar(ctx.res, { grupo: G, alvo, titulo: 'Botão de sair no jogo', desc: D.sair }, partes.map(p => p.sair && { ...p.sair, aparelho: p.aparelho }));
    juntar(ctx.res, { grupo: G, alvo, titulo: 'Sem erros de JavaScript', desc: D.erros }, partes.map(p => p.erros && { ...p.erros, aparelho: p.aparelho }));
  }
}
module.exports = { rodar, botaoSair };
