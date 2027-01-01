# REAPROVEITADO em 01/01/2027 19h (30 e 31/12 não foram agendados: limite do Metricool).
# REAPROVEITADO em 31/12/2026 12h (o de 30/12 12h não foi agendado: limite do Metricool).
"""anima.futebol — 30/12/2026 12h — HISTÓRIA · EP. 17 (só registro interno; sem rótulo na tela).
Ronaldo 2008: quatro meses treinando na Gávea... e assinou com o Corinthians.
Fontes (ver fatos.txt): Trivela (05/04/2025), TNH1 (06/04/2025), Planet Football (nostalgia), Lance! ("Há dez anos, Corinthians
apresentava Ronaldo"), Gazeta do Povo (10/12/2008, "Decepcionado, presidente do Flamengo critica Ronaldo").
Tom neutro entre torcidas. Sem escudo e sem rosto real: Ronaldo = boneco genérico + placa; times por cores e plaquinha."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MERCADO  ·  2008'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Ronaldo passou quatro meses treinando no Flamengo... e assinou com o Corinthians.",
    "Em dois mil e oito, ainda no Milan, o Fenômeno machuca o joelho esquerdo.",
    "Ele sai do Milan sem contrato. E vai se recuperar onde? Na Gávea.",
    "Treina no Flamengo por quatro meses... mas não assina nada.",
    "Anos depois, o Ronaldo contou: eu tinha certeza absoluta que ia jogar ali.",
    "E completou: não fizeram nada.",
    "O Flamengo conta outra história: queria esperar a recuperação física antes do contrato.",
    "Aí entra o Corinthians, do presidente Andrés Sanchez.",
    "Detalhe: o Corinthians tinha acabado de jogar... a Série B.",
    "Em dezembro de dois mil e oito, o Ronaldo fecha com o Corinthians.",
    "No dia doze, milhares de torcedores vão ao Parque São Jorge.",
    "Anos depois, o ex-presidente do Flamengo, Márcio Braga, chamou o Ronaldo de... falso.",
    "E em dois mil e nove? O Ronaldo é campeão paulista...",
    "E campeão da Copa do Brasil, com gol na final contra o Internacional.",
    "Quatro meses na Gávea, título no Corinthians. E aí... o Flamengo errou?",
]
CAPTXT = [
    "O Ronaldo passou 4 meses treinando no Flamengo...|e assinou com o Corinthians.",
    "Em 2008, ainda no Milan,|o Fenômeno machuca o joelho esquerdo.",
    "Ele sai do Milan sem contrato.|E vai se recuperar onde? Na Gávea.",
    "Treina no Flamengo por 4 meses...|mas não assina nada.",
    "Anos depois, o Ronaldo contou: eu tinha|certeza absoluta que ia jogar ali.",
    "E completou:|não fizeram nada.",
    "O Flamengo conta outra história: queria esperar|a recuperação física antes do contrato.",
    "Aí entra o Corinthians,|do presidente Andrés Sanchez.",
    "Detalhe: o Corinthians tinha acabado|de jogar... a Série B.",
    "Em dezembro de 2008,|o Ronaldo fecha com o Corinthians.",
    "No dia 12, milhares de torcedores|vão ao Parque São Jorge.",
    "Anos depois, o ex-presidente do Flamengo,|Márcio Braga, chamou o Ronaldo de... falso.",
    "E em 2009?|O Ronaldo é campeão paulista...",
    "E campeão da Copa do Brasil, com gol|na final contra o Internacional.",
    "4 meses na Gávea, título no Corinthians.|E aí... o Flamengo errou?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O FLA ERROU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [7, 9, 13]
CHECK = [(0, 'Corinthians', 2), (1, 'esquerdo', 2), (2, 'Gavea', 2), (3, 'nada', 2), (4, 'ali', 2), (5, 'nada', 2),
         (6, 'contrato', 2), (7, 'Sanchez', 2), (8, 'B', 2), (9, 'Corinthians', 2), (10, 'Jorge', 2), (11, 'falso', 2),
         (12, 'paulista', 2), (13, 'Internacional', 2), (14, 'errou', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'quatro', 1.0, 200); T(0, 'Corinthians', 1.0, 210)
    T(1, 'Milan', .9, 170); T(1, 'joelho', 1.0, 200)
    T(2, 'contrato', .9, 180); T(2, 'Gavea', 1.0, 210)
    T(3, 'quatro', 1.0, 200); T(3, 'nada', .9, 180)
    T(4, 'certeza', .9, 180); T(4, 'ali', .9, 180)
    T(5, 'nada', 1.0, 210)
    T(6, 'outra', .9, 170); T(6, 'contrato', .9, 180)
    T(7, 'Corinthians', 1.0, 200); T(7, 'Sanchez', .9, 180)
    T(8, 'Detalhe', .8, 170); T(8, 'B', 1.0, 210)
    T(9, 'dezembro', .9, 180); T(9, 'fecha', 1.0, 200)
    T(10, 'doze', .9, 180); s.rugido(s.W(10, 'Jorge') - 2)
    T(11, 'Braga', .9, 180); T(11, 'falso', 1.0, 210)
    T(12, 'nove', .9, 180); s.ting(s.W(12, 'paulista') - 2, .45)
    s.chute(s.W(13, 'gol') - 3); s.rede(s.W(13, 'final') - 2); s.rugido(s.W(13, 'final') + 2); T(13, 'Internacional', .9, 180)
    T(14, 'Gavea', .9, 180); T(14, 'errou', 1.0, 200)
