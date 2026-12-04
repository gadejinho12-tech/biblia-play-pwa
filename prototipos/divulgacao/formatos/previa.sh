#!/bin/bash
# Folha de contato: 8 quadros do vídeo, com o tempo de cada um. Uso: ./previa.sh jonas-1-voce-sabia  -> previa-jonas-1-voce-sabia.png
n=$1; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $n.mp4)
args=(); f=""
for i in 0 1 2 3 4 5 6 7; do t=$(python3 -c "print(round(0.05+$d*$i/7.6,2))"); args+=(-ss $t -i $n.mp4); f="$f[$i:v]scale=360:-1,drawtext=text='${t}s':x=10:y=10:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6[v$i];"; done
ffmpeg -v error -y "${args[@]}" -filter_complex "${f}[v0][v1][v2][v3][v4][v5][v6][v7]xstack=inputs=8:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0" -frames:v 1 previa-$n.png
