//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  crianca:{ robe:['#ffd27a','#d9a441'], sash:'#c0503a', skin:['#f6cfa6','#e2ab7c'], hair:'#6b4423', s:.62 },
  crianca2:{ robe:['#ff9db0','#d9607a'], sash:'#ffffff', skin:['#c98f62','#a8714a'], hair:'#241b14', s:.58 },
  povo1:{ robe:['#c9b48a','#9a845a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', s:.9 },
  pai:{ robe:['#c97a48','#8e4e26'], sash:'#f2c24a', skin:['#e2ab7c','#c48a5a'], hair:'#c8c0b4', beard:true, beardC:'#e4ded4', s:1.04 },
  filho:{ robe:['#5fa8d8','#3a78a8'], sash:'#f2c24a', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', s:.9 },
  filho_pobre:{ robe:['#b0a288','#7e705a'], sash:'#6b5a44', skin:['#e8b88e','#c98f62'], hair:'#5a3a22', s:.9 },
  filho_festa:{ robe:['#e0505e','#a82a3c'], sash:'#f2c24a', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', s:.9 },
  irmao:{ robe:['#8fa86a','#5f7a42'], sash:'#6b4423', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', s:.98 },
  servo1:{ robe:['#e8dcc0','#bfae88'], sash:'#5f9a4c', skin:['#c98f62','#a8714a'], hair:'#241b14', cap:'#7fb0a0', s:.92 },
  servo2:{ robe:['#d8b06a','#a8803a'], sash:'#c0503a', skin:['#8a5a3a','#6a4028'], hair:'#1a120c', scarf:'#f4ecd8', s:.88 },
//@@SCENES
/* ===== O Filho que Voltou: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520; // celular deitado: a legenda fica no alto da tela
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n,sp){ sp=sp||1; for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18*sp+(i-(n-1)/2)*26*sp,y-k*90*sp,(7+(i%2)*3)*sp,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
function notas(x,y,n,sp){ sp=sp||1; for(let i=0;i<n;i++){ const k=((G*.35+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.9; ctx.font='800 '+Math.round(26*sp)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=['#ffd75e','#ff8fb3','#8fd0f2'][i%3]; ctx.strokeStyle='rgba(60,40,30,.35)'; ctx.lineWidth=3; const nx=x+(i-(n-1)/2)*40*sp+Math.sin(G*2+i)*12*sp, ny=y-k*110*sp; ctx.strokeText(i%2?'♪':'♫',nx,ny); ctx.fillText(i%2?'♪':'♫',nx,ny); ctx.restore(); } }
function confete(n,x0,x1,y0,y1){ x0=x0==null?-550:x0; x1=x1==null?550:x1; y0=y0==null?-420:y0; y1=y1==null?40:y1; for(let i=0;i<n;i++){ const px=x0+((i*97+G*40)%(x1-x0)), py=y0+((G*80+i*53)%(y1-y0)); ctx.fillStyle=['#ffd75e','#ff8fb3','#ffffff','#8fd0f2','#9fe08a'][i%5]; ctx.save(); ctx.translate(px,py); ctx.rotate(G*3+i); ctx.fillRect(-4,-2,8,4); ctx.restore(); } }
// balãozinho de pensamento/conversa com um desenho dentro
function balao(x,y,r,a,dentro,rabo){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); ctx.ellipse(x,y,r*1.25,r,0,0,7); ctx.fill(); const [tx,ty]=rabo||[x-r*.6,y+r*1.3]; ell(lerp(x,tx,.55),lerp(y,ty,.55),r*.16,r*.13,'rgba(255,253,246,.96)'); ell(tx,ty,r*.09,r*.08,'rgba(255,253,246,.96)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,r*1.18,r*.93,0,0,7); ctx.clip(); ctx.translate(x,y); ctx.scale(r/60,r/60); dentro(); ctx.restore(); ctx.restore(); }
function interrog(x,y,s,a,c){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.font='800 '+Math.round(34*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.strokeText(c||'?',x,y); ctx.fillStyle='#2B3A55'; ctx.fillText(c||'?',x,y); ctx.restore(); }
// porquinho fofo: anda, pula, come; o.feliz fecha os olhinhos de alegria
function porquinho(x,y,s,dir,o){ o=o||{}; s=s||1; dir=dir||1; const t=G+(o.ph||0), hop=o.pula? Math.abs(Math.sin(t*7))*9 : 0, come=o.come? Math.max(0,Math.sin(t*5))*5 : 0;
  ctx.save(); ctx.translate(x,y); softShadow(0,2,42*s,.25); ctx.scale(dir*s,s); ctx.translate(0,-hop);
  const w=(o.anda||o.pula)? Math.sin(t*12)*5 : 0; ctx.strokeStyle='#e8909e'; ctx.lineWidth=8; ctx.lineCap='round';
  for(const [lx,ph] of [[-20,1],[-8,-1],[10,1],[22,-1]]){ ctx.beginPath(); ctx.moveTo(lx,-16); ctx.lineTo(lx+w*ph,-2); ctx.stroke(); }
  ctx.strokeStyle='#f08ca0'; ctx.lineWidth=3.2; ctx.beginPath(); ctx.arc(-36,-32,5.5,0,Math.PI*1.6+Math.sin(t*6)*.4); ctx.stroke();
  shade(-2,-30,34,22,'#ffcad4','#f09aaa'); ell(-8,-40,18,7,'rgba(255,255,255,.38)');
  if(o.lama){ ell(-14,-24,7,4,'rgba(140,96,60,.45)'); ell(6,-20,5,3,'rgba(140,96,60,.4)'); }
  const hx=24, hy=-36+come;
  ctx.fillStyle='#f29fb0'; for(const ex of [-9,5]){ ctx.beginPath(); ctx.moveTo(hx+ex-4,hy-10); ctx.lineTo(hx+ex-2,hy-27); ctx.lineTo(hx+ex+8,hy-12); ctx.closePath(); ctx.fill(); }
  shade(hx,hy,18,17,'#ffcfd8','#f2a2b2');
  shade(hx+13,hy+4,8.5,7.5,'#ffacbc','#e88c9e'); ell(hx+10.5,hy+4,1.7,2.6,'#a8566a'); ell(hx+15,hy+4,1.7,2.6,'#a8566a');
  if(o.feliz){ ctx.strokeStyle='#3a2430'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(hx+2,hy-3,3,1.15*Math.PI,1.85*Math.PI); ctx.stroke(); }
  else { const bl=(Math.sin(t*.9+x*.01)>.97)?.2:1; ell(hx+2,hy-4,2.6,3*bl,'#3a2430'); ell(hx+3,hy-5.2,.9,.9,'#fff'); }
  ell(hx-4,hy+6,4.5,2.6,'rgba(240,110,130,.42)');
  ctx.restore(); }
// a casa do pai: paredes claras, telhado reto, porta em arco, janelas; festa = luzinhas e janelas acesas
function casaPai(x,y,s,o){ o=o||{}; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,230,.25);
  const pa=o.noite? '#d8c4a8' : '#f2e2c2', pb=o.noite? '#a89878' : '#d4bc92';
  ctx.fillStyle=vgrad(-200,0,[[0,pa],[1,pb]]); ctx.fillRect(-110,-200,220,200); ctx.fillRect(110,-140,110,140);
  ctx.fillStyle=o.noite? '#8a7458' : '#b8946a'; ctx.fillRect(-122,-212,244,16); ctx.fillRect(104,-152,128,14);
  ctx.fillStyle=o.noite? '#7a6448' : '#a8845a'; for(let i=0;i<5;i++) ctx.fillRect(-100+i*48,-206,10,6);
  const luz=o.noite||o.festa; const jan=(jx,jy,w,h)=>{ ctx.fillStyle=luz? '#ffd27a' : '#6a4a32'; rr(jx-w/2,jy-h/2,w,h,8); ctx.fill(); if(luz) glow(jx,jy,70,'#ffc070',.45); ctx.strokeStyle='#8a6a44'; ctx.lineWidth=4; rr(jx-w/2,jy-h/2,w,h,8); ctx.stroke(); };
  jan(-60,-140,40,46); jan(60,-140,40,46); jan(165,-80,36,40);
  ctx.fillStyle=luz? '#ffcf80' : '#5a3a22'; ctx.beginPath(); ctx.moveTo(-34,0); ctx.lineTo(-34,-70); ctx.arc(0,-70,34,Math.PI,0); ctx.lineTo(34,0); ctx.closePath(); ctx.fill(); if(luz) glow(0,-50,120,'#ffb860',.45);
  ctx.strokeStyle='#8a6a44'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-34,0); ctx.lineTo(-34,-70); ctx.arc(0,-70,34,Math.PI,0); ctx.lineTo(34,0); ctx.stroke();
  ctx.fillStyle='#c8b08a'; ctx.fillRect(-60,-6,120,8);
  // escadinha para o terraço
  ctx.fillStyle=o.noite? '#9a8468' : '#d8c09a'; for(let i=0;i<5;i++) ctx.fillRect(-150-i*0+i*6,-(i+1)*38,34,12);
  if(o.festa){ ctx.strokeStyle='rgba(90,60,30,.6)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-122,-200); ctx.quadraticCurveTo(0,-160,122,-200); ctx.stroke();
    for(let i=0;i<9;i++){ const k=i/8, lx=lerp(-112,112,k), ly=-200+Math.sin(k*Math.PI)*36+6; glow(lx,ly,22,'#ffd27a',.6); ell(lx,ly,5,6,['#ffd75e','#ff8fb3','#8fd0f2','#9fe08a'][i%4]); } }
  ctx.restore(); }
function cerca(x0,x1,y,c){ ctx.fillStyle=c||'#9a7448'; for(let x=x0;x<=x1;x+=46){ rr(x-4,y-46,9,48,3); ctx.fill(); } ctx.fillStyle=mix(c||'#9a7448','#ffffff',.15); rr(x0-6,y-38,x1-x0+12,7,3); ctx.fill(); rr(x0-6,y-20,x1-x0+12,7,3); ctx.fill(); }
function oliveira(x,y,s,c1,c2){ s=s||1; ctx.strokeStyle='#7a6248'; ctx.lineWidth=11*s; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x-10*s,y-40*s,x+4*s,y-70*s); ctx.stroke();
  for(const [dx,dy,r] of [[-30,-84,30],[26,-88,32],[0,-108,34],[-12,-74,24],[18,-70,24]]) shade(x+dx*s,y+dy*s,r*s,r*.8*s,c1||'#8aa868',c2||'#5f7e48'); }
function campos(k){ // faixas de plantação ao longe (k: 0 seco .. 1 verde)
  const cs=[['#c8d48a','#e8d088','#a8c870','#d8c070'],['#d8c49a','#e0c8a0','#ccb48a','#d4bc92']][k<.5?1:0];
  for(let i=0;i<4;i++){ ctx.fillStyle=cs[i]; ctx.beginPath(); ctx.moveTo(-1800,-60+i*14); ctx.lineTo(1800,-60+i*14); ctx.lineTo(1800,-46+i*14); ctx.lineTo(-1800,-46+i*14); ctx.closePath(); ctx.fill(); } }
function fundoFazenda(dia,seco){ layer(0,()=>{ if(dia<.5){ sky(mix('#2a3466','#e89a78',dia*2),mix('#4a4a7a','#f6c69a',dia*2),mix('#6a5a7a','#fbe0b4',dia*2)); } else meadowSky(1);
    if(seco) sky('#f2d48a','#f8e2a8','#fbeccc'); if(dia>=.5) sunDisk2(seco? 0 : 380,seco? -280 : -250,seco? 44 : 34); else glow(380,-200,200,'#ffc890',.35*dia*2);
    for(let i=0;i<4;i++) cloud(((i*340+G*8)%1600)-800,-270+(i%2)*40,.9,seco? '#fff4dc' : '#ffffff',seco? '#f0dcb0' : '#dfe6ee',seco? .5 : (dia>=.5? .9 : .5)); });
  layer(.3,()=>{ ridge(-10,70,.006,3,seco? '#d8b888' : mix('#6a6a88','#a8c890',Math.min(1,dia*1.4)),seco? '#e0c498' : mix('#7a7a98','#c8dca8',Math.min(1,dia*1.4)),3000); });
  layer(.55,()=>{ ctx.fillStyle=seco? '#dcc090' : mix('#7a7a70','#b8d07a',Math.min(1,dia*1.4)); ctx.fillRect(-2400,-70,4800,90); campos(seco? 0 : 1);
    if(dia<.5){ ctx.save(); ctx.globalAlpha=.55*(1-dia*2)+.15; ctx.fillStyle='#3a3a5a'; ctx.fillRect(-2400,-70,4800,90); ctx.restore(); } for(let i=0;i<7;i++) oliveira(-1100+i*360,-30,.7,seco? '#b8a870' : mix('#4a5a48','#8aa868',Math.min(1,dia*1.4)),seco? '#8a7a50' : mix('#3a4a38','#5f7e48',Math.min(1,dia*1.4))); }); }
// saquinho de moedas (a herança)
function saco(x,y,s,cheio){ cheio=cheio==null?1:cheio; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); const r=lerp(6,16,cheio); shade(0,-r,r*1.05,r,'#c89a5a','#8a6232'); ctx.fillStyle='#8a6232'; ctx.beginPath(); ctx.moveTo(-6,-r*2+2); ctx.lineTo(6,-r*2+2); ctx.lineTo(9,-r*2-8); ctx.lineTo(-9,-r*2-8); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#5a3a1a'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-7,-r*2+1); ctx.lineTo(7,-r*2+1); ctx.stroke(); if(cheio>.5) ell(-r*.3,-r*1.2,r*.25,r*.18,'rgba(255,240,200,.35)'); ctx.restore(); }
function moeda(x,y,r,a){ ctx.save(); ctx.globalAlpha=a==null?1:a; ell(x,y,r,r,'#e8b830'); ell(x,y,r*.7,r*.7,'#f8d860'); ell(x-r*.3,y-r*.3,r*.2,r*.15,'rgba(255,255,255,.7)'); ctx.restore(); }
// cocho com comida dos porquinhos (vagens de alfarroba)
function cocho(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#8a6a44'; ctx.beginPath(); ctx.moveTo(-70,-34); ctx.lineTo(70,-34); ctx.lineTo(56,0); ctx.lineTo(-56,0); ctx.closePath(); ctx.fill(); ctx.fillStyle='#6a4e30'; rr(-72,-38,144,8,3); ctx.fill();
  for(let i=0;i<8;i++) ell(-54+i*15,-38-(i%2)*3,9,3,'#6a4022',(i%3-1)*.4); ctx.restore(); }
function cercado(x,y,w,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ell(0,-10,w*.42,26,'rgba(140,100,60,.45)'); cerca(-w/2,w/2,-50,'#8a6a44'); ctx.restore(); }
function chaoSeco(){ ctx.fillStyle=vgrad(0,300,[[0,'#d8b87a'],[1,'#b08a52']]); ctx.fillRect(-2000,0,4000,800); ctx.strokeStyle='rgba(120,80,40,.3)'; ctx.lineWidth=2; for(let i=0;i<26;i++){ const cx=-1000+((i*173)%2000), cy=20+((i*61)%90); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+14,cy+6); ctx.lineTo(cx+10,cy+16); ctx.moveTo(cx+14,cy+6); ctx.lineTo(cx+28,cy+2); ctx.stroke(); } }
function arvoreSeca(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#7a5a3a'; ctx.lineCap='round'; ctx.lineWidth=12; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-110); ctx.stroke(); ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(0,-70); ctx.lineTo(-40,-120); ctx.moveTo(0,-90); ctx.lineTo(36,-140); ctx.moveTo(0,-110); ctx.lineTo(-10,-150); ctx.stroke(); for(const [lx,ly] of [[-40,-122],[36,-142]]) ell(lx,ly,8,4,'#b8a060',.5); ctx.restore(); }
// a cidade longe, de noite, cheia de festas
function cidadeLonge(){ layer(0,()=>{ nightSky(1); }); layer(.4,()=>{ for(const [hx,hw,hh,c] of [[-900,160,200,'#7a5a8a'],[-700,120,260,'#6a5a90'],[-520,150,180,'#8a6a7a'],[-330,130,240,'#6a6aa0'],[-160,160,200,'#7a5a8a'],[40,140,260,'#6a5a90'],[220,150,190,'#8a6a7a'],[400,130,230,'#6a6aa0'],[580,170,210,'#7a5a8a']]){
      ctx.fillStyle=c; ctx.fillRect(hx,-hh,hw,hh); ctx.fillStyle='#ffd27a'; for(let j=0;j<2;j++) for(let i=0;i<2;i++){ ctx.fillRect(hx+hw*(.2+i*.45),-hh*(.75-j*.35),18,18); } glow(hx+hw/2,-hh*.5,90,'#ffb060',.2); } });
  layer(1,()=>{ ctx.fillStyle=vgrad(0,300,[[0,'#6a5a70'],[1,'#4a3e58']]); ctx.fillRect(-2000,0,4000,800);
    ctx.strokeStyle='rgba(60,40,30,.5)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-600,-260); ctx.quadraticCurveTo(0,-200,600,-260); ctx.stroke();
    for(let i=0;i<13;i++){ const k=i/12, lx=lerp(-580,580,k), ly=-260+Math.sin(k*Math.PI)*60+8; glow(lx,ly,26,'#ffd27a',.55); ell(lx,ly,6,7,['#ffd75e','#ff8fb3','#8fd0f2','#9fe08a'][i%4]); } }); }
// mesa da festa
function mesa(x,y,s,cheia){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,110,.3); ctx.fillStyle='#8a5a34'; ctx.fillRect(-84,-40,12,40); ctx.fillRect(72,-40,12,40); ctx.fillStyle=vgrad(-56,-36,[[0,'#b07c48'],[1,'#8a5a34']]); rr(-100,-56,200,18,6); ctx.fill(); ctx.fillStyle='#f4ecd8'; rr(-96,-60,192,8,4); ctx.fill();
  if(cheia){ comida(-40,-62,.9); comida(42,-62,.9); ell(0,-74,14,12,'#c0603a'); ell(4,-82,8,5,'#fff2d6'); } else { ell(-40,-62,30,6,'#e8e0d0'); ell(42,-62,30,6,'#e8e0d0'); } ctx.restore(); }
function comida(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ell(0,0,34,8,'#e8e0d0'); ell(0,-2,30,6,'#fffaf0'); shade(-12,-10,13,9,'#e8b060','#b87a30'); ell(-14,-14,6,2,'rgba(255,255,255,.4)'); for(const [gx,gy] of [[10,-8],[16,-8],[13,-13],[22,-9],[19,-14],[16,-18]]) ell(gx,gy,4,4,'#8a4aa8'); ell(4,-14,6,6,'#e85a4a'); ell(28,-12,5,5,'#f2a040'); ctx.restore(); }
function roupaDobrada(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=vgrad(-20,20,[[0,'#e0505e'],[1,'#a82a3c']]); rr(-34,-20,68,40,8); ctx.fill(); ctx.fillStyle='#f2c24a'; ctx.fillRect(-34,-4,68,7); ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-28,-14); ctx.lineTo(28,-14); ctx.stroke(); ctx.restore(); }
function anel(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#e8b830'; ctx.lineWidth=7; ctx.beginPath(); ctx.ellipse(0,6,16,14,0,0,7); ctx.stroke(); ctx.strokeStyle='rgba(255,250,200,.8)'; ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(0,6,16,14,0,3.6,4.6); ctx.stroke(); ell(0,-10,9,8,'#e8505e'); ell(-3,-13,3,2,'rgba(255,255,255,.7)'); ctx.restore(); }
function sandalias(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(const d of [-1,1]){ ctx.save(); ctx.translate(d*13,0); ctx.rotate(d*.12); ell(0,0,10,24,'#a8703a'); ell(0,0,7,20,'#c8904a'); ctx.strokeStyle='#6a4020'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-9,-8); ctx.lineTo(9,-8); ctx.moveTo(-9,6); ctx.lineTo(9,6); ctx.stroke(); ctx.restore(); } ctx.restore(); }
// onde fica a mão / o peito / os pés de alguém desenhado com person()
function maoDe(id,x,y,s,dir,pose){ const S=(s||1)*CAST[id].s, h=pose==='open'? [34,-62] : (pose==='hold'? [30,-80] : [22,-30]); return [x+(dir||1)*h[0]*S, y+h[1]*S]; }
function estrada(pts,w,c){ ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle=c||'#d8bc88'; ctx.lineWidth=w; ctx.beginPath(); pts.forEach(([x,y],i)=>i? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke(); ctx.strokeStyle='rgba(255,250,230,.25)'; ctx.lineWidth=w*.4; ctx.stroke(); ctx.restore(); }
// o abraço: o pai (de frente para o filho) envolve o filho com os braços
function abraco(fid,x,y,s,sadF){ person(fid,x,y,{pose:'stand',dir:1,s,sad:sadF}); person('pai',x+30*s,y,{pose:'hug',dir:-1,s}); }

SC.fazenda = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; setCam([20,-135,zc(1.12,ep? 300 : 460)],[20,-122,zc(1.29,ep? 280 : 420)],t/9); fundoFazenda(1);
  layer(1,()=>{ ground('#b8d07a','#7a9a48'); oliveira(-420,4,1.2); oliveira(470,6,1.05); casaPai(40,-8,.95); cerca(-380,-180,30); cerca(280,520,32);
    person('pai',-40,10,{pose:'open',dir:1}); person('irmao',-140,8,{pose:'stand',dir:1,ph:1}); person('filho',150,12,{pose:'stand',dir:-1,ph:2});
    animal('ovelha',-300,40,.8,1,1); animal('ovelha',-240,52,.7,-1,2); animal('ovelha',360,48,.75,-1,3); }); };
SC.jesus_conta = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; setCam([-60,-142,zc(1.18,ep? 230 : 360)],[0,-135,zc(1.46,ep? 220 : 320)],t/8); fundoFazenda(1);
  layer(1,()=>{ ground('#b8c878','#7a8a48'); shade(0,-10,40,22,'#a8a49a','#6e6a62');
    person('jesus',0,-14,{pose:TALK==='jesus'?'open':'sit',dir:1});
    [['povo1',-230,1],['crianca',-150,1],['crianca2',-95,1],['crianca',130,-1],['crianca2',190,-1],['povo1',260,-1]].forEach(([id,x,d],i)=>person(id,x,6+(i%2)*4,{pose:i%3===1?'sit':'stand',dir:d,ph:i}));
    const a=ss(.8,1.8,t), [bx,by]=deitado()? [345,-112] : [ep? 70 : 150,-232];
    balao(bx,by,deitado()? 46 : 56,a,()=>{ meadowSky(1); ctx.fillStyle='#a8c870'; ctx.fillRect(-90,20,180,60); casaPai(-10,24,.32); person('pai',-50,40,{pose:'stand',dir:1,s:.42}); person('irmao',-72,40,{pose:'stand',dir:1,s:.4}); person('filho',34,42,{pose:'stand',dir:-1,s:.42}); },deitado()? [270,-80] : [30,-160]); }); };
SC.pede = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; cam.x=lerp(cam.x,ep? -10 : 0,.04); cam.y=lerp(cam.y,-118,.04); cam.z=lerp(cam.z,zc(TALK? 1.62 : 1.46,ep? 200 : 280),.04); fundoFazenda(1);
  layer(1,()=>{ ground('#b8d07a','#7a9a48'); casaPai(-190,-6,.85); oliveira(330,6,1); person('irmao',300,-30,{pose:'hammer',dir:-1,s:.7});
    person('pai',-70,8,{pose:'stand',dir:1,sad:t>4}); person('filho',90,10,{pose:TALK==='filho'? 'open' : 'point',dir:-1});
    if(t>1.2) interrog(-70,-150+Math.sin(G*3)*4,1,clamp((t-1.2)*2,0,1)*clamp((4-t)*2,0,1),'!'); }); };
SC.vai_embora = t=>{ const corte=4.8, fl=clamp(1-Math.abs(t-corte)*2.5,0,1);
  if(t<corte){ LIGHT.dx=1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.6; const ep=W<700; setCam([-60,-122,zc(1.34,ep? 230 : 340)],[120,-122,zc(1.34,ep? 230 : 340)],t/corte); fundoFazenda(.75);
    layer(1,()=>{ ground('#b8c878','#7a9a48'); estrada([[-300,30],[100,18],[600,24]],70,'#d8c090'); casaPai(-330,-6,.8);
      person('pai',-160,8,{pose:t<1.4? 'hold' : 'open',dir:1,sad:true}); const fx=lerp(-80,330,ss(.8,corte,t));
      if(t<1.4){ person('filho',-90,10,{pose:'open',dir:-1}); saco(-115,-66,.8,1); }
      else { person('filho',fx,12,{pose:'walk',dir:1}); saco(fx+24,-20,.8,1); } }); }
  else { const u=t-corte; LIGHT.dx=1; LIGHT.rim='#ffc8e0'; LIGHT.rimA=.5; const ep=W<700; setCam([0,-118,zc(1.4,ep? 200 : 300)],[0,-118,zc(1.57,ep? 190 : 280)],u/5); cidadeLonge();
    layer(1,()=>{ const cheio=clamp(1-u/3.4,0,1), triste=u>3.6; person('filho',0,10,{pose:triste? 'stand' : 'armsup',dir:1,sad:triste}); saco(36,6,.9,cheio);
      for(let i=0;i<10;i++){ const k=((u*.55+i/10)%1); if(cheio<=0 && k<.2) continue; const a=Math.sin(k*Math.PI)*(cheio>0? 1 : clamp(4.2-u,0,1)); moeda(36+Math.sin(i*2.1)*90*k+(i%2? 1 : -1)*k*60,-20-k*230,9,a); }
      if(triste) interrog(40,-150+Math.sin(G*3)*4,1,clamp((u-3.6)*2,0,1)); }); }
  if(fl>0){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=fl; ctx.fillStyle='#fff8ec'; ctx.fillRect(0,0,cv.width,cv.height); ctx.restore(); } };
function terraSeca(){ fundoFazenda(1,true); }
SC.porcos = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([-40,-110,zc(1.34,290)],[-40,-110,zc(1.4,285)],t/8); else setCam([-40,-118,zc(1.34,340)],[0,-114,zc(1.51,300)],t/8); terraSeca();
  layer(1,()=>{ chaoSeco(); arvoreSeca(-380,4,1.1); arvoreSeca(420,6,.9); cercado(60,24,560,1); cocho(60,-4,1);
    [[-120,-4,1,0],[-20,-10,-1,1],[150,-8,-1,2],[250,14,-1,3],[40,18,1,4]].forEach(([x,y,d,i])=>porquinho(x,y,.75,d,{come:i<3,ph:i*1.3,lama:i%2}));
    person('filho_pobre',-230,10,{pose:'sit',dir:1,sad:true}); }); };
SC.pensa = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0a0'; LIGHT.rimA=.6; const ep=W<700, d=(SCRIPT[P.idx]||{}).dur||8, levanta=t>d*.62; cam.x=lerp(cam.x,ep? -100 : -120,.04); cam.y=lerp(cam.y,-118,.04); cam.z=lerp(cam.z,zc(1.68,ep? 170 : 240),.04); terraSeca();
  layer(1,()=>{ chaoSeco(); arvoreSeca(-420,4,1.1); cercado(60,40,560,1); cocho(60,-4,1); porquinho(-30,-6,.75,-1,{come:true,ph:1}); porquinho(120,-8,.75,-1,{come:true,ph:2});
    person('filho_pobre',-200,10,{pose:levanta? 'open' : 'sit',dir:levanta? -1 : 1,sad:!levanta}); if(levanta) brilhos(-200,-120,50,3);
    const a=ss(.4,1.4,t), [bx,by]=deitado()? [60,-118] : [-150,-205];
    balao(bx,by,deitado()? 42 : 50,a,()=>{ ctx.fillStyle=vgrad(-80,80,[[0,'#f2e2c2'],[1,'#d4bc92']]); ctx.fillRect(-90,-80,180,160); ctx.fillStyle='#b8946a'; ctx.fillRect(-90,40,180,40); mesa(0,52,.75,true); person('servo1',-62,50,{pose:'sit',dir:1,s:.5}); person('servo2',66,50,{pose:'sit',dir:-1,s:.5}); },deitado()? [-150,-100] : [-190,-140]); }); };
SC.corre = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.65; const ep=W<700; cam.x=lerp(cam.x,ep? -80 : -30,.05); cam.y=lerp(cam.y,-118,.05); cam.z=lerp(cam.z,zc(1.25,ep? 370 : 420),.05); fundoFazenda(.85);
  const sx=lerp(-420,-90,ss(0,5,t)), fx=lerp(250,sx+30,ss(2.4,5,t)), junto=t>=5;
  layer(1,()=>{ ground('#b8c878','#7a9a48'); estrada([[-700,30],[-200,20],[240,14],[400,10]],70,'#d8c090'); casaPai(380,-8,.8); oliveira(-560,6,1);
    if(junto){ abraco('filho_pobre',sx,12,1,true); coracoes(sx+15,-140,3); }
    else { person('filho_pobre',sx,12,{pose:'walk',dir:1,sad:true}); const corre=t>2.4; person('pai',fx,10,{pose:corre? 'walk' : 'lookup',dir:-1,ph:3});
      if(corre) for(let i=0;i<3;i++) ell(fx+20+i*16,8,6+i*2,3,'rgba(200,170,130,.5)'); if(t>1.2 && t<2.8) interrog(fx,-150,1,clamp((t-1.2)*3,0,1)*clamp((2.8-t)*3,0,1),'!'); } }); };
SC.abraco = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.65; const ep=W<700; setCam([0,-100,zc(1.68,ep? 160 : 220)],[0,-96,zc(1.9,ep? 150 : 200)],t/8); fundoFazenda(.85);
  layer(1,()=>{ ground('#b8c878','#7a9a48'); estrada([[-700,30],[0,20],[700,14]],70,'#d8c090'); casaPai(360,-8,.8);
    person('filho_pobre',-24,10,{pose:'kneel',dir:1,sad:true}); person('pai',18,10,{pose:'hug',dir:-1}); coracoes(0,-140,3); }); };
SC.roupa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700, d=(SCRIPT[P.idx]||{}).dur||9, k1=t>d*.36, k2=t>d*.5, k3=t>d*.62;
  if(ep) setCam([20,-118,zc(1.46,250)],[20,-118,zc(1.51,240)],t/8); else setCam([20,-122,zc(1.4,340)],[20,-118,zc(1.57,300)],t/8); fundoFazenda(1);
  layer(1,()=>{ ground('#b8d07a','#7a9a48'); casaPai(-240,-8,.85,{festa:k3});
    person('pai',-110,8,{pose:TALK==='pai'? 'point' : 'armsup',dir:1}); const fid=k1? 'filho_festa' : 'filho_pobre';
    person(fid,30,12,{pose:k2? 'open' : 'stand',dir:-1}); if(k1 && t<d*.36+1) brilhos(30,-70,60,6);
    if(k2){ const [hx,hy]=maoDe(fid,30,12,1,-1,'open'); ell(hx,hy-6,4.5,4.5,'#e8b830'); brilhos(hx,hy-6,14,2); }
    if(k3){ ell(22,10,9,4,'#a8703a'); ell(38,10,9,4,'#a8703a'); }
    const sv=lerp(460,150,ss(0,2.6,t)); person('servo1',sv,10,{pose:t<2.6? 'walk' : 'carry',dir:-1}); if(!k1) roupaDobrada(sv,-112,.8);
    person('servo2',sv+90,12,{pose:t<2.6? 'walk' : 'hold',dir:-1}); if(!k3) sandalias(sv+90-27,-90,.6); if(!k2) anel(sv+60,-100,.5);
    if(k3){ coracoes(-40,-170,3); confete(18,-400,400,-380,0); } }); };
function festaNoite(){ fundoFazenda(.2); }
SC.irmao = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55; const ep=W<700, fala=SCRIPT[P.idx] && SCRIPT[P.idx].talk==='irmao';
  cam.x=lerp(cam.x,fala? (ep? 0 : 20) : (ep? 40 : 60),.04); cam.y=lerp(cam.y,-118,.04); cam.z=lerp(cam.z,zc(fala? 1.57 : 1.34,ep? 230 : 330),.04); festaNoite();
  layer(1,()=>{ ground('#7a8a68','#4a5a40'); casaPai(260,-8,.9,{noite:true,festa:true}); notas(260,-230,4); oliveira(-480,6,1,'#4a5a48','#3a4a38');
    const ix=fala? -90 : lerp(-420,-120,ss(0,4,t)); person('irmao',ix,10,{pose:fala? 'open' : (t<4? 'walk' : 'stand'),dir:1,sad:t>4||fala});
    if(!fala && t>4.4) interrog(ix,-150+Math.sin(G*3)*4,1,clamp((t-4.4)*2,0,1));
    if(fala) person('pai',70,10,{pose:'stand',dir:-1}); }); };
SC.conversa = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55; const ep=W<700, d=(SCRIPT[P.idx]||{}).dur||9, alegre=t>d*.7; setCam([0,-110,zc(1.62,ep? 180 : 240)],[10,-110,zc(1.85,ep? 160 : 210)],t/9); festaNoite();
  layer(1,()=>{ ground('#7a8a68','#4a5a40'); casaPai(250,-8,.9,{noite:true,festa:true}); notas(250,-230,3);
    person('pai',-50,10,{pose:TALK==='pai'? 'open' : 'hold',dir:1}); person('irmao',40,10,{pose:alegre? 'open' : 'stand',dir:-1,sad:!alegre}); if(alegre) coracoes(0,-160,3); }); };
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.7; const ep=W<700; setCam([0,-128,zc(1.29,ep? 250 : 330)],[0,-128,zc(1.46,ep? 230 : 300)],t/9); festaNoite();
  layer(1,()=>{ ground('#7a8a68','#4a5a40'); casaPai(0,-30,.9,{noite:true,festa:true}); mesa(250,6,1,true);
    [['pai',-110,'dance'],['filho_festa',-20,'dance'],['irmao',80,'dance'],['servo1',-220,'armsup'],['servo2',170,'dance']].forEach(([id,x,p],i)=>person(id,x,12-Math.abs(Math.sin(G*4+i))*6,{pose:p,dir:i%2? -1 : 1,ph:i}));
    notas(0,-280,5); confete(22); coracoes(-20,-180,3); }); };
SC.jesus_fim = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.75; const ep=W<700; setCam([0,-142,zc(1.29,ep? 220 : 320)],[0,-138,zc(1.46,ep? 210 : 300)],t/9); fundoFazenda(1);
  layer(1,()=>{ ground('#b8c878','#7a8a48'); godRays(0,-700,700,.18,G,'#fff0c0');
    person('jesus',0,4,{pose:TALK==='jesus'?'open':'stand',dir:1});
    [['crianca',-150,1],['crianca2',-95,1],['crianca',110,-1],['crianca2',170,-1],['povo1',250,-1]].forEach(([id,x,d],i)=>person(id,x,8+(i%2)*4,{pose:i%2? 'armsup' : 'stand',dir:d,ph:i}));
    const [bx,by]=deitado()? [345,-112] : [ep? 60 : 160,-238];
    balao(bx,by,deitado()? 46 : 56,ss(.6,1.6,t),()=>{ ctx.fillStyle=vgrad(-80,80,[[0,'#3a3a6a'],[1,'#6a5a7a']]); ctx.fillRect(-90,-80,180,160); ctx.fillStyle='#7a8a68'; ctx.fillRect(-90,40,180,40); glow(0,0,90,'#ffd27a',.35);
      person('pai',-50,46,{pose:'dance',dir:1,s:.5}); person('filho_festa',0,48,{pose:'dance',dir:-1,s:.5,ph:1}); person('irmao',48,46,{pose:'dance',dir:-1,s:.48,ph:2}); coracoes(0,-10,3,.5); },deitado()? [40,-100] : [40,-160]);
    coracoes(0,-150,2); }); };
//@@ROTEIRO
const CH=[ 'O filho vai embora', 'Cuidando dos porquinhos', 'O pai corre', 'A festa' ];
const N=(t)=>({who:'Narrador',text:t}), JES=t=>({who:'Jesus',text:t,talk:'jesus'}), FIL=t=>({who:'Filho mais novo',text:t,talk:'filho'}), FILP=t=>({who:'Filho mais novo',text:t,talk:'filho_pobre'}), PAI=t=>({who:'Pai',text:t,talk:'pai'}), IRM=t=>({who:'Irmão mais velho',text:t,talk:'irmao'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'jesus_conta', ...JES('Um pai tinha dois filhos. Um dia, o filho mais novo disse: (Lucas 15:11-12)')},
  {sc:'pede', ...FIL('Pai, me dá a minha parte da herança. Eu quero ir embora! (Lucas 15:12)')},
  {sc:'vai_embora', ...N('O pai ficou triste, mas deixou. O filho foi para um lugar bem longe… e gastou todo o dinheiro. (Lucas 15:13)')},
  {card:1},
  {sc:'porcos', ...N('O dinheiro acabou, e veio uma fome naquela terra. O filho foi trabalhar cuidando de porquinhos, e tinha vontade de comer até a comida deles. (Lucas 15:14-16)')},
  {sc:'pensa', ...FILP('Na casa do meu pai, até os ajudantes têm comida de sobra… Vou voltar e pedir perdão. (Lucas 15:17-19)')},
  {card:2},
  {sc:'corre', ...N('O filho voltou. Ele ainda estava longe quando o pai o viu… e correu! Abraçou e beijou o filho. (Lucas 15:20)')},
  {sc:'abraco', ...FILP('Pai, eu errei com Deus e com o senhor. Não mereço ser chamado de seu filho… (Lucas 15:21)')},
  {sc:'roupa', ...PAI('Tragam a melhor roupa, um anel e sandálias! Vamos fazer uma festa! O meu filho estava perdido e foi achado! (Lucas 15:22-24)')},
  {card:3},
  {sc:'irmao', ...N('O irmão mais velho ouviu a música e ficou chateado. (Lucas 15:25-28)')},
  {sc:'irmao', ...IRM('Eu sempre fiquei aqui, e nunca teve festa para mim! (Lucas 15:29)')},
  {sc:'conversa', ...PAI('Filho, você está sempre comigo, e tudo o que é meu é seu. Mas era preciso festejar: o seu irmão voltou! (Lucas 15:31-32)')},
  {summary:true, sc:'jesus_fim', ...JES('Deus é assim: ele fica feliz e faz festa quando alguém volta para ele. (Lucas 15:7, 10)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], fazenda:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], jesus_conta:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  pede:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], vai_embora:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], porcos:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], pensa:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],
  corre:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]], abraco:[[60,64,67,72],[65,69,72,77],[62,65,69,74],[67,71,74,79]], roupa:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  irmao:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], conversa:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], festa:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[69,72,76,81]],
  jesus_fim:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: O Filho que Voltou (3 fases, cada uma de um jeito) =================
   Fase 1 · Os porquinhos: 5 porquinhos fugiram pelo campo; toque em cada um e ele volta correndo para o cercadinho.
   Fase 2 · O caminho de volta: arraste o filho pelo caminho de terra (ponte, árvores) até a casa; quando ele chega
            perto, o pai corre e abraça.
   Fase 3 · A festa: arraste a roupa, o anel, as sandálias e a comida para os lugares certos; todo mundo dança.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Os porquinhos', voice:['r1','Agora é a sua vez! Fase um: os porquinhos fugiram! Toque em cada porquinho, para ele voltar para o cercadinho.'] },
  { name:'Fase 2 · O caminho de volta', voice:['r2','Fase dois: arraste o filho pelo caminho, até a casa do pai!'] },
  { name:'Fase 3 · A festa', voice:['r3','Fase três: vamos preparar a festa! Arraste a roupa, o anel, as sandálias e a comida para o lugar certo.'] },
];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2,
    porcos:[], n1:0, s:0, n2:0, chegou:false, abT:0, drag:null, avisoT:0, itens:[], n3:0, dancaT:0 });
  cam.x=0; cam.y=-150; cam.z=1;
  if(n===1) GS.porcos=[0,1,2,3,4].map(i=>({i,st:'solto',k:0,ph:i*1.7,fx:0,fy:0}));
  if(n===3){ const h=[0,1,2,3].sort(()=>Math.random()-.5); if(h.every((v,i)=>v===i)) h.reverse(); GS.itens=[0,1,2,3].map(i=>({i,home:h[i],ok:false,x:0,y:0,wob:0})); itensEmCasa(); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🐷 '+g.n1+' / 5') : (n===2? ('🏠 '+g.n2+' / 4') : ('🎉 '+g.n3+' / 4')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }

/* ----- fase 1: os porquinhos e o cercadinho ----- */
function L1(){ const ep=W<700, dt=deitado();
  if(ep) return { pen:{x:W*.5,y:H*.27,w:Math.min(W*.82,310),h:H*.16}, solto:[[.24,.45],[.76,.48],[.5,.56],[.26,.64],[.74,.66]], SP:.8 };
  if(dt) return { pen:{x:W*.2,y:H*.68,w:Math.min(W*.3,430),h:H*.3}, solto:[[.46,.52],[.63,.66],[.8,.5],[.5,.86],[.82,.82]], SP:.95*U() };
  return { pen:{x:W*.2,y:H*.56,w:Math.min(W*.3,430),h:H*.3}, solto:[[.46,.42],[.63,.58],[.82,.42],[.5,.76],[.82,.74]], SP:1 }; }
function vaga(i){ const p=L1().pen; return [p.x+((i%3)-1)*p.w*.3+(i>2? p.w*.15 : 0), p.y+(i<3? -.05 : .32)*p.h]; }
function porcoPos(q){ const L=L1(); if(q.st==='ok') return vaga(q.i); const [a,b]=L.solto[q.i], ox=Math.sin(G*.6+q.ph)*.045*W, sx=a*W+ox, sy=b*H;
  if(q.st==='volta'){ const [vx,vy]=vaga(q.i), k=ease(clamp(q.k,0,1)); return [lerp(q.fx||sx,vx,k), lerp(q.fy||sy,vy,k)]; } return [sx,sy]; }
const RP=()=>Math.max(46*U(),50*L1().SP);
/* ----- fase 2: o caminho de volta ----- */
function caminho(){ const ep=W<700, dt=deitado();
  const Pt= ep? [[.26,.8],[.72,.66],[.28,.52],[.7,.4],[.42,.26]] : (dt? [[.07,.84],[.28,.62],[.5,.82],[.7,.62],[.88,.6]] : [[.07,.8],[.28,.55],[.5,.75],[.7,.52],[.88,.5]]);
  return Pt.map(([a,b])=>[a*W,b*H]); }
function compr(pts){ const ac=[0]; for(let i=1;i<pts.length;i++) ac.push(ac[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])); return ac; }
function pontoEm(pts,ac,s){ s=clamp(s,0,ac[ac.length-1]); let i=1; while(i<ac.length-1 && ac[i]<s) i++; const k=(s-ac[i-1])/Math.max(1,ac[i]-ac[i-1]); return [lerp(pts[i-1][0],pts[i][0],k), lerp(pts[i-1][1],pts[i][1],k), pts[i][0]>=pts[i-1][0]? 1 : -1]; }
const SS=()=>(W<700? .78 : 1)*U();
const RS=()=>42*U();
function filhoPos(){ const pts=caminho(), ac=compr(pts); return pontoEm(pts,ac,GS.s*ac[ac.length-1]); }
function alvoFilho(){ const [x,y]=filhoPos(); return [x,y-50*SS()]; }
function paiCasa(){ const pts=caminho(), [x,y]=pts[pts.length-1]; return [x+(W<700? 70 : 80)*U(), y]; }
/* ----- fase 3: a festa ----- */
function L3(){ const ep=W<700, dt=deitado(), u=U();
  if(ep) return { son:[W*.33,H*.62], S:1.75, mesa:[W*.76,H*.56], ms:.85, R:36, home:[.15,.38,.62,.85].map(a=>[a*W,H*.9]) };
  return { son:[W*.25,H*(dt? .86 : .78)], S:dt? 2.7 : 2.4, mesa:[W*.5,H*(dt? .74 : .64)], ms:1.3*u, R:44*u, home:[.66,.75,.84,.93].map(a=>[a*W,H*(dt? .86 : .9)]) }; }
function alvoItem(i){ const L=L3(), [x,y]=L.son, S=L.S*CAST.filho_pobre.s;
  if(i===0) return [x,y-44*S]; if(i===1) return [x+34*S,y-62*S]; if(i===2) return [x+2*S,y-6*S]; return [L.mesa[0],L.mesa[1]-66*L.ms]; }
function itensEmCasa(){ const L=L3(); for(const p of GS.itens){ [p.x,p.y]= p.ok? alvoItem(p.i) : L.home[p.home]; } }
function desenhaItem(i,x,y,s){ if(i===0) roupaDobrada(x,y,s*1.05); else if(i===1) anel(x,y+2,s*1.15); else if(i===2) sandalias(x,y,s*.95); else comida(x,y+8,s*1.1); }
const NOMES=['a roupa','o anel','as sandálias','a comida'];
function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const SP=L1().SP; return { tap: g.porcos.filter(q=>q.st==='solto').map(q=>{ const [x,y]=porcoPos(q); return [x,y-28*SP]; }), r:RP() }; }
  if(g.phase===2){ if(g.chegou) return { drag:[], r:RS() }; const pts=caminho(), ac=compr(pts), s=g.s*ac[ac.length-1]; let nx=pts.length-1; for(let i=1;i<pts.length;i++) if(ac[i]>s+2){ nx=i; break; }
    const [x,y]=filhoPos(), d=50*SS(); return { drag:[[[x,y-d],[pts[nx][0],pts[nx][1]-d]]], r:RS() }; }
  const L=L3(); return { drag:g.itens.filter(p=>!p.ok).map(p=>[[p.x,p.y],alvoItem(p.i)]), r:L.R }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ let best=null, bd=RP()*1.25; const SP=L1().SP; for(const q of g.porcos){ if(q.st!=='solto') continue; const [x,y]=porcoPos(q); const d=Math.hypot(w.sx-x,w.sy-(y-28*SP)); if(d<bd){ bd=d; best=q; } }
    if(!best){ pluck(60,.03); return; } const [x,y]=porcoPos(best); best.fx=x; best.fy=y; best.st='volta'; best.k=0; g.n1++; hud(); [76,79,84].forEach((m,i)=>pluck(m,.06,i*.08));
    if(g.n1===1) gsay('r4','Isso! O porquinho voltou para o cercadinho.',true); else if(g.n1===3) gsay('r5','Faltam só dois porquinhos!',true); return; }
  if(g.phase===2){ if(g.chegou) return; const [x,y]=alvoFilho(); if(Math.hypot(w.sx-x,w.sy-y)<RS()*1.8){ g.drag={filho:true, oy:50*SS()}; pluck(72,.04); } return; }
  let best=null; const L=L3(); for(const p of g.itens){ if(p.ok) continue; if(Math.hypot(w.sx-p.x,w.sy-p.y)<L.R*1.35) best=p; }
  if(best){ g.drag={p:best, ox:best.x-w.sx, oy:best.y-w.sy}; g.itens=g.itens.filter(q=>q!==best).concat([best]); pluck(72,.04); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag, g=GS;
  if(d.filho){ const pts=caminho(), ac=compr(pts), L=ac[ac.length-1], s0=g.s*L, u=U(); let best=-1, bd=1e9; const fx=w.sx, fy=w.sy+d.oy;
    for(let s=Math.max(0,s0-80*u); s<=Math.min(L,s0+220*u); s+=4){ const [x,y]=pontoEm(pts,ac,s); const dd=Math.hypot(fx-x,fy-y); if(dd<bd){ bd=dd; best=s; } }
    if(best>=0 && bd<120*u){ g.s=best/L; const nv=ac.filter((a,i)=>i>0 && a<=best+3).length; if(nv>g.n2){ g.n2=Math.min(4,nv); hud(); [79,83,86].forEach((m,i)=>pluck(m,.05,i*.08)); if(g.n2===2) gsay('r6','Muito bem! Continue pelo caminho.'); }
      const ult=ac[ac.length-1]-ac[ac.length-2]; if(best>=L-ult*.45){ g.chegou=true; g.drag=null; g.n2=4; hud(); g.abT=0; pluck(84,.06); gsay('r7','O pai viu o filho de longe… e correu!',true); } }
    else if(bd>=120*u && g.avisoT<=0){ g.avisoT=6; g.badBy[1]+=.2; gsay('r8','Siga o caminho de terra!'); } }
  if(d.p){ d.p.x=w.sx+d.ox; d.p.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null;
  if(d.p){ const p=d.p, L=L3(); let alvo=-1, bd=L.R*1.6; for(let i=0;i<4;i++){ if(g.itens.some(q=>q.ok && q.i===i)) continue; const [x,y]=alvoItem(i); const dd=Math.hypot(p.x-x,p.y-y); if(dd<bd){ bd=dd; alvo=i; } }
    if(alvo<0) return;
    if(alvo===p.i){ p.ok=true; g.n3++; hud(); pluck(79,.07); pluck(84,.05,.1); if(g.n3>=4) finishPhase(); else if(p.i===0) gsay('r12','A melhor roupa!',true); else if(p.i===1) gsay('r13','Um anel no dedo!',true); else if(p.i===2) gsay('r14','Sandálias nos pés!',true); else gsay('r15','Comida para a festa!',true); }
    else { p.wob=.5; g.badBy[2]+=.34; pluck(52,.07); gsay('r10','Esse lugar é de outra coisa. Tente de novo!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r9','Todos os porquinhos voltaram! Muito bem!',true); g.fimFala=Math.max(3.2,(REC_DUR.r9||3)+.8); }
  else if(g.phase===2){ gsay('r11','O pai abraçou o filho. Que alegria!',true); g.fimFala=Math.max(3.4,(REC_DUR.r11||2.5)+.9); }
  else gsay('r16','Que festa! O filho que estava perdido foi achado!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; if(g.drag && g.drag.p) g.drag=null; if(g.phase===3) itensEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt; if(g.avisoT>0) g.avisoT-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r16||3.5)+1.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_filho_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ for(const q of g.porcos){ if(q.st==='volta'){ q.k+=dt*1.1; if(q.k>=1){ q.st='ok'; pluck(88,.04); } } } if(!g.finished && g.porcos.every(q=>q.st==='ok')) finishPhase(); }
  if(g.phase===2 && g.chegou){ g.abT+=dt; if(g.abT>1.8 && !g.finished) finishPhase(); }
  if(g.phase===3){ for(const p of g.itens){ if(p.wob>0) p.wob-=dt; const arr=g.drag && g.drag.p===p; const [hx,hy]=p.ok? alvoItem(p.i) : L3().home[p.home]; if(!arr){ p.x=lerp(p.x,hx,.25); p.y=lerp(p.y,hy,.25); } } if(g.finished) g.dancaT+=dt; }
}
function ceuDia(){ ctx.fillStyle=vgrad(0,H*.5,[[0,'#8fd0f0'],[1,'#e6f4f0']]); ctx.fillRect(0,0,W,H); }
function gameDraw(){ const g=GS, u=U(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const L=L1(), p=L.pen, SP=L.SP, ep=W<700;
    ceuDia(); glow(W*.85,H*.08,160*u,'#fff4cc',.6); ell(W*.85,H*.08,28*u,28*u,'#fff4d0'); cloud(W*.3,H*.1,.8*u,'#ffffff','#e6eef4',.8); cloud(W*.65,H*.16,.6*u,'#ffffff','#e6eef4',.7);
    const hz=ep? H*.18 : H*.3; ctx.fillStyle=vgrad(hz,H,[[0,'#b8d07a'],[1,'#7a9a48']]); ctx.fillRect(0,hz,W,H-hz); ctx.save(); ctx.globalAlpha=.6; ctx.fillStyle='#a8c870'; for(let i=0;i<3;i++) ctx.fillRect(0,hz+i*12,W,5); ctx.restore();
    if(!ep){ oliveira(W*.94,hz+20,.9*u); oliveira(W*.05,hz+16,.7*u); }
    // cercadinho
    ell(p.x,p.y+p.h*.12,p.w*.46,p.h*.42,'rgba(140,100,60,.35)'); ctx.save(); ctx.translate(p.x,p.y-p.h*.22); const cs=Math.min(1.4,p.h/120); ctx.scale(cs,cs); cerca(-p.w/2/cs,p.w/2/cs,0,'#8a6a44'); ctx.restore();
    for(let i=0;i<5;i++){ if(g.porcos.some(q=>q.i===i && q.st!=='solto')) continue; const [vx,vy]=vaga(i); ctx.save(); ctx.globalAlpha=.25; ell(vx,vy,30*SP,8*SP,'#5a3a22'); ctx.restore(); }
    const ord=g.porcos.slice().sort((a,b)=>porcoPos(a)[1]-porcoPos(b)[1]);
    for(const q of ord){ const [x,y]=porcoPos(q), solto=q.st==='solto'; let dir=1; if(solto) dir=Math.cos(G*.6+q.ph)>0? 1 : -1; else if(q.st==='volta') dir=vaga(q.i)[0]>(q.fx||0)? 1 : -1; else dir=q.i%2? -1 : 1;
      if(solto) glow(x,y-28*SP,70*SP,'#fff7d0',.1+.06*Math.sin(G*3+q.i)); porquinho(x,y,SP,dir,{ph:q.ph,anda:solto,pula:q.st==='volta',feliz:q.st==='ok',lama:q.i%2}); if(q.st==='ok') coracoes(x,y-60*SP,1,.6*SP); }
    // cerca da frente
    ctx.save(); ctx.translate(p.x,p.y+p.h*.52); const cs2=Math.min(1.4,p.h/120); ctx.scale(cs2,cs2); cerca(-p.w/2/cs2,p.w/2/cs2,0,'#9a7a50'); ctx.restore();
    if(!ep) person('filho_pobre',Math.max(40*u,p.x-p.w*.62),p.y+p.h*.5,{pose:g.finished? 'armsup' : 'stand',dir:1,s:.9*u});
    if(g.finished) brilhos(p.x,p.y,p.w*.4,6); }
  else if(g.phase===2){ const pts=caminho(), ac=compr(pts), ep=W<700, S=SS(), [hx,hy]=pts[pts.length-1];
    ceuDia(); ctx.fillStyle=vgrad(0,H,[[0,'#c0d888'],[1,'#88a858']]); ctx.fillRect(0,H*.12,W,H); ctx.save(); ctx.globalAlpha=.5; for(let i=0;i<14;i++){ ell(((i*271)%1000)/1000*W,H*.2+((i*137)%700)/700*H*.75,28,10,'#a8c870'); } ctx.restore();
    // riacho atravessando o 1º trecho
    const m=[(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2]; ctx.save(); ctx.strokeStyle='#6fb4e0'; ctx.lineWidth=34*u; ctx.lineCap='round'; ctx.beginPath();
    if(ep){ ctx.moveTo(-20,m[1]+20); ctx.bezierCurveTo(W*.3,m[1]-30,W*.7,m[1]+30,W+20,m[1]-10); } else { ctx.moveTo(m[0]-30,H*.12); ctx.bezierCurveTo(m[0]+40,H*.4,m[0]-40,H*.7,m[0]+20,H+20); } ctx.stroke(); ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=4; ctx.setLineDash([14,18]); ctx.lineDashOffset=-G*30; ctx.stroke(); ctx.restore();
    estrada(pts,40*u,'#dcc08c');
    // ponte sobre o riacho
    { const an=Math.atan2(pts[1][1]-pts[0][1],pts[1][0]-pts[0][0]); ctx.save(); ctx.translate(m[0],m[1]); ctx.rotate(an); ctx.fillStyle='#a87848'; rr(-50*u,-24*u,100*u,48*u,6); ctx.fill(); ctx.strokeStyle='#7a5230'; ctx.lineWidth=3; for(let i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(i*13*u,-24*u); ctx.lineTo(i*13*u,24*u); ctx.stroke(); } ctx.fillStyle='#6a4428'; ctx.fillRect(-52*u,-28*u,104*u,6*u); ctx.fillRect(-52*u,22*u,104*u,6*u); ctx.restore(); }
    // árvores perto das curvas
    for(const [i,dx] of [[2,-1],[3,1]]){ const [x,y]=pts[i]; oliveira(x+dx*70*u,y-6,.75*u); }
    if(!ep) tree(W*.4,H*.45,.7*u,'#7a9a58','#4a6a38');
    // marcas do caminho (pegadinhas que brilham até o filho passar)
    for(let i=1;i<pts.length-1;i++){ if(g.n2>=i) continue; const [x,y]=pts[i]; glow(x,y,30*u,'#fff4b0',.5+.2*Math.sin(G*4+i)); brilho4(x,y,10*u,.9); }
    // a casa do pai
    ctx.save(); ctx.translate(hx,hy); casaPai(0,0,(ep? .45 : .55)*u,{festa:g.chegou}); ctx.restore();
    const [px0,py0]=paiCasa(), [fx,fy,fd]=filhoPos();
    if(g.chegou){ const k=ease(clamp(g.abT/1.4,0,1)), px=lerp(px0,fx+28*S,k), py=lerp(py0,fy,k);
      if(k<1){ person('filho_pobre',fx,fy,{pose:'stand',dir:1,s:S}); person('pai',px,py,{pose:'walk',dir:-1,s:S}); }
      else { abraco('filho_pobre',fx,fy,S,false); coracoes(fx+14*S,fy-130*S,3,u); } }
    else { person('pai',px0,py0,{pose:g.s>.55? 'lookup' : 'stand',dir:-1,s:S});
      person('filho_pobre',fx,fy,{pose:g.drag? 'walk' : 'stand',dir:fd,s:S});
      if(!g.drag && g.banner<=0){ const [ax,ay]=alvoFilho(); glow(ax,ay,60*u,'#fff4b0',.25+.1*Math.sin(G*5)); } } }
  else { const L=L3(), ep=W<700, [sx,sy]=L.son, R=L.R;
    ctx.fillStyle=vgrad(0,H,[[0,g.finished? '#3a3a6a' : '#f6e8c8'],[1,g.finished? '#6a5a7a' : '#e0c89a']]); ctx.fillRect(0,0,W,H);
    // parede da casa com luzinhas
    ctx.fillStyle=g.finished? '#8a7458' : '#ecd8b0'; ctx.fillRect(0,0,W,H*.12); ctx.strokeStyle='rgba(90,60,30,.5)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,H*.14); ctx.quadraticCurveTo(W/2,H*.24,W,H*.14); ctx.stroke();
    for(let i=0;i<12;i++){ const k=i/11, lx=k*W, ly=H*.14+Math.sin(k*Math.PI)*H*.1*.95+6; glow(lx,ly,24*u,'#ffd27a',g.finished? .7 : .35); ell(lx,ly,6*u,7*u,['#ffd75e','#ff8fb3','#8fd0f2','#9fe08a'][i%4]); }
    ctx.fillStyle=g.finished? '#5a4a40' : '#c8a878'; ctx.fillRect(0,ep? H*.66 : H*.7,W,H);
    // a mesa
    mesa(L.mesa[0],L.mesa[1],L.ms,false);
    if(!ep){ person('pai',sx-170*u,sy,{pose:g.finished? 'dance' : 'open',dir:1,s:1.6*u}); person('servo1',W*.62,L.mesa[1]+8,{pose:g.finished? 'dance' : 'stand',dir:-1,s:1.2*u}); }
    // o filho: troca de roupa quando a roupa chega
    const temRoupa=g.itens.some(p=>p.ok && p.i===0), temAnel=g.itens.some(p=>p.ok && p.i===1), temSand=g.itens.some(p=>p.ok && p.i===2), temCom=g.itens.some(p=>p.ok && p.i===3);
    const fid=temRoupa? 'filho_festa' : 'filho_pobre', bob=g.finished? Math.abs(Math.sin(G*4))*10 : 0;
    person(fid,sx,sy-bob,{pose:g.finished? 'dance' : 'open',dir:1,s:L.S});
    if(temSand){ const S=L.S*CAST.filho_pobre.s; ell(sx-6*S,sy-bob+1,9*S,3.5*S,'#a8703a'); ell(sx+8*S,sy-bob+1,9*S,3.5*S,'#a8703a'); }
    if(temAnel && !g.finished){ const [ax,ay]=alvoItem(1); ell(ax,ay,6*u,6*u,'#e8b830'); ell(ax,ay-7*u,4*u,4*u,'#e8505e'); brilhos(ax,ay,16*u,2); }
    if(temCom) comida(L.mesa[0],L.mesa[1]-60*L.ms,L.ms*1.1);
    // lugares (alvos tracejados)
    for(let i=0;i<4;i++){ if(g.itens.some(p=>p.ok && p.i===i)) continue; const [x,y]=alvoItem(i); ctx.save(); ctx.globalAlpha=.85; ctx.setLineDash([8,7]); ctx.lineWidth=3; ctx.strokeStyle='rgba(255,253,246,.95)'; ctx.beginPath(); ctx.arc(x,y,R*.85,0,7); ctx.stroke(); ctx.strokeStyle='rgba(138,90,48,.6)'; ctx.lineDashOffset=7; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha=.3; desenhaItem(i,x,y,R/44); ctx.restore(); }
    // bandeja e os itens
    if(!g.finished){ const hy=L.home[0][1]; ctx.fillStyle='rgba(138,90,48,.25)'; rr(L.home[0][0]-R*1.3,hy-R*1.2,L.home[3][0]-L.home[0][0]+R*2.6,R*2.4,R*.6); ctx.fill(); }
    for(const p of g.itens) if(!p.ok){ const arr=g.drag && g.drag.p===p, sh=p.wob>0? Math.sin(G*50)*6 : 0; if(!arr) glow(p.x,p.y,R*1.4,'#fff7d0',.2+.1*Math.sin(G*4+p.i)); ctx.save(); ctx.fillStyle='rgba(255,253,246,.9)'; ctx.beginPath(); ctx.arc(p.x+sh,p.y,R,0,7); ctx.fill(); ctx.restore(); desenhaItem(p.i,p.x+sh,p.y,R/44*(arr? 1.15 : 1)); }
    if(g.finished){ notas(W/2,H*.45,5,u); confete(30,0,W,0,H); coracoes(sx,sy-L.S*130,3,u); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? '👆 Toque nos porquinhos' : (g.drag? '' : (g.phase===2? (g.chegou? '' : '👆 Arraste o filho pelo caminho') : '👆 Arraste cada coisa para o seu lugar'));
    if(msg){ const my= deitado()? H*.96 : (W<700? H*.12+10 : H*.96); ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=innerHeight<=520? H*.56 : H*.24; /* celular deitado: a legenda fica no alto, então o título da fase desce */ ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_filho_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
