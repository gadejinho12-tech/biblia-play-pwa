/* ===== CANTE COM A LILI: a lista das músicas =====
   Usada pela estante (index.html) e pelo player (musicas.html?m=<id>). Aberta para todos (não pede assinatura).
   Música nova:
     1. grave o vídeo (prototipos/divulgacao/musicas/README.md) e rode
        prototipos/divulgacao/musicas/para-o-app.sh <id>   → filmes/musicas/<id>.mp4 e <id>.jpg
     2. aqui: disponivel: true e a duracao que o script mostrou
     3. filmes/sw.js: ponha './musicas/<id>.jpg' na lista ARQUIVOS (o .mp4 não: é grande) e aumente a VERSAO
   Campos: id, titulo, ref (versículo), descricao (uma linha para os pais), arquivo (vídeo), capa (jpg),
   duracao ('m:ss'), disponivel (true/false), cena ('dia' ou 'noite': o desenho do cartão "em breve"). */
window.BP_MUSICAS = [
  { id:'vem-pro-clubinho', titulo:'Vem pro Clubinho!', ref:'A música da Lili',
    descricao:'A música tema da Lili: um convite alegre para ouvir as histórias que a Bíblia conta. Boa para dançar junto!',
    arquivo:'musicas/vem-pro-clubinho.mp4', capa:'musicas/vem-pro-clubinho.jpg', duracao:'0:42', disponivel:true, cena:'dia' },
  { id:'o-maior-presente', titulo:'O Maior Presente', ref:'Lucas 2:11',
    descricao:'A música de Natal da Lili: Jesus nasceu em Belém, o maior presente que Deus nos deu. Para bater palminha e cantar junto!',
    arquivo:'musicas/o-maior-presente.mp4', capa:'musicas/o-maior-presente.jpg', duracao:'1:25', disponivel:true, cena:'noite' },
  { id:'boa-noite-papai-do-ceu', titulo:'Boa noite, Papai do Céu', ref:'Salmo 4:8',
    descricao:'Uma oração cantada, bem calminha, para a hora de dormir: Deus cuida de nós a noite inteira.',
    arquivo:'musicas/boa-noite-papai-do-ceu.mp4', capa:'musicas/boa-noite-papai-do-ceu.jpg', duracao:'', disponivel:false, cena:'noite' },
  { id:'obrigado-pela-comida', titulo:'Obrigado pela comida', ref:'Mateus 6:11',
    descricao:'Para cantar antes de comer e agradecer a Deus pelo pão de cada dia.',
    arquivo:'musicas/obrigado-pela-comida.mp4', capa:'musicas/obrigado-pela-comida.jpg', duracao:'', disponivel:false, cena:'dia' },
  { id:'quando-eu-tiver-medo', titulo:'Quando eu tiver medo', ref:'Salmo 56:3',
    descricao:'Quando o medo chegar, a criança aprende a confiar em Deus: Ele está sempre junto.',
    arquivo:'musicas/quando-eu-tiver-medo.mp4', capa:'musicas/quando-eu-tiver-medo.jpg', duracao:'', disponivel:false, cena:'noite' },
];
