# Modelo perfeito — checklist de uma história nova

Use esta lista para cada história nova do Clubinho do Reino. Marque cada item. A **mesa de qualidade**
(`node prototipos/mesa/mesa.js`) confere sozinha o que está marcado com 🤖. O resto precisa de **gente**:
a máquina não ouve o áudio, não julga a fidelidade bíblica e não sabe se uma cena ficou bonita.

## 1. Roteiro
- [ ] Roteiro escrito em `prototipos/roteiros/` e **aprovado pelo dono** antes de produzir.
- [ ] **Fidelidade bíblica**: cada cena confere com o texto da Bíblia; nada inventado no lugar da Palavra.
- [ ] Versículos com referência (livro capítulo:versículo) nas falas-chave e no resumo. 🤖 (resumo)
- [ ] Linguagem para crianças pequenas (a partir de 2 anos): frases curtas, sem medo desnecessário.

## 2. Vozes (só pt-BR)
- [ ] Narradora: **Francisca** (`pt-BR-FranciscaNeural`). 🤖
- [ ] Homens: **Antônio** (`pt-BR-AntonioNeural`, variando o tom com `fator`). 🤖
- [ ] Mulheres: **Thalita** (`pt-BR-ThalitaMultilingualNeural`). 🤖 (personagem fora do ELENCO vira amarelo)
- [ ] Nenhuma voz en-US ou de outro idioma em `prototipos/fontes/gerar_vozes_edge.py`. 🤖
- [ ] Todo personagem novo foi incluído no `ELENCO` (senão sai com voz padrão de homem). 🤖
- [ ] Toda fala tem áudio gravado (REC) e duração (REC_DUR). 🤖
- [ ] **Ouvir o filme inteiro com fone** (a máquina não ouve): pronúncia de nomes bíblicos, cortes no meio da palavra, volume igual entre as vozes, música não cobre a voz.

## 3. Filme
- [ ] **Abertura** do Clubinho no começo (linha `intro:true`). 🤖
- [ ] **4 capítulos**, cerca de **2 minutos** no total. 🤖
- [ ] Legenda acompanha a voz e não esconde rostos; texto com espaços certos para o leitor de tela. 🤖 (espaços)
- [ ] Personagens inteiros na tela no iPhone em pé e deitado (olhar as fotos do relatório). 🤖 tira as fotos, 👀 gente confere.
- [ ] **Resumo** final com 3 lições, **versículo** e **"Para conversar em família"** com uma pergunta. 🤖
- [ ] Pular até o fim **não** marca ✓ ASSISTIDO nem dá moedinhas. 🤖
- [ ] Controles ficam ≥4 s na tela depois de um toque; ✕ e Pular fáceis de tocar. 🤖

## 4. Jogo
- [ ] **3 fases diferentes** (cada uma de um jeito), feitas para dedinhos, ninguém perde.
- [ ] Robô do jogo em `prototipos/mesa/robos/jogos-filmes.js` (para a mesa conseguir jogar). 🤖 avisa se faltar.
- [ ] Dá para vencer com toque real em celular, tablet e computador. 🤖
- [ ] Todo alvo dentro da tela e com ≥44px, fora da legenda e do placar. 🤖
- [ ] Botão de **sair** visível durante o jogo. 🤖

## 5. Kit para imprimir
- [ ] `filmes/bonus/<id>.pdf` (A4: capa, 3 desenhos, caça-palavras, quiz, labirinto, respostas) e a prévia `filmes/bonus/<id>.png`. 🤖 (arquivos)
- [ ] Imprimir uma página de teste e conferir.

## 6. Divulgação
- [ ] Vídeo **"Você sabia?"** no modelo aprovado (`prototipos/divulgacao/formatos/modelo-<id>.mp4`): 1080x1920, 12–25 s, -18 a -14 LUFS, primeiro quadro com imagem. 🤖 (`--videos`)
- [ ] Capa `venda/capa-<id>.jpg` e cartão na estante da página de vendas. 🤖
- [ ] Nenhuma frase com "N filmes"/"N histórias" (a estante cresce). 🤖

## 7. Publicar
- [ ] Filme na lista `FILMS` da estante (`filmes/index.html`). 🤖
- [ ] Página nova e `bonus/<id>.png` na lista `ARQUIVOS` do `filmes/sw.js`, e **VERSAO** aumentada. 🤖
- [ ] `sitemap.xml` atualizado se a página for pública. 🤖 (endereços existem)
- [ ] Página paga protegida pelo portão (não está em `GRATIS`). 🤖
- [ ] **Rodar a mesa**: `node prototipos/mesa/mesa.js --so=<id>` durante o trabalho e `node prototipos/mesa/mesa.js --videos` antes de publicar. Zero vermelhos.
- [ ] Olhar os amarelos e as fotos do relatório.
- [ ] **Revisão do dono**: assistir no celular de verdade, jogar, e aprovar.
