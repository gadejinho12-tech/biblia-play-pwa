// Monta um vídeo vertical 1080x1920 (30 fps, H.264 + AAC) a partir do roteiro <nome>.json.
// Antes: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 gerar_audio.py <nome>   (gera tmp/<nome>.wav e .tempos.json)
// Uso:   node fazer_video.js <nome>      (pule a captura das cenas do filme com PULA_CAPTURA=1)
// 1) captura do filme filmes/<filme>.html (campo "filme" do roteiro; padrão jonas) as cenas de cada fala (quadro a quadro, só o canvas, sem a interface do app)
// 1b) falas com "tela" (em vez de "cena"): fotos de páginas do app (jogo, resumo, desenho para imprimir), paradas, divididas no tempo da fala
//    "tela": ["filmes/memoria.html" | "filmes/bonus/criacao.png" | {"url":..., "js":"código rodado antes da foto", "espera":ms}]
// Opcionais do roteiro: "tema":"pais" (palco creme/dourado, sem a Lili), "captura":[larg,alt] da cena (padrão 720x750)
// 2) desenha o palco (palco.html) quadro a quadro, com tempo controlado, e junta com o áudio.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn,execFileSync}=require('child_process');
const AQUI=__dirname, nome=process.argv[2], TMP=path.join(AQUI,'tmp');
const d=JSON.parse(fs.readFileSync(path.join(TMP,nome+'.tempos.json')));
// campos visuais (zoom, foco, cartaz, legenda...) vêm sempre do roteiro atual; tempos e boca, do áudio
const R=JSON.parse(fs.readFileSync(path.join(AQUI,nome+'.json'))); ['selo','filme','fimCartao','tema'].forEach(k=>d[k]=R[k]);
d.falas.forEach((f,i)=>{ const {ini,dur}=f; Object.assign(f,R.falas[i],{ini,dur}); });
const F=d.falas, FIM=F.find(f=>f.fim), fimIni=FIM? FIM.ini-.3 : d.total;
// cada fala (menos o cartão final) tem a sua cena: começa um pouquinho antes da voz
const [CW,CH]=R.captura||[720,750], RAIZ=path.resolve(AQUI,'../../..');
const SH=[]; F.forEach((f,i)=>{ if(f.fim) return; SH.push({fala:i, ini: SH.length? Math.max(0,f.ini-.12) : 0}); });
SH.forEach((s,k)=>{ const fimS= k+1<SH.length? SH[k+1].ini : fimIni+.35; s.dur=fimS-s.ini; s.n=Math.ceil(s.dur*30)+3; s.dir=path.join(TMP,nome,'cenas','s'+String(k).padStart(2,'0')); });
async function capturaTelas(s,telas){ // mesma proporção da cena, 1440 px de largura
  const b=await chromium.launch(); const c=await b.newContext({viewport:{width:480,height:Math.round(480*CH/CW)},deviceScaleFactor:3}); const p=await c.newPage();
  await p.addInitScript(()=>{ try{ sessionStorage.setItem('bl_gire','1'); }catch(e){} try{ Object.defineProperty(window,'BP_CONTA',{get:()=>({}),set:()=>{}}); }catch(e){}
    let x=7; Math.random=()=>(x=(x*16807)%2147483647)/2147483647; }); // embaralha sempre igual
  fs.rmSync(s.dir,{recursive:true,force:true}); fs.mkdirSync(s.dir,{recursive:true}); let q=0;
  for(let i=0;i<telas.length;i++){ const t=typeof telas[i]==='string'? {url:telas[i]} : telas[i], arq=path.join(RAIZ,t.url);
    if(/\.(png|jpe?g)$/i.test(t.url)) // desenho para imprimir: folha de papel sobre a mesa
      await p.setContent(`<body style="margin:0;height:100vh;display:grid;place-items:center;background:linear-gradient(#F7E7C8,#EED6A8)"><img src="file://${arq}" style="height:68vh;background:#fff;padding:3vh;border-radius:6px;box-shadow:0 10px 30px rgba(90,61,18,.3);transform:rotate(-3deg)"></body>`);
    else await p.goto('file://'+arq);
    await p.waitForTimeout(1500); if(t.js) await p.evaluate(t.js); await p.waitForTimeout(t.espera||800);
    const cdp=await c.newCDPSession(p); const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:93}); const buf=Buffer.from(r.data,'base64'); // (page.screenshot trava em páginas que nunca param de animar)
    const ate=Math.round(s.n*(i+1)/telas.length); for(;q<ate;q++) fs.writeFileSync(path.join(s.dir,String(q).padStart(5,'0')+'.jpg'),buf); }
  await b.close(); console.log('ok telas',path.basename(s.dir),s.n,'quadros');
}
(async()=>{
  if(!process.env.PULA_CAPTURA){
    const plano=SH.map((s,k)=>[s,k]).filter(([s])=>!F[s.fala].tela).map(([s,k])=>({nome:'s'+String(k).padStart(2,'0'), linhas:[[F[s.fala].cena[0], s.n/30, F[s.fala].cena[1]]], jpg:true, js:F[s.fala].js, jsFim:F[s.fala].jsFim}));
    const pa=path.join(TMP,nome,'plano.json'); fs.writeFileSync(pa,JSON.stringify(plano));
    // tela quase quadrada (largura < altura): o filme afasta a câmera e a cena cabe inteira; dpr 2 = nitidez sobrando pro zoom
    if(plano.length) execFileSync('node',[path.join(AQUI,'capturar_cenas.js'),path.join(TMP,nome,'cenas'),String(CW),String(CH),pa,'2',d.filme||'jonas'],{stdio:'inherit'});
    for(const s of SH) if(F[s.fala].tela) await capturaTelas(s,F[s.fala].tela);
  }
  const b=await chromium.launch(); const c=await b.newContext({viewport:{width:720,height:1280},deviceScaleFactor:1.5}); const p=await c.newPage();
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.goto('file://'+path.join(AQUI,'palco.html')); await p.evaluate(()=>document.fonts.ready);
  await p.waitForTimeout(800);
  const fontes=await p.evaluate(()=>[document.fonts.check("800 40px 'Baloo 2'"),document.fonts.check("900 30px Nunito")]); console.log('fontes',fontes);
  await p.evaluate(([d,sh])=>iniciar(d,sh),[d,SH.map(s=>({...s,dir:'file://'+s.dir}))]);
  const out=path.join(AQUI,nome+'.mp4'), N=Math.round(d.total*30);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',path.join(TMP,nome+'.wav'),
    '-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','30','-profile:v','high','-level','4.1',
    '-c:a','aac','-b:a','160k','-ar','48000','-t',String(N/30),'-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){ await p.evaluate(t=>render(t),i/30); const buf=await p.screenshot({type:'jpeg',quality:93});
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(i%150===0) console.log(nome,i,'/',N); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log('ok',out);
})();
