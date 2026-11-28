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
    P[k] = function(...a){ const g = f.apply(this, a); g.__a = 0; const add = g.addColorStop; g.addColorStop = function(o, c){ const r = rgba(c); if(r) g.__a = Math.max(g.__a, r[3]); if(r) g.__c = r; return add.call(g, o, c); }; return g; }; }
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
    ctx.save(); ctx.globalAlpha = 1; ctx.shadowColor = 'transparent'; ctx.globalCompositeOperation = 'source-over';
    const dark = c && lum(c) < window.__DARK;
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
  const LW = +(process.env.LW || 9), MINA = +(process.env.MINA || 0.55), DARK = +(process.env.DARK || 0.13), THICK = +(process.env.THICK || 2.6);
  const VW = +(process.env.VW || 1400), VH = +(process.env.VH || 900);
  const OW = +(process.env.OW || 1800), OH = +(process.env.OH || 2200), MINS = +(process.env.MINS || 0.3);
  const browser = await chromium.launch();
  for(const modo of (process.env.MODOS || 'cor,linha').split(',')){
    const page = await browser.newPage({ viewport:{ width:VW, height:VH }, deviceScaleFactor:2 });
    page.on('pageerror', e => console.error('pageerror', e.message));
    await page.route('**/conta-config.js', r => r.fulfill({ contentType:'text/javascript', body:'window.BP_CONTA={};' }));
    await page.route('**/*.{mp3,ogg,m4a,wav}', r => r.abort());
    if(modo === 'linha') await page.addInitScript(`window.__MINA=${MINA};window.__DARK=${DARK};window.__THICK=${THICK};window.__MINS=${MINS};window.__CLIPLINE=1;(${patchOutline})(${LW});`);
    await page.goto(BASE + hist + '.html', { waitUntil:'load' });
    await page.waitForTimeout(800);
    await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
    await page.waitForTimeout(200);
    await page.addStyleTag({ content:'body>*:not(canvas){display:none!important} canvas{display:block!important}' });
    for(const spec of cenas){
      // cena:tempo:cx:cy:altura  -> centro (cx,cy) em fração da tela do filme e altura do recorte em unidades (720 = tela toda)
      const [nome, t = '4', cx = '.5', cy = '.5', hh = '720', saida = ''] = spec.split(':');
      await page.evaluate(({ nome, t, cx, cy, hh, OW, OH }) => {
        G = +t; try{ MOUTH = 0; }catch(e){}
        grainPat = null; vign = null;
        cv.width = OW; cv.height = OH;
        ctx.setTransform(1,0,0,1,0,0); ctx.fillStyle = '#fff'; ctx.globalAlpha = 1;
        CanvasRenderingContext2D.prototype.clearRect.call(ctx, 0, 0, OW, OH);
        const s = OH / hh; ctx.setTransform(s, 0, 0, s, OW/2 - s*cx*W, OH/2 - s*cy*H);
        SC[nome](+t);
        ctx.setTransform(1,0,0,1,0,0);
      }, { nome, t, cx:+cx, cy:+cy, hh:+hh, OW, OH });
      const data = await page.evaluate(() => cv.toDataURL('image/png'));
      const f = path.join(OUT, `${hist}-${saida || nome}${modo === 'cor' ? '-cor' : ''}.png`);
      fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64'));
      console.log('ok', f);
    }
    await page.close();
  }
  await browser.close();
})();
