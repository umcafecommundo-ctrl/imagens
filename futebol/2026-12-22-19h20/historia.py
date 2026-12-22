"""anima.futebol — 22/12/2026 19h20 — FIM DE JOGO · EP. 23 (série só no registro interno; sem rótulo na tela).
Supercopa da Itália, final em jogo único: Inter 1x2 Lazio, San Siro.
Fontes (ver fatos.txt): ANSA (ao vivo), Diretta.it, LaPresse 25/09, Il Post 25/09, inter.it, Centro Meteo.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'SUPERCOPA DA ITÁLIA  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O líder do Italiano derrubou a Inter... e a Lazio é campeã da Supercopa.",
    "Isaksen abriu no primeiro tempo... com uma cavadinha de direita.",
    "No segundo tempo, passe de Zaccagni... e Isaksen de canhota, dois a zero.",
    "Spence descontou pra Inter... mas o goleiro Mandas fez milagre.",
    "Inter um, Lazio dois. A Supercopa voltou pra Itália... e foi pra Roma.",
]
CAPTXT = [
    "O líder do Italiano derrubou a Inter...|e a Lazio é campeã da Supercopa.",
    "Isaksen abriu no 1º tempo...|com uma cavadinha de direita.",
    "No 2º tempo, passe de Zaccagni...|e Isaksen de canhota, 2 a 0.",
    "Spence descontou pra Inter...|mas o goleiro Mandas fez milagre.",
    "Inter 1, Lazio 2. A Supercopa voltou|pra Itália... e foi pra Roma.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "LAZIO LEVA O ITALIANO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'lider', 4), (0, 'Inter', 4), (0, 'Lazio', 4), (0, 'campea', 4), (1, 'Isaksen', 4), (1, 'primeiro', 4), (1, 'cavadinha', 4),
         (2, 'Zaccagni', 4), (2, 'canhota', 4), (2, 'dois', 4), (3, 'Spence', 4), (3, 'descontou', 4), (3, 'Mandas', 4),
         (4, 'um', 4), (4, 'dois', 4), (4, 'Italia', 4), (4, 'Roma', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Inter') - 3, 170, .9); s.thunk(s.W(0, 'campea') - 3, 190, 1.0)
    s.apito(s.W(1, 'Isaksen') - 3); s.chute(s.W(1, 'cavadinha') - 3); s.rede(s.W(1, 'cavadinha') + 6); s.rugido(s.W(1, 'cavadinha') + 8)
    s.thunk(s.W(1, 'primeiro') - 3, 170, .9)
    s.thunk(s.W(2, 'Zaccagni') - 3, 170, .9); s.chute(s.W(2, 'canhota') - 3); s.rede(s.W(2, 'canhota') + 6); s.thunk(s.W(2, 'dois') - 3, 190, 1.0)
    s.chute(s.W(3, 'Spence') - 3); s.rede(s.W(3, 'descontou')); s.thunk(s.W(3, 'Mandas') - 3, 190, 1.0)
    s.apito(s.W(4, 'Inter') - 3, longo=True); s.thunk(s.W(4, 'dois') - 3, 190, 1.0)
    s.thunk(s.W(4, 'Roma') - 3, 190, 1.0); s.ting(s.W(4, 'Roma') - 1, .3)
