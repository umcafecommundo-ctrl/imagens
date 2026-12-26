"""anima.futebol — 26/12/2026 19h20 — FIM DE JOGO · EP. 26 (série só no registro interno; sem rótulo na tela).
Premier League, Boxing Day, St James' Park: Newcastle 1x2 Manchester City.
Fontes (ver fatos.txt): ESPN UK, Total Football Analysis, VAVEL USA, NBC Sports, 101 Great Goals.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  BOXING DAY'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O City venceu em Newcastle... e encostou no Arsenal.",
    "Haaland abriu o placar aos dezessete minutos.",
    "O Newcastle empatou com Jacob Murphy, aos quarenta e um.",
    "Três minutos depois, passe do Haaland e gol do Doku... dois a um.",
    "O City chega a trinta e quatro pontos... só três atrás do líder.",
    "E o Arsenal só joga amanhã, contra o Crystal Palace.",
]
CAPTXT = [
    "O City venceu em Newcastle...|e encostou no Arsenal.",
    "Haaland abriu o placar|aos 17 minutos.",
    "O Newcastle empatou com|Jacob Murphy, aos 41.",
    "3 minutos depois, passe do Haaland|e gol do Doku... 2 a 1.",
    "O City chega a 34 pontos...|só 3 atrás do líder.",
    "E o Arsenal só joga amanhã,|contra o Crystal Palace.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "CITY ALCANÇA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'City', 4), (0, 'Arsenal', 4), (1, 'Haaland', 4), (1, 'dezessete', 4), (2, 'Murphy', 4), (2, 'quarenta', 4),
         (3, 'Doku', 4), (3, 'dois', 4), (4, 'trinta', 4), (4, 'tres', 4), (5, 'Arsenal', 4), (5, 'amanha', 4)]


def SFX(s):
    s.thunk(s.W(0, 'City') - 3, 190, 1.0); s.thunk(s.W(0, 'Arsenal') - 3, 170, .9)
    s.apito(s.W(1, 'Haaland') - 8); s.chute(s.W(1, 'placar') - 3); s.rede(s.W(1, 'placar') + 6); s.rugido(s.W(1, 'placar') + 8)
    s.thunk(s.W(1, 'dezessete') - 3, 170, .9)
    s.chute(s.W(2, 'empatou') - 3); s.rede(s.W(2, 'empatou') + 6); s.rugido(s.W(2, 'empatou') + 8); s.thunk(s.W(2, 'quarenta') - 3, 170, .9)
    s.chute(s.W(3, 'Doku') - 3); s.rede(s.W(3, 'Doku') + 6); s.rugido(s.W(3, 'Doku') + 8); s.thunk(s.W(3, 'dois') - 3, 190, 1.0)
    s.apito(s.W(4, 'City') - 3, longo=True); s.thunk(s.W(4, 'trinta') - 3, 190, 1.0); s.thunk(s.W(4, 'tres') - 3, 190, 1.0)
    s.thunk(s.W(5, 'amanha') - 3, 190, 1.0); s.ting(s.W(5, 'amanha') - 1, .3)
