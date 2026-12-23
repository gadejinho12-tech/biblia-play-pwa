//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  crianca:{ robe:['#7fb4e0','#4a80b0'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', kid:true, s:.6 },
  menina:{ robe:['#ffb0c0','#e07890'], sash:'#f2c24a', skin:['#f0c39a','#d69b6c'], hair:'#4a3320', longhair:true, kid:true, s:.58 },
  kid3:{ robe:['#9ccf7a','#5f9a4c'], sash:'#c0503a', skin:['#a8704a','#7a4a2e'], hair:'#1a120c', curly:true, kid:true, s:.55 },
  kid4:{ robe:['#ffcf6a','#d9a441'], sash:'#7a5aa8', skin:['#d09a6a','#a8704a'], hair:'#241b14', puffs:true, kid:true, s:.53 },
  mae:{ robe:['#d98aa0','#a85a72'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f4e6c8', s:.92 },
  povo1:{ robe:['#c9b48a','#9a845a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', s:.92 },
  povo2:{ robe:['#7fc4c0','#3f8a86'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', scarf:'#e8d4a8', s:.88 },
  povo3:{ robe:['#c8a0d8','#8a5aa8'], sash:'#c98a3a', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', cap:'#e8d4a8', s:.9 },
  povo4:{ robe:['#e8a070','#b0683e'], sash:'#5a3a22', skin:['#d8a07a','#b07850'], hair:'#e8e4dc', beard:true, beardC:'#e8e4dc', s:.9 },
  prudente:{ robe:['#6f9ac8','#3e6a98'], sash:'#c98a3a', skin:['#e2ab7c','#c48a5a'], hair:'#4a3320', beard:true, beardC:'#4a3320', cap:'#c8a070', s:1 },
  apressado:{ robe:['#f2a65a','#c0703a'], sash:'#5a3a22', skin:['#e8b48a','#c98f62'], hair:'#2a1e14', curly:true, s:.97 },
  esposa:{ robe:['#9ccf7a','#5f9a4c'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f4e6c8', s:.9 },
  filho:{ robe:['#ffcf6a','#d9a441'], sash:'#c0503a', skin:['#e2ab7c','#c48a5a'], hair:'#4a3320', kid:true, s:.58 },
//@@SCENES
/* ===== A casa na rocha: cenário ===== */
// largura que aparece de verdade na tela (no celular em pé a tela corta os lados)
const VWV=()=>Math.min(W,720*innerWidth/innerHeight);
const X0=()=>(W-VWV())/2;
// câmera: afasta só o necessário para caber hw unidades de cada lado
const zc=(z,hw)=>Math.min(z,(VWV()/2-14)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520;
// celular deitado: a legenda fica no alto da tela, então a cena desce e afasta um pouco
const CYX=()=>deitado()? .15 : 0, ZX=()=>deitado()? .84 : 1;
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n,sp){ sp=sp||26; for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*sp,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
function gotinha(x,y,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#8fd0f4'; ctx.beginPath(); ctx.moveTo(x,y-8); ctx.quadraticCurveTo(x+6,y,x,y+4); ctx.quadraticCurveTo(x-6,y,x,y-8); ctx.fill(); ctx.restore(); }
function oliveira(x,y,s,sw){ sw=sw||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#7a5a3a'; ctx.fillRect(-5,-40,10,40); shade(-14+sw,-48,22,16,'#93a86a','#6a7f48'); shade(14+sw,-50,22,16,'#93a86a','#6a7f48'); shade(sw*1.3,-62,22,16,'#a2b878','#71864e'); ctx.restore(); }
function florzinhas(x0,x1,y0,y1,n){ for(let i=0;i<n;i++){ const fx=x0+((i*131.7)%(x1-x0)), y=y0+((i*37.7)%(y1-y0)); ell(fx,y,3.4,3.4,['#ff8fb0','#ffd84a','#ffffff','#b48ad8'][i%4]); ell(fx,y,1.3,1.3,'#f2c24a'); } }
function somChuva(a){ if(AC && typeof rainSound==='function') rainSound(a); }
// pedra grande para Jesus sentar
function pedraBanco(x,y,s){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,70,.3); shade(0,-20,62,24,'#c8b8a4','#968470'); ell(-20,-32,20,6,'rgba(255,255,255,.22)'); ctx.restore(); }

/* ----- o monte: Jesus ensina, com o mar da Galileia lá embaixo ----- */
function fundoMonte(k){ k=k==null?1:k; // k: 1 = dia, 0 = fim de tarde
  layer(0,()=>{ sky(mix('#f4a878','#7cc6ec',k),mix('#fbd0a0','#cfeaf4',k),mix('#fff0c8','#fbe7c4',k)); sunDisk2(k<.5? -380 : 380, k<.5? -120 : -270, 36); for(let i=0;i<4;i++) cloud(((i*400+G*7)%1600)-800,-290+(i%2)*40,.9,'#ffffff',mix('#f0c8b0','#dfe6ee',k),.85); });
  layer(.15,()=>{ ridge(-60,80,.004,2,mix('#c8a8a0','#a8b8c8',k),mix('#d8b8a8','#c0ccd8',k),3000); });
  layer(.25,()=>{ ctx.fillStyle=vgrad(-50,30,[[0,mix('#e0a888','#8cc4e4',k)],[1,mix('#c89078','#5a9ccc',k)]]); ctx.fillRect(-3000,-52,6000,120); // o mar da Galileia
    ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2; for(let i=0;i<14;i++){ const x=((i*230+G*6)%2400)-1200, y=-38+(i%4)*14; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+40,y); ctx.stroke(); }
    // barquinho de pescador ao longe
    const bx=((G*4)%1600)-800; ctx.fillStyle='#8a5a34'; ctx.beginPath(); ctx.moveTo(bx-16,-30); ctx.lineTo(bx+16,-30); ctx.lineTo(bx+10,-22); ctx.lineTo(bx-10,-22); ctx.closePath(); ctx.fill(); ctx.fillStyle='#f4efe2'; ctx.beginPath(); ctx.moveTo(bx,-31); ctx.lineTo(bx,-50); ctx.lineTo(bx+12,-31); ctx.closePath(); ctx.fill(); });
  layer(.5,()=>{ ridge(30,70,.007,4,mix('#b8b070','#9ec46a',k),mix('#c8c080','#b4d47c',k),3000); for(const ox of [-820,-520,-260,300,560,860]) oliveira(ox,24,1.1); });
}
function chao(){ ground('#a8cc6a','#78a04a'); florzinhas(-900,900,10,150,46); }
// Jesus sentado na pedra
const JY=-40;
function jesusSentado(x,y,pose){ pedraBanco(x,y+8,1.2); person('jesus',x,y+JY,{pose:pose||'open',dir:1,sentado:true}); }
// o povo sentado na grama, em volta de Jesus (k: 0..1 quem estava chegando já sentou)
const POVO=[['povo1',-190,26,1],['mae',-268,44,1],['kid3',-130,58,1],['povo3',190,24,-1],['povo2',262,46,-1],['menina',132,60,-1],['povo4',340,30,-1],['kid4',-330,64,1],['povo2',-360,-26,1],['povo1',420,-22,-1],['kid3',300,-34,-1],['povo3',-250,-36,1],['povo4',-470,10,1],['mae',500,8,-1]];
function povo(o){ o=o||{}; const ord=POVO.map((p,i)=>i).sort((a,b)=>POVO[a][2]-POVO[b][2]);
  for(const i of ord){ const [id,x,y,dir]=POVO[i]; let px=x, pose='sit';
    if(o.chegando && i>=4 && i<8){ const k=ss(.3+(i-4)*.5,3.2+(i-4)*.5,o.t); px=lerp(x+dir*-360,x,k); if(k<1) pose='walk'; }
    person(id,px,y,{pose:pose,dir:dir,ph:i,wow:o.wow}); if(o.wow && i%2===0) brilhos(px,y-110,30,2,i); } }
function monte(o){ o=o||{}; fundoMonte(o.k);
  layer(1,()=>{ chao(); jesusSentado(0,0,o.jpose); povo(o); if(o.extra) o.extra(); }); }
// balão de pensamento: "a história que Jesus contou" (x,y centro; r raio; de onde sai: hx,hy)
function balao(x,y,r,hx,hy,k,desenho){ if(k<=0) return; ctx.save(); const s=ease(clamp(k,0,1));
  for(let i=0;i<3;i++){ const q=(i+1)/4, bx=lerp(hx,x-r*.2,q), by=lerp(hy,y+r*.8,q); ell(bx,by,(4+i*4)*s,(4+i*4)*s,'#fffdf6'); }
  ctx.translate(x,y); ctx.scale(s,s);
  const nuv=()=>{ ctx.beginPath(); for(let i=0;i<9;i++){ const a=i/9*Math.PI*2, cx=Math.cos(a)*r*.86, cy=Math.sin(a)*r*.7; ctx.moveTo(cx+r*.36,cy); ctx.arc(cx,cy,r*.36,0,7); } ctx.moveTo(r*.9,0); ctx.ellipse(0,0,r*.9,r*.72,0,0,7); };
  ctx.fillStyle='rgba(40,25,15,.18)'; ctx.save(); ctx.translate(4,6); nuv(); ctx.fill(); ctx.restore();
  ctx.fillStyle='#fffdf6'; nuv(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0,0,r*.92,r*.74,0,0,7); ctx.clip(); desenho(r); ctx.restore();
  ctx.strokeStyle='rgba(201,138,58,.55)'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(0,0,r*.92,r*.74,0,0,7); ctx.stroke();
  ctx.restore(); }
// cenário pequeno dentro do balão: céu, a rocha e a casa (tipo: 'rocha' | 'duas')
function miniHistoria(r,tipo){ ctx.fillStyle=vgrad(-r,r,[[0,'#8cd0f4'],[1,'#e8f6fb']]); ctx.fillRect(-r,-r,2*r,2*r); cloud(-r*.4,-r*.45,.32,'#ffffff','#e6eef4',.9);
  if(tipo==='rocha'){ ctx.fillStyle=vgrad(r*.2,r,[[0,'#b8bec6'],[1,'#7f8792']]); ctx.beginPath(); ctx.moveTo(-r,r); ctx.lineTo(-r,r*.48); ctx.quadraticCurveTo(-r*.4,r*.18,0,r*.22); ctx.quadraticCurveTo(r*.5,r*.18,r,r*.5); ctx.lineTo(r,r); ctx.closePath(); ctx.fill();
    casaObra(0,r*.24,r*.62,r*.5,'#ecd8b0',1,{s:r/170}); }
  else { const g=r*.06; ctx.fillStyle=vgrad(r*.2,r,[[0,'#b8bec6'],[1,'#7f8792']]); ctx.fillRect(-r,r*.3,r,r); ctx.fillStyle=vgrad(r*.2,r,[[0,'#f0d8a0'],[1,'#d8b878']]); ctx.fillRect(0,r*.3,r,r);
    casaObra(-r*.45,r*.3,r*.5,r*.42,'#ecd8b0',1,{s:r/200}); brilhos(-r*.45,-r*.05,r*.3,3);
    entulho(r*.45,r*.3,r*.5,'#f0dcae',1,r/200); ctx.strokeStyle='rgba(120,90,50,.35)'; ctx.lineWidth=g*.4; ctx.beginPath(); ctx.moveTo(0,-r); ctx.lineTo(0,r); ctx.stroke(); } }

/* ----- casas ----- */
// casa de pedra com teto reto (como as casas da Galileia). x,y: meio da base; prog: 0..1 (paredes subindo; teto no fim)
function casaObra(x,y,w,h,c,prog,o){ o=o||{}; const k=o.s||1; if(prog<=0) return; ctx.save(); ctx.translate(x,y); if(o.rot) ctx.rotate(o.rot);
  if(!o.semSombra) softShadow(0,3,w*.7,.22);
  const hp=h*Math.min(1,prog/.8); // paredes
  ctx.fillStyle=vgrad(-h,0,[[0,c],[1,mix(c,'#000000',.16)]]); ctx.fillRect(-w/2,-hp,w,hp);
  ctx.save(); ctx.beginPath(); ctx.rect(-w/2,-hp,w,hp); ctx.clip(); ctx.strokeStyle=rgba('#7a5a3a',.22); ctx.lineWidth=2*k; // pedras
  const bh=h/6, bw=w/5; for(let r=0;r<6;r++){ const yy=-(r+1)*bh; ctx.beginPath(); ctx.moveTo(-w/2,yy); ctx.lineTo(w/2,yy); ctx.stroke(); for(let i=0;i<6;i++){ const xx=-w/2+i*bw+(r%2? bw/2 : 0); ctx.beginPath(); ctx.moveTo(xx,yy); ctx.lineTo(xx,yy+bh); ctx.stroke(); } }
  ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(-w/2+6*k,-hp+8*k,10*k,Math.max(0,hp-16*k)); ctx.restore();
  const pronto=prog>=.95;
  if(pronto || o.portas){ // porta e janela
    const dx=-w*.2, dw=w*.11, dh=h*.42; ctx.fillStyle='#6a4a32'; ctx.beginPath(); ctx.moveTo(dx-dw,0); ctx.lineTo(dx-dw,-dh); ctx.arc(dx,-dh,dw,Math.PI,0); ctx.lineTo(dx+dw,0); ctx.closePath(); ctx.fill(); ctx.fillStyle='#8a6440'; ctx.fillRect(dx-dw*.78,-dh,dw*1.56,dh); ell(dx+dw*.45,-dh*.48,2.2*k,2.2*k,'#e8c870');
    const jx=w*.2, jy=-h*.6, jw=w*.13, jh=h*.17; ctx.fillStyle=o.luz? mix('#4a3424','#ffd27a',o.luz) : '#4a3424'; rr(jx-jw,jy-jh,jw*2,jh*2,6*k); ctx.fill();
    if(o.janela) { ctx.save(); rr(jx-jw,jy-jh,jw*2,jh*2,6*k); ctx.clip(); o.janela(jx,jy+jh,jw,jh); ctx.restore(); }
    ctx.strokeStyle='#c8a876'; ctx.lineWidth=4*k; rr(jx-jw,jy-jh,jw*2,jh*2,6*k); ctx.stroke(); }
  if(prog>.8){ const tk=ss(.8,1,prog); ctx.globalAlpha=tk; ctx.fillStyle=mix(c,'#000000',.26); ctx.fillRect(-w/2-8*k,-h-12*k,w+16*k,14*k); ctx.fillStyle=mix(c,'#ffffff',.12); ctx.fillRect(-w/2-8*k,-h-12*k,w+16*k,4*k);
    ctx.fillStyle=mix(c,'#000000',.12); ctx.fillRect(-w/2-4*k,-h-24*k,w+8*k,12*k); ctx.globalAlpha=1;
    if(o.vaso){ ctx.fillStyle='#c0704a'; rr(w*.3,-h-38*k,16*k,14*k,3); ctx.fill(); ell(w*.3+8*k,-h-42*k,10*k,7*k,'#6aa653'); ell(w*.3+4*k,-h-46*k,3*k,3*k,'#ff8fb0'); ell(w*.3+12*k,-h-45*k,3*k,3*k,'#ffd84a'); } }
  ctx.restore(); }
// a casa que caiu: um montinho de pedras e tábuas
function entulho(x,y,w,c,k,s){ s=s||1; if(k<=0) return; ctx.save(); ctx.translate(x,y); softShadow(0,3,w*.75,.25*k);
  const P=[[-.42,0,.24],[-.18,0,.26],[.08,0,.25],[.34,0,.24],[-.3,-.17,.24],[-.04,-.18,.26],[.22,-.17,.24],[-.16,-.34,.23],[.1,-.34,.24],[-.02,-.5,.22]];
  P.forEach(([px,py,pw],i)=>{ const q=ss(i*.05,.5+i*.05,k), bw=w*pw, bh=bw*.62; ctx.save(); ctx.translate(px*w*lerp(.6,1,q),py*w*.9*q-bh/2); ctx.rotate(((i*37)%9-4)*.06*q);
    ctx.fillStyle=vgrad(-bh/2,bh/2,[[0,mix(c,'#ffffff',.06)],[1,mix(c,'#000000',.18)]]); rr(-bw/2,-bh/2,bw,bh,5*s); ctx.fill(); ctx.strokeStyle=rgba('#7a5a3a',.3); ctx.lineWidth=1.6*s; rr(-bw/2,-bh/2,bw,bh,5*s); ctx.stroke(); ctx.restore(); });
  // tábuas do teto
  ctx.save(); ctx.globalAlpha=ss(.4,1,k); ctx.fillStyle='#9a6a40'; ctx.save(); ctx.translate(-w*.1,-w*.42); ctx.rotate(-.35); rr(-w*.32,-5*s,w*.64,10*s,3); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(w*.2,-w*.3); ctx.rotate(.5); rr(-w*.26,-5*s,w*.52,10*s,3); ctx.fill(); ctx.restore(); ctx.restore();
  ctx.restore(); }
// cabeça de alguém olhando pela janela (desenhado recortado na janela)
function naJanela(id,o){ o=o||{}; return (jx,jb,jw,jh)=>{ const C=CAST[id], kk=C.kid? 1.32 : 1, s=jh*(o.tam||.62)/(19*C.s*kk); person(id,jx+(o.dx||0)*jw,jb-jh*(o.desce||.85)+88*s*C.s,{pose:o.pose||'stand',dir:o.dir||1,s:s,ph:o.ph||0}); }; }
function familiaJanela(acena){ return (jx,jb,jw,jh)=>{ naJanela('prudente',{dx:-.5,pose:acena? 'wave' : 'stand',desce:1.05,tam:.46})(jx,jb,jw,jh); naJanela('esposa',{dx:.5,pose:acena? 'wave' : 'stand',dir:-1,ph:1,desce:1.0,tam:.44})(jx,jb,jw,jh); naJanela('filho',{dx:0,pose:acena? 'armsup' : 'stand',ph:2,desce:.62,tam:.4})(jx,jb,jw,jh); }; }

/* ----- o mundo da história que Jesus contou: um "corte" do chão, com a rocha embaixo de um lado e areia do outro ----- */
const HR=-230, HA=250, CW=180, CH2=150, RT=48; // casa da rocha, casa da areia, largura/altura das casas, onde começa a rocha
const rochaTopo=x=>RT+3*Math.sin(x*.07);
const borda=y=>10+14*Math.sin(y*.045);
function palmeira(x,y,s,dob){ s=s||1; dob=dob||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,40,.25);
  ctx.strokeStyle='#8a6440'; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(10+dob*30,-80,6+dob*70,-170); ctx.stroke();
  ctx.save(); ctx.translate(6+dob*70,-170); for(let i=0;i<6;i++){ const a=-Math.PI+i*Math.PI/5+dob*.5+Math.sin(G*(1.5+dob*6)+i)*(.05+dob*.12); ctx.save(); ctx.rotate(a); shade(46,8,50,11,'#6aa653','#3f7a34',.25); ctx.restore(); } ell(0,0,10,10,'#7a5a3a'); ctx.restore(); ctx.restore(); }
function arbusto(x,y,s,sw){ s=s||1; sw=sw||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,60,.22);
  for(const [cx,cy,r] of [[-30,-20,24],[30,-20,24],[-10,-36,28],[14,-38,28],[0,-18,30]]) shade(cx+sw,cy,r,r*.8,'#6aa653','#4a7a38');
  for(const [fx,fy] of [[-24,-38],[18,-52],[34,-28],[-4,-24]]){ ell(fx+sw,fy,3.5,3.5,'#ff8fb0'); ell(fx+sw,fy,1.4,1.4,'#ffd84a'); } ctx.restore(); }
// céu da história (tem: 0 = sol, 1 = chuva)
function ceuHistoria(tem){ layer(0,()=>{ sky(mix('#7cc6ec','#8a9cb4',tem),mix('#cfeaf4','#b4c2d0',tem),mix('#fbe7c4','#d8dce0',tem));
    if(tem<.9){ ctx.save(); ctx.globalAlpha=1-tem; sunDisk2(360,-280,34); ctx.restore(); }
    for(let i=0;i<5;i++) cloud(((i*360+G*(7+tem*30))%1800)-900,-300+(i%2)*46,.95+tem*.4,mix('#ffffff','#e4e8ee',tem),mix('#dfe6ee','#a8b2c2',tem),.88); });
  layer(.3,()=>{ ridge(-40,90,.004,3,mix('#a8c890','#8a9aa0',tem*.6),mix('#c0d8a8','#a0acb0',tem*.6),3000); });
  layer(.6,()=>{ ridge(-10,46,.009,6,mix('#98c070','#7a9478',tem*.5),mix('#b0d088','#90a888',tem*.5),3000); }); }
// o chão em corte. o: { cova: fundo (0..RT+), alicerce: 0..1, rio: 0..1 (enche), tem: 0..1 }
function chaoCorte(o){ o=o||{};
  // lado da rocha: terra em camadas e a rocha embaixo
  ctx.save(); ctx.beginPath(); ctx.moveTo(-2000,0); ctx.lineTo(borda(0),0); for(let y=0;y<=600;y+=20) ctx.lineTo(borda(y),y); ctx.lineTo(-2000,600); ctx.closePath(); ctx.clip();
  ctx.fillStyle=vgrad(0,24,[[0,'#b07c4c'],[1,'#9c6a40']]); ctx.fillRect(-2000,0,4000,26);
  ctx.fillStyle=vgrad(24,56,[[0,'#8a5a38'],[1,'#7a4e30']]); ctx.fillRect(-2000,24,4000,40);
  ctx.fillStyle='rgba(60,35,20,.22)'; for(let i=0;i<70;i++){ const x=-1000+((i*97)%1000), y=5+((i*31)%40); ell(x,y,2.2+(i%3),1.6+(i%2),'rgba(60,35,20,.22)'); }
  // a rocha
  ctx.beginPath(); ctx.moveTo(-2000,600); for(let x=-2000;x<=400;x+=20) ctx.lineTo(x,rochaTopo(x)); ctx.lineTo(400,600); ctx.closePath(); ctx.fillStyle=vgrad(RT-6,300,[[0,'#b4bac2'],[1,'#7a828c']]); ctx.fill();
  for(let i=0;i<40;i++){ const x=-1100+i*38+((i*17)%13), y=RT+30+((i*53)%170); shade(x,y,30+(i%3)*8,14+(i%2)*5,'#a8aeb6','#8a929c'); }
  for(let x=-1100;x<=400;x+=42){ const y=rochaTopo(x); shade(x,y+9,26,13,'#cdd2d8','#a0a8b2'); ell(x-8,y+4,9,3,'rgba(255,255,255,.4)'); }
  ctx.strokeStyle='rgba(60,66,76,.3)'; ctx.lineWidth=2; for(const [x,y] of [[-480,80],[-300,100],[-120,76],[-620,110],[-200,140]]){ ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+22,y+12); ctx.lineTo(x+16,y+30); ctx.stroke(); }
  // a cova que o homem prudente cavou
  if(o.cova>0){ const d=o.cova, x0=HR-CW/2, x1=HR+CW/2; ctx.fillStyle=vgrad(0,d,[[0,'#5e3d26'],[1,'#4a2e1c']]); ctx.fillRect(x0,0,x1-x0,Math.min(d,rochaTopo(HR)));
    ctx.fillStyle='rgba(0,0,0,.18)'; ctx.fillRect(x0,0,10,d); if(d>=RT-4){ ctx.fillStyle='#c4cad2'; ell(HR,rochaTopo(HR)+2,CW/2,6,'#c4cad2'); } }
  // o alicerce: pedras assentadas na rocha, de baixo para cima
  if(o.alicerce>0){ const x0=HR-CW/2-6, n=4, bh=RT/n; for(let r=0;r<n;r++){ const q=ss(r/n,(r+1)/n,o.alicerce); if(q<=0) continue; const y=RT-(r+1)*bh;
      for(let i=0;i<5;i++){ const bw=(CW+12)/4.5, x=x0+i*bw-(r%2? bw/2 : 0); if(x+bw<x0 || x>x0+CW+12) continue; const xa=Math.max(x0,x), xb=Math.min(x0+CW+12,x+bw-3);
        ctx.save(); ctx.globalAlpha=q; ctx.fillStyle=vgrad(y,y+bh,[[0,'#d8d0c0'],[1,'#a89e8c']]); rr(xa,y+1-(1-q)*20,xb-xa,bh-3,5); ctx.fill(); ctx.restore(); } } }
  ctx.restore();
  // lado da areia: areia até lá embaixo (nada de rocha)
  ctx.save(); ctx.beginPath(); ctx.moveTo(2000,0); ctx.lineTo(borda(0),0); for(let y=0;y<=600;y+=20) ctx.lineTo(borda(y),y); ctx.lineTo(2000,600); ctx.closePath(); ctx.clip();
  ctx.fillStyle=vgrad(0,300,[[0,'#f0d8a0'],[1,'#d4b070']]); ctx.fillRect(-2000,0,4000,600);
  for(let i=0;i<90;i++){ const x=((i*89)%900), y=8+((i*41)%240); ell(x,y,1.6+(i%3)*.6,1.4,i%4? 'rgba(160,120,60,.3)' : 'rgba(255,255,255,.45)'); }
  ctx.restore();
  // a linha do corte e o capim em cima
  ctx.fillStyle='#8cc05a'; ctx.beginPath(); ctx.moveTo(-2000,-5); for(let x=-2000;x<=borda(0);x+=40) ctx.lineTo(x,-5-Math.abs(Math.sin(x*.07))*4); ctx.lineTo(borda(0),5); ctx.lineTo(-2000,5); ctx.closePath(); ctx.fill();
  if(o.cova>0){ ctx.fillStyle='#5e3d26'; ctx.fillRect(HR-CW/2,-7,CW,12); }
  ctx.fillStyle='#f6e2b0'; ctx.fillRect(borda(0),-3,2000,6);
  ctx.strokeStyle='rgba(60,40,20,.25)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-2000,5); ctx.lineTo(2000,5); ctx.stroke();
  rio(o.rio||0,o.tem||0); }
// o rio, à direita. k: 0 = calmo (abaixo do chão), 1 = cheio (passa por cima da areia até a casa)
function rio(k,tem){ const wl=lerp(22,-24,ss(0,1,k)), fx=lerp(452,90,ss(.35,1,k)); ctx.save();
  ctx.beginPath(); if(wl<0){ ctx.moveTo(fx,wl); } else ctx.moveTo(452+wl*1.2,wl); ctx.lineTo(2000,wl); ctx.lineTo(2000,600); ctx.lineTo(596,600); ctx.lineTo(596,120); ctx.lineTo(452,0); if(wl<0) ctx.lineTo(fx,0); ctx.closePath();
  ctx.fillStyle=vgrad(wl,200,[[0,mix('#8ccfee','#86b4d4',tem)],[1,mix('#3f86c0','#4a7aa6',tem)]]); ctx.globalAlpha=.92; ctx.fill(); ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=3; ctx.beginPath(); const x0=wl<0? fx : 452+wl*1.2; for(let x=x0;x<=1400;x+=14){ const y=wl+Math.sin(x*.05+G*(2+tem*4))*(2+tem*3); x===x0? ctx.moveTo(x,y) : ctx.lineTo(x,y); } ctx.stroke();
  if(tem>0){ ctx.strokeStyle=rgba('#ffffff',.45*tem); ctx.lineWidth=2.5; for(let i=0;i<10;i++){ const x=x0+((i*97-G*120)%(1400-x0)+(1400-x0))%(1400-x0), y=wl+10+(i%4)*12; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x-14,y-6,x-28,y); ctx.stroke(); } }
  ctx.restore(); }
// chuva e vento por cima de tudo (na tela)
function vento(a){ if(a<=0) return; ctx.save(); ctx.strokeStyle=rgba('#ffffff',.55*a); ctx.lineWidth=3; ctx.lineCap='round';
  for(let i=0;i<7;i++){ const y=H*(.14+i*.1)+Math.sin(G+i)*10, x=((i*370+G*520)%(W+600))-300; ctx.beginPath(); ctx.moveTo(x,y); ctx.bezierCurveTo(x+60,y-14,x+110,y+12,x+170,y-4); ctx.stroke(); ctx.beginPath(); ctx.arc(x+178,y-14,10,Math.PI*.6,Math.PI*2.1); ctx.stroke(); }
  for(let i=0;i<8;i++){ const x=((i*290+G*430)%(W+200))-100, y=H*(.2+((i*.13)%.55))+Math.sin(G*3+i)*24; ctx.save(); ctx.translate(x,y); ctx.rotate(G*4+i); ell(0,0,7,3.5,i%2? '#7ab85a' : '#a8c870'); ctx.restore(); } ctx.restore(); }
// o "quadro" da história: a história que Jesus contou aparece como um desenho dentro do desenho
function quadro(){ const vw=VWV(), x0=X0(), m=Math.max(8,Math.min(22,vw*.025)), top=clamp(54*720/innerHeight,H*.075,H*.15); return { x:x0+m, y:top, w:vw-2*m, h:H-top-m, r:22 }; }
function historia(desenho){ if(window.__SQ){ desenho(); return; } const q=quadro(), c0={x:cam.x,y:cam.y,z:cam.z};
  // fora do quadro: o monte, mais escuro (Jesus está contando)
  cam.x=0; cam.y=-90; cam.z=zc(1.1,340); monte({}); cam.x=c0.x; cam.y=c0.y; cam.z=c0.z; ctx.fillStyle='rgba(40,25,15,.42)'; ctx.fillRect(0,0,W,H);
  ctx.save(); rr(q.x,q.y,q.w,q.h,q.r); ctx.clip(); desenho(); ctx.restore();
  ctx.save(); ctx.strokeStyle='#fbf3e3'; ctx.lineWidth=9; rr(q.x,q.y,q.w,q.h,q.r); ctx.stroke(); ctx.strokeStyle='rgba(217,164,65,.9)'; ctx.lineWidth=2.5; rr(q.x+8,q.y+8,q.w-16,q.h-16,q.r-6); ctx.stroke();
  const txt='📖 A história que Jesus contou', fs=Math.round(clamp(q.w/22,13,19)); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; const tw=ctx.measureText(txt).width+28;
  ctx.fillStyle='#fbf3e3'; rr(W/2-tw/2,q.y-fs*.9,tw,fs*1.8,fs*.9); ctx.fill(); ctx.strokeStyle='rgba(217,164,65,.9)'; ctx.lineWidth=2; rr(W/2-tw/2,q.y-fs*.9,tw,fs*1.8,fs*.9); ctx.stroke();
  ctx.fillStyle='#7a5a3a'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,W/2,q.y+1); ctx.restore(); }
// a história inteira: céu, chão em corte, casas, pessoas, chuva e vento
function mundo(o,pessoas){ o=o||{}; const tem=o.tem||0; ceuHistoria(tem);
  layer(1,()=>{ chaoCorte(o); const sw=Math.sin(G*(1+tem*5))*tem*6;
    oliveira(-520,2,1.5,sw); arbusto(-80,2,.9,sw*.5); palmeira(392,-2,1,tem*.55);
    if(o.casaR) casaObra(HR,0,CW,CH2,'#ecd8b0',o.casaR,{vaso:true,janela:o.janelaR,luz:o.luz});
    if(o.casaA && (o.queda||0)<1){ const q=o.queda||0; ctx.save(); ctx.globalAlpha=1-ss(.15,.6,q); casaObra(HA,0,CW,CH2,'#f0dcae',o.casaA,{rot:o.bal||0}); ctx.restore(); }
    if(o.queda>0){ entulho(HA,4,CW*1.35,'#f0dcae',o.queda); if(o.queda<1){ ctx.save(); ctx.globalAlpha=Math.sin(o.queda*Math.PI)*.8; for(let i=0;i<7;i++) shade(HA-120+i*40,-30-Math.sin(i)*20-o.queda*40,34,22,'#f6ead0','#e0cca4'); ctx.restore(); } }
    if(o.lente) ell(HA,8,95*o.lente,12*o.lente,'rgba(110,170,215,.85)');
    if(pessoas) pessoas(); });
  if(tem>0){ rain(tem,1+tem*1.5); vento(o.vento==null? tem : o.vento); }
  somChuva(tem); }

SC.monte = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; somChuva(0); const ep=W<700; setCam([0,ep? -140 : -120,zc(1.0,ep? 260 : 440)],[0,ep? -110 : -80,zc(1.15,ep? 220 : 380)],t/9);
  monte({chegando:true,t,jpose: t>3.5? 'open' : 'stand'}); };
SC.pede = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; somChuva(0); const ep=W<700; cam.x=lerp(cam.x,ep? -60 : -50,.05); cam.y=lerp(cam.y,-72,.05); cam.z=lerp(cam.z,zc(1.55,ep? 125 : 170),.05);
  monte({jpose:'stand', extra:()=>{ person('crianca',-92,30,{pose: TALK==='crianca'? 'armsup' : 'stand',dir:1}); }}); };
SC.conta = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.7; somChuva(0); const ep=W<700; const bd=deitado(); cam.x=lerp(cam.x,bd? 110 : 0,.05); cam.y=lerp(cam.y,bd? -80 : -116,.05); cam.z=lerp(cam.z,zc(1.18,ep? 190 : 260),.05);
  monte({jpose:'open', extra:()=>{ person('crianca',-92,30,{pose:'sit',dir:1}); balao(bd? 230 : 0,bd? -130 : -228,bd? 92 : 96,bd? 30 : 0,bd? -140 : -150,ss(.6,2,t),r=>miniHistoria(r,'rocha')); }}); };
SC.cava = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, d=lerp(0,RT,ss(.6,6.4,t)), achou=d>=RT-1;
  historia(()=>{ setCam([HR,ep? -100 : -44,zc(1.45,ep? 150 : 230)],[HR,ep? -90 : -34,zc(1.5,ep? 140 : 220)],t/8);
    mundo({cova:d},()=>{ // monte de terra crescendo e o homem cavando dentro da cova
      const m=d/RT; ctx.save(); ctx.beginPath(); ctx.rect(-2000,-600,4000,604); ctx.clip(); shade(HR-CW/2-70,2,70*m+6,40*m+3,'#a8744a','#7a4e30'); ctx.restore();
      for(let i=0;i<3 && !achou;i++){ const k=(G*1.6+i/3)%1; ell(lerp(HR-20,HR-CW/2-60,k),d-50-Math.sin(k*Math.PI)*70,4,4,'#8a5a38'); }
      person('prudente',HR+10,d,{pose: achou? 'armsup' : 'dig',dir:-1}); if(!achou) gotinha(HR+28,d-118,.5+.4*Math.sin(G*3));
      if(achou){ brilhos(HR,RT-6,70,5); } }); }); };
