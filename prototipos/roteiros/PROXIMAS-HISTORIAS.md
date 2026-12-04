# Próximas histórias do Clubinho do Reino (sugestões, ainda NÃO produzir)

Combinado com o dono em 04/12/2026: só guardar os temas. A produção começa quando ele pedir.
Fluxo de cada história: roteiro + 3 fases do jogo → aprovação do dono → filme, vozes, jogo, kit para imprimir → vídeo "Você sabia?" para as redes → teste → publicar.

## Prioridade (já prometidas na estante/página ou já com vídeo antigo da Lili)
| História | Base | Ideia de jogo (3 fases diferentes) |
|---|---|---|
| Daniel na cova dos leões (AT) | Daniel 6 | orar 3 vezes na janela · acalmar os leões · o anjo fecha a boca dos leões |
| Moisés e o mar aberto (AT) | Êxodo 14 | guiar o povo no deserto · abrir o mar (deslizar) · atravessar no chão seco |
| Ester, a rainha corajosa (AT) | Ester 2–8 | vestir a rainha · caminho até o rei · o cetro de ouro (memória) |
| O bom samaritano (NT) | Lucas 10 | curativos · levar o homem no burrinho · a hospedaria |
| Jesus e as crianças (NT) | Marcos 10 | juntar as crianças até Jesus · abraços e bênçãos · desenhar seu rostinho com Jesus |
| O filho que voltou (NT) | Lucas 15 | cuidar dos porquinhos · caminho de volta · preparar a festa |
| A pesca maravilhosa (NT) | Lucas 5 | jogar as redes · pescar · encher os dois barcos (contar) |

## Datas especiais
- **Páscoa: Jesus vive!** (Lucas 24) — Páscoa 2027 é 28/03: filme pronto até o começo de março. Tratamento suave (túmulo vazio, alegria).
- **Dia das Crianças**: "Jesus e as crianças".

## Mais ideias
- AT: A Torre de Babel (Gn 11) · Abraão e as estrelas (Gn 15) · José e a túnica colorida (Gn 37–45) · Bebê Moisés no cestinho (Êx 2) · As muralhas de Jericó (Js 6) · Samuel ouve a voz de Deus (1Sm 3) · Elias e os corvos (1Rs 17)
- NT: O casamento em Caná (Jo 2) · O cego Bartimeu (Mc 10) · O semeador (Mt 13) · A casa na rocha (Mt 7) · O menino Jesus no templo (Lc 2) · A viúva e a moedinha (Mc 12)

## Ordem sugerida
Daniel → Moisés → Ester → Páscoa (até março) → Bom samaritano, Filho pródigo, Pesca, Jesus e as crianças, José, Jericó…

---

# Padrão de produção (vale para TODAS as histórias novas)

**Mesmo modelo, mesmas vozes, só português do Brasil, narração no mesmo estilo.**

## Filme
- Mesmo motor e visual dos filmes atuais (gerados a partir de filmes/natal.html, como ovelha/paes/zaqueu/rute): abertura com câmera de longe + musiquinha + nome do lugar, 4 capítulos, ~2 min, versículo em cada fala, tela de resumo (lição, versículo, "Para conversar em família").
- Jogo com 3 fases DIFERENTES entre si, ninguém perde, testado com toque em celular deitado/em pé, tablet e computador.
- Kit para imprimir (capa, colorir, caça-palavras, quiz, labirinto, respostas) — prototipos/bonus/.
- Entrar no sitemap.xml (se for público) e no cache (filmes/sw.js).

## Vozes (só pt-BR, nada de sotaque de outro idioma)
- Narradora: **pt-BR-FranciscaNeural** (a mesma de sempre).
- Deus: Antônio com o efeito de sempre (fator .9 + eco).
- Homens: **pt-BR-AntonioNeural** (variar com o fator de tom para diferenciar personagens: mais grave para adultos/reis, mais agudo para jovens).
- Mulheres e meninas: **pt-BR-ThalitaMultilingualNeural** (Maria, Rute, Ester…), sempre falando português.
- Crianças/meninos: Antônio com fator agudo (ex.: 1.25–1.3).
- Lili (vídeos das redes): Thalita com fator 1.16.
- **NÃO usar en-US-BrianMultilingualNeural** em personagens novos (é voz americana falando português; pode soar estrangeira). Os filmes antigos que usam Brian (Noé, Davi, Jonas, José, Pedro, Filipe, Menino, Pastor, Zaqueu) podem ser regravados com Antônio quando o dono quiser.
- Volume igualado (loudnorm), mesma velocidade da narração dos filmes atuais.

## Vídeos para as redes (TikTok, Reels, YouTube Shorts)
- Modelo aprovado: **"Você sabia?"** (15–22 s, vertical 1080x1920): gancho nos 2 primeiros segundos, cenas do filme, Lili no canto narrando, legendas grandes, versículo, e final falando com os pais: "Papai e mamãe: o filme completo e o jogo d… estão no Clubinho do Reino!".
- Ferramentas: prototipos/divulgacao/formatos/ (modelo-<id>.json → gerar_audio.py → fazer_video.js → previa.sh).
- Nunca citar quantos filmes/histórias existem; sem preço; sem urgência falsa; falar com os pais.
- O mesmo vídeo vai para TikTok, Reels e YouTube Shorts.

## Depois (a decidir)
- Vídeos maiores (história mais longa, 2–5 min) para YouTube e TikTok — testar e ver qual formato viraliza mais.
