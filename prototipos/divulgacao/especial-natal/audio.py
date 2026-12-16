# Áudio do Especial de Natal da Lili, um segmento por vez (veja roteiro.json).
# Uso: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 audio.py <segmento>      ex.: h-historia
#      python3 audio.py musica-placeholder     (gera especial-natal-musica.wav: caixinha de música provisória da canção)
# Saída: tmp/seg/<segmento>.wav (48 kHz estéreo, ~ -16 LUFS) e tmp/seg/<segmento>.tempos.json (tempos das falas e a "boca" da Lili)
# Segmentos de falas: voz da Lili (edge-tts, a mesma do ../formatos/gerar_audio.py) + caixinha de música baixinha por baixo.
# Segmentos de música (h-musica, v-refrao): o áudio vem de especial-natal-musica.wav e os tempos da letra.json.
import json, os, subprocess, sys, hashlib, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..', '..'))
sys.path.insert(0, os.path.join(RAIZ, 'prototipos', 'fontes'))
LILI = ('pt-BR-ThalitaMultilingualNeural', '-4%', '+0Hz', {'fator': 1.16})
SR = 48000
TMP = os.path.join(AQUI, 'tmp'); SEG = os.path.join(TMP, 'seg'); VOZ = os.path.join(TMP, 'voz'); os.makedirs(SEG, exist_ok=True); os.makedirs(VOZ, exist_ok=True)

def le(arq):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', arq, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), dtype=np.float32).copy()

def grava(x, saida, lufs=-16):  # normaliza em duas passadas (pico -1.5 dB) e grava wav estéreo 48 kHz
    bruto = saida + '.bruto.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', bruto], input=x.astype(np.float32).tobytes(), check=True)
    normaliza(bruto, saida, lufs); os.remove(bruto)

def normaliza(ent, saida, lufs=-16, extra=''):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ent, '-af', (extra + ',' if extra else '') + 'loudnorm=I=%s:TP=-1.5:LRA=11:print_format=json' % lufs, '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    af = (extra + ',' if extra else '') + 'loudnorm=I=%s:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true,aresample=48000' % (
        lufs, j['input_i'], j['input_tp'], j['input_lra'], j['input_thresh'], j['target_offset'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ent, '-af', af, '-ar', '48000', '-ac', '2', saida], check=True)

def nota(m, L, decai=4.5, harm=.3):
    x = np.arange(L) / SR; fq = 440 * 2 ** ((m - 69) / 12)
    return ((np.sin(2 * np.pi * fq * x) + harm * np.sin(4 * np.pi * fq * x)) * np.exp(-x * decai)).astype(np.float32)

def caixinha(N, t0, t1, vol):  # a melodia de caixinha de música da Lili (mesma do ../formatos/gerar_audio.py)
    out = np.zeros(N, np.float32); notas = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 81, 79, 76, 74]
    tt = t0; n = 0
    while tt < t1:
        k = int(tt * SR); a = nota(notas[n % len(notas)], int(1.1 * SR)); out[k:k + len(a)] += a[:N - k]; tt += 0.42; n += 1
    return out / (np.abs(out).max() or 1) * vol

def jingle(N, t0, vol):  # sininhos subindo no cartão do título
    out = np.zeros(N, np.float32)
    for i, m in enumerate([72, 76, 79, 84, 88, 91]):
        k = int((t0 + i * .11) * SR); a = nota(m, int(1.6 * SR), 3.2, .5); out[k:k + len(a)] += a[:N - k]
    k = int((t0 + .75) * SR); a = sum(nota(m, int(2.4 * SR), 2.2, .4) for m in (84, 88, 91, 96)); out[k:k + len(a)] += a[:N - k] * .6
    return out / (np.abs(out).max() or 1) * vol

def carrega():
    return json.load(open(os.path.join(AQUI, 'roteiro.json'), encoding='utf-8'))

def falas_do(r, seg):  # expande "h-historia#3" (cópia de uma fala de outro segmento)
    out = []
    for f in r['segmentos'][seg]['falas']:
        if isinstance(f, str):
            s, i = f.split('#'); f = dict(r['segmentos'][s]['falas'][int(i)])
        out.append(dict(f))
    return out

