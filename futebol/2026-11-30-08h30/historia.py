"""anima.futebol — 30/11/2026 08h30 — BASTIDORES · EP. 7 — Renato Gaúcho detona o VAR depois de Corinthians 3 x 1 Grêmio.
Fontes (conferidas em 30/11/2026, ver fatos.txt): ESPN Brasil (2 matérias), GremioNews, Zona Mista, O Time do Povo, Foco MT (Agência Esporte).
Renato disse que a bola bateu no braço de Yuri Alberto no 1º gol (8 min) e cobrou o VAR; garantiu o Grêmio na 1ª divisão e pediu
no mínimo 50 mil na Arena contra o Mirassol (qua 2/12 21h30). Grêmio 18º com 41.
Sem escudos/logos: times por plaquinhas e cores; técnico e jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Foi mão do Yuri Alberto? O Renato Gaúcho diz que sim.",
    "No primeiro gol do Corinthians, a bola bateu no braço, segundo Renato.",
    "E ele cobrou: por que o VAR não chamou o árbitro?",
    "O Grêmio perdeu por três a um... e está em décimo oitavo.",
    "Mesmo assim, Renato garantiu: o Grêmio fica na primeira divisão.",
    "E pediu, no mínimo... cinquenta mil na Arena, contra o Mirassol.",
]
CAPTXT = [
    "Foi mão do Yuri Alberto?|O Renato Gaúcho diz que sim.",
    "No 1º gol do Corinthians, a bola|bateu no braço, segundo Renato.",
    "E ele cobrou: por que o VAR|não chamou o árbitro?",
    "O Grêmio perdeu por 3 a 1...|e está em 18º.",
    "Mesmo assim, Renato garantiu:|o Grêmio fica na 1ª divisão.",
    "E pediu, no mínimo... 50 mil|na Arena, contra o Mirassol.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI MÃO?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [1, 3]
CHECK = [(0, 'mao', 4), (0, 'Yuri', 4), (0, 'sim', 4), (1, 'primeiro', 4), (1, 'braco', 4), (1, 'Renato', 4),
         (2, 'VAR', 4), (2, 'arbitro', 4), (3, 'um', 4), (3, 'oitavo', 4), (4, 'garantiu', 4), (4, 'divisao', 4),
         (5, 'minimo', 4), (5, 'mil', 4), (5, 'Mirassol', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'mao') - 3, 160, .8); s.ting(s.W(0, 'sim'), .3)
    pr = s.W(1, 'primeiro') - 3
    s.chute(pr); s.rede(pr + 8); s.rugido(pr + 9, 1.2, .4)
    s.thunk(s.W(1, 'braco') - 3, 180, 1.0)
    s.thunk(s.W(2, 'VAR') - 3, 170, .9); s.thunk(s.W(2, 'arbitro') - 3, 160, .8)
    s.apito(s.W(3, 'perdeu') - 4, longo=True); s.thunk(s.W(3, 'um') - 3, 180, 1.0); s.thunk(s.W(3, 'oitavo') - 3, 170, .9)
    s.thunk(s.W(4, 'garantiu') - 3, 160, .8); s.ting(s.W(4, 'divisao'), .3)
    s.thunk(s.W(5, 'mil') - 3, 180, 1.0); s.rugido(s.W(5, 'mil') - 2, 1.6, .45); s.thunk(s.W(5, 'Mirassol') - 3, 160, .8)
