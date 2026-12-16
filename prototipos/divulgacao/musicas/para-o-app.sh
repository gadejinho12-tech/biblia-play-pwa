#!/usr/bin/env bash
# Leva o vídeo de uma música para o app (seção "Cante com a Lili" da estante).
#
#   prototipos/divulgacao/musicas/para-o-app.sh <musica> [segundo-da-capa]
#   ex.: prototipos/divulgacao/musicas/para-o-app.sh vem-pro-clubinho 2
#
# Lê    prototipos/divulgacao/musicas/<musica>.mp4       (1080x1920, o vídeo das redes)
# Grava filmes/musicas/<musica>.mp4                      (720x1280, H.264 + AAC 128k, leve para celular)
#       filmes/musicas/<musica>.jpg                      (capa: um quadro do vídeo, padrão aos 2 s)
#
# Depois: em filmes/musicas-dados.js, ponha disponivel: true e a duracao (o script mostra),
# e aumente a VERSAO de filmes/sw.js. Os vídeos NÃO entram na lista ARQUIVOS do sw.js (são grandes);
# a capa (.jpg) entra.
# Para deixar menor (ou mais bonito), mude a qualidade: CRF=28 ... (padrão 26; maior = menor e mais borrado).
set -euo pipefail

musica="${1:-}"
capa_seg="${2:-2}"
if [[ -z "$musica" ]]; then
  echo "uso: $0 <musica> [segundo-da-capa]   (ex.: $0 vem-pro-clubinho 2)" >&2
  exit 1
fi

aqui="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
raiz="$(cd "$aqui/../../.." && pwd)"
origem="$aqui/$musica.mp4"
destino="$raiz/filmes/musicas"
crf="${CRF:-26}"

if [[ ! -f "$origem" ]]; then
  echo "não achei $origem (grave antes com: node render.js $musica)" >&2
  exit 1
fi
command -v ffmpeg >/dev/null || { echo "precisa do ffmpeg" >&2; exit 1; }
mkdir -p "$destino"

echo "→ vídeo: $destino/$musica.mp4 (720x1280, crf $crf)"
ffmpeg -hide_banner -loglevel error -y -i "$origem" \
  -vf "scale=720:1280:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf "$crf" -profile:v high -level 3.1 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 2 -ar 44100 \
  -movflags +faststart \
  "$destino/$musica.mp4"

echo "→ capa:  $destino/$musica.jpg (quadro aos ${capa_seg}s)"
ffmpeg -hide_banner -loglevel error -y -ss "$capa_seg" -i "$origem" -frames:v 1 \
  -vf "scale=720:1280:flags=lanczos" -q:v 4 \
  "$destino/$musica.jpg"

dur="$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$destino/$musica.mp4")"
seg="$(printf '%.0f' "$dur")"
printf '\nPronto. Tamanhos: vídeo %s, capa %s\n' \
  "$(du -h "$destino/$musica.mp4" | cut -f1)" "$(du -h "$destino/$musica.jpg" | cut -f1)"
printf "Duração: %d:%02d  → em musicas-dados.js: duracao: '%d:%02d'\n" $((seg / 60)) $((seg % 60)) $((seg / 60)) $((seg % 60))
echo "Olhe a capa: se não ficou bonita, rode de novo com outro segundo (ex.: $0 $musica 3.5)."
