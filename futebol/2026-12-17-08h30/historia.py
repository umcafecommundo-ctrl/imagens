"""anima.futebol — 17/12/2026 08h30 — BASTIDORES · EP. 35 (série só no registro interno; sem rótulo na tela).
Jorginho (Flamengo) suspenso por 4 meses pela Conmebol por doping. Tom sério, com a versão da defesa.
Fontes (ver fatos.txt): ESPN, Gazeta Esportiva, Terra, SBT News, Imirante, Goal, CNN/Itatiaia (16-17/12/2026).
Sem escudos/logos: times por plaquinhas e cores; jogador, advogado e juiz são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  CASO JORGINHO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Jorginho, do Flamengo, foi suspenso por quatro meses... por doping.",
    "O exame de outubro, antes da semifinal da Libertadores, acusou... um diurético.",
    "A defesa falou em contaminação: um remédio ou suplemento... contaminado.",
    "A Conmebol deu quatro meses. Com uso intencional, podia chegar a... quatro anos.",
    "Ele perde a Supercopa contra o Palmeiras, e só volta em... quinze de abril.",
    "Mas ainda cabe recurso, do jogador e da agência antidoping.",
]
CAPTXT = [
    "Jorginho, do Flamengo, foi suspenso|por 4 meses... por doping.",
    "O exame de outubro, antes da semifinal|da Libertadores, acusou... um diurético.",
    "A defesa falou em contaminação:|um remédio ou suplemento... contaminado.",
    "A Conmebol deu 4 meses. Com uso intencional,|podia chegar a... 4 anos.",
    "Ele perde a Supercopa contra o Palmeiras,|e só volta em... 15 de abril.",
    "Mas ainda cabe recurso, do jogador|e da agência antidoping.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PENA JUSTA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Jorginho', 4), (0, 'doping', 4), (1, 'outubro', 4), (1, 'diuretico', 4), (2, 'contaminacao', 4), (2, 'suplemento', 4),
         (3, 'meses', 4), (3, 'anos', 4), (4, 'Supercopa', 4), (4, 'abril', 4), (5, 'recurso', 4), (5, 'antidoping', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'quatro') - 3, 180, 1.0); s.thunk(s.W(0, 'doping') - 3, 190, 1.0)
    s.thunk(s.W(1, 'outubro') - 3, 160, .8); s.thunk(s.W(1, 'diuretico') - 3, 180, 1.0)
    s.thunk(s.W(2, 'contaminacao') - 3, 170, .9); s.thunk(s.W(2, 'suplemento') - 3, 150, .7)
    s.thunk(s.W(3, 'quatro') - 3, 180, 1.0); s.thunk(s.W(3, 'quatro', 1) - 3, 190, 1.0)
    s.thunk(s.W(4, 'Supercopa') - 3, 170, .9); s.thunk(s.W(4, 'quinze') - 3, 180, 1.0)
    s.thunk(s.W(5, 'recurso') - 3, 170, .9); s.ting(s.W(5, 'recurso') - 2, .3); s.thunk(s.W(5, 'agencia') - 3, 150, .7)
