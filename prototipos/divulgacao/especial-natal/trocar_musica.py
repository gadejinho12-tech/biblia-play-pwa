# Troca a música "O Maior Presente" (a caixinha provisória) pela versão final (ex.: a do Suno) nos vídeos do Especial de Natal.
# Uso (nesta pasta):
#   1) acerte os tempos de cada linha da letra em letra.json ('ini'/'fim', em segundos a partir do começo da música nova)
#   2) python3 trocar_musica.py /caminho/O-Maior-Presente.mp3            -> refaz o pedaço da música (letra + cenas) e remonta os vídeos
#      python3 trocar_musica.py /caminho/O-Maior-Presente.mp3 --rapido   -> só troca o áudio (mantém o vídeo da letra como está; use se os tempos não mudaram)
# O que faz: normaliza a música nova (-16 LUFS) em especial-natal-musica.wav, recorta o refrão do corte vertical (letra.json "corte"),
# redesenha os segmentos h-musica e v-refrao (sem --rapido) e remonta especial-natal-youtube.mp4 e especial-natal-corte-musica.mp4.
# Os outros segmentos são reaproveitados de tmp/seg/; se não existirem (ex.: outro computador), são recortados dos vídeos finais (montagem.json).
import json, os, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); SEG = os.path.join(AQUI, 'tmp', 'seg'); os.makedirs(SEG, exist_ok=True)
MUSICA = ('h-musica', 'v-refrao')

def roda(*cmd): print('>', ' '.join(cmd)); subprocess.run(cmd, check=True, cwd=AQUI)

def recorta(nome, info):  # tira um segmento de dentro de um vídeo final (o segmento começa num quadro-chave)
    mp4 = os.path.join(AQUI, nome + '.mp4'); s = info['segmento']; t = info['quadro_ini'] / 30; d = info['quadros'] / 30
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.4f' % t, '-i', mp4, '-frames:v', str(info['quadros']), '-map', '0:v',
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30', '-g', '300', '-profile:v', 'high', '-level', '4.1', os.path.join(SEG, s + '.mp4')], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % t, '-t', '%.3f' % d, '-i', mp4, '-map', '0:a', '-ar', '48000', '-ac', '2', os.path.join(SEG, s + '.wav')], check=True)
    print('recortado', s, 'de', nome)

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; rapido = '--rapido' in sys.argv
    if not args: sys.exit('uso: python3 trocar_musica.py musica.mp3 [--rapido]')
    nova = os.path.abspath(args[0]); L = json.load(open(os.path.join(AQUI, 'letra.json'), encoding='utf-8'))
    sys.path.insert(0, AQUI); from audio import normaliza
    normaliza(nova, os.path.join(AQUI, L['arquivo']), -16)
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(AQUI, L['arquivo'])]).decode())
    L['duracao'] = round(dur, 2); json.dump(L, open(os.path.join(AQUI, 'letra.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('música nova: %.2f s' % dur)
    R = json.load(open(os.path.join(AQUI, 'roteiro.json'), encoding='utf-8')); M = json.load(open(os.path.join(AQUI, 'montagem.json')))
    pecas = [p for p, segs in R['pecas'].items() if any(s in MUSICA for s in segs)]
    for p in pecas:  # garante os outros pedaços (e, no --rapido, o vídeo antigo da música)
        for info in M[p]:
            s = info['segmento']; tem = all(os.path.exists(os.path.join(SEG, s + x)) for x in ('.mp4', '.wav'))
            if not tem and (s not in MUSICA or rapido): recorta(p, info)
    for s in MUSICA:
        roda('python3', 'audio.py', s)
        if not rapido: roda('node', 'render.js', s)
        else:
            from montar import quadros
            q = quadros(os.path.join(SEG, s + '.mp4')); t = json.load(open(os.path.join(SEG, s + '.tempos.json')))['total']
            if abs(q / 30 - t) > 0.5: print('ATENÇÃO: %s tem %.1f s de vídeo e %.1f s de música: rode sem --rapido para refazer a letra' % (s, q / 30, t))
    roda('python3', 'montar.py', *pecas)
