// Ajudantes do navegador (Playwright/Chromium): aparelhos, abrir página com os erros anotados,
// toque de verdade (CDP Input.dispatchTouchEvent) e conversões usadas pelos robôs dos jogos.
// Consolidado de prototipos/pente-fino/{jogos-comum,cnd-comum,teste-jogos-*}.js.
const { chromium, devices } = require('playwright');

// Os 6 aparelhos de sempre do pente-fino. --rapido usa só iPhone em pé + computador.
const APARELHOS = {
  'iphone-empe':     { nome: 'iPhone 13 em pé',     opt: devices['iPhone 13'] },
  'iphone-deitado':  { nome: 'iPhone 13 deitado',   opt: devices['iPhone 13 landscape'] },
  'ipad-empe':       { nome: 'iPad Mini em pé',     opt: devices['iPad Mini'] },
  'ipad-deitado':    { nome: 'iPad Mini deitado',   opt: devices['iPad Mini landscape'] },
  'android-deitado': { nome: 'Android pequeno deitado', opt: { viewport: { width: 640, height: 360 }, hasTouch: true, isMobile: true } },
  'pc':              { nome: 'Computador',          opt: { viewport: { width: 1280, height: 720 } } },
};
const RAPIDO = ['iphone-empe', 'pc'];

// conta-config.js "aberto" (tudo liberado) para testar páginas pagas sem login
const CONFIG_ABERTA = "window.BP_CONTA={SUPABASE_URL:'',GRATIS:[]};";

const sleep = ms => new Promise(r => setTimeout(r, ms));

let _browser = null;
async function navegador() { if (!_browser) _browser = chromium.launch(); return _browser; }
async function fecharNavegador() { if (_browser) await (await _browser).close(); _browser = null; }

/**
 * Abre uma página do site.
 * o.aparelho: chave de APARELHOS; o.configReal: não troca o conta-config.js; o.sw: deixa o service worker ligado;
 * o.init: função para addInitScript; o.esperar: ms após carregar; o.storage: objeto para o localStorage antes de abrir.
 * Devolve {c, p, erros, falhas404, cdp, toque, vw, vh}.
 */
async function abrir(base, caminho, o = {}) {
  const b = await navegador();
  const ap = APARELHOS[o.aparelho || 'pc'];
  const c = await b.newContext({ ...ap.opt, deviceScaleFactor: 1, serviceWorkers: o.sw ? 'allow' : 'block', locale: 'pt-BR' });
  const erros = [], falhas404 = [];
  // fora do nosso servidor (fontes do Google, Supabase...) não é testado: bloqueia para ficar rápido e repetível
  await c.route(u => !u.href.startsWith(base), r => r.abort());
  if (!o.configReal) await c.route(u => u.href.startsWith(base) && /\/filmes\/conta-config\.js/.test(u.pathname), r => r.fulfill({ status: 200, contentType: 'text/javascript', body: CONFIG_ABERTA }));
  await c.addInitScript(st => {
    try { sessionStorage.setItem('bl_gire', '1'); } catch (e) {}
    try { if (st && !localStorage.getItem('__mesa')) { for (const k in st) localStorage.setItem(k, st[k]); localStorage.setItem('__mesa', '1'); } } catch (e) {}
  }, o.storage || null);
  if (o.init) await c.addInitScript(o.init);
  const p = await c.newPage();
  p.on('pageerror', e => erros.push('Erro de JavaScript: ' + e.message.split('\n')[0]));
  p.on('console', m => {
    if (m.type() !== 'error') return;
    const loc = (m.location() || {}).url || '';
    if (loc && !loc.startsWith(base)) return;                       // recurso externo bloqueado de propósito
    if (/Failed to load resource|net::ERR_FAILED|ERR_BLOCKED/.test(m.text()) && !/404/.test(m.text())) return;
    erros.push('Console: ' + m.text().slice(0, 200));
  });
  p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) falhas404.push(r.status() + ' ' + r.url().slice(base.length)); });
  const vw = ap.opt.viewport.width, vh = ap.opt.viewport.height;
  const toque = !!ap.opt.hasTouch;
  const cdp = toque ? await c.newCDPSession(p) : null;
  if (caminho) {
    await p.goto(base + caminho, { waitUntil: o.waitUntil || 'load', timeout: 60000 }).catch(e => erros.push('Não abriu: ' + e.message.split('\n')[0]));
    await p.waitForTimeout(o.esperar == null ? 500 : o.esperar);
    await p.evaluate(() => { const g = document.getElementById('blGire'); if (g) g.remove(); }).catch(() => {});
  }
  return { c, p, erros, falhas404, cdp, toque, vw, vh, T: dedo(p, cdp) };
}

// Dedo de verdade: toque via CDP nos aparelhos de toque (aparece o pointercancel se o navegador "roubar"
// o arrasto, como num celular), mouse no computador.
function dedo(p, cdp) {
  let baixo = false;
  const T = {
    async start(x, y) { baixo = true; if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] }); else { await p.mouse.move(x, y); await p.mouse.down(); } },
    async move(x, y) { if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] }); else await p.mouse.move(x, y); },
    async end() { if (!baixo) return; baixo = false; if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.mouse.up(); },
    async tap(x, y) { await T.start(x, y); await sleep(40); await T.end(); },
    async swipe(x1, y1, x2, y2, n = 6) { await T.start(x1, y1); for (let i = 1; i <= n; i++) { await T.move(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n); await sleep(16); } await T.end(); },
    // arrasto passando por vários pontos; hold = ms parado no fim antes de soltar
    async drag(pts, hold = 0, passos = 12) {
      await T.start(pts[0].x, pts[0].y); let a = pts[0];
      for (const q of pts.slice(1)) { for (let i = 1; i <= passos; i++) { await T.move(a.x + (q.x - a.x) * i / passos, a.y + (q.y - a.y) * i / passos); await sleep(12); } a = q; }
      if (hold) { const t = Date.now(); while (Date.now() - t < hold) { await T.move(a.x + (Math.random() - .5), a.y); await sleep(50); } }
      await sleep(30); await T.end();
    },
    get baixo() { return baixo; },
  };
  return T;
}

module.exports = { APARELHOS, RAPIDO, CONFIG_ABERTA, abrir, navegador, fecharNavegador, sleep };
