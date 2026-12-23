// Robôs que JOGAM de verdade o jogo de cada filme (as 3 fases), com toque real (CDP) nos aparelhos de toque
// e mouse no computador, até a tela final (#gwin). Consolidados dos testes do pente-fino:
//   criacao/noe/davi  <- prototipos/pente-fino/cnd-teste-{criacao,noe,davi}.js
//   natal/jonas/tempestade <- prototipos/pente-fino/teste-jogos-ab.js
//   ovelha/paes/zaqueu <- prototipos/pente-fino/teste-jogos-ovelha-paes-zaqueu.js
//   rute <- prototipos/pente-fino/teste-jogos-rute.js
//   pesca <- novo (mesmo jeito da rute/daniel: __alvos())
//   filho <- novo (mesmo jeito da rute: __alvos())
//   ester <- novo (mesmo jeito da rute: __alvos())
//   moises <- novo (mesmo jeito da rute: __alvos())
//   samaritano <- novo (mesmo jeito da rute: __alvos())
//   criancas <- novo: o jogo expõe __alvos() (toques e arrastos da fase atual)
//   jose <- novo (mesmo jeito da rute/daniel: __alvos())
//   jerico <- novo (mesmo jeito da rute/daniel: __alvos())
//   samuel <- novo (mesmo jeito da rute: __alvos())
//   rocha <- novo: o jogo expõe __alvos() (esfregar a terra, arrastar as peças da casa, tocar nuvens / soprar o vento)
// Cada robô recebe J = { p, T, cdp, toque, vw, vh, alvo(fase, nome, {x,y,r}), nota(texto, 'vermelho'|'amarelo'), foto(nome), dentro(q,m) }.
// Um filme novo precisa de um robô novo aqui (o resto da mesa já pega o filme sozinho).
const sleep = ms => new Promise(r => setTimeout(r, ms));

// conversões que rodam na página: tela virtual -> px CSS; mundo -> px CSS
const AJUDA = `
window.__v2c=(sx,sy)=>{ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; return {x:(sx*K+offX)/dpr, y:sy*K/dpr, s:K/dpr}; };
window.__v2s=window.__v2c;
window.__w2c=(x,y)=>{ if(typeof toScreen!=='function') return null; const [sx,sy]=toScreen(x,y); return __v2c(sx,sy); };
window.__w2s=function(wx,wy,f){ f=f==null?1:f; const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const z=1+(cam.z*ZOOM*(typeof PZ==='function'?PZ():1)-1)*f;
  const lx=(wx-cam.x*f)*z+W/2, ly=(wy-cam.y*f)*z+H*CY; return {x:(lx*K+offX)/dpr, y:ly*K/dpr, s:z*K/dpr}; };
window.__blocks=function(){ const r=[]; const s=document.getElementById('sub'); if(s&&s.classList.contains('on')){ const b=s.getBoundingClientRect(); r.push(['legenda',b.left,b.top,b.right,b.bottom]); }
  for(const c of document.querySelectorAll('#ghud .chip')){ const b=c.getBoundingClientRect(); if(b.width) r.push(['placar',b.left,b.top,b.right,b.bottom]); } return r; };
`;
const V2C = `(lx,ly)=>{ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; return {x:(lx*K+offX)/dpr, y:ly*K/dpr}; }`;

