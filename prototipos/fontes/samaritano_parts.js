//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  professor:{ robe:['#4a6aa8','#2c4a80'], sash:'#e8d4a0', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', beard:true, beardC:'#5a4a3a', cap:'#f0e6cc', s:1 },
  viajante:{ robe:['#d8c4a0','#a8906a'], sash:'#8a5a34', skin:['#e8b48a','#c98f62'], hair:'#5a3a22', beard:true, beardC:'#5a3a22', s:.96 },
  samaritano:{ robe:['#4aa89a','#2a7a6e'], sash:'#f2c24a', skin:['#c98f62','#a8714a'], hair:'#c86a52', scarf:'#e8846a', beard:true, beardC:'#2a1e14', s:1.02 },
  sacerdote:{ robe:['#f4f1e8','#cfc8b4'], sash:'#5a7ac0', skin:['#e2b088','#c08060'], hair:'#8a8278', beard:true, beardC:'#b8b0a4', cap:'#ffffff', s:1 },
  levita:{ robe:['#a89ac8','#7a6aa0'], sash:'#e8d4a0', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', cap:'#d8c8a0', s:.98 },
  dono:{ robe:['#c98a5a','#965a30'], sash:'#f4ecd8', skin:['#e2ab7c','#c48a5a'], hair:'#4a3320', beard:true, beardC:'#4a3320', s:.98 },
  ouv1:{ robe:['#8fa86a','#5f7a42'], sash:'#6b4423', skin:['#e8b48a','#c98f62'], hair:'#5a3a22', s:.92 },
  ouv2:{ robe:['#d89a5a','#a86a30'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', scarf:'#e8d8b0', s:.9 },
  crianca:{ robe:['#f0a8b0','#c87880'], sash:'#ffffff', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', s:.66 },
//@@SCENES
/* ===== O Bom Samaritano: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// balãozinho de pensamento/conversa com um desenho dentro
function balao(x,y,r,a,dentro,rabo){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); ctx.ellipse(x,y,r*1.25,r,0,0,7); ctx.fill(); const [tx,ty]=rabo||[x-r*.6,y+r*1.3]; ell(lerp(x,tx,.55),lerp(y,ty,.55),r*.16,r*.13,'rgba(255,253,246,.96)'); ell(tx,ty,r*.09,r*.08,'rgba(255,253,246,.96)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,r*1.18,r*.93,0,0,7); ctx.clip(); ctx.translate(x,y); ctx.scale(r/60,r/60); dentro(); ctx.restore(); ctx.restore(); }
// câmera que enquadra os pés (yp) a ~72% da altura da tela, com zoom z
const cyOf=(yp,z)=>yp-.28*H/(z*ZOOM*PZ());
function fc(x,yp,z,a){ a=a||.04; cam.x=lerp(cam.x,x,a); cam.z=lerp(cam.z,z,a); cam.y=lerp(cam.y,cyOf(yp,cam.z),a); }
const deitado=()=>innerHeight<=520; // celular deitado: a legenda fica no alto da tela
function interrog(x,y,s,a,c){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.font='800 '+Math.round(34*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.strokeText(c||'?',x,y); ctx.fillStyle='#2B3A55'; ctx.fillText(c||'?',x,y); ctx.restore(); }
function estrelinha(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); glow(x,y,r*2.6,'#fff4c0',.55); starShape(x,y,r,'#ffd84a'); ell(x-r*.2,y-r*.25,r*.18,r*.12,'rgba(255,255,255,.7)'); ctx.restore(); }
function oliveira(x,y,s){ tree(x,y,s,'#a4bc78','#6e8a52'); for(let i=0;i<5;i++) ell(x+(i-2)*14*s,y-(80+(i%2)*20)*s,3*s,2.4*s,'#5a6a3a'); }
function pedraG(x,y,r,c1,c2){ shade(x,y-r*.5,r,r*.55,c1||'#c8b49c',c2||'#9a846a'); ell(x-r*.3,y-r*.75,r*.3,r*.13,'rgba(255,255,255,.25)'); }
// o caminho de Jerusalém a Jericó: estrada de pedras entre morros secos
function morros(){ layer(0,()=>{ sky('#8fd0f0','#cfeaf4','#fbe7c4'); sunDisk2(380,-250,34); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-280+(i%2)*40,.9,'#ffffff','#dfe6ee',.85); });
  layer(.2,()=>{ ridge(-30,150,.004,1.3,'#dcc6a0','#ead8b4',3000); });
  layer(.5,()=>{ ridge(-4,80,.007,3.1,'#c8b07c','#dcc896',3000); for(const px of [-760,-430,460,780]) oliveira(px,-6,.55); }); }
function estrada(){ ground('#d2bc88','#b09868');
  ctx.fillStyle=vgrad(-28,60,[[0,'#ead8b0'],[1,'#d4bc8e']]); ctx.fillRect(-2600,-28,5200,86);
  for(let i=0;i<70;i++){ const x=-2500+((i*173)%5000), y=-20+((i*61)%74); shade(x,y,7+(i%3)*4,4+(i%2)*2,'#c8b494','#a8946e'); }
  for(let i=0;i<14;i++){ const x=-2400+((i*397)%4800); ell(x,74+((i*29)%40),22+(i%3)*8,7,'rgba(120,140,70,.35)'); } }
// poeira e as sombras dos ladrões correndo para longe (sem mostrar nada de violência)
function poeira(x,y,a,s){ if(a<=0) return; s=s||1; ctx.save(); ctx.globalAlpha=a; for(let i=0;i<9;i++){ const ang=i*.8+G*.7; ell(x+Math.cos(ang)*46*s,y-40*s+Math.sin(ang*1.3)*30*s,40*s,30*s,i%2?'#efe2c6':'#e4d2b0'); } ctx.restore(); }
function sombra(x,y,s,ph,a,leva){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y); ctx.scale(s,s); const w=Math.sin(G*16+ph)*14, c='rgba(60,50,72,.5)';
  ell(0,2,26,6,'rgba(60,50,72,.18)'); ctx.strokeStyle=c; ctx.lineWidth=10; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-4,-34); ctx.lineTo(-4+w,0); ctx.moveTo(4,-34); ctx.lineTo(4-w,0); ctx.stroke();
  ctx.save(); ctx.rotate(.22); ell(0,-56,18,30,c); ell(4,-96,15,15,c); ctx.restore(); if(leva) ell(-22,-78,14,12,c); ctx.restore(); }
function trouxa(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); shade(0,-12,16,13,'#c9a46a','#8a6a3a'); ctx.strokeStyle='#6b4423'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-6,-24); ctx.lineTo(0,-20); ctx.lineTo(6,-24); ctx.stroke(); ctx.restore(); }
// objetos do cuidado
function jarro(x,y,s,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot||0); ctx.scale(s,s); softShadow(0,2,18,.2); shade(0,-16,15,16,'#d88a5a','#a85e32'); ctx.fillStyle='#c0743e'; rr(-7,-40,14,12,4); ctx.fill(); ell(0,-40,9,3,'#8a4a22');
  ctx.strokeStyle='#a85e32'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.arc(13,-22,7,-1.3,1.3); ctx.stroke(); ell(-4,-22,3,7,'rgba(255,255,255,.25)'); ell(0,-14,10,2.2,'rgba(214,170,40,.6)'); ctx.restore(); }
function gotas(x0,y0,x1,y1,a){ if(a<=0) return; for(let i=0;i<4;i++){ const k=((G*1.6+i/4)%1); ctx.save(); ctx.globalAlpha=a*(1-k*.4); ell(lerp(x0,x1,k),lerp(y0,y1,k)+k*k*6,2.6,3.6,'#e2b93a'); ctx.restore(); } }
function pano(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,22,.2); ctx.fillStyle='#fbf6ea'; rr(-20,-22,40,22,5); ctx.fill(); ctx.strokeStyle='#d8cdb4'; ctx.lineWidth=2; for(let k=0;k<3;k++){ ctx.beginPath(); ctx.moveTo(-16,-16+k*6); ctx.lineTo(16,-16+k*6); ctx.stroke(); } ctx.fillStyle='#7aaed8'; ctx.fillRect(-20,-6,40,3); ctx.restore(); }
function curativoRolo(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,22,.2); ctx.save(); ctx.rotate(-.35); ctx.fillStyle='#f6d8b4'; rr(-22,-8,44,16,8); ctx.fill(); ctx.fillStyle='#fffdf6'; rr(-8,-7,16,14,3); ctx.fill(); ctx.fillStyle='rgba(200,160,120,.5)'; for(const dx of [-16,-12,12,16]) ell(dx,0,1.2,1.2,'rgba(200,160,120,.6)'); ctx.restore(); ctx.restore(); }
function moeda(x,y,r,a){ ctx.save(); ctx.globalAlpha=a==null?1:a; glow(x,y,r*2.2,'#fff0b0',.35); shade(x,y,r,r,'#ffe27a','#d8a42a'); ell(x,y,r*.68,r*.68,'rgba(255,255,255,.18)'); ctx.strokeStyle='#c08a1e'; ctx.lineWidth=Math.max(1.5,r*.1); ctx.beginPath(); ctx.arc(x,y,r*.68,0,7); ctx.stroke(); ell(x-r*.3,y-r*.35,r*.2,r*.12,'rgba(255,255,255,.7)'); ctx.restore(); }
// a hospedaria, vista de fora
function hospedariaFora(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,6,240,.25);
  ctx.fillStyle=vgrad(-230,0,[[0,'#f0dcb4'],[1,'#d4b888']]); ctx.fillRect(-180,-210,360,210); ctx.fillStyle='#c8a878'; ctx.fillRect(-196,-224,392,18);
  ctx.fillStyle=vgrad(-300,-210,[[0,'#ead2a6'],[1,'#d8bc8e']]); ctx.fillRect(-80,-300,160,90); ctx.fillStyle='#c8a878'; ctx.fillRect(-92,-312,184,14);
  for(const wx of [-120,120]){ ctx.fillStyle='#ffd88a'; rr(wx-20,-160,40,46,14); ctx.fill(); glow(wx,-138,60,'#ffc070',.35); ctx.strokeStyle='#8a6a44'; ctx.lineWidth=5; rr(wx-20,-160,40,46,14); ctx.stroke(); }
  ctx.fillStyle='#ffd88a'; rr(-16,-280,32,40,12); ctx.fill();
  ctx.fillStyle=vgrad(-130,0,[[0,'#9a6a3a'],[1,'#6a4424']]); ctx.beginPath(); ctx.moveTo(-40,0); ctx.lineTo(-40,-90); ctx.arc(0,-90,40,Math.PI,0); ctx.lineTo(40,0); ctx.closePath(); ctx.fill();
  ell(24,-50,4,4,'#f2c24a'); // placa com uma tigela
  ctx.strokeStyle='#6b4423'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(60,-180); ctx.lineTo(110,-180); ctx.moveTo(100,-180); ctx.lineTo(100,-168); ctx.stroke(); ctx.fillStyle='#e8c88a'; rr(78,-170,46,34,6); ctx.fill(); ctx.strokeStyle='#8a6a3a'; ctx.lineWidth=3; rr(78,-170,46,34,6); ctx.stroke();
  ctx.fillStyle='#b8703e'; ctx.beginPath(); ctx.moveTo(88,-156); ctx.lineTo(114,-156); ctx.quadraticCurveTo(110,-142,101,-142); ctx.quadraticCurveTo(92,-142,88,-156); ctx.fill();
  // cocheira com feno ao lado
  ctx.fillStyle='#a8865a'; ctx.fillRect(180,-120,120,120); ctx.fillStyle='#8a6a44'; ctx.fillRect(172,-130,136,12); ell(240,-14,46,16,'#e8c86a'); ell(226,-24,30,12,'#f2d47a');
  ctx.restore(); }
// o quarto da hospedaria (fundo)
function quartoFundo(){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#f0dcb6'],[1,'#ccb084']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-560,0,[[0,'#f2e0bc'],[1,'#dcc092']]); ctx.fillRect(-2000,-800,4000,800); ctx.fillStyle=vgrad(0,300,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.fillStyle='#a07a50'; ctx.fillRect(-2000,-8,4000,10); ctx.strokeStyle='rgba(150,110,70,.15)'; ctx.lineWidth=2; for(let yy=-520;yy<-20;yy+=30){ ctx.beginPath(); ctx.moveTo(-2000,yy); ctx.lineTo(2000,yy); ctx.stroke(); }
    ctx.save(); ctx.beginPath(); rr(-60,-360,150,120,40); ctx.clip(); ctx.fillStyle=vgrad(-360,-240,[[0,'#7cc6ec'],[1,'#d8f0f8']]); ctx.fillRect(-60,-360,150,120); ctx.restore(); ctx.strokeStyle='#8a6a44'; ctx.lineWidth=8; rr(-60,-360,150,120,40); ctx.stroke(); }); }
// cama, travesseiro, sopa e lamparina (filme e jogo usam os mesmos desenhos)
function cama(x,y,w,arrumada,trav){ const h=w*.22; ctx.save(); softShadow(x,y+h*1.1,w*.55,.25);
  ctx.fillStyle='#8a5a30'; rr(x-w/2-8,y-h*1.3,16,h*2.4,6); ctx.fill(); rr(x+w/2-8,y-h*.7,16,h*1.8,6); ctx.fill();
  ctx.fillStyle=vgrad(y,y+h,[[0,'#a8703e'],[1,'#7a4a24']]); rr(x-w/2,y,w,h,8); ctx.fill();
  ctx.fillStyle='#f6efe0'; rr(x-w/2+6,y-h*.45,w-12,h*.55,h*.25); ctx.fill();
  if(trav>0){ const k=Math.min(1,trav), py=y-h*.55; ctx.save(); ctx.translate(x-w*.33,py); ctx.scale(k*(1+.08*Math.sin(G*3)),k); shade(0,0,w*.12,h*.42,'#ffffff','#e4dccc'); ell(-w*.03,-h*.12,w*.05,h*.1,'rgba(255,255,255,.8)'); ctx.restore(); }
  if(arrumada){ ctx.fillStyle=vgrad(y-h*.5,y+h*.2,[[0,'#7ab0d8'],[1,'#4a80b0']]); rr(x-w*.18,y-h*.5,w*.66,h*.7,h*.25); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x-w*.18,y-h*.28); ctx.lineTo(x+w*.48,y-h*.28); ctx.stroke(); }
  else { for(const [dx,dy,rx,ry,c] of [[-.05,-.35,.14,.32,'#6aa0c8'],[.12,-.2,.16,.28,'#5a90bc'],[.3,-.42,.12,.3,'#7ab0d8'],[.38,-.05,.1,.2,'#4a80b0']]) ell(x+dx*w,y+dy*h,rx*w,ry*h,c,.3); }
  ctx.restore(); }
function sopa(x,y,s,cheia){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#8a5a30'; rr(-46,-6,92,12,5); ctx.fill(); ctx.fillRect(-38,4,10,46); ctx.fillRect(28,4,10,46);
  ctx.fillStyle='#c87a4a'; ctx.beginPath(); ctx.moveTo(-26,-28); ctx.lineTo(26,-28); ctx.quadraticCurveTo(22,-6,0,-6); ctx.quadraticCurveTo(-22,-6,-26,-28); ctx.fill(); ell(0,-28,26,6,cheia? '#f0b050' : '#7a4a2a');
  if(cheia){ ell(-8,-29,4,2,'#8aba4a'); ell(7,-28,4,2,'#e87a4a'); ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=3; ctx.lineCap='round'; for(let i=0;i<3;i++){ const ph=G*2+i*2; ctx.beginPath(); ctx.moveTo(-12+i*12,-38); ctx.quadraticCurveTo(-18+i*12+Math.sin(ph)*5,-50,-12+i*12,-62); ctx.stroke(); } }
  ell(30,-8,9,4,'#e8d4a8'); ctx.restore(); }
function lamparina(x,y,s,acesa){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); if(acesa){ glow(14,-26,170,'#ffd27a',.45); }
  ctx.fillStyle='#8a5a30'; rr(-40,0,80,10,4); ctx.fill(); shade(0,-10,26,11,'#d88a5a','#a85e32'); ctx.fillStyle='#c0743e'; ctx.beginPath(); ctx.moveTo(18,-14); ctx.lineTo(36,-20); ctx.lineTo(34,-12); ctx.lineTo(18,-6); ctx.fill(); ell(0,-18,8,3,'#6a3a1a');
  if(acesa){ const f=1+.12*Math.sin(G*14); ell(36,-30*f,5,11*f,'#ffb030'); ell(36,-27,2.6,6,'#fff4c0'); } ctx.restore(); }
// cenário do monte onde Jesus ensina
function monte(){ layer(0,()=>{ sky('#8fd0f0','#cfeaf4','#f6f0d0'); sunDisk2(-380,-260,32); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-280+(i%2)*40,.9,'#ffffff','#dfe6ee',.85); });
  layer(.2,()=>ridge(-20,120,.004,2.2,'#b8cc90','#cddcaa',3000)); layer(.5,()=>{ ridge(0,50,.008,4,'#a8c07c','#c0d496',3000); for(const px of [-700,520,760]) oliveira(px,0,.6); }); }
function gente(o){ o=o||{}; ground('#b8c47a','#8ea058'); oliveira(-300,-14,1.35); pedraG(-150,6,44,'#cdbda4','#9a8a72');
  person('jesus',-150,-30,{pose:'sit',dir:1});
  person('crianca',-40,44,{pose: o.festa? 'armsup' : 'sit',dir:-1}); person('ouv1',30,30,{pose: o.festa? 'armsup' : 'sit',dir:-1,ph:1}); person('ouv2',95,40,{pose:'sit',dir:-1,ph:2});
  person('professor',200,14,{pose: TALK==='professor'? 'open' : (o.festa? 'stand' : 'hold'),dir:-1,happy:o.feliz}); }
// a historinha que Jesus conta, desenhada dentro do balão
function mini3(){ ctx.fillStyle='#e8d8b0'; ctx.fillRect(-90,-70,180,140); ctx.fillStyle='#d2bc88'; ctx.fillRect(-90,28,180,50);
  person('sacerdote',-58,40,{pose:'walk',dir:-1,s:.42}); person('levita',-20,40,{pose:'walk',dir:-1,s:.42}); person('samaritano',36,42,{pose:'kneel',dir:-1,s:.42}); person('viajante',6,44,{pose:'sit',dir:1,s:.4,band:true});
  coracao(36,-30,9,'#f07a8a'); }
function miniEstrada(){ ctx.fillStyle='#cfeaf4'; ctx.fillRect(-90,-70,180,140); ell(-30,10,120,40,'#dcc6a0'); ctx.fillStyle='#e0cc9e'; ctx.fillRect(-90,24,180,50); person('viajante',-10,40,{pose:'walk',dir:1,s:.5}); trouxa(-30,4,.5); }
function miniAjuda(){ ctx.fillStyle='#e8d8b0'; ctx.fillRect(-90,-70,180,140); ctx.fillStyle='#d2bc88'; ctx.fillRect(-90,28,180,50); person('viajante',-24,46,{pose:'sit',dir:1,s:.55,band:true}); person('samaritano',30,44,{pose:'kneel',dir:-1,s:.55}); coracao(4,-34,11,'#f07a8a'); }

SC.ensina = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, perto=TALK==='jesus';
  if(perto) fc(ep? -110 : -80,0,zc(1.6,150)); else fc(0,40,zc(1.3,330));
  monte(); layer(1,()=>{ gente(); if(perto){ const a=ss(.8,1.6,t), [bx,by]=deitado()? [0,-100] : [-40,-180]; balao(bx,by,50,a,miniEstrada,deitado()? [-90,-90] : [-110,-120]); } }); };
SC.pergunta = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; fc(ep? 140 : 90,20,zc(1.55,170));
  monte(); layer(1,()=>{ gente(); const q=ss(1,1.8,t), [qx,qy]=deitado()? [255,-95] : [170,-150]; interrog(qx,qy+Math.sin(G*3)*4,1.1,q); interrog(qx+45,qy-20+Math.sin(G*3+1)*4,.8,q*.8); }); };
SC.estrada = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  if(ep){ const z0=zc(1.1,240), z1=zc(1.3,210); setCam([-170,cyOf(20,z0),z0],[-60,cyOf(20,z1),z1],t/5); } else setCam([-220,cyOf(20,1.1),1.1],[-50,cyOf(20,1.35),1.35],t/6);
  const anda=ss(0,3.2,t), x=lerp(-320,-60,anda), caiu=t>4.0;
  morros(); layer(1,()=>{ estrada();
    if(!caiu){ person('viajante',x,14,{pose: t<3.2? 'walk' : 'stand',dir:1}); trouxa(x-24,-40,.9); }
    else person('viajante',-60,16,{pose:'sit',dir:1,sad:true,torn:true,dodoi:ss(4.2,4.8,t)});
    const pa=clamp((t-3.1)/.4,0,1)*clamp((5.2-t)/1,0,1); poeira(-60,6,pa*.95,1.1);
    if(t>3.6){ const k=clamp((t-3.6)/3.2,0,1), a=clamp((7-t)/1.4,0,1)*clamp((t-3.6)*3,0,1);
      for(let i=0;i<2;i++){ sombra(lerp(-20+i*40,620+i*60,k),10-i*14,.95-k*.3,i*2,a*.9,i===0); } } }); };
SC.caido = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; fc(0,20,zc(1.9,130),.05);
  morros(); layer(1,()=>{ estrada(); person('viajante',0,16,{pose:'sit',dir:1,sad:true,torn:true,dodoi:1}); pedraG(-120,30,22); pedraG(140,40,16); }); };
// o sacerdote e o levita passam pelo outro lado
function passaPor(id,u,u0,u1){ const v=clamp((u-u0)/(u1-u0),0,1); if(v<=0||v>=1) return; const x= v<.38? lerp(560,180,v/.38) : (v<.52? 180 : lerp(180,-700,(v-.52)/.48));
  const y=lerp(20,-48,ss(.4,.6,v)), s=lerp(1,.8,ss(.4,.6,v)); person(id,x,y,{pose:(v>=.38&&v<.52)? 'stand' : 'walk',dir:-1,s}); }
SC.passam = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, u=t/9.8; /* tempo fixo (MIN_DUR do build): a gravação dos vídeos estica a fala */
  fc(ep? -40 : 0,40,zc(1.15,300),.05);
  morros(); layer(1,()=>{ estrada(); passaPor('sacerdote',u,.02,.5); passaPor('levita',u,.5,.98); person('viajante',-190,40,{pose:'sit',dir:1,sad:true,torn:true,dodoi:1}); }); };
SC.samaritano = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.65; const ep=W<700, k=ease(ss(0,4.6,t)), x=lerp(560,20,k), anda=t<4.6;
  fc(ep? -30 : 40,30,zc(1.3,260));
  morros(); layer(1,()=>{ estrada(); person('viajante',-150,34,{pose:'sit',dir:1,sad:true,torn:true,dodoi:1});
    donkey(x+110,14,1.05,-1,anda); person('samaritano',x,18,{pose: anda? 'walk' : 'stand',dir:-1});
    if(t>5){ const a=clamp((t-5)*1.5,0,1); ctx.save(); ctx.globalAlpha=a; coracoes(x-10,-130,3); ctx.restore(); } }); };
SC.cuida = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff0c8'; LIGHT.rimA=.65; const ep=W<700; fc(ep? -80 : -60,30,zc(1.65,170));
  morros(); layer(1,()=>{ estrada(); donkey(110,6,1.05,-1,false); person('viajante',-150,30,{pose:'sit',dir:1,sad:t<2.5,torn:true,dodoi:1}); person('samaritano',-40,30,{pose:'kneel',dir:-1}); coracoes(-95,-110,2); }); };
SC.curativo = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff0c8'; LIGHT.rimA=.65; const ep=W<700, u=t/10.4; /* tempo fixo (MIN_DUR do build) */
  morros();
  if(u<.56){ fc(ep? -100 : -90,30,zc(2,120),.05);
    layer(1,()=>{ estrada(); donkey(110,6,1.05,-1,false); const band=u>.4; person('viajante',-150,30,{pose:'sit',dir:1,torn:true,dodoi:1,band});
      person('samaritano',-40,30,{pose:'kneel',dir:-1});
      if(u<.24){ jarro(-92,-18,.75,-.9); gotas(-104,-16,-128,18,1); } else if(u<.4){ pano(-112,14,.7); brilhos(-130,14,16,2); } else { brilhos(-130,18,26,3); pano(-80,44,.5); } }); }
  else { const v=ss(.58,1,u), x=lerp(-160,430,v); cam.x=x+(ep? 60 : 160); cam.z=zc(1.2,ep? 240 : 300); cam.y=cyOf(14,cam.z);
    layer(1,()=>{ estrada(); hospedariaFora(820,0,.95); donkey(x,10,1.15,1,v<1); person('viajante',x+4,-36,{pose:'sit',dir:1,s:.9,torn:true,band:true}); person('samaritano',x+90,14,{pose: v<1? 'walk' : 'stand',dir:1});
      ctx.strokeStyle='#6b4423'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(x+48,-60); ctx.quadraticCurveTo(x+70,-40,x+80,-50); ctx.stroke(); }); } };
