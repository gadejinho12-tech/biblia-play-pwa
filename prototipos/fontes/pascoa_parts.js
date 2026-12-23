//@@CAST
  jesus:{ robe:['#f6f0e0','#d2c6a6'], sash:'#c0483a', skin:['#e3ad79','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#6b4423', longhair:true, s:1 },
  madalena:{ robe:['#b07ac8','#7e4f98'], sash:'#f2c24a', skin:['#e8b48a','#c98f62'], hair:'#3a2a1a', scarf:'#f6d890', s:.92 },
  joana:{ robe:['#e8a06a','#b8703e'], sash:'#5f9a8a', skin:['#f0c39a','#d69b6c'], hair:'#4a3320', scarf:'#9fd4cc', s:.9 },
  mtiago:{ robe:['#7fb0c8','#4a7a98'], sash:'#e8d4a8', skin:['#d8a07a','#b07850'], hair:'#241b14', scarf:'#f2b4a4', s:.9 },
  pedro:{ robe:['#6f9ac8','#3e6a98'], sash:'#7a5a3a', skin:['#e2ab7c','#c48a5a'], hair:'#6a5a4a', beard:true, beardC:'#7a6a5a', s:1 },
  joao:{ robe:['#e07a6a','#a84a3e'], sash:'#f2c24a', skin:['#f0c39a','#d69b6c'], hair:'#5a3a22', s:.94 },
  andre:{ robe:['#eeb07a','#b96f3e'], sash:'#5a3a22', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#3a2a1a', s:.96 },
  tome:{ robe:['#9ccf7a','#5f9a4c'], sash:'#6b4423', skin:['#d8a07a','#b07850'], hair:'#3a2a1a', beard:true, beardC:'#5a3a22', s:.97 },
  tiago:{ robe:['#c9b48a','#9a845a'], sash:'#7a3a2e', skin:['#e2ab7c','#c48a5a'], hair:'#6b4423', beard:true, beardC:'#7a5232', s:.99 },
//@@SCENES
/* ===== Jesus vive! (Páscoa): cenário ===== */
// largura que aparece de verdade na tela (no celular em pé a tela corta os lados)
const VWV=()=>Math.min(W,720*innerWidth/innerHeight);
// câmera: afasta só o necessário para caber hw unidades de cada lado
const zc=(z,hw)=>Math.min(z,(VWV()/2-14)/(ZOOM*PZ()*hw));
const deitado=()=>innerHeight<=520;
// altura da câmera que deixa os pés dos personagens acima da legenda (em qualquer zoom)
const camY=(z,dy)=>-Math.min(170,150/(z*PZ()))+(dy||0);
// luz do dia: k=0 escurinho, k=1 manhã clara (escurece/esfria as cores do cenário)
const hx=c=>c[0]==='#'? c : '#'+c.match(/\d+/g).slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('');
const mx=(a,b,t)=>mix(hx(a),hx(b),t);
const tn=(c,k)=>mix('#2c3058',hx(c),.4+.6*clamp(k,0,1));
function brilho4(x,y,r,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); ctx.fillStyle='#fffbe0'; ctx.beginPath(); ctx.moveTo(x,y-r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.quadraticCurveTo(x,y,x,y+r); ctx.quadraticCurveTo(x,y,x-r,y); ctx.quadraticCurveTo(x,y,x,y-r); ctx.fill(); ctx.restore(); }
function brilhos(x,y,R,n,ph){ for(let i=0;i<n;i++){ const a=i*2.4+(ph||0), d=R*(.45+.55*((i*.37)%1)); brilho4(x+Math.cos(a+G*.6)*d,y+Math.sin(a+G*.6)*d*.75,4+3*Math.abs(Math.sin(G*4+i)),.4+.6*Math.abs(Math.sin(G*3+i*1.7))); } }
function coracao(x,y,r,c){ ctx.fillStyle=c||'#f07a8a'; ctx.beginPath(); ctx.moveTo(x,y+r*.9); ctx.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5); ctx.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9); ctx.fill(); }
function coracoes(x,y,n,sp){ sp=sp||26; for(let i=0;i<n;i++){ const k=((G*.45+i/n)%1); ctx.save(); ctx.globalAlpha=Math.sin(k*Math.PI)*.85; coracao(x+Math.sin(G*2+i*2)*18+(i-(n-1)/2)*sp,y-k*90,7+(i%2)*3,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } }
// jarrinho de perfume (na mão das mulheres; desenhado no espaço do personagem)
function jarrinho(x,y){ ctx.save(); ctx.translate(x,y+4); ctx.fillStyle=vgrad(-14,12,[[0,'#e0a070'],[1,'#a8683e']]); ctx.beginPath(); ctx.moveTo(-4,-12); ctx.quadraticCurveTo(-12,-2,-6,12); ctx.lineTo(6,12); ctx.quadraticCurveTo(12,-2,4,-12); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#8a5030'; rr(-5,-16,10,5,2); ctx.fill(); ell(-3,0,1.6,5,'rgba(255,255,255,.3)'); ctx.restore(); }
// céu do amanhecer: k 0 = noite azul com estrelas, .5 = sol nascendo (rosa e laranja), 1 = manhã
function ceuManha(k){ const a=ss(0,.55,k), b=ss(.5,1,k);
  sky(mx(mix('#18204a','#6a5a9a',a),'#7cc6ec',b), mx(mix('#2e3268','#f2a0a0',a),'#cfeaf4',b), mx(mix('#4a4478','#ffd2a0',a),'#fbe7c4',b)); stars(1-ss(.15,.55,k),G); }
function ceuTarde(){ sky('#7a5a9a','#f29a7a','#ffd8a0'); }
// oliveira e cipreste do jardim
function oliva(x,y,s,k){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,3,60,.22); ctx.fillStyle=tn('#7a5a3a',k); ctx.beginPath(); ctx.moveTo(-8,0); ctx.quadraticCurveTo(-2,-30,-12,-60); ctx.lineTo(6,-60); ctx.quadraticCurveTo(4,-30,10,0); ctx.closePath(); ctx.fill();
  const sw=Math.sin(G*.9+x*.01)*2; for(const [cx,cy,r] of [[-30,-70,30],[28,-74,30],[0,-96,34],[-44,-92,22],[44,-96,22]]) shade(cx+sw,cy,r,r*.72,tn('#a2b878',k),tn('#6a7f48',k)); ctx.restore(); }
function cipreste(x,y,s,k){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,30,.2); ctx.fillStyle=tn('#6a4a2e',k); ctx.fillRect(-4,-14,8,14);
  ctx.fillStyle=vgrad(-180,0,[[0,tn('#5f9a5c',k)],[1,tn('#2f5a36',k)]]); ctx.beginPath(); ctx.moveTo(0,-180); ctx.quadraticCurveTo(30,-90,18,-10); ctx.lineTo(-18,-10); ctx.quadraticCurveTo(-30,-90,0,-180); ctx.fill(); ctx.restore(); }
// lírio do campo: ab 0 = botão fechado, 1 = flor aberta
function lirio(x,y,s,k,ab,c){ s=s||1; ab=ab==null?1:ab; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); const sw=Math.sin(G*1.4+x*.03)*1.5;
  ctx.strokeStyle=tn('#5f9a4c',k); ctx.lineWidth=2.6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(-2+sw,-12,sw,-24); ctx.stroke(); ell(-5,-8,6,2.4,tn('#6aa653',k),-.6); ell(5,-12,6,2.4,tn('#6aa653',k),.6);
  ctx.translate(sw,-26); const pc=c||'#ffffff';
  if(ab<.05){ shade(0,-4,4.5,7,tn('#e8f0d0',k),tn('#a8c890',k)); }
  else { const n=6; for(let i=0;i<n;i++){ const an=-Math.PI/2+i*Math.PI*2/n; ell(Math.cos(an)*6*ab,Math.sin(an)*6*ab-2,5.5*ab+1,3.4*ab+1,tn(pc,k),an); } ell(0,-2,3*ab,3*ab,tn('#ffd84a',k)); }
  ctx.restore(); }
function canteiro(x0,x1,y,k,seed){ seed=seed||1; for(let x=x0,i=0;x<x1;x+=38,i++){ const c=['#ffffff','#ffb0c8','#ffe08a','#d8b8f0'][(i*seed)%4]; lirio(x+((i*17)%13),y+((i*seed*7)%14),.9+((i*5)%4)*.08,k,1,c); } }
// a pedra redonda do túmulo (gira quando rola)
function pedra(x,y,R,rot,k){ ctx.save(); ctx.translate(x,y); softShadow(0,R-2,R*1.05,.32); ctx.rotate(rot);
  const g=ctx.createRadialGradient(-R*.3,-R*.35,R*.1,0,0,R); g.addColorStop(0,tn('#dcd0ba',k)); g.addColorStop(1,tn('#958670',k)); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,R,0,7); ctx.fill();
  ctx.strokeStyle='rgba(90,72,52,.4)'; ctx.lineWidth=R*.06; ctx.beginPath(); ctx.arc(0,0,R*.76,0,7); ctx.stroke();
  for(let i=0;i<8;i++) ell(Math.cos(i*2.1)*R*.5,Math.sin(i*1.7)*R*.48,R*.07,R*.045,'rgba(90,70,50,.22)',i);
  ctx.restore(); ctx.save(); ctx.strokeStyle=rgba('#fff4d8',.35*clamp(k,0,1)); ctx.lineWidth=3; ctx.beginPath(); ctx.arc(x,y,R-2,-2.6,-1.2); ctx.stroke(); ctx.restore(); }