// ---------- natal / jonas / tempestade: laço estado -> ação (teste-jogos-ab.js)
function roboLaco(B) {
  return async J => {
    const { p, T } = J; const t0 = Date.now(); let ultima = 0; const fotos = {};
    const check = async (ph, t, nome) => { J.alvo(ph, nome, t); const bl = await p.evaluate(() => __blocks()); for (const [k, l, tp, r, bt] of bl) if (t.x > l && t.x < r && t.y > tp && t.y < bt) J.nota(`Fase ${ph}: ${nome} debaixo da ${k}`, 'amarelo'); };
    const ctx = {};
    while (Date.now() - t0 < 200000) {
      if (await p.evaluate(() => !document.getElementById('gwin').hidden)) return true;
      const st = await B.state(p);
      if (st.phase !== ultima) { ultima = st.phase; await T.end(); }
      if (!st.busy && st.shoot && !fotos[st.phase]) { fotos[st.phase] = 1; await J.foto('fase' + st.phase); }
      await B.act.call(ctx, p, st, T, check, (m) => J.nota(m, /fora/.test(m) ? 'vermelho' : 'amarelo'));
      await sleep(60);
    }
    await T.end(); return false;
  };
}
const AB = {
  natal: {
    async state(p) { return p.evaluate(() => { const g = GS; const o = { phase: g.phase, busy: g.banner > 1.6 || g.finished, fin: g.finished, shoot: g.banner <= 0 };
      if (g.phase === 1) { o.m = __w2s(g.mx, -30); const hs = g.hay.filter(h => !h.got && !h.gone).sort((a, b) => b.y - a.y); o.hay = hs.map(h => ({ ...__w2s(h.x, h.y), wx: h.x })); }
      if (g.phase === 2) { o.bush = g.bush.map((b, i) => ({ i, open: b.open, ...__w2s(b.x, b.hy != null ? b.hy : b.y - 30) })); o.R = (typeof BUSH_R !== 'undefined' ? BUSH_R : 70); }
      if (g.phase === 3) { const s = g.estrelas.find(s => s.n === g.seq); o.star = s ? { ...__v2s(s.fx * W, s.fy * H) } : null; o.R = g.estR || 34; }
      return o; }); },
    async act(p, st, T, check, note) {
      if (st.busy) { if (st.fin) await T.end(); return; }
      const vw = p.viewportSize().width;
      if (st.phase === 1) { const h = st.hay[0]; if (!this.down) { this.down = 1; await T.start(st.m.x, st.m.y); }
        if (h) { if (h.x < 0 || h.x > vw) note('Fase 1: palhinha caindo fora da tela'); await T.move(Math.max(2, Math.min(vw - 2, h.x)), st.m.y); } return; }
      this.down = 0;
      if (st.phase === 2) { const b = st.bush.find(b => !b.open); if (!b) return; await check(2, { x: b.x, y: b.y, r: st.R * b.s }, 'arbusto'); await T.tap(b.x, b.y); await sleep(350); return; }
      if (st.phase === 3 && st.star) { await check(3, { x: st.star.x, y: st.star.y, r: st.R * st.star.s }, 'estrela'); await T.tap(st.star.x, st.star.y); await sleep(300); }
    } },
  jonas: {
    async state(p) { return p.evaluate(() => { const g = GS, L = JPH[g.phase - 1]; const o = { phase: g.phase, kind: L.kind, busy: g.banner > 1.2 || g.done, fin: g.done, shoot: g.banner <= 0, y: g.y, x: g.x, chao: g.chao };
      if (L.kind === 'nado') { const ahead = g.objs.filter(q => q.x > g.x + 20 && q.x < g.x + 500); const bub = ahead.filter(q => q.k === 'bub' && !q.got)[0]; const jel = ahead.filter(q => q.k === 'jelly' && q.x < g.x + 220).map(q => q.y + Math.sin(G * 1.4 + q.ph) * q.amp); o.ty = bub ? bub.y : -200; o.jel = jel; o.me = __w2s(g.x, g.y); }
      if (L.kind === 'luz') { o.luz = g.luzes.filter(l => !l.ok).map(l => ({ ...__v2s(l.x, l.y), r: l.r })); }
      if (L.kind === 'caminho') { o.obst = g.objs.filter(q => (q.k === 'pedra' || q.k === 'carangueijo') && !q.hit && q.x > g.x).map(q => q.x - g.x)[0]; o.me = __w2s(g.x, g.y - 60); }
      return o; }); },
    async act(p, st, T, check, note) { const vp = p.viewportSize();
      if (st.kind === 'nado') { if (st.fin) { await T.end(); this.h = 0; return; }
        if (st.me && (st.me.x < 0 || st.me.x > vp.width || st.me.y < 0 || st.me.y > vp.height)) note('Fase 1: Jonas saiu da tela (revisar a foto: pode ser só a câmera atrasada)');
        let ty = st.ty; for (const jy of st.jel) if (Math.abs(jy - ty) < 70) ty = jy > -180 ? jy - 110 : jy + 110;
        const want = st.y > ty + 8; if (want && !this.h) { this.h = 1; await T.start(vp.width / 2, vp.height / 2); } else if (!want && this.h) { this.h = 0; await T.end(); } return; }
      this.h = 0;
      if (st.kind === 'luz') { if (st.busy) return; const l = st.luz[0]; if (!l) return; await check(2, { x: l.x, y: l.y, r: Math.max(70, l.r * 2.2) * l.s }, 'luzinha'); await T.tap(l.x, l.y); await sleep(120); return; }
      if (st.kind === 'caminho') { if (st.fin) return; if (st.me && (st.me.x < 0 || st.me.x > vp.width)) note('Fase 3: Jonas saiu da tela (revisar a foto: pode ser só a câmera atrasada ou a saída de cena)');
        if (st.chao && st.obst != null && st.obst < 95 && st.obst > 40) await T.tap(vp.width / 2, vp.height / 2); }
    } },
  tempestade: {
    async state(p) { return p.evaluate(() => { const g = GS; const o = { phase: g.phase, busy: g.banner > 1.6 || g.finished, fin: g.finished, shoot: g.banner <= 0 };
      o.pud = g.puddles.filter(q => !q.dead).map(q => { const w = puddleWorld(q); return __w2s(w.x, w.y); });
      o.wav = g.waves.filter(w => w.state === 'up').map(w => ({ ...__w2s(w.x, 60 - w.h * .8), R: Math.max(60, w.h * .5), wx: w.x }));
      return o; }); },
    async act(p, st, T, check, note) { if (st.busy) return; const vp = p.viewportSize();
      const vis = st.wav.filter(w => w.x > 10 && w.x < vp.width - 10).sort((a, b) => Math.abs(a.wx) - Math.abs(b.wx));
      if (st.wav.length && !vis.length) note(`Fase ${st.phase}: onda chegando fora da tela`);
      const w = vis[0]; if (w) { await check(st.phase, { x: w.x, y: w.y, r: w.R * w.s }, 'onda'); await T.swipe(w.x, w.y - 60, w.x, w.y + 60); return; }
      const q = st.pud[0]; if (q) { await check(st.phase, { x: q.x, y: q.y, r: 62 * q.s }, 'poça'); await T.tap(q.x, q.y); await sleep(100); }
    } },
};

