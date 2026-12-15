"""Transforma as capturas em contorno (brutos/*.png) em desenhos de colorir limpos (gerado/colorir/*.png)
e grava as miniaturas de filmes/bonus/<id>.png (1º desenho de cada história).
- fundo branco, só preto e branco
- tira pontinhos e anéis soltos (confete, brilhos)
- fecha falhas pequenas nas linhas
Uso: python3 limpar-linhas.py [id ...]   (sem id = todas as histórias)"""
import glob, os, sys
import cv2, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
SAI = os.path.join(AQUI, 'gerado', 'colorir'); os.makedirs(SAI, exist_ok=True)
lista = []
for linha in open(os.path.join(AQUI, 'cenas.txt'), encoding='utf-8'):
    if linha.startswith('#') or not linha.strip(): continue
    h, *cenas = linha.split()
    if sys.argv[1:] and h not in sys.argv[1:]: continue
    lista += [os.path.join(AQUI, 'brutos', f"{h}-{c.split(':')[0]}.png") for c in cenas]
for f in lista:
    im = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if im.shape[2] == 4:  # transparente -> branco
        a = im[:, :, 3:4] / 255.0
        im = (im[:, :, :3] * a + 255 * (1 - a)).astype(np.uint8)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    tinta = (g < 128).astype(np.uint8)
    tinta = cv2.morphologyEx(tinta, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(tinta, 8)
    for i in range(1, n):
        x, y, w, h, area = st[i]
        pequeno = max(w, h) < 70
        anel = area / float(w * h) < 0.62
        if (pequeno and anel) or area < 120:   # anelzinho solto ou sujeirinha
            tinta[lab == i] = 0
    # margem branca de 1 linha nas bordas (o desenho é recortado pela moldura da página)
    out = np.where(tinta > 0, 0, 255).astype(np.uint8)
    nome = os.path.basename(f)
    cv2.imwrite(os.path.join(SAI, nome), out, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    print('ok', nome)

# miniaturas para a página filmes/bonus.html: o 1º desenho de cada história
MINI = os.path.join(AQUI, '..', '..', 'filmes', 'bonus'); os.makedirs(MINI, exist_ok=True)
for linha in open(os.path.join(AQUI, 'cenas.txt'), encoding='utf-8'):
    if linha.startswith('#') or not linha.strip(): continue
    h, *cenas = linha.split()
    if sys.argv[1:] and h not in sys.argv[1:]: continue
    im = cv2.imread(os.path.join(SAI, f"{h}-{cenas[0].split(':')[0]}.png"), cv2.IMREAD_GRAYSCALE)
    mini = cv2.resize(im, (360, round(360 * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_AREA)
    mini = (np.round(mini / 85) * 85).astype(np.uint8)  # 4 tons de cinza: arquivo pequeno
    cv2.imwrite(os.path.join(MINI, h + '.png'), mini, [cv2.IMWRITE_PNG_COMPRESSION, 9])
    print('mini', h)
