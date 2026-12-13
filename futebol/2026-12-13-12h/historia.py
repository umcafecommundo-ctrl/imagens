"""anima.futebol — 13/12/2026 12h — BASTIDORES · EP. 31 (série só no registro interno; sem rótulo na tela).
Joaquín Papa é o novo técnico do Flamengo (anunciado em 11/12/2026).
Fontes (ver fatos.txt): ESPN, Band, Lance, Infobae/EFE (11-12/12/2026).
Sem escudos/logos: times por plaquinhas e cores; o técnico é boneco genérico com placa."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  TÉCNICO NOVO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Papa dá certo no Flamengo? O clube anunciou o uruguaio Joaquín Papa como técnico.",
    "Ele tem quarenta anos e vinha do Independiente del Valle, do Equador.",
    "O contrato é de duas temporadas, até o fim... de dois mil e vinte e oito.",
    "Fã de Bielsa, ele terá Eduardo Barroca como coordenador técnico.",
    "E a missão agora é comandar o atual campeão brasileiro.",
]
CAPTXT = [
    "O Papa dá certo no Flamengo? O clube anunciou|o uruguaio Joaquín Papa como técnico.",
    "Ele tem 40 anos e vinha do|Independiente del Valle, do Equador.",
    "O contrato é de duas temporadas,|até o fim... de 2028.",
    "Fã de Bielsa, ele terá Eduardo Barroca|como coordenador técnico.",
    "E a missão agora é comandar|o atual campeão brasileiro.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PAPA DÁ CERTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Flamengo', 4), (0, 'uruguaio', 4), (1, 'Equador', 4), (2, 'oito', 4), (3, 'Barroca', 4), (4, 'campeao', 4)]


def SFX(s):
    s.thunk(s.W(0, 'uruguaio') - 3, 170, .9)
    s.thunk(s.W(1, 'quarenta') - 3, 170, .9); s.thunk(s.W(1, 'Equador') - 3, 160, .8)
    s.thunk(s.W(2, 'oito') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Bielsa') - 3, 160, .8); s.thunk(s.W(3, 'Barroca') - 3, 170, .9)
    s.apito(s.W(4, 'comandar') - 2); s.ting(s.W(4, 'campeao') - 2, .3)
