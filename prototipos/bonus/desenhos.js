// Desenhos próprios (SVG, traço grosso) — a 3ª página de colorir de cada história.
// Tamanho: 800 x 975 (mesma proporção das cenas dos filmes). Tudo em preto e branco.
const W = 800, H = 975;
const S = 'fill="#fff" stroke="#000" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
const L = 'fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
const l5 = 'fill="none" stroke="#000" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"';
const P = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + 'Z';

// nuvem fofa: bolinhas sobre uma base
function nuvem(x, y, k = 1){
  return `<path ${S} d="M${x-90*k} ${y+30*k} a40 40 0 0 1 20 -66 a55 55 0 0 1 95 -22 a45 45 0 0 1 75 30 a35 35 0 0 1 -5 58 Z"/>`;
}
// estrela de n pontas
function estrela(cx, cy, R, r, n = 5, rot = -90){
  const pts = []; for(let i = 0; i < n*2; i++){ const a = (rot + i*180/n) * Math.PI/180, d = i % 2 ? r : R; pts.push([cx + d*Math.cos(a), cy + d*Math.sin(a)]); }
  return `<path ${S} d="${P(pts)}"/>`;
}
// sol com carinha
function sol(cx, cy, r){
  let s = ''; for(let i = 0; i < 12; i++){ const a = i*30*Math.PI/180; s += `<path ${L} d="M${cx+Math.cos(a)*(r+18)} ${cy+Math.sin(a)*(r+18)} L${cx+Math.cos(a)*(r+48)} ${cy+Math.sin(a)*(r+48)}"/>`; }
  return s + `<circle ${S} cx="${cx}" cy="${cy}" r="${r}"/>` + carinha(cx, cy, r*.9);
}
function carinha(cx, cy, r){
  return `<circle cx="${cx-r*.33}" cy="${cy-r*.12}" r="${r*.09}"/><circle cx="${cx+r*.33}" cy="${cy-r*.12}" r="${r*.09}"/>` +
    `<path ${L} d="M${cx-r*.35} ${cy+r*.22} Q${cx} ${cy+r*.55} ${cx+r*.35} ${cy+r*.22}"/>`;
}
// peixe simples virado para a direita
function peixe(cx, cy, k = 1, sorriso = true){
  const w = 120*k, h = 62*k;
  return `<path ${S} d="M${cx-w*.85} ${cy} L${cx-w*1.35} ${cy-h*.75} Q${cx-w*1.2} ${cy} ${cx-w*1.35} ${cy+h*.75} Z"/>` +
    `<ellipse ${S} cx="${cx}" cy="${cy}" rx="${w}" ry="${h}"/>` +
    `<path ${l5} d="M${cx-w*.25} ${cy-h*.85} Q${cx-w*.05} ${cy} ${cx-w*.25} ${cy+h*.85}"/>` +
    `<circle ${S} cx="${cx+w*.5}" cy="${cy-h*.2}" r="${h*.22}"/><circle cx="${cx+w*.55}" cy="${cy-h*.2}" r="${h*.1}"/>` +
    (sorriso ? `<path ${l5} d="M${cx+w*.6} ${cy+h*.3} Q${cx+w*.78} ${cy+h*.42} ${cx+w*.9} ${cy+h*.2}"/>` : '');
}
function ondas(y, amp = 22, passo = 100, x0 = -40, x1 = W+40){
  let d = `M${x0} ${y}`; for(let x = x0; x < x1; x += passo) d += ` q${passo/4} ${-amp} ${passo/2} 0 t${passo/2} 0`;
  return `<path ${L} d="${d}"/>`;
}
function grama(y){ let s = ''; for(let x = 30; x < W; x += 95){ s += `<path ${l5} d="M${x} ${y} l-10 -26 M${x+8} ${y} l2 -34 M${x+16} ${y} l14 -24"/>`; } return s; }
function flor(cx, cy, r = 26){
  let s = `<path ${L} d="M${cx} ${cy+r} L${cx} ${cy+r*4}"/><path ${S} d="M${cx} ${cy+r*3} q${r*1.4} ${-r*1.2} ${r*1.8} ${-r*.2} q${-r*.8} ${r*.9} ${-r*1.8} ${r*.2}Z"/>`;
  for(let i = 0; i < 5; i++){ const a = (i*72-90)*Math.PI/180; s += `<circle ${S} cx="${cx+Math.cos(a)*r}" cy="${cy+Math.sin(a)*r}" r="${r*.72}"/>`; }
  return s + `<circle ${S} cx="${cx}" cy="${cy}" r="${r*.6}"/>`;
}
function espiga(x, y, h, inc = 0){
  let s = `<g transform="rotate(${inc} ${x} ${y})"><path ${L} d="M${x} ${y} L${x} ${y-h}"/>`;
  for(let i = 0; i < 5; i++){ const yy = y - h*.45 - i*h*.11;
    s += `<ellipse ${S} cx="${x-13}" cy="${yy}" rx="11" ry="20" transform="rotate(-25 ${x-13} ${yy})"/><ellipse ${S} cx="${x+13}" cy="${yy}" rx="11" ry="20" transform="rotate(25 ${x+13} ${yy})"/>`; }
  s += `<ellipse ${S} cx="${x}" cy="${y-h*.45-5*h*.11+4}" rx="11" ry="22"/>`;
  return s + `<path ${l5} d="M${x} ${y-h*1.0} l0 -40 M${x-8} ${y-h*.98} l-14 -36 M${x+8} ${y-h*.98} l14 -36"/></g>`;
}
function cesto(cx, topo, w, h){
  const b = topo + h;
  let s = `<path ${S} d="M${cx-w/2} ${topo} L${cx+w/2} ${topo} L${cx+w*.4} ${b} L${cx-w*.4} ${b} Z"/>`;
  for(let i = 1; i < 4; i++){ const yy = topo + i*h/4, k = .5 - .1*i/4; s += `<path ${l5} d="M${cx-w*k} ${yy} L${cx+w*k} ${yy}"/>`; }
  for(let i = -2; i <= 2; i++) s += `<path ${l5} d="M${cx+i*w*.18} ${topo} L${cx+i*w*.15} ${b}"/>`;
  return s + `<rect ${S} x="${cx-w/2-14}" y="${topo-14}" width="${w+28}" height="30" rx="15"/>`;
}
function pao(cx, cy, k = 1){
  return `<ellipse ${S} cx="${cx}" cy="${cy}" rx="${70*k}" ry="${40*k}"/><path ${l5} d="M${cx-30*k} ${cy-22*k} l14 30 M${cx} ${cy-26*k} l14 30 M${cx+30*k} ${cy-22*k} l12 26"/>`;
}
function moeda(cx, cy, r = 42){ return `<circle ${S} cx="${cx}" cy="${cy}" r="${r}"/><circle ${l5} cx="${cx}" cy="${cy}" r="${r*.68}"/>`; }
function coracao(cx, cy, k = 1){
  return `<path ${S} d="M${cx} ${cy+150*k} C${cx-230*k} ${cy} ${cx-150*k} ${cy-170*k} ${cx} ${cy-80*k} C${cx+150*k} ${cy-170*k} ${cx+230*k} ${cy} ${cx} ${cy+150*k} Z"/>`;
}
function ovelha(cx, cy, k = 1){
  let s = '';
  for(const lx of [-95, -40, 45, 100]) s += `<rect ${S} x="${cx+lx*k-16*k}" y="${cy+60*k}" width="${32*k}" height="${120*k}" rx="${14*k}"/>`;
  const bolas = []; for(let i = 0; i < 14; i++){ const a = i/14*Math.PI*2; bolas.push([cx + Math.cos(a)*150*k, cy + Math.sin(a)*92*k]); }
  let d = ''; bolas.forEach((p, i) => { const q = bolas[(i+1)%14]; d += (i ? '' : `M${p[0]} ${p[1]}`) + ` A${42*k} ${42*k} 0 0 1 ${q[0]} ${q[1]}`; });
  s += `<path ${S} d="${d} Z"/>`;
  s += `<ellipse ${S} cx="${cx+152*k}" cy="${cy-62*k}" rx="${42*k}" ry="${20*k}" transform="rotate(25 ${cx+152*k} ${cy-62*k})"/>`;
  s += `<ellipse ${S} cx="${cx+258*k}" cy="${cy-62*k}" rx="${42*k}" ry="${20*k}" transform="rotate(-25 ${cx+258*k} ${cy-62*k})"/>`;
  s += `<ellipse ${S} cx="${cx+205*k}" cy="${cy-40*k}" rx="${62*k}" ry="${72*k}"/>`;
  for(const [x, y] of [[165,-110],[200,-122],[235,-110]]) s += `<circle ${S} cx="${cx+x*k}" cy="${cy+y*k}" r="${22*k}"/>`;
  s += `<circle cx="${cx+185*k}" cy="${cy-45*k}" r="${8*k}"/><circle cx="${cx+228*k}" cy="${cy-45*k}" r="${8*k}"/>`;
  s += `<path ${l5} d="M${cx+190*k} ${cy-5*k} Q${cx+207*k} ${cy+12*k} ${cx+224*k} ${cy-5*k}"/>`;
  return s;
}
function barco(cx, cy, k = 1){
  return `<path ${S} d="M${cx-250*k} ${cy} L${cx+250*k} ${cy} L${cx+190*k} ${cy+120*k} L${cx-190*k} ${cy+120*k} Z"/>` +
    `<path ${l5} d="M${cx-225*k} ${cy+40*k} L${cx+225*k} ${cy+40*k}"/>` +
    `<rect ${S} x="${cx-12*k}" y="${cy-380*k}" width="${24*k}" height="${380*k}" rx="6"/>` +
    `<path ${S} d="M${cx+22*k} ${cy-360*k} Q${cx+240*k} ${cy-200*k} ${cx+210*k} ${cy-30*k} L${cx+22*k} ${cy-30*k} Z"/>` +
    `<path ${S} d="M${cx-22*k} ${cy-300*k} L${cx-22*k} ${cy-40*k} L${cx-190*k} ${cy-40*k} Z"/>` +
    `<path ${S} d="M${cx+12*k} ${cy-380*k} l70 18 l-70 18 Z"/>` +
    [-140, -60, 60, 140].map(x => `<circle ${S} cx="${cx+x*k}" cy="${cy+80*k}" r="${15*k}"/>`).join('');
}

