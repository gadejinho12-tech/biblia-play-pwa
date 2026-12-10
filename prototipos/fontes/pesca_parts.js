//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  pedro:{ robe:['#6f9ac8','#3e6a98'], sash:'#7a5a3a', skin:['#e2ab7c','#c48a5a'], hair:'#6a5a4a', beard:true, beardC:'#7a6a5a', s:1 },
  tiago:{ robe:['#e8896a','#b8573e'], sash:'#6b4423', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', s:.96 },
  joao:{ robe:['#9cc77a','#5f9a4c'], sash:'#7a5a3a', skin:['#f0c39a','#d69b6c'], hair:'#4a3320', s:.9 },
  andre:{ robe:['#e6c66a','#b8963e'], sash:'#7a5a3a', skin:['#e2ab7c','#c48a5a'], hair:'#5a4030', beard:true, beardC:'#5a4030', s:.94 },
  povo1:{ robe:['#c9b48a','#9a845a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', s:.9 },
  povo2:{ robe:['#7fc4c0','#3f8a86'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', s:.86 },
  povo3:{ robe:['#ec9fa6','#b8687a'], sash:'#c98a3a', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', longhair:true, s:.84 },
  crianca:{ robe:['#ffd27a','#d9a441'], sash:'#c0503a', skin:['#f6cfa6','#e2ab7c'], hair:'#6b4423', s:.62 },
//@@SCENES
/* ===== A Pesca Maravilhosa: cenário ===== */
// câmera: afasta só o necessário para caber hw unidades de cada lado (celular em pé)
const zc=(z,hw)=>Math.min(z,(W/2-16)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520; // celular deitado
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n){ for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*26,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
function zzz(x,y,s,ph){ for(let i=0;i<3;i++){ const k=((G*.5+i/3+(ph||0))%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.9; ctx.font='800 '+Math.round((14+i*4)*s)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffffff'; ctx.strokeStyle='rgba(43,58,85,.55)'; ctx.lineWidth=3*s; const zx=x+k*26*s+Math.sin(G*2+i)*4*s, zy=y-k*50*s; ctx.strokeText('z',zx,zy); ctx.fillText('z',zx,zy); ctx.restore(); } }
// peixinho colorido e engraçado (olhão e sorriso). ci: cor; dir: 1 olha para a direita
const PCOR=[['#ff9a5a','#e0683a'],['#ffd24a','#e0a028'],['#6ac8f0','#3a92d0'],['#f07aa8','#cc4a86'],['#8ad86a','#4fa040'],['#b08af0','#7a5cd0']];
function peixe(x,y,s,ci,dir,o){ o=o||{}; const [c1,c2]=PCOR[((Math.floor(ci)%6)+6)%6], t=G+(o.ph||0); ctx.save(); ctx.translate(x,y); ctx.scale((dir||1)*s,s); if(o.rot) ctx.rotate(o.rot);
  const wag=Math.sin(t*(o.rapido? 14 : 6))*.35;
  ctx.save(); ctx.translate(-20,0); ctx.rotate(wag); ctx.fillStyle=c2; ctx.beginPath(); ctx.moveTo(4,0); ctx.lineTo(-15,-14); ctx.quadraticCurveTo(-9,0,-15,14); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle=c2; ctx.beginPath(); ctx.moveTo(-9,-11); ctx.quadraticCurveTo(-1,-25,11,-11); ctx.closePath(); ctx.fill();
  shade(0,0,24,15,c1,c2); ell(-2,6,14,5.5,'rgba(255,255,255,.28)');
  ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-7,-12); ctx.quadraticCurveTo(-11,0,-7,12); ctx.stroke();
  ell(11,-3,5.8,5.8,'#ffffff'); ell(12,-3,3.1,3.3,'#2c2018'); ell(13.2,-4.3,1.1,1.1,'#ffffff');
  ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=1.7; ctx.beginPath(); ctx.arc(17,3.5,3.6,.1*Math.PI,.85*Math.PI); ctx.stroke(); ell(7,6,3,2,'rgba(240,110,100,.35)');
  ctx.restore(); }
function gotas(x,y,s,k){ if(k<=0||k>=1) return; ctx.save(); ctx.globalAlpha=1-k; for(let i=0;i<6;i++){ const a=-Math.PI/2+(i-2.5)*.38; ell(x+Math.cos(a)*40*k*s,y+Math.sin(a)*46*k*s+k*k*40*s,3.4*s,4.4*s,'#e6f6ff'); } ctx.restore(); }
function bolhas(x,y,w,n,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='rgba(255,255,255,.85)'; ctx.lineWidth=2; for(let i=0;i<n;i++){ const k=((G*.7+i*.37)%1), bx=x+(((i*53)%100)/100-.5)*w+Math.sin(G*3+i)*4, by=y-k*40, r=3+(i%3)*2; ctx.beginPath(); ctx.arc(bx,by,r,0,7); ctx.stroke(); } ctx.restore(); }
// céu do lago: h 0 = noite, .5 = amanhecer, 1 = dia
function ceuLago(h){ const a=clamp(h*2,0,1), b=clamp(h*2-1,0,1);
  sky(h<.5? mix('#0e1638','#e89a8a',a) : mix('#e89a8a','#7cc6ec',b), h<.5? mix('#2a3466','#f6c08a',a) : mix('#f6c08a','#cfeaf4',b), h<.5? mix('#4a4a7a','#ffe0b0',a) : mix('#ffe0b0','#fbe7c4',b));
  stars(clamp(1-h/.4,0,1),G);
  if(h<.35){ ctx.save(); ctx.globalAlpha=clamp(1-h/.35,0,1); glow(340,-290,130,'#e8eeff',.35); ell(340,-290,26,26,'#f6f2dc'); ell(349,-295,22,22,mix('#0e1638','#2a3466',.5)); ctx.restore(); }
  if(h>.25){ const sh=ss(.25,1,h); sunDisk2(-380,lerp(-70,-300,sh),lerp(46,34,sh)); }
  for(let i=0;i<5;i++) cloud(((i*330+G*5)%1600)-800,-300+(i%3)*40,1,h<.5? mix('#4a5080','#ffd0b0',a) : mix('#ffd0b0','#ffffff',b),h<.5? mix('#2a3058','#e0a090',a) : mix('#e0a090','#dfe6ee',b),.3+.5*Math.min(1,h*1.5)); }
function corAgua(h){ return [h<.5? mix('#2a3a6a','#c88a8a',clamp(h*2,0,1)) : mix('#c88a8a','#5aa8d8',clamp(h*2-1,0,1)), mix('#10223a','#1e5a8a',clamp(h*1.3,0,1))]; }
// água: x0 = começa ali (a parte da frente não cobre a areia)
function onda(y,amp,h,speed,x0,front){ const [c1,c2]=corAgua(h); x0=x0==null? -1600 : x0; ctx.beginPath(); ctx.moveTo(x0+300,700); ctx.lineTo(x0,y);
  for(let x=x0;x<=1600;x+=16) ctx.lineTo(x, y+Math.sin(x*.012+G*speed)*amp+Math.sin(x*.031-G*speed*1.4)*amp*.4);
  ctx.lineTo(1600,700); ctx.closePath(); ctx.fillStyle=vgrad(y-amp,y+260,[[0,c1],[1,c2]]); ctx.fill();
  ctx.beginPath(); for(let x=x0;x<=1600;x+=16) ctx.lineTo(x, y+Math.sin(x*.012+G*speed)*amp+Math.sin(x*.031-G*speed*1.4)*amp*.4); ctx.strokeStyle=rgba('#ffffff',front? .45 : .25); ctx.lineWidth=front? 4 : 2.5; ctx.stroke(); }
function fundoLago(h,semTerra){ layer(0,()=>ceuLago(h));
  layer(.3,()=>{ if(!semTerra) ridge(-10,80,.005,2,mix('#4a4868','#9ab88a',clamp(h*1.2,0,1)),mix('#3a3858','#b8c89a',clamp(h*1.2,0,1)),2400); else ridge(-14,40,.004,5,mix('#4a4868','#a8c0a0',clamp(h*1.2,0,1)),mix('#3a3858','#c0d0b0',clamp(h*1.2,0,1)),2400); onda(-10,3,h,.8);
    if(h>.3){ const [c1]=corAgua(h); ctx.save(); ctx.globalAlpha=.35; for(let i=0;i<5;i++) ell(-380+Math.sin(G+i)*6,10+i*16,60-i*9,2.4,'#fff4d0'); ctx.restore(); } }); }
// areia da praia: vai da esquerda até x1 e entra na água
function areia(x1){ ctx.fillStyle=vgrad(-6,220,[[0,'#ecd8a8'],[1,'#c8ac78']]); ctx.beginPath(); ctx.moveTo(-2600,700); ctx.lineTo(-2600,-2); ctx.lineTo(x1-90,-2); ctx.quadraticCurveTo(x1,0,x1+70,46); ctx.lineTo(x1+240,700); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x1-60,2+Math.sin(G*1.5)*2); ctx.quadraticCurveTo(x1+4,6,x1+56,44); ctx.stroke();
  for(let i=0;i<16;i++) ell(x1-200-((i*173)%1600),20+((i*37)%120),5+(i%3)*3,2.4,'rgba(150,120,80,.22)'); }
function pedras(x,y){ shade(x,y-8,26,14,'#b4a494','#7a6a5a'); shade(x+26,y-4,16,9,'#c4b4a4','#8a7a6a'); }
// barco de pesca (o mesmo desenho do filme da tempestade, com peixes, cores e rede)
function barco(x,y,s,rock,o){ o=o||{}; ctx.save(); ctx.translate(x,y); ctx.rotate(rock||0); ctx.scale(s*(o.dir||1),s); softShadow(0,30,230,.18);
  ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(10,-30); ctx.lineTo(10,-210); ctx.stroke();
  ctx.strokeStyle='#7a5a3a'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-80,-120); ctx.lineTo(110,-218); ctx.stroke(); // verga com a vela enrolada
  ctx.strokeStyle='#e8dcc0'; ctx.lineWidth=13; ctx.beginPath(); ctx.moveTo(-62,-128); ctx.lineTo(92,-208); ctx.stroke(); ctx.strokeStyle='rgba(150,120,80,.5)'; ctx.lineWidth=2; ctx.beginPath(); for(let k=0;k<6;k++){ const q=k/5, xx=lerp(-56,86,q), yy=lerp(-131,-205,q); ctx.moveTo(xx-3,yy-6); ctx.lineTo(xx+3,yy+6); } ctx.stroke();
  if(o.crew){ ctx.save(); ctx.scale(o.dir||1,1); o.crew(); ctx.restore(); }
  const pk=clamp(o.peixes||0,0,1); if(pk>0){ const n=Math.round(4+pk*20); for(let i=0;i<n;i++){ const px=-175+((i*97)%350), py=-24-((i*37)%22)*pk-(i/n)*46*pk; peixe(px,py+Math.sin(G*4+i)*1.5,.85,i,i%2? 1 : -1,{ph:i,rot:(((i*1.7)%1)-.5)*.9}); } }
  const hc= o.cor? ['#9ab0c8','#4e6a8a'] : ['#c08048','#6e4527'];
  ctx.fillStyle=vgrad(-30,36,[[0,hc[0]],[1,hc[1]]]); ctx.beginPath(); ctx.moveTo(-210,-30); ctx.lineTo(210,-30); ctx.quadraticCurveTo(190,24,120,36); ctx.lineTo(-120,36); ctx.quadraticCurveTo(-190,24,-210,-30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(60,30,12,.4)'; ctx.lineWidth=2.5; for(const yy of [-10,12]){ ctx.beginPath(); ctx.moveTo(-196,yy); ctx.lineTo(196,yy); ctx.stroke(); }
  ctx.strokeStyle=rgba('#fff1c8',.4); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-208,-28); ctx.lineTo(208,-28); ctx.stroke();
  ell(-150,4,10,10,o.cor? '#f2c24a' : '#e8d8b0'); ell(-150,4,4,4,'#3a2a1a');
  if(o.oars){ ctx.strokeStyle='#8a5a34'; ctx.lineWidth=5; for(const ox of [-80,40]){ const a=Math.sin(G*2.5+ox)*.3; ctx.beginPath(); ctx.moveTo(ox,-20); ctx.lineTo(ox+Math.cos(1.2+a)*90,-20+Math.sin(1.2+a)*90); ctx.stroke(); } }
  if(o.lanterna){ ctx.strokeStyle='#5a4a3a'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(10,-150); ctx.lineTo(10,-120); ctx.stroke(); glow(10,-110,120,'#ffc070',.45+.06*Math.sin(G*7)); ctx.fillStyle='#8a6a3a'; rr(1,-124,18,24,4); ctx.fill(); ell(10,-112,5,7,'#ffcf60'); }
  ctx.restore(); }
// a rede dentro da água: x,y = meio da borda de cima (com as boias); n = peixes dentro; rasga 0..1
function rede(x,y,w,h,n,rasga,o){ o=o||{}; ctx.save(); ctx.translate(x,y); const bul=Math.min(1,n/14), hh=h*(1+.28*bul), ww=w*(1+.14*bul);
  const forma=()=>{ ctx.beginPath(); ctx.moveTo(-ww/2,0); ctx.bezierCurveTo(-ww/2-14*bul,hh*.62,-ww*.26,hh,0,hh); ctx.bezierCurveTo(ww*.26,hh,ww/2+14*bul,hh*.62,ww/2,0); ctx.closePath(); };
  forma(); ctx.fillStyle='rgba(20,60,100,.18)'; ctx.fill();
  ctx.save(); forma(); ctx.clip();
  for(let i=0;i<n;i++){ const fx=-ww*.36+((i*61)%100)/100*ww*.72, fy=hh*.22+((i*37)%100)/100*hh*.66; peixe(fx+Math.sin(G*3+i)*3,fy+Math.cos(G*2.6+i)*2,(o.ps||.62),i,i%2? 1 : -1,{ph:i,rapido:true}); }
  ctx.strokeStyle='rgba(250,244,225,.75)'; ctx.lineWidth=1.6; const st=15; ctx.beginPath();
  for(let k=-hh;k<ww+hh;k+=st){ ctx.moveTo(-ww/2+k,0); ctx.lineTo(-ww/2+k+hh*.8,hh); ctx.moveTo(-ww/2+k,0); ctx.lineTo(-ww/2+k-hh*.8,hh); } ctx.stroke();
  ctx.restore();
  forma(); ctx.strokeStyle='rgba(240,230,200,.95)'; ctx.lineWidth=3; ctx.stroke();
  if(rasga>0) for(const [rx,ry,ph] of [[-.3,.5,0],[.3,.66,1.7]]){ const cx=rx*ww, cy=ry*hh, r=12*rasga; ctx.save(); ctx.fillStyle='rgba(16,40,70,.75)'; ctx.beginPath(); for(let k=0;k<10;k++){ const a=k/10*Math.PI*2, rr2=r*(k%2? .6 : 1.2); ctx.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2*.8); } ctx.closePath(); ctx.fill(); ctx.restore();
    const k=((G*.8+ph)%1); peixe(cx+(rx<0? -1 : 1)*k*40,cy-Math.sin(k*Math.PI)*36,.55*rasga,3+ph*2,rx<0? -1 : 1,{rapido:true}); }
  for(let i=0;i<=6;i++){ const bx=-ww/2+i*ww/6; ell(bx,Math.sin(G*2+i)*2,7,5,i%2? '#f2c24a' : '#e8703a'); }
  ctx.restore(); }
// rede enrolada (nos braços ou no barco)
function redeEnrolada(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); shade(0,0,30,18,'#e8dcc0','#b8a888'); ctx.strokeStyle='rgba(120,96,60,.6)'; ctx.lineWidth=1.4; ctx.beginPath(); for(let k=-30;k<=30;k+=8){ ctx.moveTo(k,-16); ctx.lineTo(k+10,16); ctx.moveTo(k+10,-16); ctx.lineTo(k,16); } ctx.stroke(); ell(-22,-12,5,4,'#e8703a'); ell(20,-14,5,4,'#f2c24a'); ell(2,-17,5,4,'#e8703a'); ctx.restore(); }
// redes secando nos varais da praia
function varal(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle='#7a5a3a'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-70,0); ctx.lineTo(-70,-120); ctx.moveTo(70,0); ctx.lineTo(70,-120); ctx.stroke();
  ctx.fillStyle='rgba(232,220,192,.55)'; ctx.beginPath(); ctx.moveTo(-70,-116); ctx.quadraticCurveTo(0,-90,70,-116); ctx.lineTo(60,-40); ctx.quadraticCurveTo(0,-20,-60,-40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(200,184,150,.9)'; ctx.lineWidth=1.3; ctx.beginPath(); for(let k=-60;k<=60;k+=12){ ctx.moveTo(k,-110+Math.abs(k)*.2); ctx.lineTo(k*.9,-36+Math.abs(k)*.1); } for(let yy=-100;yy<-40;yy+=12){ ctx.moveTo(-66,yy); ctx.quadraticCurveTo(0,yy+18,66,yy); } ctx.stroke();
  for(const bx of [-50,-10,30]) ell(bx,-104+Math.abs(bx)*.1,5,4,'#e8703a'); ctx.restore(); }
const bob=(ph)=>Math.sin(G*1.2+(ph||0))*3, balanco=(ph)=>Math.sin(G+(ph||0))*.02;
const falaDe=()=>SCRIPT[P.idx] && SCRIPT[P.idx].talk;
// ----- cenas -----
SC.lago = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.6; setCam([-40,-170,zc(1.0,440)],[0,-160,zc(1.12,380)],t/9);
  fundoLago(.55);
  layer(1,()=>{ onda(10,4,.55,1.1); areia(-30); varal(-420,0,.9); pedras(-260,0); barco(-200,-4,.6,-.05,{}); barco(-330,6,.5,.04,{cor:1});
    barco(200,24+bob(),.62,balanco(),{cor:1}); onda(46,6,.55,1.5,120,true); }); };
SC.noite = t=>{ const h=lerp(.06,.4,ss(0,10,t)); LIGHT.dx=1; LIGHT.rim='#c8d0ff'; LIGHT.rimA=.4; setCam([0,-150,zc(1.1,300)],[10,-140,zc(1.3,270)],t/10);
  fundoLago(h,true);
  const sobe=ss(1,4.5,t), triste=t>4;
  layer(1,()=>{ onda(10,4,h,1); barco(-20,20+bob(),1,balanco(),{lanterna:true,crew:()=>{ person('joao',-130,-8,{pose:'stand',dir:1,sad:triste}); person('tiago',-50,-8,{pose:'stand',dir:1,sad:triste,ph:1}); person('pedro',100,-8,{pose:'hold',dir:1,sad:triste,ph:2}); }});
    // a rede sobe da água... vazia
    const ry=lerp(40,-50,sobe); ctx.strokeStyle='rgba(240,230,200,.9)'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(110,-66+bob()); ctx.quadraticCurveTo(160,ry-30,195,ry); ctx.moveTo(110,-66+bob()); ctx.quadraticCurveTo(230,ry-50,305,ry); ctx.stroke();
    rede(250,ry,110,lerp(110,70,sobe),0,0); if(sobe>.2&&sobe<1) for(let i=0;i<5;i++) ell(220+i*14,lerp(40,-50,sobe)+60+((G*90+i*20)%50),2.5,4,'rgba(220,240,255,.7)');
    onda(46,6,h,1.4,-1600,true); }); };
SC.lavar = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.65; const ep=W<700, fala=TALK==='pedro';
  if(ep) setCam([70,-140,zc(1.3,200)],[70,-140,zc(1.35,190)],t/8); else setCam([0,-160,zc(1.15,330)],[40,-150,zc(1.35,270)],t/8);
  fundoLago(.62);
  layer(1,()=>{ onda(10,4,.62,1.1); areia(150); barco(-250,-2,.7,-.05,{}); varal(-430,0,.8);
    person('tiago',-120,4,{pose:'hold',dir:1}); person('joao',-60,8,{pose:'kneel',dir:1,ph:1});
    person('pedro',110,6,{pose: fala? 'open' : 'kneel',dir:1,sad:!fala}); rede(180,10,90,46,0,0); gotas(170,16,1,(G*.8)%1);
    if(!fala) zzz(130,-120,1,0); onda(46,6,.62,1.5,230,true); }); };
SC.multidao = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, k=ss(0,6,t), jx=lerp(-520,-150,k);
  if(ep) setCam([jx+40,-150,zc(1.2,210)],[jx+40,-150,zc(1.2,210)],1); else setCam([-280,-160,zc(1.0,380)],[-90,-155,zc(1.1,340)],t/8);
  fundoLago(.8);
  layer(1,()=>{ onda(10,4,.8,1.1); areia(260); barco(380,-2,.62,-.04,{}); varal(560,0,.7);
    person('pedro',240,6,{pose:'kneel',dir:1}); person('tiago',300,4,{pose:'hold',dir:-1,ph:1});
    const andando=k<1; [['povo1',-110],['povo3',-170],['crianca',-215],['povo2',-265],['povo1',-320],['crianca',-360],['povo3',-410]].forEach(([id,dx],i)=>person(id,jx+dx-30*(1-k),4+(i%2)*10,{pose: andando? 'walk' : 'stand',dir:1,ph:i}));
    person('jesus',jx,0,{pose: andando? 'walk' : 'open',dir:1}); if(!andando) brilhos(jx,-120,50,3); onda(46,6,.8,1.5,340,true); }); };
SC.pede = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700, fala=TALK==='jesus';
  cam.x=lerp(cam.x,ep? 30 : (fala? 0 : 40),.04); cam.y=lerp(cam.y,-160,.04); cam.z=lerp(cam.z,zc(1.4,ep? 170 : 230),.04);
  fundoLago(.85);
  layer(1,()=>{ onda(10,4,.85,1.1); areia(150); [['povo2',-330],['povo1',-270],['crianca',-220],['povo3',-390]].forEach(([id,x],i)=>person(id,x,4+(i%2)*8,{pose:'stand',dir:1,ph:i}));
    barco(330,24+bob(),.7,balanco(),{}); person('jesus',-60,0,{pose: fala? 'point' : 'stand',dir:1}); person('pedro',100,4,{pose:'stand',dir:-1});
    if(fala) brilhos(180,-80,40,3); onda(46,6,.85,1.5,230,true); }); };
