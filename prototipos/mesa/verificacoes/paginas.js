// A) PÁGINAS — todas as páginas (filmes/*.html e /index.html) em cada aparelho: erros de JS, rolagem de lado,
// links e arquivos que não existem, botões pequenos, nomes antigos, "N filmes" no texto, preços;
// e as conferências do site: privacidade/termos, sitemap, robots.txt, service worker (sw.js) e o portão de assinatura.
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { abrir, APARELHOS, sleep } = require('../lib/navegador');
const { fila, juntar } = require('../lib/fila');

const G = 'A. Páginas';
const NOMES_ANTIGOS = /B[ií]blia\s*Play|Biblinha|Amiguinhos de Deus|TV das Ovelhinhas/i;
const NUM = '(?:\\d+|dois|duas|tr[eê]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|quinze|vinte)';
const CONTAGEM = new RegExp('(?<![–\\-:])\\b' + NUM + '\\s+(?:(?:novos|novas|outros|outras|lindos|lindas)\\s+)?(?:filmes|hist[oó]rias|desenhos animados|v[ií]deos)\\b', 'gi');
// páginas onde a contagem de conteúdo não pode aparecer (vendas, estante, assinar)
const SEM_CONTAGEM = ['/index.html', '/filmes/index.html', '/filmes/assinar.html'];
const D = {
  erros: 'A página abre sem erro de JavaScript, sem erro no console e sem arquivo faltando (404).',
  rolagem: 'Não rola para o lado no celular (390px) nem nos outros aparelhos.',
  links: 'Todo link, imagem e script interno aponta para um arquivo que existe; âncoras (#) apontam para algo da página.',
  toque: 'Botões com pelo menos 44x44px (dedinho de criança). Abaixo de 36px é vermelho.',
  nomes: 'Nenhum nome antigo no texto visível: Bíblia Play, Biblinha, Amiguinhos de Deus, TV das Ovelhinhas.',
  contagem: 'Sem promessa de quantidade no texto ("10 filmes", "9 histórias"...): a estante cresce todo mês e o número fica velho.',
  precos: 'Só os preços oficiais: R$ 14,90 (mensal) e R$ 149,90 (anual) — e as contas derivadas deles (R$ 12,49/mês e economia de R$ 28,90) e a parcela da Kiwify no anual em 12x (R$ 15,50).',
};

function existe(raiz, pathname) {
  let f = path.join(raiz, decodeURIComponent(pathname));
  try { const st = fs.statSync(f); if (st.isDirectory()) return fs.existsSync(path.join(f, 'index.html')); return st.isFile(); } catch (e) { return false; }
}
const reais = s => +s.replace(/[^\d,]/g, '').replace(',', '.');
const brl = n => 'R$ ' + n.toFixed(2).replace('.', ',');

function precosPermitidos(raiz) {
  const cfg = fs.readFileSync(path.join(raiz, 'filmes/conta-config.js'), 'utf8');
  const pega = k => ((cfg.match(new RegExp(k + "\\s*:\\s*'([^']+)'")) || [])[1] || '');
  const m = pega('PRECO_MENSAL'), a = pega('PRECO_ANUAL'), am = pega('PRECO_ANUAL_MES');
  const oficial = ['R$ 14,90', 'R$ 149,90'];
  const ok = new Set(oficial);
  ok.add(brl(Math.round(reais(oficial[1]) / 12 * 100) / 100)); // por mês no anual
  ok.add(brl(reais(oficial[0]) * 12 - reais(oficial[1])));     // economia por ano
  ok.add('R$ 15,50'); ok.add('R$ 186,00');                     // parcela do anual em 12x na Kiwify (com juros) e total
  return { ok, cfg: { m, a, am }, oficial };
}

