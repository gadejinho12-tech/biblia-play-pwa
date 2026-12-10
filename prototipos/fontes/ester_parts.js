//@@CAST
  ester:{ robe:['#a87ad8','#6e4aa8'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2418', scarf:'#f6ecfa', crown:true, s:.92 },
  esterMoca:{ robe:['#e8899e','#b8566e'], sash:'#f6e6c8', skin:['#e8b48a','#c98f62'], hair:'#3a2418', scarf:'#f6e6c8', s:.9 },
  esterJogo:{ robe:['#f4ecdc','#d8c8a8'], sash:'#e8d8b0', skin:['#e8b48a','#c98f62'], hair:'#3a2418', scarf:'#fbf6ec', s:.92 },
  mardoqueu:{ robe:['#5f9a8a','#3a6a5c'], sash:'#e8d8b0', skin:['#d8a07a','#b07850'], hair:'#8a7a6a', beard:true, beardC:'#c8bcae', cap:'#efe4cc', s:1 },
  xerxes:{ robe:['#3f6ac0','#24408a'], sash:'#f2c24a', skin:['#d8a07a','#b07850'], hair:'#2a1e14', beard:true, beardC:'#2a1e14', crown:true, s:1.08 },
  hama:{ robe:['#6a5a7a','#43384f'], sash:'#9a7a3a', skin:['#d4a07a','#b07a52'], hair:'#1a120c', beard:true, beardC:'#1a120c', cap:'#8a4a4a', s:1.02 },
  serva1:{ robe:['#7fb8a8','#4a8a78'], sash:'#f2e8d0', skin:['#c98f62','#a8714a'], hair:'#241b14', scarf:'#f2e2c4', s:.86 },
  serva2:{ robe:['#e8b060','#b8803a'], sash:'#f2e8d0', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', scarf:'#e4d4f0', s:.84 },
  povo1:{ robe:['#c9a46a','#8a6a3a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', cap:'#d8c49a', s:.96 },
  povo2:{ robe:['#8fa86a','#5f7a42'], sash:'#f2e8d0', skin:['#e8b48a','#c98f62'], hair:'#5a3a22', s:.7 },
//@@SCENES
/* ===== Ester, a Rainha Corajosa: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const OURO='#f2c24a', AZULP='#5a8ad0', ROXO='#8a5ac0';
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// balãozinho de pensamento com um desenho dentro
function balao(x,y,r,a,dentro,rabo){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); ctx.ellipse(x,y,r*1.25,r,0,0,7); ctx.fill(); const [tx,ty]=rabo||[x-r*.6,y+r*1.3]; ell(lerp(x,tx,.55),lerp(y,ty,.55),r*.16,r*.13,'rgba(255,253,246,.96)'); ell(tx,ty,r*.09,r*.08,'rgba(255,253,246,.96)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,r*1.18,r*.93,0,0,7); ctx.clip(); ctx.translate(x,y); ctx.scale(r/60,r/60); dentro(); ctx.restore(); ctx.restore(); }
const deitado=()=>innerHeight<=520; // celular deitado
function interrog(x,y,s,a,c){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.font='800 '+Math.round(34*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.strokeText(c||'?',x,y); ctx.fillStyle='#2B3A55'; ctx.fillText(c||'?',x,y); ctx.restore(); }
// objetos da rainha (usados no filme e no jogo), desenhados em volta de (x,y)
function coroaReal(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=vgrad(-30,8,[[0,'#ffe07a'],[1,'#d89a20']]); ctx.beginPath(); ctx.moveTo(-28,8); ctx.lineTo(-30,-22); ctx.lineTo(-15,-6); ctx.lineTo(0,-30); ctx.lineTo(15,-6); ctx.lineTo(30,-22); ctx.lineTo(28,8); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#c88a1a'; ctx.fillRect(-28,2,56,7); ell(0,-31,4,4,'#fff4c0'); ell(-30,-23,3.5,3.5,'#fff4c0'); ell(30,-23,3.5,3.5,'#fff4c0'); ell(0,-4,5,6,'#e85d6c'); ell(-15,0,3.5,4,'#5a9ae0'); ell(15,0,3.5,4,'#5ac090'); ell(-6,-14,2,3,'rgba(255,255,255,.6)'); ctx.restore(); }
function cetro(x,y,s,ang){ ctx.save(); ctx.translate(x,y); ctx.rotate(ang||0); ctx.scale(s,s); ctx.strokeStyle='#d89a20'; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-90); ctx.stroke();
  ctx.strokeStyle='#ffe07a'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-1.5,-4); ctx.lineTo(-1.5,-86); ctx.stroke(); ell(0,-98,11,11,'#f2c24a'); ell(-3,-101,4,4,'#fff4c0'); ell(0,-111,4,6,'#e85d6c'); ctx.restore(); }
function anel(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#e0a830'; ctx.lineWidth=9; ctx.beginPath(); ctx.ellipse(0,8,24,22,0,0,7); ctx.stroke(); ctx.strokeStyle='#ffe07a'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(0,8,24,22,0,3.6,5.2); ctx.stroke();
  ctx.fillStyle='#5a9ae0'; ctx.beginPath(); ctx.moveTo(0,-30); ctx.lineTo(13,-18); ctx.lineTo(0,-8); ctx.lineTo(-13,-18); ctx.closePath(); ctx.fill(); ell(-4,-20,3,3,'rgba(255,255,255,.7)'); ctx.restore(); }
function pergaminho(x,y,s,aberto,selo){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); if(aberto){ ctx.fillStyle='#fbf0d4'; ctx.fillRect(-40,-28,80,56); ell(-40,0,7,30,'#e8d4a8'); ell(40,0,7,30,'#e8d4a8');
    ctx.strokeStyle='rgba(90,60,30,.5)'; ctx.lineWidth=2; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(-28,-16+i*9); for(let xx=-28;xx<26;xx+=6) ctx.lineTo(xx,-16+i*9+Math.sin(xx*.6+i)*1.5); ctx.stroke(); }
    if(selo>0){ ctx.save(); ctx.globalAlpha=Math.min(1,selo); ell(20,18,9,9,'#c0403a'); ell(20,18,4,4,'#e87a6a'); ctx.restore(); } }
  else { ctx.fillStyle='#fbf0d4'; ctx.fillRect(-8,-22,16,44); ell(0,-22,9,4,'#e8d4a8'); ell(0,22,9,4,'#e8d4a8'); ctx.strokeStyle='#c0403a'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-8,0); ctx.lineTo(8,0); ctx.stroke(); } ctx.restore(); }
function colar(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#e0a830'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,-14,20,.15*Math.PI,.85*Math.PI); ctx.stroke();
  for(let i=0;i<9;i++){ const a=(.15+.7*i/8)*Math.PI; ell(Math.cos(a)*20,-14+Math.sin(a)*20,3.4,3.4,i%2?'#fff8ec':'#ffe07a'); } ell(0,8,5,6,'#e85d6c'); ell(-1.5,6,1.6,2,'rgba(255,255,255,.7)'); ctx.restore(); }
// manto de rainha (atrás da pessoa): (x,y) = pés, s = escala da pessoa
function manto(x,y,s,dir){ ctx.save(); ctx.translate(x,y); ctx.scale((dir||1)*s,s); const sw=Math.sin(G*1.6)*3;
  ctx.fillStyle=vgrad(-72,6,[[0,'#b03a5a'],[1,'#7a2440']]); ctx.beginPath(); ctx.moveTo(-15,-66); ctx.quadraticCurveTo(-40-sw,-30,-44-sw,4); ctx.quadraticCurveTo(0,10,30+sw,4); ctx.quadraticCurveTo(28,-30,15,-66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle=OURO; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-44-sw,4); ctx.quadraticCurveTo(0,10,30+sw,4); ctx.stroke(); for(let i=0;i<5;i++) ell(-34+i*15,2+Math.sin(i)*2,2.5,2.5,'#fff4c0'); ctx.restore(); }
// coluna persa: base, fuste com caneluras e capitel de volutas douradas
function coluna(x,y,h,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,34,.2); ctx.fillStyle='#d8c8a8'; rr(-30,-16,60,16,6); ctx.fill(); ctx.fillStyle='#e8dcc4'; rr(-24,-26,48,12,5); ctx.fill();
  ctx.fillStyle=vgrad(-h,0,[[0,'#f6eedc'],[1,'#dccdb0']]); ctx.fillRect(-16,-h,32,h-24); ctx.strokeStyle='rgba(150,120,80,.22)'; ctx.lineWidth=2; for(const fx of [-9,-3,3,9]){ ctx.beginPath(); ctx.moveTo(fx,-h+4); ctx.lineTo(fx,-28); ctx.stroke(); }
  ctx.fillStyle=OURO; ctx.fillRect(-20,-h-6,40,8); for(const d of [-1,1]){ ell(d*22,-h-16,13,12,'#e8b84a'); ell(d*22,-h-16,6,6,'#c8922a'); } ctx.fillStyle='#e8b84a'; rr(-30,-h-34,60,14,5); ctx.fill(); ctx.restore(); }
function cipreste(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,22,.2); ctx.fillStyle='#6a4a2a'; ctx.fillRect(-4,-16,8,16); const sw=Math.sin(G*1.1+x*.01)*2;
  ctx.fillStyle=vgrad(-200,-10,[[0,'#4f8a4c'],[1,'#2f5e32']]); ctx.beginPath(); ctx.moveTo(sw,-200); ctx.quadraticCurveTo(26,-120,20,-30); ctx.quadraticCurveTo(0,-8,-20,-30); ctx.quadraticCurveTo(-26,-120,sw,-200); ctx.fill(); ell(-6,-120,5,50,'rgba(255,255,230,.12)'); ctx.restore(); }
function flores(x,y,n,s){ s=s||1; for(let i=0;i<n;i++){ const fx=x+i*18*s, fy=y-((i*7)%10)*s; ctx.strokeStyle='#4a7a3a'; ctx.lineWidth=2*s; ctx.beginPath(); ctx.moveTo(fx,y+4); ctx.lineTo(fx,fy); ctx.stroke(); const c=['#f07a8a','#f6d060','#ffffff','#c08ae0'][i%4]; for(let k=0;k<5;k++){ const a=k*1.256+G*.2; ell(fx+Math.cos(a)*4*s,fy+Math.sin(a)*4*s,3*s,3*s,c); } ell(fx,fy,2.2*s,2.2*s,'#f2a020'); } }
// espelho d'água com chafariz
function lago(x,y,w,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#d8c8a8'; ctx.beginPath(); ctx.ellipse(0,0,w/2+10,26,0,0,7); ctx.fill(); ctx.fillStyle=vgrad(-20,20,[[0,'#8ad0f0'],[1,'#4a9ac8']]); ctx.beginPath(); ctx.ellipse(0,0,w/2,18,0,0,7); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=2; for(let i=0;i<3;i++){ const k=((G*.5+i/3)%1); ctx.globalAlpha=1-k; ctx.beginPath(); ctx.ellipse(0,0,10+k*w*.4,3+k*10,0,0,7); ctx.stroke(); } ctx.globalAlpha=1;
  ctx.fillStyle='#e8dcc4'; rr(-8,-30,16,30,4); ctx.fill(); ctx.strokeStyle='rgba(170,220,250,.85)'; ctx.lineWidth=3; for(const d of [-1,1]){ ctx.beginPath(); ctx.moveTo(0,-32); ctx.quadraticCurveTo(d*16,-56,d*26,-6); ctx.stroke(); } ctx.restore(); }
// cortinas brancas e azuis presas nas colunas (Ester 1:6)
function cortinas(x0,x1,y,h){ const n=Math.max(1,Math.round((x1-x0)/120)), w=(x1-x0)/n; for(let i=0;i<n;i++){ const a=x0+i*w; ctx.fillStyle=i%2? 'rgba(90,138,208,.88)' : 'rgba(250,248,240,.92)'; ctx.beginPath(); ctx.moveTo(a,y); ctx.lineTo(a+w,y); ctx.quadraticCurveTo(a+w*.5,y+h,a,y); ctx.fill(); ell(a,y+4,6,6,OURO); } }
function palacioPersa(x,y,s,noite){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,6,420,.25);
  const pa=noite? '#8a7a98' : '#f0e2c4', pb=noite? '#5a4e6a' : '#d4bf96';
  // corpo central alto e alas
  ctx.fillStyle=vgrad(-380,0,[[0,pa],[1,pb]]); ctx.fillRect(-150,-380,300,300); ctx.fillRect(-380,-250,760,170);
  ctx.fillStyle=noite? '#7a6a90' : '#e2d2b2'; ctx.fillRect(-160,-392,320,16); ctx.fillRect(-390,-262,780,14);
  for(const tx of [-150,150]){ ctx.fillStyle=vgrad(-450,-380,[[0,OURO],[1,'#c8922a']]); ctx.beginPath(); ctx.moveTo(tx-40,-380); ctx.quadraticCurveTo(tx,-470,tx+40,-380); ctx.fill(); ell(tx,-452,6,6,'#fff4c0'); }
  ctx.fillStyle=vgrad(-500,-392,[[0,'#ffe07a'],[1,'#d89a20']]); ctx.beginPath(); ctx.moveTo(-80,-392); ctx.quadraticCurveTo(0,-520,80,-392); ctx.closePath(); ctx.fill(); ell(0,-512,7,7,'#fff4c0');
  for(const wx of [-90,-30,30,90]){ ctx.fillStyle=noite? '#ffd27a' : '#6a5a7a'; ctx.beginPath(); ctx.moveTo(wx-12,-290); ctx.lineTo(wx-12,-320); ctx.arc(wx,-320,12,Math.PI,0); ctx.lineTo(wx+12,-290); ctx.closePath(); ctx.fill(); if(noite) glow(wx,-305,40,'#ffc070',.4); }
  cortinas(-380,380,-250,46);
  // escadaria e pórtico de colunas
  ctx.fillStyle='#d8c8a8'; for(let i=0;i<4;i++){ ctx.fillRect(-420+i*14,-20+i*-6+20,840-i*28,8); } ctx.fillStyle=pb; ctx.fillRect(-400,-80,800,62);
  for(const cx of [-330,-230,-130,130,230,330]) coluna(cx,-18,200,.62);
  ctx.fillStyle=noite? '#ffcf80' : '#4a3a5a'; ctx.beginPath(); ctx.moveTo(-50,-18); ctx.lineTo(-50,-120); ctx.arc(0,-120,50,Math.PI,0); ctx.lineTo(50,-18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle=OURO; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-56,-18); ctx.lineTo(-56,-120); ctx.arc(0,-120,56,Math.PI,0); ctx.lineTo(56,-18); ctx.stroke(); if(noite) glow(0,-70,120,'#ffb860',.4);
  ctx.restore(); }
function ceuPersia(k){ sky(mix('#f0b08a','#7cc6ec',k),mix('#f8d0a8','#cfeaf4',k),mix('#fbe4bc','#fbe7c4',k)); }
function fundoPersia(k){ layer(0,()=>{ ceuPersia(k); sunDisk2(k<.5? -380 : 360, k<.5? -160 : -270, k<.5? 40 : 34); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-290+(i%2)*40,.9,mix('#f8d8c8','#ffffff',k),mix('#e0b8a8','#dfe6ee',k),.85); });
  layer(.2,()=>{ ridge(-20,70,.004,2,mix('#d8b090','#c8c8b0',k),mix('#e0c0a0','#dcdcc4',k),3000); });
  layer(.5,()=>{ for(const px of [-760,-620,-480,480,620,760]) cipreste(px,10,.8); }); }
// sala do trono persa: paredes claras, cortinas brancas e azuis, colunas e tapete
function salaPersa(noite){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,noite?'#4a4466':'#efe2c6'],[1,noite?'#2e2a48':'#d6c29c']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-600,0,[[0,noite?'#5a5478':'#f2e6cc'],[1,noite?'#3e3a58':'#dcc8a2']]); ctx.fillRect(-2000,-700,4000,700);
    ctx.fillStyle=noite?'#4a4466':'#e4d4b0'; for(let x=-2000;x<2000;x+=60){ ctx.fillRect(x,-300,30,8); }
    cortinas(-2000,2000,-560,90);
    for(const cx of [-560,-320,320,560]) coluna(cx,0,520,1);
    ctx.fillStyle=vgrad(0,300,[[0,noite?'#4a3e50':'#c8b08a'],[1,noite?'#2e2638':'#a8906a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.strokeStyle='rgba(120,90,60,.15)'; ctx.lineWidth=2; for(let x=-2000;x<2000;x+=70){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x*1.6,400); ctx.stroke(); }
    ctx.fillStyle='#7a3a8a'; ctx.beginPath(); ctx.moveTo(-80,-2); ctx.lineTo(80,-2); ctx.lineTo(170,300); ctx.lineTo(-170,300); ctx.closePath(); ctx.fill(); ctx.strokeStyle=OURO; ctx.lineWidth=4; ctx.stroke(); }); }
function tronoPersa(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,110,.3);
  ctx.fillStyle='#c8a070'; rr(-100,-26,200,26,6); ctx.fill(); ctx.fillStyle='#d8b484'; rr(-80,-44,160,20,6); ctx.fill();
  ctx.fillStyle=vgrad(-210,-40,[[0,'#f2c24a'],[1,'#c89020']]); ctx.beginPath(); ctx.moveTo(-48,-40); ctx.lineTo(-48,-170); ctx.quadraticCurveTo(0,-240,48,-170); ctx.lineTo(48,-40); ctx.closePath(); ctx.fill(); ctx.fillStyle='#3f6ac0'; ctx.beginPath(); ctx.moveTo(-34,-56); ctx.lineTo(-34,-164); ctx.quadraticCurveTo(0,-218,34,-164); ctx.lineTo(34,-56); ctx.closePath(); ctx.fill();
  ell(0,-206,10,10,'#fff4c0'); ctx.fillStyle='#e0b040'; rr(-58,-92,18,52,6); ctx.fill(); rr(40,-92,18,52,6); ctx.fill(); ctx.restore(); }
// o rei estende o cetro: k 0 (cetro em pé) .. 1 (cetro estendido para a frente)
function reiCetro(x,y,dir,k,pose){ pose=pose||'point'; person('xerxes',x,y,{pose,dir}); const s=CAST.xerxes.s, h=pose==='sit'? [22,-8] : [44,-70], a=lerp(-.2,1.25,ease(clamp(k,0,1)));
  cetro(x+dir*h[0]*s,y+h[1]*s,1,dir*a); if(k>.95) glow(x+dir*h[0]*s+Math.sin(dir*a)*100,y+h[1]*s-Math.cos(a)*100,40,'#fff4c0',.5); }
function porta2(x,y,w,h,cor,ab,luz){ ctx.save(); ctx.translate(x,y); // porta dupla em arco; (x,y) = centro de baixo; ab: 0 fechada .. 1 aberta
  ctx.fillStyle='#d8c8a8'; ctx.beginPath(); ctx.moveTo(-w/2-12,0); ctx.lineTo(-w/2-12,-h+w/2); ctx.arc(0,-h+w/2,w/2+12,Math.PI,0); ctx.lineTo(w/2+12,0); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-w/2,0); ctx.lineTo(-w/2,-h+w/2); ctx.arc(0,-h+w/2,w/2,Math.PI,0); ctx.lineTo(w/2,0); ctx.closePath(); ctx.clip();
  ctx.fillStyle=vgrad(-h,0,[[0,'#fff4d0'],[1,'#f2d890']]); ctx.fillRect(-w/2,-h,w,h); glow(0,-h*.4,w,'#fff4c0',.6*ab);
  for(const d of [-1,1]){ ctx.save(); ctx.translate(d*w/2,0); ctx.scale(-d*Math.max(.08,1-ab*.85),1); ctx.fillStyle=vgrad(-h,0,[[0,mix(cor,'#ffffff',.15)],[1,mix(cor,'#000000',.2)]]); ctx.fillRect(0,-h,w/2,h);
    ctx.strokeStyle='rgba(255,240,200,.55)'; ctx.lineWidth=3; rr(8,-h*.8,w/2-16,h*.32,6); ctx.stroke(); rr(8,-h*.42,w/2-16,h*.32,6); ctx.stroke(); ell(w/2-10,-h*.46,4,4,OURO); ctx.restore(); }
  ctx.restore(); if(luz>.01) glow(0,-h*.5,w*1.1,cor,luz); ctx.strokeStyle=OURO; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-w/2,0); ctx.lineTo(-w/2,-h+w/2); ctx.arc(0,-h+w/2,w/2,Math.PI,0); ctx.lineTo(w/2,0); ctx.stroke(); ctx.restore(); }
function lamparina(x,y,s,acesa){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#c8922a'; ctx.beginPath(); ctx.ellipse(0,0,18,8,0,0,7); ctx.fill(); ctx.beginPath(); ctx.moveTo(14,-2); ctx.lineTo(26,-8); ctx.lineTo(22,2); ctx.fill();
  if(acesa>0){ ctx.globalAlpha=Math.min(1,acesa); glow(24,-20,40,'#ffc060',.55); const fl=Math.sin(G*12+x)*2; ctx.fillStyle='#ffb030'; ctx.beginPath(); ctx.moveTo(20,-8); ctx.quadraticCurveTo(24+fl,-30,28,-8); ctx.fill(); ell(24,-12,2.5,5,'#fff0a0'); } ctx.restore(); }
// a casa simples de Mardoqueu
function casaMardoqueu(){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#ecd8b2'],[1,'#ccb084']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-500,0,[[0,'#f0dcb6'],[1,'#d8bc8e']]); ctx.fillRect(-2000,-700,4000,700); ctx.fillStyle=vgrad(0,300,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.save(); ctx.beginPath(); rr(150,-330,160,140,70); ctx.clip(); ctx.fillStyle=vgrad(-330,-190,[[0,'#7cc6ec'],[1,'#e8f4f8']]); ctx.fillRect(150,-330,160,140); palacioPersa(230,-196,.16); ctx.restore(); ctx.strokeStyle='#9a7a52'; ctx.lineWidth=9; rr(150,-330,160,140,70); ctx.stroke();
    ctx.fillStyle='#a07a50'; ctx.fillRect(-2000,-8,4000,10); ctx.fillStyle='#c0605a'; rr(-200,-4,400,18,8); ctx.fill(); ctx.fillStyle='#e8a060'; for(let i=0;i<8;i++) ell(-180+i*52,4,6,4,'#f2d080');
    ctx.fillStyle='#8a6a44'; rr(-330,-120,90,10,4); ctx.fill(); ell(-300,-136,16,16,'#c08050'); ell(-268,-132,12,12,'#d8a060'); }); }

SC.palacio = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd0a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-200,zc(1.0,330)],[0,-180,zc(1.1,300)],t/9); else setCam([-40,-210,zc(1.0,460)],[0,-185,zc(1.2,420)],t/9);
  fundoPersia(.4);
  layer(1,()=>{ ground('#b8d088','#8aa860'); ctx.fillStyle='#e8dcc4'; ctx.beginPath(); ctx.moveTo(-70,0); ctx.lineTo(70,0); ctx.lineTo(140,300); ctx.lineTo(-140,300); ctx.closePath(); ctx.fill();
    palacioPersa(0,-6,.8); for(const cx of [-420,-360,360,420]) cipreste(cx,8,1); lago(0,40,220,1); flores(-300,30,6,1); flores(200,34,6,1);
    for(let i=0;i<2;i++){ const bx=((G*30+i*400)%900)-450, by=-330+Math.sin(G*2+i)*10; ctx.strokeStyle='#5a4a3a'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(bx-10,by); ctx.quadraticCurveTo(bx-5,by-6+Math.sin(G*10)*4,bx,by); ctx.quadraticCurveTo(bx+5,by-6+Math.sin(G*10)*4,bx+10,by); ctx.stroke(); } }); };
SC.casa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([20,-160,zc(1.25,200)],[20,-160,zc(1.3,190)],t/8); else setCam([0,-170,zc(1.3,320)],[20,-165,zc(1.5,260)],t/8); casaMardoqueu();
  layer(1,()=>{ person('mardoqueu',-40,0,{pose:'open',dir:1}); person('esterMoca',70,2,{pose:'stand',dir:-1}); coracoes(15,-150,3); }); };
SC.escolha = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([0,-160,zc(1.2,230)],[0,-160,zc(1.25,225)],t/8); else setCam([0,-170,zc(1.25,330)],[-10,-165,zc(1.4,290)],t/8); salaPersa();
  const k=ss(1.5,4.5,t), pronta=t>4.5;
  layer(1,()=>{ tronoPersa(-120,0,1); person('xerxes',-120,-44,{pose: t<1.5? 'sit' : 'point',dir:1}); person('serva1',190,4,{pose:'stand',dir:-1,s:.9}); person('serva2',240,8,{pose:'stand',dir:-1,s:.9,ph:1});
    person(pronta? 'ester' : 'esterMoca',80,4,{pose: pronta? 'open' : 'stand',dir:-1});
    if(!pronta){ const cy=lerp(-330,-96,k); ctx.save(); ctx.globalAlpha=ss(1.2,2,t); coroaReal(80,cy,.5); ctx.restore(); brilhos(80,cy,30,3); }
    else { brilhos(80,-200,60,5); coracoes(80,-210,2); } }); };
SC.coroa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700; setCam([30,-150,zc(1.6,150)],[30,-150,zc(1.75,140)],t/8); salaPersa();
  layer(1,()=>{ godRays(40,-620,700,.18,G,'#fff0c0'); manto(40,2,CAST.ester.s,1); person('ester',40,2,{pose:'pray',dir:1}); colar(40+3*CAST.ester.s,-66*CAST.ester.s+2,.55*CAST.ester.s); brilhos(40,-150,70,5); coracoes(40,-170,3); }); };
SC.hama = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd0a0'; LIGHT.rimA=.45; const ep=W<700; if(ep) setCam([0,-150,zc(1.25,230)],[0,-150,zc(1.3,225)],t/8); else setCam([0,-165,zc(1.3,320)],[0,-160,zc(1.45,280)],t/8); salaPersa();
  const sombra=ss(.5,2.5,t);
  layer(1,()=>{ ctx.save(); ctx.globalAlpha=.22*sombra; ctx.fillStyle='#3a2e4a'; ctx.fillRect(-2000,-800,4000,1600); ctx.restore();
    person('hama',-60,0,{pose:'hold',dir:1,sad:true}); pergaminho(-60+30*1.02,-80*1.02,.55,false);
    // nuvenzinha escura em cima de Hamã (sem susto: só mostra que o plano é ruim)
    ctx.save(); ctx.globalAlpha=sombra*.9; cloud(-60,-230+Math.sin(G*1.5)*4,.5,'#8a849a','#5a5470',1); ctx.restore();
    // o povo de Ester, longe, sem saber de nada
    person('povo1',150,8,{pose:'stand',dir:-1,s:.8}); person('serva2',210,10,{pose:'stand',dir:-1,s:.8,ph:1}); person('povo2',185,14,{pose:'stand',dir:-1,ph:2});
    interrog(185,-150+Math.sin(G*3)*4,.9,ss(2,3,t)); }); };
SC.conselho = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-170,zc(1.2,220)],[0,-170,zc(1.3,210)],t/8); else setCam([0,-175,zc(1.3,300)],[0,-170,zc(1.45,260)],t/8);
  fundoPersia(.9); layer(1,()=>{ ground('#b8d088','#8aa860'); for(const cx of [-260,260]) coluna(cx,0,300,1); cortinas(-300,300,-334,40); cipreste(-380,6,.9); cipreste(380,6,.9); flores(-220,16,5,1);
    person('mardoqueu',-70,0,{pose: TALK==='mardoqueu'? 'open' : 'stand',dir:1}); person('ester',70,2,{pose:'stand',dir:-1});
    const a=ss(2,3,t), [bx,by]=deitado()? [-190,-140] : [-20,-270]; balao(bx,by,56,a,()=>{ ctx.fillStyle='#f2e6cc'; ctx.fillRect(-90,-70,180,140); tronoPersa(-10,46,.4); person('xerxes',-10,28,{pose:'sit',dir:1,s:.62}); person('ester',50,48,{pose:'open',dir:-1,s:.6}); },deitado()? [-110,-110] : [-50,-195]); }); };
SC.portas = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; const ep=W<700; setCam([0,-170,zc(1.3,230)],[0,-165,zc(1.5,210)],t/8); salaPersa();
  layer(1,()=>{ porta2(0,0,170,300,'#3f6ac0',0,0); person('serva1',-170,4,{pose:'stand',dir:1,s:.85}); person('ester',130,2,{pose: TALK==='ester'? 'open' : 'stand',dir:-1,sad:true});
    interrog(150,-170+Math.sin(G*3)*4,1,ss(.5,1.5,t)); }); };
SC.oracao = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-150,zc(1.25,220)],[0,-150,zc(1.3,215)],t/8); else setCam([0,-160,zc(1.3,300)],[0,-155,zc(1.5,250)],t/8); salaPersa(true);
  layer(1,()=>{ ctx.save(); ctx.beginPath(); rr(-90,-360,180,150,70); ctx.clip(); ctx.fillStyle=vgrad(-360,-210,[[0,'#101838'],[1,'#2a3466']]); ctx.fillRect(-90,-360,180,150); for(let i=0;i<12;i++) ell(-80+((i*53)%160),-350+((i*37)%120),1.4,1.4,'#fff8dc'); ctx.restore(); ctx.strokeStyle='#6a5a7a'; ctx.lineWidth=8; rr(-90,-360,180,150,70); ctx.stroke();
    // três lamparinas: os três dias de oração
    for(let i=0;i<3;i++) lamparina(-70+i*60,-180,1,ss(.6+i*1.4,1.2+i*1.4,t));
    ctx.fillStyle='#6a4a3a'; rr(-110,-168,220,12,4); ctx.fill();
    person('serva1',-150,0,{pose:'pray',dir:1,s:.9}); person('ester',0,2,{pose:'pray',dir:1}); person('serva2',150,4,{pose:'pray',dir:-1,s:.9,ph:1}); glow(0,-120,200,'#ffd890',.2); if(t>4) coracoes(0,-150,2); }); };
SC.corredor = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; const ex=lerp(-360,160,ss(0,7,t)); cam.x=lerp(cam.x,ex+(ep? 20 : 80),.06); cam.y=lerp(cam.y,-165,.05); cam.z=lerp(cam.z,zc(1.6,200),.05); salaPersa();
  layer(1,()=>{ porta2(420,0,160,290,'#3f6ac0',ss(5,7,t),.2*ss(5,7,t)); manto(ex,2,CAST.ester.s,1); person('ester',ex,2,{pose: t<7? 'walk' : 'stand',dir:1}); colar(ex+3*CAST.ester.s,-66*CAST.ester.s+2,.55*CAST.ester.s);
    const b=1+.18*Math.pow(Math.abs(Math.sin(G*5)),6); ctx.save(); ctx.translate(ex,-175); ctx.scale(b,b); coracao(0,0,12,'#f07a8a'); ctx.restore(); }); };
SC.cetro = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, fala=TALK==='xerxes'; const k=fala? 1 : ss(2.4,4.4,t), ch=fala? 1 : ss(4.6,7,t);
  cam.x=lerp(cam.x,ep? -10 : -20,.04); cam.y=lerp(cam.y,-150,.04); cam.z=lerp(cam.z,zc(1.6,220),.04); salaPersa();
  layer(1,()=>{ tronoPersa(-140,0,1); reiCetro(-140,-44,1,k,'sit'); const ex=lerp(170,80,ch); manto(ex,2,CAST.ester.s,-1); person('ester',ex,2,{pose: fala? 'open' : (ch>0 && ch<1? 'walk' : 'stand'),dir:-1});
    if(k>.95) brilhos(-140+22*1.08+100,-44-8*1.08-30,40,4); if(ch>=1) coracoes(ex,-160,2); }); };
SC.banquete = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.65; const ep=W<700, tx=ep? 0 : (TALK==='xerxes'? -40 : 30); cam.x=lerp(cam.x,tx,.04); cam.y=lerp(cam.y,-150,.04); cam.z=lerp(cam.z,zc(1.65,190),.04); salaPersa();
  layer(1,()=>{ person('xerxes',-110,0,{pose: TALK==='xerxes'? 'open' : 'stand',dir:1}); person('ester',110,2,{pose: TALK==='ester'? 'open' : 'stand',dir:-1});
    ctx.fillStyle='#8a5a3a'; rr(-60,-50,120,12,5); ctx.fill(); ctx.fillStyle='#6a4228'; ctx.fillRect(-48,-38,10,38); ctx.fillRect(38,-38,10,38); ell(0,-54,46,8,'#e8dcc8');
    ell(-20,-62,10,9,'#8a4ac0'); ell(-8,-64,9,8,'#9a5ad0'); ell(14,-60,12,8,'#f2a040'); ell(26,-64,8,8,'#e84a5a'); ctx.fillStyle=OURO; rr(-40,-80,10,24,3); ctx.fill(); rr(32,-80,10,24,3); ctx.fill(); if(TALK==='xerxes') brilhos(110,-150,50,4); }); };
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; setCam([0,-170,zc(1.15,260)],[0,-170,zc(1.35,220)],t/9); fundoPersia(1);
  layer(1,()=>{ ground('#b8d088','#8aa860'); palacioPersa(0,-260,.5); ctx.strokeStyle='#c8922a'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-420,-300); ctx.quadraticCurveTo(0,-200,420,-300); ctx.stroke();
    for(let i=0;i<14;i++){ const fx=-400+i*62, fy=-300+Math.sin(i/13*Math.PI)*94*.95+Math.sin(G*2+i)*2; ctx.fillStyle=['#f07a8a','#f6d060','#5a8ad0','#7ac08a'][i%4]; ctx.beginPath(); ctx.moveTo(fx-12,fy); ctx.lineTo(fx+12,fy); ctx.lineTo(fx,fy+22); ctx.closePath(); ctx.fill(); }
    person('povo1',-250,0,{pose:'armsup',dir:1,ph:.5}); person('serva2',-170,6,{pose:'armsup',dir:1,ph:1.5}); person('povo2',-110,12,{pose:'armsup',dir:1,ph:2});
    person('ester',-20,4,{pose:'armsup',dir:1}); person('mardoqueu',80,2,{pose:'armsup',dir:-1,ph:1}); person('serva1',170,6,{pose:'armsup',dir:-1,ph:2.5}); person('povo2',240,12,{pose:'armsup',dir:-1,ph:3});
    for(let i=0;i<18;i++){ const k=((G*.3+i*.137)%1), px=-380+((i*97)%760), py=-360+k*420; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.fillStyle=['#f07a8a','#f6d060','#ffffff','#c08ae0'][i%4]; ctx.translate(px+Math.sin(G*2+i)*10,py); ctx.rotate(G*2+i); ctx.fillRect(-4,-2,8,4); ctx.restore(); }
    coracoes(30,-180,3); }); };
//@@ROTEIRO
const CH=[ 'A menina que virou rainha', 'Um plano mau', 'A coragem de Ester', 'O povo está salvo' ];
const N=(t)=>({who:'Narrador',text:t}), EST=t=>({who:'Ester',text:t,talk:'ester'}), MAR=t=>({who:'Mardoqueu',text:t,talk:'mardoqueu'}), REI=t=>({who:'Rei Xerxes',text:t,talk:'xerxes'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'casa', ...N('Ester era uma moça que amava a Deus. Ela foi criada pelo primo dela, Mardoqueu, que cuidava dela com muito carinho. (Ester 2:7)')},
  {sc:'escolha', ...N('O rei Xerxes procurava uma rainha. E, de todas as moças do reino, ele escolheu Ester! (Ester 2:17)')},
  {sc:'coroa', ...EST('Eu, rainha? Obrigada, meu Deus!')},
  {card:1},
  {sc:'hama', ...N('Mas um homem do palácio, chamado Hamã, queria fazer mal a todo o povo de Ester. (Ester 3:5-6)')},
  {sc:'conselho', ...MAR('Ester, só você pode ajudar. Fale com o rei! Quem sabe Deus colocou você no palácio justamente para um momento como este! (Ester 4:14)')},
  {sc:'portas', ...EST('Mas ninguém pode entrar para falar com o rei sem ser chamado… (Ester 4:11)')},
  {card:2},
  {sc:'oracao', ...EST('Vamos jejuar e orar por três dias, sem comer nem beber. Depois eu vou falar com o rei, mesmo com medo. (Ester 4:16)')},
  {sc:'corredor', ...N('No terceiro dia, Ester vestiu sua roupa de rainha e foi até o rei, com o coração batendo forte. (Ester 5:1)')},
  {sc:'cetro', ...N('O rei olhou para Ester… e estendeu o seu cetro de ouro. Ela podia se aproximar! (Ester 5:2)')},
  {sc:'cetro', ...REI('O que você deseja, rainha Ester? (Ester 5:3)')},
  {card:3},
  {sc:'banquete', ...EST('Ó rei, um homem mau quer fazer mal ao meu povo. Por favor, salve a minha família! (Ester 7:3-4)')},
  {sc:'banquete', ...REI('Escrevam uma nova lei em meu nome, para o seu povo poder se defender! (Ester 8:8-11)')},
  {summary:true, sc:'festa', ...N('O povo de Ester ficou salvo, e todos fizeram uma grande festa de alegria, agradecendo a Deus. (Ester 8:16-17)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], palacio:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], casa:[[60,64,67,72],[65,69,72,76],[62,65,69,74],[67,71,74,79]],
  escolha:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], coroa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  hama:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], conselho:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[57,60,64,69]], portas:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],
  oracao:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]], corredor:[[57,60,64],[55,59,62],[53,57,60],[52,56,59]], cetro:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]],
  banquete:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: A Rainha Corajosa (3 fases, cada uma de um jeito) =================
   Fase 1 · Roupa de rainha: arraste a coroa, o manto e o colar até Ester. (Brincadeira de vestir.)
   Fase 2 · O caminho até o rei: as portas acendem numa ordem de cores; toque nas portas na mesma ordem. (Sequência.)
   Fase 3 · O cetro de ouro: jogo da memória com coroas, cetros, anéis e pergaminhos; no fim o rei estende o cetro.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Roupa de rainha', voice:['r1','Agora é a sua vez! Fase um: arraste a coroa, o manto e o colar até a Ester, para vestir a rainha.'] },
  { name:'Fase 2 · O caminho até o rei', voice:['r2','Fase dois: olhe as portas acendendo. Depois, toque nas portas na mesma ordem das cores!'] },
  { name:'Fase 3 · O cetro de ouro', voice:['r3','Fase três: o jogo da memória! Toque nas cartas e ache os pares iguais.'] },
];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const ep=()=>W<700;
const CORES=[['#d8484a','vermelha'],['#3f7cd0','azul'],['#3aa860','verde']];
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2, drag:null,
    itens:[], n1:0,
    portas:[], seq:[], passo:0, estado:'espera', estT:0, mostraI:-1, esterX:.5, esterAlvo:.5, n2:0,
    cartas:[], viradas:[], n3:0, bloqueio:0, cetroK:0 });
  if(n===1){ GS.itens=['coroa','manto','colar'].map((id,i)=>({id,i,ok:false,x:0,y:0,wob:0})); itensEmCasa(); }
  if(n===2){ const ordem=[0,1,2].sort(()=>Math.random()-.5); GS.portas=[0,1,2].map(i=>({cor:ordem[i],ab:0,wob:0,luz:0})); const s=[0,1,2].sort(()=>Math.random()-.5); if(s.every((v,i)=>v===ordem[i])) s.reverse(); GS.seq=s; GS.estado='espera'; GS.estT=-(REC_DUR.r2||5)+1.2; GS.esterX=.5; GS.esterAlvo=.5; }
  if(n===3){ const ids=[0,1,2,3,0,1,2,3].sort(()=>Math.random()-.5); GS.cartas=ids.map((tipo,i)=>({tipo,i,vira:0,cima:false,ok:false,wob:0})); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('👑 '+g.n1+' / 3') : (n===2? ('🚪 '+g.n2+' / 3') : ('🃏 '+g.n3+' / 4')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; return { sx:lx, sy:ly }; }
// largura que aparece de verdade (em pé o canvas virtual é mais largo que a tela)
function vis(){ const vw=Math.min(W,720*innerWidth/innerHeight); return [W/2-vw/2, W/2+vw/2, vw]; }

/* ----- fase 1: vestir a rainha ----- */
function esterPos(){ if(ep()) return { x:W/2, y:H*.66, s:2.3 }; return { x:W/2, y:H*(deitado()? .9 : .86), s:deitado()? 2.6 : 2.9 }; }
function esterAlvo(){ const E=esterPos(), s=E.s*CAST.esterJogo.s; return [E.x, E.y-60*s]; }
function itemCasa(i){ const [v0,v1,vw]=vis(); if(ep()) return [v0+vw*[.2,.5,.8][i], H*.21]; /* em pé: no alto, longe da legenda (que fica embaixo) */ const L=(deitado()? [[.18,.5],[.82,.5],[.18,.8]] : [[.2,.3],[.8,.3],[.2,.58]])[i]; /* celular deitado: a legenda fica no alto */ return [v0+vw*L[0], H*L[1]]; }
const RI=()=>(ep()? 46 : 58)*U();
function itensEmCasa(){ for(const it of GS.itens) if(!it.ok){ [it.x,it.y]=itemCasa(it.i); } }
function desenhaItem(id,x,y,r){ if(id==='coroa') coroaReal(x,y+6*r/50,r/30); else if(id==='colar') colar(x,y+4*r/50,r/20); else { ctx.save(); ctx.translate(x,y+r*.8); ctx.scale(r/50,r/50); manto(0,0,1.15,1); ctx.restore(); } }

/* ----- fase 2: as portas ----- */
function portaLayout(){ const [v0,v1,vw]=vis(); const w=ep()? Math.min(vw*.26,110) : Math.min(vw*.17,H*.26), h=w*1.55, base=ep()? H*.6 : H*(deitado()? .87 : .64);
  return { w, h, base, xs:[0,1,2].map(i=>v0+vw*[.2,.5,.8][i]) }; }
function portaCentro(i){ const L=portaLayout(); return [L.xs[i], L.base-L.h*.5]; }

/* ----- fase 3: memória ----- */
function cartaLayout(){ const [v0,v1,vw]=vis(); if(ep()){ const P=Math.min(vw*.27,H*.16), g=10; const pos=[]; for(let i=0;i<8;i++){ const r=i<3? 0 : (i<6? 1 : 2), c=i<3? i : (i<6? i-3 : i-6), nr=r<2? 3 : 2; pos.push([W/2+(c-(nr-1)/2)*(P+g), H*.24+r*(P*1.25+g)]); } return {P, pos}; }
  const dt=deitado(), P=Math.min(vw*.16,H*(dt? .22 : .25)), g=Math.min(22,vw*.02); const pos=[]; for(let i=0;i<8;i++){ const r=i>>2, c=i%4; pos.push([W/2+(c-1.5)*(P+g), H*(dt? .45 : .3)+r*(P*1.25+g)]); } return {P, pos}; }
function icone(tipo,x,y,r){ if(tipo===0) coroaReal(x,y+r*.15,r/34); else if(tipo===1) cetro(x,y+r*.75,r/62,0); else if(tipo===2) anel(x,y,r/36); else pergaminho(x,y,r/40,true,1); }
function carta(c,x,y,P){ const w=P, h=P*1.25, vira=c.vira, sx=Math.abs(Math.cos(vira*Math.PI)), frente=vira>.5; ctx.save(); ctx.translate(x+(c.wob>0? Math.sin(G*50)*5 : 0),y); softShadow(0,h/2+4,w*.5,.25); ctx.scale(Math.max(.04,sx),1);
  ctx.fillStyle= frente? (c.ok? '#fff6d8' : '#fffdf6') : vgrad(-h/2,h/2,[[0,'#9a6ad0'],[1,'#6a3aa0']]); rr(-w/2,-h/2,w,h,Math.max(8,w*.1)); ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle= frente? OURO : '#f2d27a'; rr(-w/2+3,-h/2+3,w-6,h-6,Math.max(6,w*.08)); ctx.stroke();
  if(frente) icone(c.tipo,0,0,w*.36); else { ctx.save(); ctx.globalAlpha=.9; starShape(0,0,w*.24,'#f2d27a'); ell(0,0,w*.07,w*.07,'#fff4c0'); ctx.restore(); for(const [a,b] of [[-.32,-.38],[.32,-.38],[-.32,.38],[.32,.38]]) ell(a*w,b*h,3,3,'#f2d27a'); }
  ctx.restore(); if(frente && c.ok) brilhos(x,y,w*.5,2,c.i); }

function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1) return { drag: g.itens.filter(it=>!it.ok).map(it=>[[it.x,it.y],esterAlvo()]), r:RI() };
  if(g.phase===2){ if(g.estado!=='toca') return { tap:[], r:portaLayout().w/2 }; const i=g.portas.findIndex(p=>p.cor===g.seq[g.passo]); return { tap:[portaCentro(i)], r:portaLayout().w/2 }; }
  const L=cartaLayout(); if(g.bloqueio>0 || g.finished) return { tap:[], r:L.P/2 };
  const aberta=g.cartas.find(c=>c.cima && !c.ok); let alvo;
  if(aberta) alvo=g.cartas.find(c=>c!==aberta && !c.ok && c.tipo===aberta.tipo); else alvo=g.cartas.find(c=>!c.ok);
  return { tap: alvo? [L.pos[alvo.i]] : [], r:L.P/2 }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ let best=null, bd=RI()*1.3; for(const it of g.itens){ if(it.ok) continue; const d=Math.hypot(w.sx-it.x,w.sy-it.y); if(d<bd){ bd=d; best=it; } }
    if(best){ g.drag={it:best, ox:best.x-w.sx, oy:best.y-w.sy}; pluck(76,.04); } return; }
  if(g.phase===2){ if(g.estado!=='toca') return; const L=portaLayout(); let alvo=-1; for(let i=0;i<3;i++){ const [x,y]=portaCentro(i); if(Math.abs(w.sx-x)<L.w/2+10*u && Math.abs(w.sy-y)<L.h/2+10*u) alvo=i; } if(alvo<0) return;
    const p=g.portas[alvo]; if(p.ab>0) return;
    if(p.cor===g.seq[g.passo]){ p.ab=.01; g.passo++; g.n2=g.passo; hud(); g.esterAlvo=alvo; [72,76,79].forEach((m,i)=>pluck(m+g.passo*2,.06,i*.08));
      if(g.passo>=3){ g.estado='fim'; g.estT=0; } else gsay('o4','Muito bem!'); }
    else { p.wob=.5; g.badBy[1]+=.34; pluck(52,.07); gsay('r13','Essa porta é de outra cor. Olhe as portas acendendo de novo!',true); g.estado='espera'; g.estT=-1.6; g.passo=0; g.n2=0; hud(); g.portas.forEach(q=>q.ab=0); g.esterAlvo=.5; }
    return; }
  if(g.bloqueio>0) return; const L=cartaLayout(); let alvo=null;
  for(const c of g.cartas){ const [x,y]=L.pos[c.i]; if(Math.abs(w.sx-x)<L.P/2+6 && Math.abs(w.sy-y)<L.P*.625+6) alvo=c; }
  if(!alvo || alvo.ok || alvo.cima) return; alvo.cima=true; pluck(79,.05); const abertas=g.cartas.filter(c=>c.cima && !c.ok);
  if(abertas.length===2){ const [a,b]=abertas; if(a.tipo===b.tipo){ a.ok=b.ok=true; g.n3++; hud(); [79,84,88].forEach((m,i)=>pluck(m,.06,.25+i*.1)); if(g.n3>=4) finishPhase(); else if(g.n3===1) gsay('r15','Achou um par! Muito bem!'); else if(g.n3===3) gsay('r17','Falta só um par!'); }
    else { g.bloqueio=1.1; g.badBy[2]+=.15; setTimeout(()=>pluck(55,.05),250); gsay('r16','Não são iguais. Tente de novo!'); } } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag; if(d.it){ d.it.x=w.sx+d.ox; d.it.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null;
  if(d.it){ const it=d.it, [ex,ey]=esterAlvo(), s=esterPos().s; const perto=Math.abs(it.x-ex)<95*s*.6+40*U() && Math.abs(it.y-ey)<110*s*.6+40*U();
    if(perto){ it.ok=true; g.n1++; hud(); [79,83,86].forEach((m,i)=>pluck(m,.06,i*.1));
      if(g.n1>=3) finishPhase(); else if(it.id==='coroa') gsay('r4','A coroa de rainha!',true); else if(it.id==='manto') gsay('r5','O manto de rainha!',true); else gsay('r6','Um colar brilhante!',true); }
    else { it.wob=.4; g.badBy[0]+=.25; gsay('r7','Leve até a Ester!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r10','A Ester está pronta! Que rainha bonita!',true); g.fimFala=Math.max(3.2,(REC_DUR.r10||3)+.8); }
  else if(g.phase===2){ gsay('r14','A Ester chegou até o rei!',true); g.fimFala=Math.max(3.4,(REC_DUR.r14||2.5)+1); }
  else gsay('r9','O rei estendeu o cetro de ouro! A Ester foi muito corajosa!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W){ g.lw=W; g.drag=null; if(g.phase===1) itensEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5.5,(REC_DUR.r9||3.5)+1.8) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=1?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_ester_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ for(const it of g.itens){ if(it.wob>0) it.wob-=dt; if(!it.ok && !(g.drag && g.drag.it===it)){ const [hx,hy]=itemCasa(it.i); it.x=lerp(it.x,hx,.2); it.y=lerp(it.y,hy,.2); } } }
  if(g.phase===2){ for(const p of g.portas){ if(p.wob>0) p.wob-=dt; if(p.ab>0) p.ab=Math.min(1,p.ab+dt*2); p.luz=Math.max(0,p.luz-dt*1.6); }
    const L=portaLayout(); const alvoX= typeof g.esterAlvo==='number' && g.esterAlvo%1===0 ? L.xs[g.esterAlvo] : W/2; g.esterX=lerp(g.esterX<=1? W/2 : g.esterX, alvoX, .06);
    if(g.estado==='espera' && g.banner<1.2){ g.estT+=dt; if(g.estT>0){ g.estado='mostra'; g.estT=0; g.mostraI=-1; } }
    if(g.estado==='mostra'){ g.estT+=dt; const i=Math.floor(g.estT/1.05); if(i!==g.mostraI && i<3){ g.mostraI=i; const pi=g.portas.findIndex(p=>p.cor===g.seq[i]); g.portas[pi].luz=1; pluck([72,76,79][i],.07); }
      if(g.estT>3.3){ g.estado='toca'; g.mostraI=-1; gsay('r12','Agora é sua vez: toque nas portas na mesma ordem!',true); } }
    if(g.estado==='fim'){ g.estT+=dt; if(g.estT>.9 && !g.finished) finishPhase(); } }
  if(g.phase===3){ if(g.bloqueio>0){ g.bloqueio-=dt; if(g.bloqueio<=0){ g.cartas.forEach(c=>{ if(c.cima && !c.ok){ c.cima=false; c.wob=.3; } }); } }
    for(const c of g.cartas){ c.vira=lerp(c.vira, c.cima? 1 : 0, .2); if(c.wob>0) c.wob-=dt; } if(g.finished) g.cetroK=Math.min(1,g.cetroK+dt*.5); }
}
function gameDraw(){ const g=GS, u=U(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const [v0,v1,vw]=vis();
  // fundo comum: a sala do palácio (cortinas brancas e azuis)
  ctx.fillStyle=vgrad(0,H,[[0,'#f2e6cc'],[1,'#d8c49c']]); ctx.fillRect(0,0,W,H); cortinas(0,W,0,H*.1);
  ctx.fillStyle=vgrad(H*.8,H,[[0,'#c8b08a'],[1,'#a8906a']]); ctx.fillRect(0,H*.8,W,H*.2);
  if(g.phase===1){ const E=esterPos(), s=E.s, tem=id=>g.itens.some(it=>it.id===id && it.ok);
    glow(E.x,E.y-60*s,120*s,'#fff4c0',.35); ctx.fillStyle='#7a3a8a'; ctx.beginPath(); ctx.ellipse(E.x,E.y+4,70*s*.6,12*s*.6,0,0,7); ctx.fill();
    if(tem('manto')) manto(E.x,E.y,s*CAST.esterJogo.s,1);
    person('esterJogo',E.x,E.y,{pose: g.finished? 'armsup' : (g.drag? 'open' : 'stand'),dir:1,s});
    const sp=s*CAST.esterJogo.s; if(tem('colar')) colar(E.x+3*sp,E.y-66*sp,.5*sp); if(tem('coroa')) coroaReal(E.x+3*sp,E.y-104*sp,.62*sp);
    if(g.drag){ const [ax,ay]=esterAlvo(); ctx.save(); ctx.globalAlpha=.35+.2*Math.sin(G*6); ctx.strokeStyle='#ffffff'; ctx.lineWidth=5; ctx.setLineDash([10,10]); ctx.beginPath(); ctx.ellipse(ax,ay,60*sp,80*sp,0,0,7); ctx.stroke(); ctx.restore(); }
    if(g.finished) { brilhos(E.x,E.y-70*s,80*s,6); coracoes(E.x,E.y-140*sp,3); }
    for(const it of g.itens) if(!it.ok){ const arr=g.drag && g.drag.it===it, sh=it.wob>0? Math.sin(G*50)*5 : 0, r=RI()*(arr? 1.1 : 1);
      ctx.fillStyle='rgba(255,253,246,.85)'; ell(it.x+sh,it.y,r,r,'rgba(255,253,246,.85)'); ctx.strokeStyle=OURO; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(it.x+sh,it.y,r,0,7); ctx.stroke(); if(!arr) glow(it.x,it.y,r*1.4,'#fff7d0',.15+.1*Math.sin(G*4+it.i)); desenhaItem(it.id,it.x+sh,it.y,r*.8); } }
  else if(g.phase===2){ const L=portaLayout();
    for(let i=0;i<3;i++){ const p=g.portas[i], sh=p.wob>0? Math.sin(G*50)*5 : 0; porta2(L.xs[i]+sh,L.base,L.w,L.h,CORES[p.cor][0],p.ab,p.luz*.9);
      if(g.estado==='toca' && p.ab===0) glow(L.xs[i],L.base-L.h*.5,L.w*.8,'#fff7d0',.08+.06*Math.sin(G*3+i)); }
    // a ordem das cores, lá em cima (ajuda para quem esqueceu)
    const gy=H*(deitado()? .37 : .15), gr=(ep()? 16 : 20)*u; for(let i=0;i<3;i++){ const gx=W/2+(i-1)*gr*3.2, feito=i<g.passo, atual=g.estado==='toca' && i===g.passo, mostrando=g.estado==='mostra' && i<=g.mostraI;
      ell(gx,gy,gr+5,gr+5,'rgba(255,253,246,.9)'); ctx.save(); ctx.globalAlpha=(feito||atual||mostrando||g.estado==='toca')? 1 : .3; ell(gx,gy,gr*(atual? 1+.12*Math.sin(G*6) : 1),gr*(atual? 1+.12*Math.sin(G*6) : 1),CORES[g.seq[i]][0]); ctx.restore();
      if(feito){ ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(gx-gr*.4,gy); ctx.lineTo(gx-gr*.1,gy+gr*.35); ctx.lineTo(gx+gr*.45,gy-gr*.35); ctx.stroke(); } }
    const fs=ep()? 1.25 : (deitado()? 1.3 : 1.5); manto(g.esterX,H*.95,fs*CAST.ester.s,1); person('ester',g.esterX,H*.95,{pose: Math.abs(g.esterX-(g.esterAlvo%1===0? L.xs[g.esterAlvo] : W/2))>4? 'walk' : (g.finished? 'armsup' : 'stand'),dir:1,s:fs});
    if(g.finished){ const k=Math.min(1,g.finT*.8); ctx.save(); ctx.globalAlpha=k; ctx.fillStyle='rgba(255,248,230,.6)'; ctx.fillRect(0,0,W,H); ctx.restore(); brilhos(W/2,H*.4,vw*.3,6); } }
  else { const L=cartaLayout(), P=L.P;
    if(!g.finished || g.cetroK<.3) for(const c of g.cartas) carta(c,L.pos[c.i][0],L.pos[c.i][1],P);
    if(g.finished){ const k=g.cetroK; ctx.save(); ctx.globalAlpha=Math.min(1,k*3); ctx.fillStyle='rgba(242,230,204,.94)'; ctx.fillRect(0,0,W,H);
      const s=ep()? 1.5 : (deitado()? 1.7 : 2.1), cx=W/2, by=H*(ep()? .72 : .9), sep=(ep()? 70 : 110)*s/1.6;
      ctx.save(); ctx.translate(cx-sep,by); ctx.scale(s,s); tronoPersa(0,0,.75); reiCetro(0,-34,1,ss(.3,.9,k),'sit'); ctx.restore();
      ctx.save(); ctx.translate(cx+sep,by); ctx.scale(s,s); manto(0,0,CAST.ester.s,-1); person('ester',0,0,{pose: k>.9? 'open' : 'stand',dir:-1}); ctx.restore();
      if(k>.9){ brilhos(cx,by-120*s,90*s,6); coracoes(cx,by-160*s,3); } ctx.restore(); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.drag? '' : '👆 Arraste até a Ester') : (g.phase===2? (g.estado==='toca'? '👆 Toque nas portas, em ordem' : (g.estado==='mostra'? '👀 Olhe as portas...' : '')) : (g.bloqueio>0? '' : '👆 Ache os pares iguais'));
    if(msg){ const my= g.phase===1? (ep()? H*.1+10 : H*.12) : (g.phase===2? (ep()? H*.25 : H*.26) : (ep()? H*.1+10 : H*.12)); ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,vw-40), by=innerHeight<=520? H*.56 : H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_ester_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