// os panos de linho dobrados
function panos(x,y,s,a){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); if(a>0) glow(0,-12,90,'#fff8e0',.55*a);
  for(let i=0;i<3;i++){ ctx.fillStyle=i%2?'#ece4d2':'#fbf8ef'; rr(-44+i*4,-10-i*8,80-i*8,11,5); ctx.fill(); }
  ctx.strokeStyle='rgba(150,128,96,.4)'; ctx.lineWidth=1.4; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(-36+i*4,-4-i*8); ctx.lineTo(28-i*4,-4-i*8); ctx.stroke(); }
  ctx.fillStyle='#fbf8ef'; rr(42,-14,26,13,4); ctx.fill(); ctx.fillStyle='#ece4d2'; rr(44,-20,22,7,3); ctx.fill(); ctx.restore(); }
// o túmulo na rocha. ab: 0 = pedra fechando a porta, 1 = pedra rolada para o lado. o.luz: luz lá dentro; o.panos: mostra os panos
const TOX=-40; // porta do túmulo (em relação ao centro da rocha)
function tumulo(x,y,s,ab,k,o){ o=o||{}; ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(10,4,330,.3);
  ctx.fillStyle=vgrad(-320,0,[[0,tn('#d4c6ac',k)],[1,tn('#97886e',k)]]);
  ctx.beginPath(); ctx.moveTo(-270,0); ctx.bezierCurveTo(-300,-120,-240,-262,-120,-292); ctx.bezierCurveTo(-30,-330,70,-322,140,-282); ctx.bezierCurveTo(250,-236,300,-120,280,0); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle='rgba(0,0,0,.1)'; ell(170,-90,140,220,'rgba(0,0,0,.1)'); ell(-150,-230,90,36,rgba('#fff8e8',.14*clamp(k,0,1)));
  ctx.strokeStyle='rgba(80,64,46,.28)'; ctx.lineWidth=3; ctx.lineCap='round'; for(const [a,b,c,d] of [[-200,-180,-160,-140],[150,-210,190,-170],[100,-60,140,-40],[-230,-60,-210,-20]]){ ctx.beginPath(); ctx.moveTo(a,b); ctx.quadraticCurveTo((a+c)/2+8,(b+d)/2,c,d); ctx.stroke(); } ctx.restore();
  // capim e folhinhas em cima da rocha
  for(const [gx,gy,r] of [[-150,-282,22],[-110,-300,26],[60,-312,24],[110,-292,20],[200,-230,18],[-240,-200,16]]) shade(gx,gy,r,r*.55,tn('#7fb45e',k),tn('#4f8a3c',k));
  ctx.strokeStyle=tn('#5f9a4c',k); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-250,-150); ctx.quadraticCurveTo(-262,-100,-250,-40); ctx.moveTo(240,-170); ctx.quadraticCurveTo(256,-120,250,-60); ctx.stroke();
  for(const [lx,ly] of [[-254,-130],[-258,-90],[-250,-60],[246,-150],[254,-110],[250,-80]]) ell(lx,ly,6,3,tn('#6aa653',k),.5);
  // a porta (escura), a luz lá dentro e o banco com os panos
  const arco=()=>{ ctx.beginPath(); ctx.moveTo(TOX-64,0); ctx.lineTo(TOX-64,-112); ctx.arc(TOX,-112,64,Math.PI,0); ctx.lineTo(TOX+64,0); ctx.closePath(); };
  ctx.fillStyle=tn('#7a6a54',k); ctx.beginPath(); ctx.moveTo(TOX-76,0); ctx.lineTo(TOX-76,-112); ctx.arc(TOX,-112,76,Math.PI,0); ctx.lineTo(TOX+76,0); ctx.closePath(); ctx.fill();
  arco(); ctx.fillStyle=vgrad(-176,0,[[0,'#1e1814'],[1,'#3a2e24']]); ctx.fill();
  if(o.luz||o.panos){ ctx.save(); arco(); ctx.clip(); if(o.luz) glow(TOX,-80,150,'#fff4c8',Math.min(1,o.luz));
    if(o.panos){ ctx.fillStyle='#8a7a62'; rr(TOX-58,-40,116,40,6); ctx.fill(); ctx.fillStyle='#a8977c'; rr(TOX-58,-40,116,8,4); ctx.fill(); panos(TOX-6,-40,.72,o.panos); }
    ctx.restore(); }
  // trilho da pedra e a pedra
  ctx.fillStyle=tn('#857660',k); rr(TOX-90,-8,330,12,6); ctx.fill();
  const R=96, dx=lerp(0,200,ab); pedra(TOX+dx,-R+3,R,dx/R,k);
  ctx.restore(); }
// cruz bem de longe no morro (dita em uma frase, sem cena de sofrimento)
function cruzLonge(x,y,s){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='rgba(70,46,60,.7)'; ctx.fillRect(-3,-62,6,62); ctx.fillRect(-18,-50,36,5); ctx.restore(); }
// Jerusalém de longe: muralha, torres, casinhas e o templo
function cidade(x,y,s,k){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  for(const [hx,hw,hh,c] of [[-300,90,120,'#e8d4ac'],[-210,110,150,'#dcc49a'],[-60,100,130,'#ecdcb8'],[200,100,140,'#e0cca4'],[300,90,110,'#e8d4ac']]){ ctx.fillStyle=tn(c,k); ctx.fillRect(hx-hw/2,-hh,hw,hh); ctx.fillStyle=tn(mix(c,'#000000',.2),k); ctx.fillRect(hx-hw/2-4,-hh-8,hw+8,10); ctx.fillStyle=tn('#5a4434',k); ctx.fillRect(hx-10,-hh+30,16,20); }
  // templo
  ctx.fillStyle=tn('#f4ecd8',k); ctx.fillRect(40,-210,150,210); ctx.fillStyle=tn('#e0b85a',k); ctx.fillRect(34,-222,162,14); ctx.fillStyle=tn('#d8ccb0',k); for(let i=0;i<5;i++) ctx.fillRect(52+i*30,-196,10,150);
  // muralha
  ctx.fillStyle=tn('#d8c098',k); ctx.fillRect(-380,-80,780,80); for(let i=0;i<20;i++) ctx.fillRect(-380+i*40,-96,24,18);
  for(const tx of [-380,-120,140,400]){ ctx.fillStyle=tn('#ccb48a',k); ctx.fillRect(tx-30,-130,60,130); for(let i=0;i<3;i++) ctx.fillRect(tx-30+i*22,-146,16,18); }
  ctx.fillStyle=tn('#6a5040',k); ctx.beginPath(); ctx.moveTo(-24,0); ctx.lineTo(-24,-40); ctx.arc(0,-40,24,Math.PI,0); ctx.lineTo(24,0); ctx.fill();
  ctx.restore(); }
// fundo do jardim: céu, morros, a cidade de longe e as árvores
function fundoJardim(k,o){ o=o||{};
  layer(0,()=>{ if(o.tarde) ceuTarde(); else ceuManha(k);
    if(o.tarde){ glow(-260,-60,420,'#ffd0a0',.55); sunDisk2(-260,-40,40); }
    else if(o.sol!==false){ const sx=o.solX==null? 300 : o.solX, sy=lerp(90,-250,ss(.12,1,k)); glow(sx,sy,380,'#ffcf9a',.5*ss(.08,.6,k)); if(k>.12) sunDisk2(sx,sy,36); }
    for(let i=0;i<4;i++) cloud(((i*420+G*6)%1680)-840,-300+(i%2)*46,.85,o.tarde? '#ffe0d0' : tn('#ffffff',k+.2),o.tarde? '#e8a8a8' : tn(mix('#f0c8d0','#dfe6ee',k),k+.2),.8); });
  layer(.2,()=>{ ridge(-30,96,.004,2,o.tarde? '#a87a8a' : tn('#c0c890',k),o.tarde? '#c89a8a' : tn('#d6dcaa',k),3000); if(o.cidade) cidade(o.cidade,-40,.6,o.tarde? .75 : k); if(o.cruz!=null) cruzLonge(o.cruz,-112,1); });
  layer(.5,()=>{ ridge(0,44,.008,4,o.tarde? '#9a8a5a' : tn('#a8c070',k),o.tarde? '#b0a068' : tn('#c0d088',k),3000);
    for(const [ox,c] of [[-980,0],[-640,1],[-300,0],[340,1],[660,0],[1000,1]]) c? cipreste(ox,6,.9,o.tarde? .8 : k) : oliva(ox,6,1,o.tarde? .8 : k); }); }
