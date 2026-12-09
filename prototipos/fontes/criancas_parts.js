//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  pedro:{ robe:['#6f9ac8','#3e6a98'], sash:'#7a5a3a', skin:['#e2ab7c','#c48a5a'], hair:'#6a5a4a', beard:true, beardC:'#7a6a5a', s:1 },
  andre:{ robe:['#eeb07a','#b96f3e'], sash:'#5a3a22', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', s:.96 },
  mae:{ robe:['#d98aa0','#a85a72'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f4e6c8', s:.92 },
  menina:{ robe:['#ffb0c0','#e07890'], sash:'#f2c24a', skin:['#f0c39a','#d69b6c'], hair:'#4a3320', longhair:true, kid:true, s:.62 },
  menino:{ robe:['#7fb4e0','#4a80b0'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', kid:true, s:.6 },
  kid3:{ robe:['#9ccf7a','#5f9a4c'], sash:'#c0503a', skin:['#a8704a','#7a4a2e'], hair:'#1a120c', curly:true, kid:true, s:.56 },
  kid4:{ robe:['#ffcf6a','#d9a441'], sash:'#7a5aa8', skin:['#d09a6a','#a8704a'], hair:'#241b14', puffs:true, kid:true, s:.54 },
  kid5:{ robe:['#b48ad8','#7a5aa8'], sash:'#f2c24a', skin:['#f6d2b0','#e2ab7c'], hair:'#a5652f', kid:true, s:.5 },
  kid6:{ robe:['#7fd0c8','#3f9a90'], sash:'#e8896a', skin:['#e2ab7c','#c48a5a'], hair:'#5a3a22', longhair:true, kid:true, s:.52 },
  povo1:{ robe:['#c9b48a','#9a845a'], sash:'#6b4423', skin:['#c98f62','#a8714a'], hair:'#241b14', beard:true, beardC:'#2a1e14', s:.92 },
  povo2:{ robe:['#7fc4c0','#3f8a86'], sash:'#6b4423', skin:['#f0c39a','#d69b6c'], hair:'#6b4423', scarf:'#e8d4a8', s:.88 },
  povo3:{ robe:['#c8a0d8','#8a5aa8'], sash:'#c98a3a', skin:['#e2ab7c','#c48a5a'], hair:'#3a2a1a', cap:'#e8d4a8', s:.9 },
  voce:{ robe:['#4a90d8','#2a60a0'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', kid:true, s:.6 },
//@@SCENES
/* ===== Jesus e as Crianças: cenário ===== */
// largura que aparece de verdade na tela (no celular em pé a tela corta os lados)
const VWV=()=>Math.min(W,720*innerWidth/innerHeight);
// câmera: afasta só o necessário para caber hw unidades de cada lado
const zc=(z,hw)=>Math.min(z,(VWV()/2-14)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520;
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n,sp){ sp=sp||26; for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*sp,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// florzinha (a menina leva para Jesus)
function flor(x,y,s,a){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.rotate(a||0); ctx.strokeStyle='#5f9a4c'; ctx.lineWidth=2.6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,14); ctx.quadraticCurveTo(-2,4,0,-4); ctx.stroke(); ell(-4,6,4,2,'#6aa653',-.6);
  for(let i=0;i<5;i++){ const an=i*Math.PI*2/5+G*.3; ell(Math.cos(an)*5,-8+Math.sin(an)*5,4,4,i%2?'#ff8fb0':'#ff7aa0'); } ell(0,-8,3,3,'#ffd84a'); ctx.restore(); }
// casinha de vila (teto reto, escadinha do lado)
function casa(x,y,w,h,c,o){ o=o||{}; ctx.save(); ctx.translate(x,y); softShadow(0,3,w*.7,.22);
  ctx.fillStyle=vgrad(-h,0,[[0,c],[1,mix(c,'#000000',.16)]]); ctx.fillRect(-w/2,-h,w,h);
  ctx.fillStyle=mix(c,'#000000',.24); ctx.fillRect(-w/2-8,-h-12,w+16,14); ctx.fillStyle=mix(c,'#ffffff',.12); ctx.fillRect(-w/2-8,-h-12,w+16,4);
  ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(-w/2+6,-h+8,10,h-16);
  if(o.porta!==false){ const dx=o.portaX==null? -w*.18 : o.portaX; ctx.fillStyle='#6a4a32'; ctx.beginPath(); ctx.moveTo(dx-18,0); ctx.lineTo(dx-18,-50); ctx.arc(dx,-50,18,Math.PI,0); ctx.lineTo(dx+18,0); ctx.closePath(); ctx.fill(); ctx.fillStyle='#8a6440'; ctx.fillRect(dx-14,-46,28,46); ell(dx+8,-24,2.2,2.2,'#e8c870'); }
  if(o.janela!==false){ const jx=o.janelaX==null? w*.22 : o.janelaX, jy=-h*.62; ctx.fillStyle='#4a3424'; rr(jx-16,jy-16,32,30,6); ctx.fill(); ctx.strokeStyle='#c8a876'; ctx.lineWidth=4; rr(jx-16,jy-16,32,30,6); ctx.stroke(); }
  if(o.escada){ const sx=o.escada*w/2; ctx.fillStyle=mix(c,'#000000',.1); for(let i=0;i<6;i++){ ctx.fillRect(sx+o.escada*i*2,-(i+1)*h/6,18*o.escada,8); } }
  if(o.vaso){ ctx.fillStyle='#c0704a'; rr(w*.34,-h-26,16,14,3); ctx.fill(); ell(w*.34+8,-h-30,10,7,'#6aa653'); ell(w*.34+4,-h-34,3,3,'#ff8fb0'); ell(w*.34+12,-h-33,3,3,'#ffd84a'); }
  ctx.restore(); }
// a árvore grande da vila (sombra boa para sentar)
function arvoreGrande(x,y,s){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,4,170,.3);
  ctx.fillStyle=vgrad(-200,0,[[0,'#8a5a34'],[1,'#5a3a22']]); ctx.beginPath(); ctx.moveTo(-26,0); ctx.quadraticCurveTo(-14,-80,-20,-170); ctx.lineTo(20,-170); ctx.quadraticCurveTo(12,-80,30,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#6a4428'; ctx.lineWidth=14; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-6,-150); ctx.quadraticCurveTo(-60,-190,-110,-200); ctx.moveTo(6,-150); ctx.quadraticCurveTo(60,-200,120,-196); ctx.stroke();
  const sw=Math.sin(G*.8+x*.01)*3;
  for(const [cx,cy,r,c1,c2] of [[-120,-220,70,'#6aa653','#4a7a38'],[120,-220,74,'#6aa653','#4a7a38'],[-60,-280,84,'#78b45e','#4f8a3c'],[60,-284,86,'#78b45e','#4f8a3c'],[0,-320,80,'#86c068','#5a9444'],[-150,-260,50,'#6aa653','#4a7a38'],[150,-262,52,'#6aa653','#4a7a38']]) shade(cx+sw,cy,r,r*.78,c1,c2);
  for(const [cx,cy] of [[-80,-310],[40,-340],[110,-270],[-130,-240]]) ell(cx+sw,cy,22,10,'rgba(255,255,230,.16)'); ctx.restore(); }
function oliveira(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#7a5a3a'; ctx.fillRect(-5,-40,10,40); shade(-14,-48,22,16,'#93a86a','#6a7f48'); shade(14,-50,22,16,'#93a86a','#6a7f48'); shade(0,-62,22,16,'#a2b878','#71864e'); ctx.restore(); }
// poço de pedra
function poco(x,y,s){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,3,70,.25);
  ctx.strokeStyle='#7a5236'; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(-44,-50); ctx.lineTo(-44,-120); ctx.lineTo(44,-120); ctx.lineTo(44,-50); ctx.stroke(); ctx.strokeStyle='#9a8a7a'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,-120); ctx.lineTo(0,-86); ctx.stroke(); ctx.fillStyle='#8a5a34'; rr(-9,-88,18,16,3); ctx.fill();
  ctx.fillStyle=vgrad(-56,0,[[0,'#c8b8a0'],[1,'#9a8a74']]); ctx.fillRect(-56,-56,112,56); ell(0,-56,56,12,'#b8a890'); ell(0,-56,44,8,'#3a4a5a');
  ctx.strokeStyle='rgba(90,70,50,.35)'; ctx.lineWidth=2; for(let r=0;r<3;r++) for(let i=0;i<5;i++){ ctx.strokeRect(-56+i*22.4+(r%2)*11,-46+r*16,22.4,16); } ctx.restore(); }
// jarros de barro
function jarros(x,y,s){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,3,70,.25);
  for(const [jx,h,c] of [[-36,64,'#c8784a'],[8,82,'#d88a58'],[48,58,'#b86a40']]){ ctx.fillStyle=vgrad(-h,0,[[0,c],[1,mix(c,'#000000',.25)]]); ctx.beginPath(); ctx.moveTo(jx-12,-h); ctx.quadraticCurveTo(jx-34,-h*.55,jx-16,0); ctx.lineTo(jx+16,0); ctx.quadraticCurveTo(jx+34,-h*.55,jx+12,-h); ctx.closePath(); ctx.fill(); ctx.fillStyle=mix(c,'#000000',.2); rr(jx-14,-h-8,28,10,4); ctx.fill(); ell(jx-8,-h*.6,4,h*.18,'rgba(255,255,255,.18)'); }
  ctx.restore(); }
// arbusto com florzinhas
function arbusto(x,y,s,c){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,70,.22); const sw=Math.sin(G*1.2+x*.02)*2;
  for(const [cx,cy,r] of [[-40,-24,30],[40,-24,30],[-14,-44,34],[18,-46,34],[0,-22,36]]) shade(cx+sw,cy,r,r*.8,c||'#6aa653','#4a7a38');
  for(const [fx,fy] of [[-30,-46],[22,-62],[44,-34],[-6,-28],[-48,-24]]){ ell(fx+sw,fy,4,4,'#ff8fb0'); ell(fx+sw,fy,1.6,1.6,'#ffd84a'); } ctx.restore(); }
// pedra grande para sentar
function pedraBanco(x,y,s){ s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,70,.3); shade(0,-20,62,24,'#c8b8a4','#968470'); ell(-20,-32,20,6,'rgba(255,255,255,.22)'); ctx.restore(); }
// gotinha de cansaço (os discípulos estão cansados, não são maus)
function gotinha(x,y,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='#8fd0f4'; ctx.beginPath(); ctx.moveTo(x,y-8); ctx.quadraticCurveTo(x+6,y,x,y+4); ctx.quadraticCurveTo(x-6,y,x,y-8); ctx.fill(); ctx.restore(); }
function ceuVila(k){ k=k==null?1:k; sky(mix('#f4a878','#7cc6ec',k),mix('#fbd0a0','#cfeaf4',k),mix('#fff0c8','#fbe7c4',k)); }
function fundoVila(k,o){ o=o||{}; layer(0,()=>{ ceuVila(k); sunDisk2(k<.5? -360 : 360, k<.5? -150 : -270, 36); for(let i=0;i<4;i++) cloud(((i*400+G*7)%1600)-800,-280+(i%2)*40,.9,'#ffffff',mix('#f0c8b0','#dfe6ee',k),.85); });
  layer(.2,()=>{ ridge(-30,90,.004,2,mix('#d8b090','#b8c890',k),mix('#e8c8a0','#d0dca8',k),3000); });
  layer(.5,()=>{ ridge(0,40,.008,4,mix('#c8b080','#a8c070',k),mix('#d8c090','#c0d088',k),3000); for(const [hx,hw,hh,c] of [[-760,120,120,'#e8d4ac'],[-610,100,150,'#dcc49a'],[-470,130,110,'#ecdcb8'],[480,120,130,'#e8d4ac'],[630,110,160,'#dcc49a'],[780,140,110,'#ecdcb8']]) casa(hx,0,hw,hh,c,{escada:hx<0?1:-1}); for(const ox of [-900,-330,320,920]) oliveira(ox,6,1.1); }); }
// a vila: casinhas, a árvore grande e o poço, perto da câmera
function vilaPerto(){ casa(-430,0,200,170,'#ecd8b0',{escada:1,vaso:true}); casa(440,0,220,180,'#e4cca0',{portaX:30,janelaX:-50}); poco(-260,6,.8); }

SC.vila = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([0,-200,zc(1.0,300)],[0,-170,zc(1.2,230)],t/9); else setCam([-60,-200,zc(1.0,460)],[0,-150,zc(1.25,360)],t/9);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); vilaPerto(); arvoreGrande(30,0,1); jarros(330,8,.7);
    person('jesus',20,4,{pose: P.idx>2? 'point' : 'open',dir:1}); person('pedro',130,0,{pose:'stand',dir:-1}); person('andre',-90,2,{pose:'stand',dir:1,ph:1});
    person('povo1',-200,10,{pose:'sit',dir:1}); person('povo2',-145,22,{pose:'sit',dir:1,ph:1}); person('povo3',200,12,{pose:'sit',dir:-1,ph:2}); person('povo2',255,24,{pose:'sit',dir:-1,ph:3,s:.9}); }); };
