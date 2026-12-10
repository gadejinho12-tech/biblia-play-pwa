//@@CAST
  daniel:{ robe:['#5f8fd0','#35609e'], sash:'#f2c24a', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#4a3826', cap:'#f4ecd8', s:1 },
  dario:{ robe:['#c0504a','#882a2a'], sash:'#f2c24a', skin:['#e2ab7c','#c48a5a'], hair:'#6a5a4a', beard:true, beardC:'#9a8a7a', crown:true, s:1.08 },
  cons1:{ robe:['#8fa86a','#5f7a42'], sash:'#d8b04a', skin:['#c98f62','#a8714a'], hair:'#241b14', cap:'#e0a050', beard:true, beardC:'#2a1e14', s:.96 },
  cons2:{ robe:['#d89a5a','#a86a30'], sash:'#6b4423', skin:['#e8b48a','#c98f62'], hair:'#5a3a22', cap:'#7fb0a0', s:.92 },
//@@SCENES
/* ===== Daniel na Cova dos Leões: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const AZUL='#3f7cc0', AZUL2='#2c5c98', OURO='#f2c24a';
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// balãozinho de pensamento/conversa com um desenho dentro
function balao(x,y,r,a,dentro,rabo){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); ctx.ellipse(x,y,r*1.25,r,0,0,7); ctx.fill(); const [tx,ty]=rabo||[x-r*.6,y+r*1.3]; ell(lerp(x,tx,.55),lerp(y,ty,.55),r*.16,r*.13,'rgba(255,253,246,.96)'); ell(tx,ty,r*.09,r*.08,'rgba(255,253,246,.96)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,r*1.18,r*.93,0,0,7); ctx.clip(); ctx.translate(x,y); ctx.scale(r/60,r/60); dentro(); ctx.restore(); ctx.restore(); }
const deitado=()=>innerHeight<=520; // celular deitado: a legenda fica no alto da tela
// Daniel orando na janela (desenho pequeno, dentro dos balões)
function danielNaJanela(){ ctx.fillStyle='#f0dcb6'; ctx.fillRect(-90,-70,180,140); janelaCena(20,-12,70,62,.4,1); ctx.fillStyle='#b8946a'; ctx.fillRect(-90,40,180,30); person('daniel',-30,46,{pose:'pray',dir:1,s:.6}); }
function interrog(x,y,s,a,c){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.font='800 '+Math.round(34*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.strokeText(c||'?',x,y); ctx.fillStyle='#2B3A55'; ctx.fillText(c||'?',x,y); ctx.restore(); }
function zzz(x,y,s,ph){ for(let i=0;i<3;i++){ const k=((G*.5+i/3+(ph||0))%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.9; ctx.font='800 '+Math.round((14+i*4)*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffffff'; ctx.strokeStyle='rgba(43,58,85,.55)'; ctx.lineWidth=3*s; const zx=x+k*26*s+Math.sin(G*2+i)*4*s, zy=y-k*50*s; ctx.strokeText('z',zx,zy); ctx.fillText('z',zx,zy); ctx.restore(); } }
// leão fofo: boceja (boca abre devagar), deita e dorme (olhinhos fechados). dorme: 0 (acordado) .. 1 (dormindo)
function leao(x,y,s,dir,o){ o=o||{}; s=s||1; dir=dir||1; const t=G+(o.ph||0), d=clamp(o.dorme||0,0,1);
  const boc = o.boceja && d<.5 ? Math.pow(Math.max(0,Math.sin(t*1.3)),4)*(1-d*2) : 0;
  ctx.save(); ctx.translate(x,y); softShadow(0,2,62*s,.25); ctx.scale(dir*s,s);
  const by=d*10, br=Math.sin(t*(d>.5?1.4:2))*(d>.5?1.6:.8);
  // rabo
  ctx.strokeStyle='#d09a48'; ctx.lineWidth=6; ctx.lineCap='round'; const ry=-24+by, sw=(1-d)*Math.sin(t*2.2)*10;
  ctx.beginPath(); ctx.moveTo(-40,ry); ctx.quadraticCurveTo(-64,ry-6+sw,-68,ry-26+d*30); ctx.stroke(); ell(-68,ry-28+d*30,6,7,'#a8642a');
  // patas de trás e da frente (encolhem quando deita)
  const pl=lerp(22,6,d); ctx.strokeStyle='#e8ae58'; ctx.lineWidth=11; for(const lx of [-30,-14]){ ctx.beginPath(); ctx.moveTo(lx,-18+by); ctx.lineTo(lx,-18+by+pl); ctx.stroke(); }
  // corpo
  shade(-8,-30+by+br*.3,44,24-d*3,'#f8c86e','#dc9e48'); ell(-6,-22+by,30,10,'rgba(255,240,200,.35)');
  for(const lx of [16,32]){ ctx.strokeStyle='#eeb45e'; ctx.lineWidth=11; ctx.beginPath(); ctx.moveTo(lx,-18+by); ctx.lineTo(lx+d*12,-18+by+pl); ctx.stroke(); ell(lx+d*12+2,-14+by+pl,8,5.5,'#f8d088'); }
  // cabeça (desce para cima das patas quando dorme)
  const hx=lerp(40,44,d), hy=lerp(-58,-28,d)+br;
  ctx.save(); ctx.translate(hx,hy); ctx.rotate(d*.18);
  for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; shade(Math.cos(a)*27,Math.sin(a)*26,13,13,i%2?'#c8762a':'#b8662a','#9a5220'); }
  shade(0,0,28,27,'#c8762a','#a85e22');
  ell(-17,-21,8,8,'#f4bc62'); ell(17,-21,8,8,'#f4bc62'); ell(-17,-21,4,4,'#e89a8a'); ell(17,-21,4,4,'#e89a8a');
  shade(0,2,22,20,'#fcd884','#eeb45c');
  // olhos
  if(d>.5 || boc>.55){ ctx.strokeStyle='#4a2a1a'; ctx.lineWidth=2.2; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(-8,-3,4,.15*Math.PI,.85*Math.PI); ctx.moveTo(12,-3); ctx.arc(8,-3,4,.15*Math.PI,.85*Math.PI); ctx.stroke(); }
  else { const bl=(Math.sin(t*.8+x*.01)>.97)?.2:1; ell(-8,-4,3.4,4*bl,'#3a2418'); ell(8,-4,3.4,4*bl,'#3a2418'); ell(-7,-5.5,1.2,1.2,'#fff'); ell(9,-5.5,1.2,1.2,'#fff'); }
  ell(-14,6,4.5,3,'rgba(240,120,100,.35)'); ell(14,6,4.5,3,'rgba(240,120,100,.35)');
  // focinho, nariz e boca
  ell(-5,9,7,5.5,'#fff2d6'); ell(5,9,7,5.5,'#fff2d6');
  ctx.fillStyle='#8a4a3a'; ctx.beginPath(); ctx.moveTo(-4,4); ctx.lineTo(4,4); ctx.lineTo(0,8.5); ctx.closePath(); ctx.fill();
  if(boc>.05){ ell(0,15+boc*3,5+boc*3,2+boc*8,'#9a3a3a'); ell(0,18+boc*6,3+boc*2,1+boc*3,'#f08a9a'); }
  else { ctx.strokeStyle='#6a3a2a'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(-3,10,3,.1*Math.PI,.9*Math.PI); ctx.moveTo(6,10); ctx.arc(3,10,3,.1*Math.PI,.9*Math.PI); ctx.stroke(); }
  ctx.restore(); ctx.restore();
  if(d>.6) zzz(x+dir*(hx+14)*s,y+(hy-30)*s,s,o.ph); }
// o anjo segurando a luz
function luzAnjo(x,y,r){ glow(x,y,r*3.2,'#fff4c0',.7); glow(x,y,r*1.6,'#ffffff',.8); ell(x,y,r*.55,r*.55,'#ffffff'); brilhos(x,y,r*1.4,4,x*.01); }
function palmeira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#9a6a3a'; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(10,-80,4,-160); ctx.stroke();
  ctx.strokeStyle='rgba(90,60,30,.35)'; ctx.lineWidth=2; for(let i=1;i<9;i++){ const yy=-i*18; ctx.beginPath(); ctx.moveTo(-5+i*.6,yy); ctx.lineTo(7+i*.6,yy-3); ctx.stroke(); }
  const sw=Math.sin(G*1.2+x*.01)*.05; for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*.5+sw; ctx.save(); ctx.translate(4,-160); ctx.rotate(a); ell(40,8,44,11,i%2?'#5f9a4c':'#6aa653',.25); ctx.restore(); }
  ell(0,-152,8,7,'#8a5a2a'); ell(9,-150,7,6,'#7a4a22'); ctx.restore(); }
// faixa de tijolos azuis com florzinhas douradas (o jeito da Babilônia)
function faixaAzul(x0,x1,y,h){ ctx.fillStyle=vgrad(y,y+h,[[0,AZUL],[1,AZUL2]]); ctx.fillRect(x0,y,x1-x0,h); for(let x=x0+h*.7;x<x1-h*.3;x+=h*1.4){ const cx=x, cy=y+h/2; for(let k=0;k<6;k++){ const a=k*Math.PI/3; ell(cx+Math.cos(a)*h*.18,cy+Math.sin(a)*h*.18,h*.11,h*.11,'#f6d880'); } ell(cx,cy,h*.1,h*.1,'#ffffff'); } }
function ameias(x0,x1,y,c){ ctx.fillStyle=c; for(let x=x0;x<x1-10;x+=34){ ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-14); ctx.lineTo(x+8,y-14); ctx.lineTo(x+8,y-24); ctx.lineTo(x+18,y-24); ctx.lineTo(x+18,y-14); ctx.lineTo(x+26,y-14); ctx.lineTo(x+26,y); ctx.closePath(); ctx.fill(); } }
function palacio(x,y,s,noite){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,6,380,.25);
  const pa='#ecd2a2', pb='#c8a876';
  for(const sx of [-1,1]){ ctx.fillStyle=vgrad(-330,0,[[0,pa],[1,pb]]); ctx.fillRect(sx*250-70,-330,140,330); ameias(sx*250-70,sx*250+70,-330,pa); faixaAzul(sx*250-70,sx*250+70,-250,30); ctx.fillStyle=noite?'#ffd27a':'#6a4a32'; rr(sx*250-16,-300,32,44,14); ctx.fill(); if(noite) glow(sx*250,-280,60,'#ffc070',.45); }
  ctx.fillStyle=vgrad(-260,0,[[0,pa],[1,pb]]); ctx.fillRect(-190,-260,380,260); ameias(-190,190,-260,pa); faixaAzul(-190,190,-200,34);
  for(const wx of [-130,-80,80,130]){ ctx.fillStyle=noite?'#ffd27a':'#6a4a32'; rr(wx-12,-150,24,40,12); ctx.fill(); if(noite) glow(wx,-130,50,'#ffc070',.4); }
  // portão azul em arco, com borda dourada
  ctx.fillStyle=vgrad(-170,0,[[0,AZUL],[1,AZUL2]]); ctx.beginPath(); ctx.moveTo(-70,0); ctx.lineTo(-70,-110); ctx.arc(0,-110,70,Math.PI,0); ctx.lineTo(70,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle=OURO; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-64,0); ctx.lineTo(-64,-110); ctx.arc(0,-110,64,Math.PI,0); ctx.lineTo(64,0); ctx.stroke();
  ctx.fillStyle=noite?'#ffcf80':'#5a3a22'; ctx.beginPath(); ctx.moveTo(-42,0); ctx.lineTo(-42,-96); ctx.arc(0,-96,42,Math.PI,0); ctx.lineTo(42,0); ctx.closePath(); ctx.fill(); if(noite) glow(0,-60,130,'#ffb860',.4);
  for(const lx of [-140,140]){ ctx.save(); ctx.translate(lx,-60); ctx.scale(.42,.42); leao(0,0,1,lx<0?1:-1,{dorme:.3}); ctx.restore(); }
  ctx.fillStyle='#d8bc8a'; ctx.fillRect(-210,-6,420,10); ctx.restore(); }
function zigurate(x,y,s,c){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(let i=0;i<5;i++){ const w=300-i*55; ctx.fillStyle=mix(c,'#ffffff',i*.05); ctx.fillRect(-w/2,-(i+1)*44,w,46); } ctx.fillStyle=mix(c,'#000000',.12); ctx.fillRect(-14,-220,28,220); ctx.restore(); }
function ceuBabilonia(k){ // k: 0 = fim de tarde, 1 = dia
  sky(mix('#e89a78','#7cc6ec',k),mix('#f6c69a','#cfeaf4',k),mix('#fbe0b4','#fbe7c4',k)); }
function fundoBabilonia(k,noite){ layer(0,()=>{ if(noite){ nightSky(noite); lua(330,-300,26); } else { ceuBabilonia(k); sunDisk2(k<.5? -360 : 380, k<.5? -170 : -260, k<.5? 40 : 34); } for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-280+(i%2)*40,.9,noite? '#5a6090' : mix('#f8d8c8','#ffffff',k),noite? '#3a4070' : mix('#e0b8a8','#dfe6ee',k),noite? .5 : .85); });
  layer(.2,()=>{ zigurate(-420,-20,.9,noite? '#5a5070' : mix('#d0a080','#d8c4a0',k)); ridge(-20,40,.004,2,noite? '#4a4868' : mix('#d8b090','#d8d0a8',k),noite? '#3a3858' : mix('#e0c0a0','#e0d8b8',k),3000); });
  layer(.5,()=>{ ctx.fillStyle=noite? '#6a6080' : mix('#d8b890','#e0cca8',k); ctx.fillRect(-1800,-70,3600,80); ameias(-1800,1800,-70,noite? '#6a6080' : mix('#d8b890','#e0cca8',k)); ctx.save(); ctx.globalAlpha=.8; faixaAzul(-1800,1800,-46,16); ctx.restore(); for(const px of [-640,-380,420,700]) palmeira(px,10,.75); }); }
function lua(x,y,r){ glow(x,y,r*5,'#e8ecff',.35); ell(x,y,r,r,'#f6f2dc'); ell(x+r*.35,y-r*.2,r*.85,r*.85,'#28305e'); }
function pergaminho(x,y,s,aberto,selo){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); if(aberto){ ctx.fillStyle='#fbf0d4'; ctx.fillRect(-40,-28,80,56); ell(-40,0,7,30,'#e8d4a8'); ell(40,0,7,30,'#e8d4a8');
    ctx.strokeStyle='rgba(90,60,30,.5)'; ctx.lineWidth=2; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(-28,-16+i*9); for(let xx=-28;xx<26;xx+=6) ctx.lineTo(xx,-16+i*9+Math.sin(xx*.6+i)*1.5); ctx.stroke(); }
    if(selo>0){ ctx.save(); ctx.globalAlpha=Math.min(1,selo); ell(20,18,9*(1+(1-Math.min(1,selo))*.6),9*(1+(1-Math.min(1,selo))*.6),'#c0403a'); ell(20,18,4,4,'#e87a6a'); ctx.restore(); } }
  else { ctx.fillStyle='#fbf0d4'; ctx.fillRect(-8,-22,16,44); ell(0,-22,9,4,'#e8d4a8'); ell(0,22,9,4,'#e8d4a8'); ctx.strokeStyle='#c0403a'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-8,0); ctx.lineTo(8,0); ctx.stroke(); } ctx.restore(); }
// sala do trono: parede de tijolos, faixa azul, colunas, tapete
function salaTrono(){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#e8d0a4'],[1,'#c8a878']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-560,0,[[0,'#ead2a6'],[1,'#d4b486']]); ctx.fillRect(-2000,-700,4000,700);
    ctx.strokeStyle='rgba(150,110,70,.18)'; ctx.lineWidth=2; for(let yy=-680;yy<0;yy+=26){ ctx.beginPath(); ctx.moveTo(-2000,yy); ctx.lineTo(2000,yy); ctx.stroke(); }
    faixaAzul(-2000,2000,-300,40); faixaAzul(-2000,2000,-560,24);
    for(const cx of [-560,-300,300,560]){ ctx.fillStyle=vgrad(-520,0,[[0,'#f4e2c0'],[1,'#d8bc8e']]); ctx.fillRect(cx-26,-520,52,520); ctx.fillStyle='#c8a070'; ctx.fillRect(cx-36,-540,72,22); ctx.fillRect(cx-34,-14,68,14); ell(cx-10,-260,6,240,'rgba(255,255,255,.22)'); }
    for(const bx of [-430,430]){ ctx.fillStyle='#b84a48'; ctx.beginPath(); ctx.moveTo(bx-34,-500); ctx.lineTo(bx+34,-500); ctx.lineTo(bx+34,-370); ctx.lineTo(bx,-350); ctx.lineTo(bx-34,-370); ctx.closePath(); ctx.fill(); ell(bx,-440,13,13,OURO); }
    ctx.fillStyle=vgrad(0,300,[[0,'#c8a878'],[1,'#a8865a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.fillStyle='#b8423e'; ctx.beginPath(); ctx.moveTo(-90,-2); ctx.lineTo(90,-2); ctx.lineTo(180,300); ctx.lineTo(-180,300); ctx.closePath(); ctx.fill(); ctx.strokeStyle=OURO; ctx.lineWidth=4; ctx.stroke(); }); }
function trono(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,110,.3);
  ctx.fillStyle='#c8a070'; rr(-100,-26,200,26,6); ctx.fill(); ctx.fillStyle='#d8b484'; rr(-80,-44,160,20,6); ctx.fill();
  ctx.fillStyle=vgrad(-200,-40,[[0,'#f2c24a'],[1,'#c89020']]); rr(-46,-200,92,160,26); ctx.fill(); ctx.fillStyle='#b8423e'; rr(-34,-184,68,128,18); ctx.fill(); ell(0,-206,12,12,'#f2c24a'); ell(0,-206,5,5,'#e85d6c');
  ctx.fillStyle='#e0b040'; rr(-56,-92,18,52,6); ctx.fill(); rr(38,-92,18,52,6); ctx.fill(); ctx.restore(); }
// a casa de Daniel: quarto com a janela aberta
function janelaCena(x,y,w,h,hora,aberta){ ctx.save(); // hora: 0 manhã .. 1 tarde
  ctx.beginPath(); rr(x-w/2,y-h/2,w,h,Math.min(w,h)*.5>40? 40 : 12); ctx.save(); ctx.clip();
  const top=hora<.5? mix('#ffc8a8','#7cc6ec',hora*2) : mix('#7cc6ec','#f4a070',(hora-.5)*2), bot=hora<.5? mix('#fff0d0','#d8f0f8',hora*2) : mix('#d8f0f8','#ffe0b0',(hora-.5)*2);
  ctx.fillStyle=vgrad(y-h/2,y+h/2,[[0,top],[1,bot]]); ctx.fillRect(x-w/2,y-h/2,w,h);
  const sx=x-w*.42+hora*w*.84, sy=y+h*.1-Math.sin(hora*Math.PI)*h*.4; glow(sx,sy,w*.4,'#fff4cc',.6); ell(sx,sy,w*.09,w*.09,'#fff4d0');
  ctx.fillStyle='rgba(200,170,130,.55)'; for(const [bx,bw,bh] of [[-.4,.2,.22],[-.18,.16,.3],[.02,.22,.18],[.26,.18,.26]]) ctx.fillRect(x+bx*w,y+h/2-bh*h,bw*w,bh*h);
  ctx.restore(); ctx.restore();
  ctx.strokeStyle='#8a6a44'; ctx.lineWidth=10; rr(x-w/2,y-h/2,w,h,Math.min(w,h)*.5>40? 40 : 12); ctx.stroke(); ctx.fillStyle='#9a7a52'; rr(x-w/2-16,y+h/2-4,w+32,16,5); ctx.fill();
  const ab=aberta==null?1:aberta; // venezianas abertas para os lados
  for(const d of [-1,1]){ ctx.save(); ctx.translate(x+d*w/2,y); ctx.scale(Math.max(.05,lerp(1,.32,ab))*-d,1); ctx.fillStyle=vgrad(-h/2,h/2,[[0,'#b8844e'],[1,'#8a5a30']]); rr(0,-h/2,w/2,h,6); ctx.fill(); ctx.strokeStyle='rgba(60,36,16,.4)'; ctx.lineWidth=3; for(let k=1;k<6;k++){ ctx.beginPath(); ctx.moveTo(6,-h/2+k*h/6); ctx.lineTo(w/2-6,-h/2+k*h/6); ctx.stroke(); } ctx.restore(); } }
function quartoDaniel(){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#ecd8b2'],[1,'#ccb084']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-500,0,[[0,'#f0dcb6'],[1,'#d8bc8e']]); ctx.fillRect(-2000,-700,4000,700); ctx.fillStyle=vgrad(0,300,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.fillStyle='#a07a50'; ctx.fillRect(-2000,-8,4000,10); ctx.fillStyle='#7aa0c8'; rr(-150,-4,300,20,8); ctx.fill(); }); }
// a cova: um morro de pedra com a entrada; a pedra grande rola para fechar
function morroCova(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,300,.25);
  ctx.fillStyle=vgrad(-300,0,[[0,'#b8a088'],[1,'#8a7258']]); ctx.beginPath(); ctx.moveTo(-320,0); ctx.quadraticCurveTo(-300,-230,-120,-280); ctx.quadraticCurveTo(40,-320,180,-250); ctx.quadraticCurveTo(310,-180,320,0); ctx.closePath(); ctx.fill();
  for(const [rx,ry,rw] of [[-200,-120,40],[-120,-220,30],[140,-200,36],[230,-90,44],[60,-270,26]]) shade(rx,ry,rw,rw*.6,'#c8b49c','#9a846a');
  ell(-260,-6,40,14,'#7aa858'); ell(270,-6,46,16,'#6a9a48'); ctx.restore(); }
function entradaCova(x,y,s,luz){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#3a2c24'; ctx.beginPath(); ctx.moveTo(-80,0); ctx.lineTo(-80,-90); ctx.arc(0,-90,80,Math.PI,0); ctx.lineTo(80,0); ctx.closePath(); ctx.fill();
  if(luz) glow(0,-70,120,'#fff0c0',luz); ctx.strokeStyle='#6a5444'; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(-80,0); ctx.lineTo(-80,-90); ctx.arc(0,-90,80,Math.PI,0); ctx.lineTo(80,0); ctx.stroke(); ctx.restore(); }
function pedra(x,y,r,rot){ ctx.save(); ctx.translate(x,y-r); ctx.rotate(rot||0); softShadow(0,r,r*1.1,.3); shade(0,0,r,r*.96,'#b4a494','#7a6a5a'); ell(-r*.3,-r*.35,r*.3,r*.18,'rgba(255,255,255,.25)',-.5); ell(r*.25,r*.2,r*.16,r*.12,'rgba(60,40,30,.25)'); ell(-r*.2,r*.4,r*.1,r*.08,'rgba(60,40,30,.25)'); ctx.restore(); }
function covaDentro(luz){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#5a463a'],[1,'#3a2c24']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-560,0,[[0,'#7a6252'],[1,'#5a463a']]); ctx.beginPath(); ctx.moveTo(-2000,0); ctx.lineTo(-2000,-800); ctx.lineTo(2000,-800); ctx.lineTo(2000,0); ctx.closePath(); ctx.fill();
    for(let i=0;i<22;i++){ const rx=-1100+((i*271)%2200), ry=-80-((i*137)%460); shade(rx,ry,50+(i%4)*14,30+(i%3)*8,'#8a7262','#6a5444'); }
    ctx.fillStyle=vgrad(0,300,[[0,'#9a8268'],[1,'#7a6450']]); ctx.fillRect(-2000,0,4000,800); for(let i=0;i<30;i++) ell(-1000+((i*173)%2000),12+((i*37)%70),6+(i%3)*3,3,'rgba(60,40,30,.25)');
    if(luz>0){ ctx.save(); ctx.globalCompositeOperation='lighter'; glow(0,-200,700,'#ffe8b0',.28*luz); ctx.restore(); } }); }
// fala de anúncio para o reino (o rei feliz)
function estrelinhas(x,y,R){ brilhos(x,y,R,6,1); }
SC.palacio = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd0a0'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-190,zc(1.05,300)],[0,-170,zc(1.15,280)],t/9); else setCam([-40,-200,zc(1.05,420)],[0,-175,zc(1.25,380)],t/9);
  fundoBabilonia(.25);
  layer(1,()=>{ ground('#e0c89a','#b89a6a'); palacio(0,-4,.82,.35); palmeira(-390,6,1); palmeira(400,8,.9);
    person('dario',-60,8,{pose:'stand',dir:1}); person('daniel',70,10,{pose:'hold',dir:-1}); pergaminho(70-30,10-80,.55,false); }); };
SC.trono = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, tx=ep? 0 : (TALK==='dario'? -40 : 10);
  cam.x=lerp(cam.x,tx,.04); cam.y=lerp(cam.y,-160,.04); cam.z=lerp(cam.z,zc(TALK? 1.5 : 1.35,190),.04); salaTrono();
  layer(1,()=>{ trono(-80,0,1); person('dario',-80,-44,{pose: TALK==='dario'? 'point' : 'sit',dir:1});
    person('daniel',95,4,{pose:'stand',dir:-1}); pergaminho(95-26,4-30,.5,false); if(TALK==='dario') brilhos(95,-150,50,5); }); };
SC.inveja = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; const ep=W<700; if(ep) setCam([0,-130,zc(1.2,210)],[0,-130,zc(1.25,205)],t/8); else setCam([-60,-160,zc(1.3,320)],[0,-155,zc(1.45,300)],t/8); salaTrono();
  layer(1,()=>{ if(ep) ctx.scale(.78,.78); // celular em pé: todos mais juntinhos, para caber
    // Daniel trabalhando na mesa, com os pergaminhos
    ctx.fillStyle='#9a6a3a'; rr(70,-62,190,14,5); ctx.fill(); ctx.fillStyle='#7a5230'; ctx.fillRect(84,-50,12,50); ctx.fillRect(236,-50,12,50);
    pergaminho(200,-78,.6,true); pergaminho(250,-78,.5,false); pergaminho(232,-80,.5,false);
    person('daniel',130,4,{pose:'hold',dir:1}); pergaminho(160,-74,.4,true);
    // conselheiros espiando atrás da coluna
    const k=ss(0,1.2,t); person('cons1',-190+(1-k)*-60,0,{pose:'stand',dir:1}); person('cons2',-250+(1-k)*-60,4,{pose:'point',dir:1});
    const q=clamp((t-1)*2,0,1)*clamp((5.2-t)*2,0,1); interrog(-180,-150+Math.sin(G*3)*4,1,q); interrog(-250,-140+Math.sin(G*3+1)*4,.8,q);
    if(t>5){ const a=clamp((t-5)*2,0,1); ctx.save(); ctx.globalAlpha=a; ell(140,-150,22,22,'#62BD45'); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(130,-150); ctx.lineTo(137,-142); ctx.lineTo(151,-160); ctx.stroke(); ctx.restore(); brilhos(140,-150,40,4); } }); };
SC.cochicho = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; setCam([0,-165,zc(1.4,170)],[0,-170,zc(1.55,160)],t/8); salaTrono();
  layer(1,()=>{ person('cons2',-55,4,{pose:'stand',dir:1}); person('cons1',45,0,{pose: TALK==='cons1'? 'open' : 'stand',dir:-1});
    const a=ss(.6,1.6,t), [bx,by]=deitado()? [170,-120] : [80,-240]; balao(bx,by,62,a,danielNaJanela,deitado()? [95,-110] : [50,-165]); }); };
SC.pedido = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; cam.x=lerp(cam.x,ep? 0 : 20,.04); cam.y=lerp(cam.y,-160,.04); cam.z=lerp(cam.z,zc(1.35,230),.04); salaTrono();
  layer(1,()=>{ trono(-110,0,1); person('dario',-110,-44,{pose:'sit',dir:1}); person('cons1',60,0,{pose: TALK==='cons1'? 'open' : 'kneel',dir:-1}); person('cons2',150,4,{pose:'kneel',dir:-1}); }); };
SC.lei = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; setCam([0,-130,zc(1.5,170)],[0,-120,zc(1.75,150)],t/8); salaTrono();
  layer(1,()=>{ person('cons1',-140,0,{pose:'stand',dir:1}); person('cons2',150,4,{pose:'stand',dir:-1}); person('dario',-30,0,{pose:'hold',dir:1});
    ctx.fillStyle='#9a6a3a'; rr(-10,-60,150,14,5); ctx.fill(); ctx.fillStyle='#7a5230'; ctx.fillRect(4,-48,12,48); ctx.fillRect(116,-48,12,48);
    pergaminho(66,-92,1,true,ss(3,3.6,t)*1); if(t>3.6) brilhos(86,-74,26,3); }); };
SC.janela = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700; const v8=SCRIPT[P.idx] && SCRIPT[P.idx].talk==='daniel';
  if(ep) setCam([40,-170,zc(1.2,210)],[40,-170,zc(1.3,200)],t/8); else setCam([0,-175,zc(1.25,300)],[20,-170,zc(1.45,250)],t/8); quartoDaniel();
  const hora= v8? .9 : clamp(t/Math.max(6,SCRIPT[P.idx].dur-1),0,1)*.9+.05;
  const jx=ep? 95 : 120, jw=ep? 150 : 180; layer(1,()=>{ janelaCena(jx,-135,jw,150,hora,1); /* a janela já ficava aberta, para o lado de Jerusalém (Daniel 6:10) */
    godRays(150,-320,460,.16+.06*Math.sin(G),G,'#fff0c0');
    const ora=v8 || t>2.2; person('daniel',ep? -50 : -20,2,{pose: ora? 'pray' : 'walk',dir:1});
    if(v8) coracoes(10,-150,3); else if(ora) brilhos(0,-120,40,3);
    // as três orações do dia: três solzinhos que acendem
    for(let i=0;i<3;i++){ const on= v8 || hora>i*.4+.04; ell(70+i*50,40,11,11,on? '#ffd860' : 'rgba(255,255,255,.4)'); if(on) glow(70+i*50,40,24,'#fff4cc',.5); } }); };