// o chão do jardim com caminho de terra e florzinhas
function chaoJardim(k,o){ o=o||{}; ground(tn('#b8c47a',k),tn('#8a9850',k));
  ctx.fillStyle=tn('#e2cfa0',k); ctx.beginPath(); ctx.moveTo(-2000,40); ctx.bezierCurveTo(-600,10,-200,60,300,24); ctx.bezierCurveTo(700,0,1200,40,2000,20); ctx.lineTo(2000,70); ctx.bezierCurveTo(1200,90,700,48,300,76); ctx.bezierCurveTo(-200,110,-600,62,-2000,92); ctx.closePath(); ctx.fill();
  if(o.flores!==false){ canteiro(-1100,-500,-6,k,1); canteiro(500,1100,-4,k,3); canteiro(-760,700,130,k,2); } }
// balãozinho de pensamento com a pedra (Maria Madalena preocupada)
function balaoPedra(x,y,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.fillStyle='rgba(255,253,246,.95)'; ell(x-46,y+58,7,7,'rgba(255,253,246,.95)'); ell(x-30,y+40,11,11,'rgba(255,253,246,.95)');
  for(const [cx,cy,r] of [[0,0,42],[-34,6,30],[34,6,30],[-16,-22,28],[18,-24,28]]) ell(x+cx,y+cy,r,r*.85,'rgba(255,253,246,.96)');
  pedra(x-6,y+4,24,G*.3,1); ctx.font='800 30px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText('?',x+30,y+12); ctx.restore(); }
// anjo brilhando (Lucas 24:4: roupas que brilhavam como luz)
function anjoLuz(x,y,s,dir,a,pose){ if(a<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,a); glow(x,y-70*s,230*s,'#fffbe0',.6); glow(x,y-70*s,110*s,'#ffffff',.5);
  wings(x,y,s*1.05); person('anjo',x,y,{pose:pose||'open',dir:dir||1,s:s}); ctx.restore(); brilhos(x,y-80*s,90*s,4,x*.01); }
// a casa onde os amigos de Jesus estavam (de dia ou de noite)
function sala(noite,o){ o=o||{}; const w1=noite? '#8e7258' : '#efdfbf', w2=noite? '#5a4636' : '#d8c098';
  ctx.fillStyle=vgrad(-620,0,[[0,w2],[1,w1]]); ctx.fillRect(-1800,-1000,3600,1000);
  ctx.fillStyle=noite? '#4a3424' : '#8a6040'; ctx.fillRect(-1800,-470,3600,22); for(let x=-1700;x<1800;x+=180) ctx.fillRect(x,-470,14,470);
  // janela em arco
  const jx=o.janela==null? -300 : o.janela; ctx.fillStyle=noite? '#3a2a20' : '#9a7450'; rr(jx-62,-370,124,150,58); ctx.fill();
  ctx.save(); rr(jx-52,-360,104,132,50); ctx.clip(); ctx.fillStyle=vgrad(-360,-228,noite? [[0,'#141c44'],[1,'#3a3a70']] : [[0,'#7cc6ec'],[1,'#d8eef4']]); ctx.fillRect(jx-60,-370,120,150);
  if(noite){ ell(jx+22,-320,14,14,'#fff6d0'); ell(jx+28,-324,12,12,'#3a3a70'); for(let i=0;i<7;i++) ell(jx-40+((i*37)%84),-350+((i*23)%100),1.4,1.4,'rgba(255,248,220,.9)'); } else { cloud(jx,-300,.4,'#ffffff','#e6eef4',.9); }
  ctx.restore(); ctx.strokeStyle=noite? '#3a2a20' : '#9a7450'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(jx,-360); ctx.lineTo(jx,-228); ctx.stroke();
  // prateleira com jarros e a porta
  ctx.fillStyle=noite? '#4a3424' : '#8a6040'; ctx.fillRect(80,-262,200,10); for(const [px,h,c] of [[110,40,'#c8784a'],[160,52,'#d88a58'],[210,34,'#b86a40'],[250,44,'#c8784a']]){ ctx.fillStyle=noite? mix(c,'#000000',.45) : c; rr(px-12,-262-h,24,h,8); ctx.fill(); }
  const dx=o.porta==null? 470 : o.porta; ctx.fillStyle=noite? '#3a2618' : '#7a5236'; rr(dx-60,-250,120,250,10); ctx.fill(); ctx.fillStyle=noite? '#4a3020' : '#8a6040'; rr(dx-50,-240,100,240,8); ctx.fill(); ell(dx+34,-120,5,5,'#e8c870');
  // chão e tapete
  ctx.fillStyle=vgrad(0,320,noite? [[0,'#6a5040'],[1,'#3a2c22']] : [[0,'#c8a878'],[1,'#987450']]); ctx.fillRect(-1800,0,3600,800);
  ell(0,60,360,46,noite? '#6a2e2e' : '#c0584a'); ell(0,60,320,36,noite? '#7a3a34' : '#d8705a');
  if(noite){ const lx=o.lamp==null? -470 : o.lamp; ctx.fillStyle='#4a3424'; rr(lx-30,-70,60,70,6); ctx.fill(); ctx.fillStyle='#b86a40'; ell(lx,-76,22,9,'#b86a40'); ell(lx+20,-80,8,4,'#a85a34');
    const fl=1+.08*Math.sin(G*9)+.05*Math.sin(G*13); shade(lx+24,-92*fl+4,5,11*fl,'#fff2a0','#ff9a3a'); glow(lx+24,-90,320,'#ffc070',.42); } }
// luz quentinha da lamparina por cima da cena de noite
function noiteLuz(lx,a){ ctx.save(); ctx.fillStyle='rgba(24,20,56,'+(.12*(a==null?1:a))+')'; ctx.fillRect(-1800,-1000,3600,1800); ctx.globalCompositeOperation='lighter'; glow(lx+24,-90,260,'#ff9a40',.14); ctx.restore(); }
function exclam(x,y,a){ if(a<=0) return; ctx.save(); ctx.globalAlpha=a; ctx.font='800 34px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.lineWidth=5; ctx.strokeStyle='rgba(255,253,246,.9)'; ctx.fillStyle='#e8584a'; ctx.strokeText('!',x,y+Math.sin(G*6)*2); ctx.fillText('!',x,y+Math.sin(G*6)*2); ctx.restore(); }
const mulheres=(x,y,o)=>{ o=o||{}; const p=o.pose||'stand'; person('mtiago',x-118,y+4,{pose:p,dir:o.dir||1,ph:2,jar:o.jar,smile:o.smile,sad:o.sad,uau:o.uau,up:o.up}); person('joana',x-60,y+10,{pose:p,dir:o.dir||1,ph:1,jar:o.jar,smile:o.smile,sad:o.sad,uau:o.uau,up:o.up}); person('madalena',x,y,{pose:o.pmm||p,dir:o.dir||1,jar:o.jar,smile:o.smile,sad:o.sadmm!=null? o.sadmm : o.sad,uau:o.uau,up:o.up}); };

// abertura: o jardim de Jerusalém ainda de noite, a pedra fechando o túmulo
SC.jardim_longe = t=>{ LIGHT.dx=1; LIGHT.rim='#cfd8ff'; LIGHT.rimA=.35; const ep=W<700; setCam([ep? 60 : 0,-190,zc(1.0,ep? 330 : 480)],[ep? 60 : 0,-190,zc(1.0,ep? 330 : 480)],0);
  fundoJardim(.28,{cidade:-560,sol:false});
  layer(1,()=>{ chaoJardim(.3); oliva(-420,0,1.2,.3); cipreste(-300,0,1,.3); tumulo(150,0,.9,0,.32); oliva(500,8,1.1,.3); }); };
// v01: ao entardecer, a cruz bem de longe e o túmulo no jardim com a pedra fechada
SC.tarde = t=>{ LIGHT.dx=-1; LIGHT.rim='#ffd0a0'; LIGHT.rimA=.6; const ep=W<700; setCam([ep? -150 : -120,-180,zc(1.0,ep? 260 : 420)],[ep? 140 : 80,-170,zc(1.12,ep? 240 : 380)],t/10);
  fundoJardim(.8,{tarde:true,cruz:-340});
  layer(1,()=>{ ground('#b8a46a','#8a7a48'); canteiro(-900,-300,-6,.8,1); oliva(-260,0,1.1,.8); tumulo(190,0,.85,0,.82); cipreste(470,0,1,.8); canteiro(-500,700,120,.8,2); }); };
// v02: domingo bem cedinho, o sol nascendo; as mulheres levam os perfumes
SC.caminho = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd6b0'; LIGHT.rimA=.55; const ep=W<700, k=lerp(.22,.78,ss(0,8,t)), mx=lerp(-380,40,ss(0,8.5,t));
  cam.z=zc(1.3,ep? 200 : 330); cam.x=mx-(ep? 40 : 20); cam.y=camY(cam.z);
  fundoJardim(k,{solX:mx+340,cidade:mx-700});
  layer(1,()=>{ chaoJardim(k); oliva(-560,0,1.1,k); cipreste(-150,-2,1,k); oliva(260,0,1.1,k); oliva(620,4,1.2,k);
    mulheres(mx+40,14,{pose:'walk',jar:true}); }); };
// v03: Maria Madalena preocupada com a pedra pesada (elas ainda não chegaram)
SC.preocupadas = t=>{ LIGHT.dx=1; LIGHT.rim='#ffe0b0'; LIGHT.rimA=.6; const ep=W<700; cam.x=lerp(cam.x,ep? -50 : -40,.05); cam.z=lerp(cam.z,zc(1.6,ep? 170 : 230),.05); cam.y=lerp(cam.y,camY(cam.z,-10),.05);
  fundoJardim(.8,{solX:260});
  layer(1,()=>{ chaoJardim(.8); oliva(-330,0,1.1,.8); oliva(230,4,1.15,.8);
    mulheres(0,10,{pose:'stand',pmm: TALK==='madalena'? 'open' : 'stand',jar:true,sad:true}); balaoPedra(36,-200,ss(.6,1.6,t)); }); };
// v04: a pedra já estava rolada... e o túmulo estava vazio (com os panos dobrados)
SC.pedra_rolada = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, chega=ss(0,3.4,t), entra=ss(3.8,6,t), tx=80+TOX*.9;
  const z0=zc(1.05,ep? 250 : 420), z1=zc(2.3,ep? 80 : 120); cam.x=lerp(ep? -40 : -60,tx,entra); cam.z=lerp(z0,z1,entra); cam.y=lerp(camY(z0),-80,entra);
  fundoJardim(.9,{solX:-260});
  layer(1,()=>{ chaoJardim(.9); oliva(-500,0,1.1,.9); tumulo(80,0,.9,1,.92,{luz:.25*entra,panos:entra}); cipreste(420,0,1,.9);
    const mx=lerp(-400,-110,chega); mulheres(mx,14,{pose: chega<1? 'walk' : 'stand',jar:true,uau:chega>=1}); if(chega>=1) exclam(mx+4,-120,ss(3.4,3.8,t)*(1-entra)); }); };
