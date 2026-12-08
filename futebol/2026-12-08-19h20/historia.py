"""anima.futebol — 08/12/2026 19h20 — FIM DE JOGO · EP. 15 — Barcelona 2x1 Manchester City, Champions League (6ª rodada, Camp Nou).
Fontes (ver fatos.txt): Sportsdunia, Libero.pe, Minuto60, ESPN.
Fermín López abre; Haaland empata aos 73; Raphinha faz o 2º aos 78 com passe de Dani Olmo.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'CHAMPIONS  ·  6ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Raphinha derrubou o City! Ele é craque de jogo grande?",
    "No Camp Nou, Fermín López abriu o placar para o Barcelona.",
    "Mas aos setenta e três minutos, Haaland empatou... um a um.",
    "Cinco minutos depois, Dani Olmo deu o passe... e Raphinha marcou!",
    "E com o gol do brasileiro, Barcelona vence o City... dois a um.",
]
CAPTXT = [
    "Raphinha derrubou o City!|Ele é craque de jogo grande?",
    "No Camp Nou, Fermín López abriu|o placar para o Barcelona.",
    "Mas aos 73 minutos, Haaland|empatou... 1 a 1.",
    "5 minutos depois, Dani Olmo deu|o passe... e Raphinha marcou!",
    "E com o gol do brasileiro, Barcelona|vence o City... 2 a 1.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "RAPHINHA CRAQUE?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1, 3]
CHECK = [(0, 'Raphinha', 4), (0, 'craque', 4), (1, 'Fermin', 4), (1, 'placar', 4), (2, 'setenta', 4), (2, 'Haaland', 4), (2, 'um', 4),
         (3, 'Olmo', 4), (3, 'Raphinha', 4), (4, 'brasileiro', 4), (4, 'dois', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'derrubou') - 3, 180, 1.0); s.ting(s.W(0, 'craque'), .3)
    s.chute(s.W(1, 'Fermin') - 3); s.rede(s.W(1, 'abriu')); s.rugido(s.W(1, 'abriu') + 4)
    s.thunk(s.W(2, 'setenta') - 3, 170, .9); s.thunk(s.W(2, 'um') - 3, 180, 1.0)
    s.chute(s.W(3, 'passe') + 2); s.rede(s.W(3, 'marcou') - 2); s.rugido(s.W(3, 'marcou') + 2)
    s.apito(s.W(4, 'vence') - 2, longo=True); s.thunk(s.W(4, 'dois') - 3, 180, 1.0); s.ting(s.W(4, 'brasileiro'), .3)
