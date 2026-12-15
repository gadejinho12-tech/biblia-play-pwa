// Escreve o relatório: relatorio.html (página amigável, com fotos) e relatorio.md (resumo para o commit/PR).
const fs = require('fs'), path = require('path');

const ROTULO = { vermelho: 'Corrigir', amarelo: 'Revisar', verde: 'OK', info: 'Info' };
const EMOJI = { vermelho: '🔴', amarelo: '🟡', verde: '🟢', info: '⚪' };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function escrever(res, dir, meta) {
  const itens = res.ordenados(), n = res.contagem();
  const rel = f => path.relative(dir, f).split(path.sep).join('/');
  const grupos = [...new Set(itens.map(i => i.grupo))];
  const geral = n.vermelho ? 'vermelho' : n.amarelo ? 'amarelo' : 'verde';
  const frase = n.vermelho ? `${n.vermelho} coisa(s) para corrigir antes de publicar.` : n.amarelo ? 'Nada bloqueia a publicação, mas há itens para uma pessoa revisar.' : 'Tudo certo para publicar!';

  // ---------- HTML
  let h = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mesa de Qualidade — Clubinho do Reino</title><style>
:root{--v:#d93025;--a:#e8a400;--g:#2e8b3a;--tinta:#2B3A55;--papel:#FFFDF6;--linha:#ece4cf}
*{box-sizing:border-box}body{margin:0;font:16px/1.45 Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--papel);color:var(--tinta)}
header{padding:22px 16px 14px;background:#4FB8EE;color:#fff}header h1{margin:0;font-size:26px}header p{margin:4px 0 0;opacity:.95}
main{max-width:1100px;margin:0 auto;padding:16px}
.placar{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 18px}.placar div{flex:1;min-width:120px;border-radius:16px;padding:12px 14px;color:#fff;font-weight:800;font-size:15px}
.placar b{display:block;font-size:30px}.pv{background:var(--v)}.pa{background:var(--a)}.pg{background:var(--g)}
.geral{border-radius:16px;padding:14px 16px;font-weight:800;font-size:18px;margin-bottom:10px;border:3px solid}
.geral.vermelho{border-color:var(--v);background:#fdecea}.geral.amarelo{border-color:var(--a);background:#fff6dc}.geral.verde{border-color:var(--g);background:#e8f5e9}
.filtro{margin:6px 0 16px;display:flex;gap:8px;flex-wrap:wrap}.filtro button{border:2px solid var(--tinta);background:#fff;border-radius:999px;padding:8px 14px;font:800 14px inherit;cursor:pointer;min-height:44px}
.filtro button.on{background:var(--tinta);color:#fff}
h2{margin:26px 0 8px;font-size:22px}
.alvo{background:#fff;border:2px solid var(--linha);border-radius:16px;margin:10px 0;overflow:hidden}
.alvo>summary{cursor:pointer;padding:12px 14px;font-weight:800;display:flex;gap:10px;align-items:center;list-style:none;min-height:44px}
.alvo>summary::-webkit-details-marker{display:none}.alvo>summary .n{margin-left:auto;font-size:13px;font-weight:700;opacity:.8}
.it{border-top:1px solid var(--linha);padding:10px 14px 12px 14px;display:grid;grid-template-columns:96px 1fr;gap:10px}
.tag{display:inline-block;border-radius:999px;color:#fff;font-weight:800;font-size:12px;padding:3px 10px;height:max-content;text-align:center}
.tag.vermelho{background:var(--v)}.tag.amarelo{background:var(--a)}.tag.verde{background:var(--g)}.tag.info{background:#889}
.it h3{margin:0;font-size:16px}.it .d{font-size:13.5px;opacity:.75;margin:2px 0 4px}.it ul{margin:4px 0 0;padding-left:18px;font-size:14.5px}
.fotos{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.fotos a img{height:110px;border-radius:8px;border:1px solid #ddd;display:block}
.bola{width:14px;height:14px;border-radius:50%;flex:none}.bola.vermelho{background:var(--v)}.bola.amarelo{background:var(--a)}.bola.verde{background:var(--g)}
body.so .it.verde{display:none}body.so .alvo.verde{display:none}
footer{padding:24px 16px;font-size:13px;opacity:.7;text-align:center}
@media (max-width:600px){.it{grid-template-columns:1fr}.fotos a img{height:90px}}
</style></head><body class="so"><header><h1>🧪 Mesa de Qualidade</h1><p>Clubinho do Reino · ${esc(meta.quando)} · modo ${esc(meta.modo)} · ${esc(meta.aparelhos)} · ${esc(meta.duracao)}</p></header><main>
<div class="geral ${geral}">${EMOJI[geral]} ${esc(frase)}</div>
<div class="placar"><div class="pv"><b>${n.vermelho}</b>vermelho — corrigir</div><div class="pa"><b>${n.amarelo}</b>amarelo — revisar</div><div class="pg"><b>${n.verde}</b>verde — ok</div></div>
<p style="font-size:14px">Vermelho = precisa corrigir antes de publicar. Amarelo = uma pessoa precisa olhar (fotos, avisos). Verde = conferido pela máquina. Toque num item para abrir. Lembre: a máquina não ouve o áudio nem julga a fidelidade bíblica — veja o CHECKLIST.md.</p>
<div class="filtro"><button class="on" data-f="so">Só problemas</button><button data-f="tudo">Mostrar tudo</button></div>`;
  for (const g of grupos) {
    h += `<h2>${esc(g)}</h2>`;
    const its = itens.filter(i => i.grupo === g);
    const alvos = [...new Set(its.map(i => i.alvo))];
    for (const a of alvos) {
      const ai = its.filter(i => i.alvo === a); const pior = ai.some(i => i.cor === 'vermelho') ? 'vermelho' : ai.some(i => i.cor === 'amarelo') ? 'amarelo' : 'verde';
      const c = { vermelho: ai.filter(i => i.cor === 'vermelho').length, amarelo: ai.filter(i => i.cor === 'amarelo').length, verde: ai.filter(i => i.cor === 'verde').length };
      h += `<details class="alvo ${pior}"${pior === 'vermelho' ? ' open' : ''}><summary><span class="bola ${pior}"></span>${esc(a)}<span class="n">${c.vermelho ? '🔴 ' + c.vermelho + ' ' : ''}${c.amarelo ? '🟡 ' + c.amarelo + ' ' : ''}🟢 ${c.verde}</span></summary>`;
      for (const i of ai) {
        h += `<div class="it ${i.cor}"><span class="tag ${i.cor}">${ROTULO[i.cor]}</span><div><h3>${esc(i.titulo)}</h3><div class="d">${esc(i.desc)}</div>`;
        if (i.detalhes.length) h += '<ul>' + i.detalhes.map(d => `<li>${esc(d)}</li>`).join('') + '</ul>';
        const fs_ = (i.fotos || []).filter(f => fs.existsSync(f));
        if (fs_.length) h += '<div class="fotos">' + fs_.map(f => `<a href="${esc(rel(f))}" target="_blank"><img loading="lazy" src="${esc(rel(f))}" alt="${esc(path.basename(f))}" title="${esc(path.basename(f))}"></a>`).join('') + '</div>';
        h += '</div></div>';
      }
      h += '</details>';
    }
  }
  h += `</main><footer>Gerado por prototipos/mesa/mesa.js · ${esc(meta.comando)}</footer>
<script>document.querySelectorAll('.filtro button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filtro button').forEach(x=>x.classList.toggle('on',x===b));document.body.classList.toggle('so',b.dataset.f==='so');});</script></body></html>`;
  fs.writeFileSync(path.join(dir, 'relatorio.html'), h);

  // ---------- destaques (algumas fotos dos vermelhos, para ir no commit)
  const dest = path.join(dir, 'destaques'); fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true });
  const copiadas = new Map(), titulos = new Set();
  for (const i of itens.filter(i => i.cor === 'vermelho' && i.fotos && i.fotos.length)) {
    if (copiadas.size >= 8) break; if (titulos.has(i.titulo)) continue; titulos.add(i.titulo); const f = i.fotos.find(x => fs.existsSync(x) && /\.(png|jpe?g)$/.test(x)); if (!f || copiadas.has(f)) continue;
    const d = path.join(dest, path.basename(f)); fs.copyFileSync(f, d); copiadas.set(f, d);
  }

  // ---------- Markdown
  const linha = i => `- **${i.alvo}** — ${i.titulo}: ${i.detalhes.slice(0, 3).join(' · ').replace(/\|/g, '/')}${i.detalhes.length > 3 ? ` (+${i.detalhes.length - 3})` : ''}`;
  let m = `# Mesa de Qualidade — relatório\n\n${EMOJI[geral]} **${frase}**\n\n`;
  m += `- Quando: ${meta.quando}\n- Modo: ${meta.modo} (${meta.aparelhos})\n- Duração: ${meta.duracao}\n- Comando: \`${meta.comando}\`\n- Branch/commit: ${meta.git}\n\n`;
  m += `| | Quantidade |\n|---|---|\n| 🔴 Corrigir | ${n.vermelho} |\n| 🟡 Revisar | ${n.amarelo} |\n| 🟢 OK | ${n.verde} |\n\n`;
  m += '## Por grupo\n\n| Grupo | 🔴 | 🟡 | 🟢 |\n|---|---|---|---|\n';
  for (const g of grupos) { const its = itens.filter(i => i.grupo === g); m += `| ${g} | ${its.filter(i => i.cor === 'vermelho').length} | ${its.filter(i => i.cor === 'amarelo').length} | ${its.filter(i => i.cor === 'verde').length} |\n`; }
  for (const cor of ['vermelho', 'amarelo']) {
    const its = itens.filter(i => i.cor === cor); if (!its.length) continue;
    m += `\n## ${EMOJI[cor]} ${cor === 'vermelho' ? 'Corrigir' : 'Revisar'} (${its.length})\n\n`;
    for (const g of grupos) { const gi = its.filter(i => i.grupo === g); if (!gi.length) continue; m += `### ${g}\n\n` + gi.map(linha).join('\n') + '\n\n'; }
  }
  if (copiadas.size) m += '## Fotos de alguns problemas\n\n' + [...copiadas.values()].map(d => `![${path.basename(d)}](destaques/${path.basename(d)})`).join('\n') + '\n';
  m += '\nRelatório completo, com todas as fotos: `prototipos/mesa/relatorio/relatorio.html` (gerado localmente; as fotos não vão para o git).\n';
  fs.writeFileSync(path.join(dir, 'relatorio.md'), m);
}
module.exports = { escrever };