SC.rocha_casa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, al=ss(0,1.6,t), pr=ss(1.4,4.2,t);
  historia(()=>{ cam.x=lerp(cam.x,ep? HR+40 : HR+60,.05); cam.y=lerp(cam.y,ep? -110 : -60,.05); cam.z=lerp(cam.z,zc(1.35,ep? 160 : 250),.05);
    mundo({alicerce:al,casaR:pr},()=>{ person('prudente',HR+CW/2+50,4,{pose: pr<1? 'hammer' : 'point',dir:-1}); if(pr>=1) brilhos(HR,-80,90,4); }); }); };
SC.areia = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, pr=ss(.4,2.2,t);
  historia(()=>{ cam.x=lerp(cam.x,ep? HA-20 : HA+40,.05); cam.y=lerp(cam.y,ep? -110 : -60,.05); cam.z=lerp(cam.z,zc(1.35,ep? 160 : 250),.05);
    mundo({casaA:pr},()=>{ const fala=TALK==='apressado'; person('apressado',HA-CW/2-46,4,{pose: pr<1? 'hammer' : (fala? 'open' : 'point'),dir:1,ph:2}); }); }); };
SC.chuva = t=>{ LIGHT.dx=1; LIGHT.rim='#e8eef8'; LIGHT.rimA=.4; const ep=W<700, tem=ss(0,2.5,t);
  historia(()=>{ if(ep) setCam([HR+20,-115,zc(1.2,170)],[HA-10,-115,zc(1.2,170)],ss(1.5,7.5,t)); else setCam([0,-70,zc(1.1,500)],[10,-80,zc(1.2,470)],t/8);
    mundo({casaR:1,casaA:1,tem,rio:ss(1,7,t),janelaR:naJanela('prudente'),luz:.6,bal:Math.sin(G*9)*.012*ss(4,7,t)},()=>{ person('apressado',HA-CW/2-70,4,{pose:'carry',dir:1,ph:2}); }); }); };
