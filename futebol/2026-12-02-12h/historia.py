"""anima.futebol — 02/12/2026 12h — BASTIDORES · EP. 13 — Flamengo recebe a taça hoje no Maracanã (fato novo: entrega da taça).
Fontes (ver fatos.txt): Metrópoles, Agenda do Poder, GFEsporte, Bolavip (02/12/2026).
Título no 1x1 com o Palmeiras fora de casa; festa da taça guardada para a última rodada; Flamengo x Chapecoense 21h30 no Maracanã;
taça depois do apito; campeão com 81; despedida de Leonardo Jardim.
Sem escudos/logos/taça real: times por plaquinhas e cores; taça genérica; jogadores e técnico são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Por que o Flamengo só levanta a taça hoje? Olha isso.",
    "O título veio no empate com o Palmeiras, fora de casa.",
    "Por isso, a festa com a taça ficou pra última rodada.",
    "É hoje, contra a Chapecoense, no Maracanã... às nove e meia.",
    "Depois do apito, o campeão com oitenta e um pontos levanta a taça.",
    "E ainda é a despedida do Leonardo Jardim.",
]
CAPTXT = [
    "Por que o Flamengo só levanta|a taça hoje? Olha isso.",
    "O título veio no empate com|o Palmeiras, fora de casa.",
    "Por isso, a festa com a taça|ficou pra última rodada.",
    "É hoje, contra a Chapecoense,|no Maracanã... às 21h30.",
    "Depois do apito, o campeão com|81 pontos levanta a taça.",
    "E ainda é a despedida|do Leonardo Jardim.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI MERECIDO?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 2
FLASH = [1, 4]
CHECK = [(0, 'Flamengo', 4), (0, 'taca', 4), (0, 'hoje', 4), (1, 'empate', 4), (1, 'Palmeiras', 4), (1, 'fora', 4),
         (2, 'festa', 4), (2, 'ultima', 4), (2, 'rodada', 4), (3, 'Chapecoense', 4), (3, 'Maracana', 4), (3, 'meia', 4),
         (4, 'apito', 4), (4, 'oitenta', 4), (4, 'pontos', 4), (4, 'taca', 4), (5, 'despedida', 4), (5, 'Jardim', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'hoje') - 3, 170, .9)
    s.thunk(s.W(1, 'empate') - 3, 160, .8); s.thunk(s.W(1, 'Palmeiras') - 3, 170, .9)
    s.ting(s.W(2, 'ultima'), .3); s.thunk(s.W(2, 'rodada') - 3, 170, .9)
    s.thunk(s.W(3, 'Chapecoense') - 3, 160, .8); s.thunk(s.W(3, 'Maracana') - 3, 170, .9); s.thunk(s.W(3, 'meia') - 3, 180, 1.0)
    s.apito(s.W(4, 'apito') - 4, longo=True); s.thunk(s.W(4, 'oitenta') - 3, 180, 1.0); s.rugido(s.W(4, 'taca'), 1.4, .35)
    s.thunk(s.W(5, 'despedida') - 3, 170, .9); s.thunk(s.W(5, 'Jardim') - 3, 160, .8)