const D = {};
D.criacao = () => sol(190, 190, 95) +
  `<path ${S} d="M650 110 a95 95 0 1 0 60 165 a75 75 0 1 1 -60 -165 Z"/>` + estrela(470, 120, 40, 18) + estrela(560, 330, 32, 14) + estrela(380, 300, 26, 11) +
  `<path ${L} d="M-20 560 Q200 500 420 560 T840 540"/>` + flor(150, 470, 34) + flor(640, 470, 30) +
  ondas(720, 24, 110) + peixe(360, 840, 1.15) + peixe(650, 790, .55);
D.noe = () => [300, 250, 200, 150].map(r => `<path ${L} d="M${400-r-110} 830 A${r+110} ${r+110} 0 0 1 ${400+r+110} 830"/>`).join('') +
  nuvem(140, 800, 1.1) + nuvem(690, 800, 1.1) +
  // pomba com ramo de oliveira
  `<path ${S} d="M215 360 L120 300 L140 370 L110 430 L230 405 Z"/>` +
  `<path ${S} d="M210 380 Q240 300 360 300 Q430 300 470 260 Q520 215 575 240 Q615 262 610 300 Q600 350 540 390 Q430 460 300 440 Q235 430 210 380 Z"/>` +
  `<path ${S} d="M300 330 Q260 170 380 110 Q420 170 440 230 Q450 280 420 320 Q360 350 300 330 Z"/>` +
  `<path ${l5} d="M330 300 Q340 230 380 160 M360 320 Q390 250 405 200"/>` +
  `<circle cx="568" cy="272" r="10"/>` + `<path ${S} d="M605 282 L655 300 L603 312 Z"/>` +
  `<path ${L} d="M648 300 Q700 330 725 400"/>` +
  [[668,322,-30],[700,350,45],[702,312,-60],[726,398,10],[720,370,-40]].map(([x,y,a]) => `<ellipse ${S} cx="${x}" cy="${y}" rx="26" ry="12" transform="rotate(${a} ${x} ${y})"/>`).join('');
D.davi = () => // harpa (lira) de Davi e as 5 pedrinhas lisas
  `<path ${S} d="M215 150 Q150 230 215 330 Q270 410 250 520 L320 520 Q345 400 290 320 Q240 240 280 170 Z"/>` +
  `<path ${S} d="M585 150 Q650 230 585 330 Q530 410 550 520 L480 520 Q455 400 510 320 Q560 240 520 170 Z"/>` +
  `<rect ${S} x="190" y="150" width="420" height="44" rx="22"/>` +
  [340, 375, 410, 445, 480].map(x => `<path ${l5} d="M${x-15} 194 L${x-15} 520"/>`).join('') +
  `<path ${S} d="M220 510 L580 510 Q600 630 400 650 Q200 630 220 510 Z"/>` +
  `<circle ${S} cx="400" cy="580" r="32"/><circle ${S} cx="190" cy="170" r="26"/><circle ${S} cx="610" cy="170" r="26"/>` +
  [[160,820,52],[290,840,46],[410,825,55],[535,845,44],[650,822,50]].map(([x,y,r]) => `<ellipse ${S} cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}"/>`).join('') +
  `<path ${L} d="M-20 900 L820 900"/>`;
