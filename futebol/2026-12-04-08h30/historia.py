"""anima.futebol — 04/12/2026 08h30 — BASTIDORES · EP. 15 — Inter rebaixado: nota "Falhamos", a conta da Série B e o fim do mandato de Barcellos.
Fontes (ver fatos.txt): Terra/Jogada10, Zona Mista, Leouve, Jornal da Cidade, Correio Braziliense, Rádio Itatiaia, Agência Brasil (03-04/12/2026).
Sem escudos/logos; torcedor e presidente são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  BASTIDORES'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Inter volta pra Série A em um ano? A conta assusta.",
    "Depois da queda, o clube pediu desculpas em nota... Falhamos.",
    "Na Série B, a cota de TV cai de uns cento e cinquenta milhões... para uns vinte e quatro.",
    "E a dívida do Inter passa... de um bilhão de reais.",
    "O presidente Barcellos sai no fim do ano. O próximo herda tudo isso.",
]
CAPTXT = [
    "O Inter volta pra Série A em 1 ano?|A conta assusta.",
    "Depois da queda, o clube pediu|desculpas em nota... Falhamos.",
    "Na Série B, a cota de TV cai de uns|R$ 150 milhões... para uns R$ 24 milhões.",
    "E a dívida do Inter passa...|de R$ 1 bilhão.",
    "O presidente Barcellos sai no fim do ano.|O próximo herda tudo isso.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VOLTA EM 1 ANO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Inter', 4), (0, 'ano', 4), (0, 'assusta', 4), (1, 'queda', 4), (1, 'desculpas', 4), (1, 'Falhamos', 4),
         (2, 'cota', 4), (2, 'cinquenta', 4), (2, 'quatro', 4), (3, 'divida', 4), (3, 'bilhao', 4),
         (4, 'Barcellos', 4), (4, 'herda', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'ano') - 3, 160, .8); s.ting(s.W(0, 'assusta'), .3)
    s.thunk(s.W(1, 'queda') - 3, 160, .8); s.thunk(s.W(1, 'Falhamos') - 3, 180, 1.0)
    s.thunk(s.W(2, 'cota') - 3, 150, .7); s.thunk(s.W(2, 'cinquenta') - 3, 170, .9); s.thunk(s.W(2, 'quatro') - 3, 180, 1.0)
    s.thunk(s.W(3, 'divida') - 3, 150, .7); s.thunk(s.W(3, 'bilhao') - 3, 180, 1.0)
    s.thunk(s.W(4, 'Barcellos') - 3, 150, .7); s.ting(s.W(4, 'herda'), .3)