SC.firme = t=>{ LIGHT.dx=1; LIGHT.rim='#e8eef8'; LIGHT.rimA=.45; const ep=W<700;
  historia(()=>{ cam.x=lerp(cam.x,HR,.05); cam.y=lerp(cam.y,ep? -110 : -42,.05); cam.z=lerp(cam.z,zc(1.2,ep? 135 : 210),.05);
    mundo({casaR:1,alicerce:1,tem:1,rio:1,luz:.7,janelaR:naJanela('prudente',{pose:'wave'})},()=>{
      for(let i=0;i<6;i++){ const k=(G*1.8+i/6)%1, x=HR-CW/2+10+i*(CW-20)/5; ctx.save(); ctx.globalAlpha=1-k; ell(x+k*10,-CH2-26-k*14,4+k*5,2,'rgba(220,236,250,.9)'); ctx.restore(); }
      ctx.save(); ctx.globalAlpha=.4+.3*Math.sin(G*3); ctx.strokeStyle='#fff6c8'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(HR-CW/2-10,RT+4); ctx.lineTo(HR+CW/2+10,RT+4); ctx.stroke(); ctx.restore(); brilhos(HR,RT-30,90,4); }); }); };
SC.cai = t=>{ LIGHT.dx=1; LIGHT.rim='#e8eef8'; LIGHT.rimA=.45; const ep=W<700, tf=Math.max(2.4,(REC_DUR.v10||6)*.4), q=ss(tf,tf+1.1,t), bal=Math.sin(G*10)*.06*ss(.4,tf,t)*(q>0? 0 : 1);
  historia(()=>{ cam.x=lerp(cam.x,ep? HA-40 : HA-30,.05); cam.y=lerp(cam.y,ep? -110 : -50,.05); cam.z=lerp(cam.z,zc(1.25,ep? 165 : 250),.05);
    mundo({casaR:1,casaA:1,tem:1,rio:1,queda:q,bal,lente:ss(0,tf,t)},()=>{ const vendo=q>0; person('apressado',HA-CW/2-80,4,{pose:'carry',dir:1,ph:2,wow:vendo&&q<1,sad:q>=1}); }); }); };
