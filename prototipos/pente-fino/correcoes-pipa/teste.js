// Testes das correções da revisão externa (branch correcoes-pipa).
// Uso: node prototipos/pente-fino/correcoes-pipa/teste.js   (sobe um servidor local na porta 8765)
const {chromium,devices}=require('playwright');
const path=require('path'), http=require('http'), fs=require('fs');
const ROOT=path.resolve(__dirname,'../../..'), OUT=__dirname, PORT=8765, BASE='http://127.0.0.1:'+PORT+'/';
const FILMS='criacao noe davi jonas rute natal tempestade ovelha paes zaqueu'.split(' ');
const VPS=[['cel-empe',devices['iPhone 13']],['cel-deitado',devices['iPhone 13 landscape']],['pc',{viewport:{width:1280,height:720}}]];
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.pdf':'application/pdf'};
const srv=http.createServer((q,r)=>{ let f=decodeURIComponent(q.url.split('?')[0]); if(f.endsWith('/')) f+='index.html'; const p=path.join(ROOT,f);
  fs.readFile(p,(e,d)=>{ if(e){ r.writeHead(404); r.end(); return; } r.writeHead(200,{'content-type':TYPES[path.extname(p)]||'application/octet-stream'}); r.end(d); }); });
let fails=0, oks=0; const ok=(c,msg)=>{ if(c){ oks++; console.log('  ok  '+msg); } else { fails++; console.log('  FALHOU '+msg); } };

async function page(b,opt,url,errs,{voz=true,store}={}){
  const c=await b.newContext({...opt,deviceScaleFactor:1}); const p=await c.newPage();
  await p.route('**/conta-config.js',r=>r.fulfill({contentType:'text/javascript',body:"window.BP_CONTA={SUPABASE_URL:'',GRATIS:[]};"}));
  await p.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  p.on('pageerror',e=>errs.push(url+': pageerror: '+e.message));
  p.on('console',m=>{ if(m.type()==='error' && !/net::ERR|Failed to load resource/.test(m.text())) errs.push(url+': console: '+m.text()); });
  await p.addInitScript(([voz,store])=>{ try{ sessionStorage.setItem('bl_gire','1'); if(!voz && !localStorage.getItem('bp_cfg')) localStorage.setItem('bp_cfg','{"voz":false,"musica":false}'); if(store) for(const k in store) localStorage.setItem(k,store[k]); }catch(e){} },[voz,store||null]);
  await p.goto(BASE+url); await p.waitForTimeout(500); await p.evaluate(()=>document.getElementById('blGire')?.remove());
  return {c,p};
}
const LS=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k);

