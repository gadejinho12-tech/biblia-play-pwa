# Mesa de Qualidade — relatório

🔴 **47 coisa(s) para corrigir antes de publicar.**

- Quando: 08/12/2026, 02:02:30
- Modo: rápido (iPhone 13 em pé, Computador)
- Duração: 8 min 41 s
- Comando: `node prototipos/mesa/mesa.js --rapido --videos`
- Branch/commit: mesa-qualidade @ 8f50363

| | Quantidade |
|---|---|
| 🔴 Corrigir | 47 |
| 🟡 Revisar | 24 |
| 🟢 OK | 249 |

## Por grupo

| Grupo | 🔴 | 🟡 | 🟢 |
|---|---|---|---|
| A. Páginas | 5 | 1 | 136 |
| B. Filmes | 30 | 22 | 58 |
| C. Jogos | 10 | 1 | 41 |
| D. Página de vendas | 2 | 0 | 4 |
| E. Vídeos das redes | 0 | 0 | 10 |

## 🔴 Corrigir (47)

### A. Páginas

- **filmes/assinar.html** — Botões ≥44px: Computador: "← Estante" 95x33
- **filmes/entrar.html** — Botões ≥44px: Computador: "← Estante" 95x33
- **filmes/index.html** — Botões ≥44px: iPhone 13 em pé: "A Criação" 46x6, "Noé e a Arca" 30x6, "Davi e Golias" 30x6, "Jonas e o Grande Peixe" 30x6, "Rute e Boaz" 30x6, "O Nascimento de Jesus" 30x6, "Jesus Acalma a Tempestade" 30x6, "A Ovelha Perdida" 30x6 …(+3) · Computador: "A Criação" 46x6, "Noé e a Arca" 30x6, "Davi e Golias" 30x6, "Jonas e o Grande Peixe" 30x6, "Rute e Boaz" 30x6, "O Nascimento de Jesus" 30x6, "Jesus Acalma a Tempestade" 30x6, "A Ovelha Perdida" 30x6 …(+2)
- **filmes/pais.html** — Botões ≥44px: iPhone 13 em pé: "Narração" 58x32, "Música" 58x32 · Computador: "Narração" 58x32, "Música" 58x32
- **index.html** — Sem "N filmes/histórias": "…amília gostar, os outros 9 filmes estão esperand…"

### B. Filmes