// ---------- ovelha / paes / zaqueu: uma função por fase (teste-jogos-ovelha-paes-zaqueu.js)
async function esperaFase(p, f) { for (let i = 0; i < 80 && await p.evaluate(f => GS.phase !== f, f); i++) await sleep(100); for (let i = 0; i < 60 && await p.evaluate(() => GS.banner > 1.4); i++) await sleep(100); await sleep(400); }
function roboFases(F) {
  return async J => { const { p } = J;
    for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); const ok = await F[f](J); if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
    return true; };
}
const FASES = {
  ovelha: {
    1: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 60000) { const r = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished, o: GS.ovs.filter(o => !o.ok).map(o => __w2c(o.x, -30)) }));
        if (r.ph !== 1 || r.fin) return true; const a = r.o.find(q => J.dentro(q, 10)); if (a) { J.alvo(1, 'ovelhinha', { ...a, r: null }); await T.tap(a.x, a.y); } await sleep(120); } return false; },
    2: async J => { const { p, T } = J; const r = await p.evaluate(() => { GS.escIdx = 4; esconderijos(); /* pior caso: o esconderijo mais à direita */ const t = __w2c(GS.esconde, -30); const todos = GS.lugares.map(([x]) => __w2c(x, -30)); return { t, todos }; });
        r.todos.forEach(q => J.alvo(2, 'esconderijo', { ...q, r: null }));
        await T.drag([{ x: J.vw / 2, y: J.vh / 2 }, r.t], 1300); await sleep(300); return await p.evaluate(() => GS.finished || GS.phase !== 2); },
    3: async J => { const { p, T } = J; const rotas = [[[.12, .5], [.25, .5], [.36, .5], [.46, .38], [.6, .36], [.66, .46], [.84, .5]], [[.12, .5], [.22, .18], [.5, .12], [.6, .36], [.84, .5]], [[.12, .5], [.22, .86], [.55, .9], [.6, .64], [.84, .5]]];
        for (const ro of rotas) { const pts = await p.evaluate(ro => ro.map(([a, b]) => __v2c(a * W, b * H)), ro); await T.drag(pts); await sleep(400); if (await p.evaluate(() => GS.walkT >= 0 || GS.finished)) return true; await sleep(600); } return false; } },
  paes: {
    1: async J => { const { p, T } = J; const todos = await p.evaluate(() => GS.itens.map(i => ({ k: i.k, ...__w2c(i.x, i.y - 12) })));
        todos.forEach(q => J.alvo(1, q.k === 'pao' || q.k === 'peixe' ? q.k : 'item', { ...q, r: null }));
        for (const q of todos.filter(i => i.k === 'pao' || i.k === 'peixe')) { if (await p.evaluate(() => GS.finished)) break; await T.tap(q.x, q.y); await sleep(200); } await sleep(200); return await p.evaluate(() => GS.finished); },
    2: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 60000) { const r = await p.evaluate(() => { if (GS.phase !== 2 || GS.finished) return null; const z = ZOOM * cam.z * PZ(), gr = GS.grupos[GS.fome]; if (!GS.pao || GS.pao.voa) return { wait: 1 }; return { a: __v2c(GS.pao.x, GS.pao.y), b: __w2c(gr.fx * W / z, -60) }; });
        if (!r) return true; if (r.wait) { await sleep(150); continue; } J.alvo(2, 'pão', { ...r.a, r: null }); J.alvo(2, 'grupo com fome', { ...r.b, r: null }); await T.drag([r.a, r.b]); await sleep(700); } return false; },
    3: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 90000) { const r = await p.evaluate(() => { if (GS.phase !== 3 || GS.finished) return null; return GS.migalhas.filter(m => !m.ok).map(m => __v2c(m.x, m.y)).sort((a, b) => a.x - b.x); });
        if (!r) return true; r.forEach(q => J.alvo(3, 'migalha', { ...q, r: null })); if (r.length) await T.drag(r.slice(0, 8)); await sleep(300); } return false; } },
  zaqueu: {
    1: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 40000) { const r = await p.evaluate(() => { if (GS.phase !== 1 || GS.finished) return null; const B = botoes(); return __v2c(B[GS.lado][0], B[GS.lado][1]); }); if (!r) return true; J.alvo(1, 'galho', { ...r, r: null }); await T.tap(r.x, r.y); await sleep(160); } return false; },
    2: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 60000) { const r = await p.evaluate(() => { if (GS.phase !== 2 || GS.finished) return null; if (GS.mostra >= 0 || GS.espera > 0) return { wait: 1 }; return GS.seq.slice(GS.entrada).map(i => __v2c(COISAS[i][2] * W, COISAS[i][3] * H)); });
        if (!r) return true; if (r.wait) { await sleep(150); continue; } for (const q of r) { J.alvo(2, 'coisa da sequência', { ...q, r: null }); await T.tap(q.x, q.y); await sleep(250); } await sleep(300); } return false; },
    3: async J => { const { p, T } = J; const t0 = Date.now(); while (Date.now() - t0 < 60000) { const r = await p.evaluate(() => { if (GS.phase !== 3 || GS.finished) return null; if (!GS.moeda) return { wait: 1 }; const z = ZOOM * cam.z * PZ(); const al = GS.pessoas.find(q => q.n < 4); return { a: __v2c(GS.moeda.x, GS.moeda.y), b: __w2c(al.fx * W / z, -70) }; });
        if (!r) return true; if (r.wait) { await sleep(150); continue; } J.alvo(3, 'moeda', { ...r.a, r: null }); J.alvo(3, 'pessoa', { ...r.b, r: null }); await T.drag([r.a, r.b]); await sleep(300); } return false; } },
};

