# Mesa de Qualidade

Um comando que confere filmes, jogos, páginas e vídeos do Clubinho do Reino antes de publicar,
e escreve um relatório em português com verde / amarelo / vermelho e fotos.

## Como rodar

Na raiz do repositório (precisa de Node 18+ e do Playwright com Chromium; para `--videos`, do `ffmpeg`):

```bash
node prototipos/mesa/mesa.js --rapido          # 2 aparelhos (iPhone 13 em pé + computador), uns 9 min
node prototipos/mesa/mesa.js                   # completo: 6 aparelhos (iPhone e iPad em pé/deitado, Android pequeno, computador), uns 26 min
node prototipos/mesa/mesa.js --so=rute,quiz    # só estes filmes/jogos (as páginas gerais continuam)
node prototipos/mesa/mesa.js --videos          # inclui os vídeos das redes (mp4)
```

Outras opções: `--paralelo=N` (quantas abas ao mesmo tempo, padrão 3) e `--pular=A,C` (pula grupos).

O site é servido por um servidorzinho local (`lib/servidor.js`) com a raiz do repositório como raiz do site,
igual à produção (`/index.html` = vendas, `/filmes/` = app), para o service worker e os caminhos funcionarem de verdade.
As páginas pagas são testadas com o `conta-config.js` trocado por um "tudo liberado"; um teste separado usa a
configuração **real** e confere que elas mandam para `assinar.html`. O aviso "deite o celular" é dispensado (`bl_gire`).
Endereços de fora (Google Fonts, Supabase) são bloqueados: o teste é do nosso site.

## Como ler o relatório

Abra `prototipos/mesa/relatorio/relatorio.html` no navegador.

- 🔴 **Vermelho — corrigir**: algo quebrado ou errado (o comando sai com código 1).
- 🟡 **Amarelo — revisar**: uma pessoa precisa olhar (fotos, avisos que podem ser aceitáveis).
- 🟢 **Verde — ok**: conferido pela máquina.

Por padrão a página mostra só os problemas; o botão "Mostrar tudo" mostra também os verdes.
Cada item diz o que foi conferido (em uma frase), o que deu errado (por aparelho) e tem fotos quando ajuda.
O `relatorio.md` é o resumo que vai para o git, com algumas fotos dos vermelhos em `relatorio/destaques/`.
As fotos completas (`relatorio/fotos/`) e o HTML ficam só na sua máquina (`.gitignore`).

## O que a mesa confere

**A. Páginas** — todas as `filmes/*.html` e `/index.html`, em cada aparelho: sem erro de JavaScript/console/404;
sem rolagem de lado (390px); links, imagens e scripts internos existem; botões ≥44px; nenhum nome antigo
(Bíblia Play, Biblinha, Amiguinhos de Deus, TV das Ovelhinhas); nenhuma contagem tipo "10 filmes"/"9 histórias" na
página de vendas, estante e Assinar; só os preços oficiais (R$ 14,90 e R$ 149,90, e as contas derivadas R$ 12,49 e R$ 28,90);
preços do `conta-config.js`; links de Privacidade e Termos; endereços do `sitemap.xml`; `robots.txt`; lista `ARQUIVOS`
do `filmes/sw.js` (tudo existe, toda página está lá, VERSAO aumentada quando `filmes/` mudou) e o cache sem internet
de verdade; portão de assinatura com a configuração real; cada filme na estante, com kit PDF/PNG e capa.

**B. Filmes** (todo `filmes/<id>.html` com `const SCRIPT` entra sozinho): áudio (REC + REC_DUR) em toda fala;
elenco só pt-BR (lido de `prototipos/fontes/gerar_vozes_edge.py`) e todo personagem no ELENCO; abertura; 4 capítulos e
~2 min; resumo com versículo e "Para conversar em família"; **Pular até o fim não marca ✓ ASSISTIDO** (a estante usa
`localStorage bp_<id>_visto`) nem dá moedinhas; controles visíveis ≥4 s depois de um toque e Pular clicável;
indicador de progresso/tempo; legenda sem palavras grudadas no texto lido pelo leitor de tela; fotos da abertura e de
4 cenas (uma por capítulo) no iPhone em pé e deitado — **amarelo de propósito**: personagem cortado é a gente que vê.

**C. Jogos** — robôs (em `robos/jogos-filmes.js`, vindos do `prototipos/pente-fino/`) jogam as 3 fases de cada filme
com toque real (CDP) até a tela de vitória; quiz, memória e caça-palavras também. Confere: venceu; alvos dentro da
tela e ≥44px (e fora da legenda/placar); botão de sair (✕/Sair/Estante) visível durante o jogo; sem erros.

**D. Página de vendas** — cartões dos filmes na seção "A estante" são links; título do topo nítido aos 300 ms
(opacidade ≥ 0,9); FAQ fala de instalar e usar sem internet; planos com R$ 14,90 / R$ 149,90 e Pix/cartão;
links da Kiwify iguais aos do `conta-config.js`; estante do app com cartão/link para cada filme.

**E. Vídeos** (`--videos`) — cada mp4 de `prototipos/divulgacao/formatos/` e `especial-natal/`: 1080x1920 ou
1920x1080, com áudio, volume integrado entre -18 e -14 LUFS (ffmpeg ebur128), duração do tipo (`modelo-*`: 12–25 s),
primeiro quadro não preto e uma folha de contato com 6 quadros.

## História nova

1. Siga o [CHECKLIST.md](CHECKLIST.md).
2. Escreva o robô do jogo novo em `robos/jogos-filmes.js` (copie o de um jogo parecido; a mesa avisa em amarelo se faltar).
3. `node prototipos/mesa/mesa.js --so=<id>` até não ter vermelho; depois a mesa completa com `--videos`.

## Arquivos

- `mesa.js` — o comando; acha os filmes, sobe o servidor, roda os grupos e escreve o relatório.
- `lib/` — servidor estático, navegador/aparelhos/dedo (toque CDP), fila paralela, resultado e relatório.
- `verificacoes/` — `paginas.js` (A), `filmes.js` (B), `jogos.js` (C), `venda.js` (D), `videos.js` (E).
- `robos/jogos-filmes.js` — como jogar o jogo de cada filme.
