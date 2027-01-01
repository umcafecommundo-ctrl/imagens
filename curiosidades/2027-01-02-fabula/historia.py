"""Formato FÁBULA: "Os apitos do Caio" (02/01/2027, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem tem vontade de chorar apita igual chaleira (vapor na orelha, nariz vermelho, piiii). Tema: amizade (o melhor amigo, Caio).
Piada nos 6 s: o Lipe apita por tudo: no cinema acharam que era o alarme de incêndio.
O Caio nunca apita ("menino de ferro"). Pistas: a garrafa térmica sempre fechada, de onde sai um fiiiu abafado, e a careta
que o Caio faz toda vez que o Lipe apita, até o apito parar. Férias inteiras juntos; o Caio ri como quem guarda cada dia.
Conflito: no último dia chega o caminhão de mudança; o Caio só dá de ombros e o Lipe: "Você não sente nada! Nem vai sentir a minha falta!"
Reviravolta: a garrafa cai do caminhão: "Apitos guardados. Desde o dia em que eu soube da mudança." Centenas de apitos com bilhete:
o Caio sabia fazia três meses e engoliu cada um pra não estragar as últimas férias; nunca foi menino de ferro.
2ª virada: o bilhete mais antigo: o dia em que o Lipe dividiu o lanche com ele, guardado de alegria. O Lipe corre, o caminhão para
no sinal, o Caio apita pela primeira vez e os dois apitam juntos, igual um trem. Fim leve: por vídeo, a mãe já chamou o bombeiro duas vezes.
Moral: "Tem amigo que engole o próprio choro só pra você rir mais um dia." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['chorar', 'apita', 'chaleira', 'apito', 'cinema', 'incendio', 'vapor', 'caio', 'nunca', 'nada', 'ferro',
          'garrafa', 'termica', 'fechada', 'abafado', 'careta', 'ferias', 'guardar', 'mudanca', 'longe', 'ombros', 'tremeram',
          'sente', 'falta', 'caido', 'guardados', 'soube', 'centenas', 'bilhetinho', 'tres', 'meses', 'engoliu', 'lanche',
          'alegria', 'correndo', 'sinal', 'primeira', 'junto', 'trem', 'bombeiro', 'choro', 'rir']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quem tem vontade de chorar apita igual chaleira.",
    "E o Lipe tinha um problema: Eu apito por tudo! No cinema, acharam que era o alarme de incêndio!",
    "Sai vapor pela orelha e faz: piiiii! A vó apita na novela. O pai, quando o time perde.",
    "Mas o Caio, o melhor amigo do Lipe, nunca apitava. Nunquinha.",
    "Ralou o joelho? Nada. Perdeu o jogo? Nada. Era o menino de ferro.",
    "Só que o Caio tinha uma mania estranha. Andava pra todo lado com uma garrafa térmica, bem fechada.",
    "E, às vezes, lá de dentro, saía um barulhinho abafado: fiiiu.",
    "E toda vez que o Lipe apitava, o Caio aparecia do nada, fazendo careta, até o apito parar.",
    "Naquelas férias, os dois fizeram de tudo: cabana, pipa, guerra de balão de água.",
    "O Caio ria mais alto que nunca. Parecia que queria guardar cada dia.",
    "Até que, no último dia, parou um caminhão de mudança na casa do Caio.",
    "Ele ia morar em outra cidade. Longe. E o Caio só deu de ombros: É. Vou mudar.",
    "O Lipe apitou tão alto que as janelas tremeram. Mas o Caio? Nem um fiozinho de vapor.",
    "E o Lipe gritou: Você não sente nada! Você nem vai sentir a minha falta!",
    "O Caio apertou a garrafa térmica. E subiu no caminhão, sem dizer nada.",
    "Quando o caminhão virou a esquina, o Lipe viu no chão a garrafa. Tinha caído.",
    "Tinha uma etiqueta: Apitos guardados. Desde o dia em que eu soube da mudança.",
    "O Lipe abriu a tampa. E saiu um apito atrás do outro. Centenas. Cada um com um bilhetinho.",
    "Dia da cabana. Dia da pipa. Dia em que o Lipe riu tanto que caiu da cama.",
    "O Caio sabia da mudança fazia três meses. E engoliu cada apito, pra não estragar as últimas férias.",
    "Ele nunca foi um menino de ferro. Era só um menino que não queria ver o amigo apitar.",
    "O bilhete mais antigo dizia: Dia em que o Lipe dividiu o lanche comigo. Esse eu guardei de alegria.",
    "O Lipe saiu correndo atrás do caminhão. E o caminhão parou no sinal.",
    "O Caio desceu. E, pela primeira vez, apitou tão alto que os passarinhos voaram.",
    "E o Lipe apitou junto. Os dois, abraçados, apitando igual um trem.",
    "Agora eles se falam por vídeo. E apitam tanto, que a mãe do Lipe já chamou o bombeiro duas vezes.",
    "Tem amigo que engole o próprio choro só pra você rir mais um dia.",
]
FALA_TIKTOK = "Manda pro amigo que sempre fez careta pra você parar de chorar."
CTA_TEXTO = "MANDA PRO AMIGO QUE FAZIA CARETA PRA VOCÊ PARAR DE CHORAR"
TWIST = 19
FLASH = [20]
CAUDA = {14: .4, 20: .4}
CHECK = [(0, 'chaleira', 4), (1, 'incendio', 4), (2, 'perde', 4), (3, 'Nunquinha', 4), (4, 'ferro', 4), (5, 'fechada', 4), (6, 'fiiiu', 4),
         (7, 'parar', 4), (8, 'agua', 4), (9, 'dia', 4), (10, 'Caio', 4), (11, 'mudar', 4), (12, 'vapor', 4), (13, 'falta', 4),
         (14, 'nada', 4), (15, 'caido', 4), (16, 'mudanca', 4), (17, 'bilhetinho', 4), (18, 'cama', 4), (19, 'dois', 4), (20, 'apitar', 4),
         (21, 'alegria', 4), (22, 'sinal', 4), (23, 'voaram', 4), (24, 'trem', 4), (25, 'vezes', 4), (26, 'dia', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (22, 'inspiradora')])


def SFX(s):
    W = s.W
    s.trill(W(0, 'apita'), .5, .14); s.ting(W(0, 'chaleira'), .3)
    s.trill(W(1, 'apito'), .4, .14); s.thunk(W(1, 'incendio'), 140, .35)
    s.whoosh(W(2, 'vapor'), .5, .1); s.trill(W(2, 'piiiii'), .5, .14); s.ting(W(2, 'perde'), .25)
    s.ting(W(3, 'Nunquinha'), .3)
    s.thunk(W(4, 'ferro'), 90, .45)
    s.ting(W(5, 'garrafa'), .3)
    s.trill(W(6, 'fiiiu'), .4, .06)
    s.whoosh(W(7, 'careta'), .4, .1)
    s.whoosh(W(8, 'pipa'), .4, .1); s.splash(W(8, 'agua'), .35)
    s.ting(W(9, 'guardar'), .25)
    s.thunk(W(10, 'caminhao'), 80, .45)
    s.whoosh(W(11, 'Longe'), .5, .1)
    s.trill(W(12, 'apitou'), .6, .16); s.thunk(W(12, 'tremeram'), 100, .4)
    s.thunk(W(13, 'falta'), 110, .45)
    s.whoosh(W(14, 'subiu'), .6, .12)
    s.thunk(W(15, 'caido'), 120, .4)
    s.ting(W(16, 'guardados'), .35)
    s.trill(W(17, 'apito'), .6, .14); s.ting(W(17, 'bilhetinho'), .3)
    s.ting(W(18, 'cama'), .25)
    s.whoosh(W(19, 'engoliu'), .5, .12)
    s.whoosh(W(20, 'nunca'), .5, .14); s.ting(W(20, 'apitar'), .35)
    s.ting(W(21, 'alegria'), .35)
    s.whoosh(W(22, 'correndo'), .5, .12); s.thunk(W(22, 'sinal'), 100, .35)
    s.trill(W(23, 'apitou'), .7, .16)
    s.trill(W(24, 'trem'), .6, .16)
    s.ting(W(25, 'bombeiro'), .3)
    s.ting(W(26, 'rir'), .25)