SC.ensina = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.6; const ep=W<700, v6=falaDe()==='jesus';
  if(v6){ cam.x=lerp(cam.x,ep? 200 : 220,.04); cam.y=lerp(cam.y,-150,.04); cam.z=lerp(cam.z,zc(1.35,ep? 210 : 260),.04); }
  else if(ep) setCam([-60,-150,zc(1.1,260)],[170,-150,zc(1.1,240)],t/8); else setCam([-160,-160,zc(1.0,420)],[-40,-155,zc(1.05,380)],t/9);
  fundoLago(.92);
  layer(1,()=>{ onda(10,4,.92,1.1); areia(-20);
    [['povo1',-140],['crianca',-190],['povo3',-240],['povo2',-300],['crianca',-345],['povo1',-400],['povo2',-460],['povo3',-520]].forEach(([id,x],i)=>person(id,x,4+(i%2)*14,{pose:'sit',dir:1,ph:i}));
    barco(240,24+bob(),.82,balanco(),{crew:()=>{ person('pedro',140,-8,{pose:'stand',dir:-1}); person('jesus',-60,-8,{pose: v6? (TALK? 'point' : 'stand') : (TALK? 'open' : 'sit'),dir: v6? 1 : -1}); }});
    if(v6){ const a=.5+.3*Math.sin(G*3); ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='#fffbe0'; ctx.lineWidth=4; ctx.setLineDash([10,10]); ctx.beginPath(); ctx.ellipse(560,40,80,18,0,0,7); ctx.stroke(); ctx.restore(); brilhos(560,20,60,3); }
    onda(46,6,.92,1.5,80,true); }); };
