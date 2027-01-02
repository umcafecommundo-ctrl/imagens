"""Formato FÁBULA: "As pegadas do pai" (03/01/2027, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, toda pegada brilha a noite inteira (de noite a rua vira um mapa de luz). Tema: o pai.
Piada nos 6 s: as pegadas do pai não vão pra lugar nenhum; até as do cachorro já foram na praia.
Pistas: toda manhã o chão na porta do quarto do Lipe brilha igual um tapete; o pai acorda cansado, de chinelo gasto.
Conflito: trabalho "mapa de pegadas da família"; a sala ri do risquinho da cama ao sofá; "Pai, você nunca vai a lugar nenhum!"
Reviravolta: de noite, a trilha grossa de mil pegadas da cama do pai até a porta do Lipe (febre, trovão, pesadelo); no armário,
os tênis velhos do pai com pegadas de montanha, praia, palco; bilhete "Guardei no dia em que o Lipe nasceu. Agora o meu caminho é outro."
2ª virada: o Lipe devolve os tênis ("Me leva na montanha?"); lá no alto, uma pegada grande e uma pequenininha do lado.
Fim leve: as pegadas do cachorro continuam indo direto pra geladeira.
Moral: "Tem pai que parou de ir longe só pra nunca ficar longe de você." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['pegada', 'brilha', 'noite', 'lugar', 'nenhum', 'cachorro', 'praia', 'mapa', 'luz', 'pastel', 'sofa', 'parado',
          'estranha', 'tapete', 'cansado', 'gasto', 'trabalho', 'montanha', 'riu', 'nunca', 'filho', 'corredor', 'trilha',
          'mil', 'porta', 'febre', 'trovao', 'pesadelo', 'andava', 'tenis', 'palco', 'longe', 'nasceu', 'caminho', 'escolheu',
          'vez', 'grande', 'pequenininha', 'andou', 'geladeira']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, toda pegada brilha a noite inteira.",
    "E o Lipe tinha um problema: As pegadas do meu pai não vão pra lugar nenhum! Até as do cachorro já foram na praia!",
    "De noite, a rua vira um mapa de luz. Dá pra ver por onde cada um andou.",
    "As pegadas da mãe vão até o trabalho. As da vó vão até a feira, e dão três voltas na barraca do pastel.",
    "Já as do pai do Lipe? Da cama até a cozinha. Da cozinha até o sofá. E só.",
    "E o Lipe morria de vergonha: Meu pai é o homem mais parado da cidade.",
    "Só que tinha uma coisa estranha. Toda manhã, o chão na porta do quarto do Lipe brilhava igual um tapete.",
    "E o pai acordava sempre cansado, de chinelo gasto, como quem andou a noite toda.",
    "Até que a professora passou um trabalho: o mapa de pegadas da família.",
    "Os colegas mostraram pegada na montanha, pegada na neve, pegada no avião.",
    "O Lipe mostrou a dele. Um risquinho da cama até o sofá. A sala inteira riu.",
    "Em casa, ele jogou o mapa no chão: Pai, você nunca vai a lugar nenhum!",
    "O pai pegou o mapa, dobrou com cuidado e só disse: Tá bom, filho.",
    "Naquela noite, o Lipe acordou com sede. E, no escuro, viu o chão do corredor.",
    "Era uma trilha grossa, de mil pegadas, uma em cima da outra. Da cama do pai até a porta dele.",
    "A noite da febre. A noite do trovão. A noite do pesadelo.",
    "O pai nunca ficou parado. Ele andava a noite inteira. Só que sempre pro mesmo lugar.",
    "No fundo do armário, o Lipe achou um par de tênis velhos. Com pegadas antigas.",
    "Pegada na montanha. Na praia. No palco de um show. O pai já tinha ido longe. Muito longe.",
    "Dentro do tênis, um bilhete: Guardei no dia em que o Lipe nasceu. Agora o meu caminho é outro.",
    "O pai não parou de andar. Ele só escolheu pra onde ir. E escolheu o Lipe.",
    "No sábado, o Lipe entregou os tênis pro pai: Agora é a sua vez. Me leva na montanha?",
    "E lá no alto, de noite, brilhava uma trilha nova. Uma pegada grande. E uma pequenininha do lado.",
    "Na escola, o Lipe refez o mapa: Meu pai é o homem que mais andou na cidade.",
    "E o cachorro? As pegadas dele continuam indo direto pra geladeira.",
    "Tem pai que parou de ir longe só pra nunca ficar longe de você.",
]
FALA_TIKTOK = "Manda pro pai que andava a noite inteira até a sua porta."
CTA_TEXTO = "MANDA PRO PAI QUE ANDAVA ATÉ A SUA PORTA DE NOITE"
TWIST = 14
FLASH = [14]
CAUDA = {12: .4, 19: .4}
CHECK = [(0, 'inteira', 4), (1, 'praia', 4), (2, 'andou', 4), (3, 'pastel', 4), (4, 'so', 4), (5, 'cidade', 4), (6, 'tapete', 4),
         (7, 'toda', 4), (8, 'familia', 4), (9, 'aviao', 4), (10, 'riu', 4), (11, 'nenhum', 4), (12, 'filho', 4), (13, 'corredor', 4),
         (14, 'dele', 4), (15, 'pesadelo', 4), (16, 'lugar', 4), (17, 'antigas', 4), (18, 'longe', 4), (19, 'outro', 4), (20, 'Lipe', 4),
         (21, 'montanha', 4), (22, 'lado', 4), (23, 'cidade', 4), (24, 'geladeira', 4), (25, 'voce', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (20, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'brilha'), .3)
    s.thunk(W(1, 'nenhum'), 120, .35); s.ting(W(1, 'praia'), .25)
    s.whoosh(W(2, 'mapa'), .4, .1); s.ting(W(2, 'luz'), .25)
    s.ting(W(3, 'pastel'), .25)
    s.thunk(W(4, 'sofa'), 90, .35)
    s.whoosh(W(5, 'vergonha'), .4, .1)
    s.ting(W(6, 'tapete'), .35)
    s.thunk(W(7, 'cansado'), 80, .3)
    s.ting(W(8, 'trabalho'), .25)
    s.whoosh(W(9, 'montanha'), .4, .1); s.whoosh(W(9, 'aviao'), .5, .1)
    s.thunk(W(10, 'riu'), 110, .4)
    s.thunk(W(11, 'chao'), 120, .45)
    s.whoosh(W(12, 'dobrou'), .3, .08)
    s.whoosh(W(13, 'escuro'), .4, .1)
    s.ting(W(14, 'mil'), .4); s.whoosh(W(14, 'porta'), .5, .12)
    s.thunk(W(15, 'trovao'), 90, .4)
    s.ting(W(16, 'lugar'), .3)
    s.thunk(W(17, 'armario'), 100, .3)
    s.whoosh(W(18, 'palco'), .4, .1); s.ting(W(18, 'longe', 1), .3)
    s.ting(W(19, 'nasceu'), .4)
    s.ting(W(20, 'escolheu'), .35)
    s.whoosh(W(21, 'montanha'), .5, .12)
    s.ting(W(22, 'pequenininha'), .4)
    s.ting(W(23, 'andou'), .3)
    s.ting(W(24, 'geladeira'), .3)
    s.ting(W(25, 'voce'), .25)