SC.ensina = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.7; somChuva(0); const ep=W<700; const bd=deitado(); cam.x=lerp(cam.x,bd? 110 : 0,.05); cam.y=lerp(cam.y,bd? -80 : -116,.05); cam.z=lerp(cam.z,zc(1.18,ep? 190 : 260),.05);
  monte({jpose:'open', extra:()=>{ person('crianca',-92,30,{pose:'sit',dir:1}); balao(bd? 230 : 0,bd? -130 : -228,bd? 92 : 96,bd? 30 : 0,bd? -140 : -150,ss(.3,1.6,t),r=>miniHistoria(r,'duas')); }}); };
SC.admirados = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.7; somChuva(0); const ep=W<700; setCam([0,ep? -120 : -90,zc(1.15,ep? 230 : 400)],[0,ep? -110 : -76,zc(1.3,ep? 200 : 340)],t/8);
  monte({jpose:'open',wow:true, extra:()=>{ person('crianca',-92,30,{pose:'armsup',dir:1,wow:true}); }}); };
SC.final = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.7; somChuva(0); const ep=W<700; setCam([0,ep? -120 : -90,zc(1.1,ep? 230 : 420)],[0,ep? -110 : -80,zc(1.25,ep? 200 : 360)],t/9);
  monte({k:.35,jpose:'bless', extra:()=>{ person('crianca',-80,24,{pose:'armsup',dir:1}); coracoes(0,-190,4); brilhos(0,-140,160,5); }}); };