SC.casa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700, v3=SCRIPT[P.idx] && SCRIPT[P.idx].talk==='menina', tx=ep? 18 : (TALK==='mae'? -20 : 40);
  cam.x=lerp(cam.x,tx,.04); cam.y=lerp(cam.y,-110,.04); cam.z=lerp(cam.z,zc(1.55,ep? 125 : 190),.04);
  fundoVila(1);
  layer(1,()=>{ ground('#d8cc90','#a89a5a'); casa(60,-6,320,230,'#ecd8b0',{portaX:-60,janelaX:80,vaso:true}); arbusto(-230,4,1.1); arbusto(250,6,.9,'#78b45e');
    person('mae',-70,6,{pose: TALK==='mae'? 'open' : 'stand',dir:1});
    const mx=lerp(-170,40,ss(0,2,t)); person('menina',v3? 40 : 40,10,{pose: v3? 'armsup' : 'stand',dir:-1}); person('menino',105,12,{pose: v3? 'stand' : 'open',dir:-1,ph:1});
    if(v3){ const k=ss(.2,1.2,P.scT); const [hx,hy]=[40-28*.62,10-100*.62]; flor(lerp(-200,hx,k),lerp(-40,hy,k)-Math.sin(k*Math.PI)*40,1.2); if(k>=1) brilhos(hx,hy,24,3); }
    else flor(-210,-40,1.1); }); };
