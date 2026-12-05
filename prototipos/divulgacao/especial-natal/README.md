# Especial de Natal da Lili

Vídeos de divulgação do Natal do Clubinho do Reino, com a Lili narrando sobre as cenas do filme `filmes/natal.html`.

| Arquivo | Formato | O que é |
|---|---|---|
| `especial-natal-youtube.mp4` | 1920x1080 | Versão longa: abertura, a história, "Você sabia?", a música e o final para os pais |
| `especial-natal-corte-abertura.mp4` | 1080x1920 | Abertura e o começo da história |
| `especial-natal-corte-voce-sabia.mp4` | 1080x1920 | As 3 curiosidades |
| `especial-natal-corte-musica.mp4` | 1080x1920 | O refrão com a letra na tela |
| `especial-natal-musica.wav` | áudio | A música "O Maior Presente". **Por enquanto é uma caixinha de música provisória** |
| `previa-*.png` | imagem | Folhas de contato para conferir os quadros |

## Como é feito

- `roteiro.json`: as falas da Lili, cenas do filme, versículos e cartazes. Cada vídeo final ("pecas") é uma sequência de segmentos.
- `letra.json`: a letra da música, com o tempo de cada linha e a cena do filme que aparece atrás.
- `audio.py`: voz da Lili (edge-tts, a mesma voz de `../formatos/gerar_audio.py`), caixinha de música por baixo e normalização (~ -16 LUFS).
- `palco.html`: o desenho de cada quadro (deitado e em pé).
- `render.js`: captura as cenas do filme (com `../formatos/capturar_cenas.js`) e desenha os quadros.
- `montar.py`: junta os segmentos nos vídeos finais, grava `montagem.json` e as prévias.

Para refazer tudo (de dentro desta pasta):

```bash
export SSL_CERT_FILE=/root/.ccr/ca-bundle.crt
for s in h-abertura h-historia h-vocesabia h-musica h-final v-abertura v-vocesabia v-refrao v-fim; do
  python3 audio.py $s && node render.js $s
done
python3 montar.py
```

(Para conferir só algumas fotos de um segmento: `QUADROS="1,5,10" node render.js h-historia` grava em `tmp/teste/`.)

## Trocar a música

A música final ("O Maior Presente") vai ser feita no Suno. Quando ela estiver pronta:

1. Ouça a música nova e acerte em `letra.json` o `ini` e o `fim` (segundos) de cada linha da letra.
   Se quiser, troque também a `cena` de cada linha e o trecho do corte vertical (`corte`: da linha `de` até a linha `ate`).
2. Rode, nesta pasta:

```bash
python3 trocar_musica.py /caminho/O-Maior-Presente.mp3
```

Ele normaliza a música (-16 LUFS) em `especial-natal-musica.wav`, redesenha só a parte da música (a letra no tempo novo)
e remonta `especial-natal-youtube.mp4` e `especial-natal-corte-musica.mp4`. Leva alguns minutos.

Se os tempos da letra continuarem os mesmos e você só quer trocar o som (mais rápido, não redesenha nada):

```bash
python3 trocar_musica.py /caminho/O-Maior-Presente.mp3 --rapido
```

Os outros pedaços do vídeo são reaproveitados de `tmp/seg/`; se essa pasta não existir (outro computador),
eles são recortados dos vídeos finais usando `montagem.json`.