// cenas para o kit de colorir (prototipos/bonus/cenas.txt): sem o quadro, sem chuva, câmera parada
SC.kit_cava = t=>{ LIGHT.dx=1; setCam([HR-50,-120,1.45],[HR-50,-120,1.45],1); mundo({cova:RT},()=>{ const m=1; shade(HR-CW/2-70,2,70*m+6,36*m+3,'#a8744a','#7a4e30'); person('prudente',HR+10,RT,{pose:'armsup',dir:-1}); }); };
SC.kit_firme = t=>{ LIGHT.dx=1; setCam([HR+40,-130,1.2],[HR+40,-130,1.2],1); mundo({casaR:1,alicerce:1,janelaR:familiaJanela(true)},()=>{ person('prudente',HR+CW/2+50,4,{pose:'wave',dir:-1}); }); };
//@@ROTEIRO
const CH=[ 'Jesus conta uma história', 'Dois construtores', 'A chuva chegou', 'Ouvir e fazer' ];
const N=(t)=>({who:'Narrador',text:t}), JES=t=>({who:'Jesus',text:t,talk:'jesus'}), CRI=t=>({who:'Criança da multidão',text:t,talk:'crianca'}), ROC=t=>({who:'Construtor da rocha',text:t,talk:'prudente'}), ARE=t=>({who:'Construtor da areia',text:t,talk:'apressado'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'monte', ...N('Um dia, muita gente subiu num monte para ouvir Jesus. Ele se sentou e começou a ensinar. (Mateus 5:1-2)')},
  {sc:'pede', ...CRI('Jesus, conta uma história!')},
  {sc:'conta', ...JES('Quem ouve as minhas palavras e faz o que eu ensino é como um homem prudente, que construiu a sua casa sobre a rocha. (Mateus 7:24)')},
  {card:1},
  {sc:'cava', ...N('O homem prudente cavou bem fundo, até achar a rocha firme. Deu trabalho… mas ele não desistiu. (Lucas 6:48)')},
  {sc:'rocha_casa', ...ROC('Aqui, em cima da rocha, a minha casa vai ficar bem firme!')},
  {sc:'areia', ...N('Outro homem construiu a casa dele em cima da areia, bem rapidinho, sem cavar nada. (Mateus 7:26)')},
  {sc:'areia', ...ARE('Para que cavar? Na areia é mais fácil!')},
  {card:2},
  {sc:'chuva', ...N('Então veio a chuva, os rios encheram, e o vento soprou forte nas duas casas. (Mateus 7:25)')},
  {sc:'firme', ...N('A casa da rocha ficou firme, firme! Não caiu, porque estava sobre a rocha. (Mateus 7:25)')},
  {sc:'cai', ...N('Mas a casa da areia balançou… e caiu! E foi grande a queda dela. (Mateus 7:27)')},
  {card:3},
  {sc:'ensina', ...JES('Quem ouve as minhas palavras e não faz é como o homem que construiu na areia. (Mateus 7:26)')},
  {sc:'admirados', ...N('As pessoas ficaram admiradas com o jeito de Jesus ensinar. (Mateus 7:28-29)')},
  {summary:true, sc:'final', ...N('Hoje aprendemos: não basta só ouvir o que Jesus ensina. Quem ouve e faz fica firme como a casa na rocha!')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], monte:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], pede:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  conta:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[60,64,67,72]], cava:[[60,64,67],[62,65,69],[64,67,71],[65,69,72]], rocha_casa:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]],
  areia:[[62,66,69],[64,67,71],[62,66,69],[67,71,74]], chuva:[[57,60,64],[55,59,62],[53,57,60],[55,59,62]], firme:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[60,64,67,72]],
  cai:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], ensina:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]], admirados:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  final:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: Construa na rocha! (3 fases, cada uma de um jeito) =================
   Fase 1 · Cave até a rocha: esfregue o dedo na terra; cada camada some aos pouquinhos até aparecer a rocha. (esfregar)
   Fase 2 · Levante a casa: as peças (parede, janela, porta, telhado) caem do céu; arraste cada uma para o lugar que brilha. (montar)
   Fase 3 · Chuva e vento: toque nas nuvens para chover e deslize o dedo para o vento soprar; a casa fica firme, vem o arco-íris. (causa e efeito)
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Cave até a rocha', voice:['r1','Agora é a sua vez! Fase um: esfregue o dedo na terra para cavar, bem fundo, até achar a rocha!'] },
  { name:'Fase 2 · Levante a casa', voice:['r2','Fase dois: as peças da casa estão chegando! Arraste cada peça para o lugar certo, em cima da rocha.'] },
  { name:'Fase 3 · Chuva e vento', voice:['r3','Fase três: lá vem a chuva! Toque nas nuvens para a chuva cair.'] },
];
const CAMADAS=[['#b07c4c','#94643c','#7a4e30'],['#8a5a38','#74482c','#5e3a22'],['#b89a74','#9a7e5a','#7e6446']]; // terra, terra escura, cascalho
const PECAS=[['parede','a parede'],['janela','a janela'],['porta','a porta'],['telhado','o telhado']];
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2, idleT:0,
    cam:0, cel:[], pts:null, puf:[], peca:0, pc:null, drag:null, nuv:[], rajadas:0, vt:0, ch:0, stroke:null, sol:0 });
  if(n===1) novaCamada(); if(n===2) novaPeca(); if(n===3) GS.nuv=[0,1,2].map(i=>({i,ok:false,chove:0,pula:0}));
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('⛏️ '+Math.min(3,g.cam)+' / 3') : (n===2? ('🏠 '+g.peca+' / 4') : ('☁️ '+g.nuv.filter(c=>c.ok).length+' / 3 · 💨 '+g.rajadas+' / 3')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=4; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; return { sx:(e.clientX*dpr-offX)/K, sy:e.clientY*dpr/K }; }
const RT2=()=>Math.max(44,27*720/innerHeight); // raio do toque (~54px de verdade)

/* ----- fase 1: a terra em camadas (um "raspadinho") ----- */
function f1(){ const ep=W<700, vw=VWV(), x0=X0(), dt=deitado();
  const ax=x0+vw*(ep? .07 : .2), aw=vw*(ep? .86 : .62), ay=H*(ep? .4 : (dt? .34 : .36)), ah=H*(ep? .44 : (dt? .5 : .5));
  const cols=ep? 4 : 6, rows=dt? 2 : (ep? 3 : 2); return { ax, ay, aw, ah, cols, rows, cw:aw/cols, chh:ah/rows, gy:ay, hx:x0+vw*(ep? .24 : .1) }; }