SC.caminho = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, k=ss(0,6,t);
  setCam([ep? -140 : -60,-170,zc(1.1,ep? 220 : 420)],[ep? 140 : 60,-170,zc(1.15,ep? 220 : 420)],t/7);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(330,-4,.9);
    person('povo1',240,4,{pose:'stand',dir:1}); person('povo3',400,0,{pose:'stand',dir:-1,ph:1}); person('povo2',300,14,{pose:'stand',dir:-1,ph:2}); person('jesus',320,6,{pose:'point',dir:-1});
    person('pedro',150,10,{pose:'stand',dir:-1}); person('andre',200,4,{pose:'stand',dir:-1,ph:1}); gotinha(140,-110,.6+.4*Math.sin(G*2));
    const fx=lerp(-380,-150,k), an=k<1? 'walk' : 'stand'; person('mae',fx,6,{pose:an,dir:1}); person('menino',fx+56,12,{pose:an,dir:1,ph:1}); person('menina',fx+100,10,{pose:an,dir:1,ph:2}); flor(fx+100+28*.62,10-80*.62,1.1); person('kid5',fx-50,14,{pose:an,dir:1,ph:3}); }); };
SC.nao = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; cam.x=lerp(cam.x,ep? 0 : -10,.05); cam.y=lerp(cam.y,-140,.05); cam.z=lerp(cam.z,zc(1.45,230),.05);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(420,-4,.9); person('jesus',380,4,{pose:'point',dir:-1}); person('povo1',300,0,{pose:'stand',dir:1});
    const ab=TALK==='pedro'||TALK==='andre'; person('pedro',60,4,{pose: ab? 'open' : 'stand',dir:-1}); person('andre',140,0,{pose: ab? 'open' : 'stand',dir:-1,ph:1}); gotinha(48,-122,.7); gotinha(130,-118,.5+.3*Math.sin(G*3));
    person('mae',-170,6,{pose:'stand',dir:1}); person('menino',-110,12,{pose:'stand',dir:1,sad:true}); person('menina',-60,10,{pose:'stand',dir:1,sad:true}); flor(-60+28*.62,10-80*.62,1.1,.6); }); };
SC.triste = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; setCam([0,-90,zc(1.9,150)],[0,-85,zc(2.1,140)],t/8);
  fundoVila(.85);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); casa(-260,-10,220,200,'#e4cca0',{escada:1}); person('mae',-80,0,{pose:'stand',dir:1,sad:true}); person('menino',0,8,{pose:'stand',dir:1,sad:true}); person('menina',60,6,{pose:'stand',dir:-1,sad:true}); flor(60+22*.62,6-24,1.1,2.6);
    const q=ss(.6,1.6,t); ctx.save(); ctx.globalAlpha=q*.9; ctx.font='800 30px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText('?',20,-118+Math.sin(G*3)*3); ctx.restore(); }); };
SC.jesus_ve = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700; if(ep) setCam([60,-160,zc(1.3,230)],[60,-160,zc(1.4,220)],t/8); else setCam([80,-170,zc(1.25,360)],[40,-160,zc(1.45,300)],t/8);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(330,-4,.9); const vira=ss(1,2.2,t);
    person('jesus',230,4,{pose: vira>.5? 'point' : 'stand',dir:-1}); person('povo1',320,0,{pose:'stand',dir:-1});
    person('pedro',60,4,{pose:'stand',dir: vira>.6? 1 : -1}); person('andre',120,0,{pose:'stand',dir: vira>.8? 1 : -1,ph:1});
    person('mae',-150,6,{pose:'stand',dir:1}); person('menino',-90,12,{pose:'stand',dir:1,sad:true}); person('menina',-40,10,{pose:'stand',dir:1,sad:true}); }); };
SC.deixem = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.75; const ep=W<700; cam.x=lerp(cam.x,ep? 0 : 20,.04); cam.y=lerp(cam.y,-160,.04); cam.z=lerp(cam.z,zc(1.35,ep? 200 : 280),.04);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(80,-6,.9); godRays(40,-520,560,.14,G,'#fff0c0');
    person('jesus',60,4,{pose:'open',dir:-1}); person('pedro',190,2,{pose:'stand',dir:-1}); person('andre',250,0,{pose:'stand',dir:-1,ph:1});
    const k=ss(4,7,t); person('mae',-230,6,{pose:'stand',dir:1}); person('menino',-170+k*30,12,{pose:'stand',dir:1}); person('menina',-120+k*30,10,{pose:'stand',dir:1}); flor(-120+k*30+28*.62,10-80*.62,1.1); if(k>.2) coracoes(-140,-100,2); }); };
SC.correm = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.75; const ep=W<700; setCam([ep? -60 : -40,-150,zc(1.2,ep? 230 : 380)],[ep? 60 : 40,-150,zc(1.25,ep? 220 : 360)],t/7);
  fundoVila(1);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(260,-6,.85); person('pedro',330,2,{pose:'stand',dir:-1}); person('andre',380,0,{pose:'open',dir:-1,ph:1});
    person('jesus',190,4,{pose:'open',dir:-1}); person('mae',-360,6,{pose:'open',dir:1});
    const K=[['menina',0],['menino',.25],['kid3',.5],['kid4',.75],['kid5',1],['kid6',1.25]];
    K.forEach(([id,d],i)=>{ const k=ss(.3+d,3.8+d,t), x=lerp(-380+i*28,150-(i%3)*42-(i>2? 22 : 0),k), y=(i>2? 18 : 2); person(id,x,y,{pose: k<1? 'walk' : 'armsup',dir:1,ph:i}); if(id==='menina') flor(x+30*.62,y-80*.62,1.05); });
    if(t>4.5) coracoes(150,-160,3); }); };
SC.colo = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.75; const ep=W<700; setCam([0,-140,zc(1.35,ep? 200 : 300)],[0,-130,zc(1.6,ep? 190 : 250)],t/9);
  fundoVila(.9);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(30,-30,.95); godRays(0,-520,560,.12,G,'#fff0c0'); colo(0,0,1,ss(.5,2.5,t)); coracoes(0,-170,4); brilhos(0,-150,110,4); }); };
// Jesus sentado na pedra, com as crianças no colo e em volta. k: 0..1 (as crianças chegam); flor: a menina dá a flor (0..1), 2 = Jesus já segura a flor
const JY=-40; // onde Jesus senta (em cima da pedra)
function colo(x,y,s,k,o){ o=o||{}; s=s||1; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); pedraBanco(0,8,1.2);
  person('kid3',-118,22,{pose:'stand',dir:1}); person('kid6',122,24,{pose:'stand',dir:-1,ph:2});
  const segura=o.flor===2; person('jesus',0,JY,{pose: segura? 'hold' : (k>.5? 'bless' : 'open'),dir:1,sentado:true});
  if(segura){ flor(30,JY-80+26-6,1.3,.2); }
  if(o.flor==null) person('menina',lerp(70,22,k),lerp(14,JY-22,k),{pose:'sit',dir:-1,s:.95});
  person('menino',-62,18,{pose: o.flor!=null? 'armsup' : 'stand',dir:1,ph:1}); person('kid4',o.flor!=null? 172 : 66,o.flor!=null? 26 : 30,{pose:'stand',dir:-1,ph:3}); person('kid5',-24,40,{pose:'sit',dir:1,ph:2});
  if(o.flor!=null && o.flor<2){ const q=ss(0,1,o.flor), mx=lerp(120,64,q); person('menina',mx,16,{pose:'hold',dir:-1}); flor(mx-30*.62,16-80*.62,1.25); if(q>=1) brilhos(42,-80,30,3); }
  if(segura) person('menina',72,16,{pose:'armsup',dir:-1});
  ctx.restore(); }
