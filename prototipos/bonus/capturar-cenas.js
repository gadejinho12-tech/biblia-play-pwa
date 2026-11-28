// Desenha cenas dos filmes em "modo contorno" (traço preto, preenchimento branco) para virar desenho de colorir.
// Uso: node capturar-cenas.js <historia> <cena>:<tempo>[:cor] ...   (servidor local em http://127.0.0.1:8765)
// Formato de cada cena: nome:tempo:cx:cy:altura[:arquivo]  (cx,cy = centro do recorte, fração da tela; altura em unidades do filme, 720 = tela toda)
// Ex.: node capturar-cenas.js noe arcoiris:4:.5:.5:600 animais:6:.45:.55:420
// Saída: brutos/<historia>-<cena>.png (contorno) e brutos/<historia>-<cena>-cor.png (referência colorida)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/filmes/';
const OUT = path.join(__dirname, 'brutos'); fs.mkdirSync(OUT, { recursive: true });

// Patch do canvas: cada forma cheia vira branco com contorno preto; traços viram preto; sombras/brilhos somem.
function patchOutline(LW){
  const P = CanvasRenderingContext2D.prototype;
  const o = { fill:P.fill, stroke:P.stroke, fillRect:P.fillRect, strokeRect:P.strokeRect, fillText:P.fillText, strokeText:P.strokeText, drawImage:P.drawImage };
  const cvs = document.createElement('canvas').getContext('2d');
  // gradientes: guarda o maior alfa das cores para saber se a forma é "de verdade" ou só brilho/sombra
  for(const k of ['createLinearGradient','createRadialGradient','createConicGradient']){ const f = P[k]; if(!f) continue;
    P[k] = function(...a){ const g = f.apply(this, a); g.__a = 1; const add = g.addColorStop; g.addColorStop = function(o, c){ const r = rgba(c); if(r) g.__a = Math.min(g.__a, r[3]); if(r) g.__c = r; return add.call(g, o, c); }; return g; }; }
  // caixa (em pixels) do caminho atual: para saber se a forma é pequenina (olho, brilho)
  const pt = (ctx, x, y, r) => { const t = ctx.getTransform(); const X = t.a*x + t.c*y + t.e, Y = t.b*x + t.d*y + t.f; const R = (r||0) * Math.sqrt(Math.abs(t.a*t.d - t.b*t.c));
    const b = ctx.__bb || (ctx.__bb = [1e9,1e9,-1e9,-1e9]); b[0] = Math.min(b[0], X-R); b[1] = Math.min(b[1], Y-R); b[2] = Math.max(b[2], X+R); b[3] = Math.max(b[3], Y+R); };
  const bp = P.beginPath; P.beginPath = function(){ this.__bb = null; return bp.call(this); };
  for(const k of ['moveTo','lineTo']){ const f = P[k]; P[k] = function(x, y){ pt(this, x, y); return f.apply(this, arguments); }; }
  for(const k of ['quadraticCurveTo','bezierCurveTo','arcTo']){ const f = P[k]; P[k] = function(...a){ for(let i = 0; i+1 < a.length; i += 2) pt(this, a[i], a[i+1]); return f.apply(this, a); }; }
  { const f = P.arc; P.arc = function(x, y, r, ...a){ pt(this, x, y, r); return f.call(this, x, y, r, ...a); }; }
  { const f = P.ellipse; P.ellipse = function(x, y, rx, ry, ...a){ pt(this, x, y, Math.max(rx, ry)); return f.call(this, x, y, rx, ry, ...a); }; }
  for(const k of ['rect','roundRect']){ const f = P[k]; if(f) P[k] = function(x, y, w, h, ...a){ pt(this, x, y); pt(this, x+w, y+h); return f.call(this, x, y, w, h, ...a); }; }
  const tamanho = ctx => { const b = ctx.__bb; return b ? Math.max(b[2]-b[0], b[3]-b[1]) : 1e9; };
  // caixa de tinta dos personagens: enquanto window.__RECB existe, junta a caixa de cada forma desenhada
  function rec(ctx, args, isRect, extra){
    const RS = window.__RECS; if(!RS || !RS.length) return; let b;
    if(isRect){ const t = ctx.getTransform(), [x, y, w, h] = args; const xs = [], ys = [];
      for(const [px, py] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){ xs.push(t.a*px + t.c*py + t.e); ys.push(t.b*px + t.d*py + t.f); }
      b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
    else { if(args && args[0] instanceof Path2D) return; b = ctx.__bb; if(!b) return; }
    const e = extra || 0; for(const R of RS){ R[0] = Math.min(R[0], b[0]-e); R[1] = Math.min(R[1], b[1]-e); R[2] = Math.max(R[2], b[2]+e); R[3] = Math.max(R[3], b[3]+e); }
  }
  o.clip = P.clip;
  P.clip = function(...a){ // contorno da área recortada (ex.: casco da arca)
    if(!window.__CLIPLINE) return o.clip.apply(this, a);
    const s = scale(this); this.save(); this.globalAlpha = 1; this.strokeStyle = '#000'; this.lineWidth = 2*LW / s; this.lineJoin = 'round';
    if(a[0] instanceof Path2D) o.stroke.call(this, a[0]); else o.stroke.call(this); this.restore(); return o.clip.apply(this, a); };
  function rgba(style){ // devolve [r,g,b,a] ou null (gradiente/padrão)
    if(style && style.__a != null) return [...(style.__c || [255,255,255]).slice(0,3), style.__a];
    if(typeof style !== 'string') return null;
    cvs.fillStyle = '#000'; cvs.fillStyle = style; const s = cvs.fillStyle;
    if(s[0] === '#') return [parseInt(s.slice(1,3),16), parseInt(s.slice(3,5),16), parseInt(s.slice(5,7),16), 1];
    const m = s.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] == null ? 1 : m[3]];
  }
  const lum = c => (0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]) / 255;
  function scale(ctx){ const t = ctx.getTransform(); return Math.sqrt(Math.abs(t.a*t.d - t.b*t.c)) || 1; }
  function alphaOk(ctx, style){ const c = rgba(style); const a = (c ? c[3] : 1) * ctx.globalAlpha; return { ok: a >= window.__MINA, c }; }
  function outlineFill(ctx, fillFn, args){
    const { ok, c } = alphaOk(ctx, ctx.fillStyle); if(!ok) return;
    if(window.__SKIPFILL && window.__SKIPFILL(ctx, c)) return;
    const s = scale(ctx);
    const tam = (args[0] instanceof Path2D || fillFn === o.fillRect) ? 1e9 : tamanho(ctx);
    if(!window.__NOSMALL && c && lum(c) > 0.85 && tam < LW*3) return; // brilhinho
    const dark = c && (lum(c) < window.__DARK || (lum(c) < 0.3 && tam < LW*5.5));
    ctx.save(); ctx.globalAlpha = 1; ctx.shadowColor = 'transparent'; ctx.globalCompositeOperation = 'source-over';
    rec(ctx, args, fillFn === o.fillRect);
    if(!window.__NOSMALL && dark && tam < LW*5.5){ ctx.fillStyle = '#000'; fillFn.apply(ctx, args); ctx.restore(); return; } // olhinho: bolinha preta
    ctx.fillStyle = dark ? '#000' : '#fff'; fillFn.apply(ctx, args);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 1; ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#000'; ctx.lineWidth = LW / s; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    return s;
  }
  P.fill = function(...a){ if(outlineFill(this, o.fill, a) === undefined) return; if(a[0] instanceof Path2D) o.stroke.call(this, a[0]); else o.stroke.call(this); this.restore(); };
  P.fillRect = function(...a){ if(outlineFill(this, o.fillRect, a) === undefined) return;
    const s = scale(this); if(!(Math.abs(a[2]*s) > this.canvas.width*.9 || Math.abs(a[3]*s) > this.canvas.height*.9)) o.strokeRect.apply(this, a); // fundo de tela inteira: sem moldura
    this.restore(); };
  P.stroke = function(...a){
    const c = rgba(this.strokeStyle), al = (c ? c[3] : 1) * this.globalAlpha;
    if(!(al >= window.__MINA || (al >= window.__MINS && c && lum(c) < 0.75))) return;
    const s = scale(this), px = this.lineWidth * s;
    rec(this, a, false, px/2);
    this.save(); this.globalAlpha = 1; this.shadowColor = 'transparent'; this.globalCompositeOperation = 'source-over';
    if(px > LW * window.__THICK){ // traço grosso (arco-íris, corda): vira faixa com contorno
      this.strokeStyle = '#000'; this.lineWidth = (px + 2*LW) / s; o.stroke.apply(this, a);
      this.strokeStyle = '#fff'; this.lineWidth = px / s; o.stroke.apply(this, a);
    } else { this.strokeStyle = '#000'; this.lineWidth = Math.max(px, LW*0.55) / s; o.stroke.apply(this, a); }
    this.restore();
  };
  P.strokeRect = function(...a){ const { ok } = alphaOk(this, this.strokeStyle); if(!ok) return; this.save(); this.strokeStyle='#000'; this.globalAlpha=1; this.lineWidth=Math.max(this.lineWidth*scale(this), LW*.55)/scale(this); o.strokeRect.apply(this, a); this.restore(); };
  P.fillText = function(){}; P.strokeText = function(){};
  P.drawImage = function(img, ...a){ if(img instanceof HTMLCanvasElement || (typeof OffscreenCanvas !== 'undefined' && img instanceof OffscreenCanvas)) return o.drawImage.call(this, img, ...a); };
  Object.defineProperty(P, 'shadowBlur', { set(){}, get(){ return 0; } });
  Object.defineProperty(P, 'filter', { set(){}, get(){ return 'none'; } });
}