// ---------- rute (teste-jogos-rute.js): o jogo expõe __alvos() com os alvos e o raio de toque
async function rute(J) {
  const { p, T } = J;
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    if (f === 1) { const t = await p.evaluate(() => { const g = GS; const tf = g.tufos.find(t => !g.espigas.some(e => !e.ok && Math.hypot(e.fx * W - t.fx * W, e.fy * H - t.fy * H) < 140)); return tf ? __v2c(tf.fx * W, tf.fy * H - 20 * U()) : null; }); if (t) await T.tap(t.x, t.y); }
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, 'espiga', { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, 'alvo de arrastar', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (f === 1) { if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); } else await sleep(250); }
      else { if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250); }
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- pesca: o jogo expõe __alvos(). Fase 1: arrasta a rede do barco até a água (3 vezes);
// fase 2: toca nos peixes que boiam; fase 3: arrasta os 10 peixes para os barcos.
async function pesca(J) {
  const { p, T } = J; const NOME = ['rede', 'peixe', 'peixe da rede'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- criacao (cnd-teste-criacao.js): arrasta cada criação para o lugar certo
async function criacao(J) {
  const { p, T } = J; let ok = true;
  for (let ph = 1; ph <= 3; ph++) {
    await p.waitForFunction(n => GS.phase === n && GS.stage === 'play' && GS.cur, ph, { timeout: 15000 }).catch(() => {});
    await sleep(400); await J.foto('fase' + ph);
    for (let guard = 0; guard < 20; guard++) {
      const st = await p.evaluate(`(()=>{ const v=${V2C}; if(GS.stage!=='play'||!GS.cur) return null; const b=bands(); const z=ITEM_ZONE[GS.cur];
        const vis0=(0-(cv.width-W*K)/2)/K, vis1=vis0+innerWidth*(cv.width/innerWidth)/K; const mid=(vis0+vis1)/2;
        let tx= z==='dia'? (vis0+W/2)/2 : z==='noite'? (W/2+vis1)/2 : mid+ (z==='mar'?-60:80);
        let ty= z==='mar'? (b.land+H)/2 : z==='terra'? (b.sky+b.land)/2 : (z==='ceu'||z==='dia'||z==='noite')? b.sky*.55 : 0;
        if(z==='mar' && GS.phase===1) ty=b.land+90;
        return {it:GS.cur,z, from:v(GS.px,GS.py), to:v(tx,ty), placed:GS.placed.length}; })()`);
      if (!st) break;
      J.alvo(ph, 'criação para arrastar (' + st.it + ')', { ...st.from, r: null }); J.alvo(ph, 'lugar de soltar (' + st.z + ')', { ...st.to, r: null });
      await T.drag([st.from, st.to], 0, 8);
      await sleep(250);
      const after = await p.evaluate(() => GS.placed.length);
      if (after !== st.placed + 1) { J.nota(`Fase ${ph}: ${st.it} não foi colocado em ${st.z}`, 'amarelo'); ok = false; }
    }
  }
  await p.waitForFunction(() => !document.getElementById('gwin').hidden, null, { timeout: 12000 }).catch(() => {});
  return ok || await p.evaluate(() => !document.getElementById('gwin').hidden);
}

// ---------- davi (cnd-teste-davi.js): 5 pedras lisinhas e depois a funda (segurar e soltar na hora certa)
async function davi(J) {
  const { p, T } = J;
  const W2C = `(wx,wy)=>{ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2, z=ZOOM*cam.z*PZ(); const lx=(wx-cam.x)*z+W/2, ly=(wy-cam.y)*z+H*CY; return {x:(lx*K+offX)/dpr, y:ly*K/dpr, r:55*z*K/dpr, vr:15*z*K/dpr}; }`;
  await sleep(2500); await J.foto('pedras');
  const stones = await p.evaluate(`(()=>{ const v=${W2C}; return BROOK_STONES.map(([x,y,s],i)=>({i,s,...v(x,y)})); })()`);
  for (const s of stones.filter(q => q.s)) { J.alvo(1, 'pedra lisinha', { x: s.x, y: s.y, r: s.r }); if (!J.dentro(s, 4)) continue; await T.tap(s.x, s.y); await sleep(200); }
  const np = await p.evaluate(() => GS.nPicked); if (np < 5) { J.nota('Só pegou ' + np + ' de 5 pedras', 'vermelho'); return false; }
  for (let ph = 1; ph <= 3; ph++) {
    const comecou = await p.waitForFunction(n => GS.stage === 'sling' && GS.phase === n && GS.busy <= 0 && !GS.stone, ph, { timeout: 15000 }).then(() => true).catch(() => false);
    if (!comecou) { J.nota('Fase ' + ph + ' da funda não começou', 'vermelho'); return false; }
    await J.foto('funda' + ph);
    let tries = 0;
    while (tries < 8) { if (await p.evaluate(n => GS.phase !== n || GS.hit, ph)) break;
      if (!await p.evaluate(() => GS.stage === 'sling' && !GS.stone && !GS.hit && GS.busy <= 0)) { await sleep(150); continue; }
      tries++; const X = J.vw / 2, Y = J.vh * .45; await T.start(X, Y); const t0 = Date.now();
      while (Date.now() - t0 < 6000) { const s = await p.evaluate(() => { const [lo, hi] = zone(); return { pw: GS.power, lo, hi, hold: GS.hold, ht: GS.holdT }; });
        if (!s.hold) { J.nota('Fase ' + ph + ': segurar a funda não pegou', 'amarelo'); break; }
        if (s.ht > .5 && s.pw > s.lo + .06 && s.pw < s.hi - .06) break; await sleep(10); }
      await T.end(); await sleep(1600); }
  }
  await p.waitForFunction(() => !document.getElementById('gwin').hidden, null, { timeout: 15000 }).catch(() => {});
  return p.evaluate(() => !document.getElementById('gwin').hidden);
}

// ---------- noe (cnd-teste-noe.js): ◀ ▶ PULAR com vários dedos ao mesmo tempo + tocar nos animais
async function noe(J) {
  const { p, cdp } = J; const toque = !!cdp;
  const W2C = `(wx,wy)=>{ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2, z=ZOOM*cam.z; const lx=(wx-cam.x)*z+W/2, ly=(wy-cam.y)*z+H*CY; return {x:(lx*K+offX)/dpr, y:ly*K/dpr}; }`;
  await sleep(600);
  const pads = await p.evaluate(() => Object.fromEntries(['gL', 'gR', 'gJ'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return [id, { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height }]; })));
  for (const [k, q] of Object.entries(pads)) J.alvo(0, 'botão ' + ({ gL: '◀', gR: '▶', gJ: 'PULAR' })[k], { x: q.x, y: q.y, r: Math.min(q.w, q.h) / 2 });
  const hold = {};
  const sendT = async (type, only) => { const pts = type === 'touchEnd' ? [{ x: only.x, y: only.y, id: only.id }] : Object.entries(hold).map(([k, v]) => ({ x: v.x, y: v.y, id: +k })); await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts }); };
  const press = async (k, on) => { if (toque) { const id = { gL: 1, gR: 2, gJ: 3 }[k]; if (on) { if (hold[id]) return; hold[id] = pads[k]; await sendT('touchStart'); } else { if (!hold[id]) return; const q = { ...hold[id], id }; delete hold[id]; await sendT('touchEnd', q); } }
    else { const key = { gL: 'ArrowLeft', gR: 'ArrowRight', gJ: 'Space' }[k]; if (on) await p.keyboard.down(key); else await p.keyboard.up(key); } };
  const tap = async (x, y) => { if (toque) { hold[9] = { x, y }; await sendT('touchStart'); delete hold[9]; await sendT('touchEnd', { x, y, id: 9 }); } else await p.mouse.click(x, y); };
  let t0 = Date.now(), lastX = 0, lastProg = Date.now(), phase = 1, jumpUntil = 0; const fora = new Set(), fotos = new Set(); let ok = true;
  while (Date.now() - t0 < 200000) {
    const s = await p.evaluate(`(()=>{ const v=${W2C}; const g=GS; return {ph:g.phase, won:g.won, x:g.p.x, y:g.p.y, gr:g.p.ground, END:GW.END, gaps:GW.GAPS,
      an:g.animals.filter(a=>!a.follow).map(a=>({id:a.id,x:a.x,y:a.y,s:v(a.x,a.y-30)})), me:v(g.p.x,g.p.y-60), iw:innerWidth, ih:innerHeight, gwin:!document.getElementById('gwin').hidden}; })()`);
    if (s.gwin) break;
    if (s.ph !== phase) { phase = s.ph; lastProg = Date.now(); }
    if (!fotos.has(s.ph)) { fotos.add(s.ph); await J.foto('fase' + s.ph); }
    if (s.y < 60 && (s.me.x < 0 || s.me.x > s.iw || s.me.y < 0 || s.me.y > s.ih) && !fora.has('noe' + s.ph)) { fora.add('noe' + s.ph); J.nota(`Fase ${s.ph}: Noé saiu da tela (revisar: pode ser só a câmera atrasada)`, 'amarelo'); }
    for (const a of s.an) { if (Math.abs(a.x - s.x) < 300) { const vis = a.s.x > 10 && a.s.x < s.iw - 10 && a.s.y > 10 && a.s.y < s.ih - 10;
        if (!vis) { if (!fora.has(s.ph + ':' + a.id)) { fora.add(s.ph + ':' + a.id); J.nota(`Fase ${s.ph}: animal ${a.id} perto, mas fora da tela`, 'vermelho'); } continue; }
        await tap(a.s.x, a.s.y); } }
    if (s.won) { await press('gR', false); await press('gJ', false); await sleep(200); continue; }
    const behind = s.an.filter(a => a.x < s.x - 60); const goLeft = behind.length > 0 && s.x > s.END - 480;
    await press(goLeft ? 'gR' : 'gL', false); await press(goLeft ? 'gL' : 'gR', true);
    const now = Date.now();
    if (now >= jumpUntil) { await press('gJ', false); const dir = goLeft ? -1 : 1; const gap = s.gaps.find(([a, b]) => dir > 0 ? (a - s.x > 0 && a - s.x < 85) : (s.x - b > 0 && s.x - b < 85));
      if (gap && s.gr) { await press('gJ', true); jumpUntil = now + 420; } }
    if (Math.abs(s.x - lastX) > 5 || s.won) { lastX = s.x; lastProg = now; } else if (now - lastProg > 8000) { J.nota(`Fase ${s.ph}: Noé travou (x=${Math.round(s.x)})`, 'vermelho'); ok = false; break; }
    await sleep(25);
  }
  for (const k of ['gL', 'gR', 'gJ']) await press(k, false);
  await sleep(500);
  return ok && await p.evaluate(() => !document.getElementById('gwin').hidden);
}