function novaCamada(){ const L=f1(); GS.cel=[]; for(let r=0;r<L.rows;r++) for(let c=0;c<L.cols;c++) GS.cel.push({r,c,hp:1}); GS.pts=null; }
function celXY(L,c){ return [L.ax+(c.c+.5)*L.cw, L.ay+(c.r+.5)*L.chh]; }
function raspa(x,y,amt){ if(GS.trocaT>0) return; const g=GS, L=f1(), R=Math.max(L.cw,L.chh)*.62; let mexeu=false;
  for(const c of g.cel){ if(c.hp<=0) continue; const [cx,cy]=celXY(L,c); if(Math.abs(x-cx)<L.cw/2+R*.35 && Math.abs(y-cy)<L.chh/2+R*.2){ c.hp-=amt; mexeu=true; if(c.hp<=0){ c.hp=0; g.puf.push({x:cx,y:cy,t:0}); pluck(60+((c.r*3+c.c)%5)*2,.035); } } }
  if(mexeu && Math.random()<.35) g.puf.push({x,y,t:0,mini:true});
  const resta=g.cel.filter(c=>c.hp>0).length; if(resta<=Math.floor(g.cel.length*.12) && !g.finished && g.cel.length){ g.cel.forEach(c=>{ if(c.hp>0){ c.hp=0; const [cx,cy]=celXY(L,c); g.puf.push({x:cx,y:cy,t:0}); } }); camadaPronta(); } }
function camadaPronta(){ const g=GS; g.cam++; hud(); [72,76,79].forEach((m,i)=>pluck(m+g.cam*2,.06,i*.08));
  if(g.cam>=3){ g.cel=[]; finishPhase(); } else { if(g.cam===1) gsay('r4','Isso! Continue cavando!',true); else gsay('r5','Mais fundo... falta pouco!',true); g.trocaT=.5; } }
/* ----- fase 2: montar a casa ----- */
function f2(){ const ep=W<700, vw=VWV(), x0=X0(), dt=deitado();
  if(!ep){ const s=Math.min(dt? 1.25 : 1.6, vw/760, H*.42/170); return { ep, s, hx:x0+vw*.6, gy:H*(dt? .84 : .78), tray:[x0+vw*.2,H*(dt? .52 : .5)] }; }
  const s=Math.min(1.25,vw/270); return { ep, s, hx:W/2, gy:H*.73, tray:[W/2,H*.25] }; }
// onde cada peça encaixa (centro, relativo à base da casa) e o tamanho do "alvo"
function pecaAlvo(L,id){ const s=L.s, w=CW*s, h=CH2*s;
  if(id==='parede') return [L.hx,L.gy-h/2]; if(id==='janela') return [L.hx+w*.2,L.gy-h*.6]; if(id==='porta') return [L.hx-w*.2,L.gy-h*.3]; return [L.hx,L.gy-h-5*s]; }
function novaPeca(){ const g=GS; if(g.peca>=4){ g.pc=null; return; } const L=f2(); g.pc={ id:PECAS[g.peca][0], x:L.tray[0], y:-80, cai:1, wob:0 }; }
function desenhaPeca(id,x,y,s,a,brilho){ ctx.save(); ctx.globalAlpha=a==null? 1 : a; const w=CW*s, h=CH2*s;
  if(brilho) glow(x,y,Math.max(w,h)*.5,'#fff4b0',brilho);
  if(id==='parede'){ ctx.translate(x,y+h/2); casaObra(0,0,w,h,'#ecd8b0',.8,{s,semSombra:true}); }
  else if(id==='janela'){ const jw=w*.13, jh=h*.17; ctx.fillStyle='#4a3424'; rr(x-jw,y-jh,jw*2,jh*2,6*s); ctx.fill(); ctx.strokeStyle='#c8a876'; ctx.lineWidth=4*s; rr(x-jw,y-jh,jw*2,jh*2,6*s); ctx.stroke(); }
  else if(id==='porta'){ const dw=w*.11, dh=h*.42, b=y+h*.3; ctx.fillStyle='#6a4a32'; ctx.beginPath(); ctx.moveTo(x-dw,b); ctx.lineTo(x-dw,b-dh); ctx.arc(x,b-dh,dw,Math.PI,0); ctx.lineTo(x+dw,b); ctx.closePath(); ctx.fill(); ctx.fillStyle='#8a6440'; ctx.fillRect(x-dw*.78,b-dh,dw*1.56,dh); ell(x+dw*.45,b-dh*.48,2.4*s,2.4*s,'#e8c870'); }
  else { const c='#ecd8b0'; ctx.fillStyle=mix(c,'#000000',.26); ctx.fillRect(x-w/2-8*s,y-7*s,w+16*s,14*s); ctx.fillStyle=mix(c,'#ffffff',.12); ctx.fillRect(x-w/2-8*s,y-7*s,w+16*s,4*s); ctx.fillStyle=mix(c,'#000000',.12); ctx.fillRect(x-w/2-4*s,y-19*s,w+8*s,12*s); }
  ctx.restore(); }
// contorno tracejado do lugar da peça
function sombraPeca(id,L){ const [x,y]=pecaAlvo(L,id), s=L.s, w=CW*s, h=CH2*s; ctx.save(); ctx.setLineDash([10,8]); ctx.lineWidth=4; ctx.strokeStyle=rgba('#ffffff',.6+.35*Math.sin(G*5)); glow(x,y,Math.max(70,(id==='parede'? w*.6 : 60*s)),'#fff4b0',.25+.15*Math.sin(G*5));
  if(id==='parede') ctx.strokeRect(x-w/2,y-h/2,w,h); else if(id==='janela'){ rr(x-w*.13,y-h*.17,w*.26,h*.34,6); ctx.stroke(); } else if(id==='porta'){ const dw=w*.11, dh=h*.42, b=y+h*.3; ctx.beginPath(); ctx.moveTo(x-dw,b); ctx.lineTo(x-dw,b-dh); ctx.arc(x,b-dh,dw,Math.PI,0); ctx.lineTo(x+dw,b); ctx.stroke(); } else ctx.strokeRect(x-w/2-8*s,y-19*s,w+16*s,26*s);
  ctx.restore(); }
function pecaPega(L){ const id=GS.pc.id, s=L.s; return id==='parede'? Math.max(80,CW*s*.45) : Math.max(RT2()*1.2,40*s); }
/* ----- fase 3: nuvens, chuva e vento ----- */
function f3(){ const ep=W<700, vw=VWV(), x0=X0(), dt=deitado(); const s=ep? Math.min(1.3,vw/250) : Math.min(dt? 1.15 : 1.5, H*.4/170);
  const ny=H*(dt? .36 : (ep? .2 : .22)), nuv=[0,1,2].map(i=>[x0+vw*(ep? .2+i*.3 : .22+i*.28), ny+(i===1? -H*.03 : H*.02)]); return { ep, s, hx:W/2, gy:H*(dt? .86 : (ep? .74 : .82)), nuv, nr:Math.max(RT2()*1.25, (ep? vw*.13 : 70)) }; }
function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const L=f1(), linhas={}; for(const c of g.cel) if(c.hp>0) (linhas[c.r]=linhas[c.r]||[]).push(c);
    const ks=Object.keys(linhas); if(!ks.length) return { drag:[], r:RT2() }; const row=linhas[ks[0]], y=L.ay+(+ks[0]+.5)*L.chh; return { drag:[[[L.ax+L.cw*.25,y],[L.ax+L.aw-L.cw*.25,y]]], r:Math.min(L.cw,L.chh)/2 }; }
  if(g.phase===2){ if(!g.pc || g.pc.cai>0) return { drag:[], r:RT2() }; const L=f2(); return { drag:[[[g.pc.x,g.pc.y],pecaAlvo(L,g.pc.id)]], r:pecaPega(L) }; }
  const L=f3(); if(g.finished) return { tap:[], r:RT2() }; const falta=g.nuv.filter(c=>!c.ok); if(falta.length) return { tap:falta.map(c=>L.nuv[c.i]), r:L.nr };
  const x0=X0(), vw=VWV(); return { drag:[[[x0+vw*.15,H*.56],[x0+vw*.85,H*.5]]], r:RT2() }; }

