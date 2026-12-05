// Monta um vídeo vertical 1080x1920 (30 fps, H.264 + AAC) a partir do roteiro <nome>.json.
// Antes: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 gerar_audio.py <nome>   (gera tmp/<nome>.wav e .tempos.json)
// Uso:   node fazer_video.js <nome>      (pule a captura das cenas do filme com PULA_CAPTURA=1)
// 1) captura do filme filmes/<filme>.html (campo "filme" do roteiro; padrão jonas) as cenas de cada fala (quadro a quadro, só o canvas, sem a interface do app)
// 2) desenha o palco (palco.html) quadro a quadro, com tempo controlado, e junta com o áudio.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn,execFileSync}=require('child_process');
const AQUI=__dirname, nome=process.argv[2], TMP=path.join(AQUI,'tmp');
const d=JSON.parse(fs.readFileSync(path.join(TMP,nome+'.tempos.json')));
// campos visuais (zoom, foco, cartaz, legenda...) vêm sempre do roteiro atual; tempos e boca, do áudio
const R=JSON.parse(fs.readFileSync(path.join(AQUI,nome+'.json'))); ['selo','filme','fimCartao'].forEach(k=>d[k]=R[k]);
d.falas.forEach((f,i)=>{ const {ini,dur}=f; Object.assign(f,R.falas[i],{ini,dur}); });
const F=d.falas, FIM=F.find(f=>f.fim), fimIni=FIM? FIM.ini-.3 : d.total;
// cada fala (menos o cartão final) tem a sua cena: começa um pouquinho antes da voz
const SH=[]; F.forEach((f,i)=>{ if(f.fim) return; SH.push({fala:i, ini: SH.length? Math.max(0,f.ini-.12) : 0}); });
SH.forEach((s,k)=>{ const fimS= k+1<SH.length? SH[k+1].ini : fimIni+.35; s.dur=fimS-s.ini; s.n=Math.ceil(s.dur*30)+3; s.dir=path.join(TMP,nome,'cenas','s'+String(k).padStart(2,'0')); });
(async()=>{
  if(!process.env.PULA_CAPTURA){
    const plano=SH.map((s,k)=>({nome:'s'+String(k).padStart(2,'0'), linhas:[[F[s.fala].cena[0], s.n/30, F[s.fala].cena[1]]], jpg:true, js:F[s.fala].js, jsFim:F[s.fala].jsFim}));
    const pa=path.join(TMP,nome,'plano.json'); fs.writeFileSync(pa,JSON.stringify(plano));
    // tela quase quadrada (largura < altura): o filme afasta a câmera e a cena cabe inteira; dpr 2 = nitidez sobrando pro zoom
    execFileSync('node',[path.join(AQUI,'capturar_cenas.js'),path.join(TMP,nome,'cenas'),'720','750',pa,'2',d.filme||'jonas'],{stdio:'inherit'});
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