// ---------- filho: o jogo expõe __alvos() (igual à Rute). Fase 1: toca em cada porquinho solto;
// fase 2: arrasta o filho pelo caminho, de curva em curva, até a casa; fase 3: arrasta roupa, anel, sandálias e comida.
async function filho(J) {
  const { p, T } = J; const NOME = ['porquinho', 'filho', 'item da festa'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- ester: o jogo expõe __alvos() (igual à Rute). Fase 1: arrasta coroa, manto e colar até Ester;
// fase 2: toca nas portas na ordem das cores (depois que elas acendem); fase 3: jogo da memória (toca os pares).
async function ester(J) {
  const { p, T } = J; const NOME = ['roupa de rainha', 'porta', 'carta'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- moises: o jogo expõe __alvos() (igual à Rute). Fase 1: arrasta o povo até o oásis onde a nuvem parou;
// fase 2: desliza o dedo de cima para baixo no meio do mar (3 vezes); fase 3: toca em cada pessoa/bichinho que espera na margem.
async function moises(J) {
  const { p, T } = J; const NOME = ['povo', 'mar (deslizar)', 'quem espera na margem'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- samaritano: o jogo expõe __alvos() (igual à Rute). Fase 1: arrasta a água/pano/curativo até cada dodói;
// fase 2: toca para o burrinho pular quando chega a pedrinha (se ninguém toca, ele espera); fase 3: toca nos 4 itens do quarto e nas 2 moedas.
async function samaritano(J) {
  const { p, T } = J; const NOME = ['água/pano/curativo', 'burrinho', 'quarto e moedas'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- jogos que expõem __alvos() = { tap:[[x,y]], drag:[[[x,y],[x,y]]], r } na tela virtual: toca o 1º alvo ou faz o 1º arrasto
function roboAlvos(NOME) {
  return async J => { const { p, T } = J;
    await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
    for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
      while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
        const a = await p.evaluate(() => __alvosC());
        for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
        if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
        else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
        await sleep(180); }
      if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
    return true; };
}

// ---------- jose: o jogo expõe __alvos(). Fase 1: toca numa cor e depois nas faixas da túnica;
// fase 2: arrasta os feixes de trigo para o celeiro; fase 3: toca nos 11 irmãos escondidos no mercado.
async function jose(J) {
  const { p, T } = J; const NOME = ['cor / faixa da túnica', 'feixe de trigo', 'irmão escondido'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- jerico: o jogo expõe __alvos(). Fase 1: arrasta o povo em volta da cidade (7 voltas);
// fase 2: toca na trombeta que brilha (7); fase 3: toca no botão do grito até a barra encher.
async function jerico(J) {
  const { p, T } = J; const NOME = ['povo', 'trombeta', 'botão do grito'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 90000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

// ---------- samuel: o jogo expõe __alvos() (igual à Rute). Fase 1: toca os pontinhos da túnica na ordem;
// fase 2: arrasta o jarro de azeite até cada lamparina; fase 3: toca no Samuel quando Deus chama e no botão "Fala, Senhor!".
async function samuel(J) {
  const { p, T } = J; const NOME = ['pontinho', 'lamparina', 'Samuel'];
  await p.evaluate(() => { window.__alvosC = () => { const a = __alvos(), k = innerHeight / 720; return { tap: (a.tap || []).map(([x, y]) => __v2c(x, y)), drag: (a.drag || []).map(([p, q]) => [__v2c(p[0], p[1]), __v2c(q[0], q[1])]), rCss: a.r * k }; }; });
  for (let f = 1; f <= 3; f++) { await esperaFase(p, f); await J.foto('fase' + f); let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 120000) { const st = await p.evaluate(() => ({ ph: GS.phase, fin: GS.finished })); if (st.ph !== f || st.fin) { ok = true; break; }
      const a = await p.evaluate(() => __alvosC());
      for (const q of a.tap) J.alvo(f, NOME[f - 1], { ...q, r: a.rCss }); for (const [q, r] of a.drag) { J.alvo(f, NOME[f - 1] + ' (arrastar)', { ...q, r: a.rCss }); J.alvo(f, 'destino', { ...r, r: null }); }
      if (a.tap.length) { const q = a.tap[0]; await T.tap(q.x, q.y); }
      else if (a.drag.length) { const [q, r] = a.drag[0]; await T.drag([q, r], 0, 14); } else await sleep(250);
      await sleep(180); }
    if (!ok) { J.nota('A fase ' + f + ' não terminou', 'vermelho'); return false; } }
  return true;
}

const ROBOS = {
  criacao, noe, davi, rute, pesca, filho, ester, moises, samaritano, jose, jerico, samuel,
  criancas: roboAlvos(['criança escondida', 'criancinha', 'botão do rostinho']),
  rocha: roboAlvos(['terra (esfregar)', 'peça da casa', 'nuvem / vento']),
  natal: roboLaco(AB.natal), jonas: roboLaco(AB.jonas), tempestade: roboLaco(AB.tempestade),
  ovelha: roboFases(FASES.ovelha), paes: roboFases(FASES.paes), zaqueu: roboFases(FASES.zaqueu),
};
module.exports = { ROBOS, AJUDA };
