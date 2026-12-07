"""anima.futebol — 07/12/2026 19h — ESQUETE Bira x Duda: Palmeiras embarca para o Intercontinental (BASTIDORES · EP. 21 só no registro interno; teste sem rótulo).
Delegação deixou Brasília na tarde de 7/12 rumo a Doha; Flaco López perdeu o ônibus e foi de van ao aeroporto; estreia contra o Toluca qua 9/12,
se vencer Mamelodi Sundowns 12/12 e final contra o PSG 16/12. Fontes (ver fatos.txt): Metrópoles (via Gazeta Web), O Hoje, Gazeta Esportiva, Primicias.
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
    "Ô Bira, é verdade que o Flaco perdeu o ônibus do Palmeiras?",
    "Perdeu! Foi de van pro aeroporto... e já voa pro Catar.",
    "E a estreia é contra o Toluca... na quarta-feira.",
    "Passou do Toluca, vem o Sundowns. E na final... o PSG!",
    "PSG? Aí não dá pra perder o ônibus, Bira. Dá pra ganhar?",
]
CAPTXT = [
    "Ô Bira, é verdade que o Flaco|perdeu o ônibus do Palmeiras?",
    "Perdeu! Foi de van pro aeroporto...|e já voa pro Catar.",
    "E a estreia é contra o Toluca...|na quarta-feira.",
    "Passou do Toluca, vem o Sundowns.|E na final... o PSG!",
    "PSG? Aí não dá pra perder o ônibus,|Bira. Dá pra ganhar?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "GANHA DO PSG?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3]
CHECK = [(0, 'Flaco', 4), (0, 'onibus', 4), (1, 'van', 4), (1, 'Catar', 4), (2, 'Toluca', 4), (2, 'quarta-feira', 4),
         (3, 'Sundowns', 4), (3, 'final', 4), (4, 'onibus', 4), (4, 'ganhar', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Flaco') - 3, 160, .8); s.thunk(s.W(0, 'onibus') - 3, 180, 1.0)
    s.thunk(s.W(1, 'van') - 3, 170, .9); s.thunk(s.W(1, 'Catar') - 3, 180, 1.0)
    s.thunk(s.W(2, 'Toluca') - 3, 170, .9); s.thunk(s.W(2, 'quarta-feira') - 3, 160, .8)
    s.thunk(s.W(3, 'Sundowns') - 3, 160, .8); s.apito(s.W(3, 'final') - 2); s.thunk(s.W(3, 'final') + 8, 190, 1.0)
    s.thunk(s.W(4, 'onibus') - 3, 150, .7); s.ting(s.W(4, 'ganhar'), .35)
