// D) PÁGINA DE VENDAS (/index.html) e estante do app — cartões que parecem clicáveis são links,
// título do topo legível logo ao abrir (300 ms), dúvida sobre instalar/usar sem internet, formas de pagamento,
// preços e links da Kiwify iguais aos da configuração.
const fs = require('fs'), path = require('path');
const { abrir, APARELHOS, sleep } = require('../lib/navegador');
const { juntar } = require('../lib/fila');

const G = 'D. Página de vendas';

// registra a opacidade do título (e do texto/botão do topo) no primeiro quadro depois de 300 ms
const MEDIR_300 = () => {
  const alvo = () => document.querySelector('.hero h1, #hTitle, h1');
  const efetiva = el => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
  const passo = () => { const t = performance.now(); const h = alvo();
    if (h && t >= 300 && !window.__op300) { const lead = document.querySelector('.hero .lead'), cta = document.querySelector('.hero .btn');
      window.__op300 = { t: Math.round(t), h1: efetiva(h), lead: lead ? efetiva(lead) : null, cta: cta ? efetiva(cta) : null }; return; }
    requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
};

async function rodar(ctx) {
  const res = ctx.res, raiz = ctx.raiz;
  const cfg = fs.readFileSync(path.join(raiz, 'filmes/conta-config.js'), 'utf8');
  const kiw = k => (cfg.match(new RegExp(k + "\\s*:\\s*'([^']+)'")) || [])[1];

  // título legível em 300 ms (em cada aparelho)
  const partes = [];
  for (const ap of ctx.aparelhos) {
    const { c, p } = await abrir(ctx.base, '/index.html', { aparelho: ap, init: MEDIR_300, esperar: 900 });
    const op = await p.evaluate(() => window.__op300 || null);
    const f = ctx.res.foto(`venda-${ap}-topo.png`); await p.screenshot({ path: f });
    await c.close();
    if (!op) { partes.push({ aparelho: APARELHOS[ap].nome, cor: 'amarelo', detalhes: ['não deu para medir'] }); continue; }
    const fraco = [['título', op.h1], ['texto', op.lead], ['botão', op.cta]].filter(([, v]) => v != null && v < .9);
    partes.push({ aparelho: APARELHOS[ap].nome, cor: op.h1 < .9 ? 'vermelho' : fraco.length ? 'amarelo' : 'verde', fotos: [f],
      detalhes: [`aos ${op.t} ms: título com opacidade ${op.h1.toFixed(2)}` + (fraco.length ? ' — apagados: ' + fraco.map(([n, v]) => n + ' ' + v.toFixed(2)).join(', ') : '')] });
  }
  juntar(res, { grupo: G, alvo: 'index.html', titulo: 'Título legível ao abrir', desc: 'O título do topo já está nítido (opacidade ≥ 0,9) 300 ms depois de abrir — nada de texto apagadinho enquanto a animação roda.' }, partes);

  // conteúdo (no celular)
  const { c, p, T } = await abrir(ctx.base, '/index.html', { aparelho: 'iphone-empe', esperar: 600 });
  const d = await p.evaluate(() => {
    const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const cartoes = [...document.querySelectorAll('#filmes .film, #filmes article, #filmes .card')].filter((e, i, a) => a.indexOf(e) === i && vis(e));
    const semLink = cartoes.filter(e => !e.closest('a[href]') && !e.querySelector('a[href]') && !e.onclick && e.getAttribute('role') !== 'link')
      .map(e => (e.querySelector('h3,h2,b') || e).textContent.trim().slice(0, 30));
    const faq = (document.querySelector('#faq') || document.body).textContent;
    const planos = document.querySelector('#planos'); const pt = planos ? planos.textContent : '';
    const kiw = [...document.querySelectorAll('a[href*="kiwify"]')].map(a => ({ t: a.textContent.trim(), h: a.href }));
    return { n: cartoes.length, semLink, faq, pt, kiw };
  });
  // clica num cartão de filme como uma pessoa faria: muda de página?
  let clique = null;
  if (d.n) { const u0 = p.url(); const card = p.locator('#filmes .film').nth(1); if (await card.count()) { await card.scrollIntoViewIfNeeded(); const b = await card.boundingBox(); await T.tap(b.x + b.width / 2, b.y + b.height / 3); await sleep(800); clique = p.url() !== u0 ? 'abriu ' + p.url().replace(ctx.base, '') : 'tocar no cartão não faz nada'; } }
  const fc = ctx.res.foto('venda-iphone-empe-estante.png');
  try { await p.goto(ctx.base + '/index.html#filmes'); await sleep(700); await p.screenshot({ path: fc }); } catch (e) {}
  await c.close();
  res.add({ grupo: G, alvo: 'index.html', titulo: 'Cartões dos filmes são links', desc: 'Na seção "A estante", cada cartão de filme (que parece um botão) leva a algum lugar ao ser tocado.',
    cor: d.semLink.length ? 'vermelho' : d.n ? 'verde' : 'amarelo', fotos: [fc],
    detalhes: d.semLink.length ? [`${d.semLink.length} de ${d.n} cartões NÃO são links: ${d.semLink.join(', ')}`, clique || ''] : [d.n ? `${d.n} cartões com link` : 'não achei os cartões (#filmes .film)'] });
  const faqP = [];
  if (!/sem internet|offline|sem conex/i.test(d.faq)) faqP.push('o FAQ não diz que funciona sem internet');
  if (!/instal/i.test(d.faq)) faqP.push('o FAQ não explica que dá para instalar na tela inicial');
  res.add({ grupo: G, alvo: 'index.html', titulo: 'FAQ: instalar e usar sem internet', desc: 'As perguntas frequentes explicam que dá para instalar como app e assistir sem internet.', cor: faqP.length === 2 ? 'vermelho' : faqP.length ? 'amarelo' : 'verde', detalhes: faqP.length ? faqP : ['ok'] });
  const pg = [];
  if (!/pix/i.test(d.pt)) pg.push('não fala do Pix'); if (!/cart[ãa]o/i.test(d.pt)) pg.push('não fala de cartão');
  if (!/14,90/.test(d.pt)) pg.push('o plano mensal não mostra R$ 14,90'); if (!/149,90/.test(d.pt)) pg.push('o plano anual não mostra R$ 149,90');
  res.conferir({ grupo: G, alvo: 'index.html', titulo: 'Planos: preço e forma de pagamento', desc: 'Os planos mostram R$ 14,90 e R$ 149,90 e dizem como pagar (Pix ou cartão).' }, pg, 'vermelho', 'Pix e cartão, R$ 14,90 e R$ 149,90');
  const kp = [];
  const km = kiw('KIWIFY_MENSAL'), ka = kiw('KIWIFY_ANUAL');
  const mensal = d.kiw.find(k => /mensal/i.test(k.t)), anual = d.kiw.find(k => /anual/i.test(k.t));
  if (!mensal) kp.push('não achei o botão do plano mensal'); else if (km && mensal.h !== km) kp.push(`botão mensal vai para ${mensal.h}, mas conta-config.js diz ${km}`);
  if (!anual) kp.push('não achei o botão do plano anual'); else if (ka && anual.h !== ka) kp.push(`botão anual vai para ${anual.h}, mas conta-config.js diz ${ka}`);
  res.conferir({ grupo: G, alvo: 'index.html', titulo: 'Links de pagamento certos', desc: 'Os botões "Assinar" da página de vendas usam os mesmos links da Kiwify da configuração do app.' }, kp, 'vermelho', 'iguais ao conta-config.js');

  // estante do app: todo filme tem cartão com link para a página certa
  {
    const { c, p } = await abrir(ctx.base, '/filmes/index.html', { aparelho: 'iphone-empe', esperar: 1200 });
    const cards = await p.evaluate(() => [...document.querySelectorAll('.rail .card')].filter(a => !a.closest('.soon')).map(a => ({ h: (a.querySelector('h3') || a).textContent.trim().slice(0, 40), href: (a.querySelector('a[href]') || a.closest('a[href]') || {}).getAttribute?.('href') || null })));
    const f = ctx.res.foto('estante-iphone-empe.png'); await p.screenshot({ path: f });
    await c.close();
    const sem = cards.filter(k => !k.href);
    const faltam = ctx.todosFilmes.filter(id => !cards.some(k => k.href && k.href.split(/[?#]/)[0] === id + '.html'));
    res.add({ grupo: G, alvo: 'filmes/index.html', titulo: 'Estante: cartões com link', desc: 'Na estante do app, cada filme e jogo tem cartão que abre a página certa.',
      cor: faltam.length ? 'vermelho' : sem.length ? 'amarelo' : 'verde', fotos: [f],
      detalhes: [...faltam.map(id => `o filme ${id} não tem cartão com link na estante`), ...(sem.length ? ['cartões sem link: ' + sem.map(k => k.h).join(', ')] : [])].concat(faltam.length || sem.length ? [] : [`${cards.length} cartões`]) });
  }
}
module.exports = { rodar };