def placeholder():
    """Caixinha de música provisória de 'O Maior Presente' (120 bpm, 2 compassos por linha da letra). Troque pela música do Suno (veja README)."""
    L = json.load(open(os.path.join(AQUI, 'letra.json'), encoding='utf-8')); total = L['duracao']; N = int(total * SR); out = np.zeros(N, np.float32)
    beat = 60 / L['bpm']; C, F, G, Am = [60, 64, 67], [65, 69, 72], [67, 71, 74], [57, 60, 64]
    prog = {'Verso': [[C, F], [G, C], [C, F], [G, C]], 'Refrão': [[C, F], [G, C], [F, G], [Am, C]], 'Final': [[F, C]]}
    def compasso(t0, ch, cheio, palmas):
        nonlocal out
        pad = [0, 2, 1, 2, 0, 2, 1, 2] if cheio else [0, 1, 2, 1]
        passo = beat / 2 if cheio else beat
        for i, g in enumerate(pad):  # caixinha (melodia em arpejo, uma oitava acima)
            k = int((t0 + i * passo) * SR); a = nota(ch[g] + 12 + (12 if (cheio and i == 4) else 0), int(1.0 * SR)) * (.9 if i % 2 == 0 else .6); out[k:k + len(a)] += a[:N - k]
        for b in (0, 2):  # baixo macio
            k = int((t0 + b * beat) * SR); a = nota(ch[0] - 24, int(1.2 * SR), 2.5, .15) * .55; out[k:k + len(a)] += a[:N - k]
        if palmas:  # palminhas suaves no 2 e no 4
            for b in (1, 3):
                k = int((t0 + b * beat) * SR); Lc = int(.09 * SR); rng = np.random.default_rng(int(k))
                cl = rng.standard_normal(Lc).astype(np.float32) * np.exp(-np.arange(Lc) / SR * 45); cl = np.diff(cl, prepend=0); out[k:k + Lc] += cl[:N - k] * .16
    linhas = L['linhas']
    # introdução, interlúdios e final: só a caixinha
    t = 0.0
    while t < linhas[0]['ini'] - .01: compasso(t, [C, G, F, G][int(t / (4 * beat)) % 4], False, False); t += 4 * beat
    cont = {}
    for i, ln in enumerate(linhas):
        p = ln['parte']; j = cont.get(p, 0) % len(prog[p]); cont[p] = cont.get(p, 0) + 1
        ch = prog[p][j]; compasso(ln['ini'], ch[0], p != 'Verso', p == 'Refrão'); compasso(ln['ini'] + 4 * beat * (ln['fim'] - ln['ini']) / (8 * beat), ch[1], p != 'Verso', p == 'Refrão')
        prox = linhas[i + 1]['ini'] if i + 1 < len(linhas) else total
        t = ln['fim']
        while t < prox - .5 and (prox - t) >= 4 * beat - .01: compasso(t, [C, G, F, C][int(t / (4 * beat)) % 4], False, False); t += 4 * beat
    fim = linhas[-1]['fim']; k = int(fim * SR); a = sum(nota(m, int(3.5 * SR), 1.2, .3) for m in (72, 76, 79, 84)) * .5; out[k:k + len(a)] += a[:N - k]
    fade = int(1.5 * SR); out[-fade:] *= np.linspace(1, 0, fade)
    # caixinha é provisória: fica um pouco mais baixa (-18 LUFS); a música nova entra em -16 (trocar_musica.py)
    grava(out, os.path.join(AQUI, L['arquivo']), -18); print('ok', L['arquivo'], total, 's')

