// E) VÍDEOS DAS REDES (--videos) — cada mp4 de prototipos/divulgacao/formatos/ e especial-natal/:
// 1080x1920 ou 1920x1080, tem áudio, volume entre -18 e -14 LUFS, duração certa para o tipo,
// primeiro quadro não é preto e uma folha de contato (6 quadros) para olhar no relatório.
const fs = require('fs'), path = require('path'), { execFileSync, spawnSync } = require('child_process');
const { fila } = require('../lib/fila');

const G = 'E. Vídeos das redes';
const PASTAS = ['prototipos/divulgacao/formatos', 'prototipos/divulgacao/especial-natal', 'prototipos/especial-natal'];
// faixas de duração por tipo (pelo nome do arquivo)
const DURACOES = [
  [/^modelo-/, 12, 25, 'modelo "Você sabia?"'],
  [/voce-sabia/, 12, 25, '"Você sabia?"'],
  [/trecho/, 10, 60, 'trecho de filme'],
  [/natal/, 10, 90, 'especial de Natal'],
  [/./, 6, 90, 'vídeo'],
];

// devolve stdout + stderr (o ffmpeg escreve as medidas no stderr)
const run = (cmd, args) => { const r = spawnSync(cmd, args, { maxBuffer: 64 << 20 }); return (r.stdout || '').toString() + (r.stderr || '').toString(); };

function analisar(arq, dirFotos) {
  const r = { arq, nome: path.basename(arq) };
  const pr = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', arq]).toString() || '{}');
  const v = (pr.streams || []).find(s => s.codec_type === 'video'), a = (pr.streams || []).find(s => s.codec_type === 'audio');
  r.w = v && v.width; r.h = v && v.height; r.audio = !!a; r.dur = +(pr.format && pr.format.duration || 0);
  if (a) { const eb = run('ffmpeg', ['-nostats', '-hide_banner', '-i', arq, '-vn', '-filter_complex', 'ebur128=peak=true', '-f', 'null', '-']);
    const m = eb.match(/Integrated loudness:\s*I:\s*(-?[\d.]+|-inf)\s*LUFS/); r.lufs = m ? +m[1] : null;
    const tp = eb.match(/True peak:\s*Peak:\s*(-?[\d.]+|-inf)\s*dBFS/); r.pico = tp ? +tp[1] : null; }
  // brilho médio do primeiro quadro (0–255)
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', arq, '-frames:v', '1', '-vf', 'scale=32:32,format=gray', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 20 });
  r.brilho = raw.length ? raw.reduce((s, x) => s + x, 0) / raw.length : 0;
  // folha de contato: 6 quadros espalhados
  const folha = path.join(dirFotos, 'video-' + r.nome.replace(/\.mp4$/, '') + '-folha.jpg');
  const fps = r.dur > 0 ? (6 / r.dur).toFixed(4) : '1';
  const vert = r.h > r.w;
  run('ffmpeg', ['-v', 'error', '-y', '-i', arq, '-vf', `fps=${fps},scale=${vert ? 180 : 320}:-2,tile=6x1:padding=4:color=white`, '-frames:v', '1', '-q:v', '4', folha]);
  r.folha = fs.existsSync(folha) ? folha : null;
  return r;
}

async function rodar(ctx) {
  const arqs = [];
  for (const d of PASTAS) { const p = path.join(ctx.raiz, d); if (fs.existsSync(p)) for (const f of fs.readdirSync(p).sort()) if (f.endsWith('.mp4')) arqs.push(path.join(p, f)); }
  if (!arqs.length) { ctx.res.add({ grupo: G, alvo: 'vídeos', titulo: 'Vídeos encontrados', desc: 'Procura mp4 em ' + PASTAS.join(', '), cor: 'amarelo', detalhes: ['nenhum vídeo encontrado'] }); return; }
  const rs = await fila(arqs.map(a => async () => analisar(a, ctx.res.dirFotos)), 3, (n, t) => ctx.log(`  vídeos: ${n}/${t}`));
  for (const r of rs) {
    if (r.erroInterno) { ctx.res.add({ grupo: G, alvo: '?', titulo: 'Vídeo legível', desc: '', cor: 'vermelho', detalhes: [r.erroInterno.split('\n')[0]] }); continue; }
    const alvo = path.relative(ctx.raiz, r.arq);
    const verm = [], amar = [], ok = [];
    const fmt = (r.w === 1080 && r.h === 1920) || (r.w === 1920 && r.h === 1080);
    (fmt ? ok : verm).push(`${r.w}x${r.h}${fmt ? '' : ' (devia ser 1080x1920 ou 1920x1080)'}`);
    if (!r.audio) verm.push('sem áudio');
    else if (r.lufs == null || !isFinite(r.lufs)) verm.push('áudio mudo/sem medida de volume');
    else if (r.lufs < -18 || r.lufs > -14) verm.push(`volume ${r.lufs} LUFS (devia ficar entre -18 e -14)`);
    else ok.push(`volume ${r.lufs} LUFS`);
    if (r.pico != null && r.pico > -1) amar.push(`pico ${r.pico} dBFS (pode distorcer; ideal ≤ -1)`);
    const [, mn, mx, tipo] = DURACOES.find(([re]) => re.test(r.nome));
    if (r.dur < mn || r.dur > mx) verm.push(`${r.dur.toFixed(1)} s (${tipo}: ${mn}–${mx} s)`); else ok.push(`${r.dur.toFixed(1)} s`);
    if (r.brilho < 12) verm.push(`o primeiro quadro é preto (brilho ${r.brilho.toFixed(0)}/255): a capa no feed fica escura`); else ok.push('primeiro quadro com imagem');
    ctx.res.add({ grupo: G, alvo, titulo: 'Formato, som, duração e capa', desc: '1080x1920 ou 1920x1080, com áudio entre -18 e -14 LUFS, duração do tipo, primeiro quadro não preto. A folha de contato é para olhar; ouvir o áudio continua sendo tarefa de gente.',
      cor: verm.length ? 'vermelho' : amar.length ? 'amarelo' : 'verde', detalhes: [...verm, ...amar, ...ok], fotos: r.folha ? [r.folha] : [] });
  }
}
module.exports = { rodar };
