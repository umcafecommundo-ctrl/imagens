"""anima.futebol — 09/12/2026 21h — ESQUETE Bira x Duda com o resultado: Palmeiras 2x1 Toluca em Doha (BASTIDORES · EP. 23 só no registro interno; teste sem rótulo).
Flaco López abre, Nicolás Castro empata, Ramón Sosa decide no fim com passe de Andreas Pereira; Mamelodi Sundowns sábado 12/12; quem passar pega o PSG na final.
Fontes (ver fatos.txt): Gazeta Esportiva, Tribuna de Jundiaí, 365Scores, Lance!, Metrópoles, ESPN.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  CATAR'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, dois a um no Toluca... só no finzinho, hein?",
    "O Flaco abriu, e o Sosa decidiu no fim, com passe do Andreas!",
    "Sábado tem Sundowns... e eu vou torcer pros sul-africanos!",
    "Pode secar! Passou do Sundowns, é final contra o PSG.",
    "E aí, Bira... o Palmeiras ganha do PSG?",
]
CAPTXT = [
    "Ô Bira, 2 a 1 no Toluca...|só no finzinho, hein?",
    "O Flaco abriu, e o Sosa decidiu|no fim, com passe do Andreas!",
    "Sábado tem Sundowns... e eu vou|torcer pros sul-africanos!",
    "Pode secar! Passou do Sundowns,|é final contra o PSG.",
    "E aí, Bira... o Palmeiras|ganha do PSG?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "GANHA DO PSG?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3]
CHECK = [(0, 'dois', 4), (0, 'Toluca', 4), (0, 'finzinho', 4), (1, 'Flaco', 4), (1, 'Sosa', 4), (1, 'Andreas', 4),
         (2, 'Sundowns', 4), (2, 'sul-africanos', 4), (3, 'secar', 4), (3, 'final', 4), (3, 'PSG', 4), (4, 'Palmeiras', 4), (4, 'PSG', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'dois') - 3, 180, 1.0); s.thunk(s.W(0, 'finzinho') - 3, 160, .8)
    s.thunk(s.W(1, 'Flaco') - 3, 170, .9); s.chute(s.W(1, 'Sosa') + 2); s.rede(s.W(1, 'Sosa') + 12); s.rugido(s.W(1, 'Sosa') + 14)
    s.thunk(s.W(1, 'Andreas') - 3, 160, .8)
    s.thunk(s.W(2, 'Sundowns') - 3, 170, .9); s.thunk(s.W(2, 'sul-africanos') - 3, 160, .8)
    s.thunk(s.W(3, 'secar') - 3, 170, .9); s.thunk(s.W(3, 'final') - 3, 180, 1.0); s.thunk(s.W(3, 'PSG') - 3, 190, 1.0)
    s.apito(s.W(4, 'Palmeiras') - 2); s.ting(s.W(4, 'PSG'), .35)
