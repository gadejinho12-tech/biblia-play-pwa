//@@CAST
  moises:{ robe:['#b8574a','#7e3328'], sash:'#e8c46a', skin:['#e2ab7c','#c48a5a'], hair:'#d8d4cc', beard:true, beardC:'#eeeae2', s:1.04 },
  menina:{ robe:['#f29ab0','#c86a84'], sash:'#fff2c0', skin:['#f0c39a','#d69b6c'], hair:'#8a5a32', scarf:'#f8d0dc', s:.62 },
  mamae:{ robe:['#7fb8a8','#4a8a78'], sash:'#f4f1e8', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f2d8a8', s:.9 },
  povo1:{ robe:['#c9a46a','#8a6a3a'], sash:'#6b4423', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', cap:'#e8d4a8', s:.98 },
  povo2:{ robe:['#8f9ad0','#5c66a0'], sash:'#e8b860', skin:['#c98f62','#a8714a'], hair:'#241b14', cap:'#d8a050', s:.95 },
  menino:{ robe:['#e8c46a','#b8903a'], sash:'#6b8a4a', skin:['#e2ab7c','#c48a5a'], hair:'#4a3320', s:.6 },
  vovo:{ robe:['#a8a0c0','#787090'], sash:'#d8c8a0', skin:['#e8b48a','#c98f62'], hair:'#e8e4dc', beard:true, beardC:'#f4f0e8', s:.92 },
//@@SCENES
/* ===== Moisés e o Mar Aberto: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520; // celular deitado: a legenda fica no alto da tela
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
function notas(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.4+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.9; ctx.font='800 '+(20+(i%2)*6)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=['#ffffff','#fff2b0','#ffd8e0'][i%3]; ctx.strokeStyle='rgba(43,58,85,.5)'; ctx.lineWidth=3; const nx=x+(i-(n-1)/2)*40+Math.sin(G*2+i)*12, ny=y-k*110; ctx.strokeText(i%2?'♫':'♪',nx,ny); ctx.fillText(i%2?'♫':'♪',nx,ny); ctx.restore(); } }
function lua(x,y,r){ glow(x,y,r*5,'#e8ecff',.35); ell(x,y,r,r,'#f6f2dc'); ell(x+r*.35,y-r*.2,r*.85,r*.85,'#28305e'); }
function palmeira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#9a6a3a'; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(10,-80,4,-160); ctx.stroke();
  ctx.strokeStyle='rgba(90,60,30,.35)'; ctx.lineWidth=2; for(let i=1;i<9;i++){ const yy=-i*18; ctx.beginPath(); ctx.moveTo(-5+i*.6,yy); ctx.lineTo(7+i*.6,yy-3); ctx.stroke(); }
  const sw=Math.sin(G*1.2+x*.01)*.05; for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*.5+sw; ctx.save(); ctx.translate(4,-160); ctx.rotate(a); ell(40,8,44,11,i%2?'#5f9a4c':'#6aa653',.25); ctx.restore(); }
  ell(0,-152,8,7,'#8a5a2a'); ell(9,-150,7,6,'#7a4a22'); ctx.restore(); }
// a coluna de nuvem (de dia) que vira coluna de fogo (de noite). fogo: 0..1
function colunaNuvem(x,y,h,fogo,a,s){ if(a!=null && a<=0) return; fogo=fogo||0; s=s||1; ctx.save(); ctx.globalAlpha=a==null?1:a; ctx.translate(x,y); ctx.scale(s,s);
  if(fogo>0) glow(0,-h*.5,h*.9,'#ffb040',.55*fogo); glow(0,-h*.55,h*.8,'#ffffff',.3*(1-fogo));
  const c1=mix('#ffffff','#ffd060',fogo), c2=mix('#d8e0ea','#ff7a20',fogo), c3=mix('#ffffff','#ffe890',fogo), c4=mix('#e4eaf2','#ff9a30',fogo);
  const n=12; for(let i=0;i<n;i++){ const k=i/(n-1), yy=-k*h, r=lerp(24,52,k)+Math.sin(G*1.5+i)*4, sx=Math.sin(G*.8+i*1.3)*10;
    shade(sx-r*.35,yy,r*.8,r*.6,c1,c2); shade(sx+r*.35,yy-r*.15,r*.75,r*.55,c1,c2); }
  for(let i=0;i<6;i++){ const a2=i/6*Math.PI*2+G*.3; shade(Math.cos(a2)*52,-h-6+Math.sin(a2)*16,42,30,c3,c4); } shade(0,-h-18,48,34,c3,c4);
  if(fogo>.3){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(let i=0;i<10;i++){ const k=((G*.6+i/10)%1); ell(Math.sin(G*3+i)*22,-k*h,12*(1-k)+4,18*(1-k)+5,rgba('#ffe070',.5*fogo*(1-k))); } ctx.restore(); }
  ctx.restore(); }
function ceuDeserto(k){ sky(mix('#e89a78','#7cc6ec',k),mix('#f6c69a','#cfeaf4',k),mix('#fbe0b4','#fbe7c4',k)); }
function piramide(x,y,s,c){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=c||'#e2c48e'; ctx.beginPath(); ctx.moveTo(-170,0); ctx.lineTo(0,-150); ctx.lineTo(170,0); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(120,80,40,.2)'; ctx.beginPath(); ctx.moveTo(0,-150); ctx.lineTo(170,0); ctx.lineTo(40,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(120,80,40,.18)'; ctx.lineWidth=2; for(let i=1;i<6;i++){ const yy=-i*25, w=170*(1-i/6); ctx.beginPath(); ctx.moveTo(-w,yy); ctx.lineTo(w,yy); ctx.stroke(); } ctx.restore(); }
function tenda(x,y,s,c){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,90,.25); ctx.fillStyle=vgrad(-90,0,[[0,c],[1,mix(c,'#000000',.25)]]); ctx.beginPath(); ctx.moveTo(-80,0); ctx.lineTo(0,-90); ctx.lineTo(80,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.3)'; ctx.lineWidth=4; for(const xx of [-44,44]){ ctx.beginPath(); ctx.moveTo(0,-88); ctx.lineTo(xx,-2); ctx.stroke(); }
  ctx.fillStyle='#4a3424'; ctx.beginPath(); ctx.moveTo(-18,0); ctx.lineTo(0,-46); ctx.lineTo(18,0); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#6a4a2a'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(0,-90); ctx.lineTo(0,-104); ctx.stroke(); ctx.restore(); }
function fogueira(x,y,s){ s=s||1; glow(x,y-26*s,170*s,'#ffb050',.45); ell(x,y+4*s,30*s,7*s,'#3a2a1a'); ctx.save(); ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=6*s; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x-22*s,y+2*s); ctx.lineTo(x+18*s,y-8*s); ctx.moveTo(x+22*s,y+2*s); ctx.lineTo(x-18*s,y-8*s); ctx.stroke(); ctx.restore();
  for(let i=0;i<5;i++){ const fl=Math.sin(G*12+i)*4*s; ctx.fillStyle=['#ffb030','#ff7a20','#ffe060'][i%3]; ctx.beginPath(); ctx.moveTo(x+(-14+i*7)*s,y); ctx.quadraticCurveTo(x+(-10+i*7)*s+fl,y-(30+i%2*10)*s,x+(-6+i*7)*s,y); ctx.fill(); } }
// poeira lá longe: o exército do faraó (só uma nuvem de poeira, nada de soldados de perto)
function poeira(x,y,s,a){ ctx.save(); ctx.globalAlpha=a==null?1:a; for(let i=0;i<9;i++){ const px=x+(i-4)*24*s+Math.sin(G*1.2+i)*6*s, py=y-14*s-Math.abs(Math.sin(i*1.7))*24*s-Math.sin(G+i)*4*s; shade(px,py,32*s,20*s,'#ecd6aa','#c8a878'); }
  for(let i=0;i<5;i++){ const px=x+(i-2)*30*s+Math.sin(G*2+i)*3*s; ctx.fillStyle='rgba(110,80,60,.5)'; ctx.fillRect(px-6*s,y-9*s,12*s,6*s); ell(px,y-2*s,3*s,3*s,'rgba(110,80,60,.5)'); } ctx.restore(); }
function cabrito(x,y,s,dir,ph){ s=s||1; dir=dir||1; const t=G+(ph||0), hop=Math.abs(Math.sin(t*6))*2; ctx.save(); ctx.translate(x,y); softShadow(0,2,26*s,.25); ctx.scale(dir*s,s); ctx.translate(0,-hop);
  ctx.strokeStyle='#8a7a6a'; ctx.lineWidth=4; ctx.lineCap='round'; for(const lx of [-12,-5,8,14]){ ctx.beginPath(); ctx.moveTo(lx,-14); ctx.lineTo(lx,0); ctx.stroke(); }
  shade(0,-22,18,11,'#f4efe6','#cfc4b4'); ell(-17,-27,4,3,'#f4efe6'); shade(18,-32,9,9,'#f4efe6','#d8ccbc'); ell(24,-29,5,4,'#e8ddd0');
  ctx.strokeStyle='#a89070'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(14,-39); ctx.quadraticCurveTo(10,-48,6,-46); ctx.moveTo(19,-40); ctx.quadraticCurveTo(17,-50,12,-49); ctx.stroke();
  ell(12,-33,5,2.5,'#e0d4c4',-.4); ell(20,-34,1.6,1.6,'#2c2340'); ell(25,-22,2,3,'#f4efe6'); ctx.restore(); }
function peixe(x,y,s,dir,c,ph){ const t=G+(ph||0); ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s); const w=Math.sin(t*8)*.3;
  ctx.fillStyle=mix(c,'#000000',.15); ctx.beginPath(); ctx.moveTo(-14,0); ctx.lineTo(-27,-9+w*6); ctx.lineTo(-27,9+w*6); ctx.closePath(); ctx.fill();
  shade(0,0,16,11,mix(c,'#ffffff',.25),c); ell(-2,-10,6,3,mix(c,'#000000',.1),-.3); ell(7,-2,4.2,4.2,'#ffffff'); ell(8,-2,2.3,2.5,'#2c2340'); ell(8.6,-2.8,.8,.8,'#ffffff');
  ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(12,3,2,.1*Math.PI,.9*Math.PI); ctx.stroke(); ctx.restore(); }
function pandeiro(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.rotate(Math.sin(G*8)*.25); ell(0,0,13*s,13*s,'#e8c46a'); ell(0,0,10*s,10*s,'#fbf0d4'); for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; ell(Math.cos(a)*12*s,Math.sin(a)*12*s,2.6*s,2.6*s,'#c8a040'); } ctx.restore(); }
function vento(a,x0,x1,y0,y1){ if(a<=0) return; ctx.save(); ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=3; ctx.lineCap='round';
  for(let i=0;i<16;i++){ const k=((G*.9+i*.137)%1), x=lerp(x0,x1,k), y=lerp(y0,y1,((i*.618)%1))+Math.sin(G*3+i)*8, L=60+(i%3)*30; ctx.globalAlpha=Math.sin(k*Math.PI)*a; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+L*.5,y-10,x+L,y); ctx.stroke(); } ctx.restore(); }
function areia(top,bot,beira){ ctx.fillStyle=vgrad(0,300,[[0,top||'#ecd2a0'],[1,bot||'#c8a870']]); ctx.fillRect(-2000,0,4000,800);
  for(let i=0;i<40;i++) ell(-1000+((i*173)%2000),14+((i*37)%120),3+(i%3)*2,1.6,'rgba(150,110,60,.25)');
  if(beira){ ctx.fillStyle='rgba(120,100,70,.25)'; ctx.fillRect(-2000,0,4000,12); ctx.strokeStyle='rgba(255,255,255,.8)'; ctx.lineWidth=4; ctx.beginPath(); for(let x=-2000;x<=2000;x+=20) ctx.lineTo(x,3+Math.sin(x*.03+G*2)*2.5); ctx.stroke(); } }
// fundo da beira do mar (vista de lado): céu, o mar lá atrás e, à esquerda, a terra do deserto
function fundoPraia(o){ o=o||{}; const nt=o.nt||0, k=o.ceu==null?.75:o.ceu;
  layer(0,()=>{ if(nt>.01) nightSky(nt); else ceuDeserto(k); if(nt>.5) lua(320,-300,24); else sunDisk2(o.sol==null?360:o.sol,-250,32);
    for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-290+(i%2)*40,.9,nt>.5? '#5a6090' : '#ffffff',nt>.5? '#3a4070' : '#dfe6ee',nt>.5? .4 : .85); });
  layer(.3,()=>{ const m1=nt>.5? '#2c4a7a' : '#5fb4dc', m2=nt>.5? '#1a2e58' : '#2f7ab8'; ctx.fillStyle=vgrad(-60,240,[[0,m1],[1,m2]]); ctx.fillRect(-3000,-60,6000,700); ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(-3000,-61,6000,2);
    ctx.strokeStyle='rgba(255,255,255,.3)'; ctx.lineWidth=2; for(let i=0;i<30;i++){ const x=-1400+((i*211)%2800)+Math.sin(G+i)*10, y=-50+((i*53)%150); ctx.beginPath(); ctx.moveTo(x-20,y); ctx.quadraticCurveTo(x,y-4,x+20,y); ctx.stroke(); }
    if(o.terra!==false){ const xt=o.xt==null?-160:o.xt, c1=nt>.5? '#5a5470' : '#e4c890', c2=nt>.5? '#3a3850' : '#c8a46c'; ctx.fillStyle=vgrad(-110,200,[[0,c1],[1,c2]]); ctx.beginPath(); ctx.moveTo(-3000,-100); for(let x=-3000;x<xt-200;x+=40) ctx.lineTo(x,-100-14*Math.sin(x*.01)-8*Math.sin(x*.023)); ctx.quadraticCurveTo(xt-60,-100,xt,-20); ctx.lineTo(xt+60,700); ctx.lineTo(-3000,700); ctx.closePath(); ctx.fill();
      if(o.poeira) poeira(o.poeira,-100,o.ps||.9,o.pa); if(o.palmas!==false){ palmeira(xt-260,-80,.45); palmeira(xt-560,-90,.38); } } }); }
// o mar visto de frente (da praia): k = quanto abriu (0 fechado .. 1 aberto, com o chão seco no meio)
function marFrente(cx,yh,yb,k,o){ o=o||{}; const nt=o.nt||0, span=o.span||2400, PW=o.pw0||150, HH=o.h0||300;
  const m1=mix('#5fb4dc','#2a4a7a',nt), m2=mix('#2f7ab8','#1a2e58',nt);
  ctx.fillStyle=vgrad(yh,yb,[[0,m1],[1,m2]]); ctx.fillRect(cx-span,yh,span*2,yb-yh+2);
  ctx.strokeStyle='rgba(255,255,255,.3)'; ctx.lineWidth=2; for(let i=0;i<9;i++){ const d=i/8, y=lerp(yh+5,yb-8,d*d), w=lerp(.1,.6,d)*PW; for(let j=-7;j<=7;j++){ const x=cx+j*w*2.4+((i*37)%50)*d+Math.sin(G*1.5+i+j)*6; if(k>.05 && Math.abs(x-cx)<lerp(PW*.1,PW,d*d)*k+w) continue; ctx.beginPath(); ctx.moveTo(x-w*.35,y); ctx.quadraticCurveTo(x,y-3-d*4,x+w*.35,y); ctx.stroke(); } }
  ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(cx-span,yh-1,span*2,2);
  if(k<=.01) return;
  const p0=lerp(4,PW,k), p1=lerp(1,PW*.1,k), h0=HH*k, h1=HH*.12*k, sec=o.seco==null?1:o.seco;
  ctx.fillStyle=vgrad(yh,yb,[[0,mix('#8a7a5a','#e8d4a0',sec)],[1,mix('#6a5a40','#c8a870',sec)]]); ctx.beginPath(); ctx.moveTo(cx-p0,yb+2); ctx.lineTo(cx-p1,yh); ctx.lineTo(cx+p1,yh); ctx.lineTo(cx+p0,yb+2); ctx.closePath(); ctx.fill();
  if(nt>0){ ctx.fillStyle=rgba('#1a2448',nt*.45); ctx.fill(); }
  if(sec>.6){ ctx.strokeStyle='rgba(150,110,60,.25)'; ctx.lineWidth=2; for(let i=1;i<7;i++){ const d=i/7, y=lerp(yb,yh,d), w=lerp(p0,p1,d); ctx.beginPath(); ctx.moveTo(cx-w*.5,y); ctx.lineTo(cx-w*.3,y); ctx.moveTo(cx+w*.2,y+3); ctx.lineTo(cx+w*.45,y+3); ctx.stroke(); } }
  for(const d of [-1,1]){
    ctx.fillStyle=vgrad(yb-h0,yb,[[0,mix('#4aa0d0','#2a4a7a',nt)],[1,m2]]); ctx.beginPath(); ctx.moveTo(cx+d*(p0+PW*2.4),yb+2); ctx.quadraticCurveTo(cx+d*(p0+PW*.5),yb-h0*1.02,cx+d*p0,yb-h0); ctx.lineTo(cx+d*p1,yh-h1); ctx.lineTo(cx+d*(p1+PW*.9),yh); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx+d*p0,yb+2); ctx.lineTo(cx+d*p0,yb-h0); ctx.lineTo(cx+d*p1,yh-h1); ctx.lineTo(cx+d*p1,yh); ctx.closePath(); ctx.fillStyle=vgrad(yb-h0,yb,[[0,mix('#a6e4f6','#4a6a9a',nt)],[1,mix('#3f90c8','#22406a',nt)]]); ctx.fill(); ctx.clip();
    ctx.strokeStyle='rgba(255,255,255,.22)'; ctx.lineWidth=3; for(let i=0;i<6;i++){ const q=((i/6+G*.05)%1), x=lerp(cx+d*p0,cx+d*p1,q*.9); ctx.beginPath(); ctx.moveTo(x,lerp(yb,yh,q*.9)); ctx.lineTo(x,lerp(yb-h0,yh-h1,q*.9)); ctx.stroke(); }
    if(o.peixes && k>.5){ for(let i=0;i<4;i++){ const q=.12+i*.17, x=lerp(cx+d*p0,cx+d*p1,q)+d*Math.sin(G*.7+i)*6*(1-q), y=lerp(yb-h0*.5,yh-h1*.5,q)+Math.sin(G*1.3+i*2)*h0*.18*(1-q); peixe(x,y,lerp(1.1,.25,q)*(PW/150),-d,['#ffb04a','#f07a8a','#ffe060','#8fd0a0'][i],i); } }
    ctx.restore();
    ctx.fillStyle='rgba(255,255,255,.85)'; for(let i=0;i<=12;i++){ const q=i/12, x=lerp(cx+d*p0,cx+d*p1,q)+d*Math.sin(G*3+i)*2, y=lerp(yb-h0,yh-h1,q)+Math.sin(G*4+i*1.7)*2, r=lerp(14,2.5,q)*(PW/150); ctx.beginPath(); ctx.ellipse(x+d*r*.3,y,r*1.5,r*.8,0,0,7); ctx.fill(); } } }
// praia da frente (vista de frente, depois do mar)
function praiaFrente(yb,nt){ ctx.fillStyle=vgrad(yb,yb+260,[[0,mix('#ecd2a0','#5a5470',nt||0)],[1,mix('#c8a870','#3a3850',nt||0)]]); ctx.fillRect(-2400,yb,4800,900);
  ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=4; ctx.beginPath(); for(let x=-2400;x<=2400;x+=20) ctx.lineTo(x,yb+3+Math.sin(x*.03+G*2)*2.5); ctx.stroke();
  for(let i=0;i<30;i++) ell(-1000+((i*173)%2000),yb+24+((i*37)%120),3+(i%3)*2,1.6,'rgba(150,110,60,.22)'); }
// quem anda pelo caminho no meio do mar (de frente): d = 0 perto .. 1 lá longe
function caminhante(it,cx,yh,yb,PW,d){ const y=lerp(yb+20,yh+3,d), x=cx+it.l*lerp(PW,PW*.1,d)*.55, s=lerp(.85,.09,Math.sqrt(d));
  if(it.a==='ovelha') animal('ovelha',x,y,s*1.1,1,it.ph); else if(it.a==='camelo') camel(x,y,s*.75,1,true); else if(it.a==='cabrito') cabrito(x,y,s*1.1,1,it.ph); else person(it.a,x,y,{pose:'walk',dir:it.l<0? 1 : -1,s,ph:it.ph}); }

SC.acampamento = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd0a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([40,-170,zc(1.05,300)],[40,-165,zc(1.15,280)],t/9); else setCam([0,-180,1.0],[30,-170,1.15],t/9);
  fundoPraia({ceu:.25,sol:-360,xt:-120});
  layer(.5,()=>colunaNuvem(330,-40,300,0,.95,.8));
  layer(1,()=>{ areia('#ecd2a0','#c8a870',true); tenda(-380,6,1,'#c8604a'); tenda(-190,-4,.8,'#e0b060'); tenda(300,8,.95,'#7a9ac0'); fogueira(40,14,1);
    person('povo1',-60,14,{pose:'sit',dir:1}); person('menina',120,16,{pose:'sit',dir:-1}); person('mamae',170,12,{pose:'sit',dir:-1,ph:1}); animal('ovelha',-270,22,.8,1,1); animal('ovelha',220,30,.7,-1,2); }); };
SC.egito = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([60,-170,zc(1.15,250)],[60,-170,zc(1.25,240)],t/9); else setCam([-60,-180,zc(1.1,400)],[0,-170,zc(1.3,340)],t/9);
  layer(0,()=>{ ceuDeserto(.9); sunDisk2(-380,-260,34); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-290+(i%2)*40,.9,'#ffffff','#dfe6ee',.8); });
  layer(.3,()=>{ ridge(-20,50,.004,2,'#e8cc98','#f0dcb0',3000); piramide(-330,-30,1.3); piramide(-60,-24,.85,'#e8cc98'); piramide(380,-34,1.5); });
  layer(.6,()=>{ palmeira(-520,-10,.7); palmeira(560,-6,.8); });
  layer(1,()=>{ areia('#ecd2a0','#c8a870'); // tijolos
    for(let i=0;i<4;i++) for(let j=0;j<3-i%2;j++){ ctx.fillStyle=(i+j)%2? '#c0704a' : '#b0603e'; rr(-330+j*34+(i%2)*17,-14-i*14,32,13,3); ctx.fill(); }
    const w=(G*14)%120; person('povo1',-200+w*.3,4,{pose:'carry',dir:1}); person('povo2',-40+w*.2,8,{pose:'carry',dir:1,ph:1.5}); person('vovo',-110,4,{pose:'stand',dir:1,sad:true});
    const k=ss(.5,4,t); person('moises',lerp(320,170,k),6,{pose: k<1? 'walk' : 'open',dir:-1,cajado:true});
    if(t>4) { godRays(170,-420,420,.14*ss(4,5,t),G,'#fff0c0'); brilhos(170,-120,60,4); } }); };
SC.coluna = t=>{ const nt=ss(3.6,5.6,t); LIGHT.dx=1; LIGHT.rim=nt>.5? '#ffc080' : '#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([80,-200,zc(1,300)],[80,-200,zc(1.05,290)],t/9); else setCam([0,-200,zc(1.05,420)],[40,-195,zc(1.1,400)],t/9);
  layer(0,()=>{ if(nt>.01) nightSky(nt); else ceuDeserto(.85); if(nt<.5) sunDisk2(-380,lerp(-260,40,nt*2),34); });
  layer(.3,()=>{ ctx.save(); ctx.translate(-(G*12)%600,0); ridge(-20,60,.004,2,mix('#e8cc98','#4a4868',nt),mix('#f0dcb0','#3a3858',nt),3600); ctx.restore(); });
  layer(.6,()=>{ ctx.save(); ctx.translate(-(G*24)%800,0); ridge(0,40,.008,4,mix('#e4c690','#4a4060',nt),mix('#ecd2a0','#3a3450',nt),3600); for(let i=0;i<8;i++) palmeira(-1200+i*520,4,.55); ctx.restore(); });
  layer(1,()=>{ areia(mix('#ecd2a0','#6a6078',nt),mix('#c8a870','#3a3850',nt)); if(nt>.5) glow(300,-150,500,'#ffb050',.25*nt);
    colunaNuvem(330,0,380,nt,1,.9);
    animal('ovelha',-330,14,.8,1,0); person('povo2',-260,6,{pose:'walk',dir:1,ph:.5}); camel(-160,4,.75,1,true); person('mamae',-40,8,{pose:'walk',dir:1,ph:1}); person('menina',10,12,{pose:'walk',dir:1,ph:1.6}); person('moises',110,6,{pose:'walk',dir:1,cajado:true}); cabrito(-90,16,.8,1,2); }); };
SC.menina = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([20,-140,zc(1.4,190)],[20,-145,zc(1.5,180)],t/7); else setCam([0,-160,zc(1.45,260)],[20,-160,zc(1.6,240)],t/7);
  layer(0,()=>{ ceuDeserto(.85); sunDisk2(-380,-250,30); });
  layer(.3,()=>{ ridge(-20,60,.004,2,'#e8cc98','#f0dcb0',3000); colunaNuvem(ep? 150 : 300,-20,420,0,1,.8); });
  layer(1,()=>{ areia('#ecd2a0','#c8a870'); person('mamae',-90,4,{pose: 'stand',dir:1}); person('menina',0,8,{pose:'point',dir:1}); animal('ovelha',ep? 90 : 120,14,.8,-1,1); if(TALK==='menina') brilhos(60,-150,60,4); }); };
SC.beira = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-170,zc(1.05,260)],[-20,-170,zc(1.1,250)],t/9); else setCam([40,-180,zc(1.05,420)],[-20,-175,zc(1.15,380)],t/9);
  const pa=ss(3.5,5.5,t); fundoPraia({ceu:.9,xt:ep? -60 : -160,poeira:ep? -180 : -460,ps:ep? .6 : .9,pa});
  layer(1,()=>{ areia('#ecd2a0','#c8a870',true); tenda(-300,8,.7,'#c8604a');
    person('povo2',-170,8,{pose:'stand',dir:1}); person('mamae',-80,10,{pose:'stand',dir:-1}); person('menina',-30,14,{pose:'stand',dir:-1}); animal('ovelha',40,20,.75,1,1); person('povo1',100,8,{pose:'stand',dir:1}); person('moises',200,6,{pose:'stand',dir:1,cajado:true});
    if(pa>.5){ const q=clamp((pa-.5)*2,0,1); ctx.save(); ctx.globalAlpha=q; interrog(-80,-150+Math.sin(G*3)*4,1); interrog(100,-160+Math.sin(G*3+1)*4,.8); ctx.restore(); } }); };
function interrog(x,y,s,c){ ctx.save(); ctx.font='800 '+Math.round(34*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.strokeText(c||'?',x,y); ctx.fillStyle='#2B3A55'; ctx.fillText(c||'?',x,y); ctx.restore(); }
SC.povo_medo = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-150,zc(1.3,210)],[0,-150,zc(1.35,205)],t/8); else setCam([-20,-160,zc(1.35,300)],[0,-160,zc(1.5,270)],t/8);
  fundoPraia({ceu:.85,xt:ep? -40 : -140,poeira:ep? -150 : -380,ps:ep? .6 : .8});
  layer(1,()=>{ areia('#ecd2a0','#c8a870',true); person('povo1',-150,8,{pose: TALK==='povo1'? 'point' : 'stand',dir:-1,sad:!TALK}); person('povo2',-70,10,{pose:'open',dir:1,sad:true}); person('mamae',10,10,{pose:'stand',dir:1,sad:true}); person('menina',60,16,{pose:'stand',dir:-1});
    person('moises',170,6,{pose:'stand',dir:-1,cajado:true}); }); };
SC.moises_fala = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([0,-160,zc(1.25,230)],[0,-160,zc(1.3,220)],t/8); else setCam([20,-165,zc(1.35,320)],[0,-165,zc(1.45,290)],t/8);
  const k=ss(1,7,t); fundoPraia({ceu:.8,xt:ep? -40 : -140,poeira:ep? -150 : -380,ps:ep? .6 : .8,pa:1-k*.6});
  layer(.5,()=>colunaNuvem(lerp(ep? 260 : 420,ep? -170 : -330,k),-30,300,0,.95,.75)); // a nuvem passa para trás do povo (Êxodo 14:19)
  layer(1,()=>{ areia('#ecd2a0','#c8a870',true); person('povo1',-170,8,{pose:'stand',dir:1,sad:t<3}); person('povo2',-100,10,{pose:'stand',dir:1}); person('mamae',-30,10,{pose:'stand',dir:1}); person('menina',20,16,{pose:'stand',dir:1});
    person('moises',140,6,{pose: TALK==='moises'? 'open' : 'stand',dir:-1,cajado:true}); if(t>3) brilhos(140,-130,50,3); }); };
// de frente: Moisés na praia, o mar na frente
const YH=-250, YB=-10;
const EX=(a,b)=>W<700? b : a; // posição no computador/deitado, posição no celular em pé
function camFrente(t,z0,z1,d){ const ep=W<700; if(ep) setCam([0,-150,zc(z0*.95,210)],[0,-150,zc(z1*.95,200)],t/d); else setCam([0,-170,zc(z0,380)],[0,-165,zc(z1,340)],t/d); }
SC.deus_fala = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.8; camFrente(t,1,1.1,8);
  layer(0,()=>{ sky('#7a6aa8','#e8a8a0','#fbd8b0'); glow(0,-300,500,'#fff4c8',.5); godRays(0,-700,900,.25,G,'#fff0c0'); });
  layer(1,()=>{ marFrente(0,YH,YB,0,{nt:.2}); praiaFrente(YB,.1); person('moises',-40,90,{pose:'lookup',dir:1,up:true,cajado:true}); brilhos(-40,-60,70,4); person('menina',EX(-170,90),110,{pose:'stand',dir:EX(1,-1)}); person('mamae',EX(-230,140),100,{pose:'stand',dir:EX(1,-1)}); }); };
SC.mar_abre = t=>{ LIGHT.dx=1; LIGHT.rim='#c8d8ff'; LIGHT.rimA=.6; camFrente(t,1,.95,10); const l=SCRIPT[P.idx], k=ease(ss(1.2,Math.max(4,(l.dur||9)-1.6),t));
  layer(0,()=>{ nightSky(1); lua(-330,-330,24); });
  layer(1,()=>{ marFrente(0,YH,YB,k,{nt:.75,seco:.4}); praiaFrente(YB,.7); glow(-90,-30,240,'#ffb050',.25);
    vento(.9,-700,500,-420,-60); person('moises',EX(-120,-80),80,{pose:'point',dir:1,cajado:true,cajadoA:.7}); glow(-60,-30,60,'#fff4c8',.4); if(W>=700) person('povo1',-300,110,{pose:'stand',dir:1}); person('menina',EX(220,100),120,{pose:'stand',dir:-1}); person('mamae',EX(280,150),110,{pose:'stand',dir:-1}); }); };
SC.chao_seco = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6c0'; LIGHT.rimA=.65; camFrente(t,.95,1.1,8);
  layer(0,()=>{ sky('#f0a8a0','#fbd0a8','#fff0c8'); glow(0,-260,300,'#fff0c0',.6); });
  layer(1,()=>{ marFrente(0,YH,YB,1,{seco:ss(0,3,t),peixes:true}); praiaFrente(YB); brilhos(0,-60,90,6); brilhos(0,-160,50,4,2);
    person('moises',EX(-150,-110),80,{pose:'armsup',dir:1,cajado:true}); person('menina',EX(150,90),110,{pose:'point',dir:-1}); person('mamae',EX(220,140),100,{pose:'open',dir:-1}); }); };
const FILA=[{a:'moises',l:-.1},{a:'povo1',l:.5},{a:'ovelha',l:-.5},{a:'mamae',l:.3},{a:'menina',l:-.3},{a:'camelo',l:.1},{a:'cabrito',l:-.6},{a:'povo2',l:.55},{a:'vovo',l:-.4},{a:'menino',l:.2},{a:'ovelha',l:.6},{a:'povo1',l:-.2}].map((it,i)=>({...it,ph:i*.7}));
SC.travessia = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; camFrente(t,1,1.08,9);
  layer(0,()=>{ ceuDeserto(1); sunDisk2(360,-320,30); });
  layer(1,()=>{ marFrente(0,YH,YB,1,{peixes:true}); praiaFrente(YB);
    const L=FILA.map((it,i)=>({it,d:((t*.05+i/FILA.length)%1)})).sort((a,b)=>b.d-a.d); for(const {it,d} of L) caminhante(it,0,YH,YB+60,150,d); }); };
SC.peixinhos = t=>{ LIGHT.dx=1; LIGHT.rim='#e0f4ff'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-160,zc(1.3,200)],[0,-160,zc(1.35,195)],t/7); else setCam([0,-170,zc(1.4,300)],[0,-170,zc(1.5,270)],t/7);
  layer(0,()=>{ ceuDeserto(1); });
  layer(1,()=>{ // a parede de água, bem alta, atrás do caminho
    ctx.fillStyle=vgrad(-560,0,[[0,'#bfeefa'],[.5,'#5fb4dc'],[1,'#2f7ab8']]); ctx.fillRect(-2000,-560,4000,560);
    ctx.save(); ctx.globalCompositeOperation='lighter'; for(let i=0;i<8;i++){ const x=-700+i*200+Math.sin(G*.5+i)*30; ctx.fillStyle='rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(x,-560); ctx.lineTo(x+60,-560); ctx.lineTo(x-20,0); ctx.lineTo(x-70,0); ctx.closePath(); ctx.fill(); } ctx.restore();
    ctx.fillStyle='rgba(255,255,255,.85)'; for(let x=-2000;x<2000;x+=26) ell(x,-560+Math.sin(x*.05+G*3)*4,18,9,'rgba(255,255,255,.85)');
    for(let i=0;i<10;i++){ const k=((G*.3+i*.31)%1); ell(-600+i*130+Math.sin(G+i)*10,-k*520,3+i%3,3+i%3,'rgba(255,255,255,.55)'); }
    const P2=[[-260,-300,1.4,'#ffb04a'],[-120,-200,1.2,'#f07a8a'],[30,-330,1.6,'#ffe060'],[160,-160,1.3,'#8fd0a0'],[300,-280,1.5,'#b8a0f0'],[-400,-140,1.1,'#ffe060'],[440,-380,1.2,'#f07a8a']];
    P2.forEach(([x,y,s,c],i)=>{ const dx=Math.sin(G*.6+i)*40; peixe(x+dx,y+Math.sin(G*1.4+i)*8,s,Math.cos(G*.6+i)>0? 1 : -1,c,i); });
    peixe(-10,-130+Math.sin(G*2)*5,1.8,-1,'#ffb04a',3);
    ctx.fillStyle=vgrad(0,300,[[0,'#e8d4a0'],[1,'#c8a870']]); ctx.fillRect(-2000,-6,4000,800); for(let i=0;i<20;i++) ell(-800+((i*173)%1600),20+((i*37)%80),8+(i%3)*4,3,'rgba(150,110,60,.25)');
    ell(-500,10,18,8,'#f2a0b0'); ell(420,24,14,6,'#f8d8a0'); // conchinhas
    person('mamae',-90,8,{pose:'walk',dir:1}); person('menina',20,12,{pose: TALK==='menina'? 'point' : 'walk',dir:-1}); cabrito(120,16,.8,1,1); }); };
SC.outro_lado = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6c0'; LIGHT.rimA=.7; camFrente(t,1,1.05,9); const k=1-ease(ss(1,6,t));
  layer(0,()=>{ sky('#f6b8a0','#fbd8b0','#fff0c8'); sunDisk2(-340,-270,34); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-330+(i%2)*40,.9,'#ffffff','#f0d8d0',.8); });
  layer(1,()=>{ marFrente(0,YH,YB,k,{}); praiaFrente(YB); if(k>.05 && k<.95){ for(let i=0;i<10;i++) ell(lerp(-150,150,i/9),YB-20-Math.abs(Math.sin(G*6+i))*30*k,10,6,'rgba(255,255,255,.7)'); }
    if(W>=700) person('povo1',-300,100,{pose:'armsup',dir:1}); person('mamae',EX(-200,-140),110,{pose:'stand',dir:1}); person('menina',EX(-140,-85),120,{pose:'armsup',dir:1,ph:1}); animal('ovelha',EX(-60,-20),130,.8,1,2);
    person('moises',EX(100,60),90,{pose:'stand',dir:-1,cajado:true}); person('vovo',EX(200,125),110,{pose:'open',dir:-1}); if(W>=700) person('menino',260,120,{pose:'armsup',dir:-1}); if(t>5) coracoes(0,-20,3); }); };
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700; if(ep) setCam([0,-170,zc(1.1,250)],[0,-170,zc(1.15,240)],t/9); else setCam([0,-175,zc(1.1,380)],[0,-170,zc(1.3,320)],t/9);
  fundoPraia({ceu:1,terra:false}); layer(.4,()=>colunaNuvem(ep? 120 : 380,-40,320,0,.9,.7));
  layer(1,()=>{ areia('#ecd2a0','#c8a870',true); const b=i=>Math.abs(Math.sin(G*4+i))*8;
    person('povo2',-260,8-b(0),{pose:'armsup',dir:1}); person('mamae',-150,10-b(1),{pose:'armsup',dir:1,ph:1}); pandeiro(-150+28*.9,10-b(1)-92,1.1); person('menina',-70,14-b(2),{pose:'armsup',dir:-1,ph:2});
    person('moises',40,6,{pose:'open',dir:-1,cajado:true}); person('menino',120,14-b(3),{pose:'armsup',dir:-1}); person('vovo',200,8,{pose:'open',dir:-1}); animal('ovelha',280,18,.8,-1,1);
    notas(-60,-150,4); coracoes(120,-150,2); }); };
//@@ROTEIRO
const CH=[ 'Saindo do Egito', 'Presos na beira do mar', 'O mar se abre', 'Do outro lado' ];
const N=(t)=>({who:'Narrador',text:t}), MOI=t=>({who:'Moisés',text:t,talk:'moises'}), DEUS=t=>({who:'Deus',text:t}), POV=t=>({who:'O povo',text:t,talk:'povo1'}), MEN=t=>({who:'Menina',text:t,talk:'menina'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'egito', ...N('O povo de Deus vivia no Egito e trabalhava muito, sem descanso. Deus chamou Moisés para levar o povo para uma terra nova. (Êxodo 1:13-14; 3:10)')},
  {sc:'coluna', ...N('De dia, Deus ia na frente numa coluna de nuvem. De noite, numa coluna de fogo, para iluminar o caminho. (Êxodo 13:21)')},
  {sc:'menina', ...MEN('Olha, mamãe! A nuvem de Deus está mostrando o caminho! (Êxodo 13:22)')},
  {card:1},
  {sc:'beira', ...N('O povo chegou na beira do mar. Mas, lá atrás, vinha o faraó com muitos carros, querendo levar todo mundo de volta. (Êxodo 14:9-10)')},
  {sc:'povo_medo', ...POV('Moisés! Na frente tem o mar, e atrás vem o faraó! E agora? (Êxodo 14:11)')},
  {sc:'moises_fala', ...MOI('Não tenham medo! Fiquem firmes e vejam o que Deus vai fazer hoje. Deus vai lutar por vocês! (Êxodo 14:13-14)')},
  {card:2},
  {sc:'deus_fala', ...DEUS('Moisés, levante o seu cajado e estenda a mão sobre o mar. (Êxodo 14:16)')},
  {sc:'mar_abre', ...N('Moisés levantou o cajado e estendeu a mão sobre o mar. E Deus mandou um vento forte a noite inteira, e o mar se abriu em dois! (Êxodo 14:16, 21-22)')},
  {sc:'chao_seco', ...N('E o chão no meio do mar ficou sequinho! (Êxodo 14:22)')},
  {card:3},
  {sc:'travessia', ...N('O povo atravessou pelo meio do mar, no chão seco: os papais, as mamães, as crianças e até os bichinhos! (Êxodo 14:22)')},
  {sc:'peixinhos', ...MEN('Tem peixinho olhando a gente pela parede de água! (Êxodo 14:22)')},
  {sc:'outro_lado', ...N('Quando todos chegaram do outro lado, a água voltou para o seu lugar. O povo estava salvo! (Êxodo 14:28-30)')},
  {summary:true, sc:'festa', ...N('O povo cantou e agradeceu a Deus, e confiou em Deus e em Moisés. (Êxodo 14:31; 15:1)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], acampamento:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], egito:[[57,60,64],[53,57,60],[55,59,62],[60,64,67]],
  coluna:[[60,64,67,72],[65,69,72,76],[62,65,69,74],[67,71,74,79]], menina:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[60,64,67,72]], beira:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  povo_medo:[[57,60,64],[52,55,59],[53,57,60],[55,59,62]], moises_fala:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]], deus_fala:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  mar_abre:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[60,64,67,72]], chao_seco:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], travessia:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  peixinhos:[[64,67,71,76],[60,64,67,72],[65,69,72,77],[67,71,74,79]], outro_lado:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: O Caminho no Mar (3 fases, cada uma de um jeito) =================
   Fase 1 · Siga a nuvem: a nuvem de Deus vai na frente; a criança ARRASTA o povo atrás dela, por 3 oásis (seguir).
   Fase 2 · Abra o mar: a criança DESLIZA o dedo de cima para baixo no meio do mar, 3 vezes; o vento sopra e o mar abre (deslizar).
   Fase 3 · Todos atravessam: TOQUE em cada pessoa e bichinho na margem; ele atravessa no chão seco, contando até 8 (tocar e contar).
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Siga a nuvem', voice:['r1','Agora é a sua vez! Fase um: arraste o povo atrás da nuvem de Deus, até cada oásis.'] },
  { name:'Fase 2 · Abra o mar', voice:['r2','Fase dois: deslize o dedo de cima para baixo, no meio do mar, para o vento soprar!'] },
  { name:'Fase 3 · Todos atravessam', voice:['r3','Fase três: toque em cada pessoa e em cada bichinho, para atravessar o mar. Vamos contar até oito!'] },
];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const VWv=()=>Math.min(W,720*innerWidth/innerHeight), X0=()=>(W-VWv())/2, VX=f=>X0()+f*VWv(), estreita=()=>VWv()<700; // parte da tela que aparece de verdade
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2, drag:null,
    alvo:1, base:0, est:'vai', n1:0, chT:0, nx:0, ny:0, px:0, py:0, avisou:false,
    n2:0, abre:0, abreAlvo:0, sw:null, trilha:[], ventoT:0,
    itens:[], n3:0 });
  cam.x=0; cam.y=-150; cam.z=1;
  if(n===1){ const [x,y]=oasisPos(0); GS.px=x; GS.py=y; const [a,b]=oasisPos(0); GS.nx=a+60*U(); GS.ny=b; }
  if(n===3){ GS.itens=['povo1','mamae','menina','menino','vovo','ovelha','camelo','cabrito'].map((a,i)=>({a,i,est:'espera',t:0,wob:0,ph:i*.8})); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🌴 '+g.n1+' / 3') : (n===2? ('🌬️ '+g.n2+' / 3') : ('👣 '+g.n3+' / 8')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }
// sopro de vento (ruído filtrado)
function ventoSom(){ if(!AC||!noiseBuf) return; const t0=AC.currentTime, s=AC.createBufferSource(); s.buffer=noiseBuf; const f=AC.createBiquadFilter(); f.type='bandpass'; f.Q.value=1.2; f.frequency.setValueAtTime(300,t0); f.frequency.linearRampToValueAtTime(1100,t0+.6); f.frequency.linearRampToValueAtTime(400,t0+1.6);
  const g=AC.createGain(); g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(.32,t0+.3); g.gain.linearRampToValueAtTime(0,t0+1.7); s.connect(f); f.connect(g); g.connect(musicGain); s.start(t0); s.stop(t0+1.8); }

/* ----- fase 1: siga a nuvem ----- */
function oasisPos(i){ const P= estreita()? [[.5,.86],[.27,.66],[.73,.5],[.3,.33]] : (deitado()? [[.1,.8],[.36,.56],[.63,.82],[.88,.56]] : [[.1,.8],[.36,.52],[.63,.78],[.88,.5]]); return [VX(P[i][0]), P[i][1]*H]; }
const SP=()=>(estreita()? .5 : .62)*U(); // tamanho do povo
const RG=()=>62*U();  // área para pegar o povo
const ROK=()=>95*U(); // perto o bastante do oásis
function nuvemAlvo(i){ const [x,y]=oasisPos(i); return [x+(estreita()? 52 : 70)*U(), y-6*U()]; }
function povoNaBase(){ const [x,y]=oasisPos(GS.base); GS.px=x; GS.py=y; }
function chegouOasis(){ const g=GS; g.n1++; g.base=g.alvo; g.est='chegou'; g.chT=0; hud(); [74,79,83].forEach((m,i)=>pluck(m,.06,i*.1)); const [x,y]=oasisPos(g.alvo); g.px=x; g.py=y;
  if(g.n1>=3) finishPhase(); else if(g.n1===1) gsay('r6','Chegamos no oásis! Tem água fresquinha.',true); else gsay('r7','Muito bem! A nuvem vai na frente.',true); }
function oasis(x,y,s,ok,ativo){ ctx.save(); if(ativo) glow(x,y,110*s,'#fff4b0',.25+.12*Math.sin(G*4)); shade(x,y,62*s,20*s,'#7cc8e8','#3f90c8'); ell(x-14*s,y-5*s,26*s,6*s,'rgba(255,255,255,.4)');
  ell(x-60*s,y+4*s,16*s,7*s,'#7aa858'); ell(x+58*s,y+2*s,18*s,8*s,'#6a9a48'); palmeira(x-46*s,y-4*s,.5*s); palmeira(x+50*s,y-8*s,.42*s); if(ok){ brilhos(x,y-30*s,50*s,3); ell(x+20*s,y+12*s,5*s,5*s,'#f07a8a'); ell(x-24*s,y+14*s,5*s,5*s,'#ffe060'); } ctx.restore(); }
function povoGrupo(x,y,s,anda){ const pose=anda? 'walk' : 'stand'; animal('ovelha',x-46*s,y+6*s,.75*s,1,1); person('mamae',x-26*s,y,{pose,dir:1,s:s*.95}); person('menina',x+2*s,y+8*s,{pose,dir:1,s,ph:1}); person('moises',x+30*s,y-2*s,{pose,dir:1,s,cajado:true}); }
/* ----- fase 2: abra o mar ----- */
function mar2(){ const v=estreita(); return { cx:W/2, yh:H*(v? .3 : .26), yb:H*(v? .7 : .7), pw:(v? .2 : .13)*VWv(), hh:H*(v? .3 : .34) }; }
/* ----- fase 3: todos atravessam ----- */
function lay3(){ const v=estreita(), u=U();
  if(v){ const cx=W/2, top=H*.38, bot=H*.74, xs=[.14,.38,.62,.86];
    return { v, cx, top, bot, pw:VWv()*.17, ent:[cx,top-4*u], sai:[cx,bot+30*u], s:.56*u, home:i=>[VX(xs[i%4]),H*(i<4? .2 : .33)], dest:i=>[VX(xs[i%4]),H*(i<4? .84 : .95)] }; }
  const cy=H*(deitado()? .6 : .58), xl=VX(.26), xr=VX(.74);
  return { v, cy, xl, xr, ph:H*.11, ent:[xl-10*u,cy+H*.06], sai:[xr+10*u,cy+H*.06], s:.78*u, home:i=>[VX([.07,.18][i%2]),H*[.36,.54,.72,.9][i>>1]], dest:i=>[VX([.82,.93][i%2]),H*[.36,.54,.72,.9][i>>1]] }; }
function posItem(it,L){ const h=L.home(it.i), d=L.dest(it.i); if(it.est==='espera') return h; if(it.est==='ok') return d;
  const pts=[h,L.ent,L.sai,d], seg=[]; let tot=0; for(let i=0;i<3;i++){ const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); seg.push(l); tot+=l; }
  let q=it.t*tot; for(let i=0;i<3;i++){ if(q<=seg[i]||i===2){ const k=seg[i]? clamp(q/seg[i],0,1) : 1; return [lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)]; } q-=seg[i]; } return d; }
