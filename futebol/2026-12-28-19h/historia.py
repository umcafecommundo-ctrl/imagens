"""anima.futebol — 28/12/2026 19h — HISTÓRIA · EP. 15 (só registro interno; sem rótulo na tela).
A Resposta Histórica do Vasco (1924): a nova liga exigiu cortar 12 jogadores e o Vasco disse não.
Fontes (ver fatos.txt): Trivela (07/04/2024), Goal Brasil (07/04/2024), Netvasco (07/04/2023, contexto; 2020, troféu),
Correio da Manhã (05/04/2024), Lance! Lancepédia (construção de São Januário), Netvasco (São Januário 99 anos), IstoÉ.
Tema de racismo: tom sério, sem piada; neutro com os rivais de hoje (sem citar nomes de clubes da AMEA).
Sem escudo nem cruz de Malta: Vasco = plaquinha + camisa preta; Prestes = boneco genérico de terno + placa, sem rosto real."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'VASCO  ·  1924'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Em mil novecentos e vinte e quatro, exigiram que o Vasco cortasse doze jogadores... e o Vasco disse não.",
    "Tudo começa em mil novecentos e vinte e dois. O Vasco ganha a segundona do Rio e sobe.",
    "No ano seguinte... é campeão carioca pela primeira vez.",
    "Com um time de negros e operários, os Camisas Negras.",
    "Aí, em vinte e quatro, os clubes grandes da época criam uma nova liga.",
    "E o Vasco só entra se tirar do elenco... doze jogadores.",
    "A maioria, negros e pobres.",
    "A desculpa? Eles estariam fora dos... padrões morais.",
    "No dia sete de abril, o presidente José Augusto Prestes responde por carta.",
    "É o Ofício número... duzentos e sessenta e um.",
    "Desistimos de fazer parte da liga, diz a carta. E os doze ficam.",
    "O Vasco joga a liga antiga... e é campeão de novo.",
    "No ano seguinte, a nova liga aceita o Vasco.",
    "E com dinheiro de sócios e torcedores, o Vasco ergue São Januário, em mil novecentos e vinte e sete.",
    "O maior estádio do Brasil... até mil novecentos e quarenta.",
    "Cem anos depois, essa carta virou troféu do clube. E aí... o Vasco fez certo?",
]
CAPTXT = [
    "Em 1924, exigiram que o Vasco cortasse 12 jogadores...|e o Vasco disse não.",
    "Tudo começa em 1922. O Vasco|ganha a segundona do Rio e sobe.",
    "No ano seguinte...|é campeão carioca pela 1ª vez.",
    "Com um time de negros e operários,|os Camisas Negras.",
    "Aí, em 1924, os clubes grandes|da época criam uma nova liga.",
    "E o Vasco só entra se tirar do elenco...|12 jogadores.",
    "A maioria,|negros e pobres.",
    "A desculpa? Eles estariam fora dos...|padrões morais.",
    "No dia 7 de abril, o presidente|José Augusto Prestes responde por carta.",
    "É o Ofício número...|261.",
    "\"Desistimos de fazer parte\", diz a carta.|E os 12 ficam.",
    "O Vasco joga a liga antiga...|e é campeão de novo.",
    "No ano seguinte,|a nova liga aceita o Vasco.",
    "Com dinheiro de sócios e torcedores,|o Vasco ergue São Januário, em 1927.",
    "O maior estádio do Brasil...|até 1940.",
    "100 anos depois, essa carta virou troféu do clube.|E aí... o Vasco fez certo?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FEZ CERTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [2, 10, 13]
CHECK = [(0, 'nao', 2), (1, 'sobe', 2), (2, 'vez', 2), (3, 'Negras', 2), (4, 'liga', 2), (5, 'jogadores', 2), (6, 'pobres', 2),
         (7, 'morais', 2), (8, 'carta', 2), (9, 'um', 2), (10, 'ficam', 2), (11, 'novo', 2), (12, 'Vasco', 2), (13, 'sete', 2),
         (14, 'quarenta', 2), (15, 'certo', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'Vasco', .9, 180); T(0, 'doze', 1.0, 200); T(0, 'nao', 1.0, 200)
    T(1, 'segundona', .9, 180); T(1, 'sobe', 1.0, 200)
    s.apito(s.W(2, 'campeao') - 3, longo=True); s.ting(s.W(2, 'vez') - 2, .45)
    T(3, 'operarios', .9, 180); T(3, 'Negras', 1.0, 200)
    T(4, 'nova', .9, 180); T(4, 'liga', 1.0, 190)
    T(5, 'entra', .8, 170); T(5, 'doze', 1.0, 210)
    T(6, 'pobres', .9, 180)
    T(7, 'desculpa', .8, 170); T(7, 'morais', 1.0, 200)
    T(8, 'abril', .9, 180); T(8, 'Prestes', .9, 180); T(8, 'carta', 1.0, 190)
    T(9, 'duzentos', 1.0, 200)
    T(10, 'Desistimos', 1.0, 200); s.ting(s.W(10, 'ficam') - 2, .5); s.rugido(s.W(10, 'ficam') + 2)
    s.apito(s.W(11, 'campeao') - 3, longo=True); T(11, 'novo', 1.0, 200)
    T(12, 'aceita', .9, 180)
    T(13, 'Januario', 1.0, 200); T(13, 'sete', .9, 180)
    T(14, 'maior', 1.0, 200); T(14, 'quarenta', .9, 180)
    T(15, 'trofeu', .9, 180); T(15, 'certo', 1.0, 200)
