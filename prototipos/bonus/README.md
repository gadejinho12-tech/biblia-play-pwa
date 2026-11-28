# Bônus para imprimir — como gerar os kits em PDF

Cada história tem um kit A4 em `filmes/bonus/<id>.pdf` (8 páginas):
capa · 3 desenhos para colorir · caça-palavras · quiz · labirinto · respostas.
A página `filmes/bonus.html` lista os kits (só para assinantes) e usa as miniaturas `filmes/bonus/<id>.png`.

## De onde vem cada parte

| Parte | Fonte |
|---|---|
| 2 desenhos de colorir | Cenas dos próprios filmes, desenhadas em "modo contorno" (`capturar-cenas.js`, lista em `cenas.txt`) e limpas (`limpar-linhas.py`) |
| 1 desenho de colorir | Desenho próprio em SVG (`desenhos.js`) |
| Caça-palavras | Palavras do jogo `filmes/cacapalavras.html` (Rute: lista em `historias.js`) |
| Quiz | As 5 primeiras perguntas da história em `filmes/quiz.html` (a 1ª opção do jogo é a certa; o PDF embaralha) |
| Labirinto | Gerado sozinho (sempre o mesmo para cada história) |
| Títulos, legendas e versículos | `historias.js` |

Enquadramento automático (`cx=auto` em `cenas.txt`): o script mede a caixa de tinta de cada personagem
(`person`, `animal`, `angel`, `goliath`…) e de objetos pequenos (cestos, manjedoura, soldados), e escolhe um recorte
em pé onde o grupo principal fica inteiro com 7% de margem e ocupa bem o quadro, e nenhum outro personagem ou
objeto pequeno fica cortado pela borda (ou está todo dentro, ou todo fora). Veja as variações no topo de `cenas.txt`.
Se a linha do terminal disser `SEM ENQUADRAMENTO BOM`, escolha outra cena/tempo ou tire personagens com `auto-nome`.

O "modo contorno" troca o desenho do canvas do filme: cada forma vira branca com contorno preto grosso,
brilhos/sombras/papel/vinheta somem e os olhinhos ficam pretos. Não é detecção de bordas, então as linhas saem limpas.

## Gerar de novo (tudo)

Precisa de Node com Playwright (Chromium) e Python com OpenCV (`pip install opencv-python-headless`).

```bash
cd prototipos/bonus
node extrair-dados.js                 # lê palavras e perguntas dos jogos -> dados.json
(cd ../.. && python3 -m http.server 8765 --bind 127.0.0.1) &   # servidor local para abrir os filmes
./capturar-todas.sh                   # cenas dos filmes -> brutos/ (não vai para o git)
python3 limpar-linhas.py              # brutos/ -> gerado/colorir/ + miniaturas filmes/bonus/<id>.png
node gerar-pdfs.js                    # -> filmes/bonus/<id>.pdf   (ou: node gerar-pdfs.js noe davi)
```

Só mudou texto (legenda, pergunta)? Basta `node gerar-pdfs.js` — os desenhos já limpos ficam em `gerado/colorir/`.

## Acrescentar uma história nova

1. `historias.js`: um bloco com `id`, `titulo`, `ref`, 3 `legendas` (texto + versículo entre parênteses) e o `labirinto` (ícone e texto).
2. `cenas.txt`: uma linha com 2 cenas do filme. Formato `cena:tempo:cx:cy:altura`; use `cena:5:auto:0:720` para enquadrar os personagens sozinho.
   Para escolher a cena, veja os nomes `SC.<nome>` no HTML do filme. Teste uma cena com
   `node capturar-cenas.js <id> <cena>:5:auto:0:720` e olhe `brutos/<id>-<cena>.png` (e `-cor.png`, a versão colorida).
3. `desenhos.js`: um `D.<id> = () => ...` com o desenho próprio (e um ícone em `ICONES`, se precisar).
4. Palavras/perguntas: entram sozinhas se o jogo já tiver a história; senão, ponha `palavras:[...]` em `historias.js`.
5. Rode os comandos acima, olhe as páginas (por exemplo `pdftoppm -r 50 -png filmes/bonus/<id>.pdf /tmp/p`)
   e acrescente o card na lista `KITS` de `filmes/bonus.html` e a miniatura em `ARQUIVOS` de `filmes/sw.js` (aumente a `VERSAO`).

O tamanho em KB mostrado em `bonus.html` está escrito na lista `KB` da página; atualize se os PDFs mudarem muito.