function centroItem(it,L){ const [x,y]=posItem(it,L); return [x,y-(it.a==='camelo'? 46 : 36)*L.s]; }
const RI=()=>44*U();
function desenhaItem(it,L){ const [x,y]=posItem(it,L), s=L.s, anda=it.est==='anda', sh=it.wob>0? Math.sin(G*50)*5 : 0; const dir= anda? (L.v? 1 : 1) : (it.est==='ok'? -1 : 1);
  if(it.est==='espera') glow(x,y-30*s,70*s,'#fff7d0',.12+.08*Math.sin(G*3+it.i));
  if(it.a==='ovelha') animal('ovelha',x+sh,y,s*1.1,dir,it.ph); else if(it.a==='camelo') camel(x+sh,y,s*.62,dir,anda); else if(it.a==='cabrito') cabrito(x+sh,y,s*1.1,dir,it.ph);
  else person(it.a,x+sh,y,{pose: anda? 'walk' : (it.est==='ok'? 'armsup' : 'stand'),dir,s,ph:it.ph}); }
// conta em voz alta (cada número tem a sua gravação)
function conta(n){ [()=>gsay('n1','Um!',true),()=>gsay('n2','Dois!',true),()=>gsay('n3','Três!',true),()=>gsay('n4','Quatro!',true),()=>gsay('n5','Cinco!',true),()=>gsay('n6','Seis!',true),()=>gsay('n7','Sete!',true),()=>gsay('n8','Oito!',true)][n-1](); }