SC.hospedaria = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; fc(ep? -25 : 20,6,zc(1.35,ep? 285 : 250));
  quartoFundo(); layer(1,()=>{ lamparina(-240,-150,1,true); ctx.fillStyle='#8a5a30'; rr(-290,-142,100,10,4); ctx.fill();
    cama(-130,-40,250,true,1); person('viajante',-200,-46,{pose:'sit',dir:1,s:.9,band:true,sleep:true}); ctx.fillStyle=vgrad(-80,-30,[[0,'#7ab0d8'],[1,'#4a80b0']]); rr(-190,-70,190,36,14); ctx.fill();
    person('samaritano',60,6,{pose: t>1.6&&t<3.6? 'point' : 'stand',dir:1}); person('dono',200,4,{pose: t>2.6? 'hold' : 'stand',dir:-1});
    const k=ss(2,3.4,t); for(let i=0;i<2;i++){ const sx=60+44*1.02, sy=6-70*1.02, ex=200-30*.98, ey=4-80*.98; const kk=clamp(k*1.3-i*.3,0,1);
      if(t<1.6) continue; moeda(lerp(sx,ex,kk)+i*6,lerp(sy,ey,kk)-Math.sin(kk*Math.PI)*60-i*4,9); } }); };
SC.pergunta2 = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; fc(ep? -60 : -40,30,zc(1.4,230));
  monte(); layer(1,()=>{ gente(); const a=ss(.6,1.4,t), [bx,by]=deitado()? [20,-100] : [-30,-185]; balao(bx,by,56,a,mini3,deitado()? [-90,-90] : [-110,-125]); }); };