SC.colo = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.75; const ep=W<700; setCam([0,-130,zc(1.35,ep? 170 : 300)],[0,-120,zc(1.6,ep? 160 : 250)],t/9);
  fundoVila(.9);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(30,-30,.95); godRays(0,-520,560,.12,G,'#fff0c0'); colo(0,0,1,ss(.5,2.5,t)); coracoes(0,-170,4); brilhos(0,-150,110,4); }); };
SC.flor = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.75; const ep=W<700, v12=SCRIPT[P.idx] && SCRIPT[P.idx].talk==='jesus';
  cam.x=lerp(cam.x,ep? 10 : 20,.05); cam.y=lerp(cam.y,-110,.05); cam.z=lerp(cam.z,zc(v12? 1.75 : 1.65,ep? 150 : 200),.05);
  fundoVila(.85);
  layer(1,()=>{ ground('#cfc88a','#a0985a'); arvoreGrande(-40,-30,.95); colo(0,0,1,1,{flor: v12? 2 : ss(.8,2.4,P.scT)}); if(v12) coracoes(10,-160,4); }); };
SC.festa = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd6a0'; LIGHT.rimA=.7; const ep=W<700; setCam([0,-160,zc(1.1,ep? 240 : 400)],[0,-140,zc(1.3,ep? 220 : 320)],t/9);
  fundoVila(.35);
  layer(1,()=>{ ground('#d0c080','#a08a50'); vilaPerto(); arvoreGrande(20,-30,.95); colo(0,0,1,1,{flor:2}); person('mae',-230,8,{pose:'open',dir:1}); person('pedro',220,4,{pose:'stand',dir:-1}); person('andre',280,0,{pose:'armsup',dir:-1,ph:1});
    coracoes(0,-190,5); brilhos(0,-140,180,6); }); };
//@@ROTEIRO
const CH=[ 'Vamos ver Jesus!', 'Os discípulos não deixam', 'Deixem as crianças virem!', 'Abraços e bênçãos' ];
const N=(t)=>({who:'Narrador',text:t}), JES=t=>({who:'Jesus',text:t,talk:'jesus'}), MAE=t=>({who:'Mamãe',text:t,talk:'mae'}), MEA=t=>({who:'Menina',text:t,talk:'menina'}), MEO=t=>({who:'Menino',text:t,talk:'menino'}), DIS=t=>({who:'Discípulos',text:t,talk:'pedro'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'vila', ...N('Jesus estava numa vila, e muita gente vinha ouvir o que ele ensinava. (Marcos 10:1)')},
  {sc:'casa', ...MAE('Filhos, vamos levar vocês até Jesus, para ele abençoar vocês! (Marcos 10:13)')},
  {sc:'casa', ...MEA('Eba! Eu vou levar a minha florzinha para ele!')},
  {card:1},
  {sc:'caminho', ...N('Mas os discípulos de Jesus acharam que ele estava muito ocupado. (Marcos 10:13)')},
  {sc:'nao', ...DIS('Agora não! O Mestre está cansado. Levem as crianças embora!')},
  {sc:'triste', ...MEO('Ah... Jesus não tem tempo para a gente?')},
  {card:2},
  {sc:'jesus_ve', ...N('Quando Jesus viu isso, ficou chateado com os discípulos. (Marcos 10:14)')},
  {sc:'deixem', ...JES('Deixem as crianças virem até mim! Não impeçam! O Reino de Deus é de quem é como elas. (Marcos 10:14)')},
  {sc:'correm', ...N('As crianças correram até Jesus! (Marcos 10:16)')},
  {card:3},
  {sc:'colo', ...N('Jesus pegou as crianças no colo, colocou as mãos sobre elas e as abençoou. (Marcos 10:16)')},
  {sc:'flor', ...MEA('Essa flor é para o senhor, Jesus!')},
  {sc:'flor', ...JES('Obrigado! Eu amo vocês, cada um de vocês.')},
  {summary:true, sc:'festa', ...N('Para Jesus, as crianças são muito importantes. Ele sempre tem tempo para você! (Marcos 10:14-16)')},
];
//@@MOOD
const MOOD={ abertura:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], vila:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]], casa:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  caminho:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]], nao:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], triste:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  jesus_ve:[[57,60,64],[53,57,60],[55,59,62],[60,64,67]], deixem:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[60,64,67,72]], correm:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]],
  colo:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[64,67,71,76]], flor:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: Venham até Jesus (3 fases, cada uma de um jeito) =================
   Fase 1 · Todos até Jesus: 6 crianças escondidas pela vila (atrás da árvore, no poço, no telhado...). Toque em cada uma e ela corre até Jesus. (achar)
   Fase 2 · Abraços e bênçãos: arraste cada criancinha até Jesus; ela ganha colo e aparecem corações. (arrastar)
   Fase 3 · Você com Jesus: monte o seu rostinho (cabelo, pele, sorriso, roupa) e ele aparece ao lado de Jesus. (montar)
   Ninguém perde: errar só faz repetir. Nada de foto: o rostinho fica guardado só neste aparelho (localStorage bp_criancas_rostinho).
   Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · Todos até Jesus', voice:['r1','Agora é a sua vez! Fase um: as crianças estão escondidas pela vila. Toque em cada uma, para ela correr até Jesus!'] },
  { name:'Fase 2 · Abraços e bênçãos', voice:['r2','Fase dois: arraste cada criancinha até Jesus, para ganhar um abraço!'] },
  { name:'Fase 3 · Você com Jesus', voice:['r3','Fase três: agora é você! Monte o seu rostinho: o cabelo, a pele, o sorriso e a cor da roupa.'] },
];
const KIDS=['menina','menino','kid3','kid4','kid5','kid6'];
const U=()=>Math.max(1,.6*720/innerHeight);
const RT=()=>Math.max(44,27*720/innerHeight); // raio do toque: pelo menos ~54px de verdade
const X0=()=>(W-VWV())/2;
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2, idleT:0,
    esc:[], n1:0, cri:[], n2:0, drag:null, av:null, toc:[0,0,0,0], pronto:0, n3:0 });
  if(n===1){ GS.esc=KIDS.map((id,i)=>({id,i,ok:false,k:0,ph:i*1.7})); }
  if(n===2){ GS.cri=KIDS.slice(0,5).map((id,i)=>({id,i,ok:false,slot:-1,x:0,y:0,wob:0,hk:0})); criEmCasa(); }
  if(n===3){ let a=null; try{ a=JSON.parse(localStorage.getItem('bp_criancas_rostinho')||'null'); }catch(e){} GS.av=Object.assign({cab:0,pele:1,sor:0,rou:4},a||{}); }
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ('🧒 '+g.n1+' / 6') : (n===2? ('💛 '+g.n2+' / 5') : (g.pronto? '😊 Jesus ama você!' : '🎨 '+g.toc.filter(Boolean).length+' / 4')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; return { sx:lx, sy:ly }; }

