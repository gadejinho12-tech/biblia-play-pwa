//@@CAST
  josue:{ robe:['#c0603a','#8a3e22'], sash:'#f2c24a', skin:['#d8a07a','#b07850'], hair:'#4a3320', beard:true, beardC:'#4a3320', cap:'#e8d8b0', s:1.04 },
  menino:{ robe:['#7fc4c0','#3f8a86'], sash:'#e8703a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', s:.62 },
  mae:{ robe:['#ec9fa6','#b8687a'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f4ecd8', s:.88 },
  sac1:{ robe:['#fbf8f0','#d8d0bc'], sash:'#4a76b0', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', cap:'#ffffff', s:.96 },
  sac2:{ robe:['#fbf8f0','#d8d0bc'], sash:'#7a5cd0', skin:['#e8b48a','#c98f62'], hair:'#6b4423', beard:true, beardC:'#6b4423', cap:'#ffffff', s:.94 },
  sac3:{ robe:['#fbf8f0','#d8d0bc'], sash:'#c0483a', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#8a8a8a', cap:'#ffffff', s:.98 },
  povo1:{ robe:['#c9b48a','#9a845a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#241b14', s:.92 },
  povo2:{ robe:['#8fa86a','#5f7a42'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', s:.86 },
  povo3:{ robe:['#9a6ac8','#5a3a8a'], sash:'#f2c24a', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', scarf:'#e8e0f4', s:.86 },
  povo4:{ robe:['#6f9ac8','#3e6a98'], sash:'#7a5a3a', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', cap:'#e8d4a8', beard:true, beardC:'#5a4a3a', s:.94 },
  menina:{ robe:['#ffd27a','#d9a441'], sash:'#c0503a', skin:['#f6cfa6','#e2ab7c'], hair:'#6b4423', longhair:true, s:.6 },
//@@SCENES
/* ===== As Muralhas de Jericó: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520; // celular deitado
const linha=()=>SCRIPT[P.idx]||{};
const lt=t=>P.started? P.lt : t; // tempo da fala (a cena continua de uma fala para a outra)
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
// fitas coloridas da festa (sobem e descem devagar)
function fitas(x,y,w,n){ const C=['#f2c24a','#e8703a','#7fc4c0','#ec9fa6','#8ad86a','#b08af0']; for(let i=0;i<n;i++){ const k=((G*.25+i*.137)%1), fx=x+(((i*53)%100)/100-.5)*w+Math.sin(G*2+i)*14, fy=y+k*220; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.translate(fx,fy); ctx.rotate(Math.sin(G*3+i)*.8); ctx.fillStyle=C[i%6]; ctx.fillRect(-4,-9,8,18); ctx.restore(); } }
// céu do deserto: h 0 = fim de tarde, 1 = dia claro
function ceuDeserto(h){ sky(mix('#e89a6a','#7cc6ec',h), mix('#f6c08a','#cfeaf4',h), mix('#ffe0b0','#fbe7c4',h));
  if(h<.7){ ctx.save(); ctx.globalAlpha=clamp((.7-h)/.4,0,1); sunDisk2(-380,-90,46); ctx.restore(); }
  if(h>.5){ ctx.save(); ctx.globalAlpha=clamp((h-.5)/.3,0,1); sunDisk2(360,-300,34); ctx.restore(); }
  for(let i=0;i<4;i++) cloud(((i*410+G*4)%1700)-850,-310+(i%2)*46,.9,'#ffffff',mix('#f0c8a8','#dfe6ee',h),.35+.35*h); }
function fundoDeserto(h){ layer(0,()=>ceuDeserto(h));
  layer(.25,()=>ridge(-24,120,.004,3,mix('#c89a8a','#b8c0d0',h),mix('#a87a6a','#d0d4dc',h),2600));
  layer(.45,()=>ridge(-4,46,.006,7,mix('#d8a878','#d8c49a',h),mix('#c09060','#e0cca0',h),2600)); }
// areia do chão com pedrinhas e tufos secos
function chao(h,y0){ h=h==null? 1 : h; y0=y0||0; ctx.fillStyle=vgrad(y0,y0+300,[[0,mix('#e0b884','#ecd6a4',h)],[1,mix('#b88a5a','#c8a670',h)]]); ctx.fillRect(-3000,y0,6000,900);
  for(let i=0;i<34;i++){ const x=-1600+((i*197)%3200), y=y0+14+((i*61)%170); ell(x,y,4+(i%3)*3,2.2,'rgba(140,100,60,.22)'); }
  ctx.strokeStyle='rgba(150,130,70,.5)'; ctx.lineWidth=2; ctx.lineCap='round'; for(let i=0;i<22;i++){ const x=-1500+((i*313)%3000), y=y0+20+((i*47)%150), sw=Math.sin(G*1.5+i)*1.5; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-6+sw,y-10); ctx.moveTo(x,y); ctx.lineTo(x+sw,y-13); ctx.moveTo(x,y); ctx.lineTo(x+6+sw,y-10); ctx.stroke(); } }
function palmeira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,40,.2);
  ctx.strokeStyle='#8a6236'; ctx.lineWidth=13; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(-8,-90,12,-170); ctx.stroke();
  ctx.strokeStyle='rgba(60,40,20,.35)'; ctx.lineWidth=2; for(let k=1;k<9;k++){ const q=k/9, px=lerp(0,12,q*q)-8*Math.sin(q*Math.PI)*.6, py=-170*q; ctx.beginPath(); ctx.moveTo(px-6,py); ctx.lineTo(px+6,py-3); ctx.stroke(); }
  const sw=Math.sin(G*1.2+x*.01)*.05; ctx.translate(12,-170);
  for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*.48+sw; ctx.save(); ctx.rotate(a); ctx.fillStyle=i%2? '#5f9a4c' : '#6fae58'; ctx.beginPath(); ctx.moveTo(0,-4); ctx.quadraticCurveTo(46,-22,92,14); ctx.quadraticCurveTo(46,-4,0,6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ell(-6,8,7,7,'#b8662a'); ell(4,10,7,7,'#a8562a'); ell(-1,15,6,6,'#c8762a'); ctx.restore(); }
function tenda(x,y,s,c){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,80,.22);
  ctx.fillStyle=vgrad(-70,0,[[0,c],[1,mix(c,'#000000',.25)]]); ctx.beginPath(); ctx.moveTo(-74,0); ctx.lineTo(-50,-62); ctx.lineTo(50,-62); ctx.lineTo(74,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(255,250,230,.45)'; ctx.lineWidth=5; for(const xx of [-30,0,30]){ ctx.beginPath(); ctx.moveTo(xx*.8,-62); ctx.lineTo(xx*1.15,0); ctx.stroke(); }
  ctx.fillStyle='#4a3020'; ctx.beginPath(); ctx.moveTo(-14,0); ctx.lineTo(0,-38); ctx.lineTo(14,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-50,-62); ctx.lineTo(-90,4); ctx.moveTo(50,-62); ctx.lineTo(90,4); ctx.stroke(); ctx.restore(); }
// a trombeta de chifre de carneiro, na boca de quem toca (dentro do desenho da pessoa); soa = saem notinhas
function chifre(soa,bx,by){ ctx.save(); ctx.translate(bx==null? 6 : bx, by==null? -78 : by);
  ctx.fillStyle=vgrad(-36,6,[[0,'#f6e6c0'],[1,'#c49a5e']]); ctx.beginPath(); ctx.moveTo(0,-3); ctx.quadraticCurveTo(22,-5,32,-18); ctx.quadraticCurveTo(40,-32,54,-36); ctx.lineTo(60,-22); ctx.quadraticCurveTo(46,-18,38,-6); ctx.quadraticCurveTo(24,6,0,3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(110,74,36,.6)'; ctx.lineWidth=1.5; ctx.stroke(); for(const q of [[12,-2],[22,-7],[30,-14],[38,-22],[46,-28]]){ ctx.beginPath(); ctx.moveTo(q[0]-2,q[1]-4); ctx.lineTo(q[0]+3,q[1]+5); ctx.stroke(); }
  ell(57,-29,4.5,8,'#7a5230',-.35);
  if(soa){ ctx.strokeStyle='rgba(255,250,220,.95)'; ctx.lineWidth=2.6; for(let i=0;i<3;i++){ const k=((G*1.6+i/3)%1); ctx.save(); ctx.globalAlpha=1-k; ctx.beginPath(); ctx.arc(58,-29,10+k*36,-1.2,.5); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle='#fff6c8'; ctx.font='800 20px "Baloo 2", Nunito, sans-serif'; const k=(G*.9)%1; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.fillText('♪',66+k*20,-40-k*34); ctx.restore(); }
  ctx.restore(); }
// a arca da aliança, levada nos ombros pelos sacerdotes (Josué 6:6)
function arca(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); glow(0,-30,90,'#fff0b0',.3);
  ctx.strokeStyle='#a8742a'; ctx.lineWidth=6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-104,0); ctx.lineTo(104,0); ctx.stroke();
  ctx.fillStyle=vgrad(-46,4,[[0,'#ffe08a'],[1,'#c8962e']]); rr(-40,-42,80,44,4); ctx.fill(); ctx.strokeStyle='rgba(140,90,20,.6)'; ctx.lineWidth=2; rr(-34,-36,68,32,3); ctx.stroke();
  ctx.fillStyle='#f2c24a'; rr(-44,-50,88,10,3); ctx.fill();
  for(const d of [-1,1]){ ctx.fillStyle='#f6d46a'; ctx.beginPath(); ctx.moveTo(d*34,-50); ctx.quadraticCurveTo(d*30,-82,d*4,-76); ctx.quadraticCurveTo(d*20,-66,d*14,-50); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* ----- a cidade de Jericó (vista de frente): muro alto com torres, portão fechado e casas dentro.
   queda 0..1: os pedaços do muro tombam para fora (para os lados), sem ninguém por perto ----- */
const CASAS=[[-300,92,230,'#e8d2a4'],[-206,108,262,'#dcc08e'],[-96,82,242,'#ead8b0'],[0,118,286,'#d8bc88'],[126,92,236,'#e4cc9c'],[222,104,256,'#dcc492']];
function casasDentro(){ palmeira(-250,-150,1.1); palmeira(96,-150,1.25); palmeira(300,-150,1.05);
  for(const [x,w,h,c] of CASAS){ ctx.fillStyle=vgrad(-h,0,[[0,c],[1,mix(c,'#7a5a3a',.3)]]); ctx.fillRect(x,-h,w,h-4); ctx.fillStyle=mix(c,'#ffffff',.25); ctx.fillRect(x-4,-h-6,w+8,8);
    ctx.fillStyle='rgba(70,46,26,.75)'; for(let k=0;k<2;k++){ const wx=x+w*(.25+k*.4); ctx.beginPath(); ctx.moveTo(wx,-h+50); ctx.lineTo(wx,-h+30); ctx.arc(wx+7,-h+30,7,Math.PI,0); ctx.lineTo(wx+14,-h+50); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle='rgba(0,0,0,.08)'; ctx.fillRect(x+w*.7,-h,w*.3,h-4); ctx.fillStyle='#8a5a34'; rr(x+w*.4,-56,w*.22,52,6); ctx.fill(); } }
function torre(tx,tw,th){ ctx.fillStyle=vgrad(-th,0,[[0,'#e8c88e'],[1,'#a87c46']]); ctx.fillRect(tx-tw/2,-th,tw,th);
  for(let k=0;k<3;k++) ctx.fillRect(tx-tw/2+k*(tw-16)/2,-th-18,16,20);
  ctx.fillStyle='rgba(0,0,0,.1)'; ctx.fillRect(tx+tw*.18,-th,tw*.32,th);
  ctx.fillStyle='#5a3a22'; rr(tx-5,-th+40,10,28,5); ctx.fill();
  ctx.strokeStyle='rgba(120,84,40,.3)'; ctx.lineWidth=2; for(let yy=-th+26;yy<-4;yy+=24){ ctx.beginPath(); ctx.moveTo(tx-tw/2,yy); ctx.lineTo(tx+tw/2,yy); ctx.stroke(); } }
function paredeFrente(){ ctx.fillStyle=vgrad(-178,0,[[0,'#f0d4a0'],[1,'#b88e56']]); ctx.fillRect(-360,-170,720,170);
  for(let xx=-356;xx<350;xx+=34) ctx.fillRect(xx,-188,18,20);
  ctx.strokeStyle='rgba(120,84,40,.32)'; ctx.lineWidth=2; for(let r=0,yy=-148;yy<-4;yy+=22,r++){ ctx.beginPath(); ctx.moveTo(-360,yy); ctx.lineTo(360,yy); for(let xx=-360+(r%2)*24;xx<360;xx+=48){ ctx.moveTo(xx,yy); ctx.lineTo(xx,yy+22); } ctx.stroke(); }
  ctx.strokeStyle=rgba('#fff4d8',.5); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-360,-169); ctx.lineTo(360,-169); ctx.stroke();
  for(const [tx,tw,th] of [[-340,74,226],[-72,58,214],[72,58,214],[340,74,226]]) torre(tx,tw,th);
  // portão de madeira bem fechado, com a tranca atravessada
  ctx.fillStyle='#5a3a22'; ctx.beginPath(); ctx.moveTo(-46,0); ctx.lineTo(-46,-78); ctx.arc(0,-78,46,Math.PI,0); ctx.lineTo(46,0); ctx.closePath(); ctx.fill();
  ctx.fillStyle=vgrad(-120,0,[[0,'#9a6a3a'],[1,'#6e4527']]); ctx.beginPath(); ctx.moveTo(-40,0); ctx.lineTo(-40,-78); ctx.arc(0,-78,40,Math.PI,0); ctx.lineTo(40,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(60,36,18,.55)'; ctx.lineWidth=2; ctx.beginPath(); for(const xx of [-26,-13,0,13,26]){ ctx.moveTo(xx,0); ctx.lineTo(xx,-112+Math.abs(xx)*.55); } ctx.stroke();
  ctx.fillStyle='#3a2a1a'; for(const yy of [-28,-86]) ctx.fillRect(-40,yy,80,6); ctx.fillStyle='#4a3018'; rr(-52,-62,104,12,4); ctx.fill(); ell(-30,-56,3,3,'#c8a050'); ell(30,-56,3,3,'#c8a050'); }
const SEGS=[[-400,-250],[-250,-110],[-110,0],[0,110],[110,250],[250,400]];
function cidade(x,y,s,o){ o=o||{}; const k=o.queda||0, tr=o.treme||0; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,8,480,.18);
  casasDentro();
  if(tr>0) ctx.translate(Math.sin(G*47)*tr*4,0);
  if(k<=0) paredeFrente();
  else SEGS.forEach(([x0,x1],i)=>{ const sg=x0+x1<0? -1 : 1, d=[1,.5,0,0,.5,1][i], ki=ss(d*.12,.58+d*.12,k), px=sg<0? Math.max(x0,-377) : Math.min(x1,377);
    ctx.save(); ctx.translate(px,ki*8); ctx.rotate(sg*ki*1.42); ctx.translate(-px,0); ctx.beginPath(); ctx.rect(x0,-320,x1-x0,330); ctx.clip(); paredeFrente(); if(ki>0){ ctx.fillStyle=rgba('#6a4a2a',ki*.16); ctx.fillRect(x0,-320,x1-x0,330); } ctx.restore(); });
  if(k>0){ const a=Math.sin(Math.min(1,k*1.25)*Math.PI)*.9+(k>=1? 0 : 0); if(a>.02){ ctx.save(); ctx.globalAlpha=a; for(let i=0;i<9;i++){ const px=-420+i*105, py=-20-((i*37)%40), r=60+k*70+(i%3)*14; shade(px+Math.sin(G+i)*8,py-k*30,r,r*.55,'#f4e6c8','#d8c098'); } ctx.restore(); }
    if(k>.6) for(let i=0;i<12;i++){ const px=(i%2? 1 : -1)*(390+((i*41)%150)), py=-6+((i*13)%14); shade(px,py,10+(i%3)*5,7+(i%2)*3,'#e0c48e','#a87c46'); } }
  ctx.restore(); }
const bob=(ph)=>Math.sin(G*1.4+(ph||0))*2, pulo=(ph,f)=>-Math.abs(Math.sin(G*(f||5)+(ph||0)))*16;
// o cortejo: sacerdotes com trombetas, a arca e o povo, andando para a direita a partir de x (a frente)
function cortejo(x,y,o){ o=o||{}; const soa=!!o.soa, anda=o.anda!==false, pose=anda? 'walk' : 'stand';
  const pessoas=[['povo4',-1020],['menina',-955],['mae',-900],['povo2',-835],['povo1',-770],['povo3',-705]];
  for(const [id,dx] of pessoas) person(id,x+dx,y+(Math.abs(dx)%3)*4,{pose,dir:1,ph:dx});
  person('sac3',x-620,y+2,{pose,dir:1,ph:1}); person('sac1',x-480,y,{pose,dir:1,ph:2}); arca(x-550,y-64,1);
  for(let i=6;i>=0;i--){ const id=['sac1','sac2','sac3'][i%3]; person(id,x-i*64,y+(i%2)*6,{pose,dir:1,ph:i*.7,horn:true,soa}); } }
// ----- cenas -----
SC.cidade = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  if(ep) setCam([-60,-150,zc(1.0,330)],[-200,-145,zc(1.05,320)],t/9); else setCam([-80,-165,zc(.95,640)],[-20,-150,zc(1.0,580)],t/9);
  fundoDeserto(1);
  layer(1,()=>{ chao(); palmeira(-560,10,.95); palmeira(560,8,1.05); palmeira(660,14,.85); cidade(80,-6,.92,{});
    tenda(-720,30,.8,'#c9784a'); tenda(-880,22,.7,'#8a9ac8');
    person('povo1',-470,14,{pose:'stand',dir:1}); person('mae',-410,20,{pose:'stand',dir:1,ph:1}); person('menino',-360,24,{pose:'lookup',dir:1,ph:2}); person('povo2',-540,10,{pose:'stand',dir:1,ph:3}); }); };
SC.menino = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.65; const ep=W<700, fala=TALK==='menino';
  if(ep) setCam([-150,-150,zc(1.15,210)],[-150,-155,zc(1.2,200)],t/8); else setCam([-110,-160,zc(1.0,380)],[-80,-165,zc(1.08,340)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ chao(); palmeira(-520,6,1); cidade(340,-4,1.25,{});
    person('mae',-330,10,{pose:'stand',dir:1,ph:1}); person('josue',-245,8,{pose: TALK==='josue'? 'open' : 'stand',dir:1}); person('menino',-150,14,{pose: fala? 'point' : 'lookup',dir:1,up:true});
    if(!fala) brilhos(80,-300,60,2); }); };
// Deus fala com Josué: a luz vem do alto; a "visão" mostra o plano (7 voltas, depois as trombetas)
function visao(cx,cy,s,tipo,t,dur){ ctx.save(); ctx.translate(cx,cy); ctx.scale(s,s); glow(0,0,200,'#fff8d8',.45);
  ctx.globalAlpha=clamp(t/.8,0,1);
  if(tipo===1){ const n=clamp(Math.floor(t/Math.max(1,dur-1)*7)+1,1,7), q=(t/Math.max(1,dur-1)*7)%1;
    ctx.save(); ctx.translate(0,24); ctx.scale(.16,.16); cidade(0,0,1,{}); ctx.restore();
    ctx.strokeStyle='rgba(255,250,225,.9)'; ctx.lineWidth=3; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.ellipse(0,10,110,46,0,0,7); ctx.stroke(); ctx.setLineDash([]);
    const a=Math.PI/2+q*Math.PI*2; ell(Math.cos(a)*110,10+Math.sin(a)*46,8,8,'#f2c24a');
    for(let i=0;i<7;i++){ const on=i<n; ell(-90+i*30,-74,9,9,on? '#ffe27a' : 'rgba(255,255,255,.45)'); if(on) brilho4(-90+i*30,-74,6,.6+.4*Math.sin(G*4+i)); } }
  else { const n=clamp(Math.floor(t/Math.max(1,dur-1)*9),0,7);
    for(let i=0;i<7;i++){ const a=Math.PI+(i+.5)/7*Math.PI, hx=Math.cos(a)*120, hy=20+Math.sin(a)*90; ctx.save(); ctx.globalAlpha=i<n? 1 : .3; ctx.translate(hx,hy); ctx.scale(.8,.8); chifre(i<n && i===n-1,-30,14); ctx.restore(); }
    if(n>=7){ ctx.save(); ctx.translate(0,40); ctx.scale(.14,.14); cidade(0,0,1,{queda:ss(dur-2.4,dur-.6,t)}); ctx.restore(); } }
  ctx.restore(); }
SC.plano = t=>{ const L=linha(), tipo=L.vis||1; LIGHT.dx=-1; LIGHT.rim='#fff0c0'; LIGHT.rimA=.8; const ep=W<700;
  if(ep) setCam([-20,-190,zc(1.1,230)],[-20,-195,zc(1.15,220)],t/8); else setCam([60,-170,zc(1.0,420)],[60,-175,zc(1.1,380)],t/8);
  fundoDeserto(.4);
  layer(1,()=>{ chao(.4); tenda(-360,14,.9,'#c9784a'); tenda(-500,6,.8,'#8a9ac8'); palmeira(-620,8,.9);
    godRays(-30,-620,660,.3,G,'#fff0c0'); glow(-30,-90,230,'#fff4cc',.35);
    person('josue',-30,10,{pose: tipo===1? 'pray' : 'lookup',dir:1,up:true});
    if(ep) visao(-20,-360,.78,tipo,lt(t),L.dur||8); else visao(250,-250,1,tipo,lt(t),L.dur||8); }); };
SC.josue_povo = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.6; const ep=W<700, fala=TALK==='josue';
  if(ep) setCam([-90,-145,zc(1.2,220)],[-60,-145,zc(1.2,215)],t/8); else setCam([20,-150,zc(1.05,420)],[60,-150,zc(1.15,380)],t/8);
  fundoDeserto(.85);
  layer(1,()=>{ chao(.85); cidade(760,-30,.5,{}); tenda(-480,6,.9,'#c9784a'); palmeira(-600,4,.9);
    person('josue',-170,6,{pose: fala? 'open' : 'stand',dir:1});
    [['sac1',30,0],['sac2',100,8],['sac3',170,2]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'stand',dir:-1,ph:i,horn:2}));
    [['povo1',250,6],['mae',320,12],['menino',380,18],['povo4',440,8],['povo3',520,14],['povo2',590,6]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'stand',dir:-1,ph:i+3})); }); };
SC.marcha = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, fx=lerp(-60,700,ss(0,11,t));
  if(ep){ cam.x=fx-200; cam.y=-150; cam.z=zc(1.05,260); } else { cam.x=fx-300; cam.y=-160; cam.z=zc(1.0,520); }
  fundoDeserto(1);
  layer(1,()=>{ chao(); palmeira(-900,-10,1); cidade(200,-30,1.15,{}); palmeira(820,-6,1.1); cortejo(fx,10,{soa:true});
    // o povo marcha calado ("shhh" só sobre o povo); os sacerdotes vão tocando as trombetas (Josué 6:9-10)
    for(let i=0;i<3;i++){ const k=((G*.4+i/3)%1), sx=fx-i*110-760, sy=-130-k*50; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.8; ctx.font='800 22px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffffff'; ctx.strokeStyle='rgba(43,58,85,.45)'; ctx.lineWidth=4; ctx.strokeText('shhh…',sx,sy); ctx.fillText('shhh…',sx,sy); ctx.restore(); } }); };
// dias contados no alto da tela (n acesos de tot)
function contador(n,tot,cor,rot){ const u=Math.max(1,.6*720/innerHeight), vis=Math.min(W,720*innerWidth/innerHeight), gap=Math.min(46*u,(vis-40)/tot), y=innerHeight<=520? (MODE==='game'? H*.86 : H*.8) : H*.16; // celular deitado: a legenda fica em cima
  for(let i=0;i<tot;i++){ const x=W/2+(i-(tot-1)/2)*gap, on=i<n; ell(x,y,15*u,15*u,on? cor : 'rgba(255,255,255,.55)'); if(on){ glow(x,y,30*u,'#fff4cc',.5); ctx.save(); ctx.font='800 '+Math.round(17*u)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#5a3a10'; ctx.fillText(String(i+1),x,y+6*u); ctx.restore(); } }
  if(rot){ ctx.save(); ctx.font='800 '+Math.round(24*u)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(43,58,85,.55)'; ctx.lineWidth=5; ctx.strokeText(rot,W/2,y-26*u); ctx.fillText(rot,W/2,y-26*u); ctx.restore(); } }
SC.dias = t=>{ const L=linha(), d=Math.max(3,(L.dur||7)-1.2), q=clamp(lt(t)/d,0,.999), n=Math.floor(q*6)+1, f=(q*6)%1; LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  const fx=lerp(-300,60,ss(0,d+1,t)); cam.x=fx-(ep? 20 : 60); cam.y=-150; cam.z=zc(1.15,ep? 220 : 380);
  layer(0,()=>{ ceuDeserto(.7+.3*Math.sin(f*Math.PI)); sunDisk2(lerp(-560,560,f),-110-Math.sin(f*Math.PI)*200,36); });
  layer(.25,()=>ridge(-24,120,.004,3,'#b8c0d0','#d0d4dc',2600)); layer(.45,()=>ridge(-4,46,.006,7,'#d8c49a','#e0cca0',2600));
  layer(1,()=>{ chao(); cidade(420,-30,.9,{}); palmeira(-700,0,.9);
    person('sac1',fx+190,0,{pose:'walk',dir:1,horn:true}); person('sac2',fx+130,4,{pose:'walk',dir:1,ph:1,horn:true});
    person('mae',fx-70,8,{pose:'walk',dir:1,ph:2}); person('menino',fx,14,{pose:'walk',dir:1,ph:3}); person('povo1',fx-150,4,{pose:'walk',dir:1,ph:4}); });
  if(P.started) contador(n,6,'#ffd860','Dia '+n); };
// sete voltas em volta da cidade: a pista é uma elipse no chão; quem está atrás passa por trás do muro
function andaPista(cx,cy,rx,ry,th,s,ids,soa,quem){ const lista=ids.map((id,i)=>{ const a=th-i*.17; return {id,a,x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry,sn:Math.sin(a)}; });
  for(const p of lista){ if((quem==='tras')!==(p.sn<0)) continue; const k=.72+.28*(p.sn+1)/2; person(p.id,p.x,p.y,{pose:'walk',dir:p.sn>0? -1 : 1,s:s*k,horn:p.id.startsWith('sac'),soa,ph:p.a}); } }
SC.sete_voltas = t=>{ const L=linha(), d=Math.max(3,(L.dur||8)-1.2), q=clamp(lt(t)/d,0,.999), n=Math.floor(q*7)+1, th=Math.PI/2+q*7*Math.PI*2; LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700;
  if(ep) setCam([0,-120,zc(1,420)],[0,-120,zc(1,420)],1); else setCam([0,-125,zc(1,660)],[0,-115,zc(1.05,620)],t/9);
  fundoDeserto(1);
  const ids=['sac1','sac2','sac3','povo1','mae','menino'];
  layer(1,()=>{ chao(); palmeira(-700,-20,.9); palmeira(720,-10,1);
    ctx.save(); ctx.strokeStyle='rgba(255,250,235,.6)'; ctx.lineWidth=5; ctx.setLineDash([14,14]); ctx.beginPath(); ctx.ellipse(0,0,520,95,0,0,7); ctx.stroke(); ctx.restore();
    andaPista(0,0,520,95,th,.9,ids,false,'tras'); cidade(0,-20,.62,{}); andaPista(0,0,520,95,th,.9,ids,false,'frente'); });
  if(P.started) contador(n,7,'#ffd860','Volta '+n); };
SC.gritem = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.65; const ep=W<700, fala=TALK==='josue';
  if(ep) setCam([-250,-150,zc(1.2,210)],[-250,-150,zc(1.25,200)],t/8); else setCam([-200,-155,zc(1.05,440)],[-160,-155,zc(1.15,400)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ chao(); cidade(330,-20,.95,{});
    [['sac1',-60,10],['sac2',0,18],['sac3',60,8]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'stand',dir:1,ph:i,horn:2}));
    [['povo2',-560,14],['povo3',-500,24],['menina',-450,30],['povo1',-400,16]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'stand',dir:1,ph:i+2}));
    person('josue',-250,16,{pose: fala? 'armsup' : 'open',dir:1}); if(fala) brilhos(-250,-150,60,3); }); };