D.jonas = () => ondas(150, 26, 120) +
  `<path ${S} d="M120 520 L20 400 Q60 520 20 650 Z"/>` +
  `<path ${S} d="M110 520 Q120 330 380 300 Q640 290 720 470 Q760 560 700 620 Q560 720 360 700 Q140 680 110 520 Z"/>` +
  `<path ${S} d="M180 560 Q420 640 715 600 Q600 700 380 700 Q200 690 180 560 Z"/>` +
  [260, 330, 400, 470, 540, 610].map(x => `<path ${l5} d="M${x} ${598 + (x>450? -8: 6)} L${x} ${690 - Math.abs(x-420)*.15}"/>`).join('') +
  `<circle ${S} cx="590" cy="430" r="40"/><circle cx="600" cy="430" r="18"/>` +
  `<path ${L} d="M640 545 Q680 560 705 530"/>`  +
  `<path ${S} d="M420 300 Q440 200 420 160 Q470 220 460 300 Z"/>` +
  [[650,250,22],[700,200,16],[620,190,12]].map(([x,y,r]) => `<circle ${S} cx="${x}" cy="${y}" r="${r}"/>`).join('') +
  ondas(800, 26, 120) + peixe(620, 890, .5) + peixe(180, 900, .4);
D.rute = () => sol(640, 160, 70) +
  espiga(240, 640, 330, -18) + espiga(330, 600, 360, -6) + espiga(420, 610, 350, 6) + espiga(510, 640, 330, 18) +
  cesto(375, 560, 440, 260) + espiga(120, 960, 220, -10) + espiga(680, 960, 220, 12) + `<path ${L} d="M-20 960 L820 960"/>`;
D.natal = () => {
  let s = ''; for(let i = 0; i < 8; i++){ const a = i*45*Math.PI/180; s += `<path ${L} d="M${400+Math.cos(a)*120} ${200+Math.sin(a)*120} L${400+Math.cos(a)*175} ${200+Math.sin(a)*175}"/>`; }
  s += estrela(400, 200, 110, 46) + estrela(130, 120, 30, 13) + estrela(680, 330, 26, 11) + estrela(120, 400, 22, 9);
  // manjedoura
  s += `<path ${L} d="M230 740 L180 900 M300 760 L330 900 M500 760 L470 900 M570 740 L620 900"/>`;
  s += `<path ${S} d="M170 600 L630 600 L580 770 L220 770 Z"/>`;
  s += [260, 330, 400, 470, 540].map(x => `<path ${l5} d="M${x} 600 L${x+(400-x)*.12} 760"/>`).join('');
  s += `<path ${S} d="M200 600 L230 540 L260 590 L300 530 L340 590 L400 520 L460 590 L500 530 L540 590 L570 540 L600 600 Z"/>`;
  s += `<ellipse ${S} cx="420" cy="540" rx="140" ry="58"/>` + `<path ${l5} d="M330 520 Q380 560 460 510 M350 570 Q420 600 500 560"/>`;
  s += `<circle ${S} cx="300" cy="520" r="52"/>` + `<path ${S} d="M250 505 Q300 440 352 505 Q300 480 250 505 Z"/>` + `<path ${l5} d="M280 528 q8 -8 16 0 M308 528 q8 -8 16 0"/><path ${l5} d="M290 548 q12 10 24 0"/>`;
  return s + `<path ${L} d="M-20 905 L820 905"/>`;
};
D.tempestade = () => nuvem(170, 150, 1) + nuvem(620, 120, .9) + sol(400, 120, 0).slice(0, 0) +
  barco(400, 640, 1) + ondas(780, 30, 130) + ondas(860, 26, 110, -90) + ondas(935, 22, 120, -10) +
  `<path ${S} d="M560 300 a40 40 0 0 1 60 0 a40 40 0 0 1 60 0 q0 50 -60 90 q-60 -40 -60 -90 Z"/>`;
D.ovelha = () => sol(140, 140, 62) + nuvem(600, 150, .9) + ovelha(320, 560, 1.05) +
  coracao(640, 380, .3) + `<path ${L} d="M-20 760 Q400 720 820 770"/>` + grama(860) + flor(690, 690, 24);
D.paes = () => {
  let s = cesto(400, 560, 560, 320);
  s += pao(260, 520, 1) + pao(400, 490, 1.05) + pao(540, 520, 1) + pao(320, 430, .95) + pao(480, 430, .95);
  s += `<g transform="rotate(-30 230 330)">${peixe(230, 330, .9)}</g><g transform="rotate(30 590 330) scale(-1 1) translate(-1180 0)">${peixe(590, 330, .9)}</g>`;
  return s + `<path ${L} d="M-20 900 L820 900"/>` + grama(960);
};
D.zaqueu = () => coracao(400, 420, 1.4) + carinha(400, 400, 150) +
  moeda(140, 760, 55) + moeda(260, 800, 50) + moeda(380, 770, 58) + moeda(510, 805, 48) + moeda(640, 765, 56) +
  moeda(200, 870, 46) + moeda(330, 880, 50) + moeda(470, 875, 46) + moeda(600, 880, 50) +
  estrela(120, 160, 34, 15) + estrela(680, 170, 34, 15) + estrela(700, 560, 24, 10) + estrela(100, 560, 24, 10);