- **criacao** — Legenda com espaços (leitor de tela): linha 2: "…rava sobre as águas.Gênesis 1:1-2…" (referência bíblica grudada na fala) · linha 3: "…Haja luz!Gênesis 1:3…" (referência bíblica grudada na fala) · linha 5: "… por cima das águas.Gênesis 1:6-8…" (referência bíblica grudada na fala) (+5)
- **criacao** — Pular não marca assistido: depois de pular, localStorage "bp_criacao_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_criacao_moeda, total 10)
- **criacao** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **davi** — Legenda com espaços (leitor de tela): linha 4: "…, eu não tenho medo.Salmo 23:1…" (referência bíblica grudada na fala) · obs.: a legenda (#sub) não tem aria-live; o leitor de tela não anuncia as falas sozinho
- **davi** — Pular não marca assistido: depois de pular, localStorage "bp_davi_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_davi_moeda, total 10)
- **davi** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por mais de 7 s depois do toque (+1)
- **jonas** — Legenda com espaços (leitor de tela): linha 3: "…o para deixar o mal.Jonas 1:2…" (referência bíblica grudada na fala) · linha 5: "…trário: para Társis.Jonas 1:3…" (referência bíblica grudada na fala) · linha 7: "…ade sacudiu o navio.Jonas 1:4…" (referência bíblica grudada na fala) (+5)
- **jonas** — Pular não marca assistido: depois de pular, localStorage "bp_jonas_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_jonas_moeda, total 10)
- **jonas** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por mais de 7 s depois do toque (+1)
- **natal** — Legenda com espaços (leitor de tela): linha 3: "…e é o Filho de Deus!Lucas 1:31-35…" (referência bíblica grudada na fala) · linha 4: "…igo como você disse.Lucas 1:38…" (referência bíblica grudada na fala) · linha 6: "… viajaram até Belém.Lucas 2:4…" (referência bíblica grudada na fala) (+5)
- **natal** — Pular não marca assistido: depois de pular, localStorage "bp_natal_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_natal_moeda, total 10)
- **natal** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.3 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **noe** — Legenda com espaços (leitor de tela): linha 4: "…lia ficarão seguros.Gênesis 6:14…" (referência bíblica grudada na fala) · linha 8: "…lhe mandou, ele fez.Gênesis 6:22…" (referência bíblica grudada na fala) · linha 9: "… porta e uma janela.Gênesis 6:16…" (referência bíblica grudada na fala) (+5)
- **noe** — Pular não marca assistido: depois de pular, localStorage "bp_noe_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_noe_moeda, total 10)
- **noe** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **ovelha** — Legenda com espaços (leitor de tela): linha 2: "…contou uma história.Lucas 15:1-3…" (referência bíblica grudada na fala) · linha 9: "… que estava perdida.Lucas 15:4…" (referência bíblica grudada na fala) · linha 14: "…ombros, muito feliz.Lucas 15:5…" (referência bíblica grudada na fala) (+4)
- **ovelha** — Pular não marca assistido: depois de pular, localStorage "bp_ovelha_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_ovelha_moeda, total 10)
- **ovelha** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **paes** — Legenda com espaços (leitor de tela): linha 2: "…hosas que Ele fazia.João 6:2…" (referência bíblica grudada na fala) · linha 4: "…da essa gente comer?João 6:5…" (referência bíblica grudada na fala) · linha 7: "…so para tanta gente?João 6:9…" (referência bíblica grudada na fala) (+5)
- **paes** — Pular não marca assistido: depois de pular, localStorage "bp_paes_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_paes_moeda, total 10)
- **paes** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **rute** — Legenda com espaços (leitor de tela): linha 2: "… ficou muito triste.Rute 1:3-5…" (referência bíblica grudada na fala) · linha 4: "…eus será o meu Deus!Rute 1:16…" (referência bíblica grudada na fala) · linha 5: "…o tempo da colheita.Rute 1:22…" (referência bíblica grudada na fala) (+5)
- **rute** — Pular não marca assistido: depois de pular, localStorage "bp_rute_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_rute_moeda, total 10)
- **rute** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.3 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **tempestade** — Legenda com espaços (leitor de tela): linha 3: "… outro lado do lago.Marcos 4:35…" (referência bíblica grudada na fala) · linha 4: "…esseiro... e dormiu.Marcos 4:38…" (referência bíblica grudada na fala) · linha 6: "…ou a encher de água.Marcos 4:37…" (referência bíblica grudada na fala) (+5)
- **tempestade** — Pular não marca assistido: depois de pular, localStorage "bp_tempestade_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_tempestade_moeda, total 10)
- **tempestade** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por 6.9 s depois do toque (+1)
- **zaqueu** — Legenda com espaços (leitor de tela): linha 2: "…s, e era muito rico.Lucas 19:1-2…" (referência bíblica grudada na fala) · linha 4: "… havia gente demais!Lucas 19:3…" (referência bíblica grudada na fala) · linha 7: "…em alta, o sicômoro.Lucas 19:4…" (referência bíblica grudada na fala) (+5)
- **zaqueu** — Pular não marca assistido: depois de pular, localStorage "bp_zaqueu_visto" = "1": a estante mostra ✓ ASSISTIDO sem a criança ter visto · ganhou as moedinhas de assistir só por pular (bp_zaqueu_moeda, total 10)
- **zaqueu** — Controles ≥4 s e Pular clicável: iPhone 13 em pé: os controles somem 3.4 s depois do toque (mínimo 4 s) · iPhone 13 em pé: botão Pular pequeno (72x34px, mínimo 44) · Computador: visíveis por mais de 7 s depois do toque (+1)

### C. Jogos

- **jogo de criacao** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de davi** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de jonas** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de natal** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de noe** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de ovelha** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de paes** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de rute** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de tempestade** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo
- **jogo de zaqueu** — Botão de sair no jogo: iPhone 13 em pé: nenhum botão de sair visível durante o jogo · Computador: nenhum botão de sair visível durante o jogo

### D. Página de vendas

- **index.html** — Título legível ao abrir: iPhone 13 em pé: aos 302 ms: título com opacidade 0.55 — apagados: título 0.55, texto 0.33, botão 0.12 · Computador: aos 306 ms: título com opacidade 0.55 — apagados: título 0.55, texto 0.33, botão 0.12
- **index.html** — Cartões dos filmes são links: 10 de 10 cartões NÃO são links: A Criação, Noé e a Arca, Davi e Golias, Jonas e o Grande Peixe, Rute e Boaz, O Nascimento de Jesus, Jesus Acalma a Tempestade, A Ovelha Perdida, Pães e Peixes, Zaqueu · tocar no cartão não faz nada


## 🟡 Revisar (24)

### A. Páginas

- **filmes/arca.html** — Botões ≥44px: iPhone 13 em pé: "🐾 Animais" 119x39, "🎀 Enfeites" 119x39 · Computador: "🐾 Animais" 119x39, "🎀 Enfeites" 119x39

### B. Filmes

- **criacao** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **criacao** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **davi** — Elenco só pt-BR: "Rei Saul" não está no ELENCO: vai sair com a voz padrão de homem (pt-BR-AntonioNeural). Se for mulher/criança, inclua no elenco.
- **davi** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **davi** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **jonas** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **jonas** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **natal** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **natal** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **noe** — 4 capítulos, ~2 min: duração total 196 s (o modelo é ~2 min)
- **noe** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **noe** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **ovelha** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **ovelha** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **paes** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **paes** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **rute** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **rute** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **tempestade** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **tempestade** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda
- **zaqueu** — Indicador de progresso/tempo: tem a barra dos 4 capítulos, mas não mostra tempo (ex.: 0:45 / 2:00)
- **zaqueu** — Fotos das cenas (revisão humana): 10 fotos: olhe se algum personagem está cortado nas bordas ou escondido pela legenda

### C. Jogos

- **cacapalavras** — Alvos na tela e grandes: iPhone 13 em pé: letras pequenas no nível 3 (25px)

## Fotos de alguns problemas

![filme-criacao-iphone-empe-depois-de-pular.png](destaques/filme-criacao-iphone-empe-depois-de-pular.png)
![filme-criacao-iphone-empe-controles.png](destaques/filme-criacao-iphone-empe-controles.png)
![jogo-criacao-iphone-empe-durante-o-jogo.png](destaques/jogo-criacao-iphone-empe-durante-o-jogo.png)
![venda-iphone-empe-topo.png](destaques/venda-iphone-empe-topo.png)
![venda-iphone-empe-estante.png](destaques/venda-iphone-empe-estante.png)

Relatório completo, com todas as fotos: `prototipos/mesa/relatorio/relatorio.html` (gerado localmente; as fotos não vão para o git).