SC.contam = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; const ep=W<700; if(ep) setCam([-10,-165,zc(1.25,240)],[-10,-165,zc(1.3,235)],t/8); else setCam([0,-165,zc(1.3,320)],[-20,-160,zc(1.45,280)],t/8); salaTrono();
  const triste=t>4;
  layer(1,()=>{ trono(-150,0,1); person('dario',-150,-44,{pose:'sit',dir:1,sad:triste}); person('cons1',60,0,{pose:'point',dir:-1}); person('cons2',150,4,{pose:'open',dir:-1});
    const a=ss(.5,1.3,t)*clamp((4.4-t)*2,0,1), [bx,by]=deitado()? [-20,-130] : [40,-250]; balao(bx,by,56,a,danielNaJanela,deitado()? [30,-100] : [60,-180]);
    if(triste){ const k=clamp((t-4)*1.5,0,1); ctx.save(); ctx.globalAlpha=k; ell(-150+18,-190,5,7,'#8fc8f0'); ctx.restore(); } }); };
SC.cova_entrada = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.6; const ep=W<700, tx=ep? 20 : (TALK==='dario'? -20 : 40);
  cam.x=lerp(cam.x,tx,.04); cam.y=lerp(cam.y,-160,.04); cam.z=lerp(cam.z,zc(1.35,220),.04); fundoBabilonia(.15);
  layer(1,()=>{ ground('#d8c090','#a8906a'); morroCova(140,0,1); entradaCova(140,0,1); pedra(300,0,88,0);
    leao(110,-6,.42,1,{dorme:.2,boceja:true}); leao(185,-10,.38,-1,{dorme:.2,boceja:true,ph:2});
    person('daniel',70,6,{pose:'stand',dir:-1}); person('dario',-110,4,{pose: TALK==='dario'? 'open' : 'stand',dir:1,sad:!TALK}); }); };