// a rede cheia de peixes (Lucas 5:6): saco de rede com malha, boias e peixinhos sorrindo
const REDE = 'M140 330 Q120 620 280 820 Q400 930 520 820 Q680 620 660 330 Z';
const PEIXES_REDE = [[290,450,.62,-12],[480,430,.6,10],[380,560,.66,4],[250,620,.56,20],[520,600,.6,-16],[390,720,.58,-6],[300,760,.45,12],[500,760,.48,-10]];
D.pesca = () => {
  let s = sol(660, 140, 58) + nuvem(170, 140, .85) + ondas(300, 18, 120);
  s += `<path ${S} d="${REDE}"/><clipPath id="rd"><path d="${REDE}"/></clipPath><g clip-path="url(#rd)" fill="none" stroke="#000" stroke-width="3">`;
  for(let k = -800; k < 1000; k += 62) s += `<path d="M${k} 300 L${k+600} 960"/><path d="M${k+600} 300 L${k} 960"/>`;
  s += `</g>`;
  for(const [x, y, k, r] of PEIXES_REDE) s += `<g transform="rotate(${r} ${x} ${y})">${peixe(x, y, k)}</g>`;
  s += `<path ${L} d="${REDE}"/>` + [160, 260, 360, 460, 560, 650].map(x => `<ellipse ${S} cx="${x}" cy="330" rx="26" ry="20"/>`).join('');
  s += `<g transform="rotate(-35 150 220)">${peixe(150, 220, .42)}</g><g transform="rotate(30 700 400) scale(-1 1) translate(-1400 0)">${peixe(700, 400, .42)}</g>`;
  return s + ondas(905, 20, 120);
};
// "Conte os peixes": n peixinhos espalhados (sem malha por cima, para contar e pintar)
const CONTA_POS = [[170,170,-10],[400,140,8],[630,180,-6],[260,330,12],[520,320,-14],[150,480,6],[400,470,-4],[650,470,10],[280,600,-8],[540,610,6]];
const contarSVG = (n) => { let s = ondas(60, 16, 120) + ondas(690, 16, 120);
  CONTA_POS.slice(0, n).forEach(([x, y, r], i) => { s += `<g transform="rotate(${r} ${x} ${y})${i % 2 ? ` scale(-1 1) translate(${-2*x} 0)` : ''}">${peixe(x, y, .55)}</g>`; });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 720" width="800" height="720"><rect width="800" height="720" fill="#fff"/>${s}</svg>`; };

// festa na casa do pai: bandeirinhas, mesa com pão e uvas, anel, sandálias, notas musicais e corações
function nota(x, y, k = 1){ return `<ellipse ${S} cx="${x}" cy="${y}" rx="${22*k}" ry="${16*k}" transform="rotate(-20 ${x} ${y})"/><path ${L} d="M${x+19*k} ${y-6*k} L${x+19*k} ${y-90*k} Q${x+50*k} ${y-70*k} ${x+52*k} ${y-40*k}"/>`; }
D.filho = () => {
  let s = `<path ${L} d="M30 120 Q400 260 770 120"/>`;
  for(let i = 0; i < 9; i++){ const t = (i+.5)/9, x = 30 + t*740, y = 120 + Math.sin(t*Math.PI)*102; s += `<path ${S} d="M${x-30} ${y-4} L${x+30} ${y+4} L${x+4} ${y+62} Z"/>`; }
  s += nota(130, 360) + nota(650, 330, .9) + coracao(400, 330, .32) + estrela(260, 300, 26, 11) + estrela(560, 420, 22, 9);
  // anel e sandálias
  s += `<circle ${S} cx="150" cy="560" r="62"/><circle ${S} cx="150" cy="560" r="40"/><path ${S} d="M122 500 L150 462 L178 500 Z"/>`;
  s += `<ellipse ${S} cx="610" cy="565" rx="36" ry="78" transform="rotate(-10 610 565)"/><ellipse ${S} cx="700" cy="565" rx="36" ry="78" transform="rotate(10 700 565)"/>` +
    `<path ${l5} d="M580 540 L640 530 M672 530 L730 540 M582 590 L638 586 M674 586 L728 590"/>`;
  // mesa com pão, uvas e jarra
  s += `<rect ${S} x="190" y="770" width="26" height="150" rx="8"/><rect ${S} x="584" y="770" width="26" height="150" rx="8"/><rect ${S} x="150" y="740" width="500" height="44" rx="14"/>`;
  s += pao(300, 700, .9) + `<ellipse ${S} cx="400" cy="728" rx="70" ry="16"/>` + [[380,700],[410,700],[440,700],[395,672],[425,672],[410,646]].map(([x,y]) => `<circle ${S} cx="${x}" cy="${y}" r="17"/>`).join('');
  s += `<path ${S} d="M500 735 L490 640 Q520 600 550 640 L560 735 Z"/><path ${L} d="M555 655 q34 10 8 50"/>`;
  return s + grama(965);
};
// Ester com a coroa: rosto grande com véu e coroa, manto de rainha, coraçõezinhos e estrelas
function coroaE(cx, y, w){ const h = w*.5; return `<path ${S} d="M${cx-w/2} ${y} L${cx-w/2} ${y-h} L${cx-w/4} ${y-h*.5} L${cx} ${y-h*1.15} L${cx+w/4} ${y-h*.5} L${cx+w/2} ${y-h} L${cx+w/2} ${y} Z"/>` +
  `<circle ${S} cx="${cx}" cy="${y-h*1.15}" r="${w*.055}"/><circle ${S} cx="${cx-w/2}" cy="${y-h}" r="${w*.045}"/><circle ${S} cx="${cx+w/2}" cy="${y-h}" r="${w*.045}"/>` +
  `<circle ${S} cx="${cx}" cy="${y-h*.35}" r="${w*.07}"/><path ${l5} d="M${cx-w/2} ${y-h*.12} L${cx+w/2} ${y-h*.12}"/>`; }
D.ester = () => estrela(120, 170, 34, 15) + estrela(690, 190, 30, 13) + coracao(120, 520, .28) + coracao(690, 540, .3) +
  // manto (capa) atrás e vestido
  `<path ${S} d="M230 975 Q230 760 300 640 L500 640 Q570 760 570 975 Z"/>` +
  `<path ${S} d="M300 975 Q290 760 340 650 L460 650 Q510 760 500 975 Z"/>` +
  `<path ${L} d="M320 780 Q400 815 480 780"/><path ${l5} d="M400 815 L400 975"/>` +
  // véu, rosto, colar e coroa
  `<path ${S} d="M260 470 Q250 300 400 285 Q550 300 540 470 Q560 600 500 660 L300 660 Q240 600 260 470 Z"/>` +
  `<circle ${S} cx="400" cy="460" r="115"/>` +
  `<circle cx="362" cy="450" r="11"/><circle cx="438" cy="450" r="11"/><path ${L} d="M362 505 Q400 535 438 505"/>` +
  `<path ${l5} d="M335 395 Q365 375 400 380 Q435 375 465 395"/>` +
  [0,1,2,3,4,5,6].map(i => { const a = (.2 + .6*i/6)*Math.PI; return `<circle ${S} cx="${(400+Math.cos(a)*90).toFixed(1)}" cy="${(600+Math.sin(a)*40).toFixed(1)}" r="12"/>`; }).join('') +
  coroaE(400, 330, 200);

// o povo cantando: rosto grande cantando, pandeiro, notas musicais e o mar calminho
function nota(x, y, k = 1){ return `<ellipse ${S} cx="${x}" cy="${y}" rx="${22*k}" ry="${16*k}" transform="rotate(-20 ${x} ${y})"/><path ${L} d="M${x+19*k} ${y-6*k} L${x+19*k} ${y-80*k} Q${x+40*k} ${y-60*k} ${x+50*k} ${y-40*k}"/>`; }
function pandeiro(cx, cy, r){ let s = `<circle ${S} cx="${cx}" cy="${cy}" r="${r}"/><circle ${l5} cx="${cx}" cy="${cy}" r="${r*.72}"/>`;
  for(let i = 0; i < 8; i++){ const a = i*45*Math.PI/180; s += `<circle ${S} cx="${(cx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r).toFixed(1)}" r="${r*.14}"/>`; } return s; }
D.moises = () => sol(660, 150, 56) + nota(130, 260, 1.1) + nota(250, 170, .8) + nota(640, 420, .9) +
  `<path ${S} d="M250 800 Q240 640 330 600 L470 600 Q560 640 550 800 Z"/>` +
  `<path ${S} d="M465 640 Q560 590 610 500 Q620 470 600 462 Q578 456 566 484 Q530 560 440 590 Z"/>` + pandeiro(600, 450, 62) +
  `<path ${S} d="M335 640 Q250 600 210 520 Q200 495 222 490 Q244 486 252 510 Q290 570 360 590 Z"/>` +
  `<circle ${S} cx="400" cy="440" r="120"/><path ${S} d="M300 400 Q300 300 400 300 Q500 300 500 400 Q470 350 400 350 Q330 350 300 400 Z"/>` +
  `<circle cx="358" cy="430" r="11"/><circle cx="442" cy="430" r="11"/><ellipse ${S} cx="400" cy="498" rx="30" ry="24"/>` +
  ondas(860, 26, 120) + ondas(930, 26, 120, -100);

// a hospedaria: casa com porta em arco, janelas, placa com uma tigela de sopa e a lamparina acesa
function casinha(cx, base, w, h){ return `<path ${S} d="M${cx-w/2} ${base} L${cx-w/2} ${base-h} L${cx+w/2} ${base-h} L${cx+w/2} ${base} Z"/>` +
  `<path ${S} d="M${cx-w/2-20} ${base-h} L${cx+w/2+20} ${base-h} L${cx+w/2+20} ${base-h-26} L${cx-w/2-20} ${base-h-26} Z"/>`; }
function burro(cx, base, k = 1){ const X = v => (cx + v*k).toFixed(1), Y = v => (base + v*k).toFixed(1);
  return [-60, -30, 40, 70].map(x => `<path ${S} d="M${X(x-9)} ${Y(-80)} L${X(x+9)} ${Y(-80)} L${X(x+8)} ${Y(0)} L${X(x-8)} ${Y(0)} Z"/>`).join('') +
    `<ellipse ${S} cx="${X(5)}" cy="${Y(-100)}" rx="${(95*k).toFixed(1)}" ry="${(45*k).toFixed(1)}"/>` +
    `<path ${S} d="M${X(-95)} ${Y(-115)} Q${X(-125)} ${Y(-95)} ${X(-118)} ${Y(-60)}"/>` +
    `<path ${S} d="M${X(70)} ${Y(-120)} L${X(105)} ${Y(-190)} L${X(140)} ${Y(-175)} L${X(100)} ${Y(-105)} Z"/>` +
    `<ellipse ${S} cx="${X(135)}" cy="${Y(-185)}" rx="${(42*k).toFixed(1)}" ry="${(30*k).toFixed(1)}" transform="rotate(25 ${X(135)} ${Y(-185)})"/>` +
    `<ellipse ${S} cx="${X(100)}" cy="${Y(-250)}" rx="${(12*k).toFixed(1)}" ry="${(38*k).toFixed(1)}" transform="rotate(-15 ${X(100)} ${Y(-250)})"/>` +
    `<ellipse ${S} cx="${X(130)}" cy="${Y(-252)}" rx="${(12*k).toFixed(1)}" ry="${(38*k).toFixed(1)}" transform="rotate(10 ${X(130)} ${Y(-252)})"/>` +
    `<circle cx="${X(135)}" cy="${Y(-195)}" r="${(7*k).toFixed(1)}"/><circle cx="${X(165)}" cy="${Y(-178)}" r="${(4*k).toFixed(1)}"/>` +
    `<path ${l5} d="M${X(120)} ${Y(-165)} Q${X(140)} ${Y(-158)} ${X(155)} ${Y(-168)}"/>`; }
D.samaritano = () => sol(670, 140, 55) + nuvem(190, 150, .9) +
  casinha(330, 880, 400, 330) + casinha(330, 524, 180, 120) +
  `<path ${S} d="M280 880 L280 760 A50 50 0 0 1 380 760 L380 880 Z"/><circle cx="360" cy="820" r="8"/>` +
  `<path ${S} d="M160 640 L160 600 A30 30 0 0 1 220 600 L220 640 Z"/><path ${S} d="M440 640 L440 600 A30 30 0 0 1 500 600 L500 640 Z"/>` +
  `<path ${S} d="M300 460 L300 430 A30 30 0 0 1 360 430 L360 460 Z"/>` +
  // lamparina acesa na janela
  `<path ${S} d="M450 640 Q470 620 490 640 Z"/><path ${S} d="M476 622 Q470 600 480 590 Q492 604 484 622 Z"/>` +
  // placa com a tigela
  `<path ${L} d="M130 700 L60 700 M75 700 L75 718"/><path ${S} d="M40 718 L110 718 L110 780 L40 780 Z"/><path ${S} d="M55 740 L95 740 Q91 764 75 764 Q59 764 55 740 Z"/>` +
  `<path ${l5} d="M65 732 q-4 -10 2 -18 M77 732 q-4 -10 2 -18 M89 732 q-4 -10 2 -18"/>` +
  burro(610, 935, .85) + coracao(110, 330, .3) + estrela(720, 420, 26, 11) + grama(965);

// Eu e Jesus: Jesus abraça uma criança de rosto em branco (a criança desenha o próprio rosto e o cabelo)
D.criancas = () => sol(680, 130, 52) + coracao(110, 170, .38) + coracao(420, 140, .3) + estrela(120, 420, 26, 11) + estrela(720, 400, 22, 9) +
  // Jesus: cabelo, túnica, faixa, rosto com barba
  `<path ${S} d="M180 360 Q175 230 290 225 Q405 230 400 360 Q405 470 370 500 L210 500 Q175 470 180 360 Z"/>` +
  `<path ${S} d="M120 975 Q110 640 210 560 L370 560 Q470 640 470 975 Z"/>` +
  `<path ${L} d="M300 560 L240 975"/>` +
  `<rect ${S} x="268" y="480" width="44" height="90"/>` +
  `<circle ${S} cx="290" cy="360" r="92"/>` +
  `<path ${S} d="M205 395 Q215 500 290 512 Q365 500 375 395 Q335 430 290 430 Q245 430 205 395 Z"/>` +
  `<circle cx="258" cy="350" r="9"/><circle cx="322" cy="350" r="9"/><path ${L} d="M262 402 Q290 424 318 402"/>` +
  `<path ${l5} d="M240 318 q18 -12 36 0 M304 318 q18 -12 36 0"/>` +
  // criança: túnica, braço de Jesus no ombro dela e o rosto em branco
  `<path ${S} d="M430 975 Q425 760 480 715 L600 715 Q655 760 650 975 Z"/>` +
  `<path ${S} d="M440 640 Q520 690 605 718 Q635 730 630 755 Q622 778 595 770 Q510 745 432 712 Z"/>` +
  `<circle ${S} cx="612" cy="752" r="24"/>` +
  `<circle ${S} cx="540" cy="610" r="92"/>` +
  flor(80, 820, 30) + flor(730, 800, 30) + flor(720, 600, 24) + grama(965);

// o celeiro cheio do Egito (Gênesis 41:48-49): cúpula de barro, trigo na porta, feixes e sacos
function feixe(cx, base, k = 1){ let s = '';
  for(let i = -4; i <= 4; i++) s += `<path ${l5} d="M${cx+i*4*k} ${base} Q${cx+i*2*k} ${base-60*k} ${cx+i*9*k} ${base-118*k}"/>`;
  for(let i = -4; i <= 4; i++){ const x = cx+i*9.5*k, y = base-132*k+Math.abs(i)*4*k; s += `<ellipse ${S} cx="${x}" cy="${y}" rx="${8*k}" ry="${18*k}" transform="rotate(${i*6} ${x} ${y})"/>`; }
  return s + `<rect ${S} x="${cx-24*k}" y="${base-72*k}" width="${48*k}" height="${16*k}" rx="5"/>`; }
function saco(cx, base, k = 1){ return `<path ${S} d="M${cx-52*k} ${base} Q${cx-64*k} ${base-72*k} ${cx-22*k} ${base-98*k} L${cx+22*k} ${base-98*k} Q${cx+64*k} ${base-72*k} ${cx+52*k} ${base} Z"/>` +
  `<path ${l5} d="M${cx-24*k} ${base-90*k} Q${cx} ${base-80*k} ${cx+24*k} ${base-90*k}"/><ellipse ${S} cx="${cx}" cy="${base-104*k}" rx="${26*k}" ry="${10*k}"/>`; }
D.jose = () => sol(670, 130, 52) + nuvem(180, 140, .85) + `<path ${L} d="M0 880 L800 880"/>` +
  feixe(80, 880, 1.1) + feixe(720, 880, 1.1) +
  `<path ${S} d="M190 880 L190 520 Q190 300 400 290 Q610 300 610 520 L610 880 Z"/>` +
  `<path ${l5} d="M190 610 L610 610 M190 705 L610 705 M200 470 Q400 440 600 470"/>` +
  `<ellipse ${S} cx="400" cy="292" rx="52" ry="16"/><circle ${S} cx="400" cy="400" r="36"/>` +
  `<path ${S} d="M335 880 L335 760 Q400 700 465 760 L465 880 Z"/>` +
  `<path ${S} d="M318 880 Q400 790 482 880 Z"/>` + [[370,860],[400,840],[430,860],[385,875],[415,875],[400,815]].map(([x, y]) => `<ellipse ${S} cx="${x}" cy="${y}" rx="11" ry="7"/>`).join('') +
  saco(215, 950, .9) + saco(585, 950, .9) + grama(965);

// as muralhas de Jericó (Josué 6:1): muro com ameias, torres, portão fechado, casas e palmeiras atrás
function muralha(x0, y0, w, h, k = 1){ let s = `<path ${S} d="M${x0} ${y0} L${x0} ${y0-h} ` ;
  for(let x = x0; x < x0+w-1; x += 40*k) s += `L${x} ${y0-h-22*k} L${x+20*k} ${y0-h-22*k} L${x+20*k} ${y0-h} L${Math.min(x+40*k, x0+w)} ${y0-h} `;
  s += `L${x0+w} ${y0} Z"/>`;
  for(let y = y0-h+38*k, r = 0; y < y0-6; y += 38*k, r++){ s += `<path ${l5} d="M${x0} ${y} L${x0+w} ${y}"/>`; for(let x = x0+(r%2 ? 30 : 60)*k; x < x0+w-10; x += 60*k) s += `<path ${l5} d="M${x} ${y} L${x} ${Math.min(y+38*k, y0)}"/>`; }
  return s; }
function torreJ(cx, y0, w, h){ let s = `<path ${S} d="M${cx-w/2} ${y0} L${cx-w/2} ${y0-h} L${cx-w/2} ${y0-h-26} L${cx-w/2+22} ${y0-h-26} L${cx-w/2+22} ${y0-h} L${cx-11} ${y0-h} L${cx-11} ${y0-h-26} L${cx+11} ${y0-h-26} L${cx+11} ${y0-h} L${cx+w/2-22} ${y0-h} L${cx+w/2-22} ${y0-h-26} L${cx+w/2} ${y0-h-26} L${cx+w/2} ${y0} Z"/>`;
  return s + `<path ${S} d="M${cx-9} ${y0-h+90} L${cx-9} ${y0-h+50} Q${cx} ${y0-h+38} ${cx+9} ${y0-h+50} L${cx+9} ${y0-h+90} Z"/>`; }
function palmeiraJ(x, y, k = 1){ let s = `<path ${S} d="M${x-9*k} ${y} Q${x-14*k} ${y-110*k} ${x+6*k} ${y-200*k} L${x+20*k} ${y-198*k} Q${x+4*k} ${y-110*k} ${x+9*k} ${y} Z"/>`;
  const tx = x+13*k, ty = y-200*k; for(const [dx, dy] of [[-95,-10],[-70,-60],[0,-85],[70,-60],[95,-10]]) s += `<path ${S} d="M${tx} ${ty} Q${tx+dx*.5} ${ty+dy-30*k} ${tx+dx*k} ${ty+dy*k+30*k} Q${tx+dx*.45} ${ty+dy*.4} ${tx} ${ty} Z"/>`;
  return s; }
D.jerico = () => sol(650, 140, 54) + nuvem(190, 150, .8) +
  palmeiraJ(160, 520, 1.15) + palmeiraJ(640, 520, 1.05) +
  `<path ${S} d="M190 520 L190 330 L330 330 L330 520 Z"/><path ${S} d="M330 520 L330 300 L480 300 L480 520 Z"/><path ${S} d="M480 520 L480 350 L610 350 L610 520 Z"/>` +
  `<path ${S} d="M240 380 L240 360 Q255 345 270 360 L270 380 Z"/><path ${S} d="M385 350 L385 330 Q400 315 415 330 L415 350 Z"/><path ${S} d="M525 400 L525 380 Q540 365 555 380 L555 400 Z"/>` +
  muralha(70, 880, 660, 330) + torreJ(95, 880, 110, 400) + torreJ(705, 880, 110, 400) + torreJ(310, 880, 86, 380) + torreJ(490, 880, 86, 380) +
  `<path ${S} d="M340 880 L340 760 Q400 690 460 760 L460 880 Z"/><path ${l5} d="M400 715 L400 880 M370 740 L370 880 M430 740 L430 880"/><path ${S} d="M325 800 L475 800 L475 822 L325 822 Z"/>` +
  grama(962) + `<path ${L} d="M10 900 Q200 885 400 905 Q600 925 790 900"/>`;

// Samuel ouvindo a voz de Deus: o menino ajoelhado na esteira, a lâmpada de Deus acesa, a lua e as estrelas
function samuelChamaSVG(x, y, k = 1){ return `<path ${S} d="M${x} ${y} q${-15*k} ${-20*k} 0 ${-44*k} q${15*k} ${24*k} 0 ${44*k} Z"/>`; }
function samuelMenorahSVG(cx, base, k = 1){ const top = base - 300*k;
  let s = `<path ${S} d="M${cx-60*k} ${base} L${cx+60*k} ${base} L${cx+18*k} ${base-34*k} L${cx-18*k} ${base-34*k} Z"/><path ${L} d="M${cx} ${base-34*k} L${cx} ${top}"/>`;
  for(const r of [35, 70, 105]) s += `<path ${L} d="M${cx-r*k} ${top} A${r*k} ${r*k} 0 0 0 ${cx+r*k} ${top}"/>`;
  for(const dx of [-105, -70, -35, 0, 35, 70, 105]) s += `<path ${S} d="M${cx+dx*k-13*k} ${top-4*k} L${cx+dx*k+13*k} ${top-4*k} L${cx+dx*k+7*k} ${top+12*k} L${cx+dx*k-7*k} ${top+12*k} Z"/>` + samuelChamaSVG(cx+dx*k, top-8*k, k);
  return s; }
function samuelMeninoSVG(cx, cy, r, aberto){ // rosto do menino com cabelo; olhos fechados (ouvindo) ou abertos
  return `<ellipse ${S} cx="${cx-r*.96}" cy="${cy+r*.08}" rx="${r*.18}" ry="${r*.27}"/><circle ${S} cx="${cx}" cy="${cy}" r="${r}"/>` +
    `<path ${S} d="M${cx-r*.98} ${cy-r*.1} Q${cx-r} ${cy-r*1.15} ${cx} ${cy-r*1.08} Q${cx+r} ${cy-r*1.15} ${cx+r*.98} ${cy-r*.1} Q${cx+r*.6} ${cy-r*.6} ${cx} ${cy-r*.52} Q${cx-r*.6} ${cy-r*.6} ${cx-r*.98} ${cy-r*.1} Z"/>` +
    (aberto ? carinha(cx, cy + r*.12, r*.9) : `<path ${l5} d="M${cx-r*.5} ${cy+r*.05} q${r*.16} ${r*.14} ${r*.32} 0 M${cx+r*.18} ${cy+r*.05} q${r*.16} ${r*.14} ${r*.32} 0"/><path ${L} d="M${cx-r*.3} ${cy+r*.4} Q${cx} ${cy+r*.62} ${cx+r*.3} ${cy+r*.4}"/>`); }
function samuelEliSVG(cx, cy, r){ // o sacerdote Eli: barba grande e turbante
  return `<path ${S} d="M${cx-r*.9} ${cy+r*.1} Q${cx-r*.9} ${cy+r*1.5} ${cx} ${cy+r*1.7} Q${cx+r*.9} ${cy+r*1.5} ${cx+r*.9} ${cy+r*.1} Z"/><circle ${S} cx="${cx}" cy="${cy}" r="${r}"/>` +
    `<path ${S} d="M${cx-r*.75} ${cy+r*.35} Q${cx-r*.6} ${cy+r*1.3} ${cx} ${cy+r*1.4} Q${cx+r*.6} ${cy+r*1.3} ${cx+r*.75} ${cy+r*.35} Q${cx} ${cy+r*.6} ${cx-r*.75} ${cy+r*.35} Z"/>` +
    `<path ${S} d="M${cx-r*1.02} ${cy-r*.2} Q${cx-r*1.05} ${cy-r*1.3} ${cx} ${cy-r*1.32} Q${cx+r*1.05} ${cy-r*1.3} ${cx+r*1.02} ${cy-r*.2} Q${cx} ${cy-r*.5} ${cx-r*1.02} ${cy-r*.2} Z"/><path ${l5} d="M${cx-r*.9} ${cy-r*.62} Q${cx} ${cy-r*.95} ${cx+r*.9} ${cy-r*.62}"/>` +
    `<circle cx="${cx-r*.33}" cy="${cy-r*.02}" r="${r*.09}"/><circle cx="${cx+r*.33}" cy="${cy-r*.02}" r="${r*.09}"/><path ${l5} d="M${cx-r*.25} ${cy+r*.5} Q${cx} ${cy+r*.66} ${cx+r*.25} ${cy+r*.5}"/>`; }
D.samuel = () => estrela(105, 140, 34, 15) + estrela(420, 105, 28, 12) + estrela(290, 260, 22, 10) + estrela(560, 210, 20, 9) +
  `<circle ${S} cx="690" cy="160" r="62"/><circle ${l5} cx="668" cy="140" r="13"/><circle ${l5} cx="710" cy="182" r="9"/>` +
  `<path ${L} d="M20 885 L780 885"/>` + samuelMenorahSVG(170, 885, 1) + `<rect ${S} x="350" y="850" width="410" height="35" rx="10"/>` +
  `<path ${S} d="M446 862 Q432 722 472 652 L600 652 Q648 722 660 862 Z"/><path ${L} d="M456 768 Q552 798 650 768"/>` +
  `<path ${S} d="M566 706 Q594 646 618 612 Q634 654 606 716 Z"/><path ${L} d="M520 690 Q566 724 590 706"/>` +
  samuelMeninoSVG(540, 552, 92) +
  `<path ${L} d="M392 515 Q372 558 392 602"/><path ${L} d="M357 488 Q327 558 357 628"/><path ${L} d="M322 461 Q282 558 322 655"/>`;

// Abraão e as estrelas: céu cheio de estrelas para colorir, a lua, as dunas, a tenda e uma palmeira
function tendaA(cx, base, w, h){ return `<path ${S} d="M${cx-w/2} ${base} L${cx-w/2+18} ${base-h*.62} Q${cx-w/4} ${base-h*.86} ${cx-w*.2} ${base-h} Q${cx} ${base-h*.82} ${cx} ${base-h*1.08} Q${cx} ${base-h*.82} ${cx+w*.2} ${base-h} Q${cx+w/4} ${base-h*.86} ${cx+w/2-18} ${base-h*.62} L${cx+w/2} ${base} Z"/>` +
  `<path ${l5} d="M${cx-w/2+10} ${base-h*.4} L${cx+w/2-10} ${base-h*.4} M${cx-w/2+16} ${base-h*.2} L${cx+w/2-16} ${base-h*.2}"/>` +
  `<path ${S} d="M${cx-w*.12} ${base} L${cx-w*.1} ${base-h*.7} Q${cx} ${base-h*.78} ${cx+w*.1} ${base-h*.7} L${cx+w*.12} ${base} Z"/>` +
  `<path ${L} d="M${cx-w/2+18} ${base-h*.62} L${cx-w/2-40} ${base} M${cx+w/2-18} ${base-h*.62} L${cx+w/2+40} ${base}"/>`; }
D.abraao = () => estrela(110, 120, 40, 17) + estrela(270, 90, 30, 13) + estrela(420, 150, 44, 19) + estrela(560, 95, 30, 13) + estrela(160, 280, 30, 13) +
  estrela(330, 260, 26, 11) + estrela(500, 300, 34, 15) + estrela(640, 260, 26, 11) + estrela(90, 430, 24, 10) + estrela(250, 420, 34, 15) + estrela(420, 440, 24, 10) + estrela(720, 420, 30, 13) +
  `<circle ${S} cx="690" cy="130" r="58"/><circle ${l5} cx="670" cy="112" r="12"/><circle ${l5} cx="708" cy="150" r="8"/>` +
  `<path ${S} d="M-10 975 L-10 620 Q200 560 400 610 Q600 660 810 600 L810 975 Z"/>` +
  palmeiraJ(110, 760, .9) + tendaA(430, 870, 420, 210) + `<path ${L} d="M40 900 Q300 880 520 905 Q680 920 780 900"/>` + grama(962);

function svg(id){ return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${D[id]()}</svg>`; }
module.exports = { svg, ids: Object.keys(D), contar: contarSVG };
if(require.main === module){ // node desenhos.js -> grava gerado/desenhos/<id>.svg
  const fs = require('fs'), path = require('path'); const dir = path.join(__dirname, 'gerado', 'desenhos'); fs.mkdirSync(dir, { recursive: true });
  for(const id of Object.keys(D)){ fs.writeFileSync(path.join(dir, id + '.svg'), svg(id)); console.log('ok', id); }
}

// Ícones pequenos para o labirinto (conteúdo SVG + viewBox)
const ICONES = {
  meninosamuel: () => [samuelMeninoSVG(104, 112, 62, true), '16 20 170 165'],
  elisamuel: () => [samuelEliSVG(100, 98, 56), '20 10 160 200'],
  flor: () => [flor(100, 60, 30), '30 15 140 190'],
  arca: () => [`<path ${S} d="M20 120 L180 120 L155 180 L45 180 Z"/><path ${l5} d="M35 145 L165 145"/><rect ${S} x="60" y="70" width="80" height="50"/><path ${S} d="M48 72 L100 35 L152 72 Z"/><rect ${S} x="90" y="88" width="20" height="32" rx="8"/>`, '10 25 180 165'],
  ovelha: () => [ovelha(70, 120, .42), '0 40 200 160'],
  peixe: () => [peixe(110, 100, .62), '20 50 170 100'],
  espiga: () => [espiga(70, 190, 120, -10) + espiga(120, 190, 130, 8), '20 20 160 180'],
  estrela: () => [estrela(100, 100, 85, 36), '10 10 180 180'],
  barco: () => [barco(100, 120, .32), '10 0 180 170'],
  cesto: () => [cesto(100, 110, 150, 80) + pao(70, 100, .5) + pao(130, 100, .5) + pao(100, 82, .5), '10 50 180 150'],
  muralha: () => [`<path ${S} d="M20 180 L20 70 L45 70 L45 52 L65 52 L65 70 L90 70 L90 52 L110 52 L110 70 L135 70 L135 52 L155 52 L155 70 L180 70 L180 180 Z"/><path ${S} d="M75 180 L75 130 Q100 100 125 130 L125 180 Z"/><path ${l5} d="M20 100 L75 100 M125 100 L180 100 M20 140 L75 140 M125 140 L180 140"/>`, '5 30 190 160'],
  arvore: () => [`<path ${S} d="M85 190 L90 110 L110 110 L115 190 Z"/><circle ${S} cx="65" cy="85" r="38"/><circle ${S} cx="135" cy="85" r="38"/><circle ${S} cx="100" cy="55" r="45"/>`, '15 5 170 190'],
  casa: () => [`<rect ${S} x="30" y="70" width="140" height="110"/><rect ${S} x="20" y="58" width="160" height="16" rx="5"/><path ${S} d="M80 180 L80 130 Q100 105 120 130 L120 180 Z"/><rect ${S} x="45" y="90" width="26" height="28" rx="6"/><rect ${S} x="129" y="90" width="26" height="28" rx="6"/>`, '10 40 180 150'],
  menino: () => [`<circle ${S} cx="100" cy="110" r="62"/><path ${S} d="M42 96 Q60 40 100 44 Q140 40 158 96 Q130 74 100 76 Q70 74 42 96 Z"/><circle cx="80" cy="112" r="7"/><circle cx="120" cy="112" r="7"/><path ${l5} d="M84 138 Q100 150 116 138"/>`, '28 30 144 150'],
  rainha: () => [`<path ${S} d="M40 120 Q35 40 100 34 Q165 40 160 120 Q165 170 140 190 L60 190 Q35 170 40 120 Z"/><circle ${S} cx="100" cy="118" r="50"/><circle cx="83" cy="112" r="6"/><circle cx="117" cy="112" r="6"/><path ${l5} d="M84 138 Q100 150 116 138"/>` + coroaE(100, 66, 90), '20 0 160 200'],
  reiester: () => [`<circle ${S} cx="100" cy="120" r="60"/><path ${S} d="M52 140 Q60 200 100 205 Q140 200 148 140 Q125 160 100 160 Q75 160 52 140 Z"/><circle cx="80" cy="112" r="7"/><circle cx="120" cy="112" r="7"/><path ${l5} d="M84 138 Q100 150 116 138"/>` + coroaE(100, 68, 110), '20 0 160 215'],
  moises: () => [`<circle ${S} cx="100" cy="110" r="60"/><path ${S} d="M48 125 Q55 205 100 210 Q145 205 152 125 Q128 150 100 150 Q72 150 48 125 Z"/><path ${S} d="M44 105 Q50 45 100 45 Q150 45 156 105 Q130 75 100 75 Q70 75 44 105 Z"/><circle cx="80" cy="105" r="7"/><circle cx="120" cy="105" r="7"/><path ${l5} d="M86 130 Q100 140 114 130"/>`, '30 30 140 190'],
  nuvem: () => [nuvem(100, 110, .9), '0 30 200 140'],
  casa: () => [casinha(100, 190, 140, 110) + `<path ${S} d="M85 190 L85 160 A15 15 0 0 1 115 160 L115 190 Z"/><path ${S} d="M45 120 L45 105 A12 12 0 0 1 69 105 L69 120 Z"/><path ${S} d="M131 120 L131 105 A12 12 0 0 1 155 105 L155 120 Z"/>`, '10 40 180 160'],
  burro: () => [burro(80, 195, .55), '0 40 200 160'],
  coracao: () => [coracao(100, 100, .7), '10 5 180 205'],
  tunica: () => [`<path ${S} d="M82 40 L40 58 L48 86 L70 78 L64 170 L136 170 L130 78 L152 86 L160 58 L118 40 Q100 56 82 40 Z"/><path ${l5} d="M50 72 L150 72 M66 100 L134 100 M65 128 L135 128 M64 152 L136 152"/>`, '20 20 160 170'],
  irmaos: () => [`<path ${S} d="M40 190 Q40 120 75 115 Q110 120 110 190 Z"/><circle ${S} cx="75" cy="85" r="32"/><path ${S} d="M100 190 Q100 125 132 120 Q164 125 164 190 Z"/><circle ${S} cx="132" cy="92" r="29"/><circle cx="66" cy="82" r="5"/><circle cx="85" cy="82" r="5"/><circle cx="124" cy="89" r="5"/><circle cx="141" cy="89" r="5"/><path ${l5} d="M65 97 Q75 105 85 97 M123 103 Q132 110 141 103"/>`, '20 40 165 160'],
  lili: () => [`<g transform="translate(-10 -30) scale(1.25)"><g stroke="#000" stroke-width="12" fill="#000"><circle cx="78" cy="112" r="34"/><circle cx="112" cy="96" r="36"/><circle cx="142" cy="116" r="30"/><circle cx="96" cy="138" r="30"/><circle cx="130" cy="140" r="28"/><circle cx="60" cy="132" r="22"/></g><g fill="#fff"><circle cx="78" cy="112" r="34"/><circle cx="112" cy="96" r="36"/><circle cx="142" cy="116" r="30"/><circle cx="96" cy="138" r="30"/><circle cx="130" cy="140" r="28"/><circle cx="60" cy="132" r="22"/></g></g>`, '0 0 200 200'],
};
module.exports.icone = (nome) => { const [c, vb] = ICONES[nome](); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${c}</svg>`; };