SC.fundo = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([20,-150,zc(1.35,200)],[20,-150,zc(1.4,195)],t/8); else setCam([0,-160,zc(1.3,270)],[20,-150,zc(1.5,230)],t/8);
  fundoLago(1,true);
  layer(1,()=>{ onda(10,4,1,1); barco(0,22+bob(),1,balanco(),{crew:()=>{ person('jesus',-140,-8,{pose:'sit',dir:1}); person('andre',-40,-8,{pose:'stand',dir:1,ph:1}); redeEnrolada(150,-46,.95); person('pedro',90,-8,{pose: TALK==='pedro'? 'open' : 'stand',dir:-1,ph:2}); }});
    onda(46,6,1,1.4,-1600,true); }); };
SC.rede_cheia = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.65; const ep=W<700, n=Math.floor(ss(.6,5.5,t)*18), rasga=ss(5.2,6.8,t);
  if(ep) setCam([40,-110,zc(1.2,230)],[70,-100,zc(1.25,220)],t/8); else setCam([0,-120,zc(1.2,340)],[30,-105,zc(1.35,300)],t/8);
  fundoLago(1,true);
  layer(1,()=>{ onda(10,4,1,1); barco(-170,20+bob(),.9,-.03+balanco(),{crew:()=>{ person('jesus',-130,-8,{pose:'sit',dir:1}); person('andre',30,-8,{pose:'hold',dir:1,ph:1}); person('pedro',130,-8,{pose:'hold',dir:1,ph:2}); }});
    ctx.strokeStyle='rgba(240,230,200,.9)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-50,-60); ctx.quadraticCurveTo(10,0,60,26); ctx.stroke();
    bolhas(150,30,200,12,ss(.3,1.5,t));
    for(let i=0;i<Math.min(6,Math.floor(n/3));i++){ const k=((G*.55+i*.29)%1), px=60+i*42+k*30, py=20-Math.sin(k*Math.PI)*(90+(i%3)*20); peixe(px,py,.8,i+2,1,{rot:(k-.5)*1.6,rapido:true}); if(k>.92) gotas(px+30,22,.7,(k-.92)*12); }
    onda(52,6,1,1.4,-1600,true); ctx.save(); ctx.globalAlpha=.92; rede(150,26,190,110,n,rasga,{ps:.7}); ctx.restore(); }); };
