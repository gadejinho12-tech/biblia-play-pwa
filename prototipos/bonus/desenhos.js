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

function svg(id){ return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${D[id]()}</svg>`; }
module.exports = { svg, ids: Object.keys(D) };
if(require.main === module){ // node desenhos.js -> grava gerado/desenhos/<id>.svg
  const fs = require('fs'), path = require('path'); const dir = path.join(__dirname, 'gerado', 'desenhos'); fs.mkdirSync(dir, { recursive: true });
  for(const id of Object.keys(D)){ fs.writeFileSync(path.join(dir, id + '.svg'), svg(id)); console.log('ok', id); }
}

// Ícones pequenos para o labirinto (conteúdo SVG + viewBox)
const ICONES = {
  flor: () => [flor(100, 60, 30), '30 15 140 190'],
  arca: () => [`<path ${S} d="M20 120 L180 120 L155 180 L45 180 Z"/><path ${l5} d="M35 145 L165 145"/><rect ${S} x="60" y="70" width="80" height="50"/><path ${S} d="M48 72 L100 35 L152 72 Z"/><rect ${S} x="90" y="88" width="20" height="32" rx="8"/>`, '10 25 180 165'],
  ovelha: () => [ovelha(70, 120, .42), '0 40 200 160'],
  peixe: () => [peixe(110, 100, .62), '20 50 170 100'],
  espiga: () => [espiga(70, 190, 120, -10) + espiga(120, 190, 130, 8), '20 20 160 180'],
  estrela: () => [estrela(100, 100, 85, 36), '10 10 180 180'],
  barco: () => [barco(100, 120, .32), '10 0 180 170'],
  cesto: () => [cesto(100, 110, 150, 80) + pao(70, 100, .5) + pao(130, 100, .5) + pao(100, 82, .5), '10 50 180 150'],
  arvore: () => [`<path ${S} d="M85 190 L90 110 L110 110 L115 190 Z"/><circle ${S} cx="65" cy="85" r="38"/><circle ${S} cx="135" cy="85" r="38"/><circle ${S} cx="100" cy="55" r="45"/>`, '15 5 170 190'],
  meninosamuel: () => [samuelMeninoSVG(104, 112, 62, true), '16 20 170 165'],
  elisamuel: () => [samuelEliSVG(100, 98, 56), '20 10 160 200'],
  lili: () => [`<g transform="translate(-10 -30) scale(1.25)"><g stroke="#000" stroke-width="12" fill="#000"><circle cx="78" cy="112" r="34"/><circle cx="112" cy="96" r="36"/><circle cx="142" cy="116" r="30"/><circle cx="96" cy="138" r="30"/><circle cx="130" cy="140" r="28"/><circle cx="60" cy="132" r="22"/></g><g fill="#fff"><circle cx="78" cy="112" r="34"/><circle cx="112" cy="96" r="36"/><circle cx="142" cy="116" r="30"/><circle cx="96" cy="138" r="30"/><circle cx="130" cy="140" r="28"/><circle cx="60" cy="132" r="22"/></g></g>`, '0 0 200 200'],
};
module.exports.icone = (nome) => { const [c, vb] = ICONES[nome](); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${c}</svg>`; };
