//@@CAST
  ana:{ robe:['#5fa8a0','#3a7a72'], sash:'#f2d27a', skin:['#e8b48a','#c98f62'], hair:'#4a2e1c', scarf:'#efe2f4', s:.92 },
  eli:{ robe:['#f2ecdc','#cfc4a8'], sash:'#5a7ac8', skin:['#e0aa80','#c08860'], hair:'#e8e4dc', beard:true, beardC:'#f6f2ea', cap:'#ece4d0', s:1.02 },
  samuel:{ robe:['#6a9ad8','#4170b0'], sash:'#f4efe2', skin:['#e8b48a','#c98f62'], hair:'#4a2e1c', s:.62 },
  samuelMoco:{ robe:['#6a9ad8','#4170b0'], sash:'#f4efe2', skin:['#e2ab7c','#c48a5a'], hair:'#4a2e1c', beard:true, beardC:'#4a2e1c', s:1 },
  povo1:{ robe:['#c9a46a','#8a6a3a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', cap:'#d8c49a', s:.96 },
  povo2:{ robe:['#e88a6a','#b85a3e'], sash:'#f2e8d0', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', scarf:'#f2e2c4', s:.88 },
  povo3:{ robe:['#8fa86a','#5f7a42'], sash:'#f2e8d0', skin:['#e8b48a','#c98f62'], hair:'#3a2418', s:.66 },
//@@SCENES
/* ===== Samuel Ouve a Voz de Deus: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(Math.min(W,720*innerWidth/innerHeight)/2-16)/(ZOOM*PZ()*hw)); // só a parte que aparece de verdade
const OURO='#f2c24a';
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
// chama de lamparina: (x,y) = pavio
function samuelChama(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); glow(x,y-r*1.2,r*5,'#ffc060',.5); const fl=Math.sin(G*11+x*.3)*r*.18;
  ctx.fillStyle='#ffa630'; ctx.beginPath(); ctx.moveTo(x-r*.7,y); ctx.quadraticCurveTo(x-r*.8,y-r*1.4,x+fl,y-r*2.6); ctx.quadraticCurveTo(x+r*.8,y-r*1.4,x+r*.7,y); ctx.closePath(); ctx.fill();
  ell(x+fl*.3,y-r*.8,r*.32,r*.7,'#fff0a0'); ctx.restore(); }
// a lâmpada de Deus: candelabro de ouro com sete chamas; (x,y) = base no chão; a = chamas (0..1)
function samuelCandelabro(x,y,s,a){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,46,.25);
  if(a>0) glow(0,-140,240,'#ffc870',.33*Math.min(1,a));
  const g=vgrad(-140,0,[[0,'#ffe07a'],[1,'#c8922a']]);
  ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(-30,0); ctx.lineTo(30,0); ctx.lineTo(8,-18); ctx.lineTo(-8,-18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle=g; ctx.lineCap='round'; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(0,-14); ctx.lineTo(0,-132); ctx.stroke();
  ctx.lineWidth=6; for(const r of [22,44,66]){ ctx.beginPath(); ctx.arc(0,-132,r,0,Math.PI); ctx.stroke(); }
  for(const bx of [-66,-44,-22,0,22,44,66]){ ctx.fillStyle='#e0a830'; ctx.beginPath(); ctx.moveTo(bx-8,-138); ctx.lineTo(bx+8,-138); ctx.lineTo(bx+4,-128); ctx.lineTo(bx-4,-128); ctx.closePath(); ctx.fill(); samuelChama(bx,-139,6,a); }
  ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-2,-20); ctx.lineTo(-2,-126); ctx.stroke(); ctx.restore(); }
// lamparina de barro (jogo e casa de Ana); (x,y) = embaixo, no meio
function samuelLamparina(x,y,s,acesa){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,26,.25);
  ctx.fillStyle=vgrad(-18,4,[[0,'#d88a5a'],[1,'#a05a34']]); ctx.beginPath(); ctx.moveTo(-22,-6); ctx.quadraticCurveTo(-24,4,0,4); ctx.quadraticCurveTo(18,4,30,-6); ctx.lineTo(34,-12); ctx.quadraticCurveTo(20,-18,0,-18); ctx.quadraticCurveTo(-22,-18,-22,-6); ctx.closePath(); ctx.fill();
  ell(-2,-15,9,3.5,'#5a3020'); ctx.strokeStyle='#a05a34'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(-25,-8,6,Math.PI*.5,Math.PI*1.5); ctx.stroke();
  ell(31,-12,3,2,'#4a2a1a'); if(acesa>0) samuelChama(31,-13,7,acesa); ctx.restore(); }
// jarro de óleo; (x,y) = meio; inc = inclinação
function samuelJarro(x,y,s,inc){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.rotate(inc||0); if(!inc) softShadow(0,28,26,.2);
  ctx.fillStyle=vgrad(-40,30,[[0,'#e09a62'],[1,'#a8603a']]); ctx.beginPath(); ctx.moveTo(-10,-36); ctx.lineTo(10,-36); ctx.quadraticCurveTo(10,-24,22,-14); ctx.quadraticCurveTo(34,4,20,26); ctx.lineTo(-20,26); ctx.quadraticCurveTo(-34,4,-22,-14); ctx.quadraticCurveTo(-10,-24,-10,-36); ctx.closePath(); ctx.fill();
  ell(0,-36,13,5,'#c07a4a'); ell(0,-36,8,3,'#f2c24a'); ctx.strokeStyle='#a8603a'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(14,-28); ctx.quadraticCurveTo(34,-26,26,-6); ctx.stroke();
  ctx.strokeStyle='rgba(255,240,200,.6)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-22,-2); ctx.quadraticCurveTo(0,6,22,-2); ctx.stroke(); ell(-11,-6,4,10,'rgba(255,255,255,.25)'); ctx.restore(); }
// bebê enroladinho
function samuelBebe(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); shade(4,0,22,13,'#f6f0e2','#dcd2bc'); ctx.strokeStyle='rgba(90,138,208,.7)'; ctx.lineWidth=2.5; for(const k of [-4,6,16]){ ctx.beginPath(); ctx.moveTo(k-3,-11); ctx.quadraticCurveTo(k+3,0,k-3,11); ctx.stroke(); }
  shade(-16,-2,11,10,'#f0c39a','#d69b6c'); shade(-18,-9,9,5,'#4a2e1c','#3a2214'); ctx.strokeStyle='#2c2018'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(-12,-2,2,.1*Math.PI,.9*Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(-19,-2,2,.1*Math.PI,.9*Math.PI); ctx.stroke(); ell(-11,3,2.5,1.5,'rgba(240,120,100,.35)'); ctx.restore(); }
// a túnica que Ana costura (os mesmos pontos do jogo de ligar pontos)
const TUN=[[-.24,-.9],[-.62,-.8],[-1,-.38],[-.54,-.2],[-.62,.92],[.62,.92],[.54,-.2],[1,-.38],[.62,-.8],[.24,-.9]];
function samuelTunicaPath(cx,cy,R){ ctx.beginPath(); TUN.forEach(([a,b],i)=>{ const x=cx+a*R, y=cy+b*R; if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y); }); ctx.quadraticCurveTo(cx,cy-R*.6,cx-.24*R,cy-.9*R); ctx.closePath(); }
function samuelTunica(cx,cy,R,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); samuelTunicaPath(cx,cy,R); ctx.fillStyle=vgrad(cy-R,cy+R,[[0,'#7aa8e0'],[1,'#4a78b8']]); ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle='rgba(244,239,226,.92)'; ctx.fillRect(cx-R,cy+R*.04,R*2,R*.14); ctx.fillStyle='rgba(255,255,255,.16)'; ctx.fillRect(cx-R*.5,cy-R,R*.18,R*2); ctx.restore();
  ctx.strokeStyle='#f4efe2'; ctx.lineWidth=Math.max(1.5,R*.035); ctx.setLineDash([R*.08,R*.06]); samuelTunicaPath(cx,cy,R*.93); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
// gente deitada (dormindo): (x,y) = meio da cama/esteira; d=1 cabeça à esquerda, d=-1 cabeça à direita
function deitadoP(id,x,y,s,d,cob){ s=s||1; d=d||1; const S=s*CAST[id].s; ctx.save(); ctx.translate(x+d*55*S,y-24*S); ctx.rotate(-d*Math.PI/2); person(id,0,0,{pose:'sleep',dir:d,s}); ctx.restore();
  const x0=d>0? x-10*S : x-64*S; ctx.fillStyle=cob||'#c8805a'; rr(x0,y-48*S,74*S,44*S,14*S); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=3*S; ctx.beginPath(); ctx.moveTo(x0+8*S,y-36*S); ctx.lineTo(x0+66*S,y-36*S); ctx.stroke(); }
// sentado na cama/esteira, com o cobertor nas pernas; d = para onde olha
function sentadoP(id,x,y,s,d,cob){ s=s||1; const S=s*CAST[id].s; person(id,x-d*30*S,y-12*S,{pose:'sit',dir:d,s,up:true}); ctx.fillStyle=cob||'#c8805a'; const x0=d>0? x-38*S : x-4*S; rr(x0,y-26*S,42*S,24*S,10*S); ctx.fill(); }
function samuelBanco(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,34,.22); ctx.fillStyle='#8a5a34'; ctx.fillRect(-22,-30,6,30); ctx.fillRect(16,-30,6,30); ctx.fillStyle='#a8703f'; rr(-28,-36,56,9,4); ctx.fill(); ctx.restore(); }
function samuelCama(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,96,.25); ctx.fillStyle='#8a5a34'; ctx.fillRect(-84,-26,10,26); ctx.fillRect(74,-26,10,26); ctx.fillStyle='#a8703f'; rr(-90,-34,180,12,5); ctx.fill(); ctx.fillStyle='#e8dcc0'; rr(-84,-44,168,14,7); ctx.fill(); ell(-38,-48,20,8,'#f6f0e2'); ctx.restore(); }
function samuelEsteira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,80,.22); ctx.fillStyle='#c8a46a'; rr(-72,-8,144,10,4); ctx.fill(); ctx.strokeStyle='rgba(120,80,40,.35)'; ctx.lineWidth=2; for(let i=-64;i<70;i+=12){ ctx.beginPath(); ctx.moveTo(i,-7); ctx.lineTo(i,1); ctx.stroke(); } ell(38,-12,18,7,'#f2ead8'); ctx.restore(); }
// Eli na cama: dormindo ou sentado (acordado)
function eliNaCama(x,y,s,acordado){ samuelCama(x,y,s); const top=y-42*s; if(acordado) sentadoP('eli',x+8*s,top,s,1,'#8a7ab8'); else deitadoP('eli',x,top,s,1,'#8a7ab8'); }
// Samuel na esteira: 'dorme' | 'senta' | 'ora'
function samuelNaEsteira(x,y,s,est){ const top=y-7*s; if(est==='dorme') deitadoP('samuel',x,top,s,-1,'#7aa86a'); else if(est==='senta') sentadoP('samuel',x+14*s,top,s,-1,'#7aa86a'); else person('samuel',x,y-3*s,{pose:'pray',dir:-1,s}); }
function samuelZzz(x,y,a){ if(a<=0) return; for(let i=0;i<3;i++){ const k=((G*.35+i/3)%1); ctx.save(); ctx.globalAlpha=a*Math.sin(k*Math.PI); ctx.font='800 '+Math.round(14+k*14)+'px "Baloo 2", Nunito, sans-serif'; ctx.fillStyle='#e8ecff'; ctx.textAlign='center'; ctx.fillText('z',x+k*30+Math.sin(G*2+i)*4,y-k*60); ctx.restore(); } }
// a voz que chama: ondinhas de luz saindo de (x0,y0) até (x1,y1)
function samuelOndas(x0,y0,x1,y1,a){ if(a<=0) return; const ang=Math.atan2(y1-y0,x1-x0); for(let i=0;i<3;i++){ const k=((G*.9+i/3)%1); ctx.save(); ctx.globalAlpha=a*Math.sin(k*Math.PI)*.9; ctx.strokeStyle='#fff0b0'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(lerp(x0,x1,k),lerp(y0,y1,k),16+k*18,ang-.7,ang+.7); ctx.stroke(); ctx.restore(); } }
function samuelGrito(txt,x,y,sz,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); glow(x,y-sz*.3,sz*2.6,'#fff0b0',.3); ctx.font='800 '+Math.round(sz)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=sz*.16; ctx.strokeStyle='rgba(60,50,20,.45)'; ctx.strokeText(txt,x,y); ctx.fillStyle='#fff4c8'; ctx.fillText(txt,x,y); ctx.restore(); }
function samuelVassoura(x,y,S,d){ const sw=Math.sin(G*4)*6*S; ctx.save(); ctx.strokeStyle='#8a5a34'; ctx.lineWidth=5*S; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x+d*10*S,y-70*S); ctx.lineTo(x+d*44*S+sw,y-10*S); ctx.stroke();
  ctx.fillStyle='#d8b060'; ctx.beginPath(); ctx.moveTo(x+d*38*S+sw,y-16*S); ctx.lineTo(x+d*66*S+sw,y+2); ctx.lineTo(x+d*30*S+sw,y+4); ctx.closePath(); ctx.fill(); ctx.restore(); }
function samuelCajado(x,y,S,d){ ctx.save(); ctx.strokeStyle='#7a5236'; ctx.lineWidth=6*S; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x+d*26*S,y); ctx.lineTo(x+d*24*S,y-104*S); ctx.quadraticCurveTo(x+d*22*S,y-122*S,x+d*8*S,y-116*S); ctx.stroke(); ctx.restore(); }
function samuelOliveira(x,y,s,n){ n=n||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,50,.22); ctx.fillStyle=mix('#7a5a3a','#2a2230',n); ctx.beginPath(); ctx.moveTo(-9,0); ctx.quadraticCurveTo(-16,-40,-5,-72); ctx.lineTo(6,-72); ctx.quadraticCurveTo(0,-40,11,0); ctx.closePath(); ctx.fill();
  const c1=mix('#a8bc84','#3a4a5a',n), c2=mix('#6a8452','#28323e',n); for(const [ox,oy,r] of [[-30,-88,30],[26,-92,32],[0,-114,34],[-46,-110,22],[44,-118,22]]) shade(ox+Math.sin(G*1.1+ox)*1.5,oy,r,r*.78,c1,c2); ctx.restore(); }
function samuelLua(x,y){ glow(x,y,170,'#e8ecff',.32); ell(x,y,30,30,'#f6f2dc'); ell(x-9,y-7,7,6,'rgba(200,196,170,.55)'); ell(x+10,y+8,5,4,'rgba(200,196,170,.5)'); ell(x+6,y-12,3,3,'rgba(200,196,170,.5)'); }
// a casa de Deus em Siló: a tenda (com a entrada de cortinas azul, roxa e vermelha e os batentes de madeira) e a cerca de linho do pátio
function samuelTenda(x,y,s,noite){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,420,.25); const M=(a,b)=>noite? mix(a,b,.72) : a; const tw=220, th=250;
  ctx.fillStyle=vgrad(-th,0,[[0,M('#d8b890','#3a3450')],[1,M('#b89870','#2c2840')]]); ctx.fillRect(-tw,-th+20,tw*2,th-20);
  ctx.fillStyle=M('#e0bc6a','#4a4250'); for(let i=-tw+14;i<tw;i+=34) ctx.fillRect(i-3,-th+46,6,th-46);
  ctx.fillStyle=M('#b04a40','#3a2434'); ctx.beginPath(); ctx.moveTo(-tw-18,-th+64); ctx.quadraticCurveTo(0,-th-30,tw+18,-th+64); ctx.lineTo(tw+18,-th+92); ctx.quadraticCurveTo(0,-th+2,-tw-18,-th+92); ctx.closePath(); ctx.fill();
  ctx.fillStyle=M('#8a6a4a','#2e2a3a'); ctx.beginPath(); ctx.moveTo(-tw-8,-th+40); ctx.quadraticCurveTo(0,-th-52,tw+8,-th+40); ctx.lineTo(tw+8,-th+66); ctx.quadraticCurveTo(0,-th-24,-tw-8,-th+66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle=M('rgba(110,80,50,.7)','rgba(20,18,30,.7)'); ctx.lineWidth=2; for(const d of [-1,1]){ ctx.beginPath(); ctx.moveTo(d*(tw+14),-th+80); ctx.lineTo(d*(tw+70),-4); ctx.stroke(); }
  const ew=66, eh=176; ctx.fillStyle= noite? vgrad(-eh,0,[[0,'#ffd890'],[1,'#e8a050']]) : vgrad(-eh,0,[[0,'#6a4a40'],[1,'#4a3430']]); ctx.fillRect(-ew,-eh,ew*2,eh);
  samuelCandelabro(0,-4,.55,noite? 1 : .7);
  for(const d of [-1,1]){ ctx.save(); ctx.beginPath(); ctx.moveTo(d*(ew-44),-eh); ctx.lineTo(d*ew,-eh); ctx.lineTo(d*ew,0); ctx.lineTo(d*(ew-16),0); ctx.quadraticCurveTo(d*(ew-20),-eh*.3,d*(ew-10),-eh*.45); ctx.quadraticCurveTo(d*(ew-40),-eh*.7,d*(ew-44),-eh); ctx.closePath(); ctx.clip();
    const cs=['#3f6ac0','#7a4aa8','#c0403a']; for(let xx=-ew,i=0;xx<ew;xx+=9,i++){ ctx.fillStyle=M(cs[i%3],'#1e1a30'); ctx.fillRect(xx,-eh,9,eh); } ctx.restore(); ell(d*(ew-10),-eh*.45,5,5,M(OURO,'#6a5a40')); }
  ctx.fillStyle=M('#8a5a34','#2e2228'); ctx.fillRect(-ew-16,-eh-6,16,eh+6); ctx.fillRect(ew,-eh-6,16,eh+6); rr(-ew-26,-eh-26,ew*2+52,22,4); ctx.fill();
  if(noite) glow(0,-eh*.5,190,'#ffc070',.35);
  for(const [a,b] of [[-380,-110],[110,380]]){ ctx.fillStyle=M('#faf6ec','#6a6884'); ctx.fillRect(a,-86,b-a,72); ctx.strokeStyle=M('rgba(150,130,100,.2)','rgba(10,10,30,.22)'); ctx.lineWidth=2; for(let xx=a+10;xx<b;xx+=14){ ctx.beginPath(); ctx.moveTo(xx,-84); ctx.lineTo(xx,-16); ctx.stroke(); }
    for(let i=0;i<=5;i++){ const px=a+(b-a)*i/5; ctx.fillStyle=M('#b8864a','#3a3038'); ctx.fillRect(px-4,-96,8,92); ell(px,-98,6,4,M('#e8e8f0','#7a7a90')); } }
  ctx.restore(); }
// fundo de Siló: céu, morros e oliveiras (dia: 1 = dia claro, 0 = noite); ceu = desenho de céu próprio (pôr do sol)
function fundoSilo(dia,ceu){ const n=1-dia;
  layer(0,()=>{ if(ceu) ceu(); else if(dia<.5){ nightSky(1); samuelLua(W<700? -150 : -380,-310); } else { sky('#7cc6ec','#cfeaf4','#fbe7c4'); sunDisk2(360,-270,34); for(let i=0;i<3;i++) cloud(((i*430+G*6)%1600)-800,-290+(i%2)*40,.9,'#ffffff','#dfe6ee',.85); } });
  layer(.2,()=>ridge(-70,110,.004,2,mix('#b8c890','#2a3058',n),mix('#cfd8a8','#3a4068',n),3000));
  layer(.5,()=>{ ridge(-50,56,.008,5,mix('#a8c080','#2e3a52',n),mix('#bcd098','#3a4660',n),3000); for(const px of [-760,-620,640,780]) samuelOliveira(px,-40,.8,n); }); }
// pátio de terra na frente da casa de Deus
function samuelPatio(n){ ground(mix('#c8d098','#34405a',n||0),mix('#a8b070','#222a40',n||0),-70); ctx.fillStyle=vgrad(-40,300,[[0,mix('#e2cfa4','#4a4860',n||0)],[1,mix('#c8b07e','#34324a',n||0)]]); ctx.beginPath(); ctx.ellipse(0,60,560,110,0,0,7); ctx.fill(); }
// a casa de Ana: paredes, janela, prateleira com jarro e lamparina, cesto de lã
function samuelCasaAna(){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,'#ecd8b2'],[1,'#ccb084']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-500,0,[[0,'#f2dfba'],[1,'#dcc094']]); ctx.fillRect(-2000,-1400,4000,1400); ctx.fillStyle=vgrad(0,300,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(-2000,0,4000,800);
    ctx.save(); rr(140,-330,170,140,70); ctx.clip(); ctx.fillStyle=vgrad(-330,-190,[[0,'#7cc6ec'],[1,'#e8f4f8']]); ctx.fillRect(140,-330,170,140); ell(190,-196,120,40,'#a8c080'); ell(290,-192,90,30,'#94b070'); ctx.restore(); ctx.strokeStyle='#9a7a52'; ctx.lineWidth=9; rr(140,-330,170,140,70); ctx.stroke();
    ctx.fillStyle='#8a6a44'; rr(-360,-150,150,10,4); ctx.fill(); samuelJarro(-326,-166,.6,0); samuelLamparina(-250,-150,.8,1);
    ell(-400,-14,32,18,'#b8864a'); ell(-408,-28,10,9,'#5a8ad0'); ell(-390,-30,10,9,'#e8e0d0'); ctx.fillStyle='#a07a50'; ctx.fillRect(-2000,-8,4000,10); }); }
// dentro da casa de Deus: paredes de cortinas de linho, faixa azul/roxa/vermelha e chão de terra
function samuelSala(noite){ layer(0,()=>{ ctx.fillStyle=vgrad(-H,H,[[0,noite?'#2a2a4a':'#ecd8b2'],[1,noite?'#1a1a30':'#ccb084']]); ctx.fillRect(-W*2,-H*2,W*4,H*4); });
  layer(1,()=>{ ctx.fillStyle=vgrad(-600,0,[[0,noite?'#4a4868':'#f4ecd8'],[1,noite?'#383652':'#e0d2b4']]); ctx.fillRect(-2000,-1400,4000,1400);
    ctx.strokeStyle=noite?'rgba(20,20,40,.25)':'rgba(150,120,80,.18)'; ctx.lineWidth=3; for(let x=-2000;x<2000;x+=46){ ctx.beginPath(); ctx.moveTo(x,-700); ctx.quadraticCurveTo(x+10,-350,x,0); ctx.stroke(); }
    [['#3f6ac0',-470],['#7a4aa8',-456],['#c0403a',-442]].forEach(([c,yy])=>{ ctx.fillStyle=noite? mix(c,'#1a1a30',.45) : c; ctx.fillRect(-2000,yy,4000,14); });
    ctx.fillStyle=vgrad(0,300,[[0,noite?'#4a3e44':'#c8a878'],[1,noite?'#2e2630':'#a88858']]); ctx.fillRect(-2000,0,4000,800); }); }

SC.silo = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.45; const ep=W<700; if(ep) setCam([0,-170,zc(1.0,300)],[0,-150,zc(1.1,280)],t/9); else setCam([0,-175,zc(1.0,440)],[0,-150,zc(1.2,400)],t/9);
  fundoSilo(0);
  layer(1,()=>{ samuelPatio(.85); samuelTenda(0,-20,.72,true); glow(0,-70,260,'#ffc070',.22);
    for(const cx of [-440,-360,380,460]) samuelOliveira(cx,20,1.05,.85);
    for(let i=0;i<6;i++){ const fx=-300+i*120+Math.sin(G*.7+i)*30, fy=-70+Math.sin(G*1.3+i*2)*24; glow(fx,fy,10,'#fff6a0',.5+.4*Math.sin(G*3+i)); } }); };
SC.oracao_ana = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, fala=TALK==='ana';
  if(ep) setCam([-50,-150,zc(1.2,235)],[-40,-150,zc(1.3,230)],t/8); else setCam([-20,-165,zc(1.15,340)],[10,-160,zc(1.35,300)],t/8);
  fundoSilo(1);
  layer(1,()=>{ samuelPatio(); samuelTenda(-60,-40,.85,false);
    samuelBanco(-230,0,1); person('eli',-226,-32,{pose:'sit',dir:1});
    person('ana',100,4,{pose:'pray',dir:-1}); glow(100,-80,150,'#fff4c0',.16+.08*Math.sin(G*2)); if(!fala) coracoes(100,-130,2);
    const a=ss(2,3,t), [bx,by,tx,ty]=ep? [70,-250,95,-165] : (deitado()? [240,-180,160,-120] : [150,-255,118,-160]);
    balao(bx,by,52,a,()=>{ ctx.fillStyle='#fdf3dc'; ctx.fillRect(-90,-70,180,140); samuelBebe(4,6,1.7); coracao(38,-28,8,'#f07a8a'); },[tx,ty]); }); };
SC.bebe = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([40,-130,zc(1.5,170)],[40,-125,zc(1.6,160)],t/8); else setCam([60,-140,zc(1.6,260)],[50,-130,zc(1.85,200)],t/8);
  samuelCasaAna();
  layer(1,()=>{ godRays(225,-330,560,.18,G,'#fff0c0'); const S=CAST.ana.s; samuelBanco(30,0,.7); person('ana',30,-18,{pose:'sit',dir:1}); samuelBebe(30+14*S,-30*S,.95); glow(30+14*S,-30*S,90,'#fff4c0',.3);
    brilhos(40,-130,80,5); coracoes(40,-150,3); }); };
SC.chegada = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, k=ss(0,5.5,t), ax=lerp(ep? 260 : 420,ep? 10 : 30,k), anda=k>0&&k<1;
  cam.x=lerp(cam.x,ep? lerp(120,-60,k) : lerp(160,-40,k),.05); cam.y=lerp(cam.y,-150,.05); cam.z=lerp(cam.z,zc(1.3,ep? 200 : 300),.05);
  fundoSilo(1);
  layer(1,()=>{ samuelPatio(); samuelTenda(-90,-40,.85,false); samuelCajado(-160,2,CAST.eli.s,1); person('eli',-160,2,{pose: k>.75? 'open' : 'stand',dir:1});
    person('ana',ax+70,2,{pose: anda? 'walk' : 'stand',dir:-1}); person('samuel',ax,6,{pose: anda? 'walk' : 'open',dir:-1,ph:.3}); if(k>=1) coracoes(-70,-150,3); }); };
SC.tunica = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([-90,-165,zc(1.3,235)],[-90,-165,zc(1.35,230)],t/9); else setCam([-80,-170,zc(1.4,300)],[-70,-165,zc(1.55,270)],t/9);
  samuelCasaAna();
  layer(1,()=>{ const S=CAST.ana.s, ax=40; samuelBanco(ax,0,.7); person('ana',ax,-18,{pose:'sit',dir:1});
    const tx=ax+40*S, ty=-30, k=ss(.4,3.6,t); samuelTunica(tx,ty,26,.35+.65*k);
    const nk=Math.abs(Math.sin(G*4)), nx=tx+Math.sin(G*2)*12, ny=ty-8-nk*26; ctx.strokeStyle='rgba(90,120,170,.8)'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(tx,ty); ctx.quadraticCurveTo(nx-14,ny+10,nx,ny); ctx.stroke(); ctx.strokeStyle='#d8d8e0'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(nx,ny); ctx.lineTo(nx+6,ny-12); ctx.stroke();
    // varal: uma túnica nova a cada ano, cada vez maior
    ctx.strokeStyle='#8a6a44'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-340,-304); ctx.quadraticCurveTo(-180,-280,-20,-304); ctx.stroke();
    for(let i=0;i<3;i++){ const a=ss(3.6+i*1.3,4.2+i*1.3,t); if(a<=0) continue; const R=22+i*8, cx=-270+i*100; ctx.fillStyle='#e8d8b0'; ctx.fillRect(cx-3,-296+(i===1?4:0),6,8); samuelTunica(cx,-288+R*.9,R,a); brilho4(cx+R*.7,-288,6,a*(.5+.5*Math.sin(G*4+i))); }
    if(t>7) coracoes(ax+20,-150,2); }); };
SC.ajudante = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffc890'; LIGHT.rimA=.7; const ep=W<700, k=ss(0,8,t), fala=TALK==='eli';
  if(ep) setCam([-70,-140,zc(1.3,200)],[-70,-140,zc(1.35,195)],t/8); else setCam([-60,-155,zc(1.3,300)],[-50,-150,zc(1.45,260)],t/8);
  fundoSilo(1-.45*k,()=>{ sky(mix('#f0a070','#4a4a7a',k*.7),mix('#f8c890','#a07a90',k*.6),mix('#fbe0b0','#e8b890',k*.5)); sunDisk2(380,-130+k*80,40); });
  layer(1,()=>{ samuelPatio(.25*k); samuelTenda(70,-40,.85,false); ctx.save(); ctx.globalAlpha=.18*k; ctx.fillStyle='#2a2a5a'; ctx.fillRect(-2000,-800,4000,1600); ctx.restore();
    samuelCajado(-190,2,CAST.eli.s,1); person('eli',-190,2,{pose: fala? 'open' : 'stand',dir:1});
    const sx=-70+Math.sin(G*1.2)*16; person('samuel',sx,6,{pose:'stand',dir:-1}); samuelVassoura(sx,6,CAST.samuel.s,-1); if(fala && t>2) coracoes(-130,-150,2); }); };
SC.noite = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.5; const ep=W<700; if(ep) setCam([60,-130,zc(1.0,300)],[150,-100,zc(1.5,150)],t/8); else setCam([40,-150,zc(1.0,420)],[120,-110,zc(1.6,230)],t/8);
  samuelSala(true);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); glow(-60,-60,260,'#ffb860',.18); samuelEsteira(190,4,1); samuelNaEsteira(190,4,1,'dorme'); samuelZzz(230,-60,ss(1,2.5,t)); }); };
function cenaChamado(t,forte){ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([70,-125,zc(1.3,190)],[80,-120,zc(1.4,180)],t/6); else setCam([60,-130,zc(1.4,270)],[70,-125,zc(1.55,240)],t/6);
  samuelSala(true);
  const L=ss(.1,.7,t), acorda=t>(forte? 1.4 : .9);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); if(forte) godRays(160,-560,560,.22*L,G,'#fff0c0'); glow(40,-220,forte? 330 : 230,'#fff4c8',(forte? .42 : .28)*L*(.8+.2*Math.sin(G*3)));
    samuelEsteira(190,4,1); samuelNaEsteira(190,4,1,acorda? 'senta' : 'dorme'); samuelOndas(20,-220,170,-60,L);
    if(acorda && !forte) interrog(130,-112,.8,ss(.9,1.6,t)); if(forte && acorda) brilhos(180,-80,60,4); }); }
SC.chamado = t=>cenaChamado(t,false);
SC.chamado2 = t=>cenaChamado(t,true);
SC.corre = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55; const ep=W<700, k=ss(0,2.4,t), sx=lerp(170,-200,k), anda=k>0&&k<1;
  cam.x=lerp(cam.x,ep? lerp(140,-230,k) : lerp(40,-110,k),.07); cam.y=lerp(cam.y,-130,.05); cam.z=lerp(cam.z,zc(1.3,ep? 190 : 330),.05);
  samuelSala(true);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); glow(-60,-60,260,'#ffb860',.16); eliNaCama(-330,0,1,k>.85); samuelEsteira(190,4,1); person('samuel',sx,6,{pose: anda? 'walk' : 'open',dir:-1}); }); };
function cenaEli(t,conselho){ LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55; const ep=W<700; if(ep) setCam([-250,-125,zc(1.45,165)],[-250,-125,zc(1.5,160)],t/8); else setCam([-250,-135,zc(1.45,250)],[-240,-130,zc(1.6,220)],t/8);
  samuelSala(true);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); glow(-60,-60,260,'#ffb860',.18); eliNaCama(-330,0,1,true); person('samuel',-170,6,{pose: TALK==='samuel'? 'open' : 'stand',dir:-1});
    if(conselho){ const a=ss(1,2,t), [bx,by]=ep? [-250,-250] : [-250,-218]; balao(bx,by,50,a,()=>{ ctx.fillStyle='#2e2c48'; ctx.fillRect(-90,-70,180,140); glow(0,-40,90,'#fff4c8',.5); person('samuel',0,42,{pose:'pray',dir:-1,s:1.1}); brilho4(-30,-30,6,1); brilho4(34,-20,5,1); },[-312,-142]); } }); }
SC.eli_quarto = t=>cenaEli(t,false);
SC.conselho = t=>cenaEli(t,true);
SC.tres = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55; const ep=W<700; setCam([-110,-140,zc(1.0,ep? 370 : 430)],[-110,-140,zc(1.05,ep? 365 : 420)],t/9);
  samuelSala(true);
  const P2=2.2, n=Math.min(3,Math.floor(t/P2)), u=t-n*P2; let sx=-200, d=-1, anda=false;
  if(n<3){ const h=u/P2; anda=true; if(h<.5) sx=lerp(170,-200,ease(h*2)); else { sx=lerp(-200,170,ease((h-.5)*2)); d=1; } }
  const chegou=i=>i<n || (i===n && u>P2*.5);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); glow(-60,-60,260,'#ffb860',.16); eliNaCama(-330,0,1,true); samuelEsteira(190,4,1); person('samuel',sx,6,{pose: anda? 'walk' : 'stand',dir:d});
    for(let i=0;i<3;i++){ const cx=-70+(i-1)*76, cy=-330, ok=chegou(i); ell(cx,cy,26,26,ok? 'rgba(255,240,190,.95)' : 'rgba(255,255,255,.25)'); if(ok){ ctx.save(); ctx.font='800 30px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#5a3a10'; ctx.fillText(String(i+1),cx,cy+10); ctx.restore(); } }
    if(t>6.7){ const a=ss(6.7,7.3,t); interrog(-350,-150,1.1,a,'!'); brilhos(-340,-140,50,3); } }); };
SC.ouvindo = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700; if(ep) setCam([170,-115,zc(1.5,165)],[175,-110,zc(1.65,150)],t/8); else setCam([150,-120,zc(1.5,200)],[160,-115,zc(1.75,160)],t/8);
  samuelSala(true);
  layer(1,()=>{ samuelCandelabro(-60,-6,.75,1); godRays(190,-560,560,.24,G,'#fff0c0'); glow(190,-90,210,'#fff4c8',.35); samuelEsteira(190,4,1); samuelNaEsteira(190,4,1,'ora'); brilhos(190,-120,70,5); if(t>2.5) coracoes(190,-130,2); }); };
SC.cresceu = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([-30,-160,zc(1.15,230)],[-20,-160,zc(1.25,220)],t/9); else setCam([-20,-170,zc(1.1,330)],[0,-165,zc(1.3,280)],t/9);
  fundoSilo(1);
  layer(1,()=>{ samuelPatio(); samuelTenda(80,-50,.72,false); ell(-140,-4,60,16,'#c8b490'); ell(-146,-10,50,10,'#dccaa4'); person('samuelMoco',-140,-12,{pose:'open',dir:1}); glow(-140,-90,160,'#fff4c0',.2);
    person('povo1',30,6,{pose:'stand',dir:-1}); person('povo3',80,12,{pose:'stand',dir:-1,ph:2}); person('povo2',140,8,{pose:'stand',dir:-1,ph:1}); person('ana',200,10,{pose:'stand',dir:-1,ph:3});
    brilhos(-140,-150,60,4); if(t>2) coracoes(90,-150,2); }); };
//@@ROTEIRO
const CH=[ 'A oração de Ana', 'O ajudante de Eli', 'Alguém chamou', 'Fala, Senhor!' ];
const N=(t)=>({who:'Narrador',text:t}), ANA=t=>({who:'Ana',text:t,talk:'ana'}), SAM=t=>({who:'Samuel',text:t,talk:'samuel'}), ELI=t=>({who:'Eli',text:t,talk:'eli'}), DEUS=t=>({who:'Deus',text:t});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'oracao_ana', ...N('Ana queria muito ter um bebê. Ela foi à casa de Deus e orou, com o coração cheio. (1 Samuel 1:10-11)')},
  {sc:'oracao_ana', ...ANA('Senhor, se me deres um filhinho, ele vai servir a ti a vida inteira. (1 Samuel 1:11)')},
  {sc:'bebe', ...N('Deus ouviu Ana! Nasceu um menino! Ana deu o nome de Samuel e disse: "Eu pedi ao Senhor, e Ele me deu!" (1 Samuel 1:20)')},
  {card:1},
  {sc:'chegada', ...N('Quando Samuel cresceu um pouquinho, Ana levou o filho para morar na casa de Deus e ajudar o sacerdote Eli. (1 Samuel 1:24-28)')},
  {sc:'tunica', ...N('Todo ano, Ana fazia uma túnica nova para Samuel e levava para ele. (1 Samuel 2:19)')},
  {sc:'ajudante', ...ELI('Samuel, você é um bom ajudante. Vá dormir, já é noite. (veja 1 Samuel 3:1)')},
  {card:2},
  {sc:'noite', ...N('De noite, a lamparina de Deus ainda estava acesa. Samuel estava deitado, quando ouviu: (1 Samuel 3:3-4)')},
  {sc:'chamado', ...DEUS('Samuel! (1 Samuel 3:4)')},
  {sc:'corre', ...SAM('Estou aqui! Eli, o senhor me chamou? (1 Samuel 3:5)')},
  {sc:'eli_quarto', ...ELI('Não chamei, filho. Volte a dormir. (1 Samuel 3:5)')},
  {sc:'tres', ...N('Isso aconteceu três vezes! Então Eli entendeu: era Deus que estava chamando o menino. (1 Samuel 3:8)')},
  {sc:'conselho', ...ELI('Se chamar de novo, diga: "Fala, Senhor, pois o teu servo está ouvindo." (1 Samuel 3:9)')},
  {card:3},
  {sc:'chamado2', ...DEUS('Samuel! Samuel! (1 Samuel 3:10)')},
  {sc:'ouvindo', ...SAM('Fala, Senhor, pois o teu servo está ouvindo! (1 Samuel 3:9-10)')},
  {summary:true, sc:'cresceu', ...N('Samuel cresceu, e Deus estava com ele. Ele sempre ouvia a voz de Deus e contava ao povo o que Deus dizia. (1 Samuel 3:19-20)')},
];
//@@MOOD
const MOOD={ abertura:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[60,64,67,72]], silo:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],
  oracao_ana:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[57,60,64,69]], bebe:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  chegada:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], tunica:[[60,64,67,72],[65,69,72,76],[62,65,69,74],[67,71,74,79]], ajudante:[[60,64,67],[57,60,64],[65,69,72],[55,59,62]],
  noite:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], chamado:[[60,64,67,72],[57,60,64,69],[62,65,69,74],[60,64,67,72]], corre:[[60,64,67],[62,65,69],[64,67,71],[60,64,67]],
  eli_quarto:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], tres:[[60,64,67],[62,65,69],[64,67,71],[65,69,72]], conselho:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]],
  chamado2:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], ouvindo:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], cresceu:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: Fala, Senhor! (3 fases, cada uma de um jeito) =================
   Fase 1 · A túnica de Samuel: toque nos pontinhos, na ordem (ou passe o dedo), para costurar a túnica. (Ligar pontos.)
   Fase 2 · As lamparinas: arraste o óleo até as 5 lamparinas apagadas, e elas acendem. (Arrastar.)
   Fase 3 · Quem chamou?: ouve-se "Samuel!"; toque no Samuel para ele levantar e responder; na 4ª vez, toque em "Fala, Senhor!". (Ouvir e responder.)
   Sem relógio e ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · A túnica de Samuel', voice:['r1','Agora é a sua vez! Fase um: a mamãe Ana vai costurar uma túnica para o Samuel. Toque nos pontinhos, um depois do outro, para fazer a costura.'] },
  { name:'Fase 2 · As lamparinas', voice:['r2','Fase dois: as lamparinas da casa de Deus estão apagadas. Arraste o óleo até cada lamparina para acender!'] },
  { name:'Fase 3 · Quem chamou?', voice:['r3','Fase três: escute bem! Quando alguém chamar o Samuel, toque nele para ele acordar.'] },
];
const U=()=>Math.max(1,.6*720/innerHeight);
const RMIN=()=>24*720/innerHeight; // raio (em unidades da tela virtual) para o alvo ter ~48px de verdade
const ep=()=>W<700;
const NP=TUN.length;
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2, drag:null, down:false,
    feitos:1, wob:TUN.map(()=>0), fill:0,
    lamps:[], jx:0, jy:0, n2:0, pour:null,
    est:'espera', estT:0, durE:0, rodada:0, sk:0, n3:0 });
  if(n===2){ GS.lamps=[0,1,2,3,4].map(i=>({i,acesa:0,wob:0})); [GS.jx,GS.jy]=jarroCasa(); }
  if(n===3){ GS.est='espera'; GS.estT=-(REC_DUR.r3||5)-.4; }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🧵 '+(g.feitos-1)+' / '+(NP-1)) : (n===2? ('🪔 '+g.n2+' / 5') : ('👂 '+g.n3+' / 4')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
// falas gravadas do próprio filme (Deus, Samuel e Eli), tocadas no jogo
const FALA={ v08:['Deus','Samuel!'], v09:['Samuel','Estou aqui! Eli, o senhor me chamou?'], v10:['Eli','Não chamei, filho. Volte a dormir.'],
  v12:['Eli','Se chamar de novo, diga: “Fala, Senhor, pois o teu servo está ouvindo.”'], v13:['Deus','Samuel! Samuel!'], v14:['Samuel','Fala, Senhor, pois o teu servo está ouvindo!'] };
function falaFilme(k){ const [who,text]=FALA[k]; speak({rec:k,text}); TALK= who==='Samuel'? 'samuel' : (who==='Eli'? 'eli' : null); whoEl.textContent=who; txtEl.textContent=text; subEl.classList.add('on');
  const d=REC_DUR[k]||2; gsubT=d+.6; GS.cool=Math.max(GS.cool,d); return d; }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); TALK=null; $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; return { sx:lx, sy:ly }; }
// largura que aparece de verdade (em pé o canvas virtual é mais largo que a tela)
function vis(){ const vw=Math.min(W,720*innerWidth/innerHeight); return [W/2-vw/2, W/2+vw/2, vw]; }

/* ----- fase 1: a túnica (ligar pontos) ----- */
function tunLayout(){ const [v0,v1,vw]=vis(); if(ep()) return { cx:W/2, cy:H*.44, R:Math.min(vw*.4,H*.23), ana:[v0+vw*.15,H*.93], as:1.1, sam:[v0+vw*.86,H*.95], ss:1.5 };
  const dt=deitado(); return { cx:W/2+vw*.07, cy:H*(dt? .55 : .43), R:Math.min(vw*.22,H*(dt? .29 : .26)), ana:[v0+vw*.14,H*(dt? .92 : .9)], as:dt? 1.6 : 2.0, sam:[v1-vw*.1,H*.95], ss:dt? 1.9 : 2.3 }; }
function pontoXY(i){ const L=tunLayout(); return [L.cx+TUN[i][0]*L.R, L.cy+TUN[i][1]*L.R]; }
const RP=()=>Math.max(30,RMIN());
function costura(w){ const g=GS; if(g.feitos>=NP || g.finished) return false; const [x,y]=pontoXY(g.feitos); if(Math.hypot(w.sx-x,w.sy-y)>RP()) return false;
  g.feitos++; hud(); pluck(67+(g.feitos%6)*2,.06); if(g.feitos>=NP) finishPhase(); else if(g.feitos===Math.ceil(NP/2)) gsay('s2','Isso! A costura já está na metade!'); return true; }

/* ----- fase 2: as lamparinas (arrastar o óleo) ----- */
function lampPos(i){ const [v0,v1,vw]=vis(); if(ep()){ const L=[[.18,.3],[.5,.25],[.82,.3],[.32,.47],[.68,.47]][i]; return [v0+vw*L[0],H*L[1]]; } const dt=deitado(); return [v0+vw*(.14+.18*i), H*(dt? .34 : .38)+(i%2? H*.07 : 0)]; }
function jarroCasa(){ return ep()? [W/2,H*.7] : [W/2,H*(deitado()? .76 : .77)]; }
const RL=()=>Math.max(44,RMIN()), RJ=()=>Math.max(52,RMIN()*1.2), LS=()=>ep()? 1.5 : (deitado()? 1.7 : 2.2);

/* ----- fase 3: quem chamou? (ouvir e responder) ----- */
function quarto(){ const [v0,v1,vw]=vis(); if(ep()) return { eli:[v0+vw*.3,H*.47], es:1.0, mat:[v0+vw*.62,H*.75], ms:1.75, lamp:[v0+vw*.8,H*.47], ls:.75 };
  const dt=deitado(), s=dt? 1.45 : 1.8, fy=H*(dt? .82 : .8); return { eli:[v0+vw*.2,fy], es:s, mat:[v0+vw*.72,fy], ms:s, lamp:[v0+vw*.46,fy-6], ls:s*.7 }; }
function samPos(){ const Q=quarto(), k=ease(clamp(GS.sk,0,1)), ax=Q.eli[0]+(ep()? 62 : 120)*Q.es, ay=Q.eli[1]+(ep()? 10 : 4); return [lerp(Q.mat[0],ax,k), lerp(Q.mat[1],ay,k), lerp(Q.ms,Q.es,k)]; }
function samCentro(){ const Q=quarto(); return [Q.mat[0]+6*Q.ms, Q.mat[1]-26*Q.ms]; }
const RS=()=>Math.max(64,RMIN()*1.4);
function botao(){ const [v0,v1,vw]=vis(); const h=Math.max(84,RMIN()*2.2), w=Math.min(vw*.8,Math.max(330,h*3.8)); return { x:W/2, y:H*(ep()? .17 : (deitado()? .3 : .28)), w, h }; }
function novaRodada(){ const g=GS; g.rodada++; g.est='chama'; g.estT=0; g.durE=Math.max(1.8,falaFilme(g.rodada<4? 'v08' : 'v13')+.6); }
function p3Update(dt){ const g=GS; g.estT+=dt;
  if(g.est==='espera'){ if(g.estT>0 && g.banner<=0) novaRodada(); }
  else if(g.est==='chama'){ if(g.estT>g.durE){ g.estT=0; if(g.rodada<4){ g.est='acorda'; if(g.rodada===1) gsay('q1','Quem chamou? Toque no Samuel!',true); } else { g.est='botao'; gsay('q2','Agora é com você: toque no botão Fala, Senhor!',true); } } }
  else if(g.est==='corre'){ g.sk=Math.min(1,g.sk+dt/1.8); if(g.sk>=1){ g.est='samfala'; g.estT=0; g.durE=falaFilme('v09')+.3; } }
  else if(g.est==='samfala'){ if(g.estT>g.durE){ g.est='elifala'; g.estT=0; g.durE=falaFilme('v10')+.3; } }
  else if(g.est==='elifala'){ if(g.estT>g.durE){ g.estT=0; if(g.rodada===3){ g.est='conselho'; g.durE=falaFilme('v12')+.4; } else g.est='volta'; } }
  else if(g.est==='conselho'){ if(g.estT>g.durE){ g.est='volta'; g.estT=0; } }
  else if(g.est==='volta'){ g.sk=Math.max(0,g.sk-dt/1.8); if(g.sk<=0){ g.n3++; hud(); g.est='dorme'; g.estT=0; pluck(76,.05); } }
  else if(g.est==='dorme'){ if(g.estT>1.6) novaRodada(); }
  else if(g.est==='responde'){ if(g.estT>g.durE){ g.n3=4; hud(); finishPhase(); } } }

function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ if(g.finished || g.feitos>=NP) return { tap:[], r:RP() }; return { tap:[pontoXY(g.feitos)], r:RP() }; }
  if(g.phase===2){ const L=g.lamps.find(l=>!l.acesa); if(g.finished || !L || g.pour || g.drag) return { drag:[], r:RJ() }; return { drag:[[[g.jx,g.jy], lampPos(L.i)]], r:RJ() }; }
  if(g.finished) return { tap:[], r:RS() };
  if(g.est==='acorda') return { tap:[samCentro()], r:RS() };
  if(g.est==='botao'){ const b=botao(); return { tap:[[b.x,b.y]], r:b.h/2 }; }
  return { tap:[], r:RS() }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS; if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ g.down=true; if(costura(w)) return;
    for(let i=g.feitos+1;i<NP;i++){ const [x,y]=pontoXY(i); if(Math.hypot(w.sx-x,w.sy-y)<RP()*.9){ g.wob[i]=.5; g.badBy[0]+=.15; pluck(52,.05); gsay('s3','Siga os números! Toque no pontinho que está brilhando.'); break; } } return; }
  if(g.phase===2){ if(g.pour) return; if(Math.hypot(w.sx-g.jx,w.sy-g.jy)<RJ()*1.3){ g.drag={ox:g.jx-w.sx, oy:g.jy-w.sy}; pluck(72,.04); } return; }
  const [cx,cy]=samCentro(), dS=Math.hypot(w.sx-cx,w.sy-cy), Q=quarto(), dE=Math.hypot(w.sx-Q.eli[0],w.sy-(Q.eli[1]-40*Q.es));
  if(g.est==='acorda'){ if(dS<=RS()*1.15){ g.est='corre'; g.estT=0; [72,76,79].forEach((m,i)=>pluck(m,.05,i*.08)); }
    else if(dE<100*Q.es){ g.badBy[2]+=.2; pluck(52,.05); gsay('q4','Esse é o Eli. Toque no Samuel!'); } return; }
  if(g.est==='botao'){ const b=botao(); if(Math.abs(w.sx-b.x)<b.w/2+8 && Math.abs(w.sy-b.y)<b.h/2+8){ g.est='responde'; g.estT=0; g.durE=falaFilme('v14')+.8; [72,76,79,84].forEach((m,i)=>pluck(m,.06,i*.1)); }
    else if(dS<=RS()*1.15 || dE<100*Q.es){ g.badBy[2]+=.1; gsay('q2','Agora é com você: toque no botão Fala, Senhor!'); } } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game') return; const g=GS, w=toWorld(e);
  if(g.phase===1 && g.down && g.banner<=1.6) costura(w); // passar o dedo de ponto em ponto também costura
  if(g.phase===2 && g.drag){ g.jx=w.sx+g.drag.ox; g.jy=w.sy+g.drag.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS; g.down=false; if(g.phase!==2 || !g.drag) return; g.drag=null;
  let best=null, bd=RL()*1.9; for(const L of g.lamps){ if(L.acesa) continue; const [lx,ly]=lampPos(L.i), d=Math.hypot(g.jx-lx,g.jy-ly); if(d<bd){ bd=d; best=L; } }
  if(best){ g.pour={L:best,t:0}; pluck(67,.05); }
  else { const perto=g.lamps.some(L=>{ const [lx,ly]=lampPos(L.i); return Math.hypot(g.jx-lx,g.jy-ly)<RL()*1.9; }); if(!perto){ g.badBy[1]+=.15; gsay('l3','Leve o óleo até uma lamparina apagada!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('s4','A túnica ficou pronta! Que presente bonito da mamãe Ana!',true); g.fimFala=Math.max(3.4,(REC_DUR.s4||3)+.8); }
  else if(g.phase===2){ gsay('l4','Todas as lamparinas estão acesas! A casa de Deus ficou iluminada!',true); g.fimFala=Math.max(3.4,(REC_DUR.l4||3)+.8); }
  else { g.fimFala=.4; } }
function gameUpdate(dt){ const g=GS; if(g.lw!==W){ g.lw=W; g.drag=null; g.down=false; if(g.phase===2 && !g.pour) [g.jx,g.jy]=jarroCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0){ subEl.classList.remove('on'); TALK=null; } } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; g.fill=Math.min(1,g.fill+dt*.8); if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>g.fimFala && g.fimFala<1){ g.fimFala=Math.max(5,(REC_DUR.q3||3)+2); gsay('q3','Samuel ouviu a voz de Deus! Muito bem!',true); }
    if(g.phase===3 && g.fimFala>=1 && g.finT>g.fimFala && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=1?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_samuel_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ g.wob=g.wob.map(v=>Math.max(0,v-dt)); }
  if(g.phase===2){ for(const L of g.lamps){ if(L.wob>0) L.wob-=dt; if(L.acesa>0) L.acesa=Math.min(1,L.acesa+dt*1.5); }
    if(g.pour){ const p=g.pour, [lx,ly]=lampPos(p.L.i), s=LS(); p.t+=dt; g.jx=lerp(g.jx,lx-10*s,.25); g.jy=lerp(g.jy,ly-44*s,.25);
      if(p.t>.9){ p.L.acesa=.01; g.n2++; hud(); [79,83,86].forEach((m,i)=>pluck(m,.06,i*.1)); g.pour=null; if(g.n2>=5) finishPhase(); else if(g.n2===1) gsay('l1','Acendeu! Que luz bonita!',true); else if(g.n2===3) gsay('l2','Muito bem! Faltam só duas!',true); } }
    else if(!g.drag){ const [hx,hy]=jarroCasa(); g.jx=lerp(g.jx,hx,.2); g.jy=lerp(g.jy,hy,.2); } }
  if(g.phase===3 && !g.finished) p3Update(dt);
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
function paredeLinho(k){ // parede de cortinas de linho; k: 0 noite .. 1 claro
  ctx.fillStyle=vgrad(0,H,[[0,mix('#34345a','#f4e6c4',k)],[1,mix('#24223c','#dcc89c',k)]]); ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=k>.5? 'rgba(150,120,80,.16)' : 'rgba(10,10,30,.22)'; ctx.lineWidth=3; for(let x=0;x<W;x+=46){ ctx.beginPath(); ctx.moveTo(x,0); ctx.quadraticCurveTo(x+10,H*.4,x,H*.84); ctx.stroke(); }
  [['#3f6ac0',0],['#7a4aa8',1],['#c0403a',2]].forEach(([c,i])=>{ ctx.fillStyle=mix(c,'#1a1a30',.45*(1-k)); ctx.fillRect(0,H*.035+i*12,W,12); });
  ctx.fillStyle=vgrad(H*.84,H,[[0,mix('#4a3e44','#c8a878',k)],[1,mix('#2e2630','#a88858',k)]]); ctx.fillRect(0,H*.84,W,H*.16); }
function desenhaFase1(){ const g=GS, L=tunLayout(), [v0,v1,vw]=vis(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  ctx.fillStyle=vgrad(0,H,[[0,'#f2dfba'],[1,'#dcc094']]); ctx.fillRect(0,0,W,H); ctx.fillStyle=vgrad(H*.86,H,[[0,'#b8946a'],[1,'#94704a']]); ctx.fillRect(0,H*.86,W,H*.14);
  if(!ep()){ const wx=v0+vw*(ep()? .84 : .9), wy=H*(ep()? .1 : .14), ww=ep()? 46 : 70; ctx.save(); rr(wx-ww,wy-ww*.6,ww*2,ww*1.5,ww); ctx.clip(); ctx.fillStyle=vgrad(wy-ww,wy+ww,[[0,'#7cc6ec'],[1,'#e8f4f8']]); ctx.fillRect(wx-ww,wy-ww,ww*2,ww*2); ell(wx,wy+ww*.8,ww*1.2,ww*.4,'#a8c080'); ctx.restore(); ctx.strokeStyle='#9a7a52'; ctx.lineWidth=6; rr(wx-ww,wy-ww*.6,ww*2,ww*1.5,ww); ctx.stroke(); }
  // o tecido, com o molde tracejado
  ctx.save(); samuelTunicaPath(L.cx,L.cy,L.R); ctx.fillStyle='rgba(255,253,246,.6)'; ctx.fill(); ctx.setLineDash([10,10]); ctx.strokeStyle='rgba(90,120,170,.45)'; ctx.lineWidth=3; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  if(g.finished) samuelTunica(L.cx,L.cy,L.R,ease(g.fill));
  // a costura feita
  ctx.save(); ctx.strokeStyle='#3a64a8'; ctx.lineWidth=Math.max(5,L.R*.035); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.setLineDash([L.R*.07,L.R*.05]); ctx.beginPath();
  for(let i=0;i<g.feitos;i++){ const [x,y]=pontoXY(i); if(i) ctx.lineTo(x,y); else ctx.moveTo(x,y); } if(g.feitos>=NP) ctx.quadraticCurveTo(L.cx,L.cy-L.R*.6,L.cx-.24*L.R,L.cy-.9*L.R); ctx.stroke(); ctx.restore();
  if(!g.finished){ const [ax,ay]=pontoXY(g.feitos-1), [bx,by]=pontoXY(g.feitos); ctx.save(); ctx.globalAlpha=.4+.25*Math.sin(G*5); ctx.strokeStyle='#ffffff'; ctx.lineWidth=4; ctx.setLineDash([4,10]); ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke(); ctx.restore(); }
  // pontinhos numerados
  const r=Math.max(15,RP()*.5); for(let i=0;i<NP;i++){ const [x0,y]=pontoXY(i), feito=i<g.feitos, prox=i===g.feitos && !g.finished, x=x0+(g.wob[i]>0? Math.sin(G*50)*5 : 0);
    if(g.finished && i>0) continue;
    if(prox){ glow(x,y,r*3,'#fff4c0',.55); ctx.save(); ctx.strokeStyle='#f2a020'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(x,y,r*(1.3+.15*Math.sin(G*6)),0,7); ctx.stroke(); ctx.restore(); }
    ell(x,y,r,r, feito? '#3a64a8' : (prox? '#f2c24a' : '#fffdf6')); ctx.strokeStyle= feito? '#24408a' : '#c8922a'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke();
    if(!g.finished) txt2(String(i+1),x,y+r*.38,Math.round(r*1.05),feito? '#ffffff' : '#5a3a10'); }
  // a agulha, no último ponto costurado
  if(!g.finished){ const [nx,ny]=pontoXY(g.feitos-1), b=Math.sin(G*5)*4; ctx.save(); ctx.translate(nx+r*.9,ny-r*1.2+b); ctx.rotate(.7); ctx.fillStyle='#d8d8e4'; ctx.beginPath(); ctx.moveTo(0,-r*1.4); ctx.lineTo(r*.18,r*.9); ctx.lineTo(-r*.18,r*.9); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#8a8aa0'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.ellipse(0,r*.55,r*.08,r*.2,0,0,7); ctx.stroke(); ctx.restore(); }
  // Ana costurando (e o Samuel, quando a túnica fica pronta)
  const [ax,ay]=L.ana; samuelBanco(ax,ay,L.as*.75); person('ana',ax,ay-18*L.as*.75,{pose:'sit',dir:1,s:L.as});
  if(g.finished){ const a=Math.min(1,g.finT*1.5); ctx.save(); ctx.globalAlpha=a; person('samuel',L.sam[0],L.sam[1],{pose:'armsup',dir:-1,s:L.ss}); ctx.restore(); brilhos(L.cx,L.cy,L.R,6); coracoes(L.cx,L.cy-L.R*.8,3); } }
function desenhaFase2(){ const g=GS, s=LS(), k=g.n2/5; LIGHT.dx=1; LIGHT.rim='#ffd890'; LIGHT.rimA=.6;
  paredeLinho(.15+.85*ease(k));
  for(const L of g.lamps){ const [x,y]=lampPos(L.i), sh=L.wob>0? Math.sin(G*50)*4 : 0; ctx.fillStyle='#8a6a44'; ctx.fillRect(x-4*s,y+10*s,8*s,H*.86-(y+10*s)); rr(x-22*s,y+6*s,44*s,9*s,4); ctx.fill(); ctx.fillRect(x-14*s,H*.85,28*s,6);
    if(!L.acesa){ ctx.save(); ctx.globalAlpha=.45+.25*Math.sin(G*4+L.i); ctx.strokeStyle='#fff7d0'; ctx.lineWidth=3; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.arc(x,y-4*s,RL()*.95,0,7); ctx.stroke(); ctx.restore(); }
    else glow(x+12*s,y-24*s,120*s,'#ffc060',.3*L.acesa);
    samuelLamparina(x-6*s+sh,y+6*s,s,L.acesa); }
  // o jarro de óleo
  const p=g.pour, arr=!!g.drag, R=RJ()*(arr? 1.08 : 1), js=R/40;
  if(!p && !arr){ ell(g.jx,g.jy,R,R,'rgba(255,253,246,.8)'); ctx.strokeStyle=OURO; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(g.jx,g.jy,R,0,7); ctx.stroke(); glow(g.jx,g.jy,R*1.4,'#fff7d0',.15+.1*Math.sin(G*4)); }
  const inc= p? 1.15*ease(clamp(p.t/.35,0,1)) : 0; samuelJarro(g.jx,g.jy,js*.9,inc);
  if(p && p.t>.3){ const [lx,ly]=lampPos(p.L.i), mx=g.jx+Math.cos(inc-Math.PI/2)*36*js*.9, my=g.jy+Math.sin(inc-Math.PI/2)*36*js*.9; for(let i=0;i<5;i++){ const q=((G*2.2+i/5)%1); ell(lerp(mx,lx-8*s,q),lerp(my,ly-12*s,q)+Math.sin(q*Math.PI)*6,3.5*s,4.5*s,'#f2c24a'); } }
  if(g.finished){ const a=Math.min(1,g.finT); glow(W/2,H*.4,W*.6,'#fff0c0',.25*a); brilhos(W/2,H*.35,W*.3,8); } }
function desenhaFase3(){ const g=GS, Q=quarto(); LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.55;
  paredeLinho(0);
  samuelCandelabro(Q.lamp[0],Q.lamp[1],Q.ls,1); glow(Q.lamp[0],Q.lamp[1]-60*Q.ls,320*Q.ls,'#ffb860',.16);
  const fora=['corre','samfala','elifala','conselho','volta'].includes(g.est), eliAcordado=['samfala','elifala','conselho'].includes(g.est) || (g.est==='corre' && g.sk>.75) || (g.est==='volta' && g.sk>.5);
  eliNaCama(Q.eli[0],Q.eli[1],Q.es,eliAcordado);
  samuelEsteira(Q.mat[0],Q.mat[1],Q.ms);
  const ouve=g.est==='responde'||g.finished;
  if(ouve){ godRays(Q.mat[0],0,H*.9,.22,G,'#fff0c0'); glow(Q.mat[0],Q.mat[1]-60*Q.ms,200*Q.ms,'#fff4c8',.35); }
  if(fora){ const [sx,sy,s2]=samPos(); person('samuel',sx,sy,{pose: (g.est==='corre'||g.est==='volta')? 'walk' : (g.est==='samfala'? 'open' : 'stand'),dir: g.est==='volta'? 1 : -1,s:s2}); }
  else if(ouve) samuelNaEsteira(Q.mat[0],Q.mat[1],Q.ms,'ora');
  else samuelNaEsteira(Q.mat[0],Q.mat[1],Q.ms,(g.est==='acorda'||g.est==='botao')? 'senta' : 'dorme');
  if(g.est==='espera'||g.est==='dorme') samuelZzz(Q.mat[0]+40*Q.ms,Q.mat[1]-50*Q.ms,1);
  if(!fora && !eliAcordado) samuelZzz(Q.eli[0]-20*Q.es,Q.eli[1]-80*Q.es,.6);
  // a voz que chama (para quem não ouve bem: a palavra aparece também)
  if(g.est==='chama'){ const k=Math.min(1,g.estT*2), sx=Q.lamp[0], sy=Q.lamp[1]-170*Q.ls; glow(sx,sy,240,'#fff4c8',.35*k); samuelOndas(sx,sy,Q.mat[0],Q.mat[1]-30*Q.ms,k);
    samuelGrito(g.rodada<4? 'Samuel!' : 'Samuel! Samuel!',W/2,H*(deitado()? .4 : (ep()? .17 : .22)),ep()? 40 : 54,k); }
  if(g.est==='acorda'){ const [cx,cy]=samCentro(), R=RS(); ctx.save(); ctx.globalAlpha=.5+.3*Math.sin(G*5); ctx.strokeStyle='#fff7d0'; ctx.lineWidth=5; ctx.setLineDash([12,10]); ctx.beginPath(); ctx.arc(cx,cy,R*(1+.06*Math.sin(G*5)),0,7); ctx.stroke(); ctx.restore(); interrog(cx-30*Q.ms,cy-46*Q.ms,1,1); }
  if(g.est==='botao'){ const b=botao(), pul=1+.04*Math.sin(G*5); ctx.save(); ctx.translate(b.x,b.y); ctx.scale(pul,pul); glow(0,0,b.w*.7,'#fff0c0',.35); ctx.fillStyle=vgrad(-b.h/2,b.h/2,[[0,'#f6cf6a'],[1,'#d89a30']]); rr(-b.w/2,-b.h/2,b.w,b.h,b.h/2); ctx.fill(); ctx.strokeStyle='#fff7d0'; ctx.lineWidth=4; rr(-b.w/2+3,-b.h/2+3,b.w-6,b.h-6,b.h/2-3); ctx.stroke();
    ctx.font='800 '+Math.round(b.h*.42)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffffff'; ctx.strokeStyle='rgba(90,50,10,.4)'; ctx.lineWidth=5; ctx.strokeText('👂 Fala, Senhor!',0,b.h*.15); ctx.fillText('👂 Fala, Senhor!',0,b.h*.15); ctx.restore(); }
  if(ouve){ brilhos(Q.mat[0],Q.mat[1]-70*Q.ms,70*Q.ms,6); if(g.finished) coracoes(Q.mat[0],Q.mat[1]-90*Q.ms,3); } }
function gameDraw(){ const g=GS, [v0,v1,vw]=vis();
  if(g.phase===1) desenhaFase1(); else if(g.phase===2) desenhaFase2(); else desenhaFase3();
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? '👆 Toque nos pontinhos, em ordem' : (g.phase===2? (g.drag||g.pour? '' : '👆 Arraste o óleo até a lamparina') : (g.est==='acorda'? '👆 Toque no Samuel' : (g.est==='espera'||g.est==='dorme'? '👂 Escute...' : '')));
    if(msg){ const my= deitado()? H*.955 : (ep()? (g.phase===1? H*.185 : H*.1+10) : H*.12); /* celular deitado: a legenda fica no alto, a dica vai para baixo */ ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,vw-40), by=innerHeight<=520? H*.56 : H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_samuel_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