SC.chama = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.65; const ep=W<700, bx=lerp(560,300,ss(0,3.5,t));
  if(ep) setCam([-130,-130,zc(1.15,220)],[170,-130,zc(1.05,260)],t/6); else setCam([-60,-140,zc(1.0,420)],[40,-140,zc(1.0,420)],t/8);
  fundoLago(1,true);
  layer(1,()=>{ onda(10,4,1,1); barco(bx,22+bob(1),.8,balanco(1),{cor:1,oars:ss(0,3.5,t)<1,crew:()=>{ person('tiago',-60,-8,{pose:'sit',dir:-1}); person('joao',40,-8,{pose:'sit',dir:-1,ph:1}); }});
    barco(-180,26+bob(),.85,-.04+balanco(),{crew:()=>{ person('jesus',-140,-8,{pose:'sit',dir:1}); person('pedro',90,-8,{pose:'armsup',dir:1,ph:2}); }});
    onda(52,6,1,1.4,-1600,true); ctx.save(); ctx.globalAlpha=.92; rede(-10,36,150,90,16,.6,{ps:.66}); ctx.restore(); }); };
SC.dois_barcos = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffe8b8'; LIGHT.rimA=.7; const ep=W<700, k=ss(.3,5,t), afunda=k*16;
  if(ep) setCam([0,-150,zc(1.1,390)],[0,-140,zc(1.15,380)],t/8); else setCam([0,-160,zc(1.05,380)],[0,-150,zc(1.2,340)],t/8);
  fundoLago(1,true);
  layer(1,()=>{ onda(10,4,1,1);
    barco(-215,24+afunda+bob(),.75,balanco(),{peixes:k,crew:()=>{ person('jesus',-150,-8-40*k,{pose:'sit',dir:1}); person('pedro',120,-8-40*k,{pose: k>.6? 'armsup' : 'hold',dir:-1,ph:2}); }});
    barco(215,28+afunda+bob(1),.75,balanco(1),{cor:1,peixes:k,crew:()=>{ person('tiago',-110,-8-40*k,{pose: k>.6? 'armsup' : 'hold',dir:1}); person('joao',110,-8-40*k,{pose: k>.6? 'armsup' : 'hold',dir:-1,ph:1}); }});
    for(let i=0;i<4;i++){ const q=((G*.6+i*.27)%1), px=(i%2? 215 : -215)+(i-1.5)*40, py=-20-Math.sin(q*Math.PI)*60; peixe(px,py,.7,i,i%2? 1 : -1,{rot:(q-.5)*2,rapido:true}); }
    if(k>.7){ gotas(-280,40,1,(G*.9)%1); gotas(300,44,1,(G*.9+.5)%1); }
    onda(56,6,1,1.5,-1600,true); }); };
