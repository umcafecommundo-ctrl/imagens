# Kit REMOTION — Anima Futebol e Curiosidades da IA (desde 29/11/2026, decisão do Luis)

> **CORREÇÃO DO KIT EM 05/12/2026 (pedido do Luis, vale para o Anima Futebol e o Curiosidades da IA):**
> o cabelo comprido (`penteado: 'longo'`) fica SEMPRE ATRÁS do corpo/camisa (componente `CabeloTras`, já desenhado
> pela `<Pessoa>` e pelo `<Close>` antes do tronco) e os braços parados ficam AO LADO do corpo, na frente do tronco,
> nunca escondidos atrás dele. Não desenhe cabelo comprido por cima do tronco nem braços atrás do corpo em cenas próprias.

Pedido do Luis em 29/11/2026: **as animações dos dois canais passam a ser feitas no Remotion** (vídeo em React/SVG, vetorial, com movimento de mola),
no lugar das cenas em Python do `curiosidades/desenho/motor.py`. A voz, a mixagem de áudio (efeitos, trilha) e todas as regras de roteiro,
visual, fatos, legendas e publicação continuam as mesmas da ROTINA.md (futebol) e da curiosidades/desenho/LEIA.md (fábulas). Muda só **onde se desenha**.

Exemplos completos (copie e reescreva):
- futebol: `remotion/exemplos/futebol-especial-tetra/` (historia.py + cenas.jsx; 15 cenas: sala, TV, rádio em sépia, telão, troféus, rua, coletiva, gol)
- fábula: `remotion/exemplos/fabula-ceu-dos-obrigados/` (historia.py + cenas.jsx; Lipe, família, closes, moral; vertical E horizontal)

## Passo a passo de um post
```bash
npm ci --prefix remotion            # 1x por sessão (~15 s); instala o Remotion travado no package-lock
pip install --break-system-packages edge-tts pillow numpy
P=futebol/AAAA-MM-DD-HHhMM          # ou curiosidades/AAAA-MM-DD-fabula
mkdir -p $P && cp remotion/exemplos/<exemplo>/{historia.py,cenas.jsx} $P/
# historia.py: LINES, CAPTXT (futebol), FALA_TIKTOK, CTA_TEXTO, CTA_PALAVRA, SELO, CHAVES, SFX, TRILHA/MUSICA, CHECK (SEM cenas em Python)
python3 curiosidades/desenho/motor.py narrar $P        # voz Antonio (ou eleven.py para a ElevenLabs) -> falas.json + voz/l*.wav
# cenas.jsx: 1 função por frase (LINES), escrita com o kit (abaixo)
node remotion/render.mjs $P stills     # -> $P/conferir_cenas.jpg  (ABRA com Read e corrija)
node remotion/render.mjs $P quadro <cena> <quadro_local>   # -> $P/quadro.jpg (1 quadro grande)
node remotion/render.mjs $P tudo       # -> conferir_cenas.jpg, capa.jpg (quadro 3), video_tiktok.mp4 (história + cartão final), conferir_video.jpg
node remotion/render.mjs $P tudo --h   # versão HORIZONTAL 1920x1080 em ${P}-h/ (fábula: YouTube normal). Mesmas cenas, mesmo áudio.
```
- `render.mjs` roda sozinho o `curiosidades/desenho/remotion_prep.py` (tempo de cada cena/palavra -> `tempos.json`; voz+efeitos+trilha -> `voz/mix.wav`,
  mesma mixagem do motor antigo, com `SFX(s)`, `TRILHA`, `MUSICA`, `STING`). `--sem-prep` pula essa etapa (use se só mudou cenas.jsx).
- O render leva ~1 min a cada 12 s de vídeo (80 s ≈ 6-7 min): rode com timeout 600000. O vídeo sai com ~5-6 MB a cada 10 s (CRF 23).
- Desde 02/12/2026 o render usa 1 aba do Chromium (concorrência 1): com 2 abas saíam quadros soltos com faixas repetidas (céu/parede em tiras),
  sobretudo em cenas com transparência. Fica ~2x mais lento (2,5 min de vídeo ≈ 30 min): rode em segundo plano. `RENDER_CONC=2` volta ao antigo.
