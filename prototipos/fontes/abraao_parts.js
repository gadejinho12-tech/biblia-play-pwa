//@@CAST
  abraao:{ robe:['#c98a5a','#8a5634'], sash:'#f2c24a', skin:['#e2ab7c','#c48a5a'], hair:'#eeeae2', beard:true, beardC:'#f8f6f0', scarf:'#efe6d2', s:1.02 },
  sara:{ robe:['#c87aa8','#94507a'], sash:'#f4efe2', skin:['#eebd94','#d49a6c'], hair:'#eeeae2', scarf:'#f2e2c4', fringe:'#f2efe8', s:.92 },
  vis1:{ robe:['#f4f0e6','#d4ccb8'], sash:'#5a7ac8', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#4a3424', scarf:'#e4ecf4', s:1 },
  vis2:{ robe:['#f6f2ea','#d8d0bc'], sash:'#e0a830', skin:['#e2ab7c','#c48a5a'], hair:'#4a3320', beard:true, beardC:'#5a3e28', scarf:'#f6ecd6', s:1.02 },
  vis3:{ robe:['#f2eee4','#d0c8b4'], sash:'#6aa86a', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', scarf:'#eef0e2', s:.98 },
  servo1:{ robe:['#8fa86a','#5f7a42'], sash:'#f2e8d0', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', cap:'#d8c49a', s:.96 },
  serva:{ robe:['#e88a6a','#b85a3e'], sash:'#f2e8d0', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', scarf:'#f2e2c4', s:.88 },
  menino:{ robe:['#6a9ad8','#4170b0'], sash:'#f4efe2', skin:['#e8b48a','#c98f62'], hair:'#4a2e1c', s:.64 },
//@@SCENES
/* ===== Abraão e as estrelas: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(Math.min(W,720*innerWidth/innerHeight)/2-16)/(ZOOM*PZ()*hw));
const OURO='#f2c24a';
const deitado=()=>innerHeight<=520; // celular deitado
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// risadinhas que sobem ("hi hi")
function risos(x,y,a,txt){ if(a<=0) return; for(let i=0;i<3;i++){ const k=((G*.5+i/3)%1); ctx.save(); ctx.globalAlpha=a*Math.sin(k*Math.PI); ctx.font='800 '+Math.round(16+k*8)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=4; ctx.strokeStyle='rgba(255,253,246,.9)'; const tx=x+(i-1)*22+Math.sin(G*3+i)*6, ty=y-k*70; ctx.strokeText(txt||'hi',tx,ty); ctx.fillStyle='#c0507a'; ctx.fillText(txt||'hi',tx,ty); ctx.restore(); } }
// balãozinho de pensamento com um desenho dentro
function balao(x,y,r,a,dentro,rabo){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.96)';
  ctx.beginPath(); ctx.ellipse(x,y,r*1.25,r,0,0,7); ctx.fill(); const [tx,ty]=rabo||[x-r*.6,y+r*1.3]; ell(lerp(x,tx,.55),lerp(y,ty,.55),r*.16,r*.13,'rgba(255,253,246,.96)'); ell(tx,ty,r*.09,r*.08,'rgba(255,253,246,.96)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(x,y,r*1.18,r*.93,0,0,7); ctx.clip(); ctx.translate(x,y); ctx.scale(r/60,r/60); dentro(); ctx.restore(); ctx.restore(); }
// bebê enroladinho (Isaque)
function bebeIsaque(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); shade(4,0,22,13,'#f6f0e2','#dcd2bc'); ctx.strokeStyle='rgba(240,170,90,.75)'; ctx.lineWidth=2.5; for(const k of [-4,6,16]){ ctx.beginPath(); ctx.moveTo(k-3,-11); ctx.quadraticCurveTo(k+3,0,k-3,11); ctx.stroke(); }
  shade(-16,-2,11,10,'#f0c39a','#d69b6c'); shade(-18,-9,9,5,'#4a2e1c','#3a2214'); ctx.strokeStyle='#2c2018'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(-12,-2,2,.1*Math.PI,.9*Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(-19,-2,2,.1*Math.PI,.9*Math.PI); ctx.stroke(); ell(-11,3,2.5,1.5,'rgba(240,120,100,.35)');
  ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(-15,3,2.6,.15*Math.PI,.85*Math.PI); ctx.stroke(); ctx.restore(); }
// cajado de pastor
function cajado(x,y,S,d){ ctx.save(); ctx.strokeStyle='#7a5236'; ctx.lineWidth=6*S; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x+d*26*S,y); ctx.lineTo(x+d*24*S,y-104*S); ctx.quadraticCurveTo(x+d*22*S,y-122*S,x+d*8*S,y-116*S); ctx.stroke(); ctx.restore(); }
// a tenda de pelo de cabra (escura, com listras); o = { noite, porta (0..1 luz lá dentro), sara: 'porta'|'ri'|null }
function tenda(x,y,s,o){ o=o||{}; const n=o.noite? .55 : 0, M=(a)=>n? mix(a,'#1a1830',n) : a; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,250,.28);
  // cordas e estacas
  ctx.strokeStyle=M('#8a6a4a'); ctx.lineWidth=2; for(const d of [-1,1]){ ctx.beginPath(); ctx.moveTo(d*196,-96); ctx.lineTo(d*266,-2); ctx.moveTo(d*120,-148); ctx.lineTo(d*236,-2); ctx.stroke(); ctx.fillStyle=M('#6a4a2a'); ctx.fillRect(d*266-3,-10,6,12); ctx.fillRect(d*236-3,-10,6,12); }
  const corpo=()=>{ ctx.beginPath(); ctx.moveTo(-214,0); ctx.lineTo(-200,-92); ctx.quadraticCurveTo(-164,-122,-120,-150); ctx.quadraticCurveTo(-62,-124,0,-164); ctx.quadraticCurveTo(62,-124,120,-150); ctx.quadraticCurveTo(164,-122,200,-92); ctx.lineTo(214,0); ctx.closePath(); };
  corpo(); ctx.fillStyle=vgrad(-164,0,[[0,M('#6e4c3a')],[1,M('#4a3228')]]); ctx.fill();
  ctx.save(); corpo(); ctx.clip(); for(const yy of [-128,-92,-56]){ ctx.fillStyle=M('#8e6a52'); ctx.fillRect(-230,yy,460,9); ctx.fillStyle=M('#d8c4a0'); ctx.globalAlpha=.35; ctx.fillRect(-230,yy+12,460,3); ctx.globalAlpha=1; } ctx.fillStyle='rgba(0,0,0,.12)'; ctx.fillRect(-230,-30,460,30); ctx.restore();
  ctx.strokeStyle=M('rgba(255,236,200,.35)'); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-200,-92); ctx.quadraticCurveTo(-164,-122,-120,-150); ctx.quadraticCurveTo(-62,-124,0,-164); ctx.quadraticCurveTo(62,-124,120,-150); ctx.stroke();
  // porta aberta (lá dentro: escuro de dia, luz quente de noite)
  const pl=o.porta||0; ctx.fillStyle= pl>0? vgrad(-120,0,[[0,mix('#3a2618','#ffd890',pl)],[1,mix('#2a1a12','#e8a050',pl)]]) : vgrad(-120,0,[[0,'#3a2618'],[1,'#24160e']]);
  ctx.beginPath(); ctx.moveTo(-50,0); ctx.lineTo(-44,-112); ctx.quadraticCurveTo(0,-128,44,-112); ctx.lineTo(50,0); ctx.closePath(); ctx.fill();
  if(pl>0) glow(0,-50,150,'#ffc070',.35*pl);
  // abas da porta
  for(const d of [-1,1]){ ctx.fillStyle=M('#7a5640'); ctx.beginPath(); ctx.moveTo(d*44,-114); ctx.lineTo(d*72,-104); ctx.lineTo(d*58,0); ctx.lineTo(d*50,0); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle=M('#5a3a24'); ctx.lineWidth=6; ctx.lineCap='round'; for(const d of [-1,1]){ ctx.beginPath(); ctx.moveTo(d*50,0); ctx.lineTo(d*46,-118); ctx.stroke(); }
  ell(0,8,90,10,M('#b8503a')); ctx.strokeStyle=M('rgba(242,194,74,.7)'); ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(0,8,78,7,0,0,7); ctx.stroke();
  if(o.sara){ const pose=o.sara==='ri'? 'laugh' : 'stand'; person('sara',o.sx||22,0,{pose,dir:o.sd||1,s:o.ss||1}); }
  ctx.restore(); }
function palmeira(x,y,s,n){ n=n||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,40,.2); ctx.strokeStyle=mix('#9a7046','#2a2430',n); ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(14,-80,4,-168); ctx.stroke();
  ctx.strokeStyle=mix('#7a5636','#221e2a',n); ctx.lineWidth=2; for(let k=10;k<160;k+=14){ const xx=Math.sin(k*.02)*10; ctx.beginPath(); ctx.moveTo(xx-6,-k); ctx.lineTo(xx+6,-k-4); ctx.stroke(); }
  const c1=mix('#7aa850','#2a3a3a',n), c2=mix('#4a7a34','#1e2a2e',n), sw=Math.sin(G*1.2+x)*.04;
  for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*.5+sw; ctx.save(); ctx.translate(4,-168); ctx.rotate(a+Math.PI/2); ctx.fillStyle=vgrad(-10,10,[[0,c1],[1,c2]]); ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(40,-22,86,12); ctx.quadraticCurveTo(40,-6,0,6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ell(0,-160,7,6,mix('#8a5a2a','#222',n)); ell(10,-158,7,6,mix('#a86a2a','#222',n)); ctx.restore(); }
// o carvalho de Manre: árvore grande, com sombra boa
function carvalho(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='rgba(60,50,20,.18)'; ctx.beginPath(); ctx.ellipse(10,4,220,26,0,0,7); ctx.fill();
  ctx.fillStyle=vgrad(-200,0,[[0,'#8a6440'],[1,'#5e4028']]); ctx.beginPath(); ctx.moveTo(-26,0); ctx.quadraticCurveTo(-12,-90,-40,-170); ctx.lineTo(-22,-176); ctx.quadraticCurveTo(0,-120,8,-150); ctx.quadraticCurveTo(20,-180,44,-190); ctx.lineTo(52,-176); ctx.quadraticCurveTo(26,-150,22,-90); ctx.quadraticCurveTo(20,-30,34,0); ctx.closePath(); ctx.fill();
  const sw=Math.sin(G*1.1)*2; for(const [ox,oy,r,c] of [[-110,-200,70,0],[100,-210,78,0],[0,-260,90,1],[-170,-240,50,0],[170,-250,52,0],[-60,-290,60,1],[70,-300,62,1],[0,-190,70,0]]){ shade(ox+sw*(c?1:.5),oy,r,r*.8,c? '#9cc070' : '#86ac5c', c? '#6a9046' : '#5a803c'); }
  ell(-40,-300,30,14,'rgba(255,255,220,.16)'); ell(60,-310,24,10,'rgba(255,255,220,.14)'); ctx.restore(); }
// casinhas de barro (Harã, ao longe)
function casinha(x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(x-w/2,y-h,w,h); ctx.fillStyle=mix(c,'#ffffff',.25); ctx.fillRect(x-w/2-4,y-h-6,w+8,8); ctx.fillStyle=mix(c,'#3a2418',.55); rr(x-8,y-26,16,26,6); ctx.fill(); ctx.fillRect(x+w*.22,y-h*.7,10,10); }
function pao(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); shade(0,0,22,12,'#e8b870','#b87a3a'); ctx.strokeStyle='rgba(120,70,30,.5)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-12,-3); ctx.lineTo(-4,3); ctx.moveTo(0,-5); ctx.lineTo(8,2); ctx.stroke(); ell(-6,-6,6,2.5,'rgba(255,240,200,.5)'); ctx.restore(); }
function cestoPaes(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); pao(-14,-18,.9); pao(12,-20,.9); pao(0,-28,.9); ctx.fillStyle=vgrad(-16,8,[[0,'#d8a860'],[1,'#a87838']]); ctx.beginPath(); ctx.moveTo(-34,-16); ctx.lineTo(34,-16); ctx.lineTo(26,8); ctx.lineTo(-26,8); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(110,70,30,.45)'; ctx.lineWidth=2; for(const yy of [-9,-1]){ ctx.beginPath(); ctx.moveTo(-31,yy); ctx.lineTo(31,yy); ctx.stroke(); } ctx.restore(); }
function jarroAgua(x,y,s,inc){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.rotate(inc||0);
  ctx.fillStyle=vgrad(-40,30,[[0,'#e09a62'],[1,'#a8603a']]); ctx.beginPath(); ctx.moveTo(-10,-36); ctx.lineTo(10,-36); ctx.quadraticCurveTo(10,-24,22,-14); ctx.quadraticCurveTo(34,4,20,26); ctx.lineTo(-20,26); ctx.quadraticCurveTo(-34,4,-22,-14); ctx.quadraticCurveTo(-10,-24,-10,-36); ctx.closePath(); ctx.fill();
  ell(0,-36,13,5,'#c07a4a'); ell(0,-36,8,3,'#7ac0e8'); ctx.strokeStyle='#a8603a'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(14,-28); ctx.quadraticCurveTo(34,-26,26,-6); ctx.stroke();
  ctx.strokeStyle='rgba(122,192,232,.85)'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-22,-2); ctx.quadraticCurveTo(0,6,22,-2); ctx.stroke(); ell(-11,-6,4,10,'rgba(255,255,255,.25)'); ctx.restore(); }
function frutas(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); for(const [ux,uy] of [[-14,-18],[-6,-22],[2,-18],[-10,-12],[-2,-12],[-6,-6]]) shade(ux,uy,5,5,'#9a5ac8','#6a3a94'); shade(14,-14,9,10,'#8a6a3a','#5e4424'); shade(22,-8,7,8,'#a8c060','#7a9038'); ell(14,-24,2,4,'#5a7a34');
  ctx.fillStyle=vgrad(-8,10,[[0,'#c8864a'],[1,'#8a5430']]); ctx.beginPath(); ctx.moveTo(-30,-6); ctx.quadraticCurveTo(0,22,30,-6); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(255,230,190,.4)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-28,-6); ctx.lineTo(28,-6); ctx.stroke(); ctx.restore(); }
function tapete(x,y,w,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#c0503a'; ctx.beginPath(); ctx.ellipse(0,0,w,w*.16,0,0,7); ctx.fill(); ctx.strokeStyle='#f2c24a'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(0,0,w*.86,w*.12,0,0,7); ctx.stroke(); ctx.strokeStyle='#3f6ac0'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(0,0,w*.62,w*.08,0,0,7); ctx.stroke(); ctx.restore(); }
// céu cheio de estrelas: n estrelas (a = força); grandes viram estrelinhas de 5 pontas
function ceuEstrelas(n,a,y0,y1){ if(a<=0) return; y0=y0==null? -310 : y0; y1=y1==null? -40 : y1; ctx.save(); for(let i=0;i<n;i++){ const sx=((i*137.508)%1700)-850, sy=y0+((i*71.37+i*i*.013)%(y1-y0)); const tw=.55+.45*Math.sin(G*2.2+i*1.7); ctx.globalAlpha=Math.min(1,a)*tw;
  if(i%9===0) starShape(sx,sy,5+(i%4),'#fff6c8'); else ell(sx,sy,1+(i%3)*.6,1+(i%3)*.6,'#fff8dc'); } ctx.restore(); }
// as 10 estrelas que acendem (contar), em coordenadas do mundo
const DEZ=[[-.9,-170],[-.52,-222],[-.18,-160],[.2,-228],[.56,-172],[.9,-212],[-.7,-120],[-.3,-138],[.38,-125],[.78,-140]];
// x da estrela (fração da meia-largura que aparece de verdade) -> unidades da camada do céu
const dezX=f=>f*Math.min(360,Math.min(W,720*innerWidth/innerHeight)/2-40);
function estrelaContada(x,y,k,num,s){ if(k<=0) return; s=s||1; const p=1+.5*Math.max(0,1-k*3); glow(x,y,60*s,'#fff2c0',.5*Math.min(1,k)); ctx.save(); ctx.globalAlpha=Math.min(1,k*2); starShape(x,y,16*s*p*(1+.06*Math.sin(G*3+x)),'#fff2a8'); ell(x,y,4*s,4*s,'#ffffff');
  if(num){ ctx.font='800 '+Math.round(22*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5*s; ctx.strokeStyle='rgba(20,24,60,.7)'; ctx.strokeText(num,x+22*s,y-14*s); ctx.fillStyle='#ffe88a'; ctx.fillText(num,x+22*s,y-14*s); } ctx.restore(); }
// fundo do deserto: céu (dia 1, noite 0), dunas e palmeiras ao longe; ceu = desenho de céu próprio; off = deslocamento (caravana andando)
function fundoDeserto(dia,ceu,off){ const n=1-dia; off=off||0;
  layer(0,()=>{ if(ceu) ceu(); else if(dia<.5){ nightSky(1); ceuEstrelas(90,.8); } else { sky('#86c4ea','#f2e4c4','#f8dcaa'); sunDisk2(360,-280,38); for(let i=0;i<3;i++) cloud(((i*470+G*5)%1700)-850,-300+(i%2)*40,.8,'#ffffff','#f0e6da',.75); } });
  layer(.2,()=>ridge(-60,90,.004,3,mix('#e0c08a','#2a2e50',n),mix('#ecd4a4','#363a5e',n),3000));
  layer(.5,()=>{ ctx.save(); ctx.translate(-((off*.5)%1200),0); for(const k of [0,1200]){ ctx.save(); ctx.translate(k,0); ridge(-40,48,.007,6,mix('#e8c890','#2e3452',n),mix('#f0d8a8','#3a4060',n),1800); for(const px of [-760,-640,560,700]) palmeira(px,-30,.55,n); ctx.restore(); } ctx.restore(); }); }
// chão de areia
function areia(n,y0){ n=n||0; y0=y0==null? -60 : y0; ctx.fillStyle=vgrad(y0,320,[[0,mix('#ecd09a','#3a3a58',n)],[1,mix('#d2ac6e','#2a2a44',n)]]); ctx.fillRect(-2600,y0,5200,900);
  const pc=mix('#b8925a','#2a2a40',n); ctx.globalAlpha=.35; for(let i=0;i<40;i++){ const px=((i*173.3)%2400)-1200, py=y0+10+((i*37.7)%180); ell(px,py,6+(i%3)*3,2+(i%2),pc); } ctx.globalAlpha=1;
  ctx.strokeStyle=mix('#9aa060','#2a3040',n); ctx.lineWidth=2; ctx.lineCap='round'; for(let i=0;i<14;i++){ const px=((i*311.7)%2200)-1100, py=y0+30+((i*53.1)%150); for(let k=-1;k<=1;k++){ ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px+k*5,py-9); ctx.stroke(); } } }
function cidadeHara(n){ layer(.5,()=>{ const c=['#e2c49a','#d8b88c','#ecd2aa','#d0ae84']; [[-640,90,70],[-540,70,60],[-450,110,84],[-350,80,58],[380,90,66],[480,110,80],[590,76,60]].forEach(([hx,hw,hh],i)=>casinha(hx,-20,hw,hh,mix(c[i%4],'#2e3050',n||0))); }); }
// um bichinho do rebanho: tipo 'ovelha' | 'camelo'
function bicho(tipo,x,y,s,d,anda,ph,carga){ if(tipo==='camelo'){ camel(x,y,s,d,anda); if(carga){ ctx.save(); ctx.translate(x,y); ctx.scale(d*s,s); ctx.fillStyle='#8a6a9a'; rr(-30,-96,40,22,6); ctx.fill(); ctx.fillStyle='#c8a46a'; rr(-24,-110,28,16,6); ctx.fill(); ctx.restore(); } }
  else animal('ovelha',x,y,s,d,ph); }
// Sara sentada com o bebê no colo
function saraComBebe(x,y,s,pose){ const S=s*CAST.sara.s; person('sara',x,y-18*s,{pose:pose||'sit',dir:1,s}); bebeIsaque(x+14*S,y-30*S,.95*s); glow(x+14*S,y-30*S,70*s,'#fff4c0',.25); }

SC.casa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([-40,-150,zc(1.1,270)],[-20,-150,zc(1.2,250)],t/9); else setCam([-60,-165,zc(1.05,420)],[-20,-160,zc(1.25,340)],t/9);
  fundoDeserto(1); cidadeHara();
  layer(1,()=>{ areia(); palmeira(-430,-10,.9); palmeira(380,0,.8); tenda(-170,-10,.8,{});
    animal('ovelha',220,14,.9,-1,0); animal('ovelha',270,24,.8,-1,1.3); animal('ovelha',320,10,.85,1,2.1);
    cajado(30,6,CAST.abraao.s,-1); person('abraao',30,6,{pose:'stand',dir:1}); person('sara',110,8,{pose:'stand',dir:-1,ph:1}); coracoes(70,-150,2); }); };
SC.chamado = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.85; const ep=W<700; if(ep) setCam([0,-170,zc(1.15,230)],[0,-175,zc(1.25,220)],t/8); else setCam([0,-180,zc(1.15,330)],[0,-180,zc(1.35,280)],t/8);
  fundoDeserto(1);
  layer(0,()=>{ glow(0,-330,520,'#fff4c8',.55); godRays(0,-720,980,.26,G,'#fff0c0'); });
  layer(1,()=>{ areia(); tenda(-260,-10,.8,{}); palmeira(330,-6,.85); glow(0,-80,200,'#fff4c8',.25);
    cajado(0,6,CAST.abraao.s,-1); person('abraao',0,6,{pose:'lookup',dir:1,up:true}); person('sara',110,10,{pose:'stand',dir:-1,up:true,ph:1}); brilhos(10,-110,80,5); }); };
SC.viagem = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, off=t*60; if(ep) setCam([10,-140,zc(1.0,330)],[30,-140,zc(1.05,320)],t/9); else setCam([0,-150,zc(1.0,430)],[20,-150,zc(1.1,400)],t/9);
  fundoDeserto(1,null,off);
  layer(1,()=>{ areia(); ctx.save(); ctx.translate(-(off%400),0); for(let k=-4;k<=5;k++){ ell(k*400+120,40,10,3,'rgba(150,110,60,.35)'); ell(k*400+300,70,7,2,'rgba(150,110,60,.3)'); } ctx.restore();
    ctx.fillStyle='rgba(200,160,100,.35)'; ctx.fillRect(-2600,-6,5200,40);
    for(let i=0;i<4;i++) animal('ovelha',-320+i*42+(i%2)*10,22+(i%2)*14,.8,1,i*.7);
    bicho('camelo',-150,8,.9,1,true,0,true); camel(40,10,.95,1,true,'sara'); cajado(200,12,CAST.abraao.s,1); person('abraao',200,12,{pose:'walk',dir:1});
    // o caminho que Deus vai mostrar: brilho lá na frente
    glow(ep? 330 : 520,-120,160,'#fff4c8',.25+.08*Math.sin(G*2)); brilhos(ep? 320 : 500,-130,60,3); }); };
SC.espera = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffc890'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([-20,-160,zc(1.25,210)],[-20,-160,zc(1.35,200)],t/9); else setCam([-20,-170,zc(1.2,320)],[-10,-165,zc(1.4,270)],t/9);
  fundoDeserto(.7,()=>{ sky('#f0a070','#f8c890','#fbe0b0'); sunDisk2(380,-140,42); });
  layer(1,()=>{ areia(.1); tenda(10,-30,.85,{}); const S=1;
    ctx.fillStyle='#a8865a'; rr(-170,-26,120,24,10); ctx.fill(); ctx.fillStyle='#a8865a'; rr(60,-26,120,24,10); ctx.fill();
    person('abraao',-110,-18,{pose:'sit',dir:1,s:S}); person('sara',110,-18,{pose:'sit',dir:-1,s:S});
    const a=ss(1.5,2.6,t), [bx,by,tx,ty]=ep? [0,-290,-10,-200] : (deitado()? [0,-250,0,-185] : [0,-300,0,-205]);
    balao(bx,by,56,a,()=>{ ctx.fillStyle='#fdf3dc'; ctx.fillRect(-90,-70,180,140); bebeIsaque(4,6,1.7); coracao(40,-30,8,'#f07a8a'); },[tx,ty]); }); };
SC.fora = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.5; const ep=W<700, k=ss(.4,3.6,t), ax=lerp(-150,ep? 40 : 60,k), anda=k>0&&k<1;
  if(ep) setCam([-80,-170,zc(1.2,230)],[0,-190,zc(1.15,240)],t/8); else setCam([-60,-180,zc(1.15,330)],[0,-200,zc(1.15,330)],t/8);
  fundoDeserto(0);
  layer(0,()=>{ glow(0,-360,420,'#e8ecff',.22*k); });
  layer(1,()=>{ areia(.85); palmeira(-430,-10,.9,.85); palmeira(330,0,.8,.85); tenda(-150,-20,.85,{noite:true, porta:.9}); glow(-150,-60,240,'#ffc070',.18);
    cajado(ax,4,CAST.abraao.s,1); person('abraao',ax,4,{pose: anda? 'walk' : 'lookup',dir:1,up:!anda}); }); };
SC.estrelas = t=>{ LIGHT.dx=-1; LIGHT.rim='#e8ecff'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([40,-230,zc(1.0,330)],[40,-250,zc(.98,330)],t/10); else setCam([30,-210,zc(1.0,420)],[30,-240,zc(.98,420)],t/10);
  fundoDeserto(0,()=>{ nightSky(1); ceuEstrelas(60,.6); ceuEstrelas(420,ss(5.2,8,t)); });
  layer(0,()=>{ godRays(0,-760,700,.12,G,'#e8f0ff'); glow(0,-420,420,'#e8ecff',.25); DEZ.forEach(([x,y],i)=>estrelaContada(dezX(x),y,ss(.8+i*.45,1.1+i*.45,t)*1,t<5.6? String(i+1) : '',ep? .9 : 1)); });
  layer(1,()=>{ areia(.85); tenda(-260,-20,.8,{noite:true, porta:.9}); cajado(40,4,CAST.abraao.s,1); person('abraao',40,4,{pose:t>5.5? 'open' : 'lookup',dir:1,up:true}); glow(40,-80,150,'#e8ecff',.18); }); };
SC.creu = t=>{ LIGHT.dx=-1; LIGHT.rim='#e8ecff'; LIGHT.rimA=.65; const ep=W<700; if(ep) setCam([30,-200,zc(1.1,250)],[30,-190,zc(1.2,230)],t/9); else setCam([20,-200,zc(1.05,360)],[20,-190,zc(1.25,300)],t/9);
  fundoDeserto(0,()=>{ nightSky(1); ceuEstrelas(480,1); });
  layer(0,()=>{ DEZ.forEach(([x,y])=>estrelaContada(dezX(x),y,1,'',ep? .9 : 1)); });
  layer(1,()=>{ areia(.85); tenda(-230,-20,.8,{noite:true, porta:.9}); person('abraao',40,4,{pose:'pray',dir:-1}); glow(40,-70,170,'#fff4c8',.22+.06*Math.sin(G*2)); if(t>2) coracoes(40,-140,2); brilhos(40,-110,70,4); }); };
// os três visitantes chegando; Abraão corre, e depois serve o lanche debaixo do carvalho
const ASSENTO=[-280,-190,-100];
function visitantes(t,o){ o=o||{}; const ep=W<700, k=o.k==null? ss(.3,3.4,t) : o.k, sentados=k>=1;
  for(let i=0;i<3;i++){ const id='vis'+(i+1), xs=ASSENTO[i]; if(!sentados){ const x=lerp(xs+(ep? 420 : 620)+i*70,xs,k); person(id,x,4,{pose:'walk',dir:-1,ph:i}); } else person(id,xs,-2,{pose: (TALK===id)? 'open' : 'sit',dir:1,ph:i}); } return sentados; }
function lanche(a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); tapete(-190,30,150,1); cestoPaes(-230,34,.8); jarroAgua(-150,24,.55,0); frutas(-110,38,.8); ctx.restore(); }
SC.visitantes = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([-60,-150,zc(1.05,320)],[-110,-150,zc(1.15,280)],t/10); else setCam([-20,-165,zc(1.0,440)],[-80,-160,zc(1.15,380)],t/10);
  fundoDeserto(1,()=>{ sky('#7cc0ec','#f6e6c0','#fbd8a0'); sunDisk2(0,-300,52); glow(0,-300,400,'#fff0b0',.3); });
  layer(1,()=>{ areia(); carvalho(-190,-30,1); tenda(260,-20,.8,{});
    const sentados=visitantes(t); const ka=ss(.3,2.4,t), ax=lerp(200,-10,ka), anda=ka>0&&ka<1;
    lanche(ss(4.6,5.6,t)); person('abraao',sentados? -10 : ax,8,{pose: anda? 'walk' : (sentados? (t>5? 'open' : 'stand') : 'open'),dir:-1}); if(t>6) coracoes(-190,-170,2); }); };
SC.promessa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([-110,-150,zc(1.3,190)],[-120,-150,zc(1.4,180)],t/8); else setCam([-60,-160,zc(1.25,330)],[-60,-160,zc(1.4,290)],t/8);
  fundoDeserto(1,()=>{ sky('#7cc0ec','#f6e6c0','#fbd8a0'); sunDisk2(0,-300,52); });
  layer(1,()=>{ areia(); carvalho(-190,-30,1); tenda(250,-20,.8,{sara:'porta', sx:30, sd:-1});
    visitantes(t,{k:1}); lanche(1); person('abraao',-10,8,{pose:'stand',dir:-1}); if(TALK==='vis2') brilhos(-190,-130,50,3); }); };
SC.riso = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([250,-130,zc(1.5,150)],[250,-130,zc(1.6,140)],t/8); else setCam([180,-140,zc(1.35,280)],[200,-140,zc(1.55,230)],t/8);
  fundoDeserto(1,()=>{ sky('#7cc0ec','#f6e6c0','#fbd8a0'); sunDisk2(-200,-300,52); });
  layer(1,()=>{ areia(); carvalho(-190,-30,1); visitantes(t,{k:1}); lanche(1); person('abraao',-10,8,{pose:'stand',dir:-1});
    tenda(250,-20,.8,{sara: t>.6? 'ri' : 'porta', sx:30, sd:-1}); risos(250+24,-150,ss(.8,1.6,t)*(t<6.5? 1 : 0),'hi'); }); };
SC.nada_dificil = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.75; const ep=W<700; if(ep) setCam([-60,-160,zc(1.05,300)],[-40,-160,zc(1.1,290)],t/8); else setCam([0,-170,zc(1.05,420)],[0,-170,zc(1.15,380)],t/8);
  fundoDeserto(1,()=>{ sky('#7cc0ec','#f6e6c0','#fbd8a0'); sunDisk2(0,-300,52); glow(0,-300,500,'#fff4c8',.35); });
  layer(1,()=>{ areia(); carvalho(-190,-30,1); visitantes(t,{k:1}); lanche(1); person('abraao',-10,8,{pose:'stand',dir:-1});
    tenda(250,-20,.8,{sara:'porta', sx:30, sd:-1}); if(t>1.5){ brilhos(274,-120,60,4); brilhos(0,-260,180,7,1); } }); };
SC.isaque = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([20,-140,zc(1.5,160)],[20,-135,zc(1.6,150)],t/8); else setCam([20,-150,zc(1.45,270)],[20,-140,zc(1.7,210)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ areia(); tenda(0,-40,.8,{}); godRays(0,-560,560,.14,G,'#fff0c0');
    ctx.fillStyle='#a8865a'; rr(-40,-26,90,24,10); ctx.fill(); saraComBebe(-10,0,1); glow(10,-40,110,'#fff4c0',.3);
    person('abraao',110,4,{pose:'open',dir:-1}); brilhos(10,-130,80,5); coracoes(20,-150,3); }); };
SC.alegria = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; if(ep) setCam([10,-150,zc(1.2,220)],[10,-150,zc(1.3,210)],t/8); else setCam([0,-160,zc(1.1,380)],[0,-160,zc(1.25,330)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ areia(); tenda(0,-50,.8,{}); palmeira(-420,-10,.85); palmeira(400,-10,.8);
    person('serva',-210,6,{pose:'laugh',dir:1,ph:1}); person('menino',-140,14,{pose:'armsup',dir:1,ph:2}); person('servo1',230,6,{pose:'laugh',dir:-1,ph:3});
    ctx.fillStyle='#a8865a'; rr(-50,-26,90,24,10); ctx.fill(); saraComBebe(-20,0,1); person('abraao',110,6,{pose:'laugh',dir:-1});
    risos(-20,-150,1,'ha'); coracoes(40,-160,3); brilhos(0,-120,120,5); }); };
SC.familia = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd890'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-200,zc(1.05,260)],[0,-200,zc(1.1,250)],t/9); else setCam([0,-200,zc(1.0,400)],[0,-195,zc(1.15,340)],t/9);
  fundoDeserto(0,()=>{ nightSky(1); ceuEstrelas(480,1); });
  layer(1,()=>{ areia(.8); tenda(0,-30,.8,{noite:true, porta:1}); glow(0,-80,280,'#ffc070',.2);
    ctx.fillStyle='#6a5a4a'; rr(-90,-26,90,24,10); ctx.fill(); saraComBebe(-60,0,1); person('abraao',70,6,{pose:'open',dir:-1}); coracoes(0,-160,3); }); };
//@@ROTEIRO
const CH=[ 'Uma viagem com Deus', 'Conte as estrelas', 'Visitantes na tenda', 'Isaque, o filho da alegria' ];
const N=(t)=>({who:'Narrador',text:t}), SARA=t=>({who:'Sara',text:t,talk:'sara'}), VIS=t=>({who:'Visitante',text:t,talk:'vis2'}), DEUS=t=>({who:'Deus',text:t});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'casa', ...N('Há muito tempo, morava um homem chamado Abraão, com a sua esposa, Sara.')},
  {sc:'chamado', ...DEUS('Abraão, saia da sua terra e vá para a terra que eu vou mostrar. Eu vou abençoar você! (Gênesis 12:1-2)')},
  {sc:'viagem', ...N('Abraão não sabia direitinho para onde ia… mas confiou em Deus. Arrumou as tendas, os camelos e as ovelhas, e partiu com Sara. (Gênesis 12:4-5)')},
  {card:1},
  {sc:'espera', ...N('Abraão e Sara queriam muito ter um filho, mas já estavam bem velhinhos.')},
  {sc:'fora', ...N('Uma noite, Deus levou Abraão para fora da tenda. (Gênesis 15:5)')},
  {sc:'estrelas', ...DEUS('Olhe para o céu e conte as estrelas, se puder. Assim será a sua família: grande, grande! (Gênesis 15:5)')},
  {sc:'creu', ...N('Abraão olhou aquele céu cheinho de estrelas… e creu em Deus. (Gênesis 15:6)')},
  {card:2},
  {sc:'visitantes', ...N('Um dia, num calor bem forte, três visitantes chegaram. Abraão correu para receber, e serviu pão e comida para eles. (Gênesis 18:1-8)')},
  {sc:'promessa', ...VIS('Daqui a um ano, Sara vai ter um filho! (Gênesis 18:10)')},
  {sc:'riso', ...N('Sara estava escutando na porta da tenda, e riu baixinho. "Eu, tão velhinha?" (Gênesis 18:12)')},
  {sc:'nada_dificil', ...VIS('Existe alguma coisa difícil demais para Deus? (Gênesis 18:14)')},
  {card:3},
  {sc:'isaque', ...N('E Deus cumpriu a promessa! Sara teve um menino, e deram a ele o nome de Isaque. (Gênesis 21:1-3)')},
  {sc:'alegria', ...SARA('Deus me fez rir de alegria! Todo mundo que souber vai rir comigo! (Gênesis 21:6)')},
  {summary:true, sc:'familia', ...N('Hoje aprendemos: Deus sempre cumpre o que promete. Podemos confiar nele, mesmo quando temos que esperar.')},
];
//@@MOOD
const MOOD={ abertura:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[60,64,67,72]], casa:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  chamado:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], viagem:[[57,60,64],[53,57,60],[55,59,62],[60,64,67]],
  espera:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[57,60,64,69]], fora:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  estrelas:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], creu:[[60,64,67,72],[65,69,72,77],[62,65,69,74],[67,71,74,79]],
  visitantes:[[60,64,67],[62,65,69],[64,67,71],[65,69,72]], promessa:[[60,64,67,72],[57,60,64,69],[65,69,72,77],[67,71,74,79]],
  riso:[[62,66,69],[64,67,71],[62,66,69],[67,71,74]], nada_dificil:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  isaque:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], alegria:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  familia:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: As estrelas de Abraão (3 fases, cada uma de um jeito) =================
   Fase 1 · A viagem: toque nas ovelhinhas e nos camelos espalhados; cada um entra na fila atrás de Abraão. (Juntar.)
   Fase 2 · Conte as estrelas: toque nas estrelas apagadas; cada uma acende e a narradora conta junto, até dez. (Contar.)
   Fase 3 · Lanche para os visitantes: arraste pão, água e frutas até o visitante que pediu (o desenho no balão). (Combinar 3 com 3.)
   Sem relógio e ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · A viagem', voice:['r1','Agora é a sua vez! Fase um: a caravana de Abraão vai viajar. Toque nas ovelhinhas e nos camelos para eles entrarem na fila e seguirem Abraão!'] },
  { name:'Fase 2 · Conte as estrelas', voice:['r2','Fase dois: é noite! Toque nas estrelas para acender, e vamos contar juntos até dez!'] },
  { name:'Fase 3 · Lanche para os visitantes', voice:['r3','Fase três: chegaram três visitantes! Olhe o balãozinho de cada um e arraste o lanche que ele pediu.'] },
];
const RMIN=()=>24*720/innerHeight; // raio (em unidades da tela virtual) para o alvo ter ~48px de verdade
const ep=()=>W<700;
// largura que aparece de verdade (em pé o canvas virtual é mais largo que a tela)
function vis(){ const vw=Math.min(W,720*innerWidth/innerHeight); return [W/2-vw/2, W/2+vw/2, vw]; }
const F=(fx,fy)=>{ const [v0,,vw]=vis(); return [v0+vw*fx, H*fy]; };
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
const TIPOS=['ovelha','camelo','ovelha','ovelha','camelo','ovelha'];
const COMIDAS=['pao','agua','frutas'];
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2, drag:null, idle:0,
    bichos:TIPOS.map((tipo,i)=>({tipo,i,est:'solto',k:0,wob:0})), n1:0, walk:0,
    est2:[0,1,2,3,4,5,6,7,8,9].map(i=>({i,lit:0,wob:0})), n2:0, cheio:0,
    quer:[], servido:[0,0,0], itens:[], n3:0, deus:0, prom:0 });
  if(n===3){ const q=COMIDAS.slice(); for(let i=q.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [q[i],q[j]]=[q[j],q[i]]; } if(q.join()===COMIDAS.join()) q.push(q.shift()); GS.quer=q;
    GS.itens=COMIDAS.map((c,i)=>({c,i,x:0,y:0,em:-1})); GS.itens.forEach(it=>{ [it.x,it.y]=itemCasa(it.i); }); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🐑 '+g.n1+' / 6') : (n===2? ('⭐ '+g.n2+' / 10') : ('🍞 '+g.n3+' / 3')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
// falas gravadas do próprio filme, tocadas no jogo
const FALA={ v06:['Deus','Olhe para o céu e conte as estrelas, se puder. Assim será a sua família: grande, grande!'], v09:['Visitante','Daqui a um ano, Sara vai ter um filho!'] };
function falaFilme(k){ const [who,text]=FALA[k]; speak({rec:k,text}); TALK= who==='Visitante'? 'vis2' : null; whoEl.textContent=who; txtEl.textContent=text; subEl.classList.add('on');
  const d=REC_DUR[k]||3; gsubT=d+.6; GS.cool=Math.max(GS.cool,d); return d; }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); TALK=null; $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; return { sx:lx, sy:ly }; }

/* ----- fase 1: a viagem (juntar o rebanho) ----- */
const LS1=()=>ep()? 1.0 : (deitado()? 1.15 : 1.45);
function abraaoPos(){ return ep()? F(.86,.9) : F(.88,.88); }
function spotPos(i){ const L= ep()? [[.24,.25],[.68,.33],[.3,.45],[.78,.5],[.28,.64],[.72,.66]][i] : (deitado()? [[.12,.46],[.36,.52],[.62,.44],[.84,.56],[.26,.7],[.55,.7]][i] : [[.12,.3],[.36,.36],[.62,.27],[.84,.42],[.26,.58],[.55,.58]][i]); const [x,y]=F(L[0],L[1]); const w=GS.bichos[i];
  return [x+Math.sin(G*.7+i*2)*(w && w.est==='solto'? 10 : 0), y]; }
function slotPos(i){ const L= ep()? [[.62,.92],[.37,.92],[.12,.92],[.7,.79],[.45,.79],[.18,.79]][i] : [[.75,.9],[.62,.9],[.5,.9],[.4,.9],[.27,.9],[.14,.9]][i]; return F(L[0],L[1]); }
function bichoEscala(b){ return LS1()*(b.tipo==='camelo'? .7 : 1.05); }
function bichoPos(b){ const a=spotPos(b.i), z=slotPos(b.i); let x, y; if(b.est==='solto'){ [x,y]=a; } else if(b.est==='indo'){ const k=ease(clamp(b.k,0,1)); x=lerp(a[0],z[0],k); y=lerp(a[1],z[1],k)-Math.sin(k*Math.PI)*20; } else [x,y]=z; return [x+GS.walk, y]; }
function bichoCentro(b){ const [x,y]=bichoPos(b), s=bichoEscala(b); return b.tipo==='camelo'? [x+12*s, y-62*s] : [x+4*s, y-24*s]; }
const RB=b=>Math.max(b.tipo==='camelo'? 62 : 46, RMIN()*1.2);
function juntar(w){ const g=GS; let best=null, bd=1e9; for(const b of g.bichos){ if(b.est!=='solto') continue; const [cx,cy]=bichoCentro(b), d=Math.hypot(w.sx-cx,w.sy-cy); if(d<RB(b)*1.15 && d<bd){ bd=d; best=b; } }
  if(!best) return false; best.est='indo'; best.k=0; g.idle=0; [72,76].forEach((m,i)=>pluck(m+(best.tipo==='camelo'? -7 : 0),.05,i*.08)); return true; }

/* ----- fase 2: conte as estrelas ----- */
function estrelaPos(i){ const L= ep()? [[.22,.19],[.66,.2],[.46,.29],[.15,.36],[.84,.34],[.38,.43],[.66,.46],[.2,.54],[.85,.55],[.52,.62]][i]
  : (deitado()? [[.12,.42],[.3,.37],[.5,.44],[.7,.36],[.88,.43],[.2,.63],[.4,.57],[.6,.65],[.8,.59],[.5,.79]][i] : [[.12,.2],[.3,.14],[.5,.22],[.7,.13],[.88,.2],[.2,.42],[.4,.36],[.6,.44],[.8,.38],[.5,.6]][i]); return F(L[0],L[1]); }
const RE=()=>Math.max(44,RMIN()*1.25);
// cada estrela acesa: a narradora conta junto
const CONTA=[()=>gsay('e1','Uma!',true), ()=>gsay('e2','Duas!',true), ()=>gsay('e3','Três!',true), ()=>gsay('e4','Quatro!',true), ()=>gsay('e5','Cinco!',true),
  ()=>gsay('e6','Seis!',true), ()=>gsay('e7','Sete!',true), ()=>gsay('e8','Oito!',true), ()=>gsay('e9','Nove!',true), ()=>gsay('e10','Dez!',true)];
function acender(w){ const g=GS; let best=null, bd=1e9; for(const e of g.est2){ const [x,y]=estrelaPos(e.i), d=Math.hypot(w.sx-x,w.sy-y); if(d<RE()*1.15 && d<bd){ bd=d; best=e; } }
  if(!best) return false; if(best.lit){ best.wob=.4; pluck(84,.03); return true; }
  best.lit=.01; best.num=++g.n2; hud(); g.idle=0; pluck(64+[0,2,4,5,7,9,11,12,14,16][g.n2-1],.07); CONTA[g.n2-1](); if(g.n2>=10) finishPhase(); return true; }

/* ----- fase 3: lanche para os visitantes (combinar) ----- */
const LS3=()=>ep()? .9 : (deitado()? 1.2 : 1.5);
function visPos(i){ return ep()? F([.2,.5,.8][i],.6) : F([.3,.5,.7][i],deitado()? .66 : .64); }
function pratoPos(i){ const [x,y]=visPos(i); return [x+(ep()? 0 : 10*LS3()), y+(ep()? 30 : 34*LS3()*.8)]; }
function balaoPos(i){ const [x,y]=visPos(i), s=LS3(); return [x+(ep()? 0 : 8*s), y-(ep()? 168 : 168*s*.82)]; }
function itemCasa(i){ return ep()? F([.2,.5,.8][i],.925) : F([.36,.5,.64][i],.9); }
const RI=()=>Math.max(50,RMIN()*1.3);
function desenhaComida(c,x,y,s){ if(c==='pao') cestoPaes(x,y+14*s,s*1.1); else if(c==='agua') jarroAgua(x,y,s*.72,0); else frutas(x,y+12*s,s*1.25); }

function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(!g.phase) return { tap:[], r:RMIN() };
  if(g.phase===1){ const b=g.bichos.find(b=>b.est==='solto'); if(g.finished || !b) return { tap:[], r:RB({tipo:'ovelha'}) }; return { tap:[bichoCentro(b)], r:RB(b) }; }
  if(g.phase===2){ const e=g.est2.find(e=>!e.lit); if(g.finished || !e) return { tap:[], r:RE() }; return { tap:[estrelaPos(e.i)], r:RE() }; }
  const v=[0,1,2].find(i=>!g.servido[i]); if(g.finished || v==null || g.drag) return { drag:[], r:RI() };
  const it=g.itens.find(it=>it.c===g.quer[v]); return { drag:[[[it.x,it.y], pratoPos(v)]], r:RI() }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS; if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ if(!juntar(w)){ const perto=g.bichos.some(b=>b.est!=='solto' && Math.hypot(w.sx-bichoCentro(b)[0],w.sy-bichoCentro(b)[1])<RB(b)); if(perto) gsay('a2','Esse já está na fila! Toque nos que estão espalhados.'); } return; }
  if(g.phase===2){ acender(w); return; }
  let best=null, bd=1e9; for(const it of g.itens){ if(it.em>=0) continue; const d=Math.hypot(w.sx-it.x,w.sy-it.y); if(d<RI()*1.2 && d<bd){ bd=d; best=it; } }
  if(best){ g.drag={it:best, ox:best.x-w.sx, oy:best.y-w.sy}; pluck(72,.04); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game') return; const g=GS, w=toWorld(e);
  if(g.phase===3 && g.drag){ g.drag.it.x=w.sx+g.drag.ox; g.drag.it.y=w.sy+g.drag.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS; if(g.phase!==3 || !g.drag) return; const it=g.drag.it; g.drag=null;
  let best=-1, bd=1e9; for(let i=0;i<3;i++){ if(g.servido[i]) continue; const [px,py]=pratoPos(i), [vx,vy]=visPos(i), d=Math.min(Math.hypot(it.x-px,it.y-py), Math.hypot(it.x-vx,it.y-(vy-50*LS3()))); if(d<RI()*2 && d<bd){ bd=d; best=i; } }
  if(best<0){ return; } // solto longe: volta para o cesto
  if(g.quer[best]===it.c){ it.em=best; g.servido[best]=1; g.n3++; hud(); [72,76,79].forEach((m,i)=>pluck(m,.06,i*.08)); if(g.n3>=3) finishPhase(); else if(g.n3===1) gsay('m1','Que lanche gostoso! Obrigado, Abraão!',true); else gsay('m2','Muito bem! Falta só um visitante!',true); }
  else { g.badBy[2]+=.15; pluck(52,.05); gsay('m3','Hum, esse visitante pediu outra coisa. Olhe o desenho no balãozinho!',true); } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('a3','Todos na fila! A caravana segue Abraão para a terra que Deus mostrou!',true); g.fimFala=Math.max(4.6,(REC_DUR.a3||3)+1.4); }
  else if(g.phase===2){ g.fimFala=Math.max(5,(REC_DUR.e10||1)+.6+(REC_DUR.v06||5)+1.4); }
  else { g.fimFala=Math.max(3.4,(REC_DUR.m4||3)+.8); gsay('m4','Todos comeram! Abraão recebeu os visitantes com muito carinho.',true); } }
function gameUpdate(dt){ const g=GS; if(g.lw!==W){ g.lw=W; g.drag=null; if(g.phase===3) g.itens.forEach(it=>{ if(it.em<0) [it.x,it.y]=itemCasa(it.i); }); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0){ subEl.classList.remove('on'); TALK=null; } } if(g.banner>0) g.banner-=dt;
  if(!g.finished && g.banner<=0){ g.idle+=dt; if(g.idle>10){ g.idle=0; if(g.phase===1) gsay('a4','Toque nas ovelhinhas e nos camelos espalhados!'); else if(g.phase===2) gsay('e11','Toque numa estrela apagada!'); else gsay('m5','Arraste o lanche até o visitante que pediu!'); } }
  if(g.finished){ g.finT+=dt;
    if(g.phase===1) g.walk+=dt*(ep()? 70 : 130)*ss(.6,1.4,g.finT);
    if(g.phase===2){ g.cheio=Math.min(1,g.cheio+dt*.5); if(!g.deus && g.finT>(REC_DUR.e10||1)+.5){ g.deus=1; falaFilme('v06'); } }
    if(g.phase===3 && !g.prom && g.finT>(REC_DUR.m4||3)+.5){ g.prom=1; g.fimFala=g.finT+falaFilme('v09')+.6; }
    if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.prom===1 && g.finT>g.fimFala){ g.prom=2; g.fimFala=g.finT+Math.max(3.4,(REC_DUR.q3||3)+1.4); gsay('q3','Deus cumpriu a promessa! Abraão creu em Deus, e você também pode confiar nele. Muito bem!',true); }
    if(g.phase===3 && g.prom===2 && g.finT>g.fimFala && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=1?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_abraao_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ for(const b of g.bichos){ if(b.est==='indo'){ b.k+=dt/1.1; if(b.k>=1){ b.est='fila'; g.n1++; hud(); pluck(79,.05); if(g.n1===1) gsay('a1','Isso! Entrou na fila!',true); else if(g.n1===3) gsay('a5','Muito bem! Já tem três!',true); if(g.n1>=6) finishPhase(); } } } }
  if(g.phase===2){ for(const e of g.est2){ if(e.lit>0) e.lit=Math.min(1,e.lit+dt*2); if(e.wob>0) e.wob-=dt; } }
  if(g.phase===3 && !g.drag){ for(const it of g.itens){ const [hx,hy]= it.em>=0? pratoPos(it.em) : itemCasa(it.i); it.x=lerp(it.x,hx,.2); it.y=lerp(it.y,hy,.2); } }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
function chaoAreia(y0,n){ ctx.fillStyle=vgrad(y0,H,[[0,mix('#ecd09a','#2e3050',n||0)],[1,mix('#d2ac6e','#22243c',n||0)]]); ctx.fillRect(0,y0,W,H-y0); }
function desenhaFase1(){ const g=GS, [v0,v1,vw]=vis(), s=LS1(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  ctx.fillStyle=vgrad(0,H*.7,[[0,'#86c4ea'],[.7,'#f2e4c4'],[1,'#f8dcaa']]); ctx.fillRect(0,0,W,H); sunDisk2(v0+vw*.84,H*.1,ep()? 24 : 34);
  ctx.save(); ctx.translate(0,H*.62); ctx.scale(1,1); ridge(-10,60,.006,3,'#e8c890','#f0d8a8',3000); ctx.restore();
  chaoAreia(H*.56);
  // o caminho
  ctx.fillStyle='rgba(190,150,96,.45)'; ctx.beginPath(); ctx.moveTo(0,H*(ep()? .74 : .82)); ctx.quadraticCurveTo(W*.5,H*(ep()? .7 : .8),W,H*(ep()? .76 : .82)); ctx.lineTo(W,H*.97); ctx.quadraticCurveTo(W*.5,H*.99,0,H*.97); ctx.closePath(); ctx.fill();
  // a terra nova (aparece quando todos estão na fila)
  const tn=g.finished? ss(.4,1.6,g.finT) : 0; if(tn>0){ ctx.save(); ctx.globalAlpha=tn; glow(v1-vw*.05,H*.5,vw*.35,'#fff4c8',.45); for(const [fx,fy,ps] of [[.9,.62,.6],[.98,.66,.7],[.82,.6,.45]]) palmeira(v0+vw*fx,H*fy,ps*(ep()? .7 : 1)*s,0); ctx.restore(); brilhos(v1-vw*.08,H*.45,80,5); }
  // a fila: bichos na ordem de trás para a frente (os de cima primeiro)
  const ord=g.bichos.slice().sort((a,b)=>bichoPos(a)[1]-bichoPos(b)[1]);
  for(const b of ord){ const [x,y]=bichoPos(b), bs=bichoEscala(b), anda=b.est==='indo' || (g.finished && g.walk>0);
    if(b.est==='solto'){ const [cx,cy]=bichoCentro(b), R=RB(b); ctx.save(); ctx.globalAlpha=.45+.25*Math.sin(G*4+b.i); ctx.strokeStyle='#fffdf0'; ctx.lineWidth=4; ctx.setLineDash([10,9]); ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.stroke(); ctx.restore(); }
    bicho(b.tipo,x,y,bs,b.est==='solto'? (b.i%2? -1 : 1) : 1,anda,b.i*.7,b.tipo==='camelo'); }
  const [ax,ay]=abraaoPos(), as=s*(ep()? 1.05 : 1.2); cajado(ax+g.walk,ay,as*CAST.abraao.s,1); person('abraao',ax+g.walk,ay,{pose: g.finished && g.walk>0? 'walk' : 'point',dir:1,s:as});
  if(!g.finished && g.n1===0 && g.banner<=0){ const b=g.bichos.find(b=>b.est==='solto'); if(b){ const [cx,cy]=bichoCentro(b); maozinha(cx+10,cy+10); } } }
function maozinha(x,y){ const b=Math.abs(Math.sin(G*4))*12; ctx.save(); ctx.font='800 40px sans-serif'; ctx.textAlign='center'; ctx.globalAlpha=.9; ctx.fillText('👆',x+8,y+34+b); ctx.restore(); }
function desenhaFase2(){ const g=GS, [v0,v1,vw]=vis(); LIGHT.dx=-1; LIGHT.rim='#e8ecff'; LIGHT.rimA=.6;
  ctx.fillStyle=vgrad(0,H,[[0,'#0e1638'],[.65,'#2a3466'],[1,'#4a4a7a']]); ctx.fillRect(0,0,W,H);
  // estrelinhas pequenas de fundo, e o céu inteiro quando chega a dez
  ctx.save(); for(let i=0;i<70;i++){ const x=(i*97.3)%W, y=(i*53.7)%(H*.75); ell(x,y,1+(i%3)*.4,1+(i%3)*.4,`rgba(255,248,220,${.25+.25*Math.sin(G*2+i)})`); } ctx.restore();
  if(g.cheio>0){ ctx.save(); for(let i=0;i<520;i++){ const x=(i*137.508)%W, y=((i*71.37)%(H*.8)); ctx.globalAlpha=Math.min(1,g.cheio*2-i/520)*(.55+.45*Math.sin(G*2.2+i)); if(ctx.globalAlpha<=0) continue; if(i%11===0) starShape(x,y,4+(i%4),'#fff6c8'); else ell(x,y,1.1+(i%3)*.5,1.1+(i%3)*.5,'#fff8dc'); } ctx.restore(); glow(W/2,H*.3,W*.5,'#e8ecff',.2*g.cheio); }
  // as 10 estrelas
  for(const e of g.est2){ const [x0,y]=estrelaPos(e.i), x=x0+(e.wob>0? Math.sin(G*50)*4 : 0), R=RE();
    if(!e.lit){ ctx.save(); ctx.globalAlpha=.5+.3*Math.sin(G*3+e.i); ctx.strokeStyle='#fff7d0'; ctx.lineWidth=3; ctx.setLineDash([7,8]); ctx.beginPath(); ctx.arc(x,y,R*.9,0,7); ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalAlpha=.55; starShape(x,y,R*.42,'#8a90b8'); ctx.restore(); }
    else estrelaContada(x,y,e.lit,String(e.num),ep()? 1.25 : 1.5); }
  // o chão: a tenda e Abraão olhando para o céu
  const gy=H*(ep()? .8 : .84); ctx.fillStyle=vgrad(gy,H,[[0,'#3a3a58'],[1,'#24243c']]); ctx.beginPath(); ctx.moveTo(0,gy+10); ctx.quadraticCurveTo(W*.5,gy-14,W,gy+10); ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
  const ts=ep()? .42 : (deitado()? .48 : .62); tenda(v0+vw*(ep()? .26 : .2),gy+8,ts,{noite:true, porta:.9});
  const as=ep()? 1.05 : (deitado()? 1.1 : 1.45), ax=v0+vw*(ep()? .74 : .78); cajado(ax,gy+20,as*CAST.abraao.s,1); person('abraao',ax,gy+20,{pose: g.finished? 'open' : 'lookup',dir:-1,s:as,up:true});
  if(g.finished) brilhos(W/2,H*.35,vw*.35,8); }
function desenhaFase3(){ const g=GS, [v0,v1,vw]=vis(), s=LS3(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7;
  ctx.fillStyle=vgrad(0,H*.6,[[0,'#7cc0ec'],[.7,'#f6e6c0'],[1,'#fbd8a0']]); ctx.fillRect(0,0,W,H); sunDisk2(v0+vw*.12,H*.08,ep()? 26 : 40);
  chaoAreia(H*.5);
  // o carvalho grande atrás dos visitantes
  const [cx]=visPos(1); carvalho(cx,H*.56,ep()? .62 : (deitado()? .75 : 1)); if(!ep()) tenda(v0+vw*.9,H*.58,deitado()? .45 : .55,{sara:'porta', sx:28, sd:-1});
  // o tapete e os visitantes sentados
  const [tx,ty]=pratoPos(1); ctx.fillStyle='#c0503a'; ctx.beginPath(); ctx.ellipse(tx,ty+4,ep()? vw*.48 : vw*.3,ep()? 22 : 30,0,0,7); ctx.fill(); ctx.strokeStyle='#f2c24a'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(tx,ty+4,ep()? vw*.42 : vw*.26,ep()? 16 : 22,0,0,7); ctx.stroke();
  for(let i=0;i<3;i++){ const [x,y]=visPos(i), id='vis'+(i+1); person(id,x,y,{pose: g.servido[i]? (TALK===id? 'open' : 'sit') : 'sit',dir:1,ph:i,s});
    const [px,py]=pratoPos(i); ell(px,py+2,26*(ep()? .9 : s*.8),8*(ep()? .9 : s*.8),'rgba(255,253,246,.85)');
    if(!g.servido[i]){ const [bx,by]=balaoPos(i), r=ep()? 34 : 30*s; balao(bx,by,r,1,()=>{ ctx.fillStyle='#fdf6e4'; ctx.fillRect(-90,-70,180,140); desenhaComida(g.quer[i],0,8,1.25); },[x+6,y-(ep()? 120 : 118*s*.8)]);
      ctx.save(); ctx.globalAlpha=.4+.25*Math.sin(G*4+i); ctx.strokeStyle='#fffdf0'; ctx.lineWidth=3; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.arc(px,py-10,RI()*.8,0,7); ctx.stroke(); ctx.restore(); }
    else coracoes(x,y-130*(ep()? .9 : s*.8),1); }
  // o cesto com o lanche
  for(const it of g.itens){ if(it.em>=0) continue; const [hx,hy]=itemCasa(it.i), arr=g.drag && g.drag.it===it; if(!arr){ ell(hx,hy,RI(),RI()*.9,'rgba(255,253,246,.7)'); ctx.strokeStyle=OURO; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(hx,hy,RI(),RI()*.9,0,0,7); ctx.stroke(); } }
  const ordem=g.itens.slice().sort((a,b)=>(g.drag && g.drag.it===a)? 1 : ((g.drag && g.drag.it===b)? -1 : 0));
  for(const it of ordem){ const sc=(ep()? 1 : s*.85)*(it.em>=0? .8 : (g.drag && g.drag.it===it? 1.15 : 1)); desenhaComida(it.c,it.x,it.y,sc); }
  // Abraão servindo
  const as=ep()? .9 : s*.95, [ax,ay]=ep()? F(.86,.97) : F(.12,.93); if(!ep()){ person('abraao',ax,ay,{pose: g.finished? 'open' : 'stand',dir:1,s:as}); }
  if(g.finished){ brilhos(cx,H*.35,vw*.25,6); } }
function gameDraw(){ const g=GS, [v0,v1,vw]=vis();
  if(g.phase===1) desenhaFase1(); else if(g.phase===2) desenhaFase2(); else desenhaFase3();
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? '👆 Toque nas ovelhinhas e camelos' : (g.phase===2? '👆 Toque nas estrelas e conte' : (g.drag? '' : '👆 Arraste o lanche que o visitante pediu'));
    if(msg){ const my= deitado()? H*.07+24 : (ep()? H*.1+10 : H*.12); ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); let fs=Math.round(Math.max(20,14*720/innerHeight)); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; const tw=ctx.measureText(msg).width; if(tw>vw-24){ fs=Math.floor(fs*(vw-24)/tw); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; }
      ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(520,vw-30), by=innerHeight<=520? H*.56 : H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    let fs=25; ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; const tw=ctx.measureText(NPH[g.phase-1].name).width; if(tw>bw2-24){ fs=Math.floor(fs*(bw2-24)/tw); ctx.font='800 '+fs+'px "Baloo 2", Nunito, sans-serif'; }
    ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_abraao_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