// Funções dos filmes que desenham personagens (precisam caber inteiros) e objetos (inteiros ou fora do quadro).
const ATORES = ['person','animal','angel','donkey','ox','camel','goliath','davi','sleepingJesus','bigFish','ovelhaNosOmbros','comOvelha','crab','smallFish','bebe'];
const OBJETOS = ['crowd','flag','boat','ship','ark','manger','cesto','cesta','mesa','bau','harp','tent','jarro','feixe'];
const CROP = {};

// Escolhe o recorte em pé (proporção r) para a folha de colorir:
// - um grupo de personagens vizinhos fica inteiro, com margem de 7%, ocupando bem o quadro;
// - nenhum outro personagem ou objeto pequeno pode ficar cortado pela borda (ou está todo dentro, ou todo fora);
// - objetos maiores que o quadro (barco grande, arca) contam como cenário e podem ser cortados.
function enquadrar(caixas, W, H, r, principais, fillAlvo){
  const M = .07, CHAO = .1, TOL = 2, FILL = fillAlvo || +(process.env.FILL || .55);
  caixas = caixas.map(c => principais.includes(c.nm) ? { ...c, tipo:'ator' } : c); // objeto pedido (ex.: manjedoura) vira personagem
  const vis = caixas.filter(c => { const [x0, y0, x1, y1] = c.b; const cx = (x0+x1)/2, cy = (y0+y1)/2; return c.tipo === 'ator' && cx > 0 && cx < W && cy > 0 && cy < H && (y1-y0) > 14; });
  if(!vis.length) return null;
  vis.sort((a, b) => (a.b[0]+a.b[2]) - (b.b[0]+b.b[2]));
  const alt = c => c.b[3]-c.b[1];
  const maior = Math.max(...vis.map(alt));
  const ehPrincipal = c => principais.length ? principais.includes(c.nm) : alt(c) >= maior*.8;
  let melhor = null;
  for(let i = 0; i < vis.length; i++) for(let j = i; j < vis.length; j++){
    const g = vis.slice(i, j+1);
    const U = [Math.min(...g.map(c => c.b[0])), Math.min(...g.map(c => c.b[1])), Math.max(...g.map(c => c.b[2])), Math.max(...g.map(c => c.b[3]))];
    const uw = U[2]-U[0], uh = U[3]-U[1];
    let h = Math.max(uh/(1-M-CHAO), uw/(r*(1-2*M)), uh/FILL);
    if(h > 720*1.3) continue;
    const w = h*r;
    // posições possíveis do recorte que mantêm o grupo dentro com margem
    const xs = [], ys = [];
    const xa = U[2] + M*w - w, xb = U[0] - M*w; for(let k = 0; k <= 24; k++) xs.push(xa + (xb-xa)*k/24);
    const ya = U[3] + CHAO*h - h, yb = U[1] - M*h; for(let k = 0; k <= 12; k++) ys.push(ya + (yb-ya)*k/12);
    const xc = (U[0]+U[2])/2 - w/2, yc = U[3] + CHAO*h - h*.98 + (h - uh - CHAO*h - M*h)*.0;
    let achou = null, dist = 1e9;
    for(const x of xs) for(const y of ys){
      if(y + h > H + 80) continue;
      let ok = true;
      for(const c of caixas){
        const [x0, y0, x1, y1] = c.b;
        if(c.tipo === 'obj' && (x1-x0) > .9*w) continue;            // objeto grande = cenário
        const fora = x1 <= x+TOL || x0 >= x+w-TOL || y1 <= y+TOL || y0 >= y+h-TOL;
        const dentro = x0 >= x + M*w*.6 && x1 <= x+w - M*w*.6 && y0 >= y + M*h*.6 && y1 <= y+h - M*h*.6;
        if(!fora && !dentro){ ok = false; break; }
      }
      if(!ok) continue;
      const d = Math.abs(x - xc) + Math.abs(y - (U[3] + CHAO*h - h));
      if(d < dist){ dist = d; achou = [x, y]; }
    }
    if(!achou) continue;
    const fill = uh/h, temP = g.some(ehPrincipal);
    const nota = fill + .12*Math.min(g.length, 3) + (temP ? .35 : 0);
    if(fill < .3) continue;
    if(!melhor || nota > melhor.nota) melhor = { nota, fill, h, cx:(achou[0]+w/2)/W, cy:(achou[1]+h/2)/H, grupo:g.map(c => c.nm) };
  }
  return melhor;
}