SC.resposta = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; fc(ep? 130 : 80,20,zc(1.5,180));
  monte(); layer(1,()=>{ gente({feliz:true}); const a=ss(1,1.8,t), [bx,by]=deitado()? [70,-100] : [90,-185]; balao(bx,by,48,a,miniAjuda,deitado()? [170,-90] : [180,-125]); }); };
SC.faca_mesmo = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; { const z0=zc(1.2,320), z1=zc(1.4,260); setCam([0,cyOf(40,z0),z0],[-20,cyOf(40,z1),z1],t/9); }
  monte(); layer(1,()=>{ gente({festa:true,feliz:true}); coracoes(-150,-160,3); brilhos(20,-120,160,6); }); };
//@@ROTEIRO
const CH=[ 'Quem é o meu próximo?', 'Um homem caído na estrada', 'O samaritano para', 'Vá e faça o mesmo' ];
const N=(t)=>({who:'Narrador',text:t}), JES=t=>({who:'Jesus',text:t,talk:'jesus'}), PRO=t=>({who:'Professor da lei',text:t,talk:'professor'}), VIA=t=>({who:'Viajante',text:t,talk:'viajante'}), SAM=t=>({who:'Samaritano',text:t,talk:'samaritano'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'ensina', ...N('Um dia, um professor da lei perguntou a Jesus: (Lucas 10:25)')},
  {sc:'pergunta', ...PRO('Mestre, a lei diz para amar o próximo. Mas quem é o meu próximo? (Lucas 10:27-29)')},
  {sc:'ensina', ...JES('Vou contar uma história. (Lucas 10:30)')},
  {card:1},
  {sc:'estrada', ...N('Um homem viajava pela estrada. Uns ladrões pegaram as coisas dele e o deixaram machucado no chão. (Lucas 10:30)')},
  {sc:'caido', ...VIA('Ai… alguém me ajude…')},
  {sc:'passam', ...N('Passou um sacerdote, olhou… e foi pelo outro lado. Depois passou um levita… e também foi embora. (Lucas 10:31-32)')},
  {card:2},
  {sc:'samaritano', ...N('Então passou um samaritano, um homem de outro povo, que nem era amigo do povo do viajante. Ele viu o homem e sentiu compaixão. (Lucas 10:33)')},
  {sc:'cuida', ...SAM('Calma, amigo, eu vou cuidar de você.')},
  {sc:'curativo', ...N('Ele limpou os machucados, fez curativos, colocou o homem no seu burrinho e levou até uma hospedaria. (Lucas 10:34)')},
  {sc:'hospedaria', ...SAM('Cuide dele, por favor. Se gastar mais, eu pago quando voltar. (Lucas 10:35)')},
  {card:3},
  {sc:'pergunta2', ...JES('Qual dos três foi o próximo do homem machucado? (Lucas 10:36)')},
  {sc:'resposta', ...PRO('Aquele que teve compaixão e ajudou. (Lucas 10:37)')},
  {summary:true, sc:'faca_mesmo', ...JES('Então vá e faça o mesmo! (Lucas 10:37)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], ensina:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], pergunta:[[62,65,69],[67,71,74],[60,64,67],[65,69,72]],
  estrada:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], caido:[[57,60,64],[53,57,60],[52,55,59],[57,60,64]], passam:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  samaritano:[[60,64,67,72],[65,69,72,76],[62,65,69,74],[67,71,74,79]], cuida:[[60,64,67,72],[65,69,72,77],[60,64,67,72],[67,71,74,79]], curativo:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],
  hospedaria:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], pergunta2:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], resposta:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]],
  faca_mesmo:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: O Bom Samaritano (3 fases, cada uma de um jeito) =================
   Fase 1 · Curativos: o viajante tem 3 dodóis; cada um mostra num balãozinho o que precisa (azeite, pano ou curativo).
            A criança arrasta a coisa certa até o dodói, e ele vira estrelinha.
   Fase 2 · O burrinho: o burrinho leva o viajante pela estrada; toque para ele pular as pedrinhas. Se ninguém tocar,
            ele para na frente da pedrinha e espera: não tem pressa.
   Fase 3 · A hospedaria: toque na cama, no travesseiro, na sopa e na lamparina para arrumar o quarto; o viajante sorri.
            Depois toque nas 2 moedinhas para pagar o dono da hospedaria.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Curativos', voice:['r1','Agora é a sua vez! Fase um: arraste o azeite, o pano e o curativo até cada dodói do viajante. Olhe o desenho no balãozinho!'] },
  { name:'Fase 2 · O burrinho', voice:['r2','Fase dois: o burrinho vai levar o viajante. Quando chegar uma pedrinha, toque para o burrinho pular!'] },
  { name:'Fase 3 · A hospedaria', voice:['r3','Fase três: vamos arrumar o quarto! Toque na cama, no travesseiro, na sopa e na lamparina.'] },
];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const FERR=['agua','pano','curativo'];
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2,
    dod:[], drag:null, n1:0, fx:[],
    dist:0, jy:0, vy:0, boost:0, pedras:[], n2:0, chegou:0, avisou:-1,
    itens:[], moedas:[], n3:0, etapa:'quarto', sorri:0 });
  if(n===1){ GS.dod=[0,1,2].map(i=>({i,ok:false,k:0,wob:0})); GS.ferr=FERR.map((f,i)=>({i,x:0,y:0,wob:0})); ferrEmCasa(); }
  if(n===2){ GS.pedras=[0,1,2,3,4].map(i=>({i,pos:0,pulou:false,passou:false,esperou:false})); pedrasEmCasa(); }
  if(n===3){ GS.itens=['cama','travesseiro','sopa','lamparina'].map((id,i)=>({id,i,ok:false,k:0})); GS.moedas=[0,1].map(i=>({i,ok:false,k:0})); }
  cam.x=0; cam.y=-150; cam.z=1;
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('⭐ '+g.n1+' / 3') : (n===2? ('🪨 '+g.n2+' / 5') : (g.etapa==='quarto'? ('🏠 '+g.n3+' / 4') : ('🪙 '+g.moedas.filter(m=>m.ok).length+' / 2'))); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }

/* ----- fase 1: os dodóis ----- */
function viajL(){ const u=U(); if(W<700) return { x:W*.5, y:H*.68, s:2.7*u }; return { x:W*.4, y:H*(deitado()? .84 : .86), s:(deitado()? 2.35 : 2.7)*u }; }
const DOD_LOCAL=[[2,-72],[-12,-26],[12,-16]]; // testa, braço e joelho (pose sentada, olhando para a direita)
const DOD_BAL=[[-95,-62],[-92,52],[98,70]];
function dodPos(i){ const L=viajL(), [lx,ly]=DOD_LOCAL[i], k=L.s*CAST.viajante.s; return [L.x+lx*k, L.y+ly*k]; }
function balPos(i){ const [x,y]=dodPos(i), u=U(); return [x+DOD_BAL[i][0]*u, y+DOD_BAL[i][1]*u]; }
function ferrCasa(i){ if(W<700) return [W*(.2+i*.3), H*.17]; const y0=deitado()? .44 : .36; return [W*.8, H*(y0+i*.2)]; }
function ferrEmCasa(){ for(const f of GS.ferr){ [f.x,f.y]=ferrCasa(f.i); } }
const RF=()=>40*U();
function desenhaFerr(i,x,y,s){ if(i===0) jarro(x,y+22*s,1.25*s,0); else if(i===1) pano(x,y+14*s,1.3*s); else curativoRolo(x,y+4*s,1.3*s); }
function iconeFerr(i,x,y,r,a){ ctx.save(); ctx.globalAlpha=a==null?1:a; ell(x,y,r,r,'rgba(255,253,246,.96)'); ctx.lineWidth=3; ctx.strokeStyle='rgba(138,90,48,.35)'; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke(); desenhaFerr(i,x,y,r/40); ctx.restore(); }
/* ----- fase 2: a estrada e as pedrinhas ----- */
function f2(){ const u=U(), ep=W<700; return { DX:W*(ep? .34 : .28), GY:H*(ep? .62 : (deitado()? .8 : .74)), sd:(ep? 1.35 : (deitado()? 2.1 : 1.9))*u, gap:Math.max(380*u,W*.45), vel:120*u }; }
function pedrasEmCasa(){ const L=f2(); GS.pedras.forEach((p,i)=>{ p.pos=W*.95-L.DX+90*U()+i*L.gap; }); }
function proxPedra(){ return GS.pedras.find(p=>!p.passou); }
function pedraRel(p){ return p.pos-GS.dist; }
function noChao(){ return GS.jy>=0 && GS.vy===0; }
function podePular(p){ const r=pedraRel(p), u=U(); return p && !p.pulou && r<240*u && r>-30*u; }
/* ----- fase 3: o quarto ----- */
function f3(){ const u=U(), ep=W<700, dt=deitado();
  if(ep){ const bw=Math.min(W*.7,300*u); return { cama:[W*.5,H*.5], bw, trav:[W*.5-bw*.33,H*.5-bw*.12], lamp:[W*.7,H*.22], sopa:[W*.28,H*.67], via:[W*.2,H*.97], dono:[W*.82,H*.99], moeda:[[W*.33,H*.31],[W*.6,H*.31]], s:.95*u, r:48*u }; }
  const bw=Math.min(W*.36,420*u); return { cama:[W*.46,H*.66], bw, trav:[W*.46-bw*.33,H*.66-bw*.12], lamp:[W*.8,H*(dt? .5 : .36)], sopa:[W*.78,H*.8], via:[W*.14,H*.95], dono:[W*.93,H*.97], moeda:[[W*.4,H*(dt? .46 : .36)],[W*.54,H*(dt? .46 : .36)]], s:(dt? 1.05 : 1.2)*u, r:50*u }; }