SC.cova_pedra = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffc8a0'; LIGHT.rimA=.55; const ep=W<700; if(ep) setCam([80,-160,zc(1.25,240)],[80,-160,zc(1.25,240)],t/8); else setCam([60,-170,zc(1.3,320)],[90,-165,zc(1.35,300)],t/8); fundoBabilonia(.05);
  const k=ease(ss(1.2,5.2,t));
  layer(1,()=>{ ground('#d0b888','#a08868'); morroCova(140,0,1); entradaCova(140,0,1,.12+.1*Math.sin(G*2));
    leao(105,-6,.4,1,{dorme:.4,boceja:true}); person('daniel',160,-4,{pose:'pray',dir:-1,s:.82}); leao(205,-8,.36,-1,{dorme:.4,boceja:true,ph:1.5});
    pedra(lerp(330,140,k),0,90,-k*2.2); person('dario',-150,4,{pose:'stand',dir:1,sad:true}); if(k>=1) brilhos(140,-100,90,3); }); };
SC.rei_noite = t=>{ LIGHT.dx=1; LIGHT.rim='#c8d0ff'; LIGHT.rimA=.4; setCam([0,-150,zc(1.3,190)],[0,-150,zc(1.5,170)],t/8);
  layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#4a4a6a'],[1,'#2e2e48']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-500,0,[[0,'#5a5478'],[1,'#3e3a58']]); ctx.fillRect(-2000,-700,4000,700); ctx.fillStyle='#4a3e50'; ctx.fillRect(-2000,0,4000,800);
    ctx.save(); ctx.beginPath(); rr(80,-330,170,150,30); ctx.clip(); ctx.fillStyle=vgrad(-330,-180,[[0,'#101838'],[1,'#2a3466']]); ctx.fillRect(80,-330,170,150); for(let i=0;i<14;i++) ell(90+((i*53)%160),-320+((i*37)%120),1.4,1.4,'#fff8dc'); lua(200,-290,20); ctx.restore();
    ctx.strokeStyle='#6a5a7a'; ctx.lineWidth=8; rr(80,-330,170,150,30); ctx.stroke();
    // cama
    ctx.fillStyle='#7a5a8a'; rr(-280,-60,230,60,10); ctx.fill(); ctx.fillStyle='#e8e0f0'; rr(-270,-76,70,26,12); ctx.fill(); ctx.fillStyle='#8a6a9a'; rr(-290,-110,20,110,6); ctx.fill();
    // mesa com a comida que ele nem tocou
    ctx.fillStyle='#6a4a3a'; rr(60,-56,130,12,4); ctx.fill(); ctx.fillRect(74,-46,10,46); ctx.fillRect(166,-46,10,46); ell(125,-60,40,8,'#d8d0c8'); ell(110,-68,11,9,'#e84a5a'); ell(130,-70,10,9,'#8aba4a'); ell(146,-66,13,7,'#d8a060');
    glow(-20,-200,160,'#ffc070',.25+.05*Math.sin(G*6)); ctx.fillStyle='#8a6a3a'; rr(-30,-150,20,10,3); ctx.fill(); ell(-20,-158,4,7,'#ffb030');
    person('dario',-150,0,{pose:'sit',dir:1,sad:true}); const a=ss(1,2,t); const [bx,by]=deitado()? [-40,-140] : [-60,-250]; balao(bx,by,46,a*.95,()=>{ ctx.fillStyle='#5a463a'; ctx.fillRect(-90,-70,180,140); glow(0,-10,70,'#fff4c0',.45); leao(-46,40,.35,1,{dorme:1}); person('daniel',10,40,{pose:'pray',dir:1,s:.6}); },deitado()? [-110,-110] : [-110,-190]); }); };
