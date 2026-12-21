"""anima.futebol — 21/12/2026 08h30 — BASTIDORES · EP. 38 (série só no registro interno; sem rótulo na tela).
Yuri Alberto abre mão de R$ 164 mi e deixa o Corinthians; venda até 4/1/2027 ainda dá metade ao clube.
Fontes (ver fatos.txt): ESPN, Gazeta Esportiva, Lance!, Band, Terra, Meu Timão (20/12/2026).
Sem escudos/logos: times por plaquinhas e cores; jogadores e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MERCADO DA BOLA  ·  2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Yuri Alberto abriu mão de cento e sessenta e quatro milhões... pra sair do Corinthians.",
    "O acordo saiu neste domingo. Dezenove milhões eram salário e imagem atrasados.",
    "O resto era o contrato... que ia até julho de dois mil e trinta.",
    "Foram oitenta e sete gols, três títulos... e uma briga na Justiça.",
    "Se for vendido até quatro de janeiro, o Corinthians fica com metade.",
    "Passou desse dia... ele sai de graça.",
]
CAPTXT = [
    "Yuri Alberto abriu mão de R$ 164 milhões...|pra sair do Corinthians.",
    "O acordo saiu neste domingo.|R$ 19 milhões eram salário e imagem atrasados.",
    "O resto era o contrato...|que ia até julho de 2030.",
    "Foram 87 gols, 3 títulos...|e uma briga na Justiça.",
    "Se for vendido até 4 de janeiro,|o Corinthians fica com metade.",
    "Passou desse dia...|ele sai de graça.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ELE FEZ CERTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Yuri', 4), (0, 'cento', 4), (0, 'Corinthians', 4), (1, 'domingo', 4), (1, 'Dezenove', 4), (1, 'atrasados', 4),
         (2, 'resto', 4), (2, 'julho', 4), (3, 'oitenta', 4), (3, 'tres', 4), (3, 'Justica', 4),
         (4, 'vendido', 4), (4, 'quatro', 4), (4, 'metade', 4), (5, 'Passou', 4), (5, 'graca', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'cento') - 3, 190, 1.0); s.thunk(s.W(0, 'Corinthians') - 3, 170, .9)
    s.thunk(s.W(1, 'domingo') - 3, 160, .8); s.thunk(s.W(1, 'Dezenove') - 3, 190, 1.0)
    s.thunk(s.W(2, 'resto') - 3, 180, .9); s.thunk(s.W(2, 'julho') - 3, 180, 1.0)
    s.rede(s.W(3, 'oitenta') - 3); s.thunk(s.W(3, 'oitenta') - 3, 170, .9); s.thunk(s.W(3, 'tres') - 3, 180, 1.0); s.thunk(s.W(3, 'Justica') - 3, 200, 1.0)
    s.thunk(s.W(4, 'quatro') - 3, 180, 1.0); s.thunk(s.W(4, 'metade') - 3, 190, 1.0)
    s.apito(s.W(5, 'Passou') - 3, longo=True); s.thunk(s.W(5, 'graca') - 3, 190, 1.0); s.ting(s.W(5, 'graca') - 2, .3)
