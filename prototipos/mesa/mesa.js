#!/usr/bin/env node
// Mesa de Qualidade do Clubinho do Reino — um comando antes de cada publicação (e para cada história nova).
//
//   node prototipos/mesa/mesa.js [--rapido] [--so=filme1,filme2] [--videos] [--paralelo=3] [--pular=A,B,C,D]
//
//   --rapido   só 2 aparelhos (iPhone 13 em pé + computador) em vez de 6
//   --so=...   só estes filmes/jogos (ex.: --so=rute,quiz); as páginas gerais continuam
//   --videos   também confere os vídeos das redes (mp4 em prototipos/divulgacao/formatos/ e especial-natal/)
//   --pular=   pula grupos (A páginas, B filmes, C jogos, D vendas)
//
// Gera prototipos/mesa/relatorio/relatorio.html (com fotos) e relatorio.md (resumo).
// Sai com código 1 se houver algum item vermelho.
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { iniciar } = require('./lib/servidor');
const { APARELHOS, RAPIDO, fecharNavegador } = require('./lib/navegador');
const { Resultado } = require('./lib/resultado');
const { escrever } = require('./lib/relatorio');

const RAIZ = path.resolve(__dirname, '..', '..');
const DIR = path.join(__dirname, 'relatorio');

function args() {
  const a = { rapido: false, so: null, videos: false, paralelo: 3, pular: [] };
  for (const x of process.argv.slice(2)) {
    if (x === '--rapido') a.rapido = true;
    else if (x === '--videos') a.videos = true;
    else if (x.startsWith('--so=')) a.so = x.slice(5).split(',').map(s => s.trim().replace(/\.html$/, '')).filter(Boolean);
    else if (x.startsWith('--paralelo=')) a.paralelo = Math.max(1, +x.slice(11) || 3);
    else if (x.startsWith('--pular=')) a.pular = x.slice(8).toUpperCase().split(',');
    else if (x === '--ajuda' || x === '-h') { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 12).join('\n').replace(/^\/\/ ?/gm, '')); process.exit(0); }
    else { console.error('Opção desconhecida: ' + x); process.exit(2); }
  }
  return a;
}

// filmes = páginas de filmes/ que têm roteiro (SCRIPT) — um filme novo entra sozinho
function acharFilmes() {
  const d = path.join(RAIZ, 'filmes');
  return fs.readdirSync(d).filter(f => f.endsWith('.html')).filter(f => {
    const fd = fs.openSync(path.join(d, f), 'r'); const buf = Buffer.alloc(400000); const n = fs.readSync(fd, buf, 0, buf.length, 0); fs.closeSync(fd);
    // o roteiro costuma vir depois do áudio embutido: procura no começo e, se não achar, no arquivo todo
    return /\bconst\s+SCRIPT\s*=/.test(buf.slice(0, n).toString()) || /\bconst\s+SCRIPT\s*=/.test(fs.readFileSync(path.join(d, f), 'utf8'));
  }).map(f => f.replace(/\.html$/, ''));
}

(async () => {
  const a = args(); const t0 = Date.now();
  fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(path.join(DIR, 'fotos'), { recursive: true });
  const ORDEM = ['criacao', 'noe', 'davi', 'jonas', 'rute', 'natal', 'tempestade', 'ovelha', 'paes', 'zaqueu'];
  const todos = acharFilmes().sort((x, y) => ((ORDEM.indexOf(x) + 1) || 99) - ((ORDEM.indexOf(y) + 1) || 99) || x.localeCompare(y));
  const filmes = a.so ? todos.filter(f => a.so.includes(f)) : todos;
  const aparelhos = a.rapido ? RAPIDO : Object.keys(APARELHOS);
  const srv = await iniciar(RAIZ);
  const res = new Resultado(path.join(DIR, 'fotos'));
  const log = m => console.log(m);
  const ctx = { raiz: RAIZ, base: srv.base, res, filmes, todosFilmes: todos, so: a.so, aparelhos, rapido: a.rapido, paralelo: a.paralelo, limiteJogo: 240000, log };
  log(`Mesa de Qualidade — ${filmes.length} filme(s): ${filmes.join(', ')} · aparelhos: ${aparelhos.map(k => APARELHOS[k].nome).join(', ')} · site em ${srv.base}`);
  const grupos = [['A', 'páginas', './verificacoes/paginas'], ['B', 'filmes', './verificacoes/filmes'], ['C', 'jogos', './verificacoes/jogos'], ['D', 'página de vendas', './verificacoes/venda']];
  if (a.videos) grupos.push(['E', 'vídeos', './verificacoes/videos']);
  for (const [k, nome, mod] of grupos) {
    if (a.pular.includes(k)) { log(`${k}) ${nome}: pulado`); continue; }
    const t = Date.now(); log(`${k}) ${nome}…`);
    try { await require(mod).rodar(ctx); }
    catch (e) { res.add({ grupo: { A: 'A. Páginas', B: 'B. Filmes', C: 'C. Jogos', D: 'D. Página de vendas', E: 'E. Vídeos das redes' }[k], alvo: 'mesa', titulo: 'A mesa rodou este grupo', desc: 'Erro interno da própria mesa (não é do site).', cor: 'vermelho', detalhes: [e.stack.split('\n').slice(0, 3).join(' ')] }); log('  ERRO interno: ' + e.message); }
    log(`  ${k}) ${nome}: ${Math.round((Date.now() - t) / 1000)} s`);
  }
  await fecharNavegador(); await srv.fechar();
  let git = '';
  try { git = execSync('git rev-parse --abbrev-ref HEAD', { cwd: RAIZ }).toString().trim() + ' @ ' + execSync('git rev-parse --short HEAD', { cwd: RAIZ }).toString().trim(); } catch (e) {}
  const seg = Math.round((Date.now() - t0) / 1000);
  escrever(res, DIR, { quando: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }), modo: a.rapido ? 'rápido' : 'completo', aparelhos: aparelhos.map(k => APARELHOS[k].nome).join(', '),
    duracao: `${Math.floor(seg / 60)} min ${seg % 60} s`, comando: 'node prototipos/mesa/mesa.js ' + process.argv.slice(2).join(' '), git });
  const n = res.contagem();
  log(`\nPronto em ${Math.floor(seg / 60)} min ${seg % 60} s: 🔴 ${n.vermelho} corrigir · 🟡 ${n.amarelo} revisar · 🟢 ${n.verde} ok`);
  log('Relatório: ' + path.relative(process.cwd(), path.join(DIR, 'relatorio.html')) + '  (resumo em relatorio.md)');
  process.exit(n.vermelho ? 1 : 0);
})().catch(e => { console.error(e); process.exit(3); });
