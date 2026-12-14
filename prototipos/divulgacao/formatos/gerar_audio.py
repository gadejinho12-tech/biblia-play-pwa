# Áudio dos vídeos de teste (formatos): voz da Lili (edge-tts) e/ou a narração do próprio filme,
# trilha suave por baixo, tempos de cada fala e a "boca" da Lili (volume por quadro, 30 fps).
# Uso: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 gerar_audio.py jonas-1-voce-sabia
# Saída: tmp/<nome>.wav (mix final ~ -16 LUFS) e tmp/<nome>.tempos.json
import json, os, re, subprocess, sys, base64, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..', '..'))
sys.path.insert(0, os.path.join(RAIZ, 'prototipos', 'fontes'))
from gerar_vozes_edge import gera, duracao
LILI = ('pt-BR-ThalitaMultilingualNeural', '-4%', '+0Hz', {'fator': 1.16})
# "voz" no roteiro: lili (padrão, vídeos para as crianças) ou pais (narradora adulta, calma, velocidade normal)
VOZES = {'lili': LILI, 'pais': ('pt-BR-FranciscaNeural', '+0%', '+0Hz', None)}
SR = 48000
nome = sys.argv[1]; d = json.load(open(os.path.join(AQUI, nome + '.json'), encoding='utf-8'))
tmp = os.path.join(AQUI, 'tmp', nome); os.makedirs(tmp, exist_ok=True)
VOZ = VOZES[d.get('voz', 'lili')]
chave = lambda t: t if VOZ is LILI else VOZ[0] + VOZ[1] + '|' + t  # cache da fala (a da Lili continua só o texto)

def le(arq):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', arq, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), dtype=np.float32)

def rec_do_filme(chave, saida):  # narração gravada que está dentro do filme (data URI)
    if os.path.exists(saida): return
    s = open(os.path.join(RAIZ, 'filmes', d.get('filme', 'jonas') + '.html'), encoding='utf-8').read()
    m = re.search(r'"%s":\s*"data:audio/[a-z0-9]+;base64,([^"]+)"' % re.escape(chave), s)
    open(saida, 'wb').write(base64.b64decode(m.group(1)))

t = 0.12; partes = []
for i, f in enumerate(d['falas']):
    arq = os.path.join(tmp, '%02d.mp3' % i)
    if f.get('rec'): rec_do_filme(f['rec'], arq)
    elif not os.path.exists(arq) or open(arq + '.txt', encoding='utf-8').read() != chave(f['t']) if os.path.exists(arq + '.txt') else True:
        gera(f['t'], VOZ, arq); open(arq + '.txt', 'w', encoding='utf-8').write(chave(f['t']))
    a = le(arq)
    # corta silêncio do começo/fim (deixa o ritmo mais esperto)
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - int(.03 * SR)): nz[-1] + int(.08 * SR)]
    if f.get('fim'): t += 0.25  # respiro antes do cartão final
    f['ini'] = round(t, 3); f['dur'] = round(len(a) / SR, 3); partes.append((t, a, not f.get('rec')))
    t += len(a) / SR + f.get('pausa', 0.3)
fim = d['falas'][-1]; CAUDA = d.get('fim_cauda', 0.9)  # silêncio depois da última fala (curto = o loop volta logo para o gancho)
total = max(fim['ini'] + fim['dur'] + CAUDA, fim['ini'] + d.get('fim_min', 2.4)); d['total'] = round(total, 2)
N = int(total * SR); voz = np.zeros(N, np.float32); lili = np.zeros(N, np.float32)
for ini, a, eh_lili in partes:
    k = int(ini * SR); voz[k:k + len(a)] += a[:N - k]
    if eh_lili: lili[k:k + len(a)] += a[:N - k]
# boca da Lili: volume por quadro (30 fps), só da voz dela
fr = SR // 30; env = np.array([float(np.sqrt(np.mean(lili[i:i + fr] ** 2))) if i < N else 0 for i in range(0, N, fr)])
m = env.max() or 1; d['boca'] = [round(min(1, e / m * 1.7), 2) for e in env]

