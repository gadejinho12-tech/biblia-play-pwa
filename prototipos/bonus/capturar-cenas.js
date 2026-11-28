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

(async () => {
  const [hist, ...cenas] = process.argv.slice(2);
  const LW = +(process.env.LW || 9), MINA = +(process.env.MINA || 0.55), DARK = +(process.env.DARK || 0.06), THICK = +(process.env.THICK || 2.6);
  const VW = +(process.env.VW || 1400), VH = +(process.env.VH || 900);
  const OW = +(process.env.OW || 1800), OH = +(process.env.OH || 2200), MINS = +(process.env.MINS || 0.3);
  const browser = await chromium.launch();
  for(const modo of (process.env.MODOS || 'cor,linha').split(',')){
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
      if(cx === 'auto'){ // enquadra sozinho: junta as caixas de todos os personagens e animais visíveis
        const u = await page.evaluate(({ nome, t, R, ALT }) => {
          const caixas = []; const P = CanvasRenderingContext2D.prototype;
          const marca = (x, y, w, h) => { const m = ctx.getTransform(); const X = m.a*x + m.c*y + m.e, Y = m.b*x + m.d*y + m.f, k = Math.sqrt(Math.abs(m.a*m.d - m.b*m.c));
            caixas.push([X - w*k/2, Y - h*k, X + w*k/2, Y]); };
          const op = window.person, oa = window.animal;
          window.person = function(id, x, y, o){ const C = CAST[id] || { s:1 }; const s = ((o && o.s) || 1) * C.s; marca(x, y, 64*s, 128*s); return op.apply(this, arguments); };
          window.animal = function(type, x, y, s){ s = s || 1; const h = type === 'girafa' ? 104 : (type === 'elefante' ? 66 : 50); marca(x, y, 70*s, h*s); return oa.apply(this, arguments); };
          G = +t; cv.width = 1200; cv.height = 800; ctx.setTransform(1,0,0,1,0,0);
          try{ SC[nome](+t); }catch(e){}
          window.person = op; window.animal = oa;
          const vis = caixas.filter(b => b[2] > 0 && b[0] < W && b[3] > 0 && b[1] < H && (b[3]-b[1]) > 12);
          if(!vis.length) return null;
          // grupo principal: o personagem maior e os vizinhos que cabem numa folha em pé
          vis.sort((a, b) => (b[3]-b[1]) - (a[3]-a[1]));
          const main = vis[0], mh = main[3]-main[1], maxH = mh*ALT, maxW = maxH*R*.92;
          let u = main.slice(); const cxm = (main[0]+main[2])/2;
          for(const b of vis.slice(1).sort((a, c) => Math.abs((a[0]+a[2])/2-cxm) - Math.abs((c[0]+c[2])/2-cxm))){
            const n = [Math.min(u[0],b[0]), Math.min(u[1],b[1]), Math.max(u[2],b[2]), Math.max(u[3],b[3])];
            if(n[2]-n[0] <= maxW && n[3]-n[1] <= maxH*.8) u = n; }
          return [...u, W, H, mh];
        }, { nome, t, R: OW/OH, ALT: +(process.env.ALT || 2.7) });
        if(u){ const [x0, y0, x1, y1, W, H, mh] = u, r = OW/OH, pad = +(process.env.PAD || 1.25);
          ahh = Math.max((y1-y0)*pad, (x1-x0)*1.1/r, mh*1.8, +(process.env.MINH || 240)); if(+hh < 720) ahh = Math.max(ahh, +hh);
          acx = ((x0+x1)/2)/W; acy = ((y0+y1)/2 - ahh*.03)/H; console.log('auto', nome, acx.toFixed(3), acy.toFixed(3), Math.round(ahh)); }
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