(async()=>{
  await new Promise(r=>srv.listen(PORT,'127.0.0.1',r));
  const b=await chromium.launch(); const errs=[];

  // ===== 2. "Assistido" só assistindo de verdade + 9. legenda acessível + 4. Sair do jogo (todos os filmes, celular em pé)
  for(const id of FILMS){ console.log('filme '+id);
    let {c,p}=await page(b,devices['iPhone 13'],'filmes/'+id+'.html',errs,{voz:false});
    await p.click('#play'); await p.waitForTimeout(400);
    const sr=await p.evaluate(()=>{ const t=document.querySelector('#sub .txt'); const s=t.querySelector('.sr'); return {sr:s&&s.textContent, hid:t.querySelector('.w')?.closest('[aria-hidden="true"]')!=null}; });
    await p.evaluate(()=>{ __enter(2); }); await p.waitForTimeout(100);
    const sr2=await p.evaluate(()=>{ const t=document.querySelector('#sub .txt'); return {sr:t.querySelector('.sr')?.textContent||'', hid:!!t.querySelector('[aria-hidden="true"] .w')}; });
    ok(sr2.sr.includes(' ') && sr2.hid, id+': legenda tem frase inteira para leitor de tela e palavras escondidas ("'+sr2.sr.slice(0,40)+'…")');
    await p.mouse.move(200,300); await p.waitForTimeout(150);
    await p.click('#xskip'); await p.waitForTimeout(300);
    ok(await p.isVisible('#summary'), id+': Pular abre o resumo');
    ok(await LS(p,'bp_'+id+'_visto')===null && !(+await LS(p,'bp_moedas')), id+': Pular NÃO marca assistido nem dá moedas');
    // jogo pelo resumo e Sair
    await p.click('#toGame'); await p.waitForTimeout(500);
    const gx=await p.evaluate(()=>{ const g=document.getElementById('gexit'), r=g.getBoundingClientRect(); const chips=[...document.querySelectorAll('#ghud .chip')].map(c=>c.getBoundingClientRect());
      const over=chips.some(c=>!(c.right<=r.left||c.left>=r.right||c.bottom<=r.top||c.top>=r.bottom)); return {vis:!g.hidden && r.width>0, w:r.width, h:r.height, over}; });
    ok(gx.vis && gx.w>=44 && gx.h>=44 && !gx.over, id+': "✕ Sair" visível no jogo ('+Math.round(gx.w)+'x'+Math.round(gx.h)+', sem cobrir o placar)');
    if(id==='criacao') await p.screenshot({path:OUT+'/jogo-sair-cel-empe.png'});
    await p.click('#gexit'); await p.waitForTimeout(300);
    ok(await p.evaluate(()=>MODE==='film' && !document.getElementById('summary').hidden && document.getElementById('ghud').hidden), id+': Sair volta para o resumo');
    await c.close();
    // fim natural
    ({c,p}=await page(b,devices['iPhone 13'],'filmes/'+id+'.html',errs,{voz:false}));
    await p.click('#play');
    await p.evaluate(()=>new Promise(res=>{ const h=setInterval(()=>{ const l=__SCRIPT[__P.idx]; if(l.summary){ clearInterval(h); res(); return; } __P.lt=Math.max(__P.lt,l.dur); },25); }));
    await p.waitForTimeout(300);
    ok(await LS(p,'bp_'+id+'_visto')==='1' && +await LS(p,'bp_moedas')===10, id+': fim natural marca assistido e dá 10 moedas');
    await c.close();
    // pular pela metade (capítulo seguinte várias vezes) e chegar ao fim: não conta
    ({c,p}=await page(b,devices['iPhone 13'],'filmes/'+id+'.html',errs,{voz:false}));
    await p.click('#play'); await p.evaluate(()=>{ document.getElementById('next').click(); document.getElementById('next').click(); document.getElementById('next').click(); });
    await p.evaluate(()=>new Promise(res=>{ const h=setInterval(()=>{ const l=__SCRIPT[__P.idx]; if(l.summary){ clearInterval(h); res(); return; } __P.lt=Math.max(__P.lt,l.dur); },25); }));
    await p.waitForTimeout(200);
    ok(await LS(p,'bp_'+id+'_visto')===null, id+': pular capítulos até o último e deixar terminar NÃO conta como assistido');
    await c.close();
  }

  // estante: só "✓ Assistido" para quem viu
  { const {c,p}=await page(b,devices['iPhone 13'],'filmes/index.html',errs,{store:{bp_noe_visto:'1'}});
    const badges=await p.evaluate(()=>[...document.querySelectorAll('#films .badge, .badge')].map(e=>e.textContent));
    ok(badges.filter(t=>/Assistido/i.test(t)).length===1, 'estante: só o filme realmente assistido mostra "✓ Assistido"');
    await p.evaluate(()=>document.querySelector('.soon')?.scrollIntoView()); await p.waitForTimeout(400);
    ok(await p.isVisible('.soon .card.next') && /Próxima história/.test(await p.textContent('.soon .card.next')) && /janeiro/.test(await p.textContent('.soon .card.next')), 'estante: cartão "Próxima história: Daniel — chega em janeiro"');
    await p.screenshot({path:OUT+'/estante-proxima-historia-cel-empe.png'}); await c.close(); }

  // ===== 3. controles ~5 s, Pular clicável, tempo do filme (3 telas)
  for(const [vn,vo] of VPS){ console.log('controles '+vn);
    const {c,p}=await page(b,vo,'filmes/natal.html',errs,{voz:false});
    if(vo.hasTouch) await p.tap('#play'); else { await p.click('#play'); await p.mouse.move(5,5); } // mouse parado em cima dos controles os mantém visíveis (de propósito)
    await p.waitForTimeout(4000); ok(!(await p.evaluate(()=>document.getElementById('ctrl').classList.contains('hide'))), vn+': controles ainda visíveis aos 4 s');
    const tm1=await p.textContent('#tm'); ok(/^\d+:\d\d \/ \d+:\d\d$/.test(tm1), vn+': tempo do filme "'+tm1+'"');
    await p.screenshot({path:OUT+'/filme-controles-'+vn+'.png'});
    await p.waitForTimeout(2500); ok(await p.evaluate(()=>document.getElementById('ctrl').classList.contains('hide') && document.getElementById('xbar').classList.contains('hide')), vn+': controles somem depois de ~5 s');
    const tm2=await p.textContent('#tm'); ok(tm2!==tm1, vn+': tempo avança ('+tm1+' → '+tm2+')');
    // toque mostra de novo (sem pausar)
    if(vo.hasTouch) await p.touchscreen.tap(60,200); else await p.mouse.move(70,210); // no computador, mexer o mouse já mostra
    await p.waitForTimeout(100);
    ok(await p.evaluate(()=>!document.getElementById('ctrl').classList.contains('hide') && !document.getElementById('xbar').classList.contains('hide') && __P.playing), vn+': um toque mostra os controles de novo (e não pausa)');
    // aperta o Pular bem perto do tempo de sumir e segura: não some no meio do clique
    await p.evaluate(()=>{ idle=4.85; }).catch(()=>{});
    const r=await p.evaluate(()=>{ const r=document.getElementById('xskip').getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; });
    await p.mouse.move(r.x,r.y); await p.mouse.down(); await p.waitForTimeout(600);
    const hidDuring=await p.evaluate(()=>document.getElementById('xbar').classList.contains('hide'));
    await p.mouse.up(); await p.waitForTimeout(200);
    ok(!hidDuring && await p.isVisible('#summary'), vn+': "Pular" não some entre apertar e soltar e funciona');
    await c.close();
  }

  // ===== 4. Sair do jogo aberto pela capa (volta para a capa), celular deitado
  { const {c,p}=await page(b,devices['iPhone 13 landscape'],'filmes/criacao.html#jogo',errs,{voz:false});
    await p.click('#coverGame'); await p.waitForTimeout(600);
    await p.screenshot({path:OUT+'/jogo-sair-cel-deitado.png'});
    await p.click('#gexit'); await p.waitForTimeout(300);
    ok(await p.evaluate(()=>!document.getElementById('cover').hidden && document.getElementById('ctrl').hidden && MODE==='film'), 'Sair do jogo aberto pela capa volta para a capa');
    await c.close(); }

  // ===== 1. trava da Área dos Pais
  for(const [vn,vo] of VPS){ const {c,p}=await page(b,vo,'filmes/pais.html',errs);
    ok(await p.isVisible('#gate') && !(await p.isVisible('#prog')), vn+': área dos pais começa travada');
    if(vn==='cel-empe') await p.screenshot({path:OUT+'/pais-trava-cel-empe.png'});
    await p.fill('#gateIn','1'); await p.click('#gate button[type=submit]'); await p.waitForTimeout(100);
    ok(await p.isVisible('#gate') && /não é isso/.test(await p.textContent('#gateMsg')), vn+': resposta errada não entra');
    const q=await p.textContent('#gateQ'); const [, a, bb]=q.match(/(\d) × (\d)/); ok(+a>=6&&+a<=9&&+bb>=6&&+bb<=9, vn+': conta aleatória "'+q+'"');
    await p.fill('#gateIn',String(a*bb)); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    ok(!(await p.$('#gate')) && await p.isVisible('#prog'), vn+': resposta certa abre a área');
    await p.reload(); await p.waitForTimeout(300); ok(!(await p.$('#gate')), vn+': lembra na mesma sessão');
    await p.click('#erase'); ok(await p.isVisible('#confirmRow'), vn+': apagar progresso pede confirmação');
    await c.close(); }

  // ===== 5/6/10. página de vendas
  for(const [vn,vo] of VPS){ const {c,p}=await page(b,vo,'index.html',errs);
    const op=await p.evaluate(()=>{ const h=document.querySelector('#hTitle'); return [getComputedStyle(h).opacity, ...[...document.querySelectorAll('.hero .copy .btn')].map(e=>getComputedStyle(e).opacity)]; });
    ok(op.every(o=>+o===1), vn+': título e botões do topo legíveis desde o início (opacidade '+op.join(',')+')');
    const links=await p.evaluate(()=>[...document.querySelectorAll('#filmes a.film')].map(a=>a.getAttribute('href')));
    ok(links.length===10 && links[0]==='filmes/criacao.html' && links.every(h=>/^filmes\/\w+\.html$/.test(h)), vn+': 10 cartões de filme são links');
    ok(await p.isVisible('.nextup') && /Daniel na Cova dos Leões/.test(await p.textContent('.nextup')), vn+': cartão "Próxima história" na página de vendas');
    if(vn!=='pc'){ await p.evaluate(()=>{ document.documentElement.style.scrollBehavior='auto'; document.querySelector('#filmes .films').scrollIntoView({block:'start',behavior:'instant'}); }); await p.waitForTimeout(900); await p.screenshot({path:OUT+'/vendas-estante-'+vn+'.png'}); }
    await p.click('#filmes a.film >> nth=0'); await p.waitForURL(/filmes\/criacao\.html/,{timeout:5000}).catch(()=>{});
    ok(/filmes\/criacao\.html/.test(p.url()), vn+': clicar em A Criação abre o filme');
    await c.close(); }

  // ===== sem erros de JS e sem rolagem lateral em todas as páginas
  const pages=['index.html',...fs.readdirSync(ROOT+'/filmes').filter(f=>f.endsWith('.html')).map(f=>'filmes/'+f)];
  for(const [vn,vo] of VPS){ for(const u of pages){ const e0=errs.length; const {c,p}=await page(b,vo,u,errs,{store:{bp_pais_ok:'x'}});
      await p.evaluate(()=>{ try{ sessionStorage.setItem('bp_pais_ok','1'); }catch(e){} });
      const sx=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      ok(sx<=0 && errs.length===e0, vn+' '+u+': sem erro de JS'+(sx>0?' — ROLAGEM LATERAL '+sx+'px':''));
      await c.close(); } }

  console.log('\n'+oks+' ok, '+fails+' falhas'); if(errs.length) console.log('ERROS:\n'+[...new Set(errs)].join('\n'));
  await b.close(); srv.close(); process.exit(fails||errs.length?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