// v05 e v06: dois anjos com roupas que brilhavam como luz; as mulheres se curvam
SC.anjos = t=>{ LIGHT.dx=1; LIGHT.rim='#fff8d8'; LIGHT.rimA=.8; const ep=W<700, k=ss(.2,1.8,P.idx>0 && SCRIPT[P.idx].talk==='anjo'? 9 : t);
  cam.x=lerp(cam.x,ep? -20 : -10,.05); cam.z=lerp(cam.z,zc(1.25,ep? 200 : 330),.05); cam.y=lerp(cam.y,camY(cam.z,24),.05);
  fundoJardim(.95,{solX:-300});
  layer(1,()=>{ chaoJardim(.95,{flores:false}); canteiro(-700,700,130,.95,2); tumulo(40,0,1,1,.95,{luz:.5+.5*k,panos:1}); godRays(40+TOX,-300,520,.22*k,G,'#fff4c8');
    const fala=TALK==='anjo'; anjoLuz(-150,-30+Math.sin(G*1.3)*6,.95,1,k,fala? 'open' : 'stand'); anjoLuz(110,-36+Math.sin(G*1.3+1)*6,.95,-1,k,fala? 'open' : 'stand');
    person('mtiago',-150,40,{pose:'kneel',dir:1,ph:2,up:fala}); person('joana',-75,46,{pose:'kneel',dir:1,ph:1,up:fala}); person('madalena',0,42,{pose:'kneel',dir:1,up:fala}); }); };
// v07: as mulheres correm para contar tudo aos discípulos
SC.correm = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.65; const ep=W<700, mx=lerp(260,-300,ss(0,7,t));
  cam.z=zc(1.3,ep? 200 : 330); cam.x=mx-(ep? 50 : 30); cam.y=camY(cam.z);
  fundoJardim(1,{solX:200,cidade:-620});
  layer(1,()=>{ chaoJardim(1); tumulo(560,0,.7,1,1,{luz:.3}); oliva(120,0,1.1,1); oliva(-560,4,1.1,1); cipreste(-860,0,1,1);
    mulheres(mx+120,14,{pose:'run',dir:-1,smile:true}); coracoes(mx+60,-150,3,40); brilhos(mx+60,-90,120,4); }); };
// v08: Maria Madalena conta aos discípulos: Jesus está vivo!
const DISC=[['pedro',150,0],['joao',225,26],['andre',300,6],['tome',375,30],['tiago',440,10]];
SC.conta = t=>{ LIGHT.dx=-1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.55; const ep=W<700; cam.x=lerp(cam.x,ep? 70 : 150,.05); cam.z=lerp(cam.z,zc(1.45,ep? 250 : 330),.05); cam.y=lerp(cam.y,camY(cam.z,10),.05);
  layer(1,()=>{ sala(false,{janela:-120,porta:620}); const fala=TALK==='madalena', q=ep? .55 : 1;
    DISC.forEach(([id,x,y],i)=>person(id,(x+20-150)*q+(ep? 110 : 150),y*.6,{pose:'sit',dir:-1,ph:i,uau:t>1.2})); person('mtiago',ep? -110 : -150,0,{pose:'open',dir:1,ph:2,smile:true}); person('joana',ep? -60 : -90,8,{pose:'open',dir:1,ph:1,smile:true});
    person('madalena',-10,4,{pose: fala? 'armsup' : 'open',dir:1,smile:!fala}); if(t>1) coracoes(-40,-150,3); if(t>1.4) exclam(ep? 160 : 240,-90,ss(1.4,1.8,t)); }); };
// v09: Pedro corre até o túmulo e vê só os panos de linho dobrados
SC.pedro = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6; const ep=W<700, chega=ss(0,3.4,t), olha=ss(3.8,6,t), tx=120+TOX*.9;
  const z0=zc(1.05,ep? 250 : 420), z1=zc(2.0,ep? 110 : 160); cam.x=lerp(lerp(-260,ep? 20 : -20,chega),tx-30,olha); cam.z=lerp(z0,z1,olha); cam.y=lerp(camY(z0),camY(z1,10),olha);
  fundoJardim(1,{solX:-200});
  layer(1,()=>{ chaoJardim(1); oliva(-560,0,1.1,1); cipreste(-330,0,1,1); tumulo(120,0,.9,1,1,{luz:.3+.3*olha,panos:.4+.6*olha}); oliva(480,4,1.1,1);
    const px=lerp(-480,tx-120,chega); person('pedro',px,12,{pose: chega<1? 'run' : 'open',dir:1,uau:chega>=1}); if(olha>.3) brilhos(tx+10,-40,60,4); exclam(px+4,-130,ss(3.4,3.9,t)); }); };
// v10: de noite, os amigos juntos... e Jesus aparece no meio deles!
const RODA=[['tome',-250,6,1],['andre',-180,30,1],['pedro',-110,50,1],['joao',110,50,-1],['tiago',180,30,-1],['madalena',250,6,-1]];
function roda(t,o){ o=o||{}; RODA.forEach(([id,x,y,d],i)=>person(id,x,y*.5+6,{pose:o.pose||'sit',dir:d,ph:i,uau:o.uau,smile:o.smile})); }
SC.noite = t=>{ LIGHT.dx=1; LIGHT.rim='#ffd8a0'; LIGHT.rimA=.5; const ep=W<700, ap=ss(1.6,3.4,t); setCam([0,0,zc(1.25,ep? 290 : 380)],[0,0,zc(1.4,ep? 280 : 320)],t/8); cam.y=camY(cam.z,10);
  layer(1,()=>{ sala(true,{janela:-300,lamp:-470,porta:470}); noiteLuz(-470,1-ap*.7);
    if(ap>0){ ctx.save(); ctx.globalAlpha=ap; glow(0,-90,330,'#fff4c8',.7); godRays(0,-520,500,.18,G,'#fff4c8'); person('jesus',0,-14,{pose:'open',dir:1}); ctx.restore(); brilhos(0,-90,120,5); }
    roda(t,{uau:ap>.4}); }); };
// v11: "Paz seja com vocês!" (a luz suave nas mãos, sem machucados)
SC.paz = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.7; const ep=W<700; cam.x=lerp(cam.x,0,.05); cam.z=lerp(cam.z,zc(1.75,ep? 180 : 250),.05); cam.y=lerp(cam.y,camY(cam.z,0),.05);
  layer(1,()=>{ sala(true,{janela:-300,lamp:-470,porta:470}); noiteLuz(-470,.3); glow(0,-90,300,'#fff4c8',.6);
    person('jesus',0,-14,{pose:'open',dir:1}); const hg=.75+.2*Math.sin(G*2.4); for(const hx of [-34,34]){ glow(hx,-14-62,34,'#fffbe0',hg); brilho4(hx,-14-62-14,5,hg); } brilhos(0,-100,90,3);
    roda(t,{uau:true}); }); };
// v12: os discípulos ficaram cheios de alegria!
SC.alegria = t=>{ LIGHT.dx=1; LIGHT.rim='#fff4c8'; LIGHT.rimA=.7; const ep=W<700; cam.x=lerp(cam.x,0,.05); cam.z=lerp(cam.z,zc(1.35,ep? 290 : 340),.05); cam.y=lerp(cam.y,camY(cam.z,6),.05);
  layer(1,()=>{ sala(true,{janela:-300,lamp:-470,porta:470}); noiteLuz(-470,.25); glow(0,-90,360,'#fff4c8',.6);
    person('jesus',0,-14,{pose:'open',dir:1}); RODA.forEach(([id,x,y,d],i)=>person(id,x*1.05,y*.5+6,{pose:'armsup',dir:d,ph:i,smile:true})); coracoes(-160,-160,3); coracoes(160,-160,3); brilhos(0,-120,260,7); }); };
