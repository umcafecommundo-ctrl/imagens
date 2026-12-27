"""Formato FÁBULA: "A orelha quente" (28/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quando alguém pensa em você, a sua orelha esquenta. Tema: a mãe (que pensa em todo mundo).
Piada nos 6 s: "A minha orelha é tão quente que a minha mãe fritou um ovo nela! E ficou no ponto!"
Pista: a orelha do Lipe esquenta sempre às seis da manhã, ao meio-dia e às duas da madrugada; e a mãe usa touca de lã até no calor
("a minha orelha vive gelada"). O Lipe acha que é a Duda, a menina mais bonita da sala.
Conflito: na feira de ciências a mãe aparece de touca com casaco e marmita: "Mãe, você não tem mais nada pra pensar, não?".
Reviravolta: às duas da madrugada a porta abre: era a mãe ("Será que ele ainda gosta de mim?"); seis = ônibus, meio-dia = almoço
com a foto dele. 2ª virada: a touca escorrega e a orelha da mãe está gelada: ela pensa em todo mundo e ninguém pensa nela.
O Lipe pensa nela com força e a orelha dela esquenta pela 1ª vez em anos. Fim engraçado: o pai pensa tanto nela que agora é ela
que frita ovo na orelha. Moral: "Pense em quem passa o dia inteiro pensando em você."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['orelha', 'esquenta', 'quente', 'ovo', 'ponto', 'vermelhinha', 'fogo', 'carta', 'duda', 'certeza', 'estranha',
          'horas', 'seis', 'duas', 'madrugada', 'touca', 'gelada', 'tudo', 'pe', 'feira', 'marmita', 'riu', 'pensar', 'nada',
          'nome', 'quem', 'devagar', 'mae', 'gosta', 'entendeu', 'foto', 'nunca', 'gelo', 'ninguem', 'forca', 'rosa',
          'vermelha', 'primeira', 'quentinha', 'alarmes', 'pai', 'voce', 'pense']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quando pensam em você, a orelha esquenta.",
    "E o Lipe tinha um problema: A minha orelha é tão quente que a minha mãe fritou um ovo nela! E ficou no ponto!",
    "Aqui, todo mundo sente. Se a avó lembra do neto, a orelha dele fica vermelhinha.",
    "O carteiro vive com as duas orelhas pegando fogo. Metade da cidade espera carta dele.",
    "Mas a do Lipe era a mais quente da escola. E ele tinha certeza: era a Duda, a menina mais bonita da sala.",
    "Só que tinha uma coisa estranha. A orelha esquentava sempre nas mesmas horas.",
    "Às seis da manhã. Ao meio-dia. E às duas da madrugada, quando a casa inteira dormia.",
    "E tinha outra coisa: a mãe usava touca de lã até no calor. É que a minha orelha vive gelada, filho.",
    "A mãe perguntava tudo: Comeu? Levou casaco? Escovou o dente?",
    "O Lipe foi ficando cansado: Mãe, para de pegar no meu pé!",
    "Até que, na feira de ciências, a mãe apareceu na escola. De touca, com casaco e marmita.",
    "A turma inteira riu. E o Lipe falou alto: Mãe, você não tem mais nada pra pensar, não?",
    "A mãe abaixou a cabeça. Puxou a touca. E foi embora sem falar nada.",
    "Pra piorar, a Duda olhou pra ele e disse: Pensar em você? Eu nem sei o seu nome.",
    "Então, quem era? Naquela noite, o Lipe ficou acordado, esperando.",
    "Duas da madrugada. A orelha pegou fogo. E a porta do quarto abriu devagar.",
    "Era a mãe. Ela cobriu o Lipe, olhou pra ele um tempão e sussurrou: Será que ele ainda gosta de mim?",
    "E o Lipe entendeu. Seis da manhã: a hora do ônibus dela. Meio-dia: o almoço dela, com a foto dele no celular.",
    "Não era a Duda. Nunca foi. Era a mãe, pensando nele o dia inteiro.",
    "Aí a touca escorregou. E o Lipe encostou a mão na orelha da mãe. Estava gelada. Gelada como gelo.",
    "Ela pensava em todo mundo. Mas fazia anos que ninguém lembrava de pensar nela.",
    "O Lipe abraçou a mãe e pensou nela com tanta força que a cabeça até tremeu.",
    "E a orelha da mãe foi ficando rosa. Depois vermelha. Pela primeira vez em anos. Ela chorou rindo: Tá quentinha, filho!",
    "Agora o Lipe tem três alarmes. Seis da manhã, meio-dia e duas da madrugada. Só pra pensar nela.",
    "E o pai, quando descobriu, pensou tanto na mãe que agora é ela que frita ovo na orelha.",
    "Pense em quem passa o dia inteiro pensando em você.",
]
FALA_TIKTOK = "Manda pra sua mãe. Hoje é a orelha dela que vai esquentar."
CTA_TEXTO = "PENSA NA SUA MÃE HOJE"
TWIST = 15
FLASH = [15]
CAUDA = {12: .4, 20: .4}
CHECK = [(0, 'Nesta', 0), (0, 'esquenta', 4), (1, 'ovo', 4), (1, 'ponto', 4), (2, 'vermelhinha', 4), (3, 'fogo', 4), (3, 'carta', 4),
         (4, 'Duda', 4), (4, 'sala', 4), (5, 'estranha', 4), (5, 'horas', 4), (6, 'seis', 4), (6, 'duas', 4), (7, 'touca', 4), (7, 'gelada', 4),
         (8, 'Comeu', 4), (8, 'dente', 4), (9, 'pe', 4), (10, 'feira', 4), (10, 'marmita', 4), (11, 'riu', 4), (11, 'pensar', 4),
         (12, 'touca', 4), (12, 'nada', 4), (13, 'Pensar', 4), (13, 'nome', 4), (14, 'quem', 4), (14, 'esperando', 4), (15, 'fogo', 4),
         (15, 'devagar', 4), (16, 'mae', 4), (16, 'gosta', 4), (17, 'onibus', 4), (17, 'foto', 4), (18, 'Nunca', 4), (18, 'inteiro', 4),
         (19, 'escorregou', 4), (19, 'gelo', 4), (20, 'ninguem', 4), (20, 'nela', 4), (21, 'forca', 4), (21, 'tremeu', 4), (22, 'rosa', 4),
         (22, 'quentinha', 4), (23, 'alarmes', 4), (23, 'nela', 4), (24, 'pai', 4), (24, 'orelha', 4), (25, 'voce', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (21, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'esquenta'), .3)
    s.ting(W(1, 'ovo'), .3); s.trill(W(1, 'ponto'), .4, .1)
    s.ting(W(2, 'vermelhinha'), .3)
    s.whoosh(W(3, 'fogo'), .4, .12); s.ting(W(3, 'carta'), .25)
    s.trill(W(4, 'Duda'), .4, .1)
    s.ting(W(5, 'horas'), .25)
    s.ting(W(6, 'seis'), .3); s.ting(W(6, 'duas'), .3)
    s.ting(W(7, 'touca'), .25); s.whoosh(W(7, 'gelada'), .4, .1)
    s.ting(W(8, 'Comeu'), .2); s.ting(W(8, 'casaco'), .2); s.ting(W(8, 'dente'), .2)
    s.thunk(W(9, 'pe'), 130, .4)
    s.whoosh(W(10, 'feira'), .4, .12); s.ting(W(10, 'marmita'), .25)
    s.trill(W(11, 'riu'), .4, .1); s.thunk(W(11, 'pensar'), 110, .5)
    s.whoosh(W(12, 'embora'), .5, .14)
    s.thunk(W(13, 'nome'), 140, .4)
    s.whoosh(W(14, 'esperando'), .5, .12)
    s.whoosh(W(15, 'fogo'), .4, .12); s.whoosh(W(15, 'devagar'), .6, .12)
    s.whoosh(W(16, 'gosta'), .5, .12)
    s.ting(W(17, 'onibus'), .25); s.ting(W(17, 'foto'), .25)
    s.whoosh(W(18, 'inteiro'), .5, .14)
    s.whoosh(W(19, 'gelo'), .5, .12)
    s.thunk(W(21, 'tremeu'), 120, .4)
    s.trill(W(22, 'rosa'), .3, .08); s.trill(W(22, 'quentinha'), .5, .12)
    s.ting(W(23, 'seis'), .25); s.ting(W(23, 'duas'), .25)
    s.trill(W(24, 'orelha'), .4, .1)
    s.ting(W(25, 'voce'), .25)
