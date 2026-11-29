"""EXEMPLO REMOTION (cenas em cenas.jsx) — anima.futebol — 28/11/2026 21h30 — ESPECIAL TETRA (post extra pedido pelo Luis): o tetra da Libertadores e todos os títulos.
Estilo FÁBULA das Curiosidades (palco quadrado 2208, pessoas com gesto e boca falando, closes com lágrima, trilha gerada em
código) misturado com as cenas de futebol (estádio, telão, coletiva). Voz ElevenLabs Marcio (eleven_v3) só neste vídeo.
Fontes (ver fatos.txt): CNN Brasil, SBT News, Metrópoles, Bahia Notícias (final 1x0, Sosa no 2º tempo de primeira,
tetra 1999/2020/2021/2026, 2021 também no Centenário, empate com o Flamengo em 4); Portal do Palestra e Zap Livre Verdão
(27 Paulistas, 12 Brasileiros, 4 Copas do Brasil, Mercosul 1998, Recopa 2022, Supercopa 2023).
Personagens inventados (avô e neto palmeirenses). Sem escudos/logos/taça real: plaquinhas, cores e taça genérica."""
from fabula import trilha

CHAVES = ['tetra', 'tetracampeao', 'paulistas', 'vinte', 'sete', 'doze', 'quatro', 'libertadores', 'noventa', 'nove', 'centenario',
          'sosa', 'rede', 'verde', 'quarta', 'mais', 'parabens', 'palmeiras', 'america', 'chorou', 'brasileiro', 'novo',
          'mercosul', 'recopa', 'supercopa', 'primeira', 'quinta', 'abel', 'lagrimas', 'zero']
MUSICA = True            # trilha gerada em código (sem música de terceiros), como nas fábulas
MUSICA_NIVEL = .12
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+12%'   # só se a ElevenLabs falhar
ARROBA = ''
SELO = 'LIBERTADORES  ·  CAMPEÃO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))

LINES = [
    "Hoje à noite, um avô palmeirense chorou abraçado com o neto.",
    "Na televisão, Montevidéu. Final da Libertadores. Palmeiras contra o Estudiantes.",
    "Antes do jogo, o avô contou uma história que começou muito antes do neto nascer.",
    "Ele cresceu ouvindo o pai falar dos Paulistas no rádio. Hoje, são vinte e sete.",
    "Depois, viu o Brasileiro chegar de novo, e de novo, e de novo... São doze.",
    "Quatro Copas do Brasil. E ainda a Mercosul, a Recopa e a Supercopa.",
    "Mas a América demorou. A primeira Libertadores só veio em noventa e nove.",
    "Com Abel Ferreira, vieram mais duas. Dois mil e vinte... e dois mil e vinte e um.",
    "E a de vinte e um foi no mesmo estádio de hoje... o Centenário.",
    "Hoje, no segundo tempo, a bola chegou pro Ramón Sosa.",
    "Ele bateu de primeira... e a rede balançou!",
    "Um a zero. O apito final tocou. E a rua inteira ficou verde.",
    "É a quarta Libertadores do Palmeiras. Nenhum clube brasileiro tem mais.",
    "O neto olhou pro avô e perguntou: vô, vai ter a quinta?",
    "O avô enxugou as lágrimas e respondeu: Parabéns, Palmeiras. Tetracampeão da América!",
]
FALA_TIKTOK = "Comenta tetra."
CTA_TEXTO = "PARABÉNS, VERDÃO!"
CTA_PALAVRA = 'TETRA'
LEGENDA = 'palavra'   # 1 palavra grande (estilo fábula); padrão do futebol é 'frase'
TWIST = 10
FLASH = [10, 11]
CAPA = 36
CHECK = [(0, 'chorou', 4), (0, 'neto', 6), (1, 'Montevideu', 4), (1, 'Libertadores', 4), (1, 'Palmeiras', 4), (1, 'Estudiantes', 6),
         (2, 'historia', 4), (2, 'nascer', 4), (3, 'radio', 4), (3, 'Hoje', 4), (3, 'sete', 6), (4, 'Brasileiro', 4), (4, 'novo', 4),
         (4, 'novo', 4), (4, 'doze', 6), (5, 'Quatro', 8), (5, 'Mercosul', 6), (5, 'Recopa', 6), (5, 'Supercopa', 8),
         (6, 'demorou', 4), (6, 'primeira', 6), (6, 'nove', 8), (7, 'Abel', 6), (7, 'vinte', 4), (7, 'um', 6), (8, 'estadio', 4),
         (8, 'Centenario', 6), (9, 'segundo', 4), (9, 'Sosa', 6), (10, 'bateu', 4), (10, 'rede', 4), (10, 'balancou', 10),
         (11, 'zero', 4), (11, 'apito', 6), (11, 'verde', 8), (12, 'quarta', 6), (12, 'mais', 6), (13, 'vo', 4), (13, 'quinta', 4),
         (14, 'lagrimas', 4), (14, 'Parabens', 4), (14, 'Tetracampeao', 8)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'inspiradora'), (6, 'triste'), (9, 'inspiradora')])


