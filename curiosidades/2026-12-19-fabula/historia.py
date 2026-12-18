"""Formato FÁBULA: "O tênis apertado" (19/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 5º dos 7).
Premissa: nesta cidade, quando alguém sente sua falta, seu sapato aperta (quanto mais saudade, mais aperta).
Tema: amizade (o amigo de infância deixado de lado, Davi). Piada nos 8 s: "andei igual pinguim a semana toda! A diretora achou que era dança nova!"
Pista: todo dia às quatro da tarde em ponto o tênis aperta mais forte (o Lipe acha que é a turma nova do recreio com saudade dele).
Conflito: o Davi aparece com dois picolés, a turma ri ("Olha o grudento!") e o Lipe: "Para de grudar em mim, Davi! Você é muito chato!"
Reviravolta: a turma está na sorveteria e nem lembra dele; na casa da árvore o Davi espera sozinho com dois sucos às quatro, a hora deles desde os cinco anos.
E o tênis do Davi é largo, sobrando: fazia tempo que ninguém sentia falta dele. O Lipe pede desculpa; 2ª virada: o Lipe vai embora e quem grita "Ai! Meu tênis!" é o Davi.
Moral: "Tem saudade com hora marcada. Não deixa ninguém esperando." CTA: "Manda pro amigo que você deixou de ver. Ele vai entender o tênis apertado."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['falta', 'sapato', 'aperta', 'apertou', 'pinguim', 'diretora', 'danca', 'saudade', 'chinelo', 'casamento', 'certeza', 'turma', 'mim', 'legal',
          'davi', 'arvore', 'quatro', 'ai', 'maior', 'palhaco', 'apertava', 'picoles', 'grudento', 'chato', 'cabeca', 'derretendo', 'nunca', 'sentado',
          'sorveteria', 'ninguem', 'quem', 'sozinho', 'suco', 'relogio', 'horas', 'cinco', 'esperando', 'largo', 'sobrando', 'desculpa', 'folgadinho',
          'tenis', 'amanha', 'hora', 'marcada']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quando alguém sente sua falta, seu sapato aperta.",
    "E o Lipe reclamava: Meu tênis apertou tanto que eu andei igual pinguim a semana toda! A diretora achou que era dança nova!",
    "Quanto mais saudade, mais aperta. A vó que tem neto longe anda de chinelo até em casamento.",
    "E o Lipe tinha certeza: É a turma nova. Eles não vivem sem mim.",
    "Porque, naquele ano, o Lipe tinha entrado pra turma mais legal do recreio.",
    "E tinha deixado o Davi pra trás. O amigo de sempre. O da casa na árvore.",
    "O Davi ainda chamava: Bora na casa da árvore hoje? E o Lipe: Hoje não dá, Davi.",
    "E todo dia, às quatro da tarde em ponto, o tênis do Lipe apertava tanto que ele gritava: Ai!",
    "A mãe comprou um número maior. Depois outro. O Lipe já tava de sapato de palhaço. E apertava.",
    "Um dia, o Davi apareceu no recreio com dois picolés. Um pra cada.",
    "A turma riu: Olha o grudento! E o Lipe, com vergonha, falou alto: Para de grudar em mim, Davi! Você é muito chato!",
    "O Davi abaixou a cabeça. E foi embora com os dois picolés derretendo.",
    "Naquela tarde, às quatro em ponto, o tênis apertou como nunca. O Lipe caiu sentado no meio da rua.",
    "Viu? Eles tão morrendo de saudade de mim! E foi mancando atrás da turma.",
    "Mas a turma tava na sorveteria. Rindo. Ninguém nem lembrou dele.",
    "Então quem era? O Lipe foi andando sem rumo. E parou embaixo da casa na árvore.",
    "Lá em cima, o Davi tava sozinho. Com dois copos de suco. Olhando o relógio. Quatro horas.",
    "A hora em que eles brincavam juntos. Todo dia. Desde os cinco anos.",
    "O tênis nunca apertou por causa da turma. Era o Davi. Todo dia, às quatro, esperando.",
    "E o pé do Davi? Num tênis largo, sobrando. Fazia tempo que ninguém sentia falta dele.",
    "O Lipe subiu correndo: Davi, desculpa. Eu fui muito chato. Ainda tem suco pra mim?",
    "O Davi sorriu e empurrou o copo. E o tênis do Lipe, pela primeira vez em meses, ficou folgadinho.",
    "Na hora de ir embora, o Lipe desceu a escada. E lá de cima, o Davi gritou: Ai! Meu tênis!",
    "O Lipe riu: Amanhã, às quatro? Às quatro.",
    "Tem saudade com hora marcada. Não deixa ninguém esperando.",
]
FALA_TIKTOK = "Manda pro amigo que você deixou de ver. Ele vai entender o tênis apertado."
CTA_TEXTO = "PRO AMIGO QUE AINDA TE ESPERA"
TWIST = 18
FLASH = [18]
CAUDA = {11: .5, 14: .5, 17: .4, 19: .5, 23: .8}
CHECK = [(0, 'aperta', 6), (1, 'pinguim', 8), (1, 'diretora', 8), (2, 'chinelo', 6), (3, 'mim', 4), (5, 'Davi', 4), (5, 'arvore', 6), (6, 'Hoje', 10),
         (7, 'quatro', 4), (7, 'Ai', 6), (8, 'maior', 4), (8, 'palhaco', 6), (9, 'picoles', 4), (10, 'grudento', 4), (10, 'chato', 4), (11, 'derretendo', 6),
         (12, 'nunca', 4), (12, 'sentado', 6), (13, 'mancando', 6), (14, 'sorveteria', 6), (14, 'dele', 4), (15, 'arvore', 6), (16, 'suco', 4), (16, 'horas', 6),
         (17, 'cinco', 6), (18, 'Davi', 4), (18, 'esperando', 6), (19, 'largo', 4), (19, 'dele', 6), (20, 'desculpa', 4), (20, 'mim', 4), (21, 'copo', 4),
         (21, 'folgadinho', 6), (22, 'escada', 4), (22, 'tenis', 8), (23, 'quatro', 6), (23, 'quatro', 20), (24, 'esperando', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (18, 'inspiradora')])


def SFX(s):
    W = s.W
    s.thunk(W(0, 'aperta') + 2, 300, .45); s.thunk(W(0, 'aperta') + 8, 340, .35)
    for k in range(4): s.thunk(W(1, 'pinguim') + k * 7, 260 + 40 * (k % 2), .3)
    s.trill(W(1, 'danca'), .4, .08)
    s.ting(W(2, 'chinelo'), .3)
    s.ting(W(3, 'certeza'), .25)
    s.torcida(s.cut(4), s.cut(5), .35); s.ting(W(4, 'legal'), .3)
    s.whoosh(W(5, 'tras') - 2, .5, .35)
    s.ting(W(6, 'arvore'), .2); s.whoosh(W(6, 'Hoje', 1) - 2, .3, .3)
    for k in range(4): s.ting(W(7, 'quatro') + k * 6, .14)
    s.thunk(W(7, 'apertava') + 2, 320, .45); s.thunk(W(7, 'Ai') - 2, 260, .5)
    s.thunk(W(8, 'maior'), 220, .3); s.thunk(W(8, 'outro'), 200, .3); s.trill(W(8, 'palhaco'), .4, .08); s.thunk(W(8, 'apertava') + 2, 320, .4)
    s.ting(W(9, 'picoles'), .3)
    s.torcida(s.cut(10), W(10, 'Lipe'), .4); s.thunk(W(10, 'chato') + 2, 110, .5)
    s.whoosh(W(11, 'embora'), .6, .25); s.splash(W(11, 'derretendo'), .15)
    for k in range(4): s.ting(W(12, 'quatro') + k * 6, .14)
    s.thunk(W(12, 'nunca') - 2, 340, .5); s.thunk(W(12, 'sentado') + 2, 130, .6)
    for k in range(4): s.thunk(W(13, 'mancando') + k * 9, 110 + 50 * (k % 2), .2)
    s.torcida(s.cut(14), W(14, 'Ninguem'), .3); s.ting(W(14, 'dele'), .25)
    s.patter(s.cut(15) + 4, W(15, 'parou'), 4, .08)
    s.ting(W(16, 'suco'), .2); for_q = W(16, 'horas')
    for k in range(4): s.ting(for_q + k * 6, .16)
    s.ting(W(17, 'cinco'), .3)
    s.whoosh(W(18, 'Era') - 2, .8, .45); s.ting(W(18, 'esperando'), .4)
    s.thunk(W(19, 'largo'), 150, .3); s.ting(W(19, 'dele') + 2, .3)
    s.patter(W(20, 'subiu'), W(20, 'Davi'), 8, .12)
    s.trill(W(21, 'folgadinho'), .5, .1)
    s.patter(W(22, 'desceu'), W(22, 'escada') + 8, 7, .1); s.thunk(W(22, 'Ai') - 2, 320, .5)
    s.ting(W(23, 'quatro', 1), .3)
    s.ting(W(24, 'esperando'), .3)