async function umaPagina(ctx, pg, ap) {
  const { c, p, erros, falhas404 } = await abrir(ctx.base, pg, { aparelho: ap, esperar: 1200 });
  const out = { erros, falhas404 };
  try {
    out.d = await p.evaluate(([CONT, NOMES]) => {
      const vw = innerWidth, o = {};
      o.sw = document.documentElement.scrollWidth; o.vw = vw;
      // quem passa da tela na horizontal
      o.largos = []; if (o.sw > vw + 1) for (const el of document.body.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.right > vw + 1 && r.width && getComputedStyle(el).position !== 'fixed' && !el.closest('[hidden]')) { const pai = el.parentElement && el.parentElement.getBoundingClientRect(); if (!pai || pai.right <= vw + 1) o.largos.push((el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '')) + ' até ' + Math.round(r.right) + 'px'); } }
      // botões pequenos
      const visivel = el => { if (el.closest('[hidden]')) return false; const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false; let op = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return false; op *= +cs.opacity; } return op > .3; };
      o.pequenos = [];
      for (const el of document.querySelectorAll('button, [role=button], a.btn, a.go, a.ghost, a.pill, .pill, input[type=button], input[type=submit], summary')) {
        if (!visivel(el)) continue; const r = el.getBoundingClientRect();
        const t = (el.getAttribute('aria-label') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 28);
        if (r.width < 44 || r.height < 44) o.pequenos.push({ t, w: Math.round(r.width), h: Math.round(r.height) });
      }
      // links e arquivos
      o.refs = [];
      for (const el of document.querySelectorAll('a[href],img[src],script[src],link[href],source[src],source[srcset],img[srcset],video[src],audio[src],iframe[src]')) {
        const vals = [];
        for (const at of ['href', 'src']) { const v = el.getAttribute(at); if (v) vals.push(v); }
        for (const at of ['srcset']) { const v = el.getAttribute(at); if (v) v.split(',').forEach(x => vals.push(x.trim().split(/\s+/)[0])); }
        for (const v of vals) { if (/^(data:|blob:|mailto:|tel:|javascript:)/.test(v)) continue; try { const u = new URL(v, location.href); o.refs.push({ v, origem: u.origin, pathname: u.pathname, hash: u.hash, mesma: u.pathname === location.pathname && u.origin === location.origin, tag: el.tagName.toLowerCase() }); } catch (e) {} }
      }
      o.ids = [...document.querySelectorAll('[id]')].map(e => e.id).concat([...document.querySelectorAll('a[name]')].map(e => e.name));
      // textos
      const vis = document.body.innerText || '';
      const meta = [document.title, ...[...document.querySelectorAll('meta[name=description],meta[property^="og:"],meta[name^="twitter:"]')].map(m => m.content || '')].join(' \n ');
      const clone = document.body.cloneNode(true); clone.querySelectorAll('script,style,noscript,template').forEach(e => e.remove());
      const todo = clone.textContent || '';
      o.nomesVis = [...new Set((vis.match(new RegExp(NOMES, 'gi')) || []).concat(meta.match(new RegExp(NOMES, 'gi')) || []))];
      o.nomesOcultos = [...new Set(todo.match(new RegExp(NOMES, 'gi')) || [])].filter(n => !o.nomesVis.includes(n));
      o.contagem = [...new Set([...(vis + '\n' + meta).matchAll(new RegExp(CONT, 'gi'))].map(m => { const s = (vis + '\n' + meta); const i = m.index; return '"…' + s.slice(Math.max(0, i - 25), i + m[0].length + 15).replace(/\s+/g, ' ').trim() + '…"'; }))];
      o.precos = [...new Set(((vis + '\n' + meta).match(/R\$\s?\d{1,3}(?:\.\d{3})*,\d{2}/g) || []).map(s => s.replace(/R\$\s?/, 'R$ ')))];
      return o;
    }, [CONTAGEM.source, NOMES_ANTIGOS.source]);
  } catch (e) { erros.push('A mesa não conseguiu ler a página: ' + e.message.split('\n')[0]); }
  await c.close(); return out;
}

function paginasDoSite(raiz) {
  const fil = fs.readdirSync(path.join(raiz, 'filmes')).filter(f => f.endsWith('.html')).sort().map(f => '/filmes/' + f);
  return ['/index.html', ...fil];
}