function alvosJogo(){ const g=GS, u=U(); // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1) return { drag: g.est==='espera' && !g.finished? [[[g.px,g.py-30*u],oasisPos(g.alvo)]] : [], r:RG() };
  if(g.phase===2){ const M=mar2(); return { drag: !g.finished && g.n2<3 && Math.abs(g.abre-g.abreAlvo)<.05? [[[M.cx,M.yh+20*u],[M.cx,M.yb-10*u]]] : [], r:60*u }; }
  const L=lay3(); return { tap: g.itens.filter(it=>it.est==='espera').map(it=>centroItem(it,L)), r:RI() }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ if(Math.hypot(w.sx-g.px,w.sy-(g.py-30*u))<RG()*1.3){ g.drag={povo:true, ox:g.px-w.sx, oy:g.py-w.sy}; pluck(76,.04); } return; }
  if(g.phase===2){ g.sw={x0:w.sx,y0:w.sy,x:w.sx,y:w.sy}; g.trilha=[[w.sx,w.sy]]; return; }
  const L=lay3(); let best=null, bd=RI()*1.25; for(const it of g.itens){ if(it.est!=='espera') continue; const [x,y]=centroItem(it,L); const d=Math.hypot(w.sx-x,w.sy-y); if(d<bd){ bd=d; best=it; } }
  if(best){ best.est='anda'; best.t=0; g.n3++; hud(); pluck(72+g.n3*1.5|0,.06); conta(g.n3); }
  else { pluck(55,.04); gsay('r13','Toque nas pessoas e nos bichinhos que estão esperando.'); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game') return; const w=toWorld(e), g=GS;
  if(g.drag && g.drag.povo){ g.px=clamp(w.sx+g.drag.ox,VX(.04),VX(.96)); g.py=clamp(w.sy+g.drag.oy,H*.18,H*.97); }
  if(g.sw){ g.sw.x=w.sx; g.sw.y=w.sy; g.trilha.push([w.sx,w.sy]); if(g.trilha.length>30) g.trilha.shift(); } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, u=U();
  if(g.drag && g.drag.povo){ g.drag=null; if(g.est==='chegou'||g.finished) return; const [ox,oy]=oasisPos(g.alvo); const d=Math.hypot(g.px-ox,g.py-oy);
    if(d<ROK()){ if(g.est==='espera') chegouOasis(); else { g.px=ox; g.py=oy; } }
    else if(g.est==='espera' && d>ROK()*1.6){ g.badBy[0]+=.25; pluck(55,.05); gsay('r5','Leve o povo até onde a nuvem está!'); } return; }
  if(g.sw){ const s=g.sw; g.sw=null; const dx=s.x-s.x0, dy=s.y-s.y0, M=mar2(); if(g.finished||g.n2>=3) return;
    if(dy>H*.15 && Math.abs(dx)<dy*.9){ if(Math.abs(g.abre-g.abreAlvo)>.2) return; g.n2++; g.abreAlvo=g.n2/3; g.ventoT=2.2; ventoSom(); hud(); [67,72,76].forEach((m,i)=>pluck(m,.05,i*.12));
      if(g.n2===1) gsay('r9','Isso! O vento começou a soprar.',true); else if(g.n2===2) gsay('r10','O mar está abrindo! Mais uma vez!',true); }
    else if(Math.hypot(dx,dy)>25*u){ g.badBy[1]+=.25; pluck(55,.05); gsay('r12','Deslize o dedo de cima para baixo, no meio do mar.'); }
    else gsay('r12','Deslize o dedo de cima para baixo, no meio do mar.'); } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; if(g.finished) return; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r8','Deus mostrou o caminho até o fim!',true); g.fimFala=Math.max(3.2,(REC_DUR.r8||2.5)+.8); }
  else if(g.phase===2){ gsay('r11','O mar se abriu! E o chão ficou sequinho!',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||3)+.8); }
  else gsay('r14','Todos atravessaram! Deus abriu o caminho no mar!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; g.drag=null; g.sw=null; if(g.phase===1){ povoNaBase(); if(g.est!=='vai'){ [g.nx,g.ny]=nuvemAlvo(g.est==='espera'? g.alvo : g.base); } } } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r14||3.5)+1.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_moises_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ if(g.est==='vai' && g.banner<1.4){ const [tx,ty]=nuvemAlvo(g.alvo), d=Math.hypot(tx-g.nx,ty-g.ny), v=260*U()*dt;
      if(d<=v){ g.nx=tx; g.ny=ty; g.est='espera'; pluck(84,.05); pluck(88,.04,.12); const [ox,oy]=oasisPos(g.alvo);
        if(!g.drag && Math.hypot(g.px-ox,g.py-oy)<ROK()) chegouOasis(); else if(!g.avisou){ g.avisou=true; gsay('r4','A nuvem parou! Arraste o povo até lá.',true); } }
      else { g.nx+=(tx-g.nx)/d*v; g.ny+=(ty-g.ny)/d*v; } }
    if(g.est==='chegou' && !g.finished){ g.chT+=dt; if(g.chT>1.8){ g.alvo++; g.est='vai'; } } }
  if(g.phase===2){ g.abre=Math.min(g.abreAlvo,g.abre+dt*.45); if(g.ventoT>0) g.ventoT-=dt; if(g.n2>=3 && g.abre>=.999 && !g.finished) finishPhase(); }
  if(g.phase===3){ for(const it of g.itens){ if(it.wob>0) it.wob-=dt; if(it.est==='anda'){ it.t=Math.min(1,it.t+dt/2.6); if(it.t>=1){ it.est='ok'; pluck(84,.04); } } }
    if(!g.finished && g.itens.every(it=>it.est==='ok')) finishPhase(); }
}
function gameDraw(){ const g=GS, u=U(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ ctx.fillStyle=vgrad(0,H*.3,[[0,'#7cc6ec'],[1,'#fbe7c4']]); ctx.fillRect(0,0,W,H); sunDisk2(VX(.85),H*.08,26*u);
    ctx.fillStyle=vgrad(H*.22,H,[[0,'#f0dcb0'],[1,'#d8b47c']]); ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,H*.24+Math.sin(x*.008)*14+Math.sin(x*.021)*6); ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
    for(let i=0;i<14;i++){ const x=((i*271)%1000)/1000*W, y=H*(.3+((i*137)%600)/1000); ell(x,y,40*u,6*u,'rgba(200,160,100,.18)'); }
    // trilha pontilhada até o próximo oásis
    if(!g.finished){ const [ax,ay]=oasisPos(g.base), [bx,by]=oasisPos(Math.min(3,g.alvo)); ctx.save(); ctx.strokeStyle='rgba(150,110,60,.35)'; ctx.lineWidth=6; ctx.setLineDash([4,14]); ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke(); ctx.restore(); }
    const so=(estreita()? .62 : .8)*u; for(let i=1;i<=3;i++){ const [x,y]=oasisPos(i); oasis(x,y,so,i<=g.n1,i===g.alvo && g.est==='espera'); }
    const [sx,sy]=oasisPos(0); ell(sx,sy+4*u,40*u,10*u,'rgba(150,110,60,.2)');
    const items=[{y:g.py,f:()=>povoGrupo(g.px,g.py,SP(),!!(g.drag))},{y:g.ny,f:()=>colunaNuvem(g.nx,g.ny,330,0,.95,.5*u*(estreita()? .85 : 1))}].sort((a,b)=>a.y-b.y); items.forEach(i=>i.f());
    if(g.est==='espera' && !g.drag && !g.finished){ const hy=g.py-60*u+Math.sin(G*6)*6; ctx.save(); ctx.font=Math.round(40*u)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',g.px+30*u,hy); ctx.restore(); glow(g.px,g.py-30*u,RG()*1.2,'#fff4b0',.15+.1*Math.sin(G*5)); }
    if(g.est==='chegou'||g.finished) coracoes(g.px,g.py-80*u,2); }
  else if(g.phase===2){ const M=mar2(), nt=.35;
    ctx.fillStyle=vgrad(0,M.yh,[[0,'#4a4a7a'],[1,'#e8a8a0']]); ctx.fillRect(0,0,W,M.yh+2); lua(VX(.82),H*.09,16*u);
    marFrente(M.cx,M.yh,M.yb,g.abre,{nt,pw0:M.pw,h0:M.hh,span:W,seco:clamp((g.abre-.6)*2.5,0,1),peixes:true});
    ctx.fillStyle=vgrad(M.yb,H,[[0,'#d8bc8a'],[1,'#a88a5a']]); ctx.fillRect(0,M.yb,W,H-M.yb); ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=4; ctx.beginPath(); for(let x=0;x<=W;x+=20) ctx.lineTo(x,M.yb+3+Math.sin(x*.03+G*2)*2.5); ctx.stroke();
    const sm=(estreita()? .62 : .85)*u, mx=VX(estreita()? .16 : .14), my=H*.97; person('moises',mx,my,{pose: g.n2>0? 'point' : 'hold',dir:1,s:sm,cajado:true,cajadoA:g.n2>0? .7 : 0});
    person('mamae',VX(estreita()? .8 : .84),my-4*u,{pose:'stand',dir:-1,s:sm*.95}); person('menina',VX(estreita()? .9 : .9),my,{pose: g.finished? 'armsup' : 'stand',dir:-1,s:sm});
    if(g.ventoT>0) vento(Math.min(1,g.ventoT),X0()-100,X0()+VWv(),M.yh-40,M.yb);
    if(g.trilha.length>1){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=10*u; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath(); g.trilha.forEach(([x,y],i)=>i? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke(); ctx.restore(); }
    if(!g.sw && !g.finished && g.banner<=0 && Math.abs(g.abre-g.abreAlvo)<.05){ const k=(G*.7)%1, y0=M.yh+20*u, y1=M.yb-10*u; ctx.save(); ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=6; ctx.setLineDash([6,12]); ctx.beginPath(); ctx.moveTo(M.cx,y0); ctx.lineTo(M.cx,y1); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle='rgba(255,255,255,.7)'; ctx.beginPath(); ctx.moveTo(M.cx-16,y1-10); ctx.lineTo(M.cx+16,y1-10); ctx.lineTo(M.cx,y1+10); ctx.closePath(); ctx.fill(); ctx.font=Math.round(44*u)+'px sans-serif'; ctx.textAlign='center'; ctx.globalAlpha=Math.sin(k*Math.PI); ctx.fillText('👆',M.cx+14*u,lerp(y0,y1,k)+30*u); ctx.restore(); }
    for(let i=0;i<3;i++){ const on=i<g.n2, x=VX(.5)+(i-1)*36*u, y=M.yb+30*u; ell(x,y,12*u,12*u,on? '#bfeefa' : 'rgba(255,255,255,.45)'); if(on) glow(x,y,26*u,'#e0f8ff',.5); }
    if(g.finished) brilhos(M.cx,(M.yh+M.yb)/2,90*u,6); }
  else { const L=lay3();
    ctx.fillStyle=vgrad(0,H,[[0,'#f0dcb0'],[1,'#dcc08c']]); ctx.fillRect(0,0,W,H);
    if(L.v){ // em pé: o caminho desce pelo meio, água dos dois lados
      const x0=L.cx-L.pw, x1=L.cx+L.pw; for(const [a,b,d] of [[X0()-20,x0,1],[x1,X0()+VWv()+20,-1]]){ ctx.fillStyle=vgrad(L.top,L.bot,[[0,'#5fb4dc'],[1,'#2f7ab8']]); ctx.fillRect(a,L.top,b-a,L.bot-L.top);
        const fx=d>0? b-26*U() : a; ctx.fillStyle='rgba(191,238,250,.7)'; ctx.fillRect(fx,L.top,26*U(),L.bot-L.top); ctx.fillStyle='rgba(255,255,255,.85)'; for(let y=L.top;y<L.bot;y+=18) ell(d>0? b : a,y+Math.sin(G*3+y*.1)*2,7,10,'rgba(255,255,255,.85)');
        for(let i=0;i<2;i++) peixe((a+b)/2+Math.sin(G*.8+i+d)*((b-a)*.25),L.top+(L.bot-L.top)*(.3+i*.4),.9*U(),Math.cos(G*.8+i+d)>0? 1 : -1,i? '#ffb04a' : '#f07a8a',i); }
      ctx.fillStyle='rgba(150,110,60,.18)'; for(let y=L.top+20;y<L.bot;y+=34) ell(L.cx,y,L.pw*.4,4,'rgba(150,110,60,.18)'); }
    else { const y0=L.cy-L.ph, y1=L.cy+L.ph*1.15;
      ctx.fillStyle=vgrad(0,y0,[[0,'#2f7ab8'],[1,'#5fb4dc']]); ctx.fillRect(L.xl,0,L.xr-L.xl,y0); ctx.fillStyle='rgba(191,238,250,.75)'; ctx.fillRect(L.xl,y0-34*U(),L.xr-L.xl,34*U());
      for(let x=L.xl;x<L.xr;x+=20) ell(x,y0-34*U()+Math.sin(G*3+x*.1)*2,11,6,'rgba(255,255,255,.85)');
      ctx.fillStyle=vgrad(y1,H,[[0,'#5fb4dc'],[1,'#2f7ab8']]); ctx.fillRect(L.xl,y1,L.xr-L.xl,H-y1); for(let x=L.xl;x<L.xr;x+=20) ell(x,y1+Math.sin(G*3+x*.1)*2,11,6,'rgba(255,255,255,.85)');
      for(let i=0;i<3;i++) peixe(lerp(L.xl,L.xr,.2+i*.3)+Math.sin(G*.7+i)*40,y0*(.35+.2*(i%2)),.9*U(),Math.cos(G*.7+i)>0? 1 : -1,['#ffb04a','#f07a8a','#ffe060'][i],i);
      peixe(lerp(L.xl,L.xr,.5)+Math.sin(G*.6)*60,lerp(y1,H,.55),1*U(),Math.cos(G*.6)>0? 1 : -1,'#8fd0a0',4);
      ctx.fillStyle='rgba(150,110,60,.18)'; for(let x=L.xl+20;x<L.xr;x+=40) ell(x,L.cy+L.ph*.4,8,3,'rgba(150,110,60,.2)'); }
    const ord=g.itens.slice().sort((a,b)=>posItem(a,L)[1]-posItem(b,L)[1]); for(const it of ord) desenhaItem(it,L);
    if(g.finished){ const [x,y]=L.dest(0); brilhos(L.v? W/2 : VX(.875),L.v? H*.9 : H*.6,90*u,6); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.est==='espera'? '👆 Arraste o povo até a nuvem' : (g.est==='vai'? '☁️ A nuvem vai na frente...' : '')) : (g.phase===2? (g.sw? '' : '👇 Deslize de cima para baixo') : '👆 Toque em quem está esperando');
    if(msg){ const my= (g.phase===3 && estreita())? H*.1+10 : (g.phase===1 && estreita()? H*.1+10 : H*.96); ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,VWv()-40), by=innerHeight<=520? H*.56 : H*.24; /* celular deitado: a legenda fica no alto, então o título da fase desce */ ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 '+(VWv()<420? 22 : 25)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_moises_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