SC.joelhos = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700, v12=falaDe()==='jesus';
  cam.x=lerp(cam.x,ep? 70 : (TALK==='jesus'? -10 : 30),.04); cam.y=lerp(cam.y,-150,.04); cam.z=lerp(cam.z,zc(1.45,ep? 210 : 230),.04);
  fundoLago(1);
  layer(1,()=>{ onda(10,4,1,1.1); areia(230); barco(380,30+bob(),.62,balanco(),{peixes:1}); barco(560,34+bob(1),.55,balanco(1),{cor:1,peixes:1});
    person('tiago',170,4,{pose:'stand',dir:-1,ph:1}); person('joao',230,8,{pose: v12? 'open' : 'stand',dir:-1,ph:2});
    person('jesus',-70,0,{pose: v12? 'open' : 'stand',dir:1}); person('pedro',50,4,{pose:'kneel',dir:-1,sad:!v12 && TALK!=='pedro'});
    if(v12){ coracoes(-10,-150,3); brilhos(-10,-110,90,5); } onda(50,6,1,1.5,320,true); }); };
SC.seguem = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700, k=ss(0,8,t), jx=lerp(-200,200,k), anda=k<1;
  cam.x=lerp(cam.x,jx-(ep? 70 : 130),.05); cam.y=lerp(cam.y,-160,.05); cam.z=lerp(cam.z,zc(1.15,ep? 200 : 330),.05);
  fundoLago(1);
  layer(1,()=>{ onda(10,4,1,1.1); areia(900); barco(-440,-2,.62,-.05,{peixes:1}); barco(-640,4,.55,.04,{cor:1,peixes:1}); varal(-820,0,.8);
    person('joao',jx-270,6,{pose: anda? 'walk' : 'stand',dir:1,ph:3}); person('tiago',jx-190,4,{pose: anda? 'walk' : 'stand',dir:1,ph:2}); person('pedro',jx-100,2,{pose: anda? 'walk' : 'armsup',dir:1,ph:1});
    person('jesus',jx,0,{pose: anda? 'walk' : 'open',dir: anda? 1 : -1}); if(!anda){ coracoes(jx-120,-150,3); brilhos(jx-120,-120,120,5); } }); };
//@@ROTEIRO
const CH=[ 'Uma noite sem peixe', 'Jesus no barco de Pedro', 'As redes cheias', 'Pescadores de gente' ];
const N=(t)=>({who:'Narrador',text:t}), JES=t=>({who:'Jesus',text:t,talk:'jesus'}), PED=t=>({who:'Pedro',text:t,talk:'pedro'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'noite', ...N('Pedro era pescador. Ele e os amigos pescaram a noite inteira… e não pegaram nenhum peixinho! (Lucas 5:2, 5)')},
  {sc:'lavar', ...PED('Que cansaço… Vamos lavar as redes e ir para casa.')},
  {sc:'multidao', ...N('Nisso chegou Jesus, e muita gente veio atrás para ouvir as histórias dele. (Lucas 5:1)')},
  {card:1},
  {sc:'pede', ...JES('Pedro, posso subir no seu barco? (Lucas 5:3)')},
  {sc:'ensina', ...N('Jesus sentou no barco, um pouquinho longe da beira, e ensinou o povo. (Lucas 5:3)')},
  {sc:'ensina', ...JES('Agora vá para a parte funda e jogue as redes para pescar. (Lucas 5:4)')},
  {card:2},
  {sc:'fundo', ...PED('Mestre, a gente trabalhou a noite toda e não pegou nada… Mas, porque o senhor está mandando, eu vou jogar as redes. (Lucas 5:5)')},
  {sc:'rede_cheia', ...N('Pedro jogou as redes… e pegou tanto peixe, tanto peixe, que as redes começaram a rasgar! (Lucas 5:6)')},
  {sc:'chama', ...PED('Tiago! João! Venham ajudar!')},
  {sc:'dois_barcos', ...N('Encheram os dois barcos, tão cheios que quase afundavam! (Lucas 5:7)')},
  {card:3},
  {sc:'joelhos', ...PED('Senhor, eu não mereço estar perto do senhor… (Lucas 5:8)')},
  {sc:'joelhos', ...JES('Não tenha medo! De agora em diante, você vai pescar pessoas, contando para todo mundo do amor de Deus. (Lucas 5:10)')},
  {summary:true, sc:'seguem', ...N('Pedro, Tiago e João deixaram tudo e seguiram Jesus. (Lucas 5:11)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], lago:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],
  noite:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]], lavar:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], multidao:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],
  pede:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], ensina:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[60,64,67,72]], fundo:[[57,60,64],[60,64,67],[55,59,62],[60,64,67]],
  rede_cheia:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], chama:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], dois_barcos:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]],
  joelhos:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]], seguem:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: A Pesca Maravilhosa (3 fases, cada uma de um jeito) =================
   Fase 1 · Jogue a rede: deslize o dedo do barco até a água (arrasta a rede), 3 vezes. Na terceira, a água borbulha de peixinhos.
   Fase 2 · Pegue os peixes: peixinhos coloridos pulam e boiam na água; toque em cada um para ele entrar na rede (10, sem tempo).
   Fase 3 · Encha os barcos: arraste os 10 peixes para os dois barcos, contando junto com a narradora: 1, 2, 3... 10.
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Jogue a rede', voice:['r1','Agora é a sua vez! Fase um: arraste a rede do barco até a água, para jogar a rede.'] },
  { name:'Fase 2 · Pegue os peixes', voice:['r2','Fase dois: os peixinhos estão pulando! Toque em cada peixe, para ele entrar na rede.'] },
  { name:'Fase 3 · Encha os barcos', voice:['r3','Fase três: arraste os peixes para os dois barcos. Vamos contar juntos até dez!'] },
];
const CONTA=[ {voice:['k1','Um!']}, {voice:['k2','Dois!']}, {voice:['k3','Três!']}, {voice:['k4','Quatro!']}, {voice:['k5','Cinco!']},
  {voice:['k6','Seis!']}, {voice:['k7','Sete!']}, {voice:['k8','Oito!']}, {voice:['k9','Nove!']}, {voice:['k10','Dez!']} ];