- Se a voz mudar (LINES), narre de novo. Se só mudou o desenho, `--sem-prep`.
- O resultado imprime "ok (sem quadro parado ou preto)". `video_tiktok.mp4` é o que vai para as redes (como antes). Não existe mais video_youtube.mp4.
- **Reserva**: se o Remotion falhar 2 vezes (npm, Chromium, erro de bundle que não se resolve), faça o post do jeito antigo (historia.py com
  SCENES em Python + `motor.py stills/render/final`, como nos posts até 28/11/2026) e avise o Luis com PushNotification.

## O contrato do cenas.jsx
```jsx
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, wt, boca, ...} from '../kit';   // SEMPRE '../kit'
const s0 = (f) => (<Palco cam={[1104, 1150, 1.2]} luz="vivo"> ...SVG no palco... </Palco>);   // f = quadro local da cena (30 fps)
export const CENAS = [s0, s1, ...];   // 1 por frase de LINES, na mesma ordem. O cartão final reaproveita a última cena.
```
- Cada cena devolve JSX: um `<Palco>` (desenho em SVG) e, por cima, textos de tela (`<Texto>`, `<Selo>`, `<Moral>`, `<Balao>`, `<Close>`).
- **Não use hooks** (useState, useVideoConfig...) dentro das funções de cena. Para saber se é horizontal: `V(valor_vertical, valor_horizontal)`.
- Sincronia: `wt(si, 'palavra', n=0)` = quadro local em que a voz diz a palavra (acento tanto faz). Faça a ação 0-3 quadros ANTES (`wt(...) - 3`).
  Se a palavra não existir na fala, o render para com a lista de palavras daquela frase (corrija o texto do wt).
- `boca(si, f, 'primeira', 'ultima')` = boca que mexe com a voz (personagem que fala).
- Matemática: `ramp(f, a, b)` 0..1, `smooth`, `easeOut`, `lerp`, `pop(f, f0)` (entra com pulo), `pulse(f, f0, dur)`, `kick(f, f0, amp)` (tremida de impacto
  para cy/roll), `mola(f, f0)`, `rnd('semente')` (aleatório fixo, NUNCA Math.random), `camClose(f, z0, z1, f0)`.

## Palco e câmera
- TODO cenário desenha num palco SVG de **2208 x 2208** (como o palco quadrado da fábula). Interiores: chão em y=1560 (pés em pé ≈1640-1820);
  rua/quintal/pátio: pés ≈1780-1800; estádio: gramado a partir de y=1500, jogadores em primeiro plano com pés ≈1950-2080 e h≈760-900.
- `<Palco cam={[cx, cy, zv, zh, roll]} luz="..." desfoque={0}>`: zv = zoom no vertical (1 = 1242 de largura do palco), zh = zoom no horizontal
  (1 = palco inteiro de largura; padrão max(1, zv*.85)), roll em graus. Câmera SEMPRE em movimento: multiplique o zoom por `(1 + .0012 * f)`, faça
  panorâmica com `lerp(..., smooth(ramp(f, 0, 60)))`, `kick` nos impactos e `pulse` (zoom rápido de 8-12%) nas palavras fortes.
  Se passar um zh fixo (ex.: 1.0) a cena fica PARADA no horizontal (o render avisa "quadro parado"): faça o zh também mudar com f.
- luz: `vivo`/`dia`, `tarde`/`golden` (lembrança, emoção), `dusk`, `noite`, `noite_fab` (noite azulada colorida), `sombrio`, `frio`, `sepia` (passado).
- Rosto e ação acima da legenda: no vertical a legenda fica em y≈1490-1600 da saída (≈ 75% da altura da tela).

## Personagens (`pessoa.jsx`)
- `<Pessoa f x y h {...CORES} expr look gesto boca walk run chute flip tilt sombra lagrima/>`: x,y = pés; h = altura (adulto `ADU`=1000, criança `KID`=700).
  CORES: `pele, cabelo, penteado ('curto'|'longo'|'coque'|'careca'), roupa, calca, barba, oculos, velho, bone`.
- expr: `neutro, sorriso, curioso, preocupado, choque, medo, desconfiado, bravo` (aceita também grin/shock/stern/nervous/smug do futebol antigo).
  Pelo menos 3 expressões por vídeo, passando por uma intermediária antes do susto (neutro -> curioso -> choque). `look` -1..1 (para onde olha na tela).
- gesto: `acena, aponta, abraco, segura, comemora, up, maos_peito, ombros, cintura, punho, cabeca, run` — ou `braco_e`/`braco_d` em radianos.
  Ninguém fica de braço caído a cena inteira: troque o gesto a cada frase.
