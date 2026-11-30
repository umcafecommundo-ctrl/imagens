"""anima.futebol — 30/11/2026 19h — BASTIDORES · EP. 8 — Grêmio ou Palmeiras: quem leva a Copa do Brasil?
Fontes (conferidas em 30/11/2026, ver fatos.txt): Gazeta Esportiva (10/11 e 23/11), Lance! (23/11), Terra (12/11 e 21/11),
Metrópoles (10/11), ESPN. Final dom 6/12 16h, Mané Garrincha, jogo único pela 1ª vez; Palmeiras 4 títulos busca o 5º;
Grêmio 5, com o 6º iguala o Cruzeiro; Grêmio 18º com 41; final de 2020 Palmeiras 3x0 no agregado.
Sem escudos/logos/taças reais: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Grêmio ou Palmeiras: quem leva a Copa do Brasil?",
    "É domingo, às quatro da tarde, em Brasília... e em jogo único.",
    "O Palmeiras, tetra da América, quer a Copa do Brasil... número cinco.",
    "O Grêmio já tem cinco. Com a sexta... iguala o Cruzeiro.",
    "Só que o Grêmio chega na zona da queda... em décimo oitavo.",
    "E na última final entre eles... deu Palmeiras, três a zero.",
]
CAPTXT = [
    "Grêmio ou Palmeiras: quem leva|a Copa do Brasil?",
    "É domingo, às 16h, em Brasília...|e em jogo único.",
    "O Palmeiras, tetra da América, quer|a Copa do Brasil... número 5.",
    "O Grêmio já tem 5. Com a 6ª...|iguala o Cruzeiro.",
    "Só que o Grêmio chega na zona|da queda... em 18º.",
    "E na última final entre eles...|deu Palmeiras, 3 a 0.",
]
FALA_TIKTOK = "Comenta o campeão."
CTA_TEXTO = "QUEM LEVA?"
CTA_PALAVRA = 'O CAMPEÃO'
TWIST = 4
FLASH = [2, 5]
CHECK = [(0, 'Gremio', 4), (0, 'Palmeiras', 4), (0, 'leva', 4), (1, 'domingo', 4), (1, 'quatro', 4), (1, 'Brasilia', 4), (1, 'unico', 4),
         (2, 'tetra', 4), (2, 'cinco', 4), (3, 'cinco', 4), (3, 'sexta', 4), (3, 'Cruzeiro', 4), (4, 'queda', 4), (4, 'decimo', 4),
         (5, 'final', 4), (5, 'Palmeiras', 4), (5, 'tres', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Palmeiras') - 3, 150, .7); s.ting(s.W(0, 'leva'), .25)
    s.thunk(s.W(1, 'domingo') - 3, 150, .7); s.thunk(s.W(1, 'quatro') - 3, 170, .9); s.thunk(s.W(1, 'unico') - 3, 180, 1.0)
    s.thunk(s.W(2, 'tetra') - 3, 150, .7); s.thunk(s.W(2, 'cinco') - 3, 180, 1.0)
    s.thunk(s.W(3, 'cinco') - 3, 160, .8); s.thunk(s.W(3, 'sexta') - 3, 170, .9); s.ting(s.W(3, 'Cruzeiro'), .3)
    s.thunk(s.W(4, 'queda') - 3, 160, .8); s.thunk(s.W(4, 'decimo') - 3, 180, 1.0)
    p = s.W(5, 'Palmeiras') - 3
    s.apito(p - 2, longo=True); s.rugido(p + 2, 1.2, .4); s.thunk(s.W(5, 'tres') - 3, 180, 1.0); s.ting(s.W(5, 'tres'), .3)
