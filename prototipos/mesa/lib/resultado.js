// Cada verificação vira um item: grupo (A–E), alvo (página/filme/jogo/vídeo), título, descrição curta,
// cor (verde = ok, amarelo = revisar, vermelho = precisa corrigir), detalhes e fotos.
const path = require('path');
const ORDEM = { vermelho: 0, amarelo: 1, verde: 2, info: 3 };

class Resultado {
  constructor(dirFotos) { this.itens = []; this.dirFotos = dirFotos; }
  /** item: {grupo, alvo, titulo, desc, cor, detalhes:[], fotos:[], aparelho} */
  add(item) {
    const it = { detalhes: [], fotos: [], ...item };
    it.detalhes = [...new Set((it.detalhes || []).filter(Boolean).map(String))];
    this.itens.push(it); return it;
  }
  // atalho: cor decidida pela lista de problemas (vazia = verde)
  conferir(base, problemas, corSeHouver = 'vermelho', okDetalhe) {
    const tem = problemas && problemas.length;
    return this.add({ ...base, cor: tem ? corSeHouver : 'verde', detalhes: tem ? problemas : (okDetalhe ? [okDetalhe] : []) });
  }
  foto(nome) { return path.join(this.dirFotos, nome.replace(/[^a-z0-9._-]+/gi, '-')); }
  contagem() { const n = { vermelho: 0, amarelo: 0, verde: 0, info: 0 }; for (const i of this.itens) n[i.cor]++; return n; }
  ordenados() { return [...this.itens].sort((a, b) => a.grupo.localeCompare(b.grupo) || ORDEM[a.cor] - ORDEM[b.cor] || a.alvo.localeCompare(b.alvo)); }
}
module.exports = { Resultado, ORDEM };
