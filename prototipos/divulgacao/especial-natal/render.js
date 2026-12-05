// Desenha um segmento do Especial de Natal (palco.html) quadro a quadro e grava tmp/seg/<segmento>.mp4 (só vídeo, 30 fps).
// Antes: python3 audio.py <segmento>   (gera tmp/seg/<segmento>.tempos.json e .wav)
// Uso:   node render.js <segmento>       (PULA_CAPTURA=1 reaproveita as cenas do filme já capturadas)
// As cenas vêm de filmes/natal.html, capturadas com ../formatos/capturar_cenas.js (só o canvas, sem a interface do app).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn,execFileSync}=require('child_process');
const AQUI=__dirname, seg=process.argv[2], SEGD=path.join(AQUI,'tmp','seg');
const d=JSON.parse(fs.readFileSync(path.join(SEGD,seg+'.tempos.json')));
const R=JSON.parse(fs.readFileSync(path.join(AQUI,'roteiro.json'))); const S=R.segmentos[seg]; const O=S.o;
if(d.tipo==='musica') d.selo=S.selo;
// cenas (tomadas): uma por fala com "cena" (modo filme) ou uma por linha da música
let SH=[];
if(d.tipo==='musica') SH=d.cenas.map(c=>({ini:c.ini, dur:c.dur, cena:c.cena}));
else d.falas.forEach(f=>{ if(!f.cena || (f.modo && f.modo!=='filme') || f.fim) return; SH.push({ini: SH.length? Math.max(0,f.ini-.15) : Math.max(0,f.ini-.4), cena:f.cena, zoom:(O==='v'&&f.zoomV)||f.zoom, foco:(O==='v'&&f.focoV)||f.foco}); });
SH.forEach((s,k)=>{ const fimS= k+1<SH.length? SH[k+1].ini : d.total; s.dur=fimS-s.ini; s.n=Math.ceil(s.dur*30)+3; s.nome='s'+String(k).padStart(2,'0'); s.dir=path.join(AQUI,'tmp','cenas',seg,s.nome); });
(async()=>{
  if(SH.length && !process.env.PULA_CAPTURA){
    const plano=SH.map(s=>({nome:s.nome, linhas:[[s.cena[0], s.n/30, s.cena[1]]], jpg:true}));
    const pa=path.join(AQUI,'tmp','cenas',seg+'.plano.json'); fs.mkdirSync(path.dirname(pa),{recursive:true}); fs.writeFileSync(pa,JSON.stringify(plano));
    // deitado: tela 16:9 (a cena inteira, larga); em pé: quase quadrada (o filme afasta a câmera e a cena cabe inteira)
    const [w,h,dpr]= O==='h'? ['1280','720','1.5'] : ['720','750','2'];
    execFileSync('node',[path.join(AQUI,'..','formatos','capturar_cenas.js'),path.join(AQUI,'tmp','cenas',seg),w,h,pa,dpr,R.filme||'natal'],{stdio:'inherit'});
  }
  const b=await chromium.launch(); const vw=O==='h'?{width:1280,height:720}:{width:720,height:1280};
  const c=await b.newContext({viewport:vw,deviceScaleFactor:1.5}); const p=await c.newPage();
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.goto('file://'+path.join(AQUI,'palco.html')); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
  const fontes=await p.evaluate(()=>[document.fonts.check("800 40px 'Baloo 2'"),document.fonts.check("900 30px Nunito")]); console.log('fontes',fontes);
  await p.evaluate(([d,sh,o])=>iniciar(d,sh,o),[d,SH.map(s=>({...s,dir:'file://'+s.dir})),O]);
  if(process.env.QUADROS){ // só algumas fotos para conferir: QUADROS="1,5.5,10" -> tmp/teste/<segmento>-<t>.png
    const dt=path.join(AQUI,'tmp','teste'); fs.mkdirSync(dt,{recursive:true});
    for(const t of process.env.QUADROS.split(',').map(Number)){ await p.evaluate(t=>render(t),t); await p.screenshot({path:path.join(dt,seg+'-'+t+'.png')}); }
    await b.close(); return; }
  const out=path.join(SEGD,seg+'.mp4'), N=Math.round(d.total*30);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-',
    '-c:v','libx264','-preset','slow','-crf','21','-pix_fmt','yuv420p','-r','30','-g','300','-profile:v','high','-level','4.1','-an',out],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){ await p.evaluate(t=>render(t),i/30); const buf=await p.screenshot({type:'jpeg',quality:92});
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(i%300===0) console.log(seg,i,'/',N); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close();
  fs.writeFileSync(path.join(SEGD,seg+'.quadros'),String(N)); console.log('ok',out,N,'quadros');
})();