let tPrevCaem=-1;
SC.caem = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.65; const ep=W<700, k=ss(2.5,6,t), soa=t>.3, grita=t>1.4;
  if(t<tPrevCaem) tPrevCaem=-1; const cruzou=q=>tPrevCaem<q && t>=q; if(P.playing && MODE==='film'){ if(cruzou(.35)) fanfarra(); if(cruzou(1.5)) gritoSom(.9); if(cruzou(2.5)) desaba(); } tPrevCaem=t;
  if(ep) setCam([-520,-150,zc(1,260)],[420,-140,zc(1,380)],ss(1.6,3.4,t)); else setCam([-80,-160,zc(1,760)],[-40,-155,zc(1.02,740)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ chao(); palmeira(-860,6,.9); cidade(420,-10,.75,{queda:k,treme:t>1.6&&k<.1? 1 : 0});
    [['sac1',-420,4],['sac2',-370,14],['sac3',-320,4]].forEach(([id,x,y],i)=>person(id,x,y,{pose:'stand',dir:1,ph:i,horn:true,soa}));
    [['povo2',-760,6],['povo3',-710,18],['menina',-665,24],['povo1',-620,8],['mae',-570,18],['menino',-525,24],['povo4',-480,10]].forEach(([id,x,y],i)=>person(id,x,y+(grita? pulo(i,4)*.4 : 0),{pose: grita? 'armsup' : 'stand',dir:1,ph:i+2}));
    person('josue',-820,10,{pose: grita? 'armsup' : 'open',dir:1});
    if(grita && k<.9){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=4; for(let i=0;i<4;i++){ const q=((G*1.3+i/4)%1); ctx.globalAlpha=1-q; ctx.beginPath(); ctx.arc(-560,-120,60+q*240,-.5,.5); ctx.stroke(); } ctx.restore(); }
    if(k>.95) brilhos(420,-120,260,6); }); };
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, fala=TALK==='menino';
  if(ep) setCam([-40,-150,zc(1.2,210)],[-40,-150,zc(1.25,200)],t/8); else setCam([-20,-155,zc(1.05,440)],[20,-155,zc(1.15,400)],t/8);
  fundoDeserto(1);
  layer(1,()=>{ chao(); cidade(600,-40,.7,{queda:1}); palmeira(-620,4,.95);
    [['povo2',-360,10],['povo3',-280,22],['mae',-200,16],['povo4',60,14],['menina',120,24],['povo1',185,12]].forEach(([id,x,y],i)=>person(id,x,y+pulo(i,5),{pose:'armsup',dir: x<0? 1 : -1,ph:i}));
    person('menino',-40,26+(fala? 0 : pulo(9,6)),{pose: fala? 'open' : 'armsup',dir:1});
    person('josue',-120,18,{pose:'open',dir:1}); fitas(-40,-420,900,22); brilhos(-40,-160,120,4); }); };