// resumo: o jardim de manhã, o túmulo vazio, e Jesus com os amigos
SC.festa = t=>{ LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.7; const ep=W<700; setCam([0,0,zc(1.15,ep? 300 : 440)],[0,0,zc(1.3,ep? 280 : 380)],t/9); cam.y=camY(cam.z);
  fundoJardim(1,{solX:-240});
  layer(1,()=>{ chaoJardim(1); oliva(-560,0,1.1,1); tumulo(380,0,.75,1,1,{luz:.4,panos:1}); godRays(-240,-500,700,.12,G,'#fff0c0');
    person('jesus',0,0,{pose:'open',dir:1}); person('madalena',-90,10,{pose:'armsup',dir:1,smile:true}); person('pedro',90,10,{pose:'armsup',dir:-1,smile:true,ph:1}); person('joana',-165,16,{pose:'open',dir:1,smile:true,ph:2}); person('joao',165,16,{pose:'open',dir:-1,smile:true,ph:3});
    coracoes(0,-190,5); brilhos(0,-120,200,6); }); };
//@@ROTEIRO
const CH=[ 'Um domingo bem cedinho', 'A pedra rolou!', 'Corram e contem!', 'Paz para vocês' ];
const N=(t)=>({who:'Narrador',text:t}), MM=t=>({who:'Maria Madalena',text:t,talk:'madalena'}), ANJ=t=>({who:'Anjos',text:t,talk:'anjo'}), JES=t=>({who:'Jesus',text:t,talk:'jesus'});
const SCRIPT=[
  {intro:true, sc:'abertura', who:'', text:'', dur:6.6},
  {card:0},
  {sc:'tarde', ...N('Jesus amava muito as pessoas. Ele morreu na cruz por amor a nós, e foi colocado num túmulo, dentro de uma rocha, com uma pedra bem grande na porta. (Lucas 23:53)')},
  {sc:'caminho', ...N('No domingo, bem cedinho, quando o sol estava nascendo, algumas mulheres foram até o túmulo levando perfumes. (Lucas 24:1)')},
  {sc:'preocupadas', ...MM('Quem vai tirar aquela pedra tão pesada para nós? (Marcos 16:3)')},
  {card:1},
  {sc:'pedra_rolada', ...N('Mas, quando chegaram, a pedra já estava rolada para o lado! Elas entraram… e o túmulo estava vazio. (Lucas 24:2-3)')},
  {sc:'anjos', ...N('De repente, apareceram dois anjos com roupas que brilhavam como luz. (Lucas 24:4)')},
  {sc:'anjos', ...ANJ('Por que vocês procuram entre os mortos quem está vivo? Ele não está aqui. Ele ressuscitou! (Lucas 24:5-6)')},
  {card:2},
  {sc:'correm', ...N('As mulheres lembraram das palavras de Jesus, e correram para contar tudo aos discípulos. (Lucas 24:8-9)')},
  {sc:'conta', ...MM('Jesus está vivo! O túmulo está vazio!')},
  {sc:'pedro', ...N('Pedro levantou e correu até o túmulo. Viu só os panos de linho dobrados ali, e voltou admirado. (Lucas 24:12)')},
  {card:3},
  {sc:'noite', ...N('Naquela noite, os amigos de Jesus estavam juntos. E, de repente, Jesus apareceu no meio deles! (Lucas 24:36)')},
  {sc:'paz', ...JES('Paz seja com vocês! Olhem as minhas mãos e os meus pés. Sou eu mesmo! (Lucas 24:36-39)')},
  {sc:'alegria', ...N('Os discípulos ficaram cheios de alegria! (Lucas 24:41)')},
  {summary:true, sc:'festa', ...N('Hoje aprendemos: Jesus venceu a morte. Ele está vivo, e o amor dele é para sempre!')},
];
//@@MOOD
const MOOD={ abertura:[[57,60,64,69],[53,57,60,65],[55,59,62,67],[60,64,67,72]], jardim_longe:[[57,60,64],[53,57,60],[55,59,62],[60,64,67]], tarde:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],
  caminho:[[57,60,64],[60,64,67],[65,69,72],[67,71,74]], preocupadas:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]], pedra_rolada:[[60,64,67],[65,69,72],[67,71,74],[72,76,79]],
  anjos:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], correm:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], conta:[[62,66,69,74],[67,71,74,79],[64,67,71,76],[62,66,69,74]],
  pedro:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]], noite:[[57,60,64],[53,57,60],[60,64,67,72],[65,69,72,77]], paz:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[64,67,71,76]],
  alegria:[[60,64,67,72],[65,69,72,76],[67,71,74,79],[72,76,79,84]], festa:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[72,76,79,84]], obra:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]] };
//@@GAME
/* ================= JOGO DE RECOMPENSA: Jesus vive! (3 fases, cada uma de um jeito) =================
   Fase 1 · O caminho do jardim: ainda está escurinho. Arraste o sol para cima (o céu clareia) e toque nas flores, que se abrem para as mulheres passarem. (arrastar e tocar)
   Fase 2 · A pedra rolou: deslize o dedo para o lado várias vezes; a pedra rola um pouquinho a cada vez, até mostrar o túmulo vazio com os dois anjos. (deslizar)
   Fase 3 · Corram e contem!: leve Maria Madalena por um labirinto simples até as 3 casas; em cada uma a porta abre e alguém pula de alegria. (caminho)
   Ninguém perde: errar só faz repetir. Tudo em coordenadas da tela (W x H virtuais); se a tela girar, reencaixa. */
let MODE='film';
const GS={};
const NPH=[
  { name:'Fase 1 · O caminho do jardim', voice:['r1','Agora é a sua vez! Fase um: ainda está escurinho. Arraste o sol para cima, e toque nas flores para elas se abrirem!'] },
  { name:'Fase 2 · A pedra rolou', voice:['r2','Fase dois: a pedra está na frente do túmulo. Deslize o dedo para o lado, várias vezes, para a pedra rolar!'] },
  { name:'Fase 3 · Corram e contem!', voice:['r3','Fase três: leve Maria Madalena pelo caminho até cada casa, para contar a notícia!'] },
];
// quem abre a porta em cada casa da fase 3 (falas com a voz de cada personagem)
const VIVO=[['r13','Jesus está vivo!','Pedro','pedro'],['r14','Jesus está vivo! Que alegria!','Discípulos','tome'],['r15','Jesus está vivo! Vamos contar para todo mundo!','João','joao']];
const RT=()=>Math.max(44,27*720/innerHeight); // raio do toque: pelo menos ~54px de verdade
const X0=()=>(W-VWV())/2;
const NFL=5, NPU=5; // flores da fase 1, empurrões da pedra na fase 2
function gameReset(){ GS.badBy=[0,0,0]; loadPhase(1); }
function loadPhase(n){ Object.assign(GS,{ phase:n, banner:2.8, finished:false, finT:0, ended:false, lw:W, lh:innerHeight, cool:GS.cool||0, fimFala:3.2, idleT:0,
    k:0, kv:0, sunUp:false, drag:null, fl:[], nfl:0, wp:0, push:0, pv:0, sw:null, anjosT:0, me:{e:0,t:0}, tg:null, casa:[0,0,0], ncasa:0, mdir:1 });
  if(n===1) GS.fl=Array.from({length:NFL},(_,i)=>({i,ok:false,a:0}));
  $('gAn').textContent=NPH[n-1].name.split(' · ')[0]; hud(); gsay(NPH[n-1].voice[0],NPH[n-1].voice[1],true); }
function hud(){ const g=GS, n=g.phase; $('gGol').textContent = n===1? ((g.sunUp? '☀️ ' : '🌙 ')+'🌸 '+g.nfl+' / '+NFL) : (n===2? ('🪨 '+Math.min(g.push,NPU)+' / '+NPU) : ('🏠 '+g.ncasa+' / 3')); }
let gsubT=0;
function gsay(key,text,force,who){ if(!force && GS.cool>0) return; GS.cool=5; speak({rec:key,text}); whoEl.textContent=who||'Narradora'; txtEl.textContent=text; subEl.classList.add('on'); gsubT=Math.max(2.2,(REC_DUR[key]||2)+.6); }
function startGame(){ MODE='game'; document.body.classList.add('game'); stopVoice(); P.playing=false; TALK=null;
  ['summary','gwin','cover'].forEach(id=>$(id).hidden=true); $('ctrl').hidden=true; $('top').hidden=true; $('chapter').classList.remove('on'); $('ghud').hidden=false;
  if(!AC) audioInit(); if(AC) AC.resume(); gameReset(); }
