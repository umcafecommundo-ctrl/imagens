"""anima.futebol — 21/12/2026 19h20 — FIM DE JOGO · EP. 22 (série só no registro interno; sem rótulo na tela).
Premier League, 16ª rodada: Chelsea 0x2 Aston Villa, Stamford Bridge.
Fontes (ver fatos.txt): Gazeta Esportiva, Trivela, 365Scores, Irish News (PA), Goal, VAVEL.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  16ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O brasileiro Alysson, ex-Grêmio, calou Stamford Bridge... com dois gols.",
    "O primeiro de cabeça, o segundo de canhota... e os dois com passe de Manzambi.",
    "No segundo tempo, João Gomes foi expulso... e o Villa ficou com dez.",
    "O Alysson levou vermelho direto... mas o VAR trocou por amarelo.",
    "E o Chelsea ainda teve dois gols anulados... um deles do João Pedro.",
    "Chelsea zero, Aston Villa dois. O Villa pula pra sétimo.",
]
CAPTXT = [
    "O brasileiro Alysson, ex-Grêmio,|calou Stamford Bridge... com 2 gols.",
    "O 1º de cabeça, o 2º de canhota...|e os 2 com passe de Manzambi.",
    "No 2º tempo, João Gomes foi expulso...|e o Villa ficou com 10.",
    "O Alysson levou vermelho direto...|mas o VAR trocou por amarelo.",
    "E o Chelsea ainda teve 2 gols anulados...|um deles do João Pedro.",
    "Chelsea 0, Aston Villa 2.|O Villa pula pra 7º.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ALYSSON NA SELEÇÃO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'brasileiro', 4), (0, 'Alysson', 4), (0, 'Gremio', 4), (0, 'dois', 4), (1, 'primeiro', 4), (1, 'cabeca', 4), (1, 'canhota', 4),
         (1, 'Manzambi', 4), (2, 'Gomes', 4), (2, 'expulso', 4), (2, 'dez', 4), (3, 'vermelho', 4), (3, 'amarelo', 4),
         (4, 'dois', 4), (4, 'anulados', 4), (4, 'Pedro', 4), (5, 'zero', 4), (5, 'dois', 4), (5, 'setimo', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Alysson') - 3, 170, .9); s.thunk(s.W(0, 'dois') - 3, 190, 1.0)
    s.apito(s.W(1, 'primeiro') - 3); s.chute(s.W(1, 'primeiro') - 2); s.rede(s.W(1, 'cabeca')); s.rugido(s.W(1, 'cabeca') + 2)
    s.chute(s.W(1, 'canhota') - 4); s.rede(s.W(1, 'canhota') + 4); s.thunk(s.W(1, 'Manzambi') - 3, 170, .9)
    s.apito(s.W(2, 'expulso') - 3); s.thunk(s.W(2, 'expulso') - 1, 190, 1.0); s.thunk(s.W(2, 'dez') - 3, 190, 1.0)
    s.thunk(s.W(3, 'vermelho') - 3, 190, 1.0); s.thunk(s.W(3, 'VAR') - 3, 170, .9); s.thunk(s.W(3, 'amarelo') - 3, 190, 1.0)
    s.thunk(s.W(4, 'anulados') - 3, 190, 1.0); s.thunk(s.W(4, 'Pedro') - 3, 170, .9)
    s.apito(s.W(5, 'Chelsea') - 3, longo=True); s.thunk(s.W(5, 'dois') - 3, 190, 1.0)
    s.thunk(s.W(5, 'setimo') - 3, 190, 1.0); s.ting(s.W(5, 'setimo') - 1, .3)