const U=()=>Math.max(1,.6*720/innerHeight); // alvos com pelo menos ~44px de verdade, mesmo em tela baixa
const RL=()=>34*U();
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, cool:GS.cool||0, fimFala:3.2,
    n1:0, est:'pronto', bolsa:{x:0,y:0}, lanc:null, drag:null, borbulha:0,
    peixes:[], n2:0, prox:0, ci:0,
    pilha:[], n3:0, cheio:[0,0] });
  cam.x=0; cam.y=-150; cam.z=1;
  if(n===1) bolsaEmCasa();
  if(n===3){ GS.pilha=[...Array(10).keys()].map(i=>({i,ok:false,x:0,y:0,wob:0,dir:i%2? 1 : -1})); pilhaEmCasa(); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🎣 '+g.n1+' / 3') : (n===2? ('🐟 '+g.n2+' / 10') : ('🚣 '+g.n3+' / 10')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; const z=ZOOM*cam.z*PZ(); return { x:(lx-W/2)/z+cam.x, y:(ly-H*CY)/z+cam.y, sx:lx, sy:ly }; }
function toScreen(x,y){ const z=ZOOM*cam.z*PZ(); return [ (x-cam.x)*z+W/2, (y-cam.y)*z+H*CY ]; }
// o lago do jogo (em coordenadas da tela)
function horizonte(){ return W<700? H*.27 : H*.3; }
function fundoJogo(hz){ ctx.fillStyle=vgrad(0,hz,[[0,'#8cd0f2'],[1,'#e8f4f2']]); ctx.fillRect(0,0,W,hz+4);
  const u=U(); glow(W*.84,hz*.42,140*u,'#fff4cc',.6); ell(W*.84,hz*.42,28*u,28*u,'#fff4d0'); cloud(W*.25,hz*.35,.7*u,'#ffffff','#e6eef4',.75); cloud(W*.6,hz*.22,.5*u,'#ffffff','#e6eef4',.6);
  ctx.fillStyle='#a8c89a'; ctx.beginPath(); ctx.moveTo(0,hz+2); for(let x=0;x<=W+20;x+=20) ctx.lineTo(x,hz-18*u-Math.sin(x*.006+1)*14*u-Math.sin(x*.017)*6*u); ctx.lineTo(W,hz+2); ctx.closePath(); ctx.fill();
  ctx.fillStyle=vgrad(hz,H,[[0,'#6ab8e0'],[1,'#1e5a8a']]); ctx.fillRect(0,hz,W,H-hz);
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=2.5; for(let i=0;i<14;i++){ const yy=hz+18+i*(H-hz)/13, xx=((i*271+G*12*(i%2? 1 : -1))%(W+200))-100; ctx.beginPath(); ctx.moveTo(xx,yy); ctx.quadraticCurveTo(xx+30,yy-5,xx+60,yy); ctx.stroke(); } }
/* ----- fase 1: jogue a rede ----- */
function barco1(){ const u=U(); if(W<700) return {x:W*.5,y:H*.8,s:.66*u}; if(deitado()) return {x:W*.24,y:H*.7,s:.8*u}; return {x:W*.24,y:H*.68,s:.85*u}; }
function bolsaCasa(){ const B=barco1(); return [B.x+128*B.s, B.y-62*B.s]; }
function alvoAgua(){ if(W<700) return [W*.5,H*.44]; return [W*.68,deitado()? H*.6 : H*.56]; }
function bolsaEmCasa(){ const [x,y]=bolsaCasa(); GS.bolsa.x=x; GS.bolsa.y=y; }
/* ----- fase 2: pegue os peixes ----- */
function redeLugar(){ if(W<700) return [W*.5,H*.86]; return [W*.14,H*.8]; }
function zona2(){ if(W<700) return {x0:W*.18,x1:W*.82,y0:H*.4,y1:H*.66}; if(deitado()) return {x0:W*.34,x1:W*.9,y0:H*.46,y1:H*.84}; return {x0:W*.32,x1:W*.9,y0:H*.42,y1:H*.82}; }
const SP=()=>(W<700? 1.25 : 1.45)*U();
function peixePos(f){ const u=U(); if(f.st==='pula'){ const k=clamp(f.t/.7,0,1); return [f.x,f.y+46*u*(1-k)-Math.sin(k*Math.PI)*70*u, (k-.5)*1.4*f.dir]; }
  if(f.st==='boia') return [f.x,f.y+Math.sin(G*3+f.ci)*4*u,Math.sin(G*2+f.ci)*.12];
  if(f.st==='some'){ const k=clamp(f.t/.45,0,1); return [f.x,f.y+k*40*u,.9*f.dir*k]; }
  const [rx,ry]=redeLugar(), k=clamp(f.t/.75,0,1); return [lerp(f.x,rx,k),lerp(f.y,ry-20*u,k)-Math.sin(k*Math.PI)*120*u,k*6]; }
function novoPeixe(){ const g=GS, Z=zona2(), u=U(); let x=0,y=0; for(let tent=0;tent<16;tent++){ x=lerp(Z.x0,Z.x1,Math.random()); y=lerp(Z.y0,Z.y1,Math.random()); if(g.peixes.every(f=>f.st==='pega'||Math.hypot(f.x-x,f.y-y)>120*u)) break; }
  g.peixes.push({x,y,ci:g.ci++,st:'pula',t:0,dir:Math.random()<.5? -1 : 1}); pluck(86,.03); }
/* ----- fase 3: encha os barcos ----- */
function barcos3(){ const u=U(); if(W<700) return [{x:W*.5,y:H*.3,s:.5*u},{x:W*.5,y:H*.55,s:.5*u}]; if(deitado()) return [{x:W*.2,y:H*.62,s:.62*u},{x:W*.8,y:H*.62,s:.62*u}]; return [{x:W*.2,y:H*.58,s:.7*u},{x:W*.8,y:H*.58,s:.7*u}]; }
function pilhaCasa(i){ const c=i%5, r=Math.floor(i/5); if(W<700) return [W*(.14+c*.18),H*(.74+r*.11)]; if(deitado()) return [W*(.36+c*.07),H*(.5+r*.2)]; return [W*(.34+c*.08),H*(.66+r*.14)]; }
const SF=()=>(W<700? 1.05 : 1.25)*U();
function pilhaEmCasa(){ for(const p of GS.pilha) if(!p.ok) [p.x,p.y]=pilhaCasa(p.i); }
function noBarco(x,y){ const B=barcos3(); for(let i=0;i<2;i++){ const b=B[i]; if(Math.abs(x-b.x)<235*b.s && y>b.y-160*b.s && y<b.y+70*b.s) return i; } return -1; }
function alvosJogo(){ const g=GS, u=U(); // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1) return { drag: g.est==='pronto' && !g.drag? [[[g.bolsa.x,g.bolsa.y],alvoAgua()]] : [], r:RL()*1.4 };
  if(g.phase===2) return { tap: g.peixes.filter(f=>f.st==='boia').map(f=>peixePos(f).slice(0,2)), r:46*u };
  const B=barcos3(), b=g.cheio[0]<=g.cheio[1]? 0 : 1; return { drag: g.pilha.filter(p=>!p.ok).map(p=>[[p.x,p.y],[B[b].x,B[b].y-50*B[b].s]]), r:44*u }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS, u=U(); if(g.banner>1.6||g.finished) return;
  if(g.phase===1){ if(g.est!=='pronto') return; const d=Math.hypot(w.sx-g.bolsa.x,w.sy-g.bolsa.y); if(d<RL()*1.8){ g.drag={bolsa:true, ox:g.bolsa.x-w.sx, oy:g.bolsa.y-w.sy}; pluck(72,.04); } return; }
  if(g.phase===2){ let best=null, bd=56*u; for(const f of g.peixes){ if(f.st!=='boia'&&f.st!=='pula') continue; const [x,y]=peixePos(f); const d=Math.hypot(w.sx-x,w.sy-y); if(d<bd){ bd=d; best=f; } }
    if(!best){ pluck(55,.03); return; } const [x,y]=peixePos(best); best.x=x; best.y=y; best.st='pega'; best.t=0; g.n2++; hud(); [79,84].forEach((m,i)=>pluck(m,.06,i*.08));
    if(g.n2>=10) finishPhase(); else if(g.n2===3) gsay('o4','Muito bem!'); else if(g.n2===7) gsay('r15','Faltam só três peixinhos!'); return; }
  let best=null, bd=48*u; for(const p of g.pilha){ if(p.ok) continue; const d=Math.hypot(w.sx-p.x,w.sy-p.y); if(d<bd){ bd=d; best=p; } }
  if(best){ g.drag={p:best, ox:best.x-w.sx, oy:best.y-w.sy}; g.pilha=g.pilha.filter(q=>q!==best).concat([best]); pluck(72,.04); } }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag;
  if(d.bolsa){ GS.bolsa.x=w.sx+d.ox; GS.bolsa.y=w.sy+d.oy; } if(d.p){ d.p.x=w.sx+d.ox; d.p.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null; const u=U();
  if(d.bolsa){ const [hx,hy]=bolsaCasa(), dist=Math.hypot(g.bolsa.x-hx,g.bolsa.y-hy), hz=horizonte();
    if(dist<100*u || g.bolsa.y<hz+10*u){ g.badBy[0]+=.34; pluck(55,.06); bolsaEmCasa(); gsay('r6','Arraste a rede do barco até a água!'); return; }
    g.lanc={x:clamp(g.bolsa.x,50*u,W-50*u), y:clamp(g.bolsa.y,hz+40*u,H*.9), t:0}; g.est='agua'; g.n1++; hud(); [67,72,76].forEach((m,i)=>pluck(m,.06,i*.1));
    if(g.n1===1) gsay('r4','Isso! Jogue a rede outra vez!',true); else if(g.n1===2) gsay('r5','Mais uma vez! Agora é a última!',true); return; }
  if(d.p){ const p=d.p, b=noBarco(p.x,p.y);
    if(b<0){ p.wob=.5; g.badBy[2]+=.2; pluck(52,.07); [p.x,p.y]=pilhaCasa(p.i); gsay('r7','Leve o peixinho até um dos barcos!'); return; }
    p.ok=true; p.barco=b; g.cheio[b]++; g.n3++; hud(); pluck(72+g.n3,.07); const c=CONTA[g.n3-1].voice; gsay(c[0],c[1],true);
    if(g.n3>=10) finishPhase(); } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque); // pointercancel (o navegador tomou o toque) conta como soltar
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r10','Olha! A água está borbulhando de peixinhos!',true); g.fimFala=Math.max(3.2,(REC_DUR.r10||3)+.8); }
  else if(g.phase===2){ gsay('r11','Dez peixinhos na rede! Que pescaria!',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||2.5)+.8); }
  else setTimeout(()=>gsay('r9','Dez peixes! Os dois barcos ficaram cheinhos!',true),(REC_DUR.k10||.8)*1000+150); }