/* ----- fase 1: a vila (um "palco" desenhado com escala própria; em pé fica em 3 andares) ----- */
function palco(){ const ep=W<700, vw=VWV();
  if(!ep){ const sc=Math.min(vw/1260, H*.8/500); return { sc, cx:W/2, gy:H*.13+410*sc, ep, hz:-200, ks:1.3,
      obj:[['casa',-330,-150,{w:240,h:190,c:'#ecd8b0',janelaX:40,portaX:-60}],['casaT',330,-150,{w:240,h:170,c:'#e4cca0'}],['arvore',-560,20,{s:.8}],['poco',555,20],['jarros',-260,60],['arbusto',260,60]],
      jesus:[0,44], fila:[[-78,58],[78,58],[-136,84],[136,84],[-46,104],[46,104]] }; }
  const gy=H*.66, sc=Math.min(vw/660, H*.62/760, (gy-H*.15)/790); return { sc, cx:W/2, gy, ep, hz:-590, ks:1.2,
    obj:[['casa',-150,-520,{w:240,h:190,c:'#ecd8b0',janelaX:40,portaX:-60}],['casaT',160,-520,{w:240,h:170,c:'#e4cca0'}],['arvore',-190,-250,{s:.62}],['poco',190,-250,{s:.85}],['jarros',-220,0,{s:.9}],['arbusto',220,0,{s:.9}]],
    jesus:[0,0], fila:[[-62,18],[62,18],[-104,52],[104,52],[-32,78],[32,78]] }; }
const P2S=(L,x,y)=>[L.cx+x*L.sc, L.gy+y*L.sc];
// onde cada criança está escondida (coordenadas do palco): ela espia e volta a se esconder
function esconde(L,i){ const o=L.obj[i], [tipo,x,y]=o, q=o[3]||{}, e=GS.esc[i], pk=.5+.5*Math.sin(G*1.6+e.ph), ks=L.ks, C=CAST[e.id], sz=ks*C.s, alt=118*sz;
  let r;
  if(tipo==='casa'){ const jx=x+q.janelaX, jy=y-q.h*.55; r={ x:jx, y:jy+30+alt*.45-pk*14, win:[jx-34,jy-30,68,62] }; }
  else if(tipo==='casaT') r={ x:x+50, y:y-q.h-12+alt*.55*(1-pk), pose:'armsup' };
  else if(tipo==='arvore') r={ x:x+(14+pk*30)*(q.s||1)/.8, y:y+4, dir:-1 };
  else if(tipo==='poco') r={ x:x+50*(q.s||1)+pk*14, y:y+2 };
  else if(tipo==='jarros') r={ x:x+(56+pk*12)*(q.s||1), y:y+2, dir:-1 };
  else r={ x:x-(36+pk*16)*(q.s||1), y:y+alt*.35*(1-pk) };
  r.s=ks; r.head=[r.x, r.y-alt*.72]; return r; }
function alvoEsc(L,i){ const h=esconde(L,i).head; return P2S(L,h[0],h[1]); }
function desenhaObj(o,frente,kid){ const [tipo,x,y,q]=o; const s=(q&&q.s)||1;
  if(tipo==='casa'){ if(frente) return; casa(x,y,q.w,q.h,q.c,{janela:false,portaX:q.portaX,vaso:true}); const jx=x+q.janelaX, jy=y-q.h*.55;
    ctx.fillStyle='#4a3424'; rr(jx-34,jy-30,68,62,10); ctx.fill(); if(kid) kid(); ctx.strokeStyle='#c8a876'; ctx.lineWidth=7; rr(jx-34,jy-30,68,62,10); ctx.stroke(); ctx.fillStyle='#b8946a'; rr(jx-42,jy+30,84,10,4); ctx.fill(); return; }
  if(tipo==='casaT'){ if(!frente) casa(x,y,q.w,q.h,q.c,{janelaX:-50,portaX:20,escada:-1}); else { ctx.fillStyle=mix(q.c,'#000000',.24); ctx.fillRect(x-q.w/2-8,y-q.h-12,q.w+16,14); ctx.fillStyle=mix(q.c,'#000000',.08); ctx.fillRect(x-q.w/2-8,y-q.h-30,q.w+16,20); } return; }
  if(!frente) return;
  if(tipo==='arvore') arvoreGrande(x,y,s); else if(tipo==='poco') poco(x,y,s); else if(tipo==='jarros') jarros(x,y,1.05*s); else arbusto(x,y,1.15*s); }
// fundo de vila desenhado na tela: céu, morros, casinhas pequenas e chão a partir de hy
function vilaTela(hy,k,sc){ fundoTela(k==null?1:k); sc=sc||1;
  ctx.fillStyle=vgrad(hy-80*sc,hy+20,[[0,'#c0d088'],[1,'#a8c070']]); ctx.beginPath(); ctx.moveTo(0,hy+10); for(let x=0;x<=W+30;x+=30) ctx.lineTo(x,hy-24*sc-Math.sin(x*.006+1)*22*sc); ctx.lineTo(W,hy+10); ctx.closePath(); ctx.fill();
  const n=Math.ceil(W/(260*sc)); for(let i=0;i<=n;i++){ const hx=(i+.3)*260*sc, hh=(60+(i%3)*18)*sc; if(i%2){ ctx.save(); ctx.translate(hx,hy); ctx.scale(sc*.9,sc*.9); oliveira(0,0,1); ctx.restore(); } else { ctx.save(); ctx.globalAlpha=.85; casa(hx,hy,90*sc,hh,['#ecdcb8','#e0cca4','#e8d4ac'][i%3],{janelaX:14*sc,portaX:-20*sc}); ctx.restore(); } }
  ctx.fillStyle=vgrad(hy,H,[[0,'#d4cc8e'],[1,'#a8a060']]); ctx.fillRect(0,hy,W,H-hy);
  ctx.strokeStyle=rgba('#2f4a22',.18); ctx.lineWidth=2; for(let x=8;x<W;x+=34){ const yy=hy+20+((x*37)%Math.max(40,H-hy-30)); ctx.beginPath(); ctx.moveTo(x,yy); ctx.lineTo(x-3,yy-8); ctx.stroke(); } }
/* ----- fase 2: Jesus sentado; as crianças esperam em volta ----- */
const SLOTS=[[24,-66,'sit'],[-58,-4,'armsup'],[66,-2,'armsup'],[-26,28,'sit'],[36,32,'sit']];
function f2(){ const ep=W<700, vw=VWV(), x0=X0();
  if(!ep){ const s=Math.min(2.1,H*.48/150,vw/620); return { jx:W/2, jy:H*.7, s, ep, home:[[.08,.93],[.2,.97],[.8,.97],[.92,.93],[.31,.99]].map(([a,b])=>[x0+a*vw,b*H]) }; }
  const s=Math.min(1.6,vw/250); return { jx:W/2, jy:H*.44, s, ep, home:[[.17,.6],[.5,.62],[.83,.6],[.31,.74],[.69,.74]].map(([a,b])=>[x0+a*vw,b*H]) }; }