function leaveGame(){ MODE='film'; document.body.classList.remove('game'); stopVoice(); $('ghud').hidden=true; $('gwin').hidden=true; subEl.classList.remove('on'); $('ctrl').hidden=false; $('top').hidden=false; }
function toWorld(e){ const dpr=cv.width/innerWidth, offX=(cv.width-W*K)/2; const lx=(e.clientX*dpr-offX)/K, ly=e.clientY*dpr/K; return { sx:lx, sy:ly }; }
// céu e chão desenhados na tela (fases 1 e 2)
function ceuTela(k,hy){ const a=ss(0,.55,k), b=ss(.5,1,k); ctx.fillStyle=vgrad(0,hy,[[0,mx(mix('#18204a','#6a5a9a',a),'#7cc6ec',b)],[.65,mx(mix('#2e3268','#f2a0a0',a),'#cfeaf4',b)],[1,mx(mix('#4a4478','#ffd2a0',a),'#fbe7c4',b)]]); ctx.fillRect(0,0,W,hy+4);
  const sa=1-ss(.15,.55,k); if(sa>0) for(let i=0;i<60;i++){ const x=((i*137.5)%1)*0+((i*197.3)%W), y=((i*71.3)%(hy*.8)); ell(x,y,1.1+(i%3)*.5,1.1+(i%3)*.5,'rgba(255,248,220,'+(sa*(.4+.6*Math.abs(Math.sin(G*1.3+i))))+')'); }
  for(let i=0;i<3;i++) cloud(((i*W*.4+G*10)%(W+300))-150,hy*(.2+(i%2)*.14),.7,tn('#ffffff',k+.2),tn('#e6eef4',k+.2),.75); }
function morrosTela(k,hy,sc){ ctx.fillStyle=tn('#c0c890',k); ctx.beginPath(); ctx.moveTo(0,hy+10); for(let x=0;x<=W+30;x+=30) ctx.lineTo(x,hy-34*sc-Math.sin(x*.005+1)*26*sc); ctx.lineTo(W,hy+10); ctx.closePath(); ctx.fill();
  const n=Math.ceil(W/(220*sc)); for(let i=0;i<=n;i++){ const x=(i+.4)*220*sc; ctx.save(); ctx.translate(x,hy+4); ctx.scale(sc*.7,sc*.7); i%3===1? cipreste(0,0,1,k) : oliva(0,0,1,k); ctx.restore(); }
  ctx.fillStyle=vgrad(hy,H,[[0,tn('#b8c47a',k)],[1,tn('#8a9850',k)]]); ctx.fillRect(0,hy,W,H-hy); }
/* ----- fase 1: o sol e as flores do caminho ----- */
function L1(){ const ep=W<700, vw=VWV(), x0=X0();
  if(!ep){ const hy=H*.56; return { ep, hy, sx:x0+vw*.13, sy0:hy-44, sy1:H*.17, R:Math.max(46,30*720/innerHeight), sc:1,
      path:[[x0+vw*.26,H*.93],[x0+vw*.42,H*.76],[x0+vw*.6,H*.86],[x0+vw*.78,H*.7],[x0+vw*.95,H*.66]], fs:1.9 }; }
  const hy=H*.46; return { ep, hy, sx:x0+vw*.22, sy0:hy-48, sy1:H*.13, R:Math.max(46,30*720/innerHeight), sc:.8,
    path:[[x0+vw*.2,H*.88],[x0+vw*.8,H*.8],[x0+vw*.2,H*.69],[x0+vw*.82,H*.6],[x0+vw*.55,H*.52]], fs:1.1 }; }
// ponto do caminho numa fração f (0..1)
function noCaminho(L,f){ const p=L.path; let tot=0; const ls=[]; for(let i=1;i<p.length;i++){ const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); ls.push(l); tot+=l; }
  let d=clamp(f,0,1)*tot; for(let i=0;i<ls.length;i++){ if(d<=ls[i]||i===ls.length-1){ const k=clamp(d/ls[i],0,1); return [lerp(p[i][0],p[i+1][0],k),lerp(p[i][1],p[i+1][1],k),p[i+1][0]>=p[i][0]? 1 : -1]; } d-=ls[i]; } }
function florPos(L,i){ const [x,y]=noCaminho(L,.14+i*.19), lado=i%2? 1 : -1; return [x+lado*10,y+(L.ep? -30 : -34)]; }
function solPos(L){ return [L.sx, lerp(L.sy0,L.sy1,GS.kv)]; }
/* ----- fase 2: o túmulo grande ----- */
function L2(){ const ep=W<700, vw=VWV(); if(!ep){ const s=Math.min(H*.6/330, vw/760); return { ep, cx:W/2+30*s, gy:H*.84, s, hy:H*.6 }; }
  const s=Math.min(vw/600, H*.4/330); return { ep, cx:W/2+40*s, gy:H*.7, s, hy:H*.5 }; }
function pedraPos(L){ const dx=lerp(0,200,GS.pv/NPU); return [L.cx+(TOX+dx)*L.s, L.gy-(96-3)*L.s]; }
/* ----- fase 3: o labirinto da cidade (ruas = linhas entre os pontos) ----- */
const N3=[[.06,.86],[.06,.46],[.30,.46],[.30,.13],[.30,.86],[.56,.46],[.56,.86],[.82,.86],[.56,.13],[.94,.13],[.94,.5],[.06,.13]];
const E3=[[0,1],[1,2],[2,3],[2,4],[2,5],[5,6],[6,7],[5,8],[8,9],[9,10],[1,11]];
const CASAS=[3,7,10], ENFEITE=[[4,'poco'],[11,'arvore']];
function L3(){ const ep=W<700, vw=VWV(), x0=X0(); const r= ep? { x:x0+vw*.12, y:H*.22, w:vw*.76, h:H*.57 } : { x:x0+vw*.07, y:H*.24, w:vw*.86, h:H*.6 };
  const pts=N3.map(([a,b])=> ep? [r.x+b*r.w, r.y+(1-a)*r.h] : [r.x+a*r.w, r.y+b*r.h]);
  const sw= ep? Math.min(vw*.09,42) : Math.min(H*.075,46); const n=pts.length, D=[], NX=[];
  for(let i=0;i<n;i++){ D.push(Array(n).fill(1e9)); NX.push(Array(n).fill(-1)); D[i][i]=0; NX[i][i]=i; }
  for(const [a,b] of E3){ const l=Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]); D[a][b]=D[b][a]=l; NX[a][b]=b; NX[b][a]=a; }
  for(let m=0;m<n;m++) for(let i=0;i<n;i++) for(let j=0;j<n;j++) if(D[i][m]+D[m][j]<D[i][j]){ D[i][j]=D[i][m]+D[m][j]; NX[i][j]=NX[i][m]; }
  return { ep, pts, sw, D, NX, ms: ep? .58 : .74 }; }
const elen=(L,e)=>{ const [a,b]=E3[e]; return Math.hypot(L.pts[a][0]-L.pts[b][0],L.pts[a][1]-L.pts[b][1]); };
function mePos(L,me){ const [a,b]=E3[me.e]; return [lerp(L.pts[a][0],L.pts[b][0],me.t),lerp(L.pts[a][1],L.pts[b][1],me.t)]; }
function maisPerto(L,x,y){ let best=null; E3.forEach(([a,b],e)=>{ const [ax,ay]=L.pts[a],[bx,by]=L.pts[b], dx=bx-ax, dy=by-ay, l2=dx*dx+dy*dy; const t=clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1); const px=ax+dx*t, py=ay+dy*t, d=Math.hypot(x-px,y-py); if(!best||d<best.d) best={e,t,d}; }); return best; }
function andar(L,dt){ const g=GS; if(!g.tg) return; let rem=dt*Math.max(240,L.sw*7); const x0=mePos(L,g.me)[0];
  for(let it=0; it<10 && rem>0; it++){ const me=g.me, tg=g.tg, [a,b]=E3[me.e], len=elen(L,me.e);
    if(me.e===tg.e){ const d=(tg.t-me.t)*len, st=Math.sign(d)*Math.min(Math.abs(d),rem); me.t+=st/len; rem-=Math.abs(st); break; }
    const [c,d]=E3[tg.e], lt=elen(L,tg.e); let best=null;
    for(const [nn,dn] of [[a,me.t*len],[b,(1-me.t)*len]]) for(const [mm,dm] of [[c,tg.t*lt],[d,(1-tg.t)*lt]]){ const tot=dn+L.D[nn][mm]+dm; if(!best||tot<best.tot-.01||(Math.abs(tot-best.tot)<=.01 && dn>best.dn)) best={tot,nn,mm,dn}; } // empate: segue em frente
    const paraB=best.nn===b, dn=paraB? (1-me.t)*len : me.t*len;
    if(rem<dn){ me.t+=(paraB? 1 : -1)*rem/len; rem=0; break; }
    rem-=dn; const no=best.nn; let ne;
    if(no===best.mm) ne=tg.e; else { const nx=L.NX[no][best.mm]; ne=E3.findIndex(([p,q])=>(p===no&&q===nx)||(q===no&&p===nx)); }
    me.e=ne; me.t=E3[ne][0]===no? 0 : 1; }
  const x1=mePos(L,g.me)[0]; if(Math.abs(x1-x0)>.3) g.mdir=x1>x0? 1 : -1; }
