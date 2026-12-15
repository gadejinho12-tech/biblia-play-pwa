//@@CAST
  jaco:{ robe:['#8a6ab0','#5a4280'], sash:'#e8c86a', skin:['#e2ab7c','#c48a5a'], hair:'#e8e4dc', scarf:'#c9a878', beard:true, beardC:'#f4f1ea', s:1 },
  joseMenino:{ robe:['#f4efe2','#d8ceb8'], sash:'#c0483a', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', tunica:true, s:.8 },
  joseEgito:{ robe:['#fbf8ee','#ddd4bf'], sash:'#e8b83a', skin:['#f0c39a','#d69b6c'], hair:'#4a3320', colar:true, s:1 },
  farao:{ robe:['#fbf8ee','#e4dac0'], sash:'#3f6fc8', skin:['#d8a07a','#b07850'], hair:'#1a120c', nemes:true, colar:true, s:1.06 },
  mercador:{ robe:['#c9b48a','#9a845a'], sash:'#c0503a', skin:['#c98f62','#a8714a'], hair:'#241b14', scarf:'#e8e0c8', beard:true, beardC:'#241b14', s:1 },
  mercador2:{ robe:['#a8c4d8','#6a8aa8'], sash:'#e8c86a', skin:['#b07850','#8a5a3a'], hair:'#1a120c', scarf:'#f0e4c8', s:.95 },
  egipcio1:{ robe:['#fbf8ee','#ddd4bf'], sash:'#5fb85a', skin:['#c98f62','#a8714a'], hair:'#1a120c', s:.9 },
  egipcio2:{ robe:['#fbf8ee','#ddd4bf'], sash:'#e8503a', skin:['#b07850','#8a5a3a'], hair:'#241b14', s:.86 },
  irmao1:{ robe:['#c9a46a','#8a6a3a'], sash:'#6b4423', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', s:1.02 },
  irmao2:{ robe:['#8fa86a','#5f7a42'], sash:'#6b4423', skin:['#e8b48a','#c98f62'], hair:'#5a3a22', beard:true, beardC:'#5a3a22', s:1 },
  irmao3:{ robe:['#d0786a','#a04a3e'], sash:'#e8c86a', skin:['#e2ab7c','#c48a5a'], hair:'#241b14', s:.97 },
  irmao4:{ robe:['#7fa8d8','#4a76b0'], sash:'#f4f1e8', skin:['#c98f62','#a8714a'], hair:'#1a120c', beard:true, beardC:'#1a120c', s:1 },
  irmao5:{ robe:['#b8a0d0','#8a6aa8'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', cap:'#a87848', s:.95 },
  irmao6:{ robe:['#e8b860','#b8862e'], sash:'#7a5a3a', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#4a3a2a', s:.98 },
  irmao7:{ robe:['#7fc4c0','#3f8a86'], sash:'#6b4423', skin:['#e8b48a','#c98f62'], hair:'#4a3320', s:.94 },
  irmao8:{ robe:['#a8b878','#78884a'], sash:'#c0503a', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#241b14', s:1 },
  irmao9:{ robe:['#ec9fa6','#b8687a'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', s:.93 },
  irmao10:{ robe:['#9ab0c8','#5e7a98'], sash:'#e8c86a', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', scarf:'#e8d4a8', s:.96 },
  irmao11:{ robe:['#ffd27a','#d9a441'], sash:'#5f9a4c', skin:['#f6cfa6','#e2ab7c'], hair:'#6b4423', s:.74 },
//@@SCENES
/* ===== José e a Túnica Colorida: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520; // celular deitado
const TCORES=['#e8503a','#f29a2e','#f2d04a','#5fb85a','#3f8fd8','#9a5ad0']; // as cores da túnica
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n,s){ s=s||1; for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18*s+(i-(n-1)/2)*26*s,y-k*90*s,(7+(i%2)*3)*s,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
function zzz(x,y,s,ph){ for(let i=0;i<3;i++){ const k=((G*.5+i/3+(ph||0))%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.9; ctx.font='800 '+Math.round((14+i*4)*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffffff'; ctx.strokeStyle='rgba(43,58,85,.55)'; ctx.lineWidth=3*s; const zx=x+k*26*s+Math.sin(G*2+i)*4*s, zy=y-k*50*s; ctx.strokeText('z',zx,zy); ctx.fillText('z',zx,zy); ctx.restore(); } }
function interrog(x,y,s,ph){ const b=Math.sin(G*3+(ph||0))*4; ctx.save(); ctx.translate(x,y+b); ctx.scale(s,s); ell(0,0,17,17,'rgba(255,253,246,.95)'); ctx.font='800 26px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText('?',0,9); ctx.restore(); }
// a túnica colorida (solta): forma em T com mangas; cores = faixas de cima para baixo
function tunicaForma(){ ctx.beginPath(); ctx.moveTo(-18,-60); ctx.lineTo(-50,-47); ctx.lineTo(-44,-25); ctx.lineTo(-27,-31); ctx.lineTo(-31,40); ctx.lineTo(31,40); ctx.lineTo(27,-31); ctx.lineTo(44,-25); ctx.lineTo(50,-47); ctx.lineTo(18,-60); ctx.quadraticCurveTo(0,-47,-18,-60); ctx.closePath(); }
function tunicaObj(x,y,s,rot,cores){ cores=cores||TCORES; ctx.save(); ctx.translate(x,y); ctx.rotate(rot||0); ctx.scale(s,s); softShadow(0,46,44,.18);
  tunicaForma(); ctx.fillStyle='#fbf7ee'; ctx.fill(); ctx.save(); ctx.clip(); const h=100/cores.length; cores.forEach((c,i)=>{ ctx.fillStyle=c||'#fbf7ee'; ctx.fillRect(-60,-60+i*h,120,h+.6); });
  ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(-60,-60,40,100); ctx.restore();
  tunicaForma(); ctx.strokeStyle='rgba(90,60,40,.55)'; ctx.lineWidth=3/Math.max(.5,s*.6); ctx.stroke(); ctx.restore(); }
// tenda de pastor (pano listrado, estacas e cordas)
function tenda(x,y,s,c1,c2,listra){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,170,.25);
  ctx.strokeStyle='#8a6a4a'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-122,-82); ctx.lineTo(-176,0); ctx.moveTo(122,-82); ctx.lineTo(176,0); ctx.stroke(); ell(-176,0,4,3,'#6b4a2a'); ell(176,0,4,3,'#6b4a2a');
  ctx.beginPath(); ctx.moveTo(-140,0); ctx.lineTo(-126,-86); ctx.quadraticCurveTo(-70,-126,0,-118); ctx.quadraticCurveTo(70,-126,126,-86); ctx.lineTo(140,0); ctx.closePath(); ctx.fillStyle=vgrad(-126,0,[[0,c1],[1,c2]]); ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle=listra; for(let k=-130;k<140;k+=52) ctx.fillRect(k,-130,13,130); ctx.fillStyle='rgba(255,240,200,.18)'; ctx.fillRect(-140,-130,280,26); ctx.restore();
  ctx.fillStyle='rgba(50,30,18,.78)'; ctx.beginPath(); ctx.moveTo(-34,0); ctx.lineTo(-28,-72); ctx.quadraticCurveTo(0,-86,28,-72); ctx.lineTo(34,0); ctx.closePath(); ctx.fill();
  ctx.fillStyle=c1; ctx.beginPath(); ctx.moveTo(28,-72); ctx.quadraticCurveTo(54,-40,44,-6); ctx.lineTo(32,-4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(0,-118); ctx.lineTo(0,-142); ctx.stroke(); ctx.restore(); }
function rebanho(L){ L.forEach(([x,y,s],i)=>animal('ovelha',x,y,s||.8,i%2?1:-1,i*1.3)); }
function fundoCanaa(tarde){ layer(0,()=>{ meadowSky(tarde? .75 : 1); sunDisk2(tarde? 380 : -380,tarde? -150 : -290,tarde? 44 : 34); for(let i=0;i<4;i++) cloud(((i*380+G*6)%1600)-800,-310+(i%2)*50,1,'#ffffff','#e6eef4',.8); });
  layer(.3,()=>{ ridge(-20,90,.004,3,'#b8c89a','#a8b888',2400); });
  layer(.6,()=>{ ridge(0,46,.007,1,'#a8c47a','#8aa860',2000); }); }
function chaoCanaa(){ ground('#a8c86a','#7a9a48'); }
// o buraco seco (sem água): borda de pedras
function buracoFundo(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(let i=0;i<9;i++){ const a=Math.PI+Math.PI*(i/8); shade(Math.cos(a)*80,Math.sin(a)*24,13-(i%2)*3,8,'#c4b4a4','#8a7a6a'); }
  ell(0,0,72,21,'#5a4630'); ell(0,3,62,16,'#2e2218'); ctx.restore(); }
function buracoFrente(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(let i=0;i<9;i++){ const a=Math.PI*(i/8); shade(Math.cos(a)*80,Math.sin(a)*24,15-(i%2)*3,10,'#c4b4a4','#8a7a6a'); } ctx.restore(); }
// Egito
function piramide(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#ecd29a'; ctx.beginPath(); ctx.moveTo(-160,0); ctx.lineTo(0,-170); ctx.lineTo(50,0); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#c8a46a'; ctx.beginPath(); ctx.moveTo(0,-170); ctx.lineTo(160,0); ctx.lineTo(50,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(150,110,60,.25)'; ctx.lineWidth=2; for(let k=1;k<6;k++){ const yy=-k*28, f=1-k*28/170; ctx.beginPath(); ctx.moveTo(-160*f,yy); ctx.lineTo(50*f,yy); ctx.lineTo(160*f,yy); ctx.stroke(); } ctx.restore(); }
function palmeira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#9a6a3a'; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(10,-80,4,-160); ctx.stroke();
  ctx.strokeStyle='rgba(90,60,30,.35)'; ctx.lineWidth=2; for(let i=1;i<9;i++){ const yy=-i*18; ctx.beginPath(); ctx.moveTo(-5+i*.6,yy); ctx.lineTo(7+i*.6,yy-3); ctx.stroke(); }
  const sw=Math.sin(G*1.2+x*.01)*.05; for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*.5+sw; ctx.save(); ctx.translate(4,-160); ctx.rotate(a); ell(40,8,44,11,i%2?'#5f9a4c':'#6aa653',.25); ctx.restore(); }
  ell(0,-152,8,7,'#8a5a2a'); ell(9,-150,7,6,'#7a4a22'); ctx.restore(); }
function fundoEgito(){ layer(0,()=>{ sky('#7cc0ec','#f4dcae','#fbe2b0'); sunDisk2(380,-300,40); for(let i=0;i<3;i++) cloud(((i*520+G*4)%1600)-800,-330+(i%2)*40,.9,'#ffffff','#f2e6d8',.6); });
  layer(.25,()=>{ piramide(-430,-6,1.3); piramide(-230,-2,.8); piramide(520,-6,1.05); });
  layer(.45,()=>{ ridge(0,26,.004,2,'#e8cc8a','#d8b470',2400); ctx.fillStyle='rgba(90,160,200,.55)'; ctx.fillRect(-2400,-4,4800,8); }); }
function chaoEgito(){ ctx.fillStyle=vgrad(0,320,[[0,'#ecd49c'],[1,'#c8a868']]); ctx.fillRect(-2600,0,5200,900); for(let i=0;i<26;i++) ell(-1300+((i*173)%2600),14+((i*37)%160),6+(i%3)*3,2.4,'rgba(150,120,80,.22)'); }
// trigo: um feixe amarrado
function feixe(x,y,s,rot,a){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot||0); ctx.scale(s,s); if(a!=null) ctx.globalAlpha*=a;
  ctx.strokeStyle='#c8962e'; ctx.lineWidth=3; ctx.lineCap='round'; for(let i=-5;i<=5;i++){ ctx.beginPath(); ctx.moveTo(i*3,36); ctx.quadraticCurveTo(i*1.2,4,i*5,-28); ctx.stroke(); }
  for(let i=-5;i<=5;i++){ ell(i*5.2,-36+Math.abs(i)*1.6,4,10,i%2?'#f2c94c':'#e8b83a',i*.08); }
  ctx.fillStyle='#a8703a'; rr(-13,-2,26,9,3); ctx.fill(); ctx.restore(); }
// celeiro do Egito (cúpula de barro); cheio 0..1 aparece pela janela
function celeiro(x,y,s,cheio,brilho){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,130,.28);
  const corpo=()=>{ ctx.beginPath(); ctx.moveTo(-92,0); ctx.lineTo(-92,-110); ctx.quadraticCurveTo(-92,-214,0,-218); ctx.quadraticCurveTo(92,-214,92,-110); ctx.lineTo(92,0); ctx.closePath(); };
  if(brilho) glow(0,-110,200,'#fff4b0',brilho);
  corpo(); ctx.fillStyle=vgrad(-218,0,[[0,'#f2dcaa'],[1,'#c8a470']]); ctx.fill();
  ctx.save(); corpo(); ctx.clip(); ctx.strokeStyle='rgba(150,110,60,.22)'; ctx.lineWidth=2; for(let yy=-20;yy>-220;yy-=22){ ctx.beginPath(); ctx.moveTo(-100,yy); ctx.lineTo(100,yy); ctx.stroke(); } ctx.fillStyle='rgba(255,255,255,.16)'; ctx.fillRect(-92,-220,30,220); ctx.restore();
  // janela comprida: mostra o trigo subindo
  ctx.fillStyle='#6a4a32'; rr(-26,-178,52,150,24); ctx.fill(); if(cheio>0){ ctx.save(); rr(-26,-178,52,150,24); ctx.clip(); const hh=150*clamp(cheio,0,1); ctx.fillStyle=vgrad(-28-hh,-28,[[0,'#ffe07a'],[1,'#d8a838']]); ctx.fillRect(-30,-28-hh,60,hh+2); for(let i=0;i<7;i++) ell(-18+((i*13)%36),-30-hh+4+((i*7)%10),5,3,'rgba(255,250,210,.6)'); ctx.restore(); }
  ctx.strokeStyle='#e8c070'; ctx.lineWidth=4; rr(-26,-178,52,150,24); ctx.stroke();
  ctx.fillStyle='#8a6a4a'; rr(-20,-26,40,26,6); ctx.fill(); ell(0,-216,18,7,'#d8b880'); ctx.restore(); }
function sacos(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(const [dx,dy,k] of [[-34,0,1],[34,2,1],[0,-30,.95]]){ shade(dx,dy-24*k,28*k,26*k,'#e8d8b0','#b8a070'); ctx.fillStyle='#b8a070'; rr(dx-9*k,dy-54*k,18*k,8*k,3); ctx.fill(); ell(dx,dy-56*k,10*k,5*k,'#f2c94c'); } ctx.restore(); }
// sala do palácio do faraó (colunas de lótus, faixas pintadas); noite: janela com a lua
function coluna(x,s){ ctx.save(); ctx.translate(x,0); ctx.scale(s,s); ctx.fillStyle=vgrad(-400,0,[[0,'#f2e2bc'],[1,'#d8be8a']]); ctx.fillRect(-26,-380,52,380);
  for(const yy of [-300,-200,-90]){ ctx.fillStyle='#3f6fc8'; ctx.fillRect(-26,yy,52,8); ctx.fillStyle='#e8503a'; ctx.fillRect(-26,yy+8,52,5); }
  ctx.fillStyle='#5fb85a'; ctx.beginPath(); ctx.moveTo(-26,-380); ctx.quadraticCurveTo(-56,-420,-48,-440); ctx.lineTo(48,-440); ctx.quadraticCurveTo(56,-420,26,-380); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#2f8a4a'; ctx.lineWidth=3; for(const dx of [-24,0,24]){ ctx.beginPath(); ctx.moveTo(dx*.5,-382); ctx.lineTo(dx,-436); ctx.stroke(); } ctx.fillStyle='#e8c86a'; ctx.fillRect(-52,-452,104,14); ctx.restore(); }
function salaEgito(noite){ ctx.fillStyle=noite? vgrad(-500,0,[[0,'#2e3a6a'],[1,'#4a4a7a']]) : vgrad(-500,0,[[0,'#f4e4bc'],[1,'#e2c890']]); ctx.fillRect(-1800,-900,3600,900);
  // faixa de cima e de baixo
  const fx=(y,h)=>{ for(let x=-1800;x<1800;x+=40){ ctx.fillStyle=['#3f6fc8','#e8c86a','#e8503a','#e8c86a'][((x/40)%4+4)%4]; ctx.fillRect(x,y,40,h); } };
  ctx.save(); if(noite) ctx.globalAlpha=.55; fx(-430,16); fx(-58,10); ctx.restore();
  if(noite){ ctx.fillStyle='#16204a'; rr(-120,-380,240,250,110); ctx.fill(); ctx.save(); rr(-120,-380,240,250,110); ctx.clip(); stars(1,G); ell(50,-320,20,20,'#f6f2dc'); ell(58,-324,17,17,'#16204a'); ctx.fillStyle='#24305a'; ctx.beginPath(); ctx.moveTo(-130,-130); ctx.lineTo(-60,-190); ctx.lineTo(10,-130); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.strokeStyle='#e8c86a'; ctx.lineWidth=6; rr(-120,-380,240,250,110); ctx.stroke(); }
  ctx.fillStyle=noite? vgrad(0,300,[[0,'#3a3a62'],[1,'#22224a']]) : vgrad(0,300,[[0,'#e8d0a0'],[1,'#c8a470']]); ctx.fillRect(-1800,0,3600,900);
  ctx.strokeStyle=noite? 'rgba(255,255,255,.06)' : 'rgba(150,110,60,.2)'; ctx.lineWidth=2; for(let x=-1800;x<1800;x+=90){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x*1.4,300); ctx.stroke(); } }
function trono(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,90,.3); ctx.fillStyle='#c8a04a'; rr(-70,-8,140,14,4); ctx.fill();
  ctx.fillStyle=vgrad(-150,0,[[0,'#f2c94c'],[1,'#c8962e']]); rr(-40,-150,80,120,14); ctx.fill(); ctx.fillStyle='#3f6fc8'; rr(-28,-136,56,90,10); ctx.fill(); ctx.fillStyle='#e8c86a'; for(let i=0;i<3;i++) ell(0,-118+i*26,6,6,'#e8c86a');
  ctx.fillStyle=vgrad(-50,0,[[0,'#f2c94c'],[1,'#b8862e']]); rr(-46,-46,92,40,8); ctx.fill(); ctx.restore(); }
function cama(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,170,.3); ctx.fillStyle='#c8962e'; for(const lx of [-140,130]) rr(lx,-46,12,46,4), ctx.fill();
  ctx.fillStyle=vgrad(-70,-40,[[0,'#f2c94c'],[1,'#c8962e']]); rr(-150,-62,300,20,8); ctx.fill(); ctx.fillStyle='#f6f0e0'; rr(-146,-76,292,18,9); ctx.fill(); shade(-118,-82,30,12,'#ffffff','#e0d8c8'); ctx.restore(); }
function cobertor(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=vgrad(-100,-60,[[0,'#5a8ad8'],[1,'#3a62a8']]); rr(-80,-98,210,38,16); ctx.fill(); ctx.fillStyle='#e8c86a'; for(let i=0;i<6;i++) ell(-60+i*34,-79,4,4,'#e8c86a'); ctx.restore(); }
// vaquinhas do sonho: gordinhas (contentes) ou magrinhas (tristinhas)
function vaca(x,y,s,gorda,dir,ph){ dir=dir||1; const t=G+(ph||0), w=Math.sin(t*3)*3; ctx.save(); ctx.translate(x,y); ctx.scale(dir*s,s); softShadow(0,2,40,.22);
  const bw=gorda? 40 : 30, bh=gorda? 25 : 13, c1=gorda? '#fbf6ee' : '#e8ddd0', c2=gorda? '#d8ccbc' : '#b8a898';
  ctx.strokeStyle=gorda? '#c8b8a6' : '#a89888'; ctx.lineWidth=gorda? 7 : 5; ctx.lineCap='round'; [-24,-12,14,24].forEach((lx,i)=>{ const xx=lx*(gorda? 1 : .85); ctx.beginPath(); ctx.moveTo(xx,-30); ctx.lineTo(xx+(i%2? w : -w)*.4,0); ctx.stroke(); });
  ctx.strokeStyle=c2; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-bw+2,-44); ctx.quadraticCurveTo(-bw-10,-36+w,-bw-8,-22); ctx.stroke();
  shade(0,-40,bw,bh,c1,c2);
  if(gorda){ ell(-14,-48,11,8,'#7a5a46'); ell(14,-34,9,6,'#7a5a46'); } else { ctx.strokeStyle='rgba(120,100,80,.45)'; ctx.lineWidth=1.6; for(let k=-2;k<=2;k++){ ctx.beginPath(); ctx.moveTo(k*8,-49); ctx.quadraticCurveTo(k*8+3,-40,k*8,-31); ctx.stroke(); } }
  const hx=bw+4, hy=gorda? -54 : -48; ell(hx-13,hy-6,7,3.5,c2,-.4); shade(hx,hy,14,13,c1,c2); ell(hx+7,hy+7,9,7,'#f2c0b0'); ell(hx+5,hy+7,1.5,1.5,'#7a4a3a'); ell(hx+10,hy+7,1.5,1.5,'#7a4a3a');
  ell(hx-3,hy-4,2.4,2.6,'#2c2018'); ell(hx+6,hy-4,2.4,2.6,'#2c2018');
  ctx.strokeStyle='#e8d8a8'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.moveTo(hx-5,hy-11); ctx.quadraticCurveTo(hx-9,hy-20,hx-3,hy-22); ctx.moveTo(hx+5,hy-11); ctx.quadraticCurveTo(hx+9,hy-20,hx+13,hy-20); ctx.stroke();
  ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.5; ctx.beginPath(); if(gorda) ctx.arc(hx+7,hy+9,3,.2*Math.PI,.8*Math.PI); else ctx.arc(hx+7,hy+14,3,1.2*Math.PI,1.8*Math.PI); ctx.stroke(); ctx.restore(); }
// balão do sonho (nuvem com bolinhas até quem sonha)
function balaoSonho(x,y,w,h,a,de){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); for(let i=0;i<14;i++){ const an=i/14*Math.PI*2; ctx.moveTo(x+Math.cos(an)*w+30,y+Math.sin(an)*h); ctx.arc(x+Math.cos(an)*w,y+Math.sin(an)*h,30,0,7); } ctx.fill(); ell(x,y,w,h,'rgba(255,253,246,.96)');
  if(de) for(let i=0;i<3;i++){ const k=(i+1)/4; ell(lerp(x,de[0],k+.1),lerp(y+h,de[1],k+.1),12-i*3,10-i*2.5,'rgba(255,253,246,.96)'); } ctx.restore(); }
// faraó deitado (dormindo de barriga para cima, cabeça para a esquerda)
function faraoDorme(x,y){ ctx.save(); ctx.translate(x,y); ctx.rotate(-Math.PI/2); person('farao',0,0,{pose:'sleep',dir:1}); ctx.restore(); }
// mercado (fase 3)
function jarro(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,40,.25); ctx.fillStyle=vgrad(-92,0,[[0,'#e8945a'],[1,'#b0602e']]); ctx.beginPath(); ctx.moveTo(-14,-92); ctx.lineTo(14,-92); ctx.quadraticCurveTo(12,-78,30,-66); ctx.quadraticCurveTo(52,-40,26,-6); ctx.lineTo(16,0); ctx.lineTo(-16,0); ctx.lineTo(-26,-6); ctx.quadraticCurveTo(-52,-40,-30,-66); ctx.quadraticCurveTo(-12,-78,-14,-92); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#f2d8a0'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-36,-44); ctx.quadraticCurveTo(0,-36,36,-44); ctx.stroke(); ctx.strokeStyle='#3f6fc8'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-34,-34); ctx.quadraticCurveTo(0,-26,34,-34); ctx.stroke(); ell(0,-92,16,5,'#c87a44'); ell(-16,-60,6,16,'rgba(255,255,255,.18)'); ctx.restore(); }
function cesto(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,60,.25); for(const [fx,fy,c] of [[-26,-60,'#e8503a'],[-6,-66,'#f29a2e'],[14,-62,'#9a5ad0'],[30,-58,'#5fb85a'],[2,-56,'#f2d04a']]) ell(fx,fy,12,12,c);
  ctx.fillStyle=vgrad(-56,0,[[0,'#d8a868'],[1,'#a8763a']]); ctx.beginPath(); ctx.moveTo(-56,-56); ctx.lineTo(56,-56); ctx.lineTo(44,0); ctx.lineTo(-44,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(110,70,30,.45)'; ctx.lineWidth=2; for(let yy=-46;yy<0;yy+=10){ ctx.beginPath(); ctx.moveTo(-54+(yy+56)*.2,yy); ctx.lineTo(54-(yy+56)*.2,yy); ctx.stroke(); } ctx.restore(); }
function barraca(x,y,s,c){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,90,.25); ctx.strokeStyle='#7a5a3a'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-80,0); ctx.lineTo(-80,-168); ctx.moveTo(80,0); ctx.lineTo(80,-168); ctx.stroke();
  for(let i=0;i<6;i++){ ctx.fillStyle=i%2? '#fbf7ee' : c; ctx.beginPath(); ctx.moveTo(-96+i*32,-168); ctx.lineTo(-64+i*32,-168); ctx.lineTo(-64+i*32,-140); ctx.quadraticCurveTo(-80+i*32,-130,-96+i*32,-140); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle=vgrad(-74,0,[[0,'#c89a62'],[1,'#8a6a3a']]); rr(-86,-74,172,74,6); ctx.fill(); ctx.fillStyle='#a8804e'; ctx.fillRect(-86,-74,172,10);
  for(let i=0;i<5;i++) ell(-56+i*28,-80,11,9,['#f2c94c','#e8503a','#5fb85a','#f29a2e','#f2c94c'][i]); ctx.restore(); }
function mureta(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,80,.25); ctx.fillStyle=vgrad(-80,0,[[0,'#e8d0a0'],[1,'#c0a070']]); rr(-74,-80,148,80,6); ctx.fill();
  ctx.strokeStyle='rgba(140,100,60,.35)'; ctx.lineWidth=2; for(let r=0;r<4;r++){ const yy=-80+r*20; ctx.beginPath(); ctx.moveTo(-74,yy); ctx.lineTo(74,yy); ctx.stroke(); for(let x2=-74+(r%2)*22;x2<74;x2+=44){ ctx.beginPath(); ctx.moveTo(x2,yy); ctx.lineTo(x2,yy+20); ctx.stroke(); } } ctx.restore(); }
function sacoPilha(x,y,s){ sacos(x,y,s*1.05); }
function casinha(x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(x-w/2,y-h,w,h); ctx.fillStyle='rgba(0,0,0,.08)'; ctx.fillRect(x-w/2,y-h,w,8); ctx.fillStyle='#6a4a32'; rr(x-12,y-36,24,36,10); ctx.fill(); ctx.fillStyle='#4a3a2a'; ctx.fillRect(x-w/3,y-h+22,14,14); ctx.fillRect(x+w/3-14,y-h+22,14,14); }
const bob=(ph)=>Math.sin(G*1.2+(ph||0))*3;
const falaDe=()=>SCRIPT[P.idx] && SCRIPT[P.idx].talk;
// ----- cenas -----
SC.canaa = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; setCam([-40,-170,zc(1.0,460)],[0,-160,zc(1.1,400)],t/9);
  fundoCanaa();
  layer(1,()=>{ chaoCanaa(); tenda(280,-46,.6,'#7a5a42','#5a3e2a','#e8c86a'); tenda(-320,-30,.72,'#6a4a3a','#4a3020','#c0503a');
    rebanho([[-470,-24,.7],[60,-30,.72],[150,-22,.75],[420,-16,.8],[-560,-6,.8]]);
    person('irmao2',360,-10,{pose:'hold',dir:-1,s:.86}); person('irmao4',450,-4,{pose:'stand',dir:-1,s:.86,ph:1}); person('irmao3',-500,-2,{pose:'walk',dir:1,s:.86,ph:2});
    person('jaco',-170,12,{pose:'sit',dir:1}); person('joseMenino',-60,16,{pose:'stand',dir:-1,tunica:false});
    rebanho([[60,30,.9],[150,24,.85],[240,36,.9]]); }); };
SC.presente = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.65; const ep=W<700, k=ss(2.4,4.2,t), tem=k>=1, jx=lerp(220,70,ss(0,2.2,t));
  if(ep) setCam([0,-140,zc(1.4,170)],[0,-140,zc(1.45,165)],t/8); else setCam([-20,-150,zc(1.3,300)],[0,-145,zc(1.45,250)],t/8);
  fundoCanaa();
  layer(1,()=>{ chaoCanaa(); tenda(-270,-24,.85,'#6a4a3a','#4a3020','#c0503a'); rebanho([[290,-14,.8],[370,-4,.75]]);
    person('jaco',-70,6,{pose: k<1? 'hold' : 'open',dir:1});
    person('joseMenino',jx,10,{pose: t<2.2? 'walk' : (tem? 'armsup' : 'stand'),dir:-1,tunica:tem});
    if(!tem){ const tx=lerp(-34,jx,k), ty=lerp(-62,-30,k)-Math.sin(k*Math.PI)*40; tunicaObj(tx,ty,lerp(.55,.42,k),Math.sin(G*2)*.08*(1-k)); brilhos(tx,ty,40,3); }
    else { brilhos(jx,-50,60,5); } }); };
SC.tunica = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, fala=TALK==='joseMenino';
  if(ep) setCam([20,-120,zc(1.6,140)],[40,-120,zc(1.65,135)],t/7); else setCam([-30,-135,zc(1.45,240)],[0,-130,zc(1.6,210)],t/7);
  fundoCanaa();
  layer(1,()=>{ chaoCanaa(); tenda(-330,-24,.85,'#6a4a3a','#4a3020','#c0503a'); rebanho([[300,-10,.8]]);
    person('jaco',-110,4,{pose:'open',dir:1}); coracoes(-110,-130,3);
    const hop=Math.abs(Math.sin(G*4))*(fala? 6 : 2); person('joseMenino',60,10-hop,{pose: fala? 'armsup' : 'open',dir: Math.sin(G*.9)>-.6? -1 : 1}); brilhos(60,-55,70,6); }); };
SC.ciume = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  if(ep) setCam([-250,-140,zc(1.3,180)],[250,-140,zc(1.25,200)],ss(.5,5.5,t)); else setCam([-150,-160,zc(1.1,400)],[90,-155,zc(1.15,380)],t/7);
  fundoCanaa();
  layer(1,()=>{ chaoCanaa(); tenda(-420,-30,.8,'#6a4a3a','#4a3020','#c0503a'); rebanho([[-40,-24,.7],[20,-12,.72]]);
    person('jaco',-330,8,{pose:'stand',dir:1}); person('joseMenino',-230,12,{pose:'open',dir:1}); brilhos(-230,-50,40,3);
    [['irmao5',150,-4],['irmao3',220,-12],['irmao1',290,-6],['irmao2',360,-14],['irmao4',420,-2]].forEach(([id,x,y],i)=>person(id,x,y+16,{pose:'stand',dir:-1,sad:true,ph:i}));
    cloud(290,-190,.45,'#c8ccd6','#9aa0b0',.85); }); };
SC.campo = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, k=ss(0,7,t), jx=lerp(-520,-260,k);
  if(ep) setCam([-330,-140,zc(1.25,190)],[220,-140,zc(1.25,200)],ss(1,5.5,t)); else setCam([-80,-160,zc(1.0,440)],[-20,-155,zc(1.05,420)],t/8);
  fundoCanaa();
  layer(1,()=>{ chaoCanaa(); rebanho([[-140,-30,.7],[-80,-22,.72],[360,-26,.75],[440,-14,.8],[20,-10,.8]]);
    person('irmao6',120,-6,{pose:'sit',dir:-1}); person('irmao8',400,0,{pose:'sit',dir:-1,ph:2});
    person('irmao2',250,4,{pose:'stand',dir:-1,ph:1}); person('irmao4',330,10,{pose:'stand',dir:-1,ph:3});
    person('irmao1',180,14,{pose: TALK==='irmaos'? 'point' : 'stand',dir:-1}); person('irmao3',300,22,{pose:'stand',dir:-1,ph:4});
    person('joseMenino',jx,12,{pose: k<1? 'walk' : 'open',dir:1}); brilhos(jx,-50,46,4);
    rebanho([[-30,40,.9],[60,46,.85]]); }); };
SC.buraco = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  if(t<4.8){ setCam([0,-100,zc(1.6,190)],[0,-92,zc(1.75,170)],t/4.8);
    fundoCanaa();
    layer(1,()=>{ chaoCanaa(); rebanho([[-260,-10,.8],[230,-6,.8],[300,4,.75]]); buracoFundo(0,10,1);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0,10,66,18,0,0,7); ctx.rect(-66,-200,132,210); ctx.clip(); person('joseMenino',0,58,{pose:'lookup',dir:1,tunica:false,sad:true}); ctx.restore();
      buracoFrente(0,10,1); glow(0,-120,120,'#fff4c8',.25); }); return; }
  const k=ss(4.8,12.5,t), cx=lerp(-260,420,k);
  cam.x=cx-40; cam.y=-160; cam.z=zc(1.1,ep? 230 : 380);
  fundoCanaa(true);
  layer(1,()=>{ chaoCanaa(); rebanho([[-520,-20,.7],[-440,-8,.75]]);
    camel(cx+170,0,.95,1,true,'mercador'); person('joseMenino',cx+20,10,{pose:'walk',dir:1,tunica:false,sad:true});
    person('mercador2',cx-80,4,{pose:'walk',dir:1,ph:1}); camel(cx-230,-4,.9,1,true,'mercador'); }); };
SC.deus_com = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700;
  setCam([0,-150,zc(1.15,ep? 220 : 300)],[0,-140,zc(1.45,200)],t/6);
  fundoEgito();
  layer(1,()=>{ chaoEgito(); palmeira(-300,0,1); palmeira(330,-10,.9); palmeira(-420,10,.8);
    godRays(0,-560,640,.28*ss(.5,2,t),G,'#fff0c0'); glow(0,-90,220,'#fff4c8',.35*ss(.5,2,t));
    person('joseMenino',0,10,{pose:'pray',dir:1,tunica:false,s:1.12}); brilhos(0,-80,90,5); if(t>2.5) coracoes(0,-150,3); }); };
SC.sonho = t=>{ LIGHT.dx=1; LIGHT.rim='#c8d0ff'; LIGHT.rimA=.45; const ep=W<700, k=ss(4.6,5.8,t);
  const dz=deitado()? .74 : 1; // celular deitado: a legenda fica no alto, então o balão desce e a câmera se afasta
  const dy=dz<1? -160 : 0; setCam([0,-205+dy,zc(1.05,330)*dz],[0,-210+dy,zc(1.12,320)*dz],t/9);
  layer(0,()=>{ salaEgito(true); });
  layer(.85,()=>{ coluna(-470,1); coluna(470,1); });
  layer(1,()=>{ cama(0,0,1.05); faraoDorme(60,-112); cobertor(0,0,1.05); zzz(-130,-150,1,0);
    const bx=0, by=dz<1? -265 : -340, bw=ep? 270 : 300, bh=ep? 115 : (dz<1? 85 : 105); balaoSonho(bx,by,bw,bh,ss(.3,1.3,t),[-110,-150]);
    ctx.save(); ctx.globalAlpha=ss(.3,1.3,t); ctx.beginPath(); ctx.ellipse(bx,by,bw,bh,0,0,7); ctx.clip(); ctx.fillStyle=vgrad(by-bh,by+bh,[[0,'#cfe8f4'],[.6,'#e6f4e0'],[1,'#a8c86a']]); ctx.fillRect(bx-bw,by-bh,bw*2,bh*2);
      ctx.fillStyle='rgba(90,160,200,.5)'; ctx.fillRect(bx-bw,by+bh*.55,bw*2,8);
      const n=7, gap=(bw*2-60)/n; for(let i=0;i<n;i++){ const cx=bx-bw+30+gap*(i+.5), cy=by+bh*.5+((i%2)*10), walk=Math.sin(G*2+i)*2;
        ctx.save(); ctx.globalAlpha*=1-k; vaca(cx,cy+walk,.62,true,1,i); ctx.restore(); ctx.save(); ctx.globalAlpha*=k; vaca(cx,cy+walk,.62,false,1,i); ctx.restore(); }
    ctx.restore(); }); };
SC.explica = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700;
  const dz=deitado()? .74 : 1;
  if(ep) setCam([50,-180,zc(1.15,250)],[50,-180,zc(1.2,240)],t/9); else { const dy=dz<1? -160 : 0; setCam([40,-190+dy,zc(1.05,340)*dz],[40,-185+dy,zc(1.15,310)*dz],t/9); }
  layer(0,()=>{ salaEgito(false); });
  layer(.85,()=>{ coluna(-480,1); coluna(520,1); });
  layer(1,()=>{ trono(230,0,1); person('farao',230,-6,{pose:'sit',dir:-1}); person('egipcio1',360,8,{pose:'stand',dir:-1});
    person('joseEgito',-60,10,{pose: TALK==='joseEgito'? (Math.sin(G*1.3)>0? 'open' : 'point') : 'stand',dir:1,colar:false});
    const n=7, a=ss(.6,4.5,t), b=ss(7,8.5,t), bx=40, by=dz<1? -250 : -330; balaoSonho(bx,by,ep? 200 : 240,ep? 90 : (dz<1? 62 : 80),ss(.2,.8,t),[-40,-150]);
    for(let i=0;i<n;i++){ const q=clamp(a*n-i,0,1); if(q<=0) continue; const fx=bx-(ep? 168 : 190)+i*(ep? 56 : 63), fy=by+10+Math.sin(G*2+i)*4; feixe(lerp(fx,bx,b),lerp(fy,by,b),.62*q*(1-b*.6),Math.sin(G+i)*.1,1-b); }
    if(b>0){ ctx.save(); ctx.globalAlpha=b; celeiro(bx,by+70,.62*b,b,.3); ctx.restore(); }
    brilhos(bx,by,120,4); }); };
SC.governa = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, k=ss(.8,2.6,t), tem=k>=1;
  if(ep) setCam([60,-150,zc(1.35,200)],[40,-150,zc(1.3,210)],t/8); else setCam([60,-160,zc(1.2,330)],[40,-155,zc(1.25,320)],t/8);
  layer(0,()=>{ salaEgito(false); });
  layer(.85,()=>{ coluna(-480,1); coluna(540,1); });
  layer(1,()=>{ trono(340,-30,.9); person('egipcio1',-330,-6,{pose: tem? 'armsup' : 'stand',dir:1}); person('egipcio2',-260,0,{pose: tem? 'armsup' : 'stand',dir:1,ph:1}); person('egipcio2',450,-4,{pose: tem? 'armsup' : 'stand',dir:-1,ph:2});
    person('farao',170,6,{pose: TALK==='farao'? 'open' : 'point',dir:-1});
    person('joseEgito',-40,10,{pose: tem? 'armsup' : 'stand',dir:1,colar:tem});
    if(!tem){ const cx=lerp(130,-40,k), cy=lerp(-80,-64,k)-Math.sin(k*Math.PI)*40; ctx.strokeStyle='#f2c24a'; ctx.lineWidth=6; ctx.beginPath(); ctx.ellipse(cx,cy,14,9,0,0,7); ctx.stroke(); brilhos(cx,cy,30,3); }
    else { brilhos(-40,-70,70,5); coracoes(-40,-150,3); } }); };
SC.chegam = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, k=ss(0,4.6,t), bx=lerp(-640,-60,k), anda=k<1, curva=t>5;
  if(ep) setCam([-300,-140,zc(1.2,200)],[30,-140,zc(1.2,220)],ss(0,6,t)); else setCam([-170,-160,zc(1.0,440)],[0,-155,zc(1.05,410)],t/8);
  fundoEgito();
  layer(1,()=>{ chaoEgito(); celeiro(330,-40,.85,1); celeiro(500,-30,.7,1); sacos(220,-10,.8); palmeira(-460,-20,.85);
    person('egipcio1',300,10,{pose:'stand',dir:-1}); person('joseEgito',170,14,{pose:'stand',dir:-1});
    donkey(bx-360,2,.9,1,anda); sacos(bx-372,-34,.4);
    [['irmao1',0],['irmao2',-70],['irmao4',-140],['irmao3',-210],['irmao6',-280]].forEach(([id,dx],i)=>person(id,bx+dx,12+(i%2)*8,{pose: anda? 'walk' : (curva? 'kneel' : 'stand'),dir:1,ph:i}));
    if(t>5.6){ interrog(bx-30,-130,1,0); interrog(bx-160,-120,.9,1.5); } }); };
SC.revela = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, feliz=t>5;
  if(ep) setCam([110,-140,zc(1.5,160)],[-70,-140,zc(1.3,210)],ss(2,8,t)); else setCam([40,-150,zc(1.3,300)],[-20,-150,zc(1.35,300)],t/9);
  fundoEgito();
  layer(1,()=>{ chaoEgito(); celeiro(420,-40,.8,1); sacos(300,-6,.7);
    [['irmao6',-370,-6],['irmao3',-300,4],['irmao4',-230,-8],['irmao2',-160,6],['irmao1',-90,0]].forEach(([id,x,y],i)=>person(id,x,y+12,{pose: feliz? 'open' : 'stand',dir:1,ph:i}));
    person('joseEgito',110,12,{pose:'open',dir:-1}); brilhos(110,-60,80,5); if(t>3) coracoes(110,-150,3); }); };
SC.abraco = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700, kj=ss(4,8,t), jx=lerp(560,260,kj);
  if(ep) setCam([0,-140,zc(1.35,190)],[60,-140,zc(1.2,230)],t/9); else setCam([0,-150,zc(1.3,300)],[60,-150,zc(1.15,380)],t/9);
  fundoEgito();
  layer(1,()=>{ chaoEgito(); celeiro(-430,-40,.8,1); palmeira(470,-20,.9);
    [['irmao6',-250,-6],['irmao8',-190,-12],['irmao5',150,-10],['irmao7',210,-4],['irmao10',-320,0],['irmao9',280,0]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'armsup',dir:x<0? 1 : -1,ph:i}));
    person('irmao1',-120,6,{pose:'hug',dir:1,ph:1}); person('irmao2',100,8,{pose:'hug',dir:-1,ph:2});
    person('irmao11',-34,14,{pose:'hug',dir:1}); person('joseEgito',22,14,{pose:'hug',dir:-1});
    if(kj>0) person('jaco',jx,16,{pose: kj<1? 'walk' : 'open',dir:-1});
    coracoes(-6,-150,5); brilhos(-6,-80,110,6); }); };
//@@ROTEIRO
const CH=[ 'A túnica colorida', 'Levado para longe', 'O sonho do faraó', 'José perdoa' ];
const N=(t)=>({who:'Narrador',text:t}), JM=t=>({who:'José',text:t,talk:'joseMenino'}), JE=t=>({who:'José',text:t,talk:'joseEgito'}), IRM=t=>({who:'Irmãos',text:t,talk:'irmaos'}), FAR=t=>({who:'Faraó',text:t,talk:'farao'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'presente', ...N('Jacó tinha doze filhos. Ele deu para José uma túnica linda, de muitas cores. (Gênesis 37:3)')},
  {sc:'tunica', ...JM('Obrigado, papai! Olha quantas cores!')},
  {sc:'ciume', ...N('Os irmãos ficaram com ciúme de José. (Gênesis 37:4)')},
  {card:1},
  {sc:'campo', ...IRM('Lá vem o José, o sonhador! (Gênesis 37:19)')},
  {sc:'buraco', ...N('Os irmãos colocaram José num buraco seco, e depois venderam José para uns viajantes, que o levaram para o Egito. (Gênesis 37:24, 28)')},
  {sc:'deus_com', ...N('Mas Deus estava com José, mesmo longe de casa. (Gênesis 39:2)')},
  {card:2},
  {sc:'sonho', ...N('Um dia, o faraó, o rei do Egito, teve um sonho estranho: sete vacas gordas e sete vacas magrinhas. (Gênesis 41:1-4)')},
  {sc:'explica', ...JE('Deus está avisando, ó faraó: vão ter sete anos de muita comida e depois sete anos de fome. Guarde comida agora! (Gênesis 41:25-36)')},
  {sc:'governa', ...FAR('Ninguém é tão sábio como você! Você vai cuidar de todo o Egito! (Gênesis 41:39-41)')},
  {card:3},
  {sc:'chegam', ...N('Veio a fome, e os irmãos de José foram ao Egito comprar comida. Eles não reconheceram José! (Gênesis 42:6-8)')},
  {sc:'revela', ...JE('Sou eu, José, o irmão de vocês! Não fiquem tristes. Deus me mandou na frente para salvar a vida de muita gente. (Gênesis 45:4-5)')},
  {summary:true, sc:'abraco', ...N('José abraçou os irmãos e chorou de alegria. Ele perdoou todos. Depois, o papai Jacó também veio, e a família ficou junta de novo! (Gênesis 45:14-15; 46:29; 50:19-21)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], canaa:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  presente:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]], tunica:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  ciume:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], campo:[[57,60,64],[60,64,67],[55,59,62],[57,60,64]], buraco:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  deus_com:[[60,64,67,72],[65,69,72,76],[62,66,69,74],[67,71,74,79]], sonho:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[57,60,64,69]],
  explica:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], governa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  chegam:[[57,60,64],[60,64,67],[55,59,62],[57,60,64]], revela:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]],
  abraco:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: A Túnica de José (3 fases, cada uma de um jeito) =================
   Fase 1 · Pinte a túnica: toque numa cor e depois numa faixa da túnica (6 faixas). No fim, José veste a túnica com as cores da criança.
   Fase 2 · Guarde o trigo: feixes de trigo caem do céu; arraste cada um para o celeiro, contando até 7 (os 7 anos de fartura).
   Fase 3 · Ache os irmãos: 11 irmãos espiam escondidos no mercado do Egito; toque em cada um (contando até 11). No fim, todos se abraçam.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Pinte a túnica', voice:['r1','Agora é a sua vez! Fase um: toque numa cor, e depois toque na túnica para pintar.'] },
  { name:'Fase 2 · Guarde o trigo', voice:['r2','Fase dois: o trigo está caindo do céu! Arraste cada feixe de trigo para o celeiro.'] },
  { name:'Fase 3 · Ache os irmãos', voice:['r3','Fase três: os irmãos de José estão escondidos no mercado. Toque em cada um!'] },
];
const CONTA=[ {voice:['k1','Um!']}, {voice:['k2','Dois!']}, {voice:['k3','Três!']}, {voice:['k4','Quatro!']}, {voice:['k5','Cinco!']},
  {voice:['k6','Seis!']}, {voice:['k7','Sete!']}, {voice:['k8','Oito!']}, {voice:['k9','Nove!']}, {voice:['k10','Dez!']}, {voice:['k11','Onze!']} ];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2, drag:null,
    cor:-1, faixas:[null,null,null,null,null,null], n1:0, pinta:null,
    feixes:[], n2:0, criados:0, prox:0,
    irmaos:[], n3:0, ajuda:0 });
  cam.x=0; cam.y=-150; cam.z=1;
  if(n===3) GS.irmaos=[...Array(11).keys()].map(i=>({i, achou:false, k:0}));
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🎨 '+g.n1+' / 6') : (n===2? ('🌾 '+g.n2+' / 7') : ('👀 '+g.n3+' / 11')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }
function horizonte(){ return W<700? H*.27 : H*.3; }
// fundos do jogo (em coordenadas da tela): 'canaa' (campo com tendas), 'campo' (plantação do Egito), 'mercado'
function fundoJogo(hz,tipo){ const u=U(), egito=tipo!=='canaa';
  ctx.fillStyle=vgrad(0,hz,egito? [[0,'#7cc0ec'],[1,'#fbe2b0']] : [[0,'#8cd0f2'],[1,'#e8f4f2']]); ctx.fillRect(0,0,W,hz+4);
  glow(W*.84,hz*.42,140*u,'#fff4cc',.6); ell(W*.84,hz*.42,28*u,28*u,'#fff4d0'); cloud(W*.25,hz*.35,.7*u,'#ffffff','#e6eef4',.75); cloud(W*.6,hz*.22,.5*u,'#ffffff','#e6eef4',.6);
  if(egito){ piramide(W*.14,hz+2,.5*u); piramide(W*.3,hz+2,.3*u); piramide(W*.7,hz+2,.36*u); }
  ctx.fillStyle=egito? '#e2c48a' : '#a8c89a'; ctx.beginPath(); ctx.moveTo(0,hz+2); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,hz-14*u-Math.sin(x*.006+1)*10*u-Math.sin(x*.017)*5*u); ctx.lineTo(W,hz+2); ctx.closePath(); ctx.fill();
  if(tipo==='mercado'){ for(let i=0;i<9;i++){ const cx=W*(i+.5)/9, hh=(70+((i*37)%40))*u, ww=(W/9)*.92; casinha(cx,hz+6*u,ww,hh,['#f2dcaa','#ecd29a','#e8c890'][i%3]); } palmeira(W*.05,hz+20*u,.6*u); palmeira(W*.96,hz+20*u,.55*u); }
  ctx.fillStyle=tipo==='canaa'? vgrad(hz,H,[[0,'#a8c86a'],[1,'#6a8a3e']]) : (tipo==='campo'? vgrad(hz,H,[[0,'#d8c47a'],[1,'#a8903e']]) : vgrad(hz,H,[[0,'#ecd49c'],[1,'#c8a868']])); ctx.fillRect(0,hz,W,H-hz);
  if(tipo==='campo'){ ctx.strokeStyle='rgba(120,100,40,.25)'; ctx.lineWidth=3; for(let i=1;i<9;i++){ const yy=hz+(H-hz)*Math.pow(i/9,1.4); ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(W,yy); ctx.stroke(); } }
  if(tipo==='mercado'){ ctx.strokeStyle='rgba(150,120,80,.18)'; ctx.lineWidth=2; for(let i=1;i<7;i++){ const yy=hz+(H-hz)*Math.pow(i/7,1.3); ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(W,yy); ctx.stroke(); } } }
/* ----- fase 1: pinte a túnica ----- */
// a legenda do jogo fica em ~70-84% da altura (em pé e no computador) ou em cima (celular deitado): os alvos ficam fora dela
function tun1(){ if(W<700) return {x:W*.5,y:H*.43,s:Math.min(3,(W-50)/100)}; return {x:W*.44,y:deitado()? H*.6 : H*.5,s:Math.min(deitado()? 3 : 3.3,W*.003)}; }
function paleta(){ const u=U(); if(W<700){ const r=Math.min(27*u,(W-40)/12-3); return TCORES.map((c,i)=>({x:20+(W-40)*(i+.5)/6, y:H*.635, r})); } const r=40*u, y0=deitado()? .42 : .3; return TCORES.map((c,i)=>({x:W*(i%2? .87 : .75), y:H*(y0+Math.floor(i/2)*.18), r})); }
function faixaEm(sx,sy){ const T=tun1(), lx=(sx-T.x)/T.s, ly=(sy-T.y)/T.s; if(ly<-64||ly>44) return -1; if(Math.abs(lx)>(ly<-23? 56 : 36)) return -1; return clamp(Math.floor((ly+60)/(100/6)),0,5); }
function centroFaixa(i){ const T=tun1(), ly=-60+(i+.5)*100/6; return [T.x+(i===0? -30 : 0)*T.s, T.y+ly*T.s]; }
/* ----- fase 2: guarde o trigo ----- */
function celeiro2(){ const u=U(); if(W<700) return {x:W*.74,y:H*.66,s:.5*u}; return deitado()? {x:W*.83,y:H*.86,s:.9*u} : {x:W*.83,y:H*.67,s:.85*u}; }
function zona2(){ if(W<700) return {x0:W*.13,x1:W*.48,y0:H*.4,y1:H*.62}; return deitado()? {x0:W*.1,x1:W*.6,y0:H*.56,y1:H*.86} : {x0:W*.1,x1:W*.6,y0:H*.45,y1:H*.64}; }
const SF2=()=>(W<700? 1 : 1.2)*U();
function noCeleiro(x,y){ const C=celeiro2(); return Math.abs(x-C.x)<120*C.s+24 && y>C.y-250*C.s && y<C.y+40*C.s; }
function novoFeixe(){ const g=GS, Z=zona2(), u=U(); let x=0,y=0; for(let tent=0;tent<16;tent++){ x=lerp(Z.x0,Z.x1,Math.random()); y=lerp(Z.y0,Z.y1,Math.random()); if(g.feixes.every(f=>f.st==='entra'||Math.hypot(f.x-x,f.y-y)>120*u)) break; }
  g.feixes.push({x,y,i:g.criados++,st:'cai',t:0,rot:(Math.random()-.5)*.5}); pluck(84,.03); }
function feixePos(f){ const u=U(); if(f.st==='cai'){ const k=clamp(f.t/1.6,0,1), e=k*k*(3-2*k); return [f.x+Math.sin(f.t*3)*22*u*(1-k), lerp(-70,f.y,e), Math.sin(f.t*3)*.35*(1-k)+f.rot*k]; }
  if(f.st==='chao') return [f.x,f.y+Math.sin(G*2+f.i)*2*u,f.rot];
  if(f.st==='arrasta') return [f.dx,f.dy,0];
  if(f.st==='volta'){ const k=clamp(f.t/.4,0,1); return [lerp(f.ex,f.x,k),lerp(f.ey,f.y,k),f.rot*k]; }
  const C=celeiro2(), k=clamp(f.t/.6,0,1); return [lerp(f.ex,C.x,k),lerp(f.ey,C.y-120*C.s,k)-Math.sin(k*Math.PI)*60*u,k*.6]; }
/* ----- fase 3: ache os irmãos ----- */
function lugares3(){ if(W<700) return [[.2,.39],[.5,.37],[.8,.39],[.2,.53],[.5,.51],[.8,.53],[.2,.67],[.5,.65],[.8,.67],[.17,.96],[.83,.96]];
  if(deitado()) return [[.2,.46],[.5,.44],[.8,.46],[.08,.65],[.3,.66],[.7,.66],[.92,.65],[.18,.85],[.35,.86],[.65,.86],[.82,.85]];
  return [[.2,.44],[.5,.42],[.8,.44],[.08,.61],[.3,.62],[.7,.62],[.92,.61],[.16,.94],[.33,.95],[.67,.95],[.84,.94]]; }
const KIND=['jarro','cesto','barraca','saco','mureta'], OH={jarro:92,cesto:64,barraca:74,saco:78,mureta:80}, MEIA={jarro:40,cesto:58,barraca:88,saco:64,mureta:74};
const BCOR=['#e8503a','#3f8fd8','#5fb85a','#f29a2e','#9a5ad0'];
const SP3=()=>(W<700? .5 : .74)*U();
function lugarIrmao(b){ const L=lugares3()[b.i], s=SP3(), kind=KIND[(b.i*2)%5], x=W*L[0], yb=H*L[1], CS=CAST['irmao'+(b.i+1)].s, oh=OH[kind]*s;
  const espia=-Math.max(0,Math.sin(G*1.7+b.i*1.9))*12*s, yesc=yb-oh-4*s+86*s*CS+espia, lado=L[0]<.5? 1 : -1, k=ease(clamp(b.k,0,1));
  const x2=x+lado*k*(MEIA[kind]+26)*s, y2=lerp(yesc,yb+6*s,k)-Math.sin(k*Math.PI)*34*s;
  return { x:x2, y:y2, hx:x2, hy:y2-86*s*CS, s, kind, ox:x, oy:yb, oh, lado }; }
function joseLugar(){ const u=U(); return W<700? {x:W*.5,y:H*.985,s:.55*u} : (deitado()? {x:W*.5,y:H*.91,s:.8*u} : {x:W*.5,y:H*.95,s:.8*u}); }
function abracoLugar(i){ const J=joseLugar(), u=U(), gap=W<700? Math.min(34*u,(W*.46)/6) : 58*u; if(i===10) return { x:J.x+gap*.8, y:J.y-2*u }; // Benjamim, o caçula, bem juntinho
  const lado=i%2? 1 : -1, ord=Math.floor(i/2)+1+(lado>0? 1 : 0); return { x:J.x+lado*ord*gap, y:J.y-(ord%2)*8*u-4*u }; }
function alvosJogo(){ const g=GS, u=U(); // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const usadas=new Set(g.faixas.filter(Boolean)), livre=TCORES.findIndex(c=>!usadas.has(c)), P1=paleta();
    if(g.cor<0 || (usadas.has(TCORES[g.cor]) && livre>=0)) return { tap:[[P1[livre>=0? livre : 0].x,P1[livre>=0? livre : 0].y]], r:P1[0].r };
    return { tap:g.faixas.map((c,i)=>c? null : centroFaixa(i)).filter(Boolean), r:40*u }; }
  if(g.phase===2){ const C=celeiro2(); return { drag:g.feixes.filter(f=>f.st==='chao'||(f.st==='cai'&&f.t>.9)).map(f=>[feixePos(f).slice(0,2),[C.x,C.y-110*C.s]]), r:46*u }; }
  return { tap:g.irmaos.filter(b=>!b.achou).map(b=>{ const L=lugarIrmao(b); return [L.hx,L.hy]; }), r:50*u }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ const P1=paleta(); for(let i=0;i<6;i++){ if(Math.hypot(w.sx-P1[i].x,w.sy-P1[i].y)<P1[i].r*1.3){ g.cor=i; pluck(64+i*2,.05); return; } }
    const b=faixaEm(w.sx,w.sy); if(b<0){ pluck(55,.02); return; }
    if(g.cor<0){ g.badBy[0]+=.34; pluck(52,.06); gsay('r6','Primeiro, toque numa cor!'); return; }
    const nova=!g.faixas[b]; g.faixas[b]=TCORES[g.cor]; g.pinta={b,t:0}; [72,76,79].forEach((m,i)=>pluck(m+g.cor,.05,i*.07));
    if(nova){ g.n1++; hud(); if(g.n1===2) gsay('r4','Que bonito! Agora escolha outra cor!'); else if(g.n1===5) gsay('r5','Falta só uma faixa!',true); if(g.n1>=6) finishPhase(); } return; }
  if(g.phase===2){ let best=null, bd=64*u; for(const f of g.feixes){ if(f.st!=='cai'&&f.st!=='chao'&&f.st!=='volta') continue; const [x,y]=feixePos(f); const d=Math.hypot(w.sx-x,w.sy-(y-10*u)); if(d<bd){ bd=d; best=f; } }
    if(!best){ pluck(55,.02); return; } const [x,y]=feixePos(best); if(best.st==='cai'){ best.y=Math.max(y,zona2().y0); best.x=x; } best.st='arrasta'; best.dx=x; best.dy=y; g.drag={f:best, ox:x-w.sx, oy:y-w.sy}; pluck(72,.04); return; }
  let best=null, bd=56*u; for(const b of g.irmaos){ if(b.achou) continue; const L=lugarIrmao(b); let d=Math.hypot(w.sx-L.hx,w.sy-L.hy);
    if(Math.abs(w.sx-L.ox)<MEIA[L.kind]*L.s && w.sy<L.oy+4*u && w.sy>L.oy-L.oh-40*L.s) d=Math.min(d,30*u); if(d<bd){ bd=d; best=b; } }
  if(!best){ g.badBy[2]+=.08; pluck(55,.03); return; }
  best.achou=true; best.k=0; g.n3++; g.ajuda=0; g.disse=false; hud(); [79,84].forEach((m,i)=>pluck(m,.06,i*.08)); const c=CONTA[g.n3-1].voice; gsay(c[0],c[1],true);
  if(g.n3>=11) finishPhase(); }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag; if(d.f){ d.f.dx=w.sx+d.ox; d.f.dy=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null;
  if(d.f){ const f=d.f; f.ex=f.dx; f.ey=f.dy; f.t=0;
    if(!noCeleiro(f.dx,f.dy)){ f.st='volta'; g.badBy[1]+=.2; pluck(52,.06); gsay('r7','Leve o trigo até o celeiro!'); return; }
    f.st='entra'; g.n2++; hud(); pluck(72+g.n2,.07); const c=CONTA[g.n2-1].voice; gsay(c[0],c[1],true); if(g.n2>=7) finishPhase(); } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r10','Que túnica linda, cheia de cores!',true); g.fimFala=Math.max(3.4,(REC_DUR.r10||2.5)+1); }
  else if(g.phase===2){ setTimeout(()=>{ if(GS.phase===2) gsay('r11','Sete feixes! O celeiro está cheinho!',true); },(REC_DUR.k7||.8)*1000+150); g.fimFala=Math.max(3.6,(REC_DUR.k7||.8)+(REC_DUR.r11||2.5)+1); }
  else setTimeout(()=>{ if(GS.phase===3) gsay('r9','Você achou os onze irmãos! Agora todos se abraçam!',true); },(REC_DUR.k11||.8)*1000+150); }
function gameUpdate(dt){ const g=GS, u=U(); if(g.lw!==W){ g.lw=W; if(g.drag&&g.drag.f){ g.drag.f.st='volta'; g.drag.f.ex=g.drag.f.dx; g.drag.f.ey=g.drag.f.dy; g.drag.f.t=0; } g.drag=null;
    if(g.phase===2){ const Z=zona2(); for(const f of g.feixes){ f.x=clamp(f.x,Z.x0,Z.x1); f.y=clamp(f.y,Z.y0,Z.y1); } } } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(6,(REC_DUR.r9||3.5)+(REC_DUR.k11||.8)+2.4) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_jose_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1 && g.pinta){ g.pinta.t+=dt; if(g.pinta.t>.8) g.pinta=null; }
  if(g.phase===2){ for(const f of g.feixes) f.t+=dt;
    for(const f of g.feixes){ if(f.st==='cai'&&f.t>1.6){ f.st='chao'; f.t=0; pluck(60,.02); } else if(f.st==='volta'&&f.t>.4){ f.st='chao'; f.t=0; } }
    if(!g.finished && g.banner<1.4){ g.prox-=dt; if(g.prox<=0 && g.criados<7 && g.feixes.filter(f=>f.st!=='entra').length<3){ novoFeixe(); g.prox=.9; } } }
  if(g.phase===3){ for(const b of g.irmaos) if(b.achou) b.k=Math.min(1.5,b.k+dt/.7);
    if(!g.finished && g.banner<1.2){ g.ajuda+=dt; if(g.ajuda>7 && !g.disse){ g.disse=true; gsay('r8','Olha lá! Tem um irmão escondido!'); } } }
}
function gameDraw(){ const g=GS, u=U(), ep=W<700, hz=horizonte(); LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  fundoJogo(hz,['canaa','campo','mercado'][g.phase-1]);
  if(g.phase===1){ const T=tun1(), P1=paleta();
    if(!ep){ tenda(W*.12,hz+60*u,.55*u,'#6a4a3a','#4a3020','#c0503a'); animal('ovelha',W*.3,hz+70*u,.55*u,1,1); animal('ovelha',W*.62,hz+64*u,.5*u,-1,2); }
    // José e Jacó esperando a túnica
    const jx=ep? W*.62 : W*.2, jy=ep? H*.985 : H*.92, js=(ep? .78 : 1.05)*u;
    person('jaco',ep? W*.3 : W*.09,jy-4*u,{pose: g.finished? 'open' : 'stand',dir:1,s:js*.92});
    person('joseMenino',jx,jy-(g.finished? Math.abs(Math.sin(G*5))*8*u : 0),{pose: g.finished? 'armsup' : 'stand',dir:-1,s:js,tunica:g.finished,cores:g.faixas}); if(g.finished){ brilhos(jx,jy-60*js,50*js,4); coracoes(jx,jy-110*js,3,js); }
    // a túnica grande
    glow(T.x,T.y,200*T.s/3.3,'#fff7d0',.25); tunicaObj(T.x,T.y,T.s,0,g.faixas);
    ctx.save(); ctx.translate(T.x,T.y); ctx.scale(T.s,T.s); tunicaForma(); ctx.clip(); ctx.strokeStyle='rgba(90,60,40,.28)'; ctx.lineWidth=1.4; ctx.setLineDash([4,4]); for(let i=1;i<6;i++){ const yy=-60+i*100/6; ctx.beginPath(); ctx.moveTo(-60,yy); ctx.lineTo(60,yy); ctx.stroke(); } ctx.setLineDash([]);
      if(g.cor>=0 && !g.finished) for(let i=0;i<6;i++) if(!g.faixas[i]){ ctx.fillStyle=rgba(TCORES[g.cor],.12+.1*Math.sin(G*5+i)); ctx.fillRect(-60,-60+i*100/6,120,100/6); }
      if(g.pinta){ const k=g.pinta.t/.8; ctx.fillStyle=`rgba(255,255,255,${.5*(1-k)})`; ctx.fillRect(-60,-60+g.pinta.b*100/6,120,100/6); } ctx.restore();
    if(g.pinta){ const [px,py]=centroFaixa(g.pinta.b); brilhos(px,py,50*u,4); }
    if(g.finished) brilhos(T.x,T.y-20*T.s,60*T.s,6);
    // as cores
    for(let i=0;i<6;i++){ const p=P1[i], sel=g.cor===i, r=p.r*(sel? 1.15 : 1)+(sel? Math.sin(G*5)*1.5 : 0); if(sel) glow(p.x,p.y,r*2.2,'#fff7d0',.5);
      ell(p.x,p.y+3*u,r,r,'rgba(40,30,20,.25)'); ell(p.x,p.y,r,r,'#ffffff'); ell(p.x,p.y,r*.82,r*.82,TCORES[i]); ell(p.x-r*.25,p.y-r*.3,r*.22,r*.16,'rgba(255,255,255,.45)');
      if(sel){ ctx.save(); ctx.strokeStyle='#2B3A55'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.arc(p.x,p.y,r+4,0,7); ctx.stroke(); ctx.restore(); } }
    if(g.cor<0 && g.banner<=0){ const p=P1[0], k=(G*.8)%1; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.font=Math.round(40*u)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',p.x+10*u,p.y+p.r+30*u-k*10*u); ctx.restore(); } }
  else if(g.phase===2){ const C=celeiro2(), sf=SF2(); const alvo=g.drag && noCeleiro(g.drag.f.dx,g.drag.f.dy);
    if(!ep) person('joseEgito',C.x-170*C.s,C.y+6*u,{pose: g.finished? 'armsup' : 'point',dir:1,s:.9*u}); else person('joseEgito',W*.5,H*.985,{pose: g.finished? 'armsup' : 'point',dir:1,s:.6*u});
    if(!ep) sacos(C.x+140*C.s,C.y,.7*C.s);
    celeiro(C.x,C.y,C.s,g.n2/7,alvo? .5 : (g.finished? .35+.15*Math.sin(G*4) : 0)); if(g.finished){ brilhos(C.x,C.y-140*C.s,120*C.s,6); }
    for(let i=0;i<7;i++){ const on=i<g.n2, x=C.x+(i-3)*22*C.s, y=C.y+26*C.s; ell(x,y,8*C.s,8*C.s,on? '#f2c94c' : 'rgba(255,255,255,.5)'); }
    for(const f of g.feixes){ if(f.st==='entra' && f.t>.6) continue; const [x,y,rot]=feixePos(f); const arr=f.st==='arrasta';
      if(f.st==='chao'){ glow(x,y,50*u,'#fff7d0',.14+.08*Math.sin(G*4+f.i)); ell(x,y+38*sf,26*sf,6*sf,'rgba(80,60,20,.2)'); }
      feixe(x,y,sf*(arr? 1.15 : (f.st==='entra'? lerp(1,.4,clamp(f.t/.6,0,1)) : 1)),rot); } }
  else { const J=joseLugar(), fimK=g.finished? ss(.3,2,g.finT) : 0;
    // irmãos escondidos (atrás das coisas do mercado) e os que já foram achados
    const lista=g.irmaos.map(b=>({b,L:lugarIrmao(b)})).sort((a,b2)=>a.L.oy-b2.L.oy);
    for(const {b,L} of lista){
      if(!b.achou){ if(g.ajuda>5 && b===g.irmaos.find(q=>!q.achou)){ glow(L.hx,L.hy,70*u,'#fff4b0',.55); brilhos(L.hx,L.hy,40*u,4); }
        person('irmao'+(b.i+1),L.x,L.y,{pose:'stand',dir:L.lado,s:L.s,ph:b.i}); }
      const o=[L.ox,L.oy,L.s]; if(L.kind==='jarro') jarro(...o); else if(L.kind==='cesto') cesto(...o); else if(L.kind==='barraca') barraca(o[0],o[1],o[2],BCOR[b.i%5]); else if(L.kind==='saco') sacoPilha(...o); else mureta(...o);
      if(b.achou && fimK<=0){ const pose=b.k<1? 'walk' : 'armsup'; person('irmao'+(b.i+1),L.x,L.y,{pose,dir:-L.lado,s:L.s,ph:b.i}); if(b.k>=1) coracoes(L.x,L.y-110*L.s,2,L.s*1.4); } }
    if(fimK>0){ for(const b of g.irmaos){ const L=lugarIrmao(b), A=abracoLugar(b.i), x=lerp(L.x,A.x,fimK), y=lerp(L.y,A.y,fimK), s=lerp(L.s,J.s,fimK);
        person('irmao'+(b.i+1),x,y,{pose: fimK<1? 'walk' : (b.i===10||b.i<2? 'hug' : 'armsup'),dir: A.x<J.x? 1 : -1,s,ph:b.i}); } }
    person('joseEgito',J.x,J.y,{pose: fimK>=1? 'hug' : 'open',dir:-1,s:J.s}); glow(J.x,J.y-60*J.s,90*J.s,'#fff4c8',.25);
    if(fimK>=1){ coracoes(J.x,J.y-130*J.s,5,J.s*1.3); brilhos(J.x,J.y-80*J.s,160*J.s,7); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.cor<0? '👆 Toque numa cor' : '👆 Agora toque na túnica') : (g.phase===2? (g.drag? '' : '👆 Arraste o trigo para o celeiro') : '👆 Toque nos irmãos escondidos');
    if(msg){ const my= ep? H*.1+40 : H*.965; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_jose_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
