"""Formato FÁBULA: "A piada do vô" (25/12/2026, Natal, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem não ri fica cinza (a risada pinta a gente). Tema: o avô das piadas ruins (avô, vô Tonico).
Piada nos 8 s: "Todo Natal eu fico cinza de vergonha do meu vô! Ano passado, o cachorro achou que eu era um poste!"
Pista: o caderninho de piadas do vô, em que as boas têm nota dois, as piores nota dez e a do pavê três estrelas e um coração.
Conflito: na ceia, na frente do amigo Davi: "Para, vô! Ninguém aguenta mais! Suas piadas são uma vergonha!" e o vô fica cinza.
Reviravolta: 1ª página do caderno: "Piada boa, só um ri. Piada ruim, a família inteira reclama junto. E reclamar junto também é rir."
e "No dia em que eu ficar cinza, alguém conta por mim." O Lipe sobe na cadeira e conta a do pavê. 2ª virada: no Natal seguinte quem conta é o Lipe.
Moral: "Tem gente que passa vergonha só pra família rir junto."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['cinza', 'vergonha', 'poste', 'risada', 'colorido', 'desbotando', 'colorida', 'piadas', 'horriveis', 'cachorro', 'pave', 'colher',
          'davi', 'medo', 'nunca', 'caderninho', 'nota', 'dez', 'coracao', 'proposito', 'natal', 'trabalho', 'transito', 'mercado',
          'para', 'silencio', 'primeira', 'junto', 'rir', 'pintar', 'tremida', 'cadeira', 'gritou', 'neto', 'familia']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quem não ri fica cinza.",
    "E o Lipe tinha um problema: Todo Natal eu fico cinza de vergonha do meu vô! Ano passado, o cachorro achou que eu era um poste!",
    "Aqui, a risada pinta a gente. Quem ri fica colorido. Quem vive sério vai desbotando.",
    "E o vô Tonico era a pessoa mais colorida da cidade. Por causa das piadas.",
    "Piadas horríveis. Ele contava até pro cachorro. E o cachorro ia embora.",
    "A favorita era a do Natal. Ele levantava com a colher: É pavê ou pa comê? E a família inteira: Ah, não, vô!",
    "Esse ano, o Davi, melhor amigo do Lipe, vinha pra ceia. E o Lipe morria de medo da piada.",
    "Vô, promete que hoje não tem piada? O vô fez cara de ofendido: Eu? Piada? Nunca!",
    "Mas, no quarto do vô, o Lipe achou um caderninho de piadas. Com uma nota do lado de cada uma.",
    "As boas tinham nota dois. As piores tinham nota dez. E a do pavê tinha três estrelas e um coração.",
    "O Lipe pensou: Meu vô sabe que é ruim. E conta de propósito!",
    "Na ceia, a família chegou cinza. A mãe, do trabalho. O pai, do trânsito. A tia, da fila do mercado.",
    "Aí o vô levantou. Pegou a colher. E o Lipe ficou cinza antes mesmo da piada.",
    "É pavê ou pa... Para, vô! Ninguém aguenta mais! Suas piadas são uma vergonha!",
    "A mesa ficou em silêncio. O vô sentou devagar. E, pela primeira vez na vida, ficou cinza.",
    "A ceia inteira foi desbotando. Até o pavê ficou cinza.",
    "Mais tarde, o Lipe abriu o caderninho. Na primeira página, estava escrito:",
    "Piada boa, só um ri. Piada ruim, a família inteira reclama junto. E reclamar junto também é rir.",
    "O vô nunca foi bobo. Piada ruim era o único jeito de pintar todo mundo de uma vez.",
    "E embaixo, com a letra tremida: No dia em que eu ficar cinza, alguém conta por mim.",
    "O Lipe subiu na cadeira. Pegou a colher. Tremendo. E gritou: É pavê ou pa comê?",
    "Silêncio. Aí a família inteira: Ah, não, Lipe! E todo mundo ficou colorido de uma vez.",
    "O vô voltou a ficar colorido. E, chorando de rir: Esse é o meu neto!",
    "No Natal seguinte, o Lipe chegou com um caderninho só dele. A primeira piada? Nota dez.",
    "Tem gente que passa vergonha só pra família rir junto.",
]
FALA_TIKTOK = "Manda pro vô ou pro tio que conta a piada do pavê todo Natal."
CTA_TEXTO = "PRO REI DO PAVÊ"
TWIST = 17
FLASH = [17]
CAUDA = {14: .5, 17: .4, 19: .5}
CHECK = [(0, 'Nesta', 0), (0, 'cinza', 4), (1, 'Todo', 4), (1, 'vergonha', 4), (1, 'poste', 4), (2, 'risada', 4), (2, 'colorido', 4), (2, 'desbotando', 4),
         (3, 'Tonico', 4), (3, 'piadas', 4), (4, 'cachorro', 4), (4, 'embora', 4), (5, 'colher', 4), (5, 'pave', 4), (5, 'nao', 4),
         (6, 'Davi', 4), (6, 'medo', 4), (7, 'promete', 4), (7, 'Nunca', 4), (8, 'caderninho', 4), (8, 'nota', 4), (9, 'dois', 4), (9, 'dez', 4), (9, 'coracao', 4),
         (10, 'proposito', 4), (11, 'cinza', 4), (11, 'trabalho', 4), (11, 'transito', 4), (11, 'mercado', 4), (12, 'colher', 4), (12, 'cinza', 4),
         (13, 'Para', 4), (13, 'vergonha', 4), (14, 'silencio', 4), (14, 'devagar', 4), (14, 'cinza', 4), (15, 'desbotando', 4), (15, 'pave', 4),
         (16, 'caderninho', 4), (16, 'pagina', 4), (17, 'boa', 4), (17, 'ruim', 4), (17, 'rir', 4), (18, 'bobo', 4), (18, 'pintar', 4), (19, 'tremida', 4), (19, 'mim', 4),
         (20, 'cadeira', 4), (20, 'Tremendo', 4), (20, 'come', 4), (21, 'Silencio', 4), (21, 'Lipe', 4), (21, 'colorido', 4),
         (22, 'neto', 4), (23, 'seguinte', 4), (23, 'caderninho', 4), (23, 'dez', 4), (24, 'vergonha', 4), (24, 'junto', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (13, 'triste'), (20, 'inspiradora')])


def SFX(s):
    W = s.W
    s.whoosh(W(0, 'cinza'), .4, .12)
    s.thunk(W(1, 'poste'), 150, .4)
    s.ting(W(2, 'colorido'), .3)
    s.trill(W(3, 'colorida'), .4, .1)
    s.whoosh(W(4, 'embora'), .4, .15)
    s.ting(W(5, 'pave'), .3); s.thunk(W(5, 'nao'), 130, .4)
    s.ting(W(6, 'Davi'), .25)
    s.ting(W(7, 'Nunca'), .25)
    s.ting(W(8, 'caderninho'), .3)
    s.ting(W(9, 'dez'), .25); s.trill(W(9, 'coracao'), .4, .1)
    s.thunk(W(10, 'proposito'), 140, .35)
    s.whoosh(W(11, 'cinza'), .4, .12)
    s.ting(W(12, 'colher'), .25)
    s.thunk(W(13, 'Para'), 110, .5)
    s.whoosh(W(14, 'cinza', 0), .6, .15)
    s.whoosh(W(16, 'pagina'), .4, .12)
    s.trill(W(17, 'rir'), .6, .12)
    s.ting(W(19, 'mim'), .25)
    s.ting(W(20, 'cadeira'), .25)
    s.thunk(W(21, 'Lipe'), 150, .4); s.trill(W(21, 'colorido'), .7, .14)
    s.ting(W(22, 'neto'), .3)
    s.ting(W(23, 'dez'), .3)
    s.ting(W(24, 'junto'), .25)
