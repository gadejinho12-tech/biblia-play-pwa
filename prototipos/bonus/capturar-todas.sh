#!/bin/bash
# Captura todas as cenas de cenas.txt (contorno + cor). Precisa do servidor: (cd ../.. && python3 -m http.server 8765)
cd "$(dirname "$0")"
grep -v '^#' cenas.txt | while read -r hist rest; do [ -z "$hist" ] && continue; OW=${OW:-1600} OH=${OH:-1950} node capturar-cenas.js $hist $rest; done
