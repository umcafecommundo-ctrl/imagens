"""Formato FÁBULA: "O presente que não gritou" (22/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, todo presente grita quanto custou. Tema: amizade (o colega quieto, Caio), amigo secreto da escola.
Piada nos 10 s: a meia da tia grita "Três por dez!"; a flor grita "Socorro! Eu fui roubada!".
Pista: o Caio vive com a mão no bolso (na prova, no trovão); depois do presente ele vai pôr a mão no bolso e para no meio do caminho.
Conflito: a bolinha de gude velha não grita nada, a turma ri e o Lipe diz "Isso nem é presente, Caio. É lixo."
Reviravolta: a bolinha não era muda, falava baixo demais pra quem estava rindo: "Tudo. Eu custei tudo." Era ela que o Caio segurava no bolso.
2ª virada: os dois cantam de mãos dadas com a bolinha no meio, e agora ela sussurra "Não tô à venda". Fim engraçado: a meia continua gritando.
Moral: "Presente caro grita. Presente de verdade fala baixinho." CTA: "Manda pro amigo que te deu o que tinha de melhor. Ele vai entender a bolinha."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['presente', 'grita', 'custou', 'vergonha', 'tres', 'dez', 'mil', 'duzentos', 'socorro', 'roubada', 'secreto', 'alto', 'caio', 'bolso',
          'cantar', 'medo', 'uau', 'bolinha', 'velha', 'riscada', 'nada', 'silencio', 'centavo', 'lixo', 'parou', 'gaveta', 'baixinho', 'muda',
          'tudo', 'lembrou', 'segurava', 'coragem', 'tremendo', 'desculpa', 'soltou', 'dadas', 'lindo', 'venda', 'verdade']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, todo presente grita quanto custou.",
    "E o Lipe morria de vergonha. No aniversário dele, a meia da tia gritou: Três por dez! Três por dez!",
    "O relógio do vizinho berrava: Mil e duzentos! E a flor que o pai pegou no jardim dos outros gritou: Socorro! Eu fui roubada!",
    "Aí chegou o amigo secreto da escola. E o Lipe só queria uma coisa: um presente que gritasse bem alto.",
    "Do lado dele sentava o Caio. Um menino quieto, que vivia com a mão no bolso. Na prova, mão no bolso. No trovão, mão no bolso.",
    "Um dia, o Lipe contou pra ele: Sábado eu vou cantar na frente de todo mundo. Tô morrendo de medo.",
    "Chegou a hora. O presente da Duda gritou: Duzentos reais! E a turma toda: Uau!",
    "E quem tirou o Lipe foi o Caio.",
    "Era uma caixinha torta. Dentro, uma bolinha de gude. Velha. Riscada.",
    "Todo mundo chegou perto pra ouvir o preço. E a bolinha... nada. Silêncio.",
    "A turma caiu na risada: Não custou nem um centavo!",
    "E o Lipe, morrendo de vergonha, falou: Isso nem é presente, Caio. É lixo.",
    "O Caio não respondeu. Só foi colocar a mão no bolso. E parou no meio do caminho.",
    "De noite, o Lipe jogou a bolinha no fundo da gaveta. Apagou a luz. E a casa ficou quieta.",
    "Foi aí que ele ouviu. A bolinha não era muda. Ela só falava baixo demais pra quem estava rindo.",
    "Ele encostou no ouvido. E ela sussurrou: Tudo. Eu custei tudo.",
    "E o Lipe lembrou. Na prova. No trovão. A mão no bolso. Era a bolinha que o Caio segurava.",
    "O Caio não deu uma bolinha velha. Ele deu a coragem dele.",
    "No sábado, o Lipe achou o Caio atrás do palco, com as duas mãos tremendo.",
    "Desculpa, Caio. Por que você me deu ela? E o Caio: Porque você falou que tava com medo.",
    "O Lipe colocou a bolinha na mão dele. E não soltou.",
    "Os dois cantaram assim, de mãos dadas, com a bolinha no meio. Desafinaram a música inteira. Foi lindo.",
    "Hoje, cada dia ela mora no bolso de um. E se alguém pergunta o preço, ela sussurra: Não tô à venda.",
    "Já a meia da tia, lá na gaveta, continua: Três por dez! Três por dez!",
    "Presente caro grita. Presente de verdade fala baixinho.",
]
FALA_TIKTOK = "Manda pro amigo que te deu o que tinha de melhor. Ele vai entender a bolinha."
CTA_TEXTO = "PRO AMIGO DA BOLINHA"
TWIST = 15
FLASH = [16]
CAUDA = {9: .6, 12: .6, 14: .3, 15: .7, 17: .5, 20: .5}
CHECK = [(0, 'Nesta', 0), (0, 'custou', 5), (1, 'Lipe', 0), (1, 'Tres', 8), (1, 'dez', 60), (2, 'Mil', 8), (2, 'Socorro', 9), (2, 'Eu', 9), (3, 'secreto', 0), (3, 'gritasse', 8),
         (4, 'sentava', 4), (4, 'quieto', 0), (4, 'prova', 0), (4, 'trovao', 9), (5, 'contou', 0), (5, 'vou', 2), (5, 'morrendo', 0), (6, 'Chegou', 4), (6, 'presente', 0), (6, 'Uau', 9),
         (8, 'caixinha', 0), (8, 'Velha', 5), (8, 'Riscada', 6), (9, 'perto', 5), (9, 'Silencio', 14), (10, 'caiu', 5), (11, 'vergonha', 0), (11, 'lixo', 6), (12, 'Caio', 4), (12, 'meio', 0),
         (13, 'noite', 5), (13, 'luz', 5), (13, 'quieta', 0), (14, 'ouviu', 0), (14, 'rindo', 0), (15, 'encostou', 9), (15, 'custei', 4), (16, 'Lipe', 2), (16, 'prova', 0), (16, 'bolso', 0), (16, 'segurava', 5),
         (17, 'coragem', 12), (18, 'maos', 0), (19, 'Desculpa', 4), (19, 'falou', 0), (20, 'soltou', 14), (21, 'cantaram', 5), (21, 'inteira', 0), (21, 'lindo', 12), (22, 'dia', 24), (22, 'venda', 6),
         (23, 'Tres', 10), (23, 'dez', 60), (24, 'caro', 5)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (9, 'triste'), (16, 'inspiradora')])


def SFX(s):
    W = s.W
    s.thunk(W(0, 'grita'), 160, .4); s.ting(W(0, 'custou'), .25)
    s.ting(W(1, 'Tres'), .3); s.ting(W(1, 'Tres', 1), .3)
    s.ting(W(2, 'Mil'), .3); s.thunk(W(2, 'Socorro'), 170, .4)
    s.ting(W(3, 'alto'), .3)
    s.thunk(W(4, 'trovao'), 80, .5)
    s.ting(W(6, 'Duzentos'), .3); s.torcida(W(6, 'Uau'), W(6, 'Uau') + 26, .25)
    s.whoosh(W(7, 'Caio'), .4, .2)
    s.ting(W(8, 'bolinha'), .3)
    s.whoosh(W(9, 'nada') - 6, .5, .12)
    s.torcida(W(10, 'caiu'), W(10, 'centavo') + 12, .25)
    s.thunk(W(11, 'lixo') + 2, 110, .5)
    s.thunk(W(13, 'gaveta'), 130, .4)
    s.ting(W(14, 'ouviu'), .15)
    s.ting(W(15, 'Tudo'), .25)
    s.thunk(W(16, 'trovao'), 80, .4); s.ting(W(16, 'bolinha'), .3)
    s.trill(W(17, 'coragem'), .6, .1)
    s.ting(W(20, 'soltou'), .3)
    s.torcida(W(21, 'lindo'), W(21, 'lindo') + 30, .3)
    s.ting(W(22, 'venda'), .3)
    s.ting(W(23, 'Tres'), .3); s.ting(W(23, 'Tres', 1), .3)
    s.ting(W(24, 'baixinho'), .25)
