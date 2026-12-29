"""anima.futebol — 29/12/2026 19h35 — FIM DE JOGO · EP. 29 (série só no registro interno; sem rótulo na tela).
Premier League, rodada 18, Hill Dickinson Stadium: Everton 0x0 Manchester City.
Fontes (ver fatos.txt): 101 Great Goals, 365scores, ESPN UK, VAVEL, Soccerway, ontourfootball.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  RODADA 18'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Zero a zero... e o City perdeu a chance de encostar no Arsenal.",
    "No estádio do Everton, Rulli foi titular no lugar de Donnarumma.",
    "O Everton segurou o City... e o jogo acabou sem gols.",
    "O City chega a trinta e cinco pontos... três atrás do líder.",
    "Com vitória, a diferença cairia para um ponto.",
    "E o Arsenal joga amanhã, contra o Fulham.",
]
CAPTXT = [
    "0 a 0... e o City perdeu a chance|de encostar no Arsenal.",
    "No estádio do Everton, Rulli foi|titular no lugar de Donnarumma.",
    "O Everton segurou o City...|e o jogo acabou sem gols.",
    "O City chega a 35 pontos...|3 atrás do líder.",
    "Com vitória, a diferença|cairia para 1 ponto.",
    "E o Arsenal joga amanhã,|contra o Fulham.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "CITY ALCANÇA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Zero', 4), (0, 'Arsenal', 4), (1, 'Rulli', 4), (1, 'Donnarumma', 4), (2, 'Everton', 4), (2, 'gols', 4),
         (3, 'trinta', 4), (3, 'tres', 4), (4, 'vitoria', 4), (4, 'ponto', 4), (5, 'Arsenal', 4), (5, 'Fulham', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Zero') - 3, 190, 1.0); s.thunk(s.W(0, 'Arsenal') - 3, 170, .9)
    s.thunk(s.W(1, 'Rulli') - 3, 170, .9); s.thunk(s.W(1, 'Donnarumma') - 3, 170, .9)
    s.chute(s.W(2, 'segurou') - 3); s.thunk(s.W(2, 'segurou') + 4, 160, .8); s.apito(s.W(2, 'acabou') - 3, longo=True)
    s.thunk(s.W(3, 'trinta') - 3, 190, 1.0); s.thunk(s.W(3, 'tres') - 3, 190, 1.0)
    s.thunk(s.W(4, 'ponto') - 3, 190, 1.0)
    s.thunk(s.W(5, 'amanha') - 3, 190, 1.0); s.ting(s.W(5, 'Fulham') - 1, .3)