SC.fama = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.75; const ep=W<700;
  if(ep) setCam([-40,-150,zc(1.2,210)],[-40,-160,zc(1.0,250)],t/9); else setCam([0,-150,zc(1.15,380)],[0,-170,zc(.95,520)],t/9);
  fundoDeserto(.5);
  layer(1,()=>{ chao(.5); cidade(460,-40,.55,{queda:1}); tenda(-480,6,.85,'#c9784a'); palmeira(-620,4,.9);
    glow(-40,-120,260,'#fff0c0',.35);
    [['povo1',-260,12],['mae',-200,20],['menino',-150,26],['sac1',80,14],['povo3',140,22],['menina',190,28]].forEach(([id,x,y],i)=>person(id,x,y,{pose: i%2? 'armsup' : 'stand',dir: x<0? 1 : -1,ph:i,horn:id==='sac1'? 2 : 0}));
    person('josue',-40,16,{pose:'open',dir:1}); coracao(-40,-200+Math.sin(G*2)*6,12,'#f07a8a'); brilhos(-40,-150,140,5); }); };
//@@ROTEIRO
const CH=[ 'Uma cidade fechada', 'O plano de Deus', 'Marchando em silêncio', 'As muralhas caem' ];
const N=(t)=>({who:'Narrador',text:t}), DEUS=t=>({who:'Deus',text:t}), JOS=t=>({who:'Josué',text:t,talk:'josue'}), MEN=t=>({who:'Menino do povo',text:t,talk:'menino'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'cidade', ...N('O povo de Deus chegou perto de Jericó, uma cidade com muralhas enormes. Os portões estavam bem fechados. (Josué 6:1)')},
  {sc:'menino', ...MEN('Josué, como a gente vai entrar? Essa muralha é muito alta!')},
  {card:1},
  {sc:'plano', vis:1, ...DEUS('Josué, marchem em volta da cidade uma vez por dia, durante seis dias. No sétimo dia, deem sete voltas. (Josué 6:2-4)')},
  {sc:'plano', vis:2, ...DEUS('Depois, os sacerdotes tocam as trombetas, e todo o povo dá um grito bem forte. As muralhas vão cair! (Josué 6:5)')},
  {sc:'josue_povo', ...JOS('Vamos fazer tudo do jeitinho que Deus mandou!')},
  {card:2},
  {sc:'marcha', ...N('Todo dia, o povo marchava em volta da cidade, sem falar nada. Os sacerdotes iam tocando as trombetas, na frente da arca de Deus. (Josué 6:8-13)')},
  {sc:'dias', ...MEN('Primeiro dia… segundo… terceiro… quarto, quinto, sexto! (Josué 6:14)')},
  {sc:'sete_voltas', ...N('No sétimo dia, eles deram uma volta, duas, três… até sete voltas! (Josué 6:15)')},
  {card:3},
  {sc:'gritem', ...JOS('Agora, gritem! Deus entregou a cidade a vocês! (Josué 6:16)')},
  {sc:'caem', ...N('As trombetas tocaram, o povo gritou bem forte… e as muralhas caíram! (Josué 6:20)')},
  {sc:'festa', ...MEN('Deu certo! Deus cumpriu a promessa!')},
  {summary:true, sc:'fama', ...N('Deus estava com Josué, e a fama dele se espalhou por toda a terra. (Josué 6:27)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], cidade:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],
  menino:[[57,60,64],[60,64,67],[55,59,62],[57,60,64]], plano:[[60,64,67,72],[65,69,72,77],[62,65,69,74],[67,71,74,79]], josue_povo:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  marcha:[[57,60,64],[55,59,62],[53,57,60],[55,59,62]], dias:[[60,64,67],[62,65,69],[64,67,71],[65,69,72]], sete_voltas:[[60,64,67],[62,65,69],[64,67,71],[67,71,74]],
  gritem:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], caem:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  fama:[[60,64,67,72],[65,69,72,77],[62,65,69,74],[67,71,74,79]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
// trombeta (chifre): duas ondas com filtro, um pouquinho de vibrato
function trombeta(n,dur,vol,delay){ if(!AC) return; const t0=AC.currentTime+(delay||0); dur=dur||.7; vol=vol||.07;
  for(const det of [-5,5]){ const o=AC.createOscillator(); o.type='sawtooth'; o.frequency.value=NF(n); o.detune.value=det; const lf=AC.createOscillator(), lg=AC.createGain(); lf.frequency.value=5.5; lg.gain.value=6; lf.connect(lg); lg.connect(o.detune);
    const f=AC.createBiquadFilter(); f.type='lowpass'; f.frequency.setValueAtTime(600,t0); f.frequency.linearRampToValueAtTime(1900,t0+.08); const g=AC.createGain(); g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+.06); g.gain.setValueAtTime(vol,t0+dur*.7); g.gain.linearRampToValueAtTime(0,t0+dur);
    o.connect(f); f.connect(g); g.connect(musicGain); g.connect(verb); o.start(t0); o.stop(t0+dur+.05); lf.start(t0); lf.stop(t0+dur+.05); } }
function fanfarra(){ [[60,.5,0],[67,.5,.5],[72,1.2,1.0]].forEach(([n,d,w])=>{ trombeta(n,d,.06,w); trombeta(n-12,d,.04,w); }); }
// "êêê!": um grito de muita gente (ruído filtrado + vozes graves)
function gritoSom(f){ if(!AC) return; f=f||1; const t0=AC.currentTime, s=AC.createBufferSource(); s.buffer=noiseBuf; const b=AC.createBiquadFilter(); b.type='bandpass'; b.frequency.value=700; b.Q.value=1.2; const g=AC.createGain(); g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(.22*f,t0+.08); g.gain.exponentialRampToValueAtTime(.001,t0+.9*f+.2); s.connect(b); b.connect(g); g.connect(musicGain); s.start(t0); s.stop(t0+1.3);
  [55,59,62].forEach(n=>{ const o=AC.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(NF(n),t0); o.frequency.linearRampToValueAtTime(NF(n+2),t0+.5); const lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900; const og=AC.createGain(); og.gain.setValueAtTime(0,t0); og.gain.linearRampToValueAtTime(.025*f,t0+.06); og.gain.exponentialRampToValueAtTime(.0005,t0+.8*f+.1); o.connect(lp); lp.connect(og); og.connect(musicGain); o.start(t0); o.stop(t0+1); }); }
function desaba(){ if(!AC) return; thunder(); setTimeout(thunder,450); [72,76,79,84].forEach((m,i)=>pluck(m,.06,1.2+i*.14)); }
//@@GAME
/* ================= JOGO DE RECOMPENSA: As Muralhas de Jericó (3 fases, cada uma de um jeito) =================
   Fase 1 · Marcha em volta: arraste o povo em volta da cidade, contando as voltas: 1, 2, 3... até 7.
   Fase 2 · As trombetas: 7 sacerdotes; toque na trombeta que brilha (cada uma faz um som), até as 7 tocarem.
   Fase 3 · O grande grito: toque bem rápido (ou segure) no botão do grito; a barra enche e as muralhas caem.
   Ninguém perde: errar só faz repetir. Sem tempo. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Marcha em volta', voice:['r1','Agora é a sua vez! Fase um: arraste o povo em volta da cidade. Vamos contar sete voltas!'] },
  { name:'Fase 2 · As trombetas', voice:['r2','Fase dois: toque na trombeta que está brilhando, para ela tocar!'] },
  { name:'Fase 3 · O grande grito', voice:['r3','Fase três: toque bem rápido no botão do grito, para o povo gritar bem forte!'] },
];
const CONTA=[ {voice:['k1','Uma!']}, {voice:['k2','Duas!']}, {voice:['k3','Três!']}, {voice:['k4','Quatro!']}, {voice:['k5','Cinco!']}, {voice:['k6','Seis!']}, {voice:['k7','Sete!']} ];
const NOTAS=[60,62,64,67,69,72,74];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const VIS=()=>Math.min(W,720*innerWidth/innerHeight), VX0=()=>(W-VIS())/2; // parte da tela virtual que aparece (celular em pé corta os lados)
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2, drag:null,
    th:Math.PI/2, prog:0, n1:0,
    ordem:[], n2:0, soa:[0,0,0,0,0,0,0], wob:[0,0,0,0,0,0,0], todas:0,
    forca:0, segura:false, n3:0, queda:0, batida:0 });
  if(n===2){ const o=[0,1,2,3,4,5,6]; for(let i=6;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } GS.ordem=o; }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🚶 '+g.n1+' / 7') : (n===2? ('🎺 '+g.n2+' / 7') : ('📣 '+Math.round(g.forca*100)+'%')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }
// fundo do jogo (em coordenadas da tela): céu, morros e areia
function horizonte(){ return W<700? H*.3 : H*.38; }
function fundoJogo(hz){ const u=U(); ctx.fillStyle=vgrad(0,hz,[[0,'#8cd0f2'],[1,'#fbe7c4']]); ctx.fillRect(0,0,W,hz+4);
  glow(W*.82,hz*.4,140*u,'#fff4cc',.6); ell(W*.82,hz*.4,26*u,26*u,'#fff4d0'); cloud(W*.25,hz*.35,.6*u,'#ffffff','#e6eef4',.7); cloud(W*.62,hz*.22,.45*u,'#ffffff','#e6eef4',.6);
  ctx.fillStyle='#d8c49a'; ctx.beginPath(); ctx.moveTo(0,hz+2); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,hz-16*u-Math.sin(x*.006+1)*12*u-Math.sin(x*.017)*5*u); ctx.lineTo(W,hz+2); ctx.closePath(); ctx.fill();
  ctx.fillStyle=vgrad(hz,H,[[0,'#ecd6a4'],[1,'#c8a670']]); ctx.fillRect(0,hz,W,H-hz);
  for(let i=0;i<18;i++){ const x=((i*197)%1000)/1000*W, y=hz+20+((i*61)%100)/100*(H-hz-30); ell(x,y,(4+(i%3)*3)*u,2.2*u,'rgba(140,100,60,.2)'); } }
// desenha a cidade em coordenadas da tela (cx = meio, by = base do muro)
function cidadeTela(cx,by,s,o){ ctx.save(); ctx.translate(cx,by); ctx.scale(s,s); cidade(0,0,1,o); ctx.restore(); }
/* ----- fase 1: a pista em volta da cidade ----- */
function pista(){ const u=U(), v=VIS(), x0=VX0();
  if(W<700) return { cx:W/2, cy:H*.5, rx:v*.4, ry:H*.18, cs:v*.4*.9/400, ps:.5*u, cby:H*.5 };
  if(deitado()) return { cx:W/2, cy:H*.56, rx:Math.min(v*.34,560), ry:H*.18, cs:.5, ps:.62*u, cby:H*.56 };
  return { cx:W/2, cy:H*.52, rx:Math.min(v*.36,560), ry:H*.18, cs:.52, ps:.82*u, cby:H*.52 }; }
const ptP=(a)=>{ const p=pista(); return [p.cx+Math.cos(a)*p.rx, p.cy+Math.sin(a)*p.ry]; };
const angP=(x,y)=>{ const p=pista(); return Math.atan2((y-p.cy)/p.ry,(x-p.cx)/p.rx); };
const RG=()=>50*U();
/* ----- fase 2: sete sacerdotes ----- */
function sacPos(i){ const u=U(), v=VIS(), x0=VX0();
  if(W<700){ const top=i<4, c=top? i : i-4, nn=top? 4 : 3; return { x:x0+v*(c+.5)/nn, y: top? H*.52 : H*.72, s:.78*u }; }
  return { x:x0+v*(.1+i*.8/6), y:H*.74, s:(deitado()? .9 : 1)*u }; }
const RT=()=> W<700? Math.min(44*U(),VIS()/8.4) : 56*U();
const alvoSac=(i)=>{ const q=sacPos(i); return [q.x+22*q.s,q.y-80*q.s]; };
/* ----- fase 3: o botão do grito e a barra de força ----- */
function botao(){ const u=U(), v=VIS(), x0=VX0(); if(W<700) return { x:W/2, y:H*.6, r:58*u }; return { x:x0+v*.86, y:H*.56, r:62*u }; }
function barra(){ const u=U(), v=VIS(), x0=VX0(); if(W<700) return { x:x0+v*.12, y:H*.26, w:v*.76, h:22*u }; if(deitado()){ const b=botao(); return { x:b.x-Math.min(v*.12,150), y:H*.78, w:Math.min(v*.24,300), h:24*u }; } // a legenda fica em cima
  return { x:W/2-Math.min(v*.3,300), y:H*.22, w:Math.min(v*.6,600), h:24*u }; }
function cidade3(){ const v=VIS(), x0=VX0(); if(W<700) return { x:W/2, y:H*.46, s:v*.86/800 }; return { x:x0+v*.42, y:H*.66, s:deitado()? .62 : .66 }; }
function alvosJogo(){ const g=GS, u=U(); // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1) return { drag: !g.finished && !g.drag? [[ptP(g.th),ptP(g.th+(g.prog<0? -1.1 : 1.1))]] : [], r:RG() };
  if(g.phase===2) return { tap: !g.finished && g.n2<7? [alvoSac(g.ordem[g.n2])] : [], r:RT() };
  const b=botao(); return { tap: !g.finished? [[b.x,b.y]] : [], r:b.r }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ const p=pista(), [tx,ty]=ptP(g.th), d=Math.hypot(w.sx-tx,w.sy-ty), nr=Math.hypot((w.sx-p.cx)/p.rx,(w.sy-p.cy)/p.ry);
    if(d<RG()*1.8 || Math.abs(nr-1)<.45){ g.drag={a0:angP(w.sx,w.sy)}; pluck(72,.04); } else gsay('r6','Arraste o povo pelo caminho, em volta da cidade!'); return; }
  if(g.phase===2){ let best=-1, bd=RT()*1.25; for(let i=0;i<7;i++){ const [x,y]=alvoSac(i), q=sacPos(i), d=Math.min(Math.hypot(w.sx-x,w.sy-y),Math.hypot(w.sx-q.x,w.sy-(q.y-45*q.s))); if(d<bd){ bd=d; best=i; } }
    if(best<0) return; const certo=g.ordem[g.n2];
    if(best===certo){ g.soa[best]=1.3; trombeta(NOTAS[best],.75,.075); g.n2++; hud(); if(g.n2>=7) finishPhase(); else if(g.n2===3) gsay('o4','Muito bem!'); else if(g.n2===5) gsay('r15','Faltam só duas trombetas!'); }
    else { g.wob[best]=.5; g.badBy[1]+=.2; trombeta(NOTAS[best]-12,.3,.035); gsay('r7','Toque na trombeta que está brilhando!'); } return; }
  const b=botao(); if(Math.hypot(w.sx-b.x,w.sy-b.y)<b.r*1.35){ g.segura=true; g.forca=Math.min(1,g.forca+1/12); g.n3++; g.batida=.25; gritoSom(.35+.4*g.forca); pluck(60+Math.round(g.forca*24),.05); hud();
    if(g.forca>=1) finishPhase(); else if(g.n3===4) gsay('r8','Mais forte!'); else if(g.n3===8) gsay('r12','Quase lá!'); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), g=GS, d=g.drag; if(g.phase!==1||g.finished) return;
  const a=angP(w.sx,w.sy); let da=a-d.a0; while(da>Math.PI) da-=Math.PI*2; while(da<-Math.PI) da+=Math.PI*2; d.a0=a; if(Math.abs(da)>1.2) return;
  g.th+=da; g.prog+=da; const voltas=Math.min(7,Math.floor(Math.abs(g.prog)/(Math.PI*2)));
  if(voltas>g.n1){ g.n1=voltas; hud(); [72,76,79].forEach((m,i)=>pluck(m+g.n1,.06,i*.08)); const c=CONTA[g.n1-1].voice; gsay(c[0],c[1],true); if(g.n1>=7) finishPhase(); } });