(async () => {
  const [hist, ...cenas] = process.argv.slice(2);
  const LW = +(process.env.LW || 9), MINA = +(process.env.MINA || 0.55), DARK = +(process.env.DARK || 0.06), THICK = +(process.env.THICK || 2.6);
  const VW = +(process.env.VW || 1400), VH = +(process.env.VH || 900);
  const OW = +(process.env.OW || 1800), OH = +(process.env.OH || 2200), MINS = +(process.env.MINS || 0.3);
  const browser = await chromium.launch();
  for(const modo of (process.env.MODOS || 'linha,cor').split(',')){
    const page = await browser.newPage({ viewport:{ width:VW, height:VH }, deviceScaleFactor:2 });
    page.on('pageerror', e => console.error('pageerror', e.message)); page.on('console', m => { if(m.text().startsWith('ERRO')) console.error(m.text()); });
    await page.route('**/conta-config.js', r => r.fulfill({ contentType:'text/javascript', body:'window.BP_CONTA={};' }));
    await page.route('**/*.{mp3,ogg,m4a,wav}', r => r.abort());
    if(modo === 'linha') await page.addInitScript(`window.__MINA=${MINA};window.__DARK=${DARK};window.__THICK=${THICK};window.__MINS=${MINS};window.__CLIPLINE=1;window.__NOSMALL=${process.env.NOSMALL?1:0};(${patchOutline})(${LW});`);
    await page.goto(BASE + hist + '.html', { waitUntil:'load' });
    await page.waitForTimeout(800);
    await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
    await page.waitForTimeout(200);
    await page.addStyleTag({ content:'body>*:not(canvas){display:none!important} canvas{display:block!important}' });
    for(const spec of cenas){
      // cena:tempo:cx:cy:altura  -> centro (cx,cy) em fração da tela do filme e altura do recorte em unidades (720 = tela toda)
      const [nome, t = '4', cx = '.5', cy = '.5', hh = '720', saida = ''] = spec.split(':');
      let [acx, acy, ahh] = [+cx, +cy, +hh];
      // auto-ox-donkey: tira esses personagens do desenho (para enquadrar só o grupo principal)
      const tirar = cx.split('-').slice(1);
      await page.evaluate(tirar => { window.__TIRADOS = window.__TIRADOS || {};
        for(const [n, f] of Object.entries(window.__TIRADOS)) window[n] = f; window.__TIRADOS = {};
        for(const n of tirar){ if(typeof window[n] === 'function'){ window.__TIRADOS[n] = window[n]; window[n] = function(){}; } } }, tirar);
      if(cx.startsWith('auto')){ // enquadra sozinho pelas caixas de tinta dos personagens (ver enquadrar())
        const k = hist + ' ' + spec;
        if(!CROP[k]){
          if(modo !== 'linha') throw new Error('auto precisa do modo linha primeiro');
          const caixas = await page.evaluate(({ nome, t, ATORES, OBJETOS }) => {
            const out = [], pilha = []; window.__RECS = [];
            // um ator dentro de um objeto (gente dentro do barco) também conta; ator dentro de ator, não
            const embrulha = (nm, tipo) => { const f = window[nm]; if(typeof f !== 'function') return null;
              window[nm] = function(){ if(pilha.includes('ator') || (tipo === 'obj' && pilha.length)) return f.apply(this, arguments);
                const b = [1e9, 1e9, -1e9, -1e9]; pilha.push(tipo); window.__RECS.push(b);
                try{ return f.apply(this, arguments); } finally { pilha.pop(); window.__RECS.splice(window.__RECS.indexOf(b), 1);
                  if(b[2] > b[0]) out.push({ nm, tipo, b: b.map(v => Math.round(v)) }); } };
              return () => { window[nm] = f; }; };
            const desfaz = [...ATORES.map(n => embrulha(n, 'ator')), ...OBJETOS.map(n => embrulha(n, 'obj'))].filter(Boolean);
            G = +t; cv.width = 1200; cv.height = 800; ctx.setTransform(1,0,0,1,0,0);
            try{ SC[nome](+t); }catch(e){}
            desfaz.forEach(f => f()); window.__RECS = null;
            return { caixas: out, W, H };
          }, { nome, t, ATORES, OBJETOS });
          const extra = cx.split('-')[0].split('+').slice(1); // auto+nome: só esses contam como "principais"
          if(process.env.DEBUG) console.log(JSON.stringify(caixas));
          CROP[k] = enquadrar(caixas.caixas, caixas.W, caixas.H, OW/OH, extra, +hh < 1 ? +hh : 0); // com auto, 'altura' < 1 = quanto os personagens ocupam do quadro
          const c = CROP[k];
          console.log('auto', hist, nome, c ? `cx=${c.cx.toFixed(3)} cy=${c.cy.toFixed(3)} h=${Math.round(c.h)} grupo=${c.grupo.join(',')} preenche=${c.fill.toFixed(2)}` : 'SEM ENQUADRAMENTO BOM');
        }
        const c = CROP[k]; if(c){ acx = c.cx; acy = c.cy; ahh = c.h; } else { acx = .5; acy = .5; ahh = 720; }
      }
      await page.evaluate(({ nome, t, cx, cy, hh, OW, OH }) => {
        G = +t; try{ MOUTH = 0; }catch(e){}
        grainPat = null; vign = null;
        cv.width = OW; cv.height = OH;
        ctx.setTransform(1,0,0,1,0,0); ctx.fillStyle = '#fff'; ctx.globalAlpha = 1;
        CanvasRenderingContext2D.prototype.clearRect.call(ctx, 0, 0, OW, OH);
        const s = OH / hh; ctx.setTransform(s, 0, 0, s, OW/2 - s*cx*W, OH/2 - s*cy*H);
        try{ SC[nome](+t); }catch(e){ window.__ERRO = nome + ": " + e.message + " " + e.stack.split("\n").slice(1,3).join(" "); }
        ctx.setTransform(1,0,0,1,0,0);
      }, { nome, t, cx:acx, cy:acy, hh:ahh, OW, OH });
      const erro = await page.evaluate(() => { const e = window.__ERRO; window.__ERRO = null; return e; }); if(erro) console.error('ERRO', erro);
      const data = await page.evaluate(() => cv.toDataURL('image/png'));
      const f = path.join(OUT, `${hist}-${saida || nome}${modo === 'cor' ? '-cor' : ''}.png`);
      fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64'));
      console.log('ok', f);
    }
    await page.close();
  }
  await browser.close();
})();
