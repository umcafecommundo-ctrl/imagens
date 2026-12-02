"""anima.futebol — 02/12/2026 17h — RAIO-X · EP. 10 — Grêmio x Mirassol hoje 21h30 na Arena (38ª, decisão contra a queda).
Fontes (ver fatos.txt): ESPN, Tupi, CartaCapital/Esporte News Mundo, Terra/RTI, Tropical FM SC (01-02/12/2026).
Grêmio 18º com 41, só a vitória serve; Mirassol 44, empate basta; Grêmio sem Wallace (expulso); Mirassol sem Igor Formiga e
Lucas Oliveira (3º amarelo). Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Grêmio cai hoje? Olha a prancheta.",
    "Hoje, na Arena, Grêmio contra o Mirassol... às nove e meia.",
    "O Grêmio tem quarenta e um pontos. E só a vitória serve.",
    "O Mirassol tem quarenta e quatro... e o empate basta.",
    "O Grêmio não tem Wallace, expulso contra o Corinthians.",
    "E o Mirassol perde dois... suspensos pelo terceiro amarelo.",
]
CAPTXT = [
    "O Grêmio cai hoje?|Olha a prancheta.",
    "Hoje, na Arena, Grêmio contra|o Mirassol... às 21h30.",
    "O Grêmio tem 41 pontos.|E só a vitória serve.",
    "O Mirassol tem 44...|e o empate basta.",
    "O Grêmio não tem Wallace,|expulso contra o Corinthians.",
    "E o Mirassol perde dois...|suspensos pelo 3º amarelo.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O GRÊMIO CAI?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [1, 4]
CHECK = [(0, 'Gremio', 4), (0, 'hoje', 4), (0, 'prancheta', 4), (1, 'Arena', 4), (1, 'Mirassol', 4), (1, 'meia', 4),
         (2, 'quarenta', 4), (2, 'vitoria', 4), (3, 'quatro', 4), (3, 'empate', 4), (4, 'Wallace', 4), (4, 'expulso', 4),
         (4, 'Corinthians', 4), (5, 'dois', 4), (5, 'suspensos', 4), (5, 'amarelo', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'hoje') - 3, 170, .9)
    s.apito(s.W(1, 'Arena') - 4); s.thunk(s.W(1, 'Mirassol') - 3, 160, .8); s.thunk(s.W(1, 'meia') - 3, 180, 1.0)
    s.thunk(s.W(2, 'quarenta') - 3, 180, 1.0); s.thunk(s.W(2, 'vitoria') - 3, 170, .9)
    s.thunk(s.W(3, 'quatro') - 3, 180, 1.0); s.ting(s.W(3, 'empate'), .3)
    s.thunk(s.W(4, 'Wallace') - 3, 170, .9); s.apito(s.W(4, 'expulso') - 4, longo=True)
    s.thunk(s.W(5, 'dois') - 3, 180, 1.0); s.thunk(s.W(5, 'amarelo') - 3, 170, .9)