let toque=null; // dedo na tela (fase 1 e vento da fase 3)
function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS; if(g.banner>1.6||g.finished) return; g.idleT=0;
  if(g.phase===1){ toque={x:w.sx,y:w.sy}; raspa(w.sx,w.sy,.34); return; }
  if(g.phase===2){ if(!g.pc || g.pc.cai>.15) return; const L=f2(); if(Math.hypot(w.sx-g.pc.x,w.sy-g.pc.y)<pecaPega(L)){ g.drag={ox:g.pc.x-w.sx,oy:g.pc.y-w.sy}; pluck(72,.04); } return; }
  const L=f3(); for(const c of g.nuv){ const [x,y]=L.nuv[c.i]; if(Math.hypot(w.sx-x,w.sy-y)<L.nr){ c.chove=2.6; c.pula=.5; pluck(76+c.i*3,.06); pluck(83+c.i*3,.04,.1);
      if(!c.ok){ c.ok=true; hud(); const n=g.nuv.filter(q=>q.ok).length; if(n===3) gsay('r10','Agora o vento! Deslize o dedo pela tela para o vento soprar.',true); else if(n===1) gsay('r16','Olha a chuva caindo!',true); } return; } }
  toque={x:w.sx,y:w.sy,x0:w.sx,y0:w.sy,d:0}; }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game') return; const w=toWorld(e), g=GS;
  if(g.phase===1 && toque && !g.finished){ const d=Math.hypot(w.sx-toque.x,w.sy-toque.y), L=f1(), n=Math.ceil(d/8); for(let i=1;i<=n;i++){ raspa(lerp(toque.x,w.sx,i/n),lerp(toque.y,w.sy,i/n),(d/n)/Math.min(L.cw,L.chh)*.75); if(g.phase!==1||g.finished) break; } toque={x:w.sx,y:w.sy}; g.idleT=0; }
  else if(g.phase===2 && g.drag && g.pc){ g.pc.x=w.sx+g.drag.ox; g.pc.y=w.sy+g.drag.oy; }
  else if(g.phase===3 && toque && !g.finished){ toque.d+=Math.hypot(w.sx-toque.x,w.sy-toque.y); toque.x=w.sx; toque.y=w.sy; if(toque.d>110 && !toque.foi){ toque.foi=true; rajada(Math.sign(w.sx-toque.x0)||1); } } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS;
  if(g.phase===3 && toque && !toque.foi && !g.finished && g.nuv.every(c=>c.ok) && toque.x0!=null) rajada(1); // um toquinho também sopra (dedinho de 2 anos)
  toque=null; const d=g.drag; if(!d || g.phase!==2) return; g.drag=null; const L=f2(), pc=g.pc; if(!pc) return; const [tx,ty]=pecaAlvo(L,pc.id), dd=Math.hypot(pc.x-tx,pc.y-ty);
  if(dd<Math.max(90,pecaPega(L)*1.1)){ g.peca++; hud(); [79,76,84].forEach((m,i)=>pluck(m,.06,i*.12)); g.puf.push({x:tx,y:ty,t:0}); if(g.peca>=4){ g.pc=null; finishPhase(); } else { if(g.peca===1) gsay('r7','Muito bem! Agora a próxima peça.',true); novaPeca(); } }
  else { pc.wob=.4; if(dd>300) g.badBy[1]+=.2; pluck(55,.05); gsay('r8','Leve a peça até o lugar que está brilhando!'); } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque);
function rajada(dir){ const g=GS; if(!g.nuv.every(c=>c.ok) || g.finished) return; g.rajadas++; g.vt=1.6; g.vdir=dir; hud(); [67,72,76].forEach((m,i)=>pluck(m,.05,i*.06));
  if(g.rajadas>=3) finishPhase(); else if(g.rajadas===1) gsay('r11','Pode soprar! A casa não cai.',true); }
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r6','Achou a rocha! Firme, firme!',true); g.fimFala=Math.max(3.2,(REC_DUR.r6||3)+.8); }
  else if(g.phase===2){ gsay('r9','A casa ficou pronta, em cima da rocha!',true); g.fimFala=Math.max(3.2,(REC_DUR.r9||3)+.8); }
  else gsay('r12','A chuva passou, e a casa ficou firme! Olha o arco-íris! Quem ouve e faz o que Jesus ensina fica firme como a casa na rocha!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; g.drag=null; toque=null; if(g.phase===2 && g.pc){ const L=f2(); g.pc.x=L.tray[0]; g.pc.y=L.tray[1]; } } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt; g.idleT+=dt;
  for(const p of g.puf) p.t+=dt; g.puf=g.puf.filter(p=>p.t<(p.mini? .5 : .9));
  if(g.trocaT>0){ g.trocaT-=dt; if(g.trocaT<=0) novaCamada(); }
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(6,(REC_DUR.r12||6)+1.5) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b<=.6?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_rocha_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1 && g.idleT>9 && !g.finished){ g.idleT=0; gsay('r13','Esfregue o dedo na terra, para lá e para cá!'); }
  if(g.phase===2){ const L=f2(), pc=g.pc; if(pc){ if(pc.wob>0) pc.wob-=dt; if(pc.cai>0){ pc.cai=Math.max(0,pc.cai-dt*.9); pc.y=lerp(L.tray[1],-80,ease(pc.cai)); pc.x=L.tray[0]; } else if(!g.drag){ pc.x=lerp(pc.x,L.tray[0],.15); pc.y=lerp(pc.y,L.tray[1]+Math.sin(G*2.4)*6,.15); } }
    if(g.idleT>9 && !g.finished){ g.idleT=0; gsay('r14','Arraste a peça com o dedo até a casa.'); } }
  if(g.phase===3){ for(const c of g.nuv){ if(c.chove>0) c.chove-=dt; if(c.pula>0) c.pula-=dt; } if(g.vt>0) g.vt-=dt; if(g.finished) g.sol=Math.min(1,g.sol+dt*.5);
    if(g.idleT>9 && !g.finished){ g.idleT=0; if(g.nuv.every(c=>c.ok)) gsay('r10','Agora o vento! Deslize o dedo pela tela para o vento soprar.'); else gsay('r15','Toque nas nuvens!'); } } }
// fundo do jogo (na tela): céu, morros e chão
function fundoJogo(tem,gy){ ctx.fillStyle=vgrad(0,gy,[[0,mix('#8cc8ef','#8a9cb4',tem)],[1,mix('#e7f4f6','#d0d6dc',tem)]]); ctx.fillRect(0,0,W,H);
  if(tem<.95){ ctx.save(); ctx.globalAlpha=1-tem; glow(W*.82,H*.12,160,'#fff4cc',.6); ell(W*.82,H*.12,26,26,'#fff4d0'); ctx.restore(); }
  ctx.fillStyle=mix('#b0d088','#90a888',tem*.5); ctx.beginPath(); ctx.moveTo(0,gy); for(let x=0;x<=W+30;x+=30) ctx.lineTo(x,gy-30-Math.sin(x*.006+1)*24); ctx.lineTo(W,gy); ctx.closePath(); ctx.fill(); }
function arcoIris(cx,cy,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.lineWidth=r*.06; ['#e8584a','#f2a23a','#f2d94a','#62b85a','#4a90d8','#8a6ac8'].forEach((c,i)=>{ ctx.strokeStyle=c; ctx.beginPath(); ctx.arc(cx,cy,r-i*r*.06,Math.PI,0); ctx.stroke(); }); ctx.restore(); }
function nuvem(x,y,s,cinza,pula){ const k=1+(pula>0? Math.sin(pula*20)*.06 : 0); ctx.save(); ctx.translate(x,y); ctx.scale(s*k,s/k); cloud(0,0,1,mix('#ffffff','#dfe4ec',cinza),mix('#e6eef4','#a8b4c4',cinza),1);
  ell(-14,-6,3.2,3.6,'#5a6478'); ell(14,-6,3.2,3.6,'#5a6478'); ctx.strokeStyle='#5a6478'; ctx.lineWidth=2.4; ctx.beginPath(); ctx.arc(0,0,7,.15*Math.PI,.85*Math.PI); ctx.stroke(); ell(-24,2,5,3,'rgba(240,140,140,.4)'); ell(24,2,5,3,'rgba(240,140,140,.4)'); ctx.restore(); }
