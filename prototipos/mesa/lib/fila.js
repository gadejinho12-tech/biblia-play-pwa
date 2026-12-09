// Roda tarefas assíncronas com no máximo N ao mesmo tempo (cada tarefa abre o seu próprio contexto do navegador).
async function fila(tarefas, n, aoTerminar) {
  const res = new Array(tarefas.length); let prox = 0, feitas = 0;
  async function trabalhador() {
    while (prox < tarefas.length) {
      const i = prox++;
      try { res[i] = await tarefas[i](); } catch (e) { res[i] = { erroInterno: e && e.stack || String(e) }; }
      feitas++; if (aoTerminar) aoTerminar(feitas, tarefas.length);
    }
  }
  await Promise.all(Array.from({ length: Math.min(n, tarefas.length) }, trabalhador));
  return res;
}
// junta os resultados de vários aparelhos num item só (pior cor vence)
const PESO = { vermelho: 3, amarelo: 2, verde: 1, info: 0 };
function juntar(res, base, partes, okTexto) {
  let cor = 'verde'; const detalhes = [], fotos = [];
  for (const pt of partes) {
    if (!pt) continue;
    if (PESO[pt.cor] > PESO[cor]) cor = pt.cor;
    for (const d of pt.detalhes || []) detalhes.push((pt.aparelho ? pt.aparelho + ': ' : '') + d);
    for (const f of pt.fotos || []) fotos.push(f);
  }
  if (cor === 'verde' && okTexto) detalhes.unshift(okTexto);
  return res.add({ ...base, cor, detalhes, fotos });
}
module.exports = { fila, juntar };