SC.amanhecer = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6c0'; LIGHT.rimA=.6; const ep=W<700, chega=SCRIPT[P.idx] && SCRIPT[P.idx].talk==='dario';
  const rx= chega? 0 : lerp(-420,0,ss(0,4.2,t)); cam.x=lerp(cam.x,ep? 60 : 70,.05); cam.y=lerp(cam.y,-165,.05); cam.z=lerp(cam.z,zc(1.3,260),.05);
  layer(0,()=>{ sky('#f0a8a0','#fbd0a8','#fff0c8'); glow(-380,-60,260,'#fff0c0',.6); ell(-380,-60,46,46,'#fff4d0'); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-260+(i%2)*40,.9,'#fff0f0','#f0c8c0',.85); });
  layer(.2,()=>{ zigurate(-520,-20,.9,'#d8a890'); ridge(-20,40,.004,2,'#e0b0a0','#e8c4b0',3000); });
  layer(1,()=>{ ground('#e0c898','#b89870'); morroCova(240,0,1); entradaCova(240,0,1); pedra(240,0,90,0);
    person('dario',rx+60,4,{pose: chega? 'open' : (t<4.2? 'walk' : 'stand'),dir:1}); if(!chega && t<4.2){ for(let i=0;i<3;i++){ ell(rx+20-i*18,0,6+i*2,3,'rgba(200,170,130,.5)'); } } }); };
