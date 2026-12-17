"""anima.futebol — 17/12/2026 19h — HISTÓRIA · EP. 4 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
A dívida do Corinthians com a comissão de Vítor Pereira: -6 pontos e rebaixamento depois do campeonato. Resposta no fim: Botafogo.
Fontes (ver fatos.txt): Goal, Gazeta Esportiva, GCMais, Tupi, Terra, FogãoNET, Revista Oeste, A Gazeta, Jovem Pan.
Sem escudos/logos: times por plaquinhas e cores; personagens são bonecos genéricos com placa do nome."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO 2026  ·  A DÍVIDA NA FIFA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Corinthians pagou quase seis milhões... pra não ser rebaixado depois do campeonato.",
    "A história começa em dois mil e vinte e dois, com o técnico Vítor Pereira.",
    "No fim do ano, ele sai do clube e cita a saúde da sogra, em Portugal.",
    "Só que, em dezembro... ele é anunciado pelo Flamengo.",
    "O presidente do Corinthians disse: fui enganado. Ele respondeu: não houve mentira.",
    "Mas ficou uma conta. Cinco profissionais da comissão dele cobraram férias, décimo terceiro e FGTS.",
    "O caso foi parar na Fifa, que deu um prazo: trinta e um de dezembro.",
    "Sem pagar... menos seis pontos, num Brasileirão que já tinha acabado.",
    "Agora faz a conta. O Corinthians terminou em décimo segundo, com quarenta e sete.",
    "Tira seis... quarenta e um. Décimo sétimo lugar. Série B.",
    "E um time que já tinha caído ia voltar pra Série A. Adivinha quem?",
    "Ontem de manhã, o Corinthians pagou, e disse que não corre mais risco.",
    "E quem ia se salvar... era o Botafogo.",
    "Caiu em décimo sétimo, com quarenta e três... e segue na Série B.",
    "Perder ponto por causa de dívida... é justo?",
]
CAPTXT = [
    "O Corinthians pagou quase 6 milhões...|pra não ser rebaixado depois do campeonato.",
    "A história começa em 2022,|com o técnico Vítor Pereira.",
    "No fim do ano, ele sai do clube|e cita a saúde da sogra, em Portugal.",
    "Só que, em dezembro...|ele é anunciado pelo Flamengo.",
    "O presidente do Corinthians disse: \"fui enganado\".|Ele respondeu: \"não houve mentira\".",
    "Mas ficou uma conta. 5 profissionais da comissão|dele cobraram férias, 13º e FGTS.",
    "O caso foi parar na Fifa,|que deu um prazo: 31 de dezembro.",
    "Sem pagar... menos 6 pontos,|num Brasileirão que já tinha acabado.",
    "Agora faz a conta. O Corinthians|terminou em 12º, com 47.",
    "Tira 6... 41.|17º lugar. Série B.",
    "E um time que já tinha caído|ia voltar pra Série A. Adivinha quem?",
    "Ontem de manhã, o Corinthians pagou,|e disse que não corre mais risco.",
    "E quem ia se salvar...|era o Botafogo.",
    "Caiu em 17º, com 43...|e segue na Série B.",
    "Perder ponto por causa de dívida...|é justo?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "É JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [9, 12]
CHECK = [(0, 'rebaixado', 4), (1, 'Vitor', 6), (2, 'sogra', 4), (3, 'Flamengo', 4), (4, 'enganado', 4), (4, 'mentira', 2), (5, 'Cinco', 4), (5, 'FGTS', 2), (6, 'trinta', 4), (7, 'seis', 4),
         (8, 'sete', 2), (9, 'um', 4), (9, 'Serie', 4), (10, 'caido', 4), (10, 'Adivinha', 6), (11, 'pagou', 4), (11, 'risco', 2), (12, 'salvar', 2), (12, 'Botafogo', 6), (13, 'tres', 2), (13, 'Serie', 4), (14, 'justo', 4)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'seis', 1.0, 180); T(0, 'rebaixado', 1.0, 180)
    s.apito(s.W(1, 'dois') - 6); T(1, 'Vitor', .8, 160)
    T(2, 'sai', .8, 160); T(2, 'sogra')
    T(3, 'Flamengo', 1.0, 190)
    T(4, 'enganado', 1.0, 180); T(4, 'mentira', 1.0, 180)
    T(5, 'Cinco'); T(5, 'ferias', .7, 160); T(5, 'decimo', .7, 160); T(5, 'FGTS', .9)
    T(6, 'Fifa', .8, 160); T(6, 'trinta', 1.0, 180)
    T(7, 'seis', 1.0, 190); s.apito(s.W(7, 'acabado') - 3, longo=True)
    s.ting(s.W(8, 'conta') - 2, .3); T(8, 'sete', .9)
    T(9, 'quarenta', 1.0, 180); T(9, 'setimo', .9); T(9, 'Serie', 1.0, 190)
    T(10, 'caido', .8, 160); s.ting(s.W(10, 'Adivinha') - 2, .3)
    T(11, 'pagou', 1.0, 180); T(11, 'risco', .8, 160)
    s.ting(s.W(12, 'Botafogo') - 2, .35); T(12, 'Botafogo', 1.0, 190)
    T(13, 'tres', .9); T(13, 'Serie', 1.0, 180)
    T(14, 'ponto', .8, 160); T(14, 'justo', .9)