async function rodar(ctx) {
  const raiz = ctx.raiz, res = ctx.res;
  let pags = paginasDoSite(raiz);
  if (ctx.so) pags = pags.filter(p => p === '/index.html' || p === '/filmes/index.html' || ctx.so.some(s => p.endsWith('/' + s + '.html')));
  const tarefas = [];
  for (const pg of pags) for (const ap of ctx.aparelhos) tarefas.push({ pg, ap, f: () => umaPagina(ctx, pg, ap) });
  const saidas = await fila(tarefas.map(t => t.f), ctx.paralelo + 1, (n, tot) => n % 10 === 0 || n === tot ? ctx.log(`  páginas: ${n}/${tot}`) : 0);
  const precos = precosPermitidos(raiz);
  for (const pg of pags) {
    const partes = tarefas.map((t, i) => [t, saidas[i]]).filter(([t]) => t.pg === pg).map(([t, s]) => ({ ap: APARELHOS[t.ap].nome, s }));
    const alvo = pg.replace(/^\//, '');
    const P = f => partes.map(({ ap, s }) => { if (s.erroInterno) return { aparelho: ap, cor: 'vermelho', detalhes: ['erro interno da mesa: ' + s.erroInterno.split('\n')[0]] }; return { aparelho: ap, ...f(s) }; });
    juntar(res, { grupo: G, alvo, titulo: 'Abre sem erros', desc: D.erros }, P(s => { const e = [...new Set([...s.erros, ...s.falhas404.map(x => 'arquivo faltando: ' + x)])]; return { cor: e.length ? 'vermelho' : 'verde', detalhes: e.slice(0, 6) }; }));
    if (!partes.some(x => x.s.d)) continue;
    juntar(res, { grupo: G, alvo, titulo: 'Sem rolagem de lado', desc: D.rolagem }, P(s => !s.d ? { cor: 'verde' } : s.d.sw > s.d.vw + 1 ? { cor: 'vermelho', detalhes: [`a página tem ${s.d.sw}px numa tela de ${s.d.vw}px` + (s.d.largos.length ? ' (passa: ' + s.d.largos.slice(0, 4).join(', ') + ')' : '')] } : { cor: 'verde' }));
    // links: só uma vez (iguais em todos os aparelhos)
    const d0 = partes.find(x => x.s.d).s.d; const quebrados = [];
    for (const r of d0.refs) {
      if (r.origem !== ctx.base) continue;
      if (r.mesma && r.hash) { const id = decodeURIComponent(r.hash.slice(1)); if (id && !d0.ids.includes(id) && !['jogo'].includes(id)) quebrados.push(['amarelo', `âncora ${r.v} não existe na página`]); continue; }
      if (!existe(raiz, r.pathname)) quebrados.push(['vermelho', `${r.tag} → ${r.v} (não existe ${r.pathname})`]);
    }
    const qv = [...new Map(quebrados.map(q => [q[1], q])).values()];
    res.add({ grupo: G, alvo, titulo: 'Links e arquivos existem', desc: D.links, cor: qv.some(q => q[0] === 'vermelho') ? 'vermelho' : qv.length ? 'amarelo' : 'verde',
      detalhes: qv.length ? qv.map(q => q[1]).slice(0, 10) : [`${d0.refs.filter(r => r.origem === ctx.base).length} referências internas conferidas`] });
    juntar(res, { grupo: G, alvo, titulo: 'Botões ≥44px', desc: D.toque }, P(s => { if (!s.d) return { cor: 'verde' }; const pq = s.d.pequenos; if (!pq.length) return { cor: 'verde' };
      const rui = pq.filter(x => x.w < 36 || x.h < 36); const lista = [...new Map(pq.map(x => [x.t + x.w + 'x' + x.h, x])).values()];
      return { cor: rui.length ? 'vermelho' : 'amarelo', detalhes: [lista.slice(0, 8).map(x => `"${x.t || '(sem texto)'}" ${x.w}x${x.h}`).join(', ') + (lista.length > 8 ? ` …(+${lista.length - 8})` : '')] }; }));
    // textos (iguais nos aparelhos: usa a união)
    const nomesV = [...new Set(partes.flatMap(x => x.s.d ? x.s.d.nomesVis : []))], nomesO = [...new Set(partes.flatMap(x => x.s.d ? x.s.d.nomesOcultos : []))].filter(n => !nomesV.includes(n));
    res.add({ grupo: G, alvo, titulo: 'Sem nomes antigos', desc: D.nomes, cor: nomesV.length ? 'vermelho' : nomesO.length ? 'amarelo' : 'verde',
      detalhes: nomesV.length ? ['aparece na tela: ' + nomesV.join(', ')] : nomesO.length ? ['só em texto escondido (aparece em algum momento?): ' + nomesO.join(', ')] : [] });
    if (SEM_CONTAGEM.includes(pg)) {
      const ct = [...new Set(partes.flatMap(x => x.s.d ? x.s.d.contagem : []))];
      res.conferir({ grupo: G, alvo, titulo: 'Sem "N filmes/histórias"', desc: D.contagem }, ct, 'vermelho');
    }
    const pr = [...new Set(partes.flatMap(x => x.s.d ? x.s.d.precos : []))];
    if (pr.length) { const ruins = pr.filter(x => !precos.ok.has(x));
      res.add({ grupo: G, alvo, titulo: 'Preços certos', desc: D.precos, cor: ruins.length ? 'vermelho' : 'verde', detalhes: ruins.length ? ['preço diferente do oficial: ' + ruins.join(', ') + ' (encontrados: ' + pr.join(', ') + ')'] : ['encontrados: ' + pr.join(', ')] }); }
  }
  await doSite(ctx, precos);
}

// -------- conferências do site inteiro
async function doSite(ctx, precos) {
  const raiz = ctx.raiz, res = ctx.res, A = 'site';
  // preços no conta-config.js (de onde sai a página Assinar)
  const pc = [];
  if (precos.cfg.m !== 'R$ 14,90') pc.push(`PRECO_MENSAL = "${precos.cfg.m}" (devia ser R$ 14,90)`);
  if (precos.cfg.a !== 'R$ 149,90') pc.push(`PRECO_ANUAL = "${precos.cfg.a}" (devia ser R$ 149,90)`);
  if (precos.cfg.am && !precos.ok.has(precos.cfg.am)) pc.push(`PRECO_ANUAL_MES = "${precos.cfg.am}" não bate com R$ 149,90 / 12`);
  res.conferir({ grupo: G, alvo: 'filmes/conta-config.js', titulo: 'Preços na configuração', desc: 'Os preços que a página Assinar mostra (conta-config.js) são os oficiais.' }, pc, 'vermelho', `${precos.cfg.m} / ${precos.cfg.a} (${precos.cfg.am}/mês)`);

  // privacidade e termos alcançáveis
  const pt = [];
  for (const pg of ['index.html', 'filmes/index.html', 'filmes/assinar.html']) {
    const html = fs.readFileSync(path.join(raiz, pg), 'utf8');
    for (const alvo of ['privacidade.html', 'termos.html']) if (!html.includes(alvo)) pt.push(`${pg} não tem link para ${alvo}`);
  }
  for (const f of ['filmes/privacidade.html', 'filmes/termos.html']) if (!fs.existsSync(path.join(raiz, f))) pt.push(f + ' não existe');
  res.conferir({ grupo: G, alvo: A, titulo: 'Privacidade e Termos alcançáveis', desc: 'A página de vendas, a estante e a página Assinar têm link para a Política de Privacidade e os Termos de uso (exigência da loja/LGPD).' }, pt, 'vermelho', 'links presentes nas 3 páginas');

  // robots.txt + sitemap
  const rb = path.join(raiz, 'robots.txt'); const rp = [];
  if (!fs.existsSync(rb)) rp.push('robots.txt não existe'); else if (!/Sitemap:\s*https?:\/\/\S+sitemap\.xml/i.test(fs.readFileSync(rb, 'utf8'))) rp.push('robots.txt não aponta o Sitemap');
  res.conferir({ grupo: G, alvo: 'robots.txt', titulo: 'robots.txt presente', desc: 'O robots.txt existe e indica o sitemap para o Google.' }, rp, 'vermelho', 'ok');
  const sm = path.join(raiz, 'sitemap.xml'); const sp = []; let nUrls = 0;
  if (!fs.existsSync(sm)) sp.push('sitemap.xml não existe');
  else for (const m of fs.readFileSync(sm, 'utf8').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) { nUrls++; const u = new URL(m[1]); if (!existe(raiz, u.pathname)) sp.push(`${m[1]} → não existe ${u.pathname}`); }
  res.conferir({ grupo: G, alvo: 'sitemap.xml', titulo: 'Endereços do sitemap existem', desc: 'Todo endereço do sitemap.xml existe no site.' }, sp, 'vermelho', nUrls + ' endereços ok');

  // sw.js: arquivos existem e incluem todas as páginas
  const swF = path.join(raiz, 'filmes/sw.js'); const swS = fs.readFileSync(swF, 'utf8');
  const lista = ((swS.match(/ARQUIVOS\s*=\s*\[([\s\S]*?)\]/) || [])[1] || '').match(/'([^']+)'/g) || [];
  const arqs = lista.map(s => s.slice(1, -1));
  const sp2 = [], sa = [];
  for (const a of arqs) if (!existe(raiz, path.posix.join('/filmes/', a))) sp2.push(`${a} está no sw.js mas não existe (o cache inteiro falha e o app não funciona sem internet)`);
  const pags = fs.readdirSync(path.join(raiz, 'filmes')).filter(f => f.endsWith('.html'));
  for (const f of pags) if (!arqs.includes('./' + f)) sp2.push(`${f} não está no sw.js (não funciona sem internet)`);
  for (const id of ctx.todosFilmes) { if (!arqs.includes('./bonus/' + id + '.png')) sa.push(`bonus/${id}.png não está no sw.js`); }
  const versao = (swS.match(/VERSAO\s*=\s*'([^']+)'/) || [])[1];
  try {
    const mud = execSync('git diff --name-only origin/main -- filmes/', { cwd: raiz, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().split('\n').filter(Boolean);
    const vMain = (execSync('git show origin/main:filmes/sw.js', { cwd: raiz, stdio: ['ignore', 'pipe', 'ignore'] }).toString().match(/VERSAO\s*=\s*'([^']+)'/) || [])[1];
    if (mud.length && !mud.includes('filmes/sw.js') && vMain === versao) sa.push(`há ${mud.length} arquivo(s) de filmes/ mudados em relação ao main, mas a VERSAO do sw.js continua "${versao}": suba a versão para os aparelhos baixarem de novo`);
  } catch (e) {}
  res.add({ grupo: G, alvo: 'filmes/sw.js', titulo: 'Service worker completo', desc: 'Todo arquivo da lista ARQUIVOS do sw.js existe, e toda página de filme/jogo está nela (para funcionar sem internet).',
    cor: sp2.length ? 'vermelho' : sa.length ? 'amarelo' : 'verde', detalhes: sp2.length || sa.length ? [...sp2, ...sa] : [`${arqs.length} arquivos, VERSAO ${versao}`] });

  // service worker de verdade: instala e guarda todos os arquivos?
  {
    const { c, p, erros } = await abrir(ctx.base, '/filmes/index.html', { aparelho: 'pc', sw: true, esperar: 500 });
    let d = null;
    try { d = await p.evaluate(async () => { /* o app só registra o sw.js em https: aqui a mesa registra à mão */ try { await navigator.serviceWorker.register('sw.js'); } catch (e) { return { pronto: false, erro: e.message }; } const r = await Promise.race([navigator.serviceWorker.ready, new Promise(ok => setTimeout(() => ok(null), 30000))]); if (!r) return { pronto: false };
        for (let i = 0; i < 60; i++) { const ks = await caches.keys(); if (ks.length) { const cc = await caches.open(ks[0]); const n = (await cc.keys()).length; if (n) return { pronto: true, cache: ks[0], n }; } await new Promise(ok => setTimeout(ok, 500)); }
        return { pronto: true, n: 0, cache: (await caches.keys())[0] || null }; }); } catch (e) { erros.push(e.message); }
    await c.close();
    const ok = d && d.pronto && d.n >= arqs.length;
    res.add({ grupo: G, alvo: 'filmes/sw.js', titulo: 'Cache sem internet funciona', desc: 'Abrindo a estante, o service worker instala e guarda todos os arquivos da lista (se um faltar, não guarda nenhum).',
      cor: ok ? 'verde' : 'vermelho', detalhes: [d ? (d.pronto ? `cache "${d.cache}" com ${d.n} de ${arqs.length} arquivos` : 'o service worker não ficou pronto em 30 s') : 'não deu para conferir', ...erros.slice(0, 3)] });
  }

  // portão: com a configuração REAL, página paga sem assinatura vai para assinar.html
  {
    const cfg = fs.readFileSync(path.join(raiz, 'filmes/conta-config.js'), 'utf8');
    const gratis = ((cfg.match(/GRATIS\s*:\s*\[([^\]]*)\]/) || [])[1] || '').match(/'([^']+)'/g)?.map(s => s.slice(1, -1)) || [];
    const ligado = /SUPABASE_URL\s*:\s*'https?:\/\//.test(cfg);
    const sem = [], abriu = [];
    const ids = pags.map(f => f.replace(/\.html$/, ''));
    const tarefas = ids.map(id => async () => { const { c, p } = await abrir(ctx.base, '/filmes/' + id + '.html', { aparelho: 'iphone-empe', configReal: true, esperar: 900 }); const u = p.url(); await c.close(); return { id, u }; });
    const rs = await fila(tarefas, ctx.paralelo + 1);
    for (const r of rs) { if (!r || r.erroInterno) continue; const foi = /\/assinar\.html/.test(r.u) && r.id !== 'assinar';
      if (gratis.includes(r.id)) { if (foi) sem.push(`${r.id} é grátis mas mandou para assinar.html`); }
      else if (ligado && !foi) sem.push(`${r.id} é paga mas abriu sem assinatura (ficou em ${r.u.split('/').pop()})`);
      else if (foi) abriu.push(r.id); }
    res.add({ grupo: G, alvo: A, titulo: 'Portão de assinatura', desc: 'Com a configuração real (conta-config.js), quem não assina e abre uma página paga vai para assinar.html; as grátis abrem normalmente.',
      cor: !ligado ? 'amarelo' : sem.length ? 'vermelho' : 'verde', detalhes: !ligado ? ['o login está DESLIGADO no conta-config.js (SUPABASE_URL vazio): tudo liberado'] : sem.length ? sem : [`${abriu.length} páginas pagas redirecionam; grátis: ${gratis.join(', ')}`] });
  }

  // filme novo completo: estante, kit, capa, página de vendas
  const est = fs.readFileSync(path.join(raiz, 'filmes/index.html'), 'utf8'), venda = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  for (const id of ctx.filmes) {
    const pr = [], am = [];
    if (!new RegExp("id:\\s*'" + id + "'").test(est)) pr.push('não está na lista FILMS da estante (filmes/index.html)');
    if (!fs.existsSync(path.join(raiz, 'filmes/bonus', id + '.pdf'))) pr.push(`falta o kit para imprimir filmes/bonus/${id}.pdf`);
    if (!fs.existsSync(path.join(raiz, 'filmes/bonus', id + '.png'))) am.push(`falta a prévia do kit filmes/bonus/${id}.png`);
    if (!fs.existsSync(path.join(raiz, 'venda', 'capa-' + id + '.jpg'))) am.push(`falta a capa venda/capa-${id}.jpg`);
    else if (!venda.includes('capa-' + id + '.jpg')) am.push('não aparece na estante da página de vendas (index.html)');
    res.add({ grupo: G, alvo: id, titulo: 'Na estante, com kit e capa', desc: 'O filme está na estante do app, tem kit em PDF (e prévia), capa e cartão na página de vendas.',
      cor: pr.length ? 'vermelho' : am.length ? 'amarelo' : 'verde', detalhes: [...pr, ...am] });
  }
}
module.exports = { rodar, paginasDoSite };
