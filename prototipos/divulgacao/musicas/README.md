# Vídeos das músicas da Lili

Clipes verticais (1080x1920, 30 fps, H.264 + AAC) para Reels, Shorts e TikTok. A Lili fica sempre no centro,
os personagens dos filmes e jogos (`prototipos/fontes/jogos/arte.js`) dançam em volta, chegando perto e se afastando,
e a letra aparece embaixo como legenda, uma linha por vez, no tempo do canto.

Um palco só serve para todas as músicas:

| arquivo | o que é |
|---|---|
| `palco.html` | desenha cada quadro no canvas (céu de dia ou de noite, Lili, personagens, legenda) |
| `render.js` | abre o palco no Chrome (Playwright), grava quadro a quadro e junta com o áudio no ffmpeg |
| `<musica>.json` | o roteiro de cada música: áudio, letra com tempos, cena, clima e takes |
| `audio/` | o áudio de cada música (WAV se tiver menos de ~10 MB, senão MP3 192k) |
| `fontes/` | Baloo 2 (700 e 800) em woff2, para gravar sem internet (licença OFL em `fontes/OFL.txt`) |
| `transcrever-janelas.py` | ajuda a medir os tempos da letra (Whisper, opcional) |

As imagens da Lili vêm de `filmes/`: `lili-festa.svg` (dia), `lili.svg` e `lili-noite.svg` (olhos fechados, para dormir).

## Gravar

```bash
cd prototipos/divulgacao/musicas
node render.js vem-pro-clubinho                    # -> vem-pro-clubinho.mp4 e previa-vem-pro-clubinho.png
node render.js vem-pro-clubinho --teste 2,12,30    # só confere alguns quadros em tmp/vem-pro-clubinho/ (não precisa do áudio)
```

Precisa de `node` com `playwright`, Chrome (usa `/usr/bin/google-chrome` se existir) e `ffmpeg`.
Também dá para ver no navegador, com som: rode um servidor na raiz do repositório (`npx serve .`) e abra
`prototipos/divulgacao/musicas/palco.html?musica=vem-pro-clubinho` (clique para tocar/pausar).

## Fazer o vídeo de uma música nova

1. **Áudio.** Salve em `audio/<musica>.wav`. Se passar de ~10 MB, converta:
   `ffmpeg -i musica.wav -c:a libmp3lame -b:a 192k audio/<musica>.mp3`
2. **Tempos da letra.** Ouça e anote em que segundo cada linha começa (e termina, se houver pausa depois).
   Um editor de áudio (Audacity) ajuda; o `transcrever-janelas.py` também dá uma boa estimativa.
3. **Roteiro.** Copie um JSON parecido (`vem-pro-clubinho.json` para dança, `obrigado-pela-comida.json` para oração de dia,
   `boa-noite-papai-do-ceu.json` para a noite) e troque os campos:

   | campo | o que faz |
   |---|---|
   | `titulo`, `subtitulo` | a faixa no topo |
   | `audio` | caminho do áudio, a partir desta pasta |
   | `cena` | `"dia"` (sol, nuvens) ou `"noite"` (lua, estrelas; tudo se mexe devagar) |
   | `clima` | `"danca"` (todo mundo pula no ritmo e troca de pose) ou `"oracao"` (mãozinhas juntas, mais calmo) |
   | `bpm` | andamento da música; o pulo dos personagens segue a batida |
   | `letra` | uma linha por item: `{"ini": 10.5, "fim": 12.8, "texto": "...", "destaque": true}`. Sem `fim`, vai até a próxima linha. `destaque` pinta a linha de laranja (amarelo à noite): use no começo do refrão |
   | `takes` | trocas de elenco: `{"ini": 0, "fim": 5.75, "elenco": [...]}`. Cada personagem: `{"id": "noe", "x": 200, "y": 1400, "escala": 3, "fase": 0}`; bicho: `{"animal": "coelho", ...}`. `x` de 0 a 1080 (a Lili ocupa o meio, ~300 a 780), `y` é onde ficam os pés (abaixo de 1450 fica na frente da Lili), `fase` desencontra os movimentos. Opcionais: `pose` fixa (ex.: anjo `"open"`) e `tamanho` (ex.: Golias) |
   | `poses` | opcional: linha do tempo de poses, ex. `{"ini": 0, "fim": 7.7, "pose": "open"}`. Poses: `pray` (mãos juntas), `open`, `armsup`, `laugh`, `lookup`, `stand`, `sleep` |
   | `lili` | opcional: `imagem` (`festa` ou `normal`), `dormeEm` (segundo em que a Lili fecha os olhos), `chao`, `largura` |
   | `objetos` | opcional: coisas na frente da Lili: `"mesa"` (mesa com comida), `"manjedoura"` (o Menino na manjedoura) |
   | `objetosFundo` | opcional: coisas atrás de todo mundo: `"estabulo"` (estábulo de madeira atrás da Lili), `"estrelaBelem"` (a estrela de Belém com o facho de luz; use com `"lua": false`) |
   | `lua` | opcional: `false` tira a lua da cena de noite |
   | `calmo` | opcional: `false` faz todo mundo pular no ritmo mesmo à noite (padrão: noite é calma) |
   | `legendaY` | opcional: altura do meio da legenda (padrão 1680) |
   | `escurecerFim` | opcional: escurece a tela nos 2,5 s finais (bom para músicas de dormir) |
   | `duracao` | opcional: corta o vídeo antes do fim do áudio |

   Personagens disponíveis: veja `CAST` em `prototipos/fontes/jogos/arte.js` (noe, esposa, filho, davi, golias, adao, eva,
   jonas, marinheiro, maria, jose, anjo, pastor1, pedro, joao, andre, crianca...). Bichos: coelho, pomba, leao, macaco,
   girafa, tartaruga, ovelha...
   **Nos vídeos de dança não usamos o personagem de Jesus.**
4. **Confira** alguns quadros com `--teste` (um em cada take e em cada parte da letra) e olhe as imagens em `tmp/<musica>/`.
5. **Grave** com `node render.js <musica>` e assista inteiro com som, prestando atenção se a legenda entra junto com o canto.
   O `previa-<musica>.png` mostra 8 quadros do vídeo pronto.

## Situação (11/12/2026)

- `vem-pro-clubinho`: áudio no repositório, vídeo gravado.
- `o-maior-presente` (Natal, 20/12/2026): áudio do Suno em `audio/o-maior-presente.mp3` (tempos da letra de `../especial-natal/letra.json`), vídeo gravado e no app.
- `obrigado-pela-comida` e `boa-noite-papai-do-ceu`: roteiros prontos, falta colocar o áudio em
  `audio/obrigado-pela-comida.mp3` e `audio/boa-noite-papai-do-ceu.mp3` (ou mudar o campo `audio` para o `.wav`) e gravar.