const SLOT=(L,c)=>[L.jx+SLOTS[c.slot][0]*L.s, L.jy+SLOTS[c.slot][1]*L.s];
function criEmCasa(){ const L=f2(); for(const c of GS.cri){ if(c.ok) [c.x,c.y]=SLOT(L,c); else [c.x,c.y]=L.home[c.i]; } }
const RD=()=>Math.max(52,30*720/innerHeight); // raio para pegar uma criancinha
const KH=L=>58*L.s; // altura do "meio" da criancinha (onde o dedo pega)
/* ----- fase 3: montar o rostinho ----- */
const PELES=[['#f6d2b0','#e2ab7c'],['#e8b48a','#c98f62'],['#d09a6a','#a8704a'],['#a8704a','#7a4a2e'],['#7a4a2e','#5a3420']];
const ROUPAS=['#e8584a','#f2a23a','#f2c94a','#62b85a','#4a90d8','#a86ac8'];
const CABELOS=4, SORRISOS=3;
function f3(){ const ep=W<700, vw=VWV(), x0=X0(), r=Math.max(26,25*720/innerHeight), g=Math.max(8,r*.22);
  const nums=[CABELOS,PELES.length,SORRISOS,ROUPAS.length];
  if(!ep){ const dt=deitado(), px0=x0+vw*.47, pw=vw*.5, top=dt? H*.24 : H*.07, lab=dt? 0 : 22, sp=dt? 10 : 26, okmin=50*720/innerHeight;
    const d=Math.min(r*2.1,(pw-5*g)/6,(H*.97-top-4*sp-lab-14)/4.8), okh=Math.max(d*.8,okmin);
    const rows=nums.map((n,k)=>{ const y=top+lab+d/2+k*(d+sp); return Array.from({length:n},(_,i)=>[px0+d/2+i*(d+g),y]); });
    return { ep, lab:!dt, pv:[x0+vw*.24,H*.52], R:Math.min(H*.22,vw*.13), d, rows, ok:[px0+(5*(d+g)+d)/2,rows[3][0][1]+d/2+14+okh/2], okw:Math.max(220,Math.min(pw*.6,320)), okh }; }
  const d=Math.min(r*2,(vw-24-5*g)/6), gap=d+16, top=H*.34, okh=Math.max(d,58);
  const rows=nums.map((n,k)=>Array.from({length:n},(_,i)=>[W/2+(i-(n-1)/2)*(d+g),top+k*gap]));
  return { ep, pv:[W/2,H*.17], R:Math.min(H*.1,vw*.24), d, rows, ok:[W/2,rows[3][0][1]+d/2+16+okh/2], okw:Math.min(vw-40,260), okh }; }
function avCast(){ const a=GS.av, sk=PELES[a.pele]; const c=CAST.voce; c.robe=[ROUPAS[a.rou],mix(ROUPAS[a.rou],'#000000',.25)]; c.skin=sk; c.curly=a.cab===1; c.longhair=a.cab===2; c.puffs=a.cab===3; c.smile=a.sor; }
// o rostinho grande (centro x,y; raio R)
function rostinho(x,y,R,a){ const sk=PELES[a.pele], rc=ROUPAS[a.rou], hc='#4a3320', k=R/60; ctx.save(); ctx.translate(x,y); ctx.scale(k,k);
  // ombros e roupa
  ctx.fillStyle=vgrad(40,110,[[0,rc],[1,mix(rc,'#000000',.25)]]); ctx.beginPath(); ctx.moveTo(-70,110); ctx.quadraticCurveTo(-68,52,0,46); ctx.quadraticCurveTo(68,52,70,110); ctx.closePath(); ctx.fill(); ctx.fillStyle=sk[1]; rr(-12,36,24,18,8); ctx.fill();
  if(a.cab===2){ shade(0,6,64,66,hc,mix(hc,'#000000',.3)); ctx.fillStyle=hc; ctx.fillRect(-64,6,128,40); }
  if(a.cab===3){ shade(-62,-26,22,22,hc,mix(hc,'#000000',.3)); shade(62,-26,22,22,hc,mix(hc,'#000000',.3)); ctx.fillStyle='#f2c24a'; ell(-46,-30,6,8,'#f07a8a'); ell(46,-30,6,8,'#f07a8a'); }
  shade(0,0,50,50,sk[0],sk[1]); ell(-50,4,9,12,sk[1]); ell(50,4,9,12,sk[1]);
  if(a.cab===1){ for(let i=0;i<11;i++){ const an=Math.PI+i*Math.PI/10; shade(Math.cos(an)*44,-6+Math.sin(an)*44,15,15,hc,mix(hc,'#000000',.25)); } }
  else { shade(0,-34,50,24,hc,mix(hc,'#000000',.3)); ell(-40,-18,12,18,hc); if(a.cab!==0||true) ell(40,-18,12,18,hc); if(a.cab===0){ ell(14,-40,22,10,mix(hc,'#ffffff',.08)); } }
  // olhos, bochechas e sorriso
  const bl=(Math.sin(G*.9)>.985)?.15:1; ell(-17,0,6,7*bl,'#2c2018'); ell(17,0,6,7*bl,'#2c2018'); ell(-15,-2,2,2,'#fff'); ell(19,-2,2,2,'#fff');
  ell(-30,16,9,6,'rgba(240,120,100,.35)'); ell(30,16,9,6,'rgba(240,120,100,.35)');
  ctx.strokeStyle='#7a3a2e'; ctx.lineWidth=3.5; ctx.lineCap='round';
  if(a.sor===0){ ctx.beginPath(); ctx.arc(0,14,13,.2*Math.PI,.8*Math.PI); ctx.stroke(); }
  else if(a.sor===1){ ctx.fillStyle='#7a2a22'; ctx.beginPath(); ctx.arc(0,16,15,0,Math.PI); ctx.closePath(); ctx.fill(); ell(0,26,8,4,'#e87a7a'); }
  else { ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(0,14,16,.05*Math.PI,.95*Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-14,20); ctx.lineTo(14,20); ctx.lineWidth=1.5; ctx.stroke(); }
  ctx.restore(); }
