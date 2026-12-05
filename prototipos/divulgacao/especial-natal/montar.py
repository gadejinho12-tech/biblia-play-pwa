# Junta os segmentos (tmp/seg/<segmento>.mp4 + .wav) nos vídeos finais do Especial de Natal (lista "pecas" do roteiro.json).
# Uso: python3 montar.py [peca ...]        (sem argumento: todas)
# O vídeo é emendado sem recodificar (cada segmento começa num quadro-chave); o áudio é emendado em wav e codificado uma vez só (AAC).
# Grava montagem.json (onde começa cada segmento em cada vídeo final: é o que o trocar_musica.py usa) e a folha de contato previa-<peca>.png.
import json, os, subprocess, sys, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SEG = os.path.join(AQUI, 'tmp', 'seg'); SR = 48000

def quadros(mp4):
    return int(subprocess.check_output(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', mp4]).decode().strip().strip(','))

def le_wav(arq):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', arq, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']), dtype=np.float32).reshape(-1, 2)

def previa(nome, n):
    from PIL import Image, ImageDraw
    mp4 = os.path.join(AQUI, nome + '.mp4'); d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).decode())
    ims = []; tmp = os.path.join(AQUI, 'tmp', 'previa'); os.makedirs(tmp, exist_ok=True)
    for i in range(n):
        t = round(0.4 + (d - 0.8) * i / (n - 1), 2); f = os.path.join(tmp, '%s-%02d.png' % (nome, i))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', mp4, '-frames:v', '1', f], check=True)
        im = Image.open(f).convert('RGB'); w = 480 if im.width > im.height else 270; im = im.resize((w, int(im.height * w / im.width)))
        dr = ImageDraw.Draw(im); dr.rectangle([0, 0, 92, 30], fill='black'); dr.text((6, 6), '%.1fs' % t, fill='white', font_size=20); ims.append(im)
    cols = 4 if ims[0].width > ims[0].height else 6; rows = (len(ims) + cols - 1) // cols
    g = Image.new('RGB', (cols * ims[0].width, rows * ims[0].height))
    for k, im in enumerate(ims): g.paste(im, ((k % cols) * im.width, (k // cols) * im.height))
    g.save(os.path.join(AQUI, 'previa-' + nome + '.png'))

def monta(nome, segs, mont):
    lista = os.path.join(SEG, nome + '.lista.txt'); partes = []; info = []; q0 = 0
    with open(lista, 'w') as fl:
        for s in segs:
            mp4 = os.path.join(SEG, s + '.mp4'); n = quadros(mp4); fl.write("file '%s'\n" % mp4)
            a = le_wav(os.path.join(SEG, s + '.wav')); L = n * SR // 30
            a = a[:L] if len(a) >= L else np.vstack([a, np.zeros((L - len(a), 2), np.float32)])
            partes.append(a); info.append({'segmento': s, 'quadro_ini': q0, 'quadros': n}); q0 += n
    v = os.path.join(SEG, nome + '.video.mp4'); w = os.path.join(SEG, nome + '.audio.wav'); out = os.path.join(AQUI, nome + '.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', v], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', w], input=np.vstack(partes).astype(np.float32).tobytes(), check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', w, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000',
                    '-movflags', '+faststart', out], check=True)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    mont[nome] = info; print('ok %s.mp4  %.2f s  %d quadros  %.1f LUFS  pico %.1f dBTP' % (nome, q0 / 30, q0, float(j['input_i']), float(j['input_tp'])))
    previa(nome, 16 if q0 > 60 * 30 else 12)

if __name__ == '__main__':
    R = json.load(open(os.path.join(AQUI, 'roteiro.json'), encoding='utf-8'))
    arq = os.path.join(AQUI, 'montagem.json'); mont = json.load(open(arq)) if os.path.exists(arq) else {}
    for nome in (sys.argv[1:] or R['pecas']): monta(nome, R['pecas'][nome], mont)
    json.dump(mont, open(arq, 'w'), indent=1)
