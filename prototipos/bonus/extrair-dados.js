// Lê as listas de palavras (cacapalavras.html) e as perguntas (quiz.html) dos jogos
// e grava dados.json, usado pelo gerador dos PDFs.  Uso: node extrair-dados.js
const fs = require('fs'), path = require('path');
const F = p => fs.readFileSync(path.join(__dirname, '../../filmes', p), 'utf8');

function bloco(src, inicio, fimRegex){
  const i = src.indexOf(inicio); if(i < 0) throw new Error('não achei ' + inicio);
  const rest = src.slice(i); const m = rest.match(fimRegex); return rest.slice(0, m.index + m[0].length);
}
// caça-palavras
const cp = F('cacapalavras.html');
const WORDS = new Function(bloco(cp, 'const WORDS=', /\n};/) + '; return WORDS;')();
const ACENTO = new Function(bloco(cp, 'const ACENTO=', /};/) + '; return ACENTO;')();
// quiz
const qz = F('quiz.html');
const qsSrc = bloco(qz, 'const QS=', /EXTRA\.forEach\([^\n]*\);/);
const QS = new Function(qsSrc + '; return QS;')();

const dados = { WORDS, ACENTO, QS: QS.map(q => ({ s:q.s, q:q.q, a:q.a, ref:q.ref || '' })) };
fs.writeFileSync(path.join(__dirname, 'dados.json'), JSON.stringify(dados, null, 1));
const por = {}; dados.QS.forEach(q => por[q.s] = (por[q.s]||0) + 1);
console.log('palavras:', Object.keys(WORDS).join(', '));
console.log('perguntas por história:', por);