function alvosJogo(){ const g=GS; // (para os testes) onde tocar/arrastar agora, em coordenadas da tela virtual
  if(g.phase===1){ const L=L1(); if(!g.sunUp){ const [x,y]=solPos(L); return { drag:[[[x,y],[x,L.sy1-30]]], r:L.R }; } return { tap: g.fl.filter(f=>!f.ok).map(f=>florPos(L,f.i)), r:RT() }; }
  if(g.phase===2){ const L=L2(); if(g.push>=NPU) return { tap:[], r:RT() }; const [x,y]=pedraPos(L), d=Math.max(150,180*L.s), dir=x+d<X0()+VWV()-16? 1 : -1; return { drag:[[[x,y],[x+dir*d,y]]], r:96*L.s }; }
  const L=L3(), k=CASAS.findIndex((n,i)=>!g.casa[i]); if(k<0) return { tap:[], r:RT() }; const [mx,my]=mePos(L,g.me); return { drag:[[[mx,my-20],L.pts[CASAS[k]]]], r:Math.max(RT(),L.sw) }; }

function gameTap(e){ if(AC) AC.resume(); const w=toWorld(e), g=GS; if(g.banner>1.6||g.finished) return; g.idleT=0;
  if(g.phase===1){ const L=L1(); const [sx,sy]=solPos(L);
    if(!g.sunUp && Math.hypot(w.sx-sx,w.sy-sy)<L.R*1.6){ g.drag={sol:true, oy:sy-w.sy}; pluck(72,.04); return; }
    let best=-1, bd=RT()*1.15; g.fl.forEach((f,i)=>{ if(f.ok) return; const [x,y]=florPos(L,i); const d=Math.hypot(w.sx-x,w.sy-y); if(d<bd){ bd=d; best=i; } });
    if(best<0){ if(!g.sunUp && w.sx<sx+L.R*3){ g.drag={sol:true, oy:sy-w.sy}; return; } pluck(60,.03); return; }
    const f=g.fl[best]; f.ok=true; g.nfl++; hud(); [72,76,79].forEach((m,i)=>pluck(m+(g.nfl%3)*2,.06,i*.08));
    if(g.nfl===1) gsay('r5','Que flor bonita! Ela se abriu!',true); else if(g.nfl===NFL-1) gsay('r6','Falta só uma flor!',true); confere1(); return; }
  if(g.phase===2){ if(g.push>=NPU) return; g.sw={x:w.sx}; pluck(64,.03); return; }
  const L=L3(); const m=maisPerto(L,w.sx,w.sy); if(m) { g.tg={e:m.e,t:m.t}; g.drag={rua:true}; } }
function confere1(){ const g=GS; if(g.sunUp && g.nfl>=NFL && !g.finished) finishPhase(); }
cv.addEventListener('pointermove',e=>{ if(MODE!=='game') return; const g=GS, w=toWorld(e);
  if(g.phase===1 && g.drag && g.drag.sol){ const L=L1(), y=clamp(w.sy+g.drag.oy,L.sy1,L.sy0); g.k=Math.max(g.k,(L.sy0-y)/(L.sy0-L.sy1)); return; }
  if(g.phase===2 && g.sw && g.push<NPU){ const dx=w.sx-g.sw.x; if(Math.abs(dx)>Math.max(46,34*720/innerHeight)){ g.sw.x=w.sx; empurra(); } return; }
  if(g.phase===3 && g.drag && g.drag.rua){ const L=L3(); const m=maisPerto(L,w.sx,w.sy); if(m) g.tg={e:m.e,t:m.t}; } });
function empurra(){ const g=GS; g.push++; hud(); pluck(48+g.push*2,.07); pluck(55+g.push*2,.05,.08);
  if(g.push===1) gsay('r7','Isso! A pedra está rolando!',true); else if(g.push===NPU-1) gsay('r8','Só mais um pouquinho!',true);
  if(g.push>=NPU){ g.anjosT=0; [72,76,79,84,88].forEach((m,i)=>pluck(m,.07,i*.1)); } }
const fimToque=()=>{ if(MODE!=='game') return; const g=GS; g.sw=null; const d=g.drag; g.drag=null;
  if(d && d.sol && g.phase===1 && !g.sunUp && g.k>.8) g.k=1; };
addEventListener('pointerup',fimToque); addEventListener('pointercancel',fimToque);
function finishPhase(){ const g=GS; g.finished=true; g.finT=0; [72,76,79,84].forEach((m,i)=>pluck(m,.08,i*.12));
  if(g.phase===1){ gsay('r11','O dia chegou! As mulheres foram até o túmulo.',true); g.fimFala=Math.max(3.2,(REC_DUR.r11||3)+.8); }
  else if(g.phase===2){ gsay('r12','O túmulo está vazio! Jesus ressuscitou!',true); g.fimFala=Math.max(3.4,(REC_DUR.r12||3)+1); }
  else gsay('r16','Todos ficaram sabendo: Jesus está vivo! Que notícia feliz!',true); }
function gameUpdate(dt){ const g=GS; if(g.lw!==W||g.lh!==innerHeight){ g.lw=W; g.lh=innerHeight; g.drag=null; g.sw=null; } /* a tela girou: reencaixa (tudo é recalculado da tela) */
  if(g.cool>0) g.cool-=dt; if(gsubT>0){ gsubT-=dt; if(gsubT<=0) subEl.classList.remove('on'); } if(g.banner>0) g.banner-=dt; g.idleT+=dt;
  if(g.finished){ g.finT+=dt; if(g.phase<3 && g.finT>g.fimFala){ loadPhase(g.phase+1); return; }
    if(g.phase===3 && g.finT>Math.max(5,(REC_DUR.r16||3.5)+1.6) && !g.ended){ g.ended=true; const per=g.badBy.map(b=>b<=.6?3:(b<=2?2:1)); const st=Math.round(per.reduce((a,b)=>a+b,0)/3);
      $('gStars').textContent='⭐'.repeat(st)+'☆'.repeat(3-st); $('gRes').textContent=NPH.map((P2,i)=>P2.name.split(' · ')[0]+': '+'⭐'.repeat(per[i])).join('  ·  '); $('gwin').hidden=false; try{ const k='bp_pascoa_estrelas'; localStorage.setItem(k, Math.max(+(localStorage.getItem(k)||0), st)); }catch(e){} if(window.bpAddCoins) setTimeout(()=>bpAddCoins(2*Math.round(st),'pelo jogo!'),900); } }
  if(g.phase===1){ g.kv=lerp(g.kv,g.k,.12); if(!g.sunUp && g.kv>.97){ g.sunUp=true; g.k=1; hud(); [72,76,79,84].forEach((m,i)=>pluck(m,.06,i*.1)); gsay('r4','O sol nasceu! Bom dia! Agora toque nas flores.',true); confere1(); }
    for(const f of g.fl) if(f.ok) f.a=Math.min(1,f.a+dt*1.6); g.wp=lerp(g.wp,g.nfl/NFL,.03);
    if(g.idleT>9 && !g.finished){ g.idleT=0; if(!g.sunUp) gsay('r10','Coloque o dedo no sol e arraste bem para cima!'); else gsay('r9','Toque nas flores fechadinhas do caminho!'); } }
  if(g.phase===2){ g.pv=lerp(g.pv,Math.min(g.push,NPU),.1); if(g.push>=NPU){ g.anjosT+=dt; if(g.anjosT>1.6 && !g.finished) finishPhase(); }
    if(g.idleT>8 && !g.finished && g.push<NPU){ g.idleT=0; gsay('r17','Deslize o dedo para o lado, assim, várias vezes!'); } }
  if(g.phase===3){ const L=L3(); andar(L,dt); const [mx,my]=mePos(L,g.me);
    CASAS.forEach((n,i)=>{ if(g.casa[i]){ g.casa[i]+=dt; return; } const [hx,hy]=L.pts[n]; if(Math.hypot(mx-hx,my-hy)<3){ g.casa[i]=.001; g.ncasa++; hud(); const v=VIVO[g.ncasa-1]; [76,79,84].forEach((m,j)=>pluck(m,.07,j*.1)); gsay(v[0],v[1],true,v[2]); if(g.ncasa>=3){ g.fimFala=0; g.p3T=0; } } });
    if(g.ncasa>=3 && !g.finished){ g.p3T=(g.p3T||0)+dt; if(g.p3T>Math.max(2.2,(REC_DUR[VIVO[2][0]]||2.5)+.4)) finishPhase(); }
    if(g.idleT>9 && !g.finished && g.ncasa<3){ g.idleT=0; gsay('r18','Arraste Maria Madalena pelo caminho, até a casa que está brilhando!'); } } }
