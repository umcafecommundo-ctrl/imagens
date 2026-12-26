"""Formato FÁBULA: "Branco de Lipe" (27/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, toda preocupação vira um cabelo branco (plim). Tema: a avó (vó Lurdes, coque branco enorme como uma nuvem).
Piada nos 8 s: "A minha vó tem tanto cabelo branco que, no escuro, ela acende! Ontem o vizinho achou que era a lua!"
Pista: cada vez que o Lipe sobe na mangueira, anda sem as mãos ou chega atrasado, plim, um fio novo na vó ("É a idade").
Conflito: os meninos riem ("algodão-doce"); véspera da festa da família: "Vó, amanhã não vai. Seu cabelo me dá vergonha."
Reviravolta: de noite, um fio branco encostado no ouvido FALA com a voz da vó: "Será que o Lipe chegou bem?"; todos os fios
falam o nome dele: o cabelo da vó não era branco de idade, era branco de Lipe; o de hoje: "Será que o meu neto tem vergonha de mim?";
o mais antigo: "Será que esse bebê vai gostar de mim?". 2ª virada: nasce o 1º fio branco do Lipe: "Será que a vó tá bem?".
Fim engraçado: o vizinho jura que a rua tem duas luas. Moral: "Cada cabelo branco da vó tem o seu nome."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['preocupacao', 'branco', 'acende', 'lua', 'plim', 'branquinho', 'luz', 'tres', 'penalti', 'ninguem', 'nuvem', 'toa',
          'novela', 'feijao', 'estranha', 'mangueira', 'maos', 'atrasado', 'idade', 'rir', 'vergonha', 'esquina', 'festa',
          'fuba', 'nada', 'chorou', 'falava', 'bem', 'comeu', 'escola', 'todos', 'nome', 'lipe', 'neto', 'bebe', 'desculpa',
          'bonita', 'meu', 'fio', 'primeiro', 'luas', 'vo']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, toda preocupação vira um cabelo branco.",
    "E o Lipe tinha um problema: A minha vó tem tanto cabelo branco que, no escuro, ela acende! Ontem o vizinho achou que era a lua!",
    "Aqui, quando alguém se preocupa, faz plim. E nasce um fio branquinho.",
    "A mãe ganha um com a conta de luz. O pai ganha três a cada pênalti.",
    "Mas ninguém tinha mais que a vó Lurdes. Um coque tão grande e tão branco que parecia uma nuvem.",
    "E o Lipe achava que a vó se preocupava à toa. Com a novela. Com o feijão.",
    "Só que tinha uma coisa estranha. Quando o Lipe subia na mangueira, plim. Um fio novo na vó.",
    "Na bicicleta sem as mãos, plim. Quando chegava atrasado, plim.",
    "E a vó sempre dizia a mesma coisa: Não é nada, filho. É a idade.",
    "Mas, na escola, os meninos começaram a rir: A vó do Lipe parece um algodão doce!",
    "E o Lipe foi ficando com vergonha. Pedia pra vó esperar lá na esquina.",
    "Até que chegou a festa da família. A vó fez até bolo de fubá.",
    "Na véspera, o Lipe disse: Vó, amanhã não vai, tá? Seu cabelo me dá vergonha.",
    "A vó não disse nada. Guardou o bolo. E foi pro quarto.",
    "Plim. Nasceu mais um fio branco. Mas, dessa vez, a vó chorou.",
    "De noite, o Lipe achou um fio branco no sofá. Encostou no ouvido. E o fio... falava.",
    "Era a voz da vó: Será que o Lipe chegou bem?",
    "Ele pegou outro: Será que o Lipe comeu? E outro: Será que riram dele na escola?",
    "Ele correu pro travesseiro da vó. Centenas de fios. Todos falavam o nome dele.",
    "Não era branco de idade. Era branco de Lipe. E o fio de hoje: Será que o meu neto tem vergonha de mim?",
    "O mais antigo, lá no fundo do coque, dizia: Será que esse bebê vai gostar de mim?",
    "O Lipe acordou a vó: Desculpa, vó. Seu cabelo é a coisa mais bonita da cidade.",
    "No sábado, a vó foi de coque solto, de mão dada com o Lipe. Um menino riu, e o Lipe disse: Esse branco é meu.",
    "E, de noite, plim. O primeiro fio branco do Lipe. Encostou no ouvido: Será que a vó tá bem?",
    "E o vizinho? Agora jura que a rua tem duas luas.",
    "Cada cabelo branco da vó tem o seu nome.",
]
FALA_TIKTOK = "Manda pra vó que ficou de cabelo branco de tanto cuidar de você."
CTA_TEXTO = "PRA VÓ DO CABELO BRANCO"
TWIST = 16
FLASH = [16]
CAUDA = {14: .4, 20: .4}
CHECK = [(0, 'Nesta', 0), (0, 'branco', 4), (1, 'acende', 4), (1, 'lua', 4), (2, 'plim', 4), (2, 'branquinho', 4), (3, 'luz', 4), (3, 'penalti', 4),
         (4, 'Lurdes', 4), (4, 'nuvem', 4), (5, 'novela', 4), (5, 'feijao', 4), (6, 'mangueira', 4), (6, 'novo', 4), (7, 'maos', 4), (7, 'atrasado', 4),
         (8, 'idade', 4), (9, 'rir', 4), (9, 'doce', 4), (10, 'vergonha', 4), (10, 'esquina', 4), (11, 'festa', 4), (11, 'fuba', 4),
         (12, 'amanha', 4), (12, 'vergonha', 4), (13, 'nada', 4), (13, 'quarto', 4), (14, 'Plim', 4), (14, 'chorou', 4), (15, 'sofa', 4),
         (15, 'falava', 4), (16, 'bem', 4), (17, 'comeu', 4), (17, 'escola', 4), (18, 'travesseiro', 4), (18, 'nome', 4), (19, 'idade', 4),
         (19, 'Lipe', 4), (19, 'vergonha', 4), (20, 'coque', 4), (20, 'bebe', 4), (21, 'desculpa', 4), (21, 'cidade', 4), (22, 'solto', 4),
         (22, 'meu', 4), (23, 'Plim', 4), (23, 'bem', 4), (24, 'luas', 4), (25, 'nome', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (21, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'branco'), .3)
    s.ting(W(1, 'acende'), .3); s.trill(W(1, 'lua'), .4, .1)
    s.ting(W(2, 'plim'), .4); s.trill(W(2, 'branquinho'), .3, .08)
    s.ting(W(3, 'luz'), .3); s.ting(W(3, 'tres'), .3)
    s.whoosh(W(4, 'nuvem'), .4, .12)
    s.ting(W(5, 'novela'), .2); s.ting(W(5, 'feijao'), .2)
    s.whoosh(W(6, 'mangueira'), .4, .12); s.ting(W(6, 'plim'), .4)
    s.ting(W(7, 'plim'), .4); s.ting(W(7, 'plim', 1), .4)
    s.ting(W(8, 'idade'), .2)
    s.trill(W(9, 'rir'), .4, .1)
    s.whoosh(W(10, 'esquina'), .4, .12)
    s.ting(W(11, 'fuba'), .25)
    s.thunk(W(12, 'vergonha', 0), 110, .5)
    s.whoosh(W(13, 'quarto'), .5, .14)
    s.ting(W(14, 'Plim'), .4)
    s.whoosh(W(15, 'falava'), .5, .12)
    s.ting(W(17, 'comeu'), .25); s.ting(W(17, 'escola'), .25)
    s.whoosh(W(18, 'nome'), .5, .14)
    s.whoosh(W(20, 'bebe'), .4, .12)
    s.ting(W(21, 'cidade'), .3)
    s.trill(W(22, 'meu'), .4, .1)
    s.ting(W(23, 'Plim'), .4); s.trill(W(23, 'bem'), .5, .12)
    s.trill(W(24, 'luas'), .4, .1)
    s.ting(W(25, 'nome'), .25)
