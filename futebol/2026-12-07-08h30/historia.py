"""anima.futebol — 07/12/2026 08h30 — BASTIDORES · EP. 20 (série só no registro interno, teste de 05/12 a 11/12).
Premiação do Palmeiras penta da Copa do Brasil: R$ 78 mi pelo título, R$ 96 mi na campanha; 3º título de 2026; Toluca no Intercontinental (Doha).
Fontes (ver fatos.txt): Gazeta Esportiva (07/12), Terra/Estadão Conteúdo (06/12), Primicias.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos; taça genérica."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  PREMIAÇÃO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras ficou rico com o penta? Olha a conta.",
    "Só pelo título, a CBF pagou ao Palmeiras... setenta e oito milhões de reais.",
    "Somando a campanha inteira, o prêmio chega a... noventa e seis milhões.",
    "E é o terceiro título do ano: Paulistão, Libertadores e Copa do Brasil.",
    "Agora o Verdão vai ao Catar, encarar o Toluca no Intercontinental.",
]
CAPTXT = [
    "O Palmeiras ficou rico com o penta?|Olha a conta.",
    "Só pelo título, a CBF pagou ao Palmeiras...|R$ 78 milhões.",
    "Somando a campanha inteira,|o prêmio chega a... R$ 96 milhões.",
    "E é o 3º título do ano: Paulistão,|Libertadores e Copa do Brasil.",
    "Agora o Verdão vai ao Catar,|encarar o Toluca no Intercontinental.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TIME DO ANO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'penta', 4), (1, 'CBF', 4), (1, 'oito', 4), (2, 'campanha', 4), (2, 'seis', 4),
         (3, 'terceiro', 4), (3, 'Paulistao', 4), (3, 'Libertadores', 4), (4, 'Catar', 4), (4, 'Toluca', 4)]


def SFX(s):
    s.thunk(s.W(0, 'penta') - 3, 170, .9); s.thunk(s.W(0, 'conta') - 3, 160, .8)
    s.thunk(s.W(1, 'oito') - 3, 180, 1.0); s.ting(s.W(1, 'oito'), .3)
    s.thunk(s.W(2, 'seis') - 3, 180, 1.0); s.ting(s.W(2, 'seis'), .3)
    s.thunk(s.W(3, 'Paulistao') - 3, 160, .8); s.thunk(s.W(3, 'Libertadores') - 3, 160, .8); s.thunk(s.W(3, 'Copa') - 3, 170, .9)
    s.apito(s.W(4, 'Catar') - 3); s.thunk(s.W(4, 'Toluca') - 3, 170, .9)