function itemPos(id){ const L=f3(); if(id==='cama') return [L.cama[0]+L.bw*.12,L.cama[1]-L.bw*.04]; if(id==='travesseiro') return L.trav; if(id==='sopa') return [L.sopa[0],L.sopa[1]-26*L.s]; return [L.lamp[0]+10*L.s,L.lamp[1]-14*L.s]; }
function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1) return { drag: g.finished? [] : g.dod.filter(d=>!d.ok).map(d=>[ferrCasa(d.i),dodPos(d.i)]), r:RF() };
  if(g.phase===2){ const L=f2(), p=proxPedra(); return { tap: (!g.finished && p && noChao() && podePular(p) && g.banner<1.6)? [[L.DX,L.GY-60*L.sd]] : [], r:70*U() }; }
  const L=f3(); if(g.finished) return { tap:[], r:L.r };
  if(g.etapa==='quarto') return { tap:g.itens.filter(it=>!it.ok).map(it=>itemPos(it.id)), r:L.r };
  return { tap:g.moedas.filter(m=>!m.ok).map(m=>L.moeda[m.i]), r:L.r }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ let best=null, bd=RF()*1.5; for(const f of g.ferr){ const d=Math.hypot(w.sx-f.x,w.sy-f.y); if(d<bd){ bd=d; best=f; } }
    if(best){ g.drag={f:best, ox:best.x-w.sx, oy:best.y-w.sy}; pluck(72,.04); } return; }
  if(g.phase===2){ const p=proxPedra(); if(!noChao()) return;
    if(p && podePular(p)){ p.pulou=true; g.vy=-1400*u*.42; g.boost=.85; [72,79].forEach((m,i)=>pluck(m,.06,i*.08)); }
    else { g.vy=-1400*u*.2; pluck(67,.03); } return; }
  const L=f3();
  if(g.etapa==='quarto'){ for(const it of g.itens){ if(it.ok) continue; const [x,y]=itemPos(it.id); if(Math.hypot(w.sx-x,w.sy-y)<L.r*1.25){ it.ok=true; g.n3++; hud(); [76,79,84].forEach((m,i)=>pluck(m,.06,i*.1));
        if(g.n3>=4){ g.etapa='moedas'; hud(); gsay('r16','O viajante sorriu! Agora toque nas duas moedinhas, para o samaritano pagar a hospedaria.',true); }
        else if(it.id==='cama') gsay('r12','A cama está arrumadinha!',true); else if(it.id==='travesseiro') gsay('r13','Um travesseiro bem fofinho!',true);
        else if(it.id==='sopa') gsay('r14','Uma sopa quentinha!',true); else gsay('r15','A lamparina acendeu!',true); return; } } return; }
  for(const m of g.moedas){ if(m.ok) continue; const [x,y]=L.moeda[m.i]; if(Math.hypot(w.sx-x,w.sy-y)<L.r*1.25){ m.ok=true; hud(); pluck(88,.06); pluck(91,.05,.08); if(g.moedas.every(q=>q.ok)) finishPhase(); return; } } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag; if(d.f){ d.f.x=w.sx+d.ox; d.f.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null; const u=U();
  if(d.f){ const f=d.f; let alvo=-1, bd=95*u; for(let i=0;i<3;i++){ for(const [x,y] of [dodPos(i),balPos(i)]){ const dd=Math.hypot(f.x-x,f.y-y); if(dd<bd){ bd=dd; alvo=i; } } }
    if(alvo<0) return; const dd=g.dod[alvo];
    if(dd.ok){ pluck(60,.04); return; }
    if(alvo===f.i){ dd.ok=true; g.n1++; hud(); [79,83,88].forEach((m,i)=>pluck(m,.06,i*.12)); [f.x,f.y]=ferrCasa(f.i);
      if(g.n1>=3) finishPhase(); else if(g.n1===1) gsay('r4','Isso! O dodói virou estrelinha!',true); else gsay('r17','Muito bem! Falta só um dodói.',true); }
    else { dd.wob=.5; f.wob=.5; g.badBy[0]+=.34; pluck(52,.07); gsay('r5','Esse dodói precisa de outra coisa. Olhe o desenho no balãozinho!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r10','Os dodóis viraram estrelinhas! O viajante já está melhor.',true); g.fimFala=Math.max(3.2,(REC_DUR.r10||3)+.8); }
  else if(g.phase===2){ gsay('r11','Chegamos na hospedaria! O burrinho foi muito bem.',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||2.5)+.8); }
  else gsay('r9','Vá e faça o mesmo! Ajude quem precisa, como o samaritano.',true); }
