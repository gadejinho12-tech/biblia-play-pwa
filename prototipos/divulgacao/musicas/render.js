// Grava o vídeo de uma música da Lili: 1080x1920, 30 fps, H.264 + AAC, a partir de <musica>.json.
// Uso:  node render.js <musica>                  -> <musica>.mp4 e previa-<musica>.png (folha com 8 quadros)
//       node render.js <musica> --teste 2,12,30  -> só alguns quadros em tmp/<musica>/t_<seg>.png (para conferir)
// O palco é o palco.html (o mesmo para todas as músicas); o roteiro (letra, cena, clima, takes) vem do JSON.
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path'); const {spawn,execFileSync}=require('child_process');
const AQUI=__dirname, nome=process.argv[2];
if(!nome){ console.log('uso: node render.js <musica> [--teste 2,12,30]'); process.exit(1); }
const d=JSON.parse(fs.readFileSync(path.join(AQUI,nome+'.json'),'utf8'));
const iTeste=process.argv.indexOf('--teste'), teste= iTeste>0 ? process.argv[iTeste+1].split(',').map(Number) : null;
const audio=path.join(AQUI,d.audio), temAudio=fs.existsSync(audio);
if(!temAudio && !teste){ console.log(`falta o áudio ${d.audio} (veja o README). Dá para conferir quadros sem ele: --teste 2,12,30`); process.exit(1); }
// duração: a do áudio (ou "duracao" no JSON, se quiser cortar antes)
const durAudio= temAudio ? +execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',audio]).toString().trim() : null;
d.duracao = d.duracao || durAudio || (d.letra[d.letra.length-1].fim || d.letra[d.letra.length-1].ini) + 3;
const CHROME='/usr/bin/google-chrome';
(async()=>{
  // --allow-file-access-from-files: sem isso as imagens file:// "sujam" o canvas e o toDataURL falha
  const b=await chromium.launch({...(fs.existsSync(CHROME)?{executablePath:CHROME}:{}),args:['--allow-file-access-from-files']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('pageerror',e.message)); p.on('console',m=>{ if(m.type()==='error') console.log('console',m.text()); });
  await p.goto('file://'+path.join(AQUI,'palco.html')); await p.evaluate(()=>window.pronto);
  console.log('fonte Baloo 2:',await p.evaluate(()=>document.fonts.check("800 40px 'Baloo 2'")));
  await p.evaluate(d=>iniciar(d),d);
  const jpeg=async t=>Buffer.from((await p.evaluate(t=>quadroJPEG(t),t)).split(',')[1],'base64');
  if(teste){
    const dir=path.join(AQUI,'tmp',nome); fs.mkdirSync(dir,{recursive:true});
    for(const t of teste){ const f=path.join(dir,`t_${t.toFixed(1).padStart(5,'0')}.png`);
      fs.writeFileSync(f,Buffer.from((await p.evaluate(t=>{ quadro(t); return document.getElementById('c').toDataURL('image/png'); },t)).split(',')[1],'base64')); console.log(f); }
    await b.close(); return;
  }
  const out=path.join(AQUI,nome+'.mp4'), N=Math.round(d.duracao*30);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',audio,
    '-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','30','-profile:v','high','-level','4.1',
    '-c:a','aac','-b:a','192k','-ar','48000','-t',String(N/30),'-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<N;i++){ const buf=await jpeg(i/30);
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(i%300===0) console.log(nome,i,'/',N); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log('ok',out);
  // folha de contato com 8 quadros (como o previa.sh dos formatos)
  const args=[], f=[]; for(let i=0;i<8;i++){ const t=(0.5+d.duracao*i/8).toFixed(2); args.push('-ss',t,'-i',out); f.push(`[${i}:v]scale=360:-1,drawtext=text='${t}s':x=10:y=10:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`); }
  execFileSync('ffmpeg',['-v','error','-y',...args,'-filter_complex',f.join(';')+';[v0][v1][v2][v3][v4][v5][v6][v7]xstack=inputs=8:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0','-frames:v','1',path.join(AQUI,'previa-'+nome+'.png')]);
  console.log('ok',path.join(AQUI,'previa-'+nome+'.png'));
})();
