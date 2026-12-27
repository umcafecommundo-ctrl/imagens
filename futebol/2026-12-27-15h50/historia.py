"""anima.futebol — 27/12/2026 15h50 — FIM DE JOGO · EP. 27 (série só no registro interno; sem rótulo na tela).
Premier League, Old Trafford: Manchester United 2x0 Nottingham Forest.
Fontes (ver fatos.txt): The Peoples Person, 101 Great Goals, NBC Sports, ESPN, Independent/Yahoo.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  RODADA 17'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O lanterna ganhou... e o United saiu da zona de rebaixamento.",
    "No primeiro tempo, o Mount até marcou... mas foi impedimento.",
    "Aos quarenta e sete, depois de um escanteio, Tielemans abriu o placar.",
    "Quatro minutos depois, passe do Bruno Fernandes e gol do Rashford... dois a zero.",
    "O United chega a catorze pontos... mas o Crystal Palace ainda joga hoje.",
]
CAPTXT = [
    "O lanterna ganhou... e o United|saiu da zona de rebaixamento.",
    "No 1º tempo, o Mount até marcou...|mas foi impedimento.",
    "Aos 47, depois de um escanteio,|Tielemans abriu o placar.",
    "4 minutos depois, passe do Bruno Fernandes|e gol do Rashford... 2 a 0.",
    "O United chega a 14 pontos... mas o|Crystal Palace ainda joga hoje.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "UNITED ESCAPA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'lanterna', 4), (0, 'United', 4), (1, 'Mount', 4), (1, 'impedimento', 4), (2, 'quarenta', 4), (2, 'Tielemans', 4),
         (3, 'Bruno', 4), (3, 'Rashford', 4), (3, 'dois', 4), (4, 'catorze', 4), (4, 'Palace', 4)]


def SFX(s):
    s.thunk(s.W(0, 'lanterna') - 3, 190, 1.0); s.thunk(s.W(0, 'zona') - 3, 170, .9)
    s.apito(s.W(1, 'primeiro') - 8); s.chute(s.W(1, 'marcou') - 3); s.rede(s.W(1, 'marcou') + 6); s.apito(s.W(1, 'impedimento') - 3)
    s.thunk(s.W(2, 'quarenta') - 3, 170, .9)
    s.chute(s.W(2, 'Tielemans') - 3); s.rede(s.W(2, 'Tielemans') + 6); s.rugido(s.W(2, 'Tielemans') + 8)
    s.chute(s.W(3, 'Rashford') - 3); s.rede(s.W(3, 'Rashford') + 6); s.rugido(s.W(3, 'Rashford') + 8); s.thunk(s.W(3, 'dois') - 3, 190, 1.0)
    s.apito(s.W(4, 'United') - 3, longo=True); s.thunk(s.W(4, 'catorze') - 3, 190, 1.0)
    s.thunk(s.W(4, 'Palace') - 3, 170, .9); s.ting(s.W(4, 'hoje') - 1, .3)