function botaoOk(L,on){ const [x,y]=L.ok; ctx.save(); const pulse=on? 1+.04*Math.sin(G*5) : 1; ctx.translate(x,y); ctx.scale(pulse,pulse); softShadow(0,L.okh/2+4,L.okw*.5,.3);
  ctx.fillStyle=vgrad(-L.okh/2,L.okh/2,[[0,'#7fd06a'],[1,'#4aa040']]); rr(-L.okw/2,-L.okh/2,L.okw,L.okh,L.okh/2); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=4; rr(-L.okw/2,-L.okh/2,L.okw,L.okh,L.okh/2); ctx.stroke();
  ctx.font='800 '+Math.round(Math.min(30,L.okh*.48))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#fff'; ctx.fillText('✓ Pronto!',0,2); ctx.restore(); }
function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const L=palco(); return { tap: g.esc.filter(e=>!e.ok).map(e=>alvoEsc(L,e.i)), r:RT() }; }
  if(g.phase===2){ const L=f2(); return { drag: g.cri.filter(c=>!c.ok).map(c=>[[c.x,c.y-KH(L)],[L.jx,L.jy-70*L.s]]), r:RD() }; }
  if(g.pronto) return { tap:[], r:RT() };
  const L=f3(), k=g.toc.findIndex(v=>!v); if(k>=0) return { tap:[L.rows[k][1]], r:L.d/2 }; return { tap:[L.ok], r:L.okh/2 }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS; if(g.banner>1.6||g.finished) return; g.idleT=0;
  if(g.phase===1){ const L=palco(); let best=-1, bd=RT()*1.15; g.esc.forEach((es,i)=>{ if(es.ok) return; const [x,y]=alvoEsc(L,i); const d=Math.hypot(w.sx-x,w.sy-y); if(d<bd){ bd=d; best=i; } });
    if(best<0){ pluck(60,.03); return; } const es=g.esc[best]; es.ok=true; es.k=0; es.slot=g.n1; g.n1++; hud(); [72,76,79].forEach((m,i)=>pluck(m+(g.n1%3)*2,.06,i*.08));
    if(g.n1>=6) finishPhase(); else if(g.n1===1) gsay('r4','Achou! Ela correu até Jesus!',true); else if(g.n1===3) gsay('r5','Muito bem! Faltam três.',true); else if(g.n1===5) gsay('r6','Falta só uma! Onde será que ela está?',true); return; }
  if(g.phase===2){ const L=f2(); let best=null, bd=RD(); for(const c of g.cri){ if(c.ok) continue; const d=Math.hypot(w.sx-c.x,w.sy-(c.y-KH(L))); if(d<bd){ bd=d; best=c; } }
    if(best){ g.drag={c:best, ox:best.x-w.sx, oy:best.y-w.sy}; pluck(72,.04); } return; }
  if(g.pronto) return; const L=f3();
  for(let k=0;k<4;k++) for(let i=0;i<L.rows[k].length;i++){ const [x,y]=L.rows[k][i]; if(Math.hypot(w.sx-x,w.sy-y)<L.d/2+6){ const key=['cab','pele','sor','rou'][k]; g.av[key]=i; if(!g.toc[k]){ g.toc[k]=1; } hud(); pluck([72,74,76,79][k]+i,.06); guarda(); if(g.toc.every(Boolean)) gsay('r7','Que lindo! Quando estiver pronto, toque em Pronto.'); return; } }
  const [ox,oy]=L.ok; if(Math.abs(w.sx-ox)<L.okw/2+8 && Math.abs(w.sy-oy)<L.okh/2+8){ g.pronto=1; g.n3=1; g.prT=0; guarda(); hud(); [72,76,79,84,88].forEach((m,i)=>pluck(m,.07,i*.1)); finishPhase(); } }
function guarda(){ try{ localStorage.setItem('bp_criancas_rostinho',JSON.stringify(GS.av)); }catch(e){} }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game'||!GS.drag) return; const w=toWorld(e), d=GS.drag; if(d.c){ d.c.x=w.sx+d.ox; d.c.y=w.sy+d.oy; } });
const fimToque=()=>{ if(MODE!=='game') return; const g=GS, d=g.drag; if(!d) return; g.drag=null;
  if(d.c){ const c=d.c, L=f2(); const dd=Math.hypot(c.x-L.jx,(c.y-KH(L))-(L.jy-70*L.s));
    if(dd<Math.max(150,110*L.s)){ c.ok=true; c.slot=g.n2; c.hk=0; g.n2++; hud(); [79,76,84].forEach((m,i)=>pluck(m,.06,i*.12));
      if(g.n2>=5) finishPhase(); else if(g.n2===1) gsay('r8','Um abraço de Jesus!',true); else if(g.n2===3) gsay('r9','Jesus abençoa cada criança!',true); }
    else { c.wob=.4; if(dd>Math.max(150,110*L.s)*2.2) g.badBy[1]+=.2; pluck(55,.05); gsay('r10','Leve a criancinha até pertinho de Jesus!'); } } };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque);
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r11','Todas as crianças chegaram até Jesus!',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||3)+.8); }
  else if(g.phase===2){ gsay('r12','Jesus abraçou todas elas. Jesus ama as crianças!',true); g.fimFala=Math.max(3.2,(REC_DUR.r12||3)+.8); }
  else gsay('r13','Olha você ao lado de Jesus! Jesus ama você!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; g.drag=null; if(g.phase===2) criEmCasa(); } /* a tela girou: reencaixa */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt; g.idleT+=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5.5,(REC_DUR.r13||3.5)+2) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b<=.6?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_criancas_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ for(const e of g.esc) if(e.ok) e.k=Math.min(1,e.k+dt*.8); if(g.idleT>9 && !g.finished){ g.idleT=0; gsay('r14','Procure bem: tem criança atrás da árvore, no telhado e na janela!'); } }
  if(g.phase===2){ const L=f2(); for(const c of g.cri){ if(c.wob>0) c.wob-=dt; if(c.ok) c.hk+=dt; const arr=g.drag && g.drag.c===c; if(arr) continue;
      const [hx,hy]=c.ok? SLOT(L,c) : L.home[c.i]; c.x=lerp(c.x,hx,.2); c.y=lerp(c.y,hy,.2); } }
  if(g.phase===3 && g.pronto) g.prT+=dt; }
function fundoTela(k){ ctx.fillStyle=vgrad(0,H*.7,[[0,mix('#f4a878','#8cc8ef',k)],[1,mix('#fff0c8','#e7f4f6',k)]]); ctx.fillRect(0,0,W,H); glow(W*.82,H*.12,160,'#fff4cc',.6); ell(W*.82,H*.12,26,26,'#fff4d0');
  for(let i=0;i<3;i++) cloud(((i*W*.4+G*10)%(W+300))-150,H*(.1+(i%2)*.07),.7,'#ffffff','#e6eef4',.75); }