- `walk={0.6}` anda no lugar (máx. 1,5 s e corta); `run` corre; `chute={pulse(f, k, 5)}` chuta; pule com `y - Math.abs(Math.sin(f*.3))*50`.
- Sentado: pés = assento + .28*h (sofá: assento 1330, cubra com `<SofaFrente/>`; mesa: tampo 1300, cubra com `<MesaFrente/>`).
- `<Close f {...CORES} expr look boca lagrima dx s/>`: rosto grande na tela, desenhado DEPOIS de um `<Palco ... desfoque={14}>` (fundo borrado).
  No horizontal use `dx={V(0, 380)}` para deixar espaço ao texto. Pelo menos 3 closes na fábula (capa, virada, final); a capa do futebol é sempre um close.
- Fixos da fábula: `LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE[0..4]` (mesmas cores do fabula.py; NUNCA mude o Lipe).
- Futebol: `<Atleta f time={time('PALMEIRAS')} num="10" x y h .../>` (camisa/listras/short/meião nas cores; NUNCA rosto de jogador real),
  `time(nome)` lê TIMES em futebol.jsx (se faltar um time, acrescente só as cores).

## Cenários e objetos
- Fábula/casa (`cenarios.jsx`): `Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Escritorio, Notebook, Quintal, Rua (scroll), Casas, Escola, Patio,
  SalaAula, CarteirasFrente, CARTEIRAS, Janela, Quadro, Relogio, Cachorro, Celular, Ceu, Nuvem` (prop `luz` 'dia'|'tarde'|'noite'; `estrelas={false}` tira as estrelas).
- Futebol (`futebol.jsx`): `Estadio (luz 'noite'|'dia'|'tarde', torcida=[cores])`, `Torcida`, `Telao` + `TelaoTexto`, `Gol (estufa)` + `golBoca()` + `Goleiro`,
  `Prancheta` + `Pino` + `Seta`, `Coletiva` + `Mesa`, `Vestiario`, `ContaBg`, `Calendario`, `Placa` (plaquinha do time no lugar do escudo).
- Efeitos (`efeitos.jsx`): `Confete, Fogos, FogosLoop, Estrela, Trofeu (taça GENÉRICA), Bandeira (lisa, sem escudo), Brilho, Poeira (dourada),
  Pufe (poeira ao surgir), Bola, BolaVoo (bola com arco e rastro), raioBola(h), LinhasVel, Explosao, Foco (holofote), TextoPalco, BalaoPalco`.
- Desenhe o que faltar direto no cenas.jsx com SVG (rect, circle, path, polygon), contorno `INK` (#241726) de 6-12 px e cores chapadas
  (veja `Radio` e `SalaTrofeus` no exemplo do futebol). Nada de fundo vazio; no máximo 2 cenas no mesmo cenário seguidas com o mesmo enquadramento.
- NUNCA: escudo, logo de clube/liga/patrocinador, taça real, rosto de jogador real, marca, personagem conhecido, imagem baixada da internet.

## Textos de tela (`textos.jsx`, coordenadas da SAÍDA 1080x1920 / 1920x1080)
- `<Texto f linhas={['PALMEIRAS É', '*TETRA* DA AMÉRICA']} y size de/>` (*palavra* = amarelo; diminui sozinho para caber), `<Selo f t y de cor/>`
  (etiqueta), `<Moral f linhas de/>` (faixa escura no meio), `<Balao f t x y de/>`. No palco: `<TextoPalco f t x y de size/>`, `<Placa/>`, `<TelaoTexto/>`.
- No máximo 1 elemento de texto por vez além do SELO e da legenda (o anterior sai quando o próximo entra). Textos em y >= 280 (o SELO fica no topo).
- No cartão final esses textos somem sozinhos e entra o cartão do canal.
- Legenda automática: `LEGENDA = 'frase'` (padrão no futebol: frase da CAPTXT com a palavra atual em amarelo) ou `'palavra'` (padrão na fábula:
  1 palavra grande, CHAVES em amarelo). Cartão final: futebol = verde com `CTA_TEXTO` + pílula "COMENTA `CTA_PALAVRA`"; fábula = creme com coração e `CTA_TEXTO`.
  `CTA_ESTILO = 'futebol'|'fabula'` força o estilo. `SELO`/`SELO_CORES` = etiqueta fixa do topo. `FLASH = [cenas]` = clarão branco no começo da cena.
- CAPA = quadro 3 (`CAPA_QUADRO` muda). O quadro 0 já tem que ser a capa (close + texto grande), sem fade.