def SFX(s):
    s.thunk(0, 150, .8)
    s.ting(s.W(0, 'chorou'), .2)
    s.apito(s.W(1, 'Montevideu') - 4)
    s.thunk(s.W(1, 'Libertadores') - 3, 140, .7); s.thunk(s.W(1, 'Palmeiras') - 3, 140, .6); s.thunk(s.W(1, 'Estudiantes') - 3, 140, .6)
    s.ting(s.W(2, 'nascer'), .15)
    s.thunk(s.W(3, 'sete') - 4, 160, .9); s.ting(s.W(3, 'sete'), .25)
    for k in range(3): s.thunk(s.W(4, 'novo', k) - 3, 140, .6)
    s.thunk(s.W(4, 'doze') - 4, 170, 1.0); s.rugido(s.W(4, 'doze') - 2, 1.4, .35)
    for k in range(4): s.ting(s.W(5, 'Quatro') - 3 + k * 4, .12)
    for w in ('Mercosul', 'Recopa', 'Supercopa'): s.thunk(s.W(5, w) - 3, 150, .7)
    s.thunk(s.W(6, 'primeira') - 3, 160, .9); s.rugido(s.W(6, 'primeira') - 2, 1.8, .45); s.thunk(s.W(6, 'noventa') - 3, 170, .9)
    s.thunk(s.W(7, 'Abel') - 3, 140, .7); s.thunk(s.W(7, 'vinte') - 3, 160, .8); s.thunk(s.W(7, 'vinte', 1) - 3, 160, .9)
    s.thunk(s.W(8, 'Centenario') - 4, 170, .9); s.ting(s.W(8, 'Centenario'), .2)
    s.apito(s.W(9, 'segundo') - 4); s.thunk(s.W(9, 'Sosa') - 3, 150, .8)
    ba = s.W(10, 'bateu') - 3; re = s.W(10, 'rede') - 2
    s.chute(ba); s.rede(re); s.rugido(re + 1, 2.4, .7); s.thunk(re, 180, 1.0)
    s.thunk(s.W(11, 'zero') - 3, 160, .8); s.apito(s.W(11, 'apito') - 4, longo=True)
    s.rugido(s.W(11, 'rua') - 3, 2.0, .55); s.thunk(s.W(11, 'verde') - 4, 170, .9)
    qu = s.W(12, 'quarta') - 3
    for i in range(4): s.ting(qu + i * 5, .2)
    s.thunk(qu + 22, 170, 1.0); s.thunk(s.W(12, 'Nenhum') - 3, 160, .9)
    s.ting(s.W(13, 'quinta'), .2)
    s.thunk(s.W(14, 'Tetracampeao') - 3, 180, 1.0); s.rugido(s.W(14, 'Tetracampeao') - 2, 2.0, .45); s.ting(s.W(14, 'America'), .35)