const fimToque=()=>{ if(MODE!=='game') return; GS.drag=null; GS.segura=false; };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; g.drag=null; g.segura=false; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ setTimeout(()=>gsay('r10','Sete voltas! Muito bem!',true),(REC_DUR.k7||.8)*1000+150); g.fimFala=Math.max(3.4,(REC_DUR.k7||.8)+(REC_DUR.r10||2.5)+1); }
  else if(g.phase===2){ g.todas=2.2; fanfarra(); setTimeout(()=>gsay('r11','As sete trombetas tocaram!',true),1300); g.fimFala=Math.max(4.4,(REC_DUR.r11||2.5)+2.2); }
  else { gritoSom(1.2); desaba(); g.forca=1; hud(); setTimeout(()=>gsay('r9','As muralhas caíram! Deus cumpriu a promessa!',true),1400); } }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; g.drag=null; } /* a tela girou: reencaixa (tudo é calculado da tela a cada quadro) */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  for(let i=0;i<7;i++){ if(g.soa[i]>0) g.soa[i]-=dt; if(g.wob[i]>0) g.wob[i]-=dt; } if(g.todas>0) g.todas-=dt; if(g.batida>0) g.batida-=dt;
  if(g.phase===3){ if(g.segura && !g.finished && g.banner<1.6){ g.forca=Math.min(1,g.forca+dt*.3); hud(); if(g.forca>=1) finishPhase(); } if(g.finished) g.queda=Math.min(1,g.queda+dt*.4); }
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5.5,(REC_DUR.r9||3.5)+2.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_jerico_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } } }
function dica(msg){ if(!msg) return; const ep=W<700, my= ep? H*.1+40 : H*.955; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); }
function gameDraw(){ const g=GS, u=U(), hz=horizonte(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  fundoJogo(hz);
  if(g.phase===1){ const p=pista(), ids=['sac1','sac2','povo1','mae','menino'], d=g.prog<0? -1 : 1;
    ctx.save(); ctx.strokeStyle='rgba(255,250,235,.75)'; ctx.lineWidth=6*u; ctx.setLineDash([14*u,14*u]); ctx.beginPath(); ctx.ellipse(p.cx,p.cy,p.rx,p.ry,0,0,7); ctx.stroke(); ctx.restore();
    // setinhas mostrando o caminho, à frente do povo
    if(!g.finished) for(let i=1;i<=3;i++){ const a=g.th+d*(.35+i*.32), [x,y]=ptP(a), [x2,y2]=ptP(a+d*.05), an=Math.atan2(y2-y,x2-x); ctx.save(); ctx.globalAlpha=.35+.25*Math.sin(G*4-i); ctx.translate(x,y); ctx.rotate(an); ctx.fillStyle='#fff6d0'; ctx.beginPath(); ctx.moveTo(12*u,0); ctx.lineTo(-8*u,-10*u); ctx.lineTo(-8*u,10*u); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const anda=(quem)=>{ ids.forEach((id,i)=>{ const a=g.th-d*i*.2, sn=Math.sin(a); if((quem==='tras')!==(sn<0)) return; const [x,y]=ptP(a), k=.75+.25*(sn+1)/2, vx=-Math.sin(a)*d; person(id,x,y,{pose: g.drag? 'walk' : 'stand',dir: vx>0? 1 : -1,s:p.ps*k,horn:id.startsWith('sac'),ph:i}); }); };
    anda('tras'); cidadeTela(p.cx,p.cby,p.cs,{treme: g.finished? .6 : 0}); anda('frente');
    if(!g.drag && !g.finished){ const [x,y]=ptP(g.th); glow(x,y-40*p.ps,80*u,'#fff7d0',.3+.15*Math.sin(G*4)); const k=(G*.6)%1, [hx,hy]=ptP(g.th+d*k*1.1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.font=Math.round(40*u)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',hx+8*u,hy+30*u); ctx.restore(); }
    contador(g.n1,7,'#ffd860',''); if(g.finished) brilhos(p.cx,p.cby-100*p.cs,300*p.cs,5); }
  else if(g.phase===2){ const c=cidade3(); cidadeTela(c.x,W<700? H*.36 : H*.46,c.s*(W<700? .9 : .7),{});
    for(let i=0;i<7;i++){ const q=sacPos(i), ativo=!g.finished && g.ordem[g.n2]===i, feito=g.ordem.indexOf(i)<g.n2, sh=g.wob[i]>0? Math.sin(G*50)*5 : 0, [ax,ay]=alvoSac(i);
      if(ativo){ glow(ax,ay,90*u,'#fff4b0',.55+.2*Math.sin(G*6)); ctx.save(); ctx.strokeStyle='rgba(255,246,200,.95)'; ctx.lineWidth=4*u; ctx.beginPath(); ctx.arc(ax,ay,RT()*(1+.08*Math.sin(G*6)),0,7); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.fillStyle='#ffe27a'; const ay2=q.y-150*q.s+Math.sin(G*5)*6*u; ctx.beginPath(); ctx.moveTo(q.x-12*u,ay2-14*u); ctx.lineTo(q.x+12*u,ay2-14*u); ctx.lineTo(q.x,ay2); ctx.closePath(); ctx.fill(); ctx.restore(); }
      person(['sac1','sac2','sac3'][i%3],q.x+sh,q.y,{pose:'stand',dir:1,s:q.s,horn:true,soa:g.soa[i]>0||g.todas>0,ph:i});
      if(feito) brilho4(q.x-20*q.s,q.y-120*q.s,7*u,.7+.3*Math.sin(G*4+i)); }
    if(g.finished) brilhos(W/2,H*.4,W*.3,6); }
  else { const c=cidade3(), b=botao(), br=barra();
    cidadeTela(c.x,c.y,c.s,{queda:g.queda,treme: g.finished? 0 : g.forca*.9});
    // o povo, longe do muro
    const pv=W<700? [['povo2',.16],['mae',.32],['menino',.5],['povo1',.68],['povo3',.84]] : [['josue',.06],['povo2',.14],['mae',.2],['menino',.26],['povo1',.32],['menina',.37]];
    pv.forEach(([id,fx],i)=>{ const x=VX0()+VIS()*fx, y=W<700? H*.97 : H*.92, s=(W<700? .62 : .8)*u, fest=g.finished; person(id,x,y+(fest? pulo(i,5)*s : 0),{pose: fest||g.batida>0? 'armsup' : 'stand',dir:1,s,ph:i}); });
    if(g.batida>0 && !g.finished){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.8)'; ctx.lineWidth=4*u; ctx.globalAlpha=g.batida*3; const ox=W<700? W/2 : VX0()+VIS()*.22, oy=W<700? H*.86 : H*.78; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(ox,oy,(40+i*30+(.25-g.batida)*200)*u,-2.2,-.9); ctx.stroke(); } ctx.restore(); }
    // barra de força
    ctx.save(); ctx.fillStyle='rgba(255,253,246,.9)'; rr(br.x-6*u,br.y-6*u,br.w+12*u,br.h+12*u,(br.h+12*u)/2); ctx.fill(); ctx.fillStyle='rgba(43,58,85,.15)'; rr(br.x,br.y,br.w,br.h,br.h/2); ctx.fill();
    if(g.forca>0){ ctx.fillStyle=vgrad(br.y,br.y+br.h,[[0,'#ffd860'],[1,'#e8703a']]); rr(br.x,br.y,Math.max(br.h,br.w*g.forca),br.h,br.h/2); ctx.fill(); } ctx.restore();
    // o botão do grito
    if(!g.finished){ const pr=g.segura? .92 : 1+.04*Math.sin(G*5); glow(b.x,b.y,b.r*1.8,'#fff4b0',.5); ctx.save(); ctx.translate(b.x,b.y); ctx.scale(pr,pr); ctx.fillStyle=vgrad(-b.r,b.r,[[0,'#ff9a5a'],[1,'#d0502a']]); ctx.beginPath(); ctx.arc(0,0,b.r,0,7); ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=5*u; ctx.stroke();
      ctx.font=Math.round(b.r*.7)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('📣',0,-b.r*.02); ctx.font='800 '+Math.round(b.r*.34)+'px "Baloo 2", Nunito, sans-serif'; ctx.fillStyle='#fff'; ctx.fillText('GRITO!',0,b.r*.62); ctx.restore(); }
    else { fitas(W/2,-40,W,26); brilhos(c.x,c.y-120*c.s,300*c.s,6); } }
  if(g.banner<=0 && !g.finished) dica(g.phase===1? (g.drag? '' : '👆 Arraste o povo em volta da cidade') : (g.phase===2? '👆 Toque na trombeta que brilha' : '👆 Toque bem rápido no botão'));
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=deitado()? H*.5 : H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_jerico_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
