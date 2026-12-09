// Captura quadro a quadro (30 fps, tempo controlado, sem travadas) cenas de um filme de filmes/ (padrão jonas.html).
// Só o canvas é gravado: nenhuma legenda/controle do app aparece.
// Uso: node capturar_cenas.js <saida_dir> <larg> <alt> <plano.json> [dpr] [filme]   (filme: nome em filmes/, padrão jonas)
//   item com "js": código rodado na página antes de gravar o item (desfeito depois com "jsFim")
//   item com "jpg":true grava os quadros soltos (<saida_dir>/<nome>/00000.jpg ...) em vez de um mp4.
//   plano.json: [{"nome":"peixe","linhas":[12],"seg":8}, {"nome":"trecho","linhas":[[7,6.94],[10,5.07],[12,8.45]]}]
//   linhas: índices do SCRIPT; número sozinho = fica nessa linha por "seg" segundos; [i, seg] = fica i por seg segundos.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawn}=require('child_process');
const ROOT=path.resolve(__dirname,'../../..');
(async()=>{
  const [out,LW,LH,planoArq,DPR,FILME]=process.argv.slice(2); const plano=JSON.parse(fs.readFileSync(planoArq)); fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(); const c=await b.newContext({viewport:{width:+LW,height:+LH},deviceScaleFactor:+(DPR||1)}); const p=await c.newPage();
  p.on('pageerror',e=>console.log('pageerror',e.message));
  await p.addInitScript(()=>{ try{ sessionStorage.setItem('bl_gire','1'); localStorage.setItem('bp_conta',JSON.stringify({ativo:true,ate:Date.now()+864e5})); }catch(e){}
    try{ Object.defineProperty(window,'BP_CONTA',{get:()=>({}),set:()=>{}}); }catch(e){} // gravação: sem login (a conta não recarrega a página no meio)
    window.__q=[]; window.requestAnimationFrame=cb=>{ window.__q.push(cb); return 1; };
    window.__ts=0; window.__step=()=>{ window.__ts+=1000/30; const q=window.__q; window.__q=[]; q.forEach(f=>f(window.__ts)); }; });
  await p.goto('file://'+ROOT+'/filmes/'+(FILME||'jonas')+'.html'); await p.waitForTimeout(1500);
  await p.evaluate(()=>{ voiceOn=false; document.getElementById('blGire')?.remove(); document.getElementById('cover').hidden=true; P.started=true; P.playing=true;
    window.mouthLevel=()=>0; for(let i=0;i<5;i++) __step(); });
  for(const item of plano){
    const seq=(item.linhas||[]).map(x=>Array.isArray(x)?x:[x,item.seg]);
    const dir=path.join(out,item.nome); fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir);
    const ff=item.jpg? {stdin:{write:(buf)=>fs.writeFileSync(path.join(dir,String(ff.n++).padStart(5,'0')+'.jpg'),buf),end(){}},n:0,on:(e,r)=>r()} : spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','14','-pix_fmt','yuv420p',path.join(out,item.nome+'.mp4')],{stdio:['pipe','inherit','inherit']});
    if(item.js) await p.evaluate(item.js);
    let n=0; const log=[];
    if(item.natural){ // o filme rodando sozinho, com os tempos dele, da linha a até a linha b
      const [a,z]=item.natural; await p.evaluate(a=>{ P.scT=0; enterLine(a); P.playing=true; },a);
      while(true){ const r=await p.evaluate(()=>{ __step(); return [P.idx,+P.scT.toFixed(3),document.getElementById('cv').toDataURL('image/jpeg',.93)]; });
        if(r[0]>z) break; log.push([n,r[0],r[1]]); const buf=Buffer.from(r[2].split(',')[1],'base64'); ff.stdin.write(buf);
        if(n%30===0 && item.fotos) fs.writeFileSync(path.join(dir,'f'+n+'.jpg'),buf); n++; }
      fs.writeFileSync(path.join(out,item.nome+'.log.json'),JSON.stringify(log)); seq.length=0; }
    for(let k=0;k<seq.length;k++){ const [i,seg,t0]=seq[k]; // t0: começa a cena nesse tempo (s)
      await p.evaluate(([i,t0])=>{ SCRIPT[i].dur=1e9; P.scT=0; G=1.1; /* relógio do filme fixo: os relâmpagos não caem no 1º quadro */ enterLine(i); P.scT=t0||0; P.playing=true; },[i,t0]);
      const nf=Math.round(seg*30);
      for(let f=0;f<nf;f++){ const u=await p.evaluate(()=>{ __step(); return document.getElementById('cv').toDataURL('image/jpeg',.93); });
        ff.stdin.write(Buffer.from(u.split(',')[1],'base64')); if(n%60===0 && item.fotos) fs.writeFileSync(path.join(dir,'f'+n+'.jpg'),Buffer.from(u.split(',')[1],'base64')); n++; }
    }
    if(item.jsFim) await p.evaluate(item.jsFim);
    ff.stdin.end(); await new Promise(r=>ff.on('close',r)); console.log('ok',item.nome,n,'quadros');
  }
  await b.close();
})();