SC.cova_dentro = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.8; const ep=W<700; if(ep) setCam([0,-165,zc(1.2,240)],[0,-165,zc(1.25,235)],t/8); else setCam([0,-170,zc(1.25,330)],[0,-165,zc(1.4,300)],t/8);
  covaDentro(1);
  layer(1,()=>{ godRays(0,-620,700,.22,G,'#fff0c0'); angel(-120,-20,1.05,'open');
    const LZ=ep? [[-175,4,.6],[185,6,.6],[-95,46,.55],[110,50,.55]] : [[-260,6,.7],[250,8,.72],[-170,40,.62],[160,44,.6]];
    LZ.forEach(([x,y,s2],i)=>leao(x,y,s2,x<0? 1 : -1,{dorme:1,ph:i*1.3}));
    person('daniel',40,10,{pose: TALK==='daniel'? 'open' : 'stand',dir:-1}); brilhos(-40,-140,120,6); }); };
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; setCam([0,-170,zc(1.15,240)],[0,-170,zc(1.4,200)],t/9); fundoBabilonia(1);
  layer(1,()=>{ ground('#e4cc98','#bca070'); morroCova(330,0,.8); entradaCova(330,0,.8); pedra(480,0,70,0); leao(300,-4,.4,1,{dorme:1}); leao(360,-6,.36,-1,{dorme:1,ph:1});
    person('daniel',-60,4,{pose:'armsup',dir:1}); person('dario',70,2,{pose:'armsup',dir:-1,ph:1}); coracoes(5,-170,3); estrelinhas(0,-120,140); }); };
