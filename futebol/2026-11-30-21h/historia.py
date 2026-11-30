"""anima.futebol — 30/11/2026 21h — BASTIDORES · EP. 9 — O Jardim fica no Flamengo?
Fontes (conferidas em 30/11/2026, ver fatos.txt): ESPN (Bruno Andrade, 30/11), Goal (30/11), O Tempo (30/11), TV Sim Brasil (30/11).
Jardim campeão brasileiro no 1º ano; coletiva após Coritiba 2x2: "uma minoria quer que eu fique, a maioria não"; contrato até 2027 com
cláusula de saída amigável; definição depois de Flamengo x Chapecoense (qua 2/12); Sérgio Conceição entre os nomes mais fortes.
Sem escudos/logos/taças reais: times por plaquinhas e cores; técnico e jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  FLAMENGO 2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Jardim fica no Flamengo? Olha o que ele disse.",
    "Campeão brasileiro no primeiro ano... e mesmo assim, pode sair.",
    "Ele falou: uma minoria quer que eu fique... a maioria não.",
    "O contrato vai até dois mil e vinte e sete... mas tem cláusula de saída.",
    "A resposta deve vir depois de quarta, contra a Chapecoense.",
    "E um dos nomes mais fortes pra vaga... Sérgio Conceição.",
]
CAPTXT = [
    "O Jardim fica no Flamengo?|Olha o que ele disse.",
    "Campeão brasileiro no 1º ano...|e mesmo assim, pode sair.",
    "Ele falou: uma minoria quer que eu|fique... a maioria não.",
    "O contrato vai até 2027...|mas tem cláusula de saída.",
    "A resposta deve vir depois de|quarta, contra a Chapecoense.",
    "E um dos nomes mais fortes pra|vaga... Sérgio Conceição.",
]
FALA_TIKTOK = "Comenta fica ou sai."
CTA_TEXTO = "FICA OU SAI?"
CTA_PALAVRA = 'FICA ou SAI'
TWIST = 2
FLASH = [1, 5]
CHECK = [(0, 'Jardim', 4), (0, 'fica', 4), (0, 'Flamengo', 4), (0, 'disse', 4), (1, 'Campeao', 4), (1, 'primeiro', 4), (1, 'sair', 4),
         (2, 'minoria', 4), (2, 'fique', 4), (2, 'maioria', 4), (3, 'contrato', 4), (3, 'sete', 4), (3, 'clausula', 4),
         (4, 'resposta', 4), (4, 'quarta', 4), (4, 'Chapecoense', 4), (5, 'nomes', 4), (5, 'Sergio', 4), (5, 'Conceicao', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'fica') - 3, 150, .7); s.ting(s.W(0, 'disse'), .25)
    s.thunk(s.W(1, 'Campeao') - 3, 170, .9); s.rugido(s.W(1, 'Campeao'), 1.0, .3); s.thunk(s.W(1, 'sair') - 3, 180, 1.0)
    s.thunk(s.W(2, 'minoria') - 3, 150, .7); s.thunk(s.W(2, 'maioria') - 3, 180, 1.0); s.ting(s.W(2, 'maioria'), .3)
    s.thunk(s.W(3, 'sete') - 3, 170, .9); s.thunk(s.W(3, 'clausula') - 3, 180, 1.0)
    s.apito(s.W(4, 'quarta') - 4); s.thunk(s.W(4, 'Chapecoense') - 3, 160, .8)
    s.thunk(s.W(5, 'Sergio') - 3, 180, 1.0); s.ting(s.W(5, 'Conceicao'), .3)