function gameDraw(){ const g=GS; LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const L=f1(); somChuva(0); fundoJogo(0,L.ay);
    // capim por cima, o construtor ao lado e a área de cavar
    ctx.fillStyle='#8cc05a'; ctx.fillRect(0,L.ay-10,W,14); ctx.fillStyle=vgrad(L.ay,H,[[0,'#9c6a40'],[1,'#6a4428']]); ctx.fillRect(0,L.ay,W,H-L.ay);
    const prox=g.cam+1; ctx.save(); rr(L.ax,L.ay,L.aw,L.ah,18); ctx.clip();
    // o que aparece embaixo: a próxima camada (ou a rocha)
    if(g.cam>=2 || (g.finished)){ ctx.fillStyle=vgrad(L.ay,L.ay+L.ah,[[0,'#c0c6ce'],[1,'#8a929c']]); ctx.fillRect(L.ax,L.ay,L.aw,L.ah); ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=3; for(let i=0;i<5;i++){ const x=L.ax+L.aw*(.1+i*.2), y=L.ay+L.ah*(.3+(i%2)*.35); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+26,y+10); ctx.stroke(); } }
    else { const c=CAMADAS[Math.min(2,prox)]; ctx.fillStyle=vgrad(L.ay,L.ay+L.ah,[[0,c[0]],[1,c[2]]]); ctx.fillRect(L.ax,L.ay,L.aw,L.ah); for(let i=0;i<26;i++) ell(L.ax+((i*97)%1000)/1000*L.aw,L.ay+((i*61)%100)/100*L.ah,3+(i%3)*2,2+(i%2)*2,rgba('#000000',.12)); }
    // a camada de agora, em montinhos que somem quando o dedo esfrega
    if(!g.finished && g.cel.length && !(g.trocaT>0)){ const c=CAMADAS[Math.min(2,g.cam)], R=Math.hypot(L.cw,L.chh)/4*1.18;
      for(const ce of g.cel){ if(ce.hp<=0) continue; const [cx,cy]=celXY(L,ce), k=Math.sqrt(ce.hp); for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ const x=cx+dx*L.cw/4, y=cy+dy*L.chh/4; shade(x,y,R*k,R*k,c[0],c[1]); } ell(cx-L.cw*.15,cy-L.chh*.1,5*k,3*k,rgba('#000000',.14)); ell(cx+L.cw*.2,cy+L.chh*.15,4*k,3*k,rgba('#ffffff',.12)); } }
    if(g.finished){ brilhos(L.ax+L.aw/2,L.ay+L.ah/2,Math.min(L.aw,L.ah)*.45,8); const a=ss(0,.6,g.finT); ctx.save(); ctx.globalAlpha=a; const fs=Math.round(Math.min(56,L.aw/7)); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=7; ctx.strokeStyle='rgba(43,58,85,.5)'; ctx.fillStyle='#fffdf6'; ctx.strokeText('Rocha firme! 🪨',L.ax+L.aw/2,L.ay+L.ah/2+fs*.3); ctx.fillText('Rocha firme! 🪨',L.ax+L.aw/2,L.ay+L.ah/2+fs*.3); ctx.restore(); }
    ctx.restore(); ctx.strokeStyle='rgba(60,35,20,.5)'; ctx.lineWidth=4; rr(L.ax,L.ay,L.aw,L.ah,18); ctx.stroke();
    for(const p of g.puf){ const k=p.t/(p.mini? .5 : .9); ctx.save(); ctx.globalAlpha=1-k; for(let i=0;i<(p.mini? 3 : 6);i++){ const a=i*1.05; ell(p.x+Math.cos(a)*k*(p.mini? 20 : 50),p.y+Math.sin(a)*k*(p.mini? 14 : 34)-k*20,p.mini? 4 : 7,p.mini? 3 : 6,'#a8744a'); } ctx.restore(); }
    // o homem prudente, em cima da terra, torcendo
    const s=L.aw<500? .95 : Math.min(1.4,H*.3/150); ctx.save(); ctx.translate(L.hx,L.ay-6); ctx.scale(s,s); person('prudente',0,0,{pose: g.finished? 'armsup' : 'dig',dir:1}); ctx.restore();
    // dica: o dedinho esfregando
    if(!g.finished && g.idleT>4 && g.cel.length){ const x=L.ax+L.aw/2+Math.sin(G*4)*L.aw*.25, y=L.ay+L.ah*.45; ctx.save(); ctx.globalAlpha=.85; ctx.font=Math.round(RT2()*1.2)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',x,y+20); ctx.restore(); } }
  else if(g.phase===2){ const L=f2(); somChuva(0); fundoJogo(0,L.gy); const s=L.s;
    // a rocha e o alicerce
    ctx.fillStyle='#8cc05a'; ctx.fillRect(0,L.gy-6,W,10); ctx.fillStyle=vgrad(L.gy,H,[[0,'#b4bac2'],[1,'#7a828c']]); ctx.beginPath(); ctx.moveTo(L.hx-CW*s*.9,H); ctx.quadraticCurveTo(L.hx-CW*s*.75,L.gy+4,L.hx,L.gy+2); ctx.quadraticCurveTo(L.hx+CW*s*.75,L.gy+4,L.hx+CW*s*.9,H); ctx.closePath(); ctx.fill();
    ctx.fillStyle=vgrad(L.gy-6,L.gy+20,[[0,'#d8d0c0'],[1,'#a89e8c']]); rr(L.hx-CW*s/2-6,L.gy-4,CW*s+12,16*s,4); ctx.fill();
    // as peças já colocadas e o lugar da próxima
    const feitas=PECAS.slice(0,g.peca).map(p=>p[0]);
    if(feitas.includes('parede')){ casaObra(L.hx,L.gy,CW*s,CH2*s,'#ecd8b0',.8,{s}); }
    if(feitas.includes('janela')) desenhaPeca('janela',...pecaAlvo(L,'janela'),s); if(feitas.includes('porta')) desenhaPeca('porta',...pecaAlvo(L,'porta'),s);
    if(feitas.includes('telhado')) desenhaPeca('telhado',...pecaAlvo(L,'telhado'),s);
    if(g.finished){ ctx.save(); const jw=CW*s*.13, jh=CH2*s*.17, [jx,jy]=pecaAlvo(L,'janela'); rr(jx-jw,jy-jh,jw*2,jh*2,6); ctx.clip(); familiaJanela(true)(jx,jy+jh,jw,jh); ctx.restore(); brilhos(L.hx,L.gy-CH2*s*.6,CW*s*.7,7); coracoes(L.hx,L.gy-CH2*s-30,3); }
    if(g.pc && !g.finished) sombraPeca(g.pc.id,L);
    const ps=L.ep? s*.75 : s; person('prudente',L.hx+CW*s/2+(L.ep? 22 : 40)*ps,L.gy,{pose: g.finished? 'armsup' : 'hammer',dir:-1,s:Math.min(1.6,ps*1.05)});
    for(const p of g.puf){ const k=p.t/.9; ctx.save(); ctx.globalAlpha=1-k; brilhos(p.x,p.y,50+k*40,5); ctx.restore(); }
    if(g.pc){ const pc=g.pc, sh=pc.wob>0? Math.sin(G*50)*6 : 0, arr=!!g.drag; desenhaPeca(pc.id,pc.x+sh,pc.y,s*(arr? 1.04 : 1),1,arr? .2 : .3+.15*Math.sin(G*4));
      if(!arr && pc.cai<=0){ const [tx,ty]=pecaAlvo(L,pc.id), a=.5+.4*Math.sin(G*4), k=(G*.7)%1; ctx.save(); ctx.globalAlpha=a*(1-k); ctx.font=Math.round(RT2()*1.1)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',lerp(pc.x,tx,k),lerp(pc.y,ty,k)+20); ctx.restore(); }
      const nm=PECAS[g.peca]? PECAS[g.peca][1] : ''; if(pc.cai<=0 && nm){ ctx.save(); const fs=Math.round(Math.max(18,13*720/innerHeight)); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5; ctx.strokeStyle='rgba(43,58,85,.5)'; ctx.fillStyle='#fffdf6'; const ny=L.ep? pc.y+(pc.id==='parede'? CH2*s/2+26 : 52*s) : pc.y-(pc.id==='parede'? CH2*s/2+16 : 50*s); ctx.strokeText(nm,pc.x,ny); ctx.fillText(nm,pc.x,ny); ctx.restore(); } } }
  else { const L=f3(), s=L.s, tem=g.finished? 1-g.sol : .65+.35*Math.min(1,g.nuv.filter(c=>c.ok).length/3); fundoJogo(tem,L.gy); somChuva(g.finished? 0 : (g.nuv.some(c=>c.chove>0)? .8 : 0));
    arcoIris(L.hx,L.gy-CH2*s*.4,Math.min(VWV()*.48,H*.62),ss(.3,1,g.sol));
    if(g.finished){ ctx.save(); ctx.globalAlpha=g.sol; glow(W*.82,H*.12,180,'#fff4cc',.7); ell(W*.82,H*.12,28,28,'#fff4d0'); ctx.restore(); }
    // chão, rocha e a casa firme
    ctx.fillStyle='#8cc05a'; ctx.fillRect(0,L.gy-6,W,H-L.gy+6); ctx.fillStyle=vgrad(L.gy,H,[[0,'#b4bac2'],[1,'#7a828c']]); ctx.beginPath(); ctx.moveTo(L.hx-CW*s*.95,H); ctx.quadraticCurveTo(L.hx-CW*s*.8,L.gy+2,L.hx,L.gy); ctx.quadraticCurveTo(L.hx+CW*s*.8,L.gy+2,L.hx+CW*s*.95,H); ctx.closePath(); ctx.fill();
    const vk=g.vt>0? Math.min(1,g.vt) : 0; ctx.save(); ctx.translate(L.hx+CW*s*.85,L.gy); oliveira(0,0,s*1.4,vk*14*(g.vdir||1)); ctx.restore();
    casaObra(L.hx,L.gy,CW*s,CH2*s,'#ecd8b0',1,{s,vaso:true,luz:g.finished? 0 : .6,janela:familiaJanela(g.finished)});
    if(vk>0){ ctx.save(); ctx.globalAlpha=vk; const fs=Math.round(Math.max(22,16*720/innerHeight)); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=6; ctx.strokeStyle='rgba(43,58,85,.5)'; ctx.fillStyle='#fffdf6'; const ty=L.gy-CH2*s-46*s; ctx.strokeText('Firme! 💪',L.hx,ty); ctx.fillText('Firme! 💪',L.hx,ty); ctx.restore(); }
    // chuva saindo de cada nuvem tocada
    for(const c of g.nuv){ const [x,y]=L.nuv[c.i]; if(c.chove>0 && !g.finished){ const a=Math.min(1,c.chove); ctx.save(); ctx.strokeStyle=rgba('#8cc0ec',.75*a); ctx.lineWidth=3; ctx.lineCap='round'; ctx.beginPath(); for(let i=0;i<18;i++){ const rx=x-L.nr*.8+((i*37)%100)/100*L.nr*1.6, ry=y+20+((i*53+G*520)%(L.gy-y-10)); ctx.moveTo(rx,ry); ctx.lineTo(rx-3,ry+16); } ctx.stroke(); ctx.restore(); } }
    if(!g.finished || g.sol<1){ ctx.save(); ctx.globalAlpha=g.finished? 1-g.sol : 1; for(const c of g.nuv){ const [x,y]=L.nuv[c.i], falta=!c.ok && !g.finished; if(falta) glow(x,y,L.nr*1.5,'#fff4b0',.2+.15*Math.sin(G*4+c.i)); nuvem(x+Math.sin(G*.8+c.i)*6,y,L.nr/62,c.ok? .55 : .15,c.pula); } ctx.restore(); }
    if(vk>0) vento(vk);
    if(g.finished) brilhos(L.hx,L.gy-CH2*s*.6,CW*s*.8,7); }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? '👆 Esfregue o dedo na terra' : (g.phase===2? (g.drag? '' : '👆 Arraste a peça até a casa') : (g.nuv.every(c=>c.ok)? '👆 Deslize o dedo: vento!' : '👆 Toque nas nuvens'));
    if(msg){ const my=H*.965; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,VWV()-40), by=deitado()? H*.56 : H*.3; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 '+(bw2<400? 21 : 25)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_rocha_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