function gameDraw(){ const g=GS, u=U(); LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const L=palco(); vilaTela(L.gy+L.hz*L.sc,1,L.sc);
    ctx.save(); ctx.translate(L.cx,L.gy); ctx.scale(L.sc,L.sc);
    if(L.ep){ ctx.fillStyle=rgba('#a8a060',.25); ell(0,-250,420,40,rgba('#a8a060',.18)); }
    // de trás para a frente: casas, crianças escondidas, e o que esconde
    const ordem=L.obj.map((o,i)=>i).sort((a,b)=>L.obj[a][2]-L.obj[b][2]);
    for(const i of ordem){ const o=L.obj[i], e=g.esc[i]; const h=e.ok? null : esconde(L,i);
      const kid=()=>{ if(!h) return; if(h.win){ ctx.save(); ctx.beginPath(); ctx.rect(...h.win); ctx.clip(); person(e.id,h.x,h.y,{pose:'stand',dir:1,s:h.s,ph:e.ph}); ctx.restore(); } else person(e.id,h.x,h.y,{pose:h.pose||'stand',dir:h.dir||1,s:h.s,ph:e.ph}); };
      if(o[0]==='casa') desenhaObj(o,false,kid); else { desenhaObj(o,false); kid(); }
      if(h && g.idleT>5) glow(h.head[0],h.head[1],70,'#fff4b0',.25+.2*Math.sin(G*5));
      desenhaObj(o,true); }
    // Jesus esperando de braços abertos, e as crianças que já chegaram
    const [jx,jy]=L.jesus; glow(jx,jy-90,170,'#fff4c8',.4); person('jesus',jx,jy,{pose:'open',dir:1,s:1.25});
    const chegou=g.esc.filter(e=>e.ok).sort((a,b)=>L.fila[a.slot][1]-L.fila[b.slot][1]);
    for(const e of chegou){ const h=esconde(L,e.i), [fx,fy]=L.fila[e.slot], k=ease(e.k); const x=lerp(h.x,jx+fx,k), y=lerp(h.y,jy+fy,k)-Math.sin(k*Math.PI)*70, d=(jx+fx)>h.x? 1 : -1;
      person(e.id,x,y,{pose: k<1? 'walk' : 'armsup',dir: k<1? d : (fx<0? 1 : -1),s:L.ks,ph:e.ph}); if(e.id==='menina' && k>=1) flor(x+28*.62*L.ks*(fx<0? 1 : -1),y-100*.62*L.ks,1.2); }
    if(g.n1>0) coracoes(jx,jy-170,Math.min(4,g.n1),30);
    ctx.restore(); }
  else if(g.phase===2){ const L=f2(); vilaTela(L.jy-(L.ep? 110 : 120)*L.s,.95,Math.min(1.3,L.s*.7));
    ctx.save(); ctx.translate(L.jx,L.jy); ctx.scale(L.s,L.s); arvoreGrande(-10,-40,.62); godRays(0,-340,320,.12,G,'#fff0c0'); pedraBanco(0,8,1.2);
    person('jesus',0,JY,{pose: g.n2? 'hug' : 'open',dir:1,sentado:true}); ctx.restore();
    const ord=g.cri.slice().sort((a,b)=>(a.ok?0:1)-(b.ok?0:1) || a.y-b.y);
    for(const c of ord){ const arr=g.drag && g.drag.c===c, sh=c.wob>0? Math.sin(G*50)*6 : 0, ps=c.ok? SLOTS[c.slot][2] : (arr? 'armsup' : 'stand');
      if(!c.ok && !arr) glow(c.x,c.y-KH(L),70*L.s,'#fff7d0',.2+.1*Math.sin(G*4+c.i));
      person(c.id,c.x+sh,c.y,{pose:ps,dir: c.ok? (c.x<L.jx+8*L.s? 1 : -1) : (c.x<L.jx? 1 : -1),s:L.s*.95,ph:c.i});
      if(c.id==='menina' && !c.ok){ const d=c.x<L.jx? 1 : -1; flor(c.x-d*22*.62*L.s,c.y-30*.62*L.s,.9*L.s); }
      if(c.ok && c.hk<2.4){ ctx.save(); ctx.globalAlpha=1-c.hk/2.4; for(let i=0;i<3;i++) coracao(c.x+(i-1)*18*L.s,c.y-90*L.s-c.hk*50,8*L.s,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
    if(g.n2) { ctx.save(); ctx.translate(L.jx,L.jy); ctx.scale(L.s,L.s); coracoes(0,-150,Math.min(5,g.n2)); ctx.restore(); }
    if(g.finished) brilhos(L.jx,L.jy-70*L.s,140*L.s,6); }
  else { const L=f3(), a=GS.av; avCast(); fundoTela(1); if(g.pronto) vilaTela(H*.62,1,1.1);
    if(!g.pronto){ ctx.save(); ctx.fillStyle='rgba(255,253,246,.55)'; const [px,py]=L.pv; ell(px,py,L.R*1.5,L.R*1.5,'rgba(255,253,246,.55)'); ctx.restore(); rostinho(L.pv[0],L.pv[1],L.R,a);
      const nm=['cabelo','pele','sorriso','roupa'];
      for(let k=0;k<4;k++){ const row=L.rows[k], sel=[a.cab,a.pele,a.sor,a.rou][k]; const rw=row[row.length-1][0]-row[0][0]+L.d+18; ctx.fillStyle='rgba(255,253,246,.7)'; rr(row[0][0]-L.d/2-9,row[0][1]-L.d/2-9,rw,L.d+18,(L.d+18)/2); ctx.fill();
        if(!g.toc[k] && g.toc.findIndex(v=>!v)===k){ glow(row[1][0],row[1][1],L.d,'#fff4b0',.25+.2*Math.sin(G*5)); }
        row.forEach(([x,y],i)=>{ const on=i===sel, rr2=L.d/2; ctx.save(); if(on){ ell(x,y,rr2+5,rr2+5,'#f2c24a'); } ell(x,y,rr2,rr2,'#ffffff');
          ctx.beginPath(); ctx.arc(x,y,rr2-3,0,7); ctx.clip();
          if(k===0){ rostinho(x,y+rr2*.12,rr2*.62,Object.assign({},a,{cab:i,sor:0})); }
          else if(k===1){ ell(x,y,rr2,rr2,PELES[i][0]); ell(x+rr2*.3,y+rr2*.3,rr2*.7,rr2*.7,PELES[i][1]); ell(x-rr2*.15,y-rr2*.15,rr2*.55,rr2*.55,PELES[i][0]); }
          else if(k===2){ rostinho(x,y+rr2*.05,rr2*.7,Object.assign({},a,{sor:i})); }
          else { ctx.fillStyle=ROUPAS[i]; ctx.beginPath(); const s=rr2/24; ctx.moveTo(x-16*s,y-14*s); ctx.lineTo(x-6*s,y-18*s); ctx.quadraticCurveTo(x,y-12*s,x+6*s,y-18*s); ctx.lineTo(x+16*s,y-14*s); ctx.lineTo(x+22*s,y-4*s); ctx.lineTo(x+14*s,y); ctx.lineTo(x+13*s,y+18*s); ctx.lineTo(x-13*s,y+18*s); ctx.lineTo(x-14*s,y); ctx.lineTo(x-22*s,y-4*s); ctx.closePath(); ctx.fill(); }
          ctx.restore(); });
        if(L.lab){ ctx.save(); ctx.font='800 '+Math.round(Math.max(15,L.d*.24))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='left'; ctx.fillStyle='rgba(43,58,85,.75)'; ctx.fillText(nm[k],row[0][0]-L.d/2-4,row[0][1]-L.d/2-14); ctx.restore(); } }
      botaoOk(L,g.toc.every(Boolean)); }
    else { // você ao lado de Jesus
      const k=ss(0,1.4,g.prT), cx=W/2, s=Math.min(1.9,H*.52/150, VWV()/300), gy=H*.82; ctx.fillStyle=vgrad(gy-40,H,[[0,'#cfc88a'],[1,'#a0985a']]); ctx.fillRect(0,gy-30*s,W,H);
      ctx.save(); ctx.translate(cx,gy); ctx.scale(s,s); arvoreGrande(-20,-10,.7); godRays(0,-440,420,.14,G,'#fff0c0'); pedraBanco(-30,8,1.2);
      person('jesus',-30,JY,{pose:'hug',dir:1,sentado:true}); person('voce',lerp(160,30,k),k<1? 6 : 8,{pose: k<1? 'walk' : 'armsup',dir:-1}); coracoes(0,-170,5); if(k>=1) brilhos(0,-120,110,5); ctx.restore();
      const ta=ss(.8,1.8,g.prT); if(ta>0){ ctx.save(); ctx.globalAlpha=ta; const ty=deitado()? H*.36 : H*.2; ctx.fillStyle='rgba(255,253,246,.95)'; const tw=Math.min(VWV()-40,520); rr(W/2-tw/2,ty-40,tw,70,35); ctx.fill(); ctx.font='800 '+Math.round(Math.min(40,tw/11))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#c0483a'; ctx.fillText('Jesus ama você! 💛',W/2,ty+8); ctx.restore(); }
    } }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? '👆 Toque nas crianças escondidas' : (g.phase===2? (g.drag? '' : '👆 Arraste até Jesus') : '👆 Escolha e toque em Pronto');
    if(msg){ const my= H*.965; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,VWV()-40), by=deitado()? H*.56 : H*.3; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 '+(bw2<400? 21 : 25)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_criancas_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