function gameUpdate(dt){ const g=GS, u=U(); if(g.lw!==W){ g.lw=W; g.drag=null; if(g.phase===1) ferrEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r9||3.5)+1.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_samaritano_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ for(const d of g.dod){ if(d.ok) d.k=Math.min(1,d.k+dt*1.5); if(d.wob>0) d.wob-=dt; }
    for(const f of g.ferr){ if(f.wob>0) f.wob-=dt; if(!(g.drag && g.drag.f===f)){ const [hx,hy]=ferrCasa(f.i); f.x=lerp(f.x,hx,.2); f.y=lerp(f.y,hy,.2); } } }
  if(g.phase===2){ const L=f2(), p=proxPedra(); let vel=L.vel;
    if(g.banner>1.2) vel=0;
    if(g.boost>0){ g.boost-=dt; vel=L.vel*1.9; }
    if(p && !p.pulou && pedraRel(p)<80*u && noChao()){ vel=0; if(!p.esperou){ p.esperou=true; g.badBy[1]+=.34; } if(g.avisou!==p.i){ g.avisou=p.i; gsay('r6','O burrinho parou. Toque para ele pular a pedrinha!',true); } }
    if(!p){ g.chegou+=dt; vel=g.chegou<1.6? L.vel : 0; if(g.chegou>2.2 && !g.finished) finishPhase(); }
    g.dist+=vel*dt; g.andando=vel>0;
    if(g.vy!==0 || g.jy<0){ g.vy+=1400*u*dt; g.jy+=g.vy*dt; if(g.jy>=0){ g.jy=0; g.vy=0; } }
    for(const q of g.pedras){ if(!q.passou && pedraRel(q)<-110*u && q.pulou){ q.passou=true; g.n2++; hud(); pluck(84,.05); if(g.n2===2) gsay('o4','Muito bem!'); else if(g.n2===4) gsay('r7','Falta só uma pedrinha!'); } } }
  if(g.phase===3){ for(const it of g.itens) if(it.ok) it.k=Math.min(1,it.k+dt*2); for(const m of g.moedas) if(m.ok) m.k=Math.min(1,m.k+dt*1.4); if(g.etapa!=='quarto') g.sorri=Math.min(1,g.sorri+dt); }
}
function gameDraw(){ const g=GS, u=U(), ep=W<700; LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const L=viajL();
    ctx.fillStyle=vgrad(0,H,[[0,'#9fd6f4'],[.55,'#f4ecd8'],[1,'#e8d8b0']]); ctx.fillRect(0,0,W,H);
    glow(W*.85,H*.1,160*u,'#fff4cc',.55); ell(W*.85,H*.1,28*u,28*u,'#fff4d0'); cloud(W*.3,H*.1,.7*u,'#ffffff','#e6eef4',.7);
    ctx.fillStyle='#e2cfa0'; ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,H*.52+Math.sin(x*.012)*14); ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
    ctx.fillStyle=vgrad(H*.6,H,[[0,'#ead8b0'],[1,'#d4bc8e']]); ctx.fillRect(0,H*.62,W,H*.38);
    if(!ep) person('samaritano',L.x+75*L.s,L.y,{pose:'kneel',dir:-1,s:L.s*.85});
    person('viajante',L.x,L.y,{pose:'sit',dir:1,s:L.s,sad:g.n1<3,torn:true});
    for(const d of g.dod){ const [x,y]=dodPos(d.i), sh=d.wob>0? Math.sin(G*50)*4 : 0;
      if(d.k<1){ ctx.save(); ctx.globalAlpha=1-d.k; ell(x+sh,y,5.2*L.s,4*L.s,'#f29a9a'); ell(x+sh-1.2*L.s,y-1.2*L.s,2.2*L.s,1.3*L.s,'rgba(255,255,255,.5)'); ctx.restore(); }
      if(d.k>0) estrelinha(x,y,(12+6*Math.sin(G*4+d.i))*u*Math.min(1,d.k*1.4),d.k);
      if(!d.ok){ const [bx,by]=balPos(d.i); ctx.save(); ctx.strokeStyle='rgba(255,253,246,.8)'; ctx.lineWidth=3*u; ctx.setLineDash([4*u,6*u]); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(bx,by); ctx.stroke(); ctx.restore();
        glow(bx,by,50*u,'#fff7d0',.2+.1*Math.sin(G*3+d.i)); iconeFerr(d.i,bx+sh,by,34*u); } }
    if(g.finished){ coracoes(L.x,L.y-90*L.s,3); brilhos(L.x,L.y-50*L.s,60*L.s,5); }
    for(const f of g.ferr){ const arr=g.drag && g.drag.f===f, sh=f.wob>0? Math.sin(G*50)*5 : 0; const [hx,hy]=ferrCasa(f.i);
      if(!arr){ ctx.save(); ctx.fillStyle='rgba(138,90,48,.14)'; ctx.beginPath(); ctx.arc(hx,hy,RF()*1.05,0,7); ctx.fill(); ctx.restore(); glow(f.x,f.y,RF()*1.6,'#fff7d0',.15+.1*Math.sin(G*4+f.i)); }
      iconeFerr(f.i,f.x+sh,f.y,RF()*(arr? 1.12 : 1)); } }
  else if(g.phase===2){ const L=f2(), s=L.sd, off=g.dist;
    ctx.fillStyle=vgrad(0,L.GY,[[0,'#8fd0f0'],[1,'#fbe7c4']]); ctx.fillRect(0,0,W,H); glow(W*.8,H*.12,150*u,'#fff4cc',.55); ell(W*.8,H*.12,26*u,26*u,'#fff4d0');
    for(let i=0;i<3;i++){ const cx=((i*W*.45 - off*.1)%(W*1.4)+W*1.4)%(W*1.4)-W*.2; cloud(cx,H*(.12+.06*(i%2)),.6*u,'#ffffff','#e6eef4',.7); }
    for(const [f,c,a,b] of [[.2,'#e2cca0',.44,40],[.5,'#cdb47e',.52,26]]){ ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W+20;x+=20){ const wx=x+off*f; ctx.lineTo(x,L.GY-H*(1-a)*.42-b*u*Math.sin(wx*.006)-b*.5*u*Math.sin(wx*.017)); } ctx.lineTo(W,H); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle=vgrad(L.GY-30*u,H,[[0,'#ead8b0'],[1,'#c8ae7e']]); ctx.fillRect(0,L.GY-26*u,W,H);
    for(let i=0;i<24;i++){ const x=((i*137-off)%(W+200)+W+200)%(W+200)-100; ell(x,L.GY-10*u+((i*37)%50)*u,5*u+(i%3)*2*u,3*u,'rgba(160,130,90,.35)'); }
    if(g.chegou>0 || !proxPedra()){ const hx=lerp(W+260*u,W*.8,ss(0,1.6,g.chegou)); hospedariaFora(hx,L.GY-6*u,.55*u); }
    if(!ep) person('samaritano',L.DX-110*s,L.GY-12*u,{pose: g.andando? 'walk' : 'stand',dir:1,s:s*.9});
    for(const p of g.pedras){ if(p.passou && pedraRel(p)<-W) continue; const x=L.DX+pedraRel(p); if(x>W+60*u) continue; const prox=p===proxPedra() && podePular(p);
      if(prox && !p.pulou) glow(x,L.GY-10*u,70*u,'#fff7d0',.25+.12*Math.sin(G*6)); pedraG(x,L.GY+6*u,30*u,'#b8a890','#8a7a64'); }
    const dy=L.GY+g.jy; donkey(L.DX,dy,s,1,g.andando && noChao()); person('viajante',L.DX+6*s,dy-46*s,{pose:'sit',dir:1,s:s*.9,band:true,torn:true});
    if(!noChao()) ell(L.DX,L.GY+4*u,50*s*(1+g.jy/600),8*s,'rgba(40,25,20,.15)');
    if(g.finished) coracoes(L.DX,dy-150*s,3); }
  else { const L=f3(), s=L.s;
    ctx.fillStyle=vgrad(0,H,[[0,'#f2e0bc'],[1,'#d8bc8e']]); ctx.fillRect(0,0,W,H); ctx.strokeStyle='rgba(150,110,70,.15)'; ctx.lineWidth=2; for(let yy=20;yy<H;yy+=30){ ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(W,yy); ctx.stroke(); }
    const fy=ep? H*.78 : H*.8; ctx.fillStyle=vgrad(fy,H,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(0,fy,W,H-fy); ctx.fillStyle='#a07a50'; ctx.fillRect(0,fy-6,W,8);
    // janela com o céu
    const jx=ep? W*.25 : W*.24, jy=ep? H*.22 : H*.3, jw=110*s, jh=90*s; ctx.save(); ctx.beginPath(); rr(jx-jw/2,jy-jh/2,jw,jh,30*s); ctx.clip(); ctx.fillStyle=vgrad(jy-jh/2,jy+jh/2,[[0,'#7cc6ec'],[1,'#d8f0f8']]); ctx.fillRect(jx-jw/2,jy-jh/2,jw,jh); ctx.restore(); ctx.strokeStyle='#8a6a44'; ctx.lineWidth=7*s; rr(jx-jw/2,jy-jh/2,jw,jh,30*s); ctx.stroke();
    const lit=g.itens[3].k; if(lit>0){ ctx.save(); ctx.globalAlpha=lit; glow(L.lamp[0],L.lamp[1],W*.5,'#ffd890',.25); ctx.restore(); }
    // prateleira e lamparina
    ctx.fillStyle='#8a5a30'; rr(L.lamp[0]-50*s,L.lamp[1]+8*s,100*s,10*s,4); ctx.fill(); lamparina(L.lamp[0],L.lamp[1],s,g.itens[3].ok);
    const [cx,cy]=L.cama; cama(cx,cy,L.bw,g.itens[0].ok,g.itens[1].ok? .3+.7*g.itens[1].k : 0);
    if(!g.itens[1].ok){ ctx.save(); ctx.globalAlpha=.4; ctx.setLineDash([6,6]); ctx.strokeStyle='#8a5a30'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(L.trav[0],L.trav[1],L.bw*.12,L.bw*.08,0,0,7); ctx.stroke(); ctx.restore(); }
    sopa(L.sopa[0],L.sopa[1],s,g.itens[2].ok);
    // o viajante: espera na cadeira; com o quarto pronto, vai para a cama e sorri
    if(g.etapa==='quarto'){ ctx.fillStyle='#8a5a30'; rr(L.via[0]-30*s,L.via[1]-48*s,60*s,10*s,4); ctx.fill(); ctx.fillRect(L.via[0]-26*s,L.via[1]-40*s,8*s,40*s); ctx.fillRect(L.via[0]+18*s,L.via[1]-40*s,8*s,40*s);
      person('viajante',L.via[0]-6*s,L.via[1]-20*s,{pose:'sit',dir:1,s:s*.95,band:true,sad:true}); }
    else { person('viajante',cx-L.bw*.3,cy-4*s,{pose:'sit',dir:1,s:s*.9,band:true}); ctx.fillStyle=vgrad(cy-L.bw*.12,cy,[[0,'#7ab0d8'],[1,'#4a80b0']]); rr(cx-L.bw*.32,cy-L.bw*.1,L.bw*.72,L.bw*.12,10); ctx.fill(); if(g.sorri<1 || g.finished) coracoes(cx-L.bw*.3,cy-110*s,2); }
    if(g.etapa!=='quarto'){ person('dono',L.dono[0],L.dono[1],{pose: g.finished? 'armsup' : 'hold',dir:-1,s:s*(ep? .85 : 1)}); }
    for(const it of g.itens){ if(it.ok){ if(it.k<1){ const [x,y]=itemPos(it.id); brilhos(x,y,50*s,4); } continue; } if(g.banner>1.6) continue; const [x,y]=itemPos(it.id); glow(x,y,L.r*1.5,'#fff7d0',.22+.12*Math.sin(G*4+it.i));
      ctx.save(); ctx.strokeStyle='rgba(255,253,246,.85)'; ctx.lineWidth=3; ctx.setLineDash([6,8]); ctx.beginPath(); ctx.arc(x,y,L.r,G*.8,G*.8+6.3); ctx.stroke(); ctx.restore(); }
    if(g.etapa!=='quarto'){ for(const m of g.moedas){ const [x,y]=L.moeda[m.i], [ex,ey]=[L.dono[0]-30*s,L.dono[1]-80*s*(ep? .85 : 1)]; const k=ease(m.k);
        if(m.k<1) moeda(lerp(x,ex,k),lerp(y,ey,k)-Math.sin(k*Math.PI)*80*s,22*s*(1-k*.5)*(1+(m.ok? 0 : .06*Math.sin(G*5+m.i)))); if(!m.ok){ ctx.save(); ctx.strokeStyle='rgba(255,253,246,.85)'; ctx.lineWidth=3; ctx.setLineDash([6,8]); ctx.beginPath(); ctx.arc(x,y,L.r,G*.8,G*.8+6.3); ctx.stroke(); ctx.restore(); } } } }
  if(g.banner<=0 && !g.finished){ const p=g.phase===2? proxPedra() : null;
    const msg = g.phase===1? (g.drag? '' : '👆 Arraste até o dodói') : (g.phase===2? (p && podePular(p) && !p.pulou? '👆 Toque para pular!' : '') : (g.etapa==='quarto'? '👆 Toque no que brilha' : '👆 Toque nas moedinhas'));
    if(msg){ const my= ep? (g.phase===1? H*.3 : H*.1+10) : (deitado()? H*.97 : H*.96); ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=innerHeight<=520? H*.56 : H*.24; /* celular deitado: a legenda fica no alto, então o título da fase desce */ ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_samaritano_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
