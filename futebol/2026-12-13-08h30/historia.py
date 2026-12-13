"""anima.futebol — 13/12/2026 08h30 — BASTIDORES · EP. 30 (série só no registro interno; sem rótulo na tela).
Abel Ferreira depois da eliminação do Palmeiras para o Mamelodi Sundowns (Copa Intercontinental, 12/12).
Fontes (ver fatos.txt): O Tempo, VAVEL, Metrópoles, Nosso Palestra, ESPN (12/12/2026).
Sem escudos/logos: times por plaquinhas e cores; o técnico é boneco genérico com placa."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  DEPOIS DA QUEDA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Abel tem razão? Pra ele, o Sundowns foi um justo vencedor.",
    "Mas ele lamentou: o Palmeiras teve chances mais que suficientes para marcar.",
    "Faltou calma ou sobrou cansaço. E resumiu: ganha a equipe que faz mais gols.",
    "Mesmo assim, ele está orgulhoso. O ano teve Paulistão, Libertadores... e Copa do Brasil.",
    "E a taça agora fica entre Sundowns e PSG, na quarta.",
]
CAPTXT = [
    "O Abel tem razão? Pra ele, o Sundowns|foi um justo vencedor.",
    "Mas ele lamentou: o Palmeiras teve chances|mais que suficientes para marcar.",
    "Faltou calma ou sobrou cansaço. E resumiu:|ganha a equipe que faz mais gols.",
    "Mesmo assim, ele está orgulhoso. O ano teve|Paulistão, Libertadores... e Copa do Brasil.",
    "E a taça agora fica entre|Sundowns e PSG, na quarta.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O ABEL TEM RAZÃO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Abel', 4), (0, 'Sundowns', 4), (1, 'Palmeiras', 4), (2, 'gols', 4), (3, 'Libertadores', 4), (4, 'PSG', 4)]


def SFX(s):
    s.thunk(s.W(0, 'justo') - 3, 170, .9)
    s.chute(s.W(1, 'chances') - 2); s.thunk(s.W(1, 'marcar') - 3, 170, .9)
    s.thunk(s.W(2, 'calma') - 3, 160, .8); s.thunk(s.W(2, 'cansaco') - 3, 160, .8); s.ting(s.W(2, 'gols') - 2, .3)
    s.thunk(s.W(3, 'Paulistao') - 3, 170, .9); s.thunk(s.W(3, 'Libertadores') - 3, 170, .9); s.thunk(s.W(3, 'Copa') - 3, 180, 1.0)
    s.thunk(s.W(4, 'Sundowns') - 3, 170, .9); s.thunk(s.W(4, 'PSG') - 3, 180, 1.0)
