"""anima.futebol — 01/01/2027 12h — BASTIDORES · EP. 41 (série só no registro interno; sem rótulo na tela).
Napoli oficializa o volante André, revelado pelo Corinthians (31/12/2026): 11 mi de euros, Corinthians fica com metade.
Fontes (ver fatos.txt): Corriere dello Sport, Calciomercato.com, FC Inter 1908, 365Scores (anúncio oficial 31/12); Lance, Revista Oeste,
NSC Total, TuttoMercatoWeb, SoccerNews (valores, 70% -> 50%, ação na Justiça do Trabalho).
Sem escudos/logos: times por plaquinhas e cores; jogador e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MERCADO  ·  2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Corinthians vendeu o André por onze milhões de euros... e fica só com metade.",
    "O Napoli oficializou o volante, revelado pelo Corinthians, no último dia do ano.",
    "Em dezembro, ele foi à Justiça pedir a rescisão... por FGTS atrasado.",
    "O clube tinha setenta por cento dele... e cedeu para fechar a venda.",
    "Resultado: cerca de trinta e três milhões de reais pro Corinthians.",
]
CAPTXT = [
    "O Corinthians vendeu o André por 11 milhões de euros...|e fica só com metade.",
    "O Napoli oficializou o volante, revelado pelo Corinthians,|no último dia do ano.",
    "Em dezembro, ele foi à Justiça pedir a rescisão...|por FGTS atrasado.",
    "O clube tinha 70% dele...|e cedeu para fechar a venda.",
    "Resultado: cerca de R$ 33 milhões|pro Corinthians.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "BOM NEGÓCIO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Corinthians', 4), (0, 'Andre', 4), (0, 'onze', 4), (0, 'metade', 4), (1, 'Napoli', 4), (1, 'oficializou', 4),
         (1, 'revelado', 4), (1, 'ultimo', 4), (2, 'dezembro', 4), (2, 'Justica', 4), (2, 'rescisao', 4), (2, 'FGTS', 4),
         (3, 'setenta', 4), (3, 'cedeu', 4), (3, 'venda', 4), (4, 'Resultado', 4), (4, 'trinta', 4), (4, 'Corinthians', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'onze') - 3, 180, 1.0); s.thunk(s.W(0, 'metade') - 3, 190, 1.0)
    s.thunk(s.W(1, 'Napoli') - 3, 170, .9); s.ting(s.W(1, 'oficializou'), .25); s.thunk(s.W(1, 'revelado') - 3, 160, .8)
    s.thunk(s.W(2, 'Justica') - 3, 180, 1.0); s.thunk(s.W(2, 'FGTS') - 3, 190, 1.0)
    s.thunk(s.W(3, 'setenta') - 3, 180, 1.0); s.thunk(s.W(3, 'cedeu') - 3, 170, .9)
    s.thunk(s.W(4, 'trinta') - 3, 190, 1.0); s.ting(s.W(4, 'Corinthians'), .3)