//@@ROTEIRO
const CH=[ 'Daniel, o ajudante do rei', 'A lei do rei', 'Na cova dos leões', 'Deus fechou a boca dos leões' ];
const N=(t)=>({who:'Narrador',text:t}), DAN=t=>({who:'Daniel',text:t,talk:'daniel'}), REI=t=>({who:'Rei Dario',text:t,talk:'dario'}), CON=t=>({who:'Conselheiros',text:t,talk:'cons1'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'palacio', ...N('Daniel morava na cidade da Babilônia. Ele amava a Deus e trabalhava para o rei Dario, rei dos medos e persas. (Daniel 5:31; 6:1-2)')},
  {sc:'trono', ...REI('Daniel é honesto e trabalha muito bem. Vou colocá-lo para cuidar de todo o meu reino! (Daniel 6:3)')},
  {sc:'inveja', ...N('Mas alguns conselheiros ficaram com inveja e começaram a procurar um erro em Daniel. Não acharam nenhum! (Daniel 6:4)')},
  {sc:'cochicho', ...CON('Já sabemos: Daniel ora ao Deus dele todos os dias. Vamos usar isso! (Daniel 6:5)')},
  {card:1},
  {sc:'pedido', ...CON('Ó rei, faça uma lei: durante trinta dias, ninguém pode orar a nenhum deus, só pedir coisas ao rei! (Daniel 6:7)')},
  {sc:'lei', ...N('O rei não percebeu a armadilha e assinou a lei. (Daniel 6:9)')},
  {sc:'janela', ...N('Daniel soube da lei e foi para o seu quarto, onde a janela ficava aberta para Jerusalém. E fez o que fazia sempre: ajoelhou e orou a Deus, três vezes por dia. (Daniel 6:10)')},
  {sc:'janela', ...DAN('Obrigado, meu Deus, por cuidar de mim. Eu confio no Senhor!')},
  {card:2},
  {sc:'contam', ...N('Os conselheiros viram Daniel orando e correram contar ao rei. O rei ficou muito triste, porque gostava de Daniel. (Daniel 6:11-14)')},
  {sc:'cova_entrada', ...REI('Daniel, o seu Deus, a quem você serve sempre, vai livrar você! (Daniel 6:16)')},
  {sc:'cova_pedra', ...N('Daniel foi colocado na cova dos leões, e uma pedra grande fechou a entrada. (Daniel 6:16-17)')},
  {sc:'rei_noite', ...N('Naquela noite, o rei não conseguiu comer nem dormir, pensando em Daniel. (Daniel 6:18)')},
  {card:3},
  {sc:'amanhecer', ...N('Bem cedinho, o rei correu até a cova e chamou: (Daniel 6:19-20)')},
  {sc:'amanhecer', ...REI('Daniel! O seu Deus conseguiu livrar você dos leões?')},
  {sc:'cova_dentro', ...DAN('Bom dia, ó rei! O meu Deus enviou o seu anjo e fechou a boca dos leões. Eles não me fizeram mal nenhum! (Daniel 6:21-22)')},
  {summary:true, sc:'festa', ...N('O rei ficou muito feliz, tirou Daniel da cova e disse para todo o reino: o Deus de Daniel é o Deus vivo! (Daniel 6:23-26)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], palacio:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], trono:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  inveja:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], cochicho:[[57,60,64],[52,55,59],[53,57,60],[55,59,62]], pedido:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], lei:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],
  janela:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]], contam:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], cova_entrada:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]],
  cova_pedra:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], rei_noite:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], amanhecer:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  cova_dentro:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: A Cova dos Leões (3 fases, cada uma de um jeito) =================
   Fase 1 · A janela de Daniel: o sol passa pelo céu (manhã, meio-dia, tardinha). Quando ele chega, a criança toca na
            janela (sempre aberta para Jerusalém), e Daniel ajoelha para orar. O sol espera a criança: não tem pressa.
   Fase 2 · Boca fechada: arraste a luz do anjo até cada um dos 5 leões que bocejam; ele fecha a boca e deita quietinho.
   Fase 3 · A história em ordem: arraste os 4 quadrinhos misturados para os lugares do 1 ao 4.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · A janela de Daniel', voice:['r1','Agora é a sua vez! Fase um: quando o sol chegar, toque na janela, para Daniel orar.'] },
  { name:'Fase 2 · Boca fechada', voice:['r2','Fase dois: os leões estão bocejando! Arraste a luz do anjo até cada leão, para fechar a boca dele!'] },
  { name:'Fase 3 · A história em ordem', voice:['r3','Fase três: coloque os quadrinhos da história em ordem, do um ao quatro!'] },
];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const PARADAS=[.14,.5,.86];
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2,
    sol:.02, parada:0, estado:'anda', espera:(REC_DUR.r1||5)+.4, aberta:1, oraT:0, n1:0, toqueJanela:0,
    leoes:[], luz:{x:0,y:0}, n2:0, drag:null,
    pecas:[], n3:0 });
  cam.x=0; cam.y=-150; cam.z=1;
  if(n===2){ GS.leoes=[0,1,2,3,4].map(i=>({i,ok:false,d:0,ph:i*1.3,wob:0})); luzEmCasa(); }
  if(n===3){ const h=[0,1,2,3].sort(()=>Math.random()-.5); if(h.every((v,i)=>v===i)) h.reverse(); GS.pecas=[0,1,2,3].map(i=>({i,home:h[i],ok:false,x:0,y:0,wob:0,sc:0})); pecasEmCasa(); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🙏 '+g.n1+' / 3') : (n===2? ('🦁 '+g.n2+' / 5') : ('🖼️ '+g.n3+' / 4')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }

/* ----- fase 1: a janela e o sol ----- */
function janelaRect(){ if(deitado()){ const h=H*.34; return { x:W/2, y:H*.7, w:h*1.15, h }; } const ep=W<700, w=ep? Math.min(W*.56,210) : Math.min(W*.24,280), h=ep? w*.95 : w*.85; return { x:W/2, y: ep? H*.6 : H*.64, w, h }; }
function muroY(){ const J=janelaRect(); return J.y-J.h/2-(deitado()? 30 : 56)*U(); }
function solPos(u){ const hz=muroY(), base=hz-38*U(), alto=H*.14; return [lerp(W*.1,W*.9,u), base-Math.sin(u*Math.PI)*(base-alto)]; }
function horaCeu(u){ return u<.5? [mix('#ffc8b0','#7cc6ec',u*2),mix('#fff0d8','#d8f0f8',u*2)] : [mix('#7cc6ec','#f4a070',(u-.5)*2),mix('#d8f0f8','#ffe0b0',(u-.5)*2)]; }
/* ----- fase 2: os leões na cova ----- */
function leaoPos(i){ const ep=W<700; if(ep){ const P=[[.24,.47],[.76,.47],[.5,.58],[.24,.69],[.76,.69]][i]; return [P[0]*W,P[1]*H]; }
  const P=(deitado()? [[.29,.54],[.5,.52],[.71,.54],[.39,.82],[.61,.82]] : [[.27,.44],[.5,.4],[.73,.44],[.38,.68],[.62,.68]])[i]; return [P[0]*W,P[1]*H]; }
const SL=()=>(W<700? .62 : .78)*U();
function alvoLeao(i){ const [x,y]=leaoPos(i), s=SL(), d=i%2? -1 : 1; return [x+d*40*s, y-50*s]; }
function luzCasa(){ return W<700? [W*.66,H*.2] : [W*.12,H*.62]; }
function anjoPos(){ return W<700? [W*.42,H*.33] : [W*.12,H*.9]; }
function luzEmCasa(){ const [x,y]=luzCasa(); GS.luz.x=x; GS.luz.y=y; }
const RL=()=>34*U();
/* ----- fase 3: os quadrinhos ----- */
function quadLayout(){ if(W<700){ const P=Math.min(W*.4,H*.2), g=12; return {P, slot:[0,1,2,3].map(i=>[W/2+(i%2? 1 : -1)*(P/2+g/2), H*.2+(i>>1)*(P+g+10)]), home:[[.27,.66],[.73,.66],[.27,.86],[.73,.86]].map(([a,b])=>[a*W,b*H]), hs:Math.min(.78,(H*.18)/P)}; }
  const dt=deitado(), P=Math.min(W*.19,H*(dt? .27 : .3)), g=Math.min(28,W*.02); return {P, slot:[0,1,2,3].map(i=>[W/2+(i-1.5)*(P+g), H*(dt? .47 : .34)]), home:[0,1,2,3].map(i=>[W/2+(i-1.5)*(P+g), H*(dt? .83 : .76)]), hs:Math.min(.86,(H*(dt? .27 : .3))/P)}; }
function pecasEmCasa(){ const L=quadLayout(); for(const p of GS.pecas){ if(p.ok){ [p.x,p.y]=L.slot[p.i]; p.sc=1; } else { [p.x,p.y]=L.home[p.home]; p.sc=L.hs; } } }
// os 4 quadrinhos da história, desenhados num quadro de 200x200 (centro 0,0)
function quadrinho(i){ const sv=LIGHT.dx; LIGHT.dx=1;
  if(i===0){ ctx.fillStyle=vgrad(-100,100,[[0,'#f0dcb6'],[1,'#d8bc8e']]); ctx.fillRect(-100,-100,200,200); janelaCena(30,-30,110,100,.3,1); ctx.fillStyle='#b8946a'; ctx.fillRect(-100,62,200,40); person('daniel',-50,74,{pose:'pray',dir:1,s:.95}); }
  else if(i===1){ ctx.fillStyle=vgrad(-100,100,[[0,'#6a5444'],[1,'#4a3a30']]); ctx.fillRect(-100,-100,200,200); ctx.fillStyle='#8a725e'; ctx.fillRect(-100,62,200,40); leao(-48,70,.5,1,{boceja:true}); leao(55,76,.46,-1,{boceja:true,ph:1}); person('daniel',4,66,{pose:'stand',dir:1,s:.85}); }
  else if(i===2){ ctx.fillStyle=vgrad(-100,100,[[0,'#7a6252'],[1,'#5a463a']]); ctx.fillRect(-100,-100,200,200); glow(-30,-20,150,'#fff0c0',.5); ctx.fillStyle='#9a8268'; ctx.fillRect(-100,62,200,40); angel(-36,50,.72,'open'); leao(30,84,.46,-1,{dorme:1}); leao(-60,92,.42,1,{dorme:1,ph:1}); }
  else { ctx.fillStyle=vgrad(-100,60,[[0,'#8fd0f0'],[1,'#fbe7c4']]); ctx.fillRect(-100,-100,200,200); sunDisk2(60,-62,16); ctx.fillStyle='#e0c898'; ctx.fillRect(-100,62,200,40); entradaCova(78,72,.5); person('daniel',-20,74,{pose:'armsup',dir:1,s:.85}); person('dario',-68,76,{pose:'armsup',dir:1,s:.85}); brilhos(-40,-20,50,4); }
  LIGHT.dx=sv; }
function peca(i,x,y,P,sc,a){ const s=P*sc; ctx.save(); ctx.globalAlpha=a==null?1:a; ctx.translate(x,y); softShadow(0,s/2+4,s*.5,.25); rr(-s/2,-s/2,s,s,Math.max(6,s*.07)); ctx.save(); ctx.clip(); ctx.scale(s/200,s/200); quadrinho(i); ctx.restore();
  ctx.lineWidth=4; ctx.strokeStyle='rgba(255,253,246,.95)'; rr(-s/2,-s/2,s,s,Math.max(6,s*.07)); ctx.stroke(); ctx.restore(); }
function alvosJogo(){ const g=GS, u=U(); // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const J=janelaRect(); return { tap: g.estado==='espera'? [[J.x,J.y]] : [], r:Math.min(J.w,J.h)/2 }; }
  if(g.phase===2) return { drag: g.leoes.filter(l=>!l.ok).map(l=>[[g.luz.x,g.luz.y],alvoLeao(l.i)]), r:RL()*1.4 };
  const L=quadLayout(); return { drag:g.pecas.filter(p=>!p.ok).map(p=>[[p.x,p.y],L.slot[p.i]]), r:L.P*L.hs/2 }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ const J=janelaRect(); const dentro=Math.abs(w.sx-J.x)<J.w/2+14*u && Math.abs(w.sy-J.y)<J.h/2+14*u; if(!dentro) return;
    if(g.estado==='espera'){ g.estado='ora'; g.oraT=0; g.n1++; hud(); [74,79,83].forEach((m,i)=>pluck(m,.06,i*.1));
      if(g.n1===1) gsay('r12','Muito bem! Daniel orou de manhã.',true); else if(g.n1===2) gsay('r13','Ao meio-dia, Daniel orou de novo!',true); else gsay('r14','De tardinha, mais uma oração!',true); }
    else if(g.estado==='anda'){ g.toqueJanela=.4; pluck(60,.04); gsay('r5','O sol ainda está andando. Espere ele chegar!'); } return; }
  if(g.phase===2){ const d=Math.hypot(w.sx-g.luz.x,w.sy-g.luz.y); if(d<RL()*1.7){ g.drag={luz:true, ox:g.luz.x-w.sx, oy:g.luz.y-w.sy}; pluck(84,.04); } return; }
  const L=quadLayout(); let best=null; for(const p of g.pecas){ if(p.ok) continue; const h=L.P*p.sc/2+8; if(Math.abs(w.sx-p.x)<h && Math.abs(w.sy-p.y)<h) best=p; }
  if(best){ g.drag={p:best, ox:best.x-w.sx, oy:best.y-w.sy}; g.pecas=g.pecas.filter(q=>q!==best).concat([best]); pluck(72,.04); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag;
  if(d.luz){ GS.luz.x=w.sx+d.ox; GS.luz.y=w.sy+d.oy; } if(d.p){ d.p.x=w.sx+d.ox; d.p.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null; const u=U();
  if(d.luz){ let alvo=-1, bd=95*u; g.leoes.forEach((l,i)=>{ const [x,y]=alvoLeao(i); const dd=Math.hypot(g.luz.x-x,g.luz.y-y); if(dd<bd){ bd=dd; alvo=i; } });
    if(alvo<0) return; const l=g.leoes[alvo];
    if(l.ok){ l.wob=.4; g.badBy[1]+=.34; pluck(55,.06); gsay('r7','Esse leão já está de boca fechada. Leve a luz para outro leão!'); return; }
    l.ok=true; g.n2++; hud(); [79,76,72].forEach((m,i)=>pluck(m,.06,i*.14)); luzEmCasa();
    if(g.n2>=5) finishPhase(); else if(g.n2===2) gsay('o4','Muito bem!'); else if(g.n2===4) gsay('r15','Falta só um leão!'); }
  if(d.p){ const p=d.p, L=quadLayout(); let alvo=-1, bd=L.P*.6; for(let i=0;i<4;i++){ const [x,y]=L.slot[i]; const dd=Math.hypot(p.x-x,p.y-y); if(dd<bd){ bd=dd; alvo=i; } }
    if(alvo<0) return; if(g.pecas.some(q=>q.ok && q.i===alvo)) return;
    if(alvo===p.i){ p.ok=true; g.n3++; hud(); pluck(79,.07); pluck(84,.05,.1); if(g.n3>=4) finishPhase(); else if(g.n3===2) gsay('o4','Muito bem!'); }
    else { p.wob=.5; g.badBy[2]+=.34; pluck(52,.07); gsay('r8','Esse quadrinho é de outra parte da história. Tente de novo!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r10','Três orações! Daniel conversou com Deus o dia todo.',true); g.fimFala=Math.max(3.2,(REC_DUR.r10||3)+.8); }
  else if(g.phase===2){ gsay('r11','Todos os leões ficaram de boca fechada! Deus cuidou de Daniel.',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||2.5)+.8); }
  else gsay('r9','O Deus de Daniel é o Deus vivo!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W){ g.lw=W; g.drag=null; if(g.phase===2) luzEmCasa(); if(g.phase===3) pecasEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r9||3.5)+1.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_daniel_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ if(g.toqueJanela>0) g.toqueJanela-=dt;
    if(g.estado==='anda' && g.banner<1.2){ if(g.espera>0) g.espera-=dt; else { const alvo=PARADAS[g.parada]; g.sol=Math.min(alvo,g.sol+dt*.15); if(g.sol>=alvo){ g.estado='espera'; pluck(84,.05); pluck(88,.04,.12);
        if(g.parada===0) gsay('r4','Bom dia! O sol chegou. Toque na janela!',true); else if(g.parada===1) gsay('r16','Meio-dia! Toque na janela de novo.',true); else gsay('r17','De tardinha! Toque na janela mais uma vez.',true); } } }
    if(g.estado==='ora'){ g.oraT+=dt; g.aberta=Math.min(1,g.aberta+dt*2.5); if(g.oraT>3.2){ g.estado='fecha'; } }
    if(g.estado==='fecha'){ g.parada++; if(g.parada>=3){ g.estado='fim'; if(!g.finished) finishPhase(); } else { g.estado='anda'; g.espera=1.2; } } }
  if(g.phase===2){ for(const l of g.leoes){ if(l.ok) l.d=Math.min(1,l.d+dt*.9); if(l.wob>0) l.wob-=dt; }
    if(!g.drag){ const [x,y]=luzCasa(); g.luz.x=lerp(g.luz.x,x,.2); g.luz.y=lerp(g.luz.y,y,.2); } }
  if(g.phase===3){ const L=quadLayout(); for(const p of g.pecas){ if(p.wob>0) p.wob-=dt; const arr=g.drag && g.drag.p===p; const [hx,hy]=p.ok? L.slot[p.i] : L.home[p.home];
      if(!arr){ p.x=lerp(p.x,hx,.25); p.y=lerp(p.y,hy,.25); } p.sc=lerp(p.sc, p.ok? 1 : (arr? .92 : L.hs), .25); } }
}
function gameDraw(){ const g=GS, u=U(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const [c1,c2]=horaCeu(g.sol), J=janelaRect(), ep=W<700;
    ctx.fillStyle=vgrad(0,H*.6,[[0,c1],[1,c2]]); ctx.fillRect(0,0,W,H);
    const [sx,sy]=solPos(g.sol); glow(sx,sy,150*u,'#fff4cc',.6); ell(sx,sy,30*u,30*u,'#fff4d0'); if(g.estado==='espera') brilhos(sx,sy,46*u,4);
    for(let i=0;i<3;i++){ const [px,py]=solPos(PARADAS[i]); if(i>=g.parada) ell(px,py,7*u,7*u,'rgba(255,255,255,.55)'); }
    cloud(W*.3,H*.12,.8*u,'#ffffff','#e6eef4',.7); cloud(W*.75,H*.18,.6*u,'#ffffff','#e6eef4',.6);
    // a parede da casa de Daniel
    const top=muroY(); ctx.fillStyle=vgrad(top,H,[[0,'#ecd6ae'],[1,'#cbae80']]); ctx.fillRect(0,top,W,H-top); ctx.fillStyle='#b89a6e'; ctx.fillRect(0,top-10,W,14);
    ctx.strokeStyle='rgba(150,110,70,.18)'; ctx.lineWidth=2; for(let yy=top+26;yy<H;yy+=28){ ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(W,yy); ctx.stroke(); }
    if(!ep) for(const px of [W*.1,W*.9]) palmeira(px,H*.98,.9*u);
    // dentro da janela: o quarto e Daniel orando
    ctx.save(); ctx.beginPath(); rr(J.x-J.w/2,J.y-J.h/2,J.w,J.h,16); ctx.clip(); ctx.fillStyle=vgrad(J.y-J.h/2,J.y+J.h/2,[[0,'#a88a64'],[1,'#7a5e40']]); ctx.fillRect(J.x-J.w/2,J.y-J.h/2,J.w,J.h);
    glow(J.x,J.y,J.w*.7,'#ffe0a0',.35*g.aberta); const sd=J.h/150; person('daniel',J.x,J.y+J.h/2-4*sd,{pose: g.estado==='ora'? 'pray' : 'stand',dir:1,s:sd}); if(g.estado==='ora') coracoes(J.x,J.y-J.h*.2,2); ctx.restore();
    ctx.strokeStyle='#8a6a44'; ctx.lineWidth=10; rr(J.x-J.w/2,J.y-J.h/2,J.w,J.h,16); ctx.stroke(); ctx.fillStyle='#9a7a52'; rr(J.x-J.w/2-16,J.y+J.h/2-4,J.w+32,16,5); ctx.fill();
    const sh=g.toqueJanela>0? Math.sin(G*50)*4 : 0;
    for(const d of [-1,1]){ ctx.save(); ctx.translate(J.x+d*J.w/2+sh,J.y); ctx.scale(Math.max(.06,1-g.aberta*.9)*-d,1); ctx.fillStyle=vgrad(-J.h/2,J.h/2,[[0,'#b8844e'],[1,'#8a5a30']]); rr(0,-J.h/2,J.w/2,J.h,6); ctx.fill(); ctx.strokeStyle='rgba(60,36,16,.4)'; ctx.lineWidth=3; for(let k=1;k<6;k++){ ctx.beginPath(); ctx.moveTo(6,-J.h/2+k*J.h/6); ctx.lineTo(J.w/2-6,-J.h/2+k*J.h/6); ctx.stroke(); } ctx.restore(); }
    if(g.estado==='espera'){ glow(J.x,J.y,J.w*.9,'#fff4b0',.3+.15*Math.sin(G*5)); const hy=J.y+J.h*.32+Math.sin(G*6)*8; ctx.save(); ctx.font=Math.round(44*u)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',J.x+J.w*.34,hy+20*u); ctx.restore(); }
    for(let i=0;i<3;i++){ const on=i<g.n1, x=J.x+J.w/2+(ep? 36 : 48)*u, y=J.y+(i-1)*40*u; ell(x,y,15*u,15*u,on? '#ffd860' : 'rgba(255,255,255,.55)'); if(on) glow(x,y,30*u,'#fff4cc',.5); } }
  else if(g.phase===2){ const s=SL(), ep=W<700;
    ctx.fillStyle=vgrad(0,H,[[0,'#6a5444'],[1,'#4a3a30']]); ctx.fillRect(0,0,W,H);
    for(let i=0;i<16;i++){ const rx=((i*271)%1000)/1000*W, ry=((i*137)%420)/420*H*.5; shade(rx,ry,50*u,26*u,'#7a6252','#5a463a'); }
    ctx.save(); ctx.globalCompositeOperation='lighter'; glow(W*.5,0,H*.9,'#ffe8b0',.18); ctx.restore();
    ctx.fillStyle=vgrad(H*.3,H,[[0,'#8a725e'],[1,'#6a5444']]); ctx.beginPath(); ctx.moveTo(0,H); ctx.lineTo(0,H*.32); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,H*.3+Math.sin(x*.02)*6); ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
    // Daniel sentado, tranquilo; sorri e levanta os braços quando todos dormem
    const dx= ep? W*.5 : W*.88, dy= ep? H*.9 : H*.88; person('daniel',dx,dy,{pose: g.finished? 'armsup' : 'sit',dir: ep? 1 : -1,s:.9*u});
    const ord=g.leoes.map(l=>l).sort((a,b)=>leaoPos(a.i)[1]-leaoPos(b.i)[1]);
    for(const l of ord){ const [x,y]=leaoPos(l.i), sh=l.wob>0? Math.sin(G*50)*5 : 0; if(!l.ok) glow(x,y-40*s,70*s,'#fff7d0',.08+.06*Math.sin(G*3+l.i)); leao(x+sh,y,s,l.i%2? -1 : 1,{boceja:!l.ok,dorme:l.d,ph:l.ph}); }
    const [ax,ay]=anjoPos(); angel(ax,ay,(ep? .62 : .85)*u,'open');
    if(g.drag && g.drag.luz){ ctx.save(); ctx.strokeStyle='rgba(255,244,200,.35)'; ctx.lineWidth=6; ctx.setLineDash([6,10]); const [hx,hy]=luzCasa(); ctx.beginPath(); ctx.moveTo(hx,hy); ctx.lineTo(g.luz.x,g.luz.y); ctx.stroke(); ctx.restore(); }
    luzAnjo(g.luz.x,g.luz.y,RL()*(1+.08*Math.sin(G*5))); }
  else { const L=quadLayout(), P=L.P;
    ctx.fillStyle=vgrad(0,H,[[0,'#f2e2c2'],[1,'#dcc49a']]); ctx.fillRect(0,0,W,H); ctx.save(); ctx.globalAlpha=.5; faixaAzul(0,W,H*.035,18); ctx.restore(); glow(W*.1,H*.12,160,'#ffd27a',.25);
    for(let i=0;i<4;i++){ const [x,y]=L.slot[i]; ctx.save(); ctx.fillStyle='rgba(138,90,48,.12)'; rr(x-P/2,y-P/2,P,P,12); ctx.fill(); ctx.setLineDash([10,8]); ctx.lineWidth=3; ctx.strokeStyle='rgba(138,90,48,.55)'; rr(x-P/2+3,y-P/2+3,P-6,P-6,12); ctx.stroke(); ctx.restore();
      if(!g.pecas.some(p=>p.ok && p.i===i)) txt2(String(i+1),x,y+P*.12,Math.round(P*.38),'rgba(138,90,48,.5)'); }
    for(const p of g.pecas) if(p.ok) peca(p.i,p.x,p.y,P,p.sc);
    for(let i=0;i<4;i++){ const [x,y]=L.slot[i]; if(g.pecas.some(p=>p.ok && p.i===i)){ ell(x-P/2+16,y-P/2+16,15,15,'#2B3A55'); txt2(String(i+1),x-P/2+16,y-P/2+23,20,'#fff'); } }
    if(g.finished){ const k=Math.min(1,g.finT*.8); const cy=L.slot[0][1]; glow(W/2,cy,P*2.4,'#fff2c0',.35*k); brilhos(W/2,cy,P*1.2,6); }
    for(const p of g.pecas) if(!p.ok){ const arr=g.drag && g.drag.p===p, sh=p.wob>0? Math.sin(G*50)*6 : 0; if(!arr) glow(p.x,p.y,P*p.sc*.8,'#fff7d0',.15+.1*Math.sin(G*4+p.i)); peca(p.i,p.x+sh,p.y,P,p.sc); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.estado==='espera'? '👆 Toque na janela' : (g.estado==='anda'? '☀️ O sol está chegando...' : '')) : (g.drag? '' : (g.phase===2? '👆 Arraste a luz até um leão' : '👆 Arraste os quadrinhos: 1, 2, 3, 4'));
    if(msg){ const my= g.phase===3 && W<700? H*.1+10 : H*.96; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=innerHeight<=520? H*.56 : H*.24; /* celular deitado: a legenda fica no alto, então o título da fase desce */ ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_daniel_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