function gameUpdate(dt){ const g=GS, u=U(); if(g.lw!==W){ g.lw=W; g.drag=null; if(g.phase===1 && g.est==='pronto') bolsaEmCasa(); if(g.phase===3) pilhaEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r9||3.5)+(REC_DUR.k10||.8)+1.8) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b===0?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_pesca_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ if(g.lanc){ g.lanc.t+=dt; if(g.n1>=3){ g.borbulha=Math.min(1,g.borbulha+dt*.8); if(g.lanc.t>1.6 && !g.finished) finishPhase(); }
      else if(g.lanc.t>2.4){ g.lanc=null; g.est='pronto'; bolsaEmCasa(); } }
    if(!g.drag && g.est==='pronto'){ const [x,y]=bolsaCasa(); g.bolsa.x=lerp(g.bolsa.x,x,.2); g.bolsa.y=lerp(g.bolsa.y,y,.2); } }
  if(g.phase===2){ for(const f of g.peixes) f.t+=dt;
    for(const f of g.peixes){ if(f.st==='pula'&&f.t>.7){ f.st='boia'; f.t=0; } else if(f.st==='boia'&&f.t>6){ f.st='some'; f.t=0; } }
    g.peixes=g.peixes.filter(f=>!((f.st==='some'&&f.t>.45)||(f.st==='pega'&&f.t>.75)));
    if(!g.finished && g.banner<1.4){ g.prox-=dt; if(g.prox<=0 && g.peixes.filter(f=>f.st!=='pega').length<3){ novoPeixe(); g.prox=.55; } } }
  if(g.phase===3){ for(const p of g.pilha){ if(p.wob>0) p.wob-=dt; } }
}
function gameDraw(){ const g=GS, u=U(), ep=W<700, hz=horizonte(); LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  fundoJogo(hz);
  if(g.phase===1){ const B=barco1(), [ax,ay]=alvoAgua();
    // alvo na água
    if(g.est==='pronto'){ const a=.5+.3*Math.sin(G*4); ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='#fffbe0'; ctx.lineWidth=5; ctx.setLineDash([12,10]); ctx.beginPath(); ctx.ellipse(ax,ay,70*u,24*u,0,0,7); ctx.stroke(); ctx.restore(); brilhos(ax,ay-10*u,50*u,3);
      if(!g.drag){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=4; ctx.setLineDash([4,12]); ctx.beginPath(); ctx.moveTo(g.bolsa.x,g.bolsa.y); ctx.quadraticCurveTo((g.bolsa.x+ax)/2,Math.min(g.bolsa.y,ay)-90*u,ax,ay); ctx.stroke(); ctx.restore();
        const k=(G*.6)%1, hx=lerp(g.bolsa.x,ax,k), hy=lerp(g.bolsa.y,ay,k)-Math.sin(k*Math.PI)*70*u; ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.font=Math.round(40*u)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('👆',hx+8*u,hy+36*u); ctx.restore(); } }
    // rede lançada
    if(g.lanc){ const L=g.lanc, k=ss(0,.5,L.t), R=lerp(10,74,k)*u; ctx.save(); ctx.strokeStyle='rgba(240,230,200,.8)'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(B.x+128*B.s,B.y-50*B.s); ctx.quadraticCurveTo((B.x+L.x)/2,Math.min(B.y,L.y)-30*u,L.x,L.y); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha=L.t>1.8 && g.n1<3? clamp((2.4-L.t)/.6,0,1) : 1; ctx.fillStyle='rgba(255,250,235,.14)'; ctx.beginPath(); ctx.ellipse(L.x,L.y,R,R*.38,0,0,7); ctx.fill(); ctx.strokeStyle='rgba(250,244,225,.85)'; ctx.lineWidth=1.6; ctx.beginPath();
        for(let i=-3;i<=3;i++){ ctx.moveTo(L.x+i*R/3.5,L.y-R*.36*Math.sqrt(1-(i/3.5)**2)); ctx.lineTo(L.x+i*R/3.5,L.y+R*.36*Math.sqrt(1-(i/3.5)**2)); } ctx.ellipse(L.x,L.y,R*.55,R*.2,0,0,7); ctx.moveTo(L.x+R,L.y); ctx.ellipse(L.x,L.y,R,R*.38,0,0,7); ctx.stroke();
        for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; ell(L.x+Math.cos(a)*R,L.y+Math.sin(a)*R*.38,5*u,4*u,i%2? '#f2c24a' : '#e8703a'); } ctx.restore();
      if(L.t<.8){ ctx.save(); ctx.globalAlpha=1-L.t/.8; ctx.strokeStyle='#ffffff'; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(L.x,L.y,R*1.3*(.5+L.t),R*.5*(.5+L.t),0,0,7); ctx.stroke(); ctx.restore(); }
      if(g.borbulha>0){ bolhas(L.x,L.y,R*2,22,g.borbulha); for(let i=0;i<6;i++){ const q=((G*.5+i/6)%1); peixe(L.x+(i-2.5)*R*.34,L.y-Math.sin(q*Math.PI)*50*u*g.borbulha,.7*u,i,i%2? 1 : -1,{rot:(q-.5)*1.6,rapido:true}); } brilhos(L.x,L.y-30*u,R*1.2,5); } }
    barco(B.x,B.y+Math.sin(G*1.2)*2*u,B.s,balanco(),{crew:()=>{ person('jesus',-140,-8,{pose:'sit',dir:1}); person('pedro',80,-8,{pose: g.drag||g.lanc? 'open' : 'hold',dir:1}); }});
    if(g.est==='pronto'){ if(!g.drag) glow(g.bolsa.x,g.bolsa.y,60*u,'#fff7d0',.3+.15*Math.sin(G*4)); redeEnrolada(g.bolsa.x,g.bolsa.y,1.15*u); }
    for(let i=0;i<3;i++){ const on=i<g.n1, x=ep? W*.5+(i-1)*44*u : W*.24+(i-1)*44*u, y=ep? H*.94 : H*.93; ell(x,y,15*u,15*u,on? '#ffd860' : 'rgba(255,255,255,.55)'); if(on){ glow(x,y,30*u,'#fff4cc',.5); peixe(x,y,.42*u,i,1); } } }
  else if(g.phase===2){ const [rx,ry]=redeLugar(), sp=SP();
    // barco e rede
    if(ep) barco(rx,ry+44*u,.56*u,balanco(),{crew:()=>{ person('pedro',-90,-8,{pose:'hold',dir:1}); person('andre',90,-8,{pose:'hold',dir:-1}); }});
    else barco(rx-30*u,ry+18*u,.62*u,balanco(),{crew:()=>{ person('pedro',60,-8,{pose:'hold',dir:1}); person('jesus',-120,-8,{pose:'sit',dir:1}); }});
    rede(ep? rx : rx+150*u,ep? ry-70*u : ry-40*u,140*u,80*u,g.n2,0,{ps:.6*u});
    for(const f of g.peixes){ const [x,y,rot]=peixePos(f); if(f.st==='boia'){ glow(x,y,60*u,'#fff7d0',.12+.08*Math.sin(G*3+f.ci)); ctx.save(); ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.ellipse(x,y+18*u,40*u,8*u,0,0,7); ctx.stroke(); ctx.restore(); }
      if(f.st==='pula' && f.t<.25) gotas(f.x,f.y+30*u,u,f.t*4); peixe(x,y,sp*(f.st==='pega'? lerp(1,.5,clamp(f.t/.75,0,1)) : 1),f.ci,f.dir,{rot,rapido:f.st!=='boia'}); } }
  else { const B=barcos3(), sf=SF();
    for(let i=0;i<2;i++){ const b=B[i], k=Math.min(1,g.cheio[i]/5); const alvo=g.drag && g.drag.p && noBarco(g.drag.p.x,g.drag.p.y)===i; if(alvo) glow(b.x,b.y-40*b.s,260*b.s,'#fff4b0',.45);
      barco(b.x,b.y+k*14*b.s+Math.sin(G*1.2+i)*2*u,b.s,balanco(i),{cor:i,peixes:k*.9,crew:()=> i? person('tiago',150,-8-k*30,{pose: k>=1? 'armsup' : 'open',dir:-1}) : person('pedro',-150,-8-k*30,{pose: k>=1? 'armsup' : 'open',dir:1})});
      txt2(String(g.cheio[i]),b.x+(i? -1 : 1)*120*b.s,b.y-90*b.s,Math.round(38*u),'rgba(43,58,85,.85)'); }
    // a rede com os peixes (cesto de onde a criança tira)
    const [c0x,c0y]=pilhaCasa(0), [c4x]=pilhaCasa(4), [,c9y]=pilhaCasa(9); ctx.save(); ctx.fillStyle='rgba(255,250,235,.16)'; rr(c0x-46*u,c0y-40*u,c4x-c0x+92*u,c9y-c0y+80*u,30*u); ctx.fill(); ctx.strokeStyle='rgba(250,244,225,.6)'; ctx.setLineDash([8,8]); ctx.lineWidth=3; rr(c0x-46*u,c0y-40*u,c4x-c0x+92*u,c9y-c0y+80*u,30*u); ctx.stroke(); ctx.restore();
    for(const p of g.pilha) if(!p.ok){ const arr=g.drag && g.drag.p===p, sh=p.wob>0? Math.sin(G*50)*6 : 0; if(!arr) glow(p.x,p.y,50*u,'#fff7d0',.12+.08*Math.sin(G*4+p.i)); peixe(p.x+sh,p.y,sf*(arr? 1.15 : 1),p.i,p.dir,{rapido:arr}); }
    if(g.finished){ brilhos(B[0].x,B[0].y-60*u,120*u,5); brilhos(B[1].x,B[1].y-60*u,120*u,5,1); } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.est==='pronto' && !g.drag? '👆 Arraste a rede até a água' : '') : (g.drag? '' : (g.phase===2? '👆 Toque nos peixinhos' : '👆 Arraste os peixes para os barcos'));
    if(msg){ const my= ep? H*.1+40 : H*.955; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; const fx=W/2; ctx.strokeText(msg,fx,my); ctx.fillText(msg,fx,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,W-40), by=H*.24; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 25px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
function txt2(t,x,y,size,c){ ctx.save(); ctx.font='800 '+size+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle=c; ctx.fillText(t,x,y); ctx.restore(); }
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_pesca_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