def segmento_musica(seg):
    L = json.load(open(os.path.join(AQUI, 'letra.json'), encoding='utf-8')); arq = os.path.join(AQUI, L['arquivo'])
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq]).decode())
    linhas = L['linhas']
    if seg.startswith('h-'):
        a, b = 0.0, dur; idx = list(range(len(linhas)))
    else:
        c = L['corte']; idx = list(range(c['de'], c['ate'] + 1)); a = max(0, linhas[c['de']]['ini'] - c['antes']); b = min(dur, linhas[c['ate']]['fim'] + c['depois'])
    total = round(b - a, 3); fi, fo = (0.02, 1.0) if seg.startswith('h-') else (0.35, 0.9)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(total), '-i', arq, '-af', 'afade=t=in:d=%s,afade=t=out:st=%s:d=%s' % (fi, total - fo, fo), '-ar', '48000', '-ac', '2', os.path.join(SEG, seg + '.wav')], check=True)
    lin = [dict(linhas[i], ini=round(linhas[i]['ini'] - a, 3), fim=round(linhas[i]['fim'] - a, 3)) for i in idx]
    # cenas do filme atrás: introdução, uma por linha (até a próxima) e interlúdios
    sh = [{'ini': 0, 'cena': L['cenaIntro']}] if lin[0]['ini'] > 0.5 else []
    for i, ln in enumerate(lin):
        sh.append({'ini': max(0, ln['ini'] - .1), 'cena': ln['cena']})
        prox = lin[i + 1]['ini'] if i + 1 < len(lin) else total
        if i + 1 < len(lin) and prox - ln['fim'] >= 2: sh.append({'ini': ln['fim'], 'cena': L['cenaInterludio']})
    if not seg.startswith('h-'): sh[0]['ini'] = 0
    for k, s in enumerate(sh): s['dur'] = (sh[k + 1]['ini'] if k + 1 < len(sh) else total) - s['ini']
    json.dump({'tipo': 'musica', 'total': total, 'bpm': L['bpm'], 'linhas': lin, 'cenas': sh}, open(os.path.join(SEG, seg + '.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print('ok', seg, total, 's,', len(lin), 'linhas,', len(sh), 'cenas')

def segmento_falas(seg):
    from gerar_vozes_edge import gera
    r = carrega(); S = r['segmentos'][seg]; F = falas_do(r, seg)
    t = 0.12; partes = []
    for f in F:
        if f.get('modo') == 'titulo':
            f['ini'] = round(t, 3); f['dur'] = f['dur']; t += f['dur']; continue
        if f.get('fim'): t += 0.25
        arq = os.path.join(VOZ, hashlib.md5(f['t'].encode()).hexdigest()[:12] + '.mp3')
        if not os.path.exists(arq): gera(f['t'], LILI, arq)
        a = le(arq); nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - int(.03 * SR)): nz[-1] + int(.08 * SR)]
        f['ini'] = round(t, 3); f['dur'] = round(len(a) / SR, 3); partes.append((t, a)); t += len(a) / SR + f.get('pausa', 0.3)
    ult = F[-1]; total = ult['ini'] + ult['dur'] + (0 if ult.get('modo') == 'titulo' else 0.6)
    if ult.get('fim'): total = max(total + .3, ult['ini'] + S.get('fim_min', 2.4))
    total = round(total, 3); N = int(total * SR); voz = np.zeros(N, np.float32)
    for ini, a in partes: k = int(ini * SR); voz[k:k + len(a)] += a[:N - k]
    fr = SR // 30; env = np.array([float(np.sqrt(np.mean(voz[i:i + fr] ** 2))) if i < N else 0 for i in range(0, N, fr)])
    m = env.max() or 1; boca = [round(min(1, e / m * 1.7), 2) for e in env]
    mus = caixinha(N, 0, total, 0.075)
    for f in F:
        if f.get('modo') == 'titulo':  # no título: sininhos, e a caixinha some um pouco
            mus += jingle(N, f['ini'] + .15, 0.22)
    mix = voz + mus
    fade = int(.5 * SR); mix[-fade:] *= np.linspace(1, 0, fade); mix[:int(.03 * SR)] *= np.linspace(0, 1, int(.03 * SR))
    grava(mix, os.path.join(SEG, seg + '.wav'))
    json.dump({'tipo': 'falas', 'o': S['o'], 'selo': S.get('selo', ''), 'filme': r['filme'], 'total': total, 'falas': F, 'boca': boca},
              open(os.path.join(SEG, seg + '.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    for f in F: print('%6.2f %5.2f  %s' % (f['ini'], f['dur'], f.get('t', '[' + f.get('modo', '') + ']')))
    print(seg, 'total', total, 's')

if __name__ == '__main__':
    seg = sys.argv[1]
    if seg == 'musica-placeholder': placeholder()
    elif carrega()['segmentos'][seg].get('tipo') in ('musica', 'refrao'): segmento_musica(seg)
    else: segmento_falas(seg)