def caixinha(t0, t1, vol):  # a melodia de caixinha de música da Lili (mesma ideia do gerar_audio.py antigo)
    out = np.zeros(N, np.float32); notas = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 81, 79, 76, 74]
    tt = t0; n = 0
    while tt < t1:
        fq = 440 * 2 ** ((notas[n % len(notas)] - 69) / 12); L = int(1.1 * SR); x = np.arange(L) / SR
        nota = (np.sin(2 * np.pi * fq * x) + .3 * np.sin(4 * np.pi * fq * x)) * np.exp(-x * 4.5)
        k = int(tt * SR); out[k:k + L] += nota[:N - k]; tt += 0.42; n += 1
    return out / (np.abs(out).max() or 1) * vol

MOOD = {'tempestade_j': [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 58], [40, 47, 52, 56]],
        'calmo': [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]],
        'mergulho': [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], 'peixe': [[50, 57, 62], [48, 55, 60], [46, 53, 58], [45, 52, 57]]}
def pads(t0, t1, humor, vol):  # acordes suaves como os do filme
    out = np.zeros(N, np.float32); tt = t0; n = 0
    while tt < t1:
        ch = MOOD[humor][n % 4]; L = int(4.6 * SR); x = np.arange(L) / SR
        env_ = np.minimum(x / (4.6 * .35), 1) * np.clip((4.8 - x) / (4.8 * .6), 0, 1)
        s = sum(np.sin(2 * np.pi * 440 * 2 ** ((nn - 69) / 12) * x * (1 + det)) for nn in ch for det in (-.0035, .0035))
        k = int(tt * SR); out[k:k + L] += (s * env_ / len(ch))[:N - k]; tt += 3.8; n += 1
    return out / (np.abs(out).max() or 1) * vol

mus = np.zeros(N, np.float32)
if d['musica'] == 'caixinha':
    mus += caixinha(0, total, 0.085)
elif d['musica'] == 'suave':  # vídeos para os pais: acordes calmos o tempo todo, caixinha bem baixinha no cartão final
    mus += pads(0, total, 'calmo', 0.06)
    mus += caixinha(fim['ini'] - .3, total, 0.045) * np.clip((np.arange(N) / SR - (fim['ini'] - .3)) / .5, 0, 1)
else:  # trecho do filme: acordes de cada cena + chuva na tempestade, caixinha no cartão final
    fl = d['falas']
    for i, f in enumerate(fl):
        if f.get('fim'): continue
        a = 0 if i == 0 else f['ini'] - .2; b = fl[i + 1]['ini']
        seg = pads(a, b + 1.2, f['humorMusica'], 0.07); w = np.zeros(N, np.float32); ka, kb = int(a * SR), min(N, int((b + 1.2) * SR))
        w[ka:kb] = 1; ramp = int(.6 * SR); w[ka:ka + ramp] *= np.linspace(0, 1, ramp) if i else 1; w[kb - ramp:kb] *= np.linspace(1, 0, ramp)
        mus += seg * w
        if f['humorMusica'] == 'tempestade_j':
            rng = np.random.default_rng(1); ru = rng.standard_normal(N).astype(np.float32); ru = np.diff(ru, prepend=0)  # chiado agudo = chuva
            mus += ru / np.abs(ru).max() * 0.035 * w
    mus += caixinha(fim['ini'] - .3, total, 0.085) * np.clip((np.arange(N) / SR - (fim['ini'] - .3)) / .5, 0, 1)
mix = voz + mus
fade = int(min(.8, CAUDA) * SR); mix[-fade:] *= np.linspace(1, 0, fade); mix[:int(.02 * SR)] *= np.linspace(0, 1, int(.02 * SR))
bruto = os.path.join(tmp, 'mix_bruto.wav'); saida = os.path.join(AQUI, 'tmp', nome + '.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', bruto], input=mix.astype(np.float32).tobytes(), check=True)
# normaliza em duas passadas (~ -16 LUFS, pico -1.5 dB)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', bruto, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
af = 'loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true,aresample=48000' % (j['input_i'], j['input_tp'], j['input_lra'], j['input_thresh'], j['target_offset'])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-af', af, '-ar', '48000', '-ac', '2', saida], check=True)
json.dump(d, open(os.path.join(AQUI, 'tmp', nome + '.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
for f in d['falas']: print('%6.2f %5.2f  %s' % (f['ini'], f['dur'], f['t']))
print('total', round(total, 2), 's')