function casinha(x,y,s,c,aberta,quem,kk){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); softShadow(0,2,60,.25);
  ctx.fillStyle=vgrad(-90,0,[[0,c],[1,mix(c,'#000000',.15)]]); ctx.fillRect(-46,-84,92,84); ctx.fillStyle=mix(c,'#000000',.25); ctx.fillRect(-52,-94,104,12); ctx.fillStyle=mix(c,'#ffffff',.15); ctx.fillRect(-52,-94,104,4);
  ctx.fillStyle='#4a3424'; rr(18,-64,20,18,4); ctx.fill();
  ctx.fillStyle='#3a2618'; ctx.beginPath(); ctx.moveTo(-20,0); ctx.lineTo(-20,-44); ctx.arc(0,-44,20,Math.PI,0); ctx.lineTo(20,0); ctx.closePath(); ctx.fill();
  if(aberta>0){ ctx.fillStyle='rgba(255,240,190,.9)'; ctx.beginPath(); ctx.moveTo(-20,0); ctx.lineTo(-20,-44); ctx.arc(0,-44,20,Math.PI,0); ctx.lineTo(20,0); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#8a6040'; ctx.beginPath(); ctx.moveTo(-20,0); ctx.lineTo(-20-14*ss(0,.5,aberta),-6); ctx.lineTo(-20-14*ss(0,.5,aberta),-70); ctx.lineTo(-20,-64); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle='#8a6040'; ctx.beginPath(); ctx.moveTo(-16,0); ctx.lineTo(-16,-44); ctx.arc(0,-44,16,Math.PI,0); ctx.lineTo(16,0); ctx.closePath(); ctx.fill(); ell(9,-24,2.4,2.4,'#e8c870'); }
  ctx.restore();
  if(aberta>0 && quem){ const pul=Math.abs(Math.sin(aberta*6))*Math.max(0,1-aberta/6); person(quem,x,y-pul*26*s,{pose:'armsup',dir:1,s:s*.62,smile:true}); if(aberta<4){ ctx.save(); ctx.globalAlpha=1-aberta/4; for(let i=0;i<3;i++) coracao(x+(i-1)*16*s,y-80*s-aberta*30*s,7*s,i%2?'#f07a8a':'#ff9fb0'); ctx.restore(); } } }
function gameDraw(){ const g=GS; LIGHT.dx=1; LIGHT.rim='#fff1c8'; LIGHT.rimA=.6;
  if(g.phase===1){ const L=L1(), k=g.kv; ceuTela(k,L.hy); const [sx,sy]=solPos(L);
    glow(sx,sy,260,'#ffd9a0',.25+.4*k); ell(sx,sy,L.R*.8,L.R*.8,mix('#ffb070','#fff4d0',k)); glow(sx,sy,L.R*1.4,'#fff4c8',.5);
    if(!g.sunUp){ ctx.save(); ctx.globalAlpha=.55+.35*Math.sin(G*4); ctx.strokeStyle='#fffdf6'; ctx.lineWidth=6; ctx.lineCap='round'; const ay=sy-L.R*1.3-Math.abs(Math.sin(G*3))*12; ctx.beginPath(); ctx.moveTo(sx,ay+30); ctx.lineTo(sx,ay-16); ctx.moveTo(sx-14,ay-2); ctx.lineTo(sx,ay-16); ctx.lineTo(sx+14,ay-2); ctx.stroke(); ctx.restore(); }
    morrosTela(k,L.hy,L.sc);
    ctx.save(); ctx.strokeStyle=tn('#e2cfa0',k); ctx.lineWidth=L.ep? 38 : 46; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath(); L.path.forEach(([x,y],i)=>i? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke(); ctx.restore();
    g.fl.forEach((f,i)=>{ const [x,y]=florPos(L,i); if(!f.ok && (g.sunUp||g.idleT>4)) glow(x,y-6,60,'#fff4b0',.2+.2*Math.sin(G*5+i)); ctx.save(); ctx.translate(x,y+30*L.fs); lirio(0,0,L.fs*1.7,Math.max(k,.55),ss(0,1,f.a),['#ffffff','#ffb0c8','#ffe08a','#d8b8f0','#ffffff'][i]); ctx.restore(); if(f.a>0 && f.a<1) brilhos(x,y-10,40,3); });
    const [wx,wy,wd]=noCaminho(L,g.wp*.92); ctx.save(); ctx.translate(wx,wy+6); const ms=L.ep? .5 : .78; ctx.scale(ms,ms); const and=Math.abs(g.wp-g.nfl/NFL)>.01; mulheres(wd>0? 60 : -60,0,{pose: and? 'walk' : 'stand',dir:wd,jar:true}); ctx.restore(); }
  else if(g.phase===2){ const L=L2(); ceuTela(.92,L.hy); morrosTela(.92,L.hy,L.ep? .8 : 1);
    const ab=g.pv/NPU, aa=ss(.2,1.4,g.anjosT); ctx.save(); ctx.translate(L.cx,L.gy); ctx.scale(L.s,L.s); tumulo(0,0,1,ab,.95,{luz:ss(.6,1,ab)*.5+aa*.5,panos:aa}); if(aa>0) godRays(TOX,-300,420,.22*aa,G,'#fff4c8');
    anjoLuz(TOX-150,-30+Math.sin(G*1.3)*6,.9,1,aa,'open'); anjoLuz(TOX+190,-36+Math.sin(G*1.3+1)*6,.9,-1,aa,'open'); ctx.restore();
    if(g.push<NPU && !g.sw){ const [px,py]=pedraPos(L); const hx=px+Math.sin(G*3)*60*L.s; ctx.save(); ctx.globalAlpha=.8; ctx.font='800 '+Math.round(Math.max(40,60*L.s))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText('👉',hx,py+20); ctx.restore(); } }
  else { const L=L3(); ctx.fillStyle=vgrad(0,H,[[0,'#cfe6a0'],[1,'#a8c878']]); ctx.fillRect(0,0,W,H);
    for(let i=0;i<14;i++){ const x=X0()+((i*0.137*7)%1)*VWV(), y=H*(.15+((i*.29)%.8)); ell(x,y,18,10,'rgba(90,140,60,.18)'); }
    ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='#c8b080'; ctx.lineWidth=L.sw+10; ctx.beginPath(); for(const [a,b] of E3){ ctx.moveTo(...L.pts[a]); ctx.lineTo(...L.pts[b]); } ctx.stroke();
    ctx.strokeStyle='#ecdcb4'; ctx.lineWidth=L.sw; ctx.beginPath(); for(const [a,b] of E3){ ctx.moveTo(...L.pts[a]); ctx.lineTo(...L.pts[b]); } ctx.stroke(); ctx.restore();
    // enfeites: o jardim (começo), o poço e a árvore
    const cs=L.ep? .56 : .8; { const [x,y]=L.pts[0]; ctx.save(); ctx.translate(x+(L.ep? -26 : 20)*cs,y+L.sw*.5); ctx.scale(cs*.26,cs*.26); tumulo(0,0,1,1,1,{luz:.4}); ctx.restore(); }
    for(const [n,tipo] of ENFEITE){ const [x,y]=L.pts[n]; if(tipo==='arvore') oliva(x,y+L.sw*.3,cs*1.1,1); else { ctx.save(); ctx.translate(x,y+L.sw*.3); ctx.scale(cs,cs); ctx.fillStyle='#b8a890'; ctx.fillRect(-30,-34,60,34); ell(0,-34,30,8,'#a89880'); ell(0,-34,22,5,'#3a4a5a'); ctx.restore(); } }
    CASAS.forEach((n,i)=>{ const [x,y]=L.pts[n], cor=['#ecd8b0','#f0c8a0','#d8e0b8'][i]; if(!g.casa[i]) glow(x,y-40*cs,90*cs+20,'#fff4b0',.25+.2*Math.sin(G*4+i)); casinha(x,y-L.sw*.15,cs,cor,g.casa[i],VIVO[i][3]); });
    const [mx,my]=mePos(L,g.me), anda=g.tg && Math.hypot(mx-mePos(L,g.tg)[0],my-mePos(L,g.tg)[1])>2; person('madalena',mx,my+L.sw*.25,{pose: anda? 'run' : (g.ncasa? 'armsup' : 'stand'),dir:g.mdir,s:L.ms,smile:true});
    if(g.ncasa>=3) brilhos(W/2,H*.5,VWV()*.4,8); }
  if(g.banner<=0 && !g.finished){ const msg = g.phase===1? (g.sunUp? '👆 Toque nas flores' : '👆 Arraste o sol para cima') : (g.phase===2? '👉 Deslize o dedo para o lado' : (g.drag? '' : '👆 Leve Maria até as casas'));
    if(msg){ const my= H*.965; ctx.save(); ctx.globalAlpha=.75+.25*Math.sin(G*4); ctx.font='800 '+Math.round(Math.max(20,14*720/innerHeight))+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.strokeStyle='rgba(30,40,60,.55)'; ctx.lineWidth=5; ctx.strokeText(msg,W/2,my); ctx.fillText(msg,W/2,my); ctx.restore(); } }
  if(g.banner>0){ const a=Math.min(1,g.banner*1.5); ctx.save(); ctx.globalAlpha=a; const bw2=Math.min(460,VWV()-40), by=deitado()? H*.56 : H*.3; ctx.fillStyle='rgba(255,253,246,.97)'; rr(W/2-bw2/2,by-36,bw2,64,32); ctx.fill();
    ctx.font='800 '+(bw2<400? 21 : 25)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#2B3A55'; ctx.fillText(NPH[g.phase-1].name,W/2,by+8); ctx.restore(); }
}
$('toGame').onclick=startGame; $('coverGame').onclick=()=>{ if(!AC) audioInit(); startGame(); };
$('gAgain').onclick=startGame; $('gFilm').onclick=()=>{ leaveGame(); seekChapter(0); };
try{ if(localStorage.getItem('bp_pascoa_visto')) $('coverGame').hidden=false; }catch(e){}
try{ if(location.hash==='#jogo') $('coverGame').hidden=false; }catch(e){}
window.__alvos=alvosJogo;
