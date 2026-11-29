"""anima.futebol — 29/11/2026 13h — RAIO-X · EP. 9 — prévia de Corinthians x Grêmio (Brasileirão, 37ª rodada), hoje 18h30 na Neo Química Arena.
Fontes (conferidas em 29/11/2026, ver fatos.txt): ESPN, Canal GOAT, Lance!, Central do Timão, Terra/Jogada10, Rádio Pampa.
Corinthians 15º, Grêmio 16º e Mirassol 17º com 41; Inter 18º com 38 e é o único que pode cair hoje; o vencedor chega a 44;
Grêmio de Renato Gaúcho sem Noriega (suspenso); Corinthians de Seedorf sem Gabriel Paulista e invicto há 4 jogos.
Sem escudos/logos: times por plaquinhas e cores; técnicos e jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Corinthians ou Grêmio: quem vence o duelo contra a queda?",
    "Os dois têm quarenta e um pontos... e o Mirassol também.",
    "Hoje, às seis e meia da tarde, em Itaquera, quem vencer chega a quarenta e quatro.",
    "O Grêmio de Renato Gaúcho não tem o Noriega, suspenso.",
    "O Corinthians de Seedorf perde Gabriel Paulista... mas está invicto há quatro jogos.",
    "E o Inter, com trinta e oito... é o único que pode cair hoje.",
]
CAPTXT = [
    "Corinthians ou Grêmio:|quem vence o duelo contra a queda?",
    "Os dois têm 41 pontos...|e o Mirassol também.",
    "Hoje, às 18h30, em Itaquera,|quem vencer chega a 44.",
    "O Grêmio de Renato Gaúcho|não tem o Noriega, suspenso.",
    "O Corinthians de Seedorf perde Gabriel Paulista...|mas está invicto há 4 jogos.",
    "E o Inter, com 38...|é o único que pode cair hoje.",
]
FALA_TIKTOK = "Comenta Timão ou Grêmio."
CTA_TEXTO = "QUEM VENCE?"
CTA_PALAVRA = 'TIMÃO ou GRÊMIO'
TWIST = 5
FLASH = [1, 5]
CHECK = [(0, 'Corinthians', 4), (0, 'Gremio', 4), (0, 'queda', 4), (1, 'quarenta', 4), (1, 'Mirassol', 4),
         (2, 'meia', 4), (2, 'Itaquera', 4), (2, 'quatro', 4), (3, 'Renato', 4), (3, 'Noriega', 4), (3, 'suspenso', 4),
         (4, 'Seedorf', 4), (4, 'Gabriel', 4), (4, 'invicto', 4), (4, 'quatro', 4), (5, 'Inter', 4), (5, 'oito', 4),
         (5, 'unico', 4), (5, 'cair', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Gremio') - 3, 140, .6); s.thunk(s.W(0, 'queda') - 3, 160, .8)
    s.thunk(s.W(1, 'quarenta') - 3, 170, .9); s.thunk(s.W(1, 'Mirassol') - 3, 160, .8)
    s.apito(s.W(2, 'Hoje') - 4)
    s.thunk(s.W(2, 'Itaquera') - 3, 140, .6); s.thunk(s.W(2, 'quatro') - 3, 170, 1.0); s.rugido(s.W(2, 'quatro') - 1, 1.2, .35)
    s.thunk(s.W(3, 'Noriega') - 3, 160, .9); s.thunk(s.W(3, 'suspenso') - 3, 150, .7)
    s.thunk(s.W(4, 'Gabriel') - 3, 150, .8); s.thunk(s.W(4, 'invicto') - 3, 160, .9); s.thunk(s.W(4, 'quatro') - 3, 170, .9)
    s.thunk(s.W(5, 'oito') - 3, 170, .9); s.thunk(s.W(5, 'unico') - 3, 160, .8); s.ting(s.W(5, 'cair'), .3)
