"""Formato FÁBULA: "A neve da mãe" (24/12/2026, véspera de Natal, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, no Natal, neva em cima de quem se sente sozinho (e faz quarenta graus). Tema: a mãe que trabalha no Natal (mãe).
Piada nos 8 s: "Faz quarenta graus, eu tô de bermuda e tá nevando na minha cabeça! O sorveteiro me ofereceu emprego!"
Pista: a mãe chega todo dia de casaco, molhado, com floquinho branco no ombro ("É o ar-condicionado da loja, filho"); e de madrugada,
quando ela senta na beira da cama, a neve do Lipe para um pouquinho.
Conflito: véspera de Natal, ela vai trabalhar até tarde; "Você gosta mais da loja do que de mim! Eu passo o Natal sozinho!"
Reviravolta: na loja, uma nevasca inteira em cima da mãe, embrulhando presente dos outros com a foto do Lipe no caixa: o casaco era pra
neve DELA, de saudade dele; e o último pacote, "Pro Lipe", é a bicicleta vermelha. 2ª virada: o gerente sozinho começa a nevar e o Lipe
abraça ele também. Moral: "Tem mãe que trabalha no Natal pra você ter um Natal."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['natal', 'neva', 'sozinho', 'quarenta', 'nevando', 'sorveteiro', 'nuvenzinha', 'dezembro', 'presentes', 'madrugada', 'vizinha',
          'casaco', 'molhado', 'branco', 'parava', 'trabalhar', 'loja', 'nevasca', 'boneco', 'espiar', 'foto', 'saudade', 'perto',
          'lipe', 'bicicleta', 'voce', 'sol', 'panetone', 'gerente', 'abracar', 'mae']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, no Natal, neva em quem se sente sozinho.",
    "E o Lipe tinha um problema: Faz quarenta graus, eu tô de bermuda, e tá nevando na minha cabeça! O sorveteiro me ofereceu emprego!",
    "Na rua, todo mundo de chinelo, no sol. Só quem tá longe de alguém ganha uma nuvenzinha particular.",
    "A do Lipe apareceu no começo de dezembro. Junto com o emprego novo da mãe.",
    "A mãe embrulhava presentes numa loja do centro. Saía cedo. E voltava de madrugada.",
    "Na escola, a professora perguntou: O que vocês vão fazer na noite de Natal? E todo mundo falou ao mesmo tempo.",
    "O Lipe falou baixinho: Eu vou ficar na vizinha. E a nuvem dele espirrou neve na professora.",
    "Mas uma coisa era estranha. A mãe chegava todo dia de casaco. Em dezembro. Com quarenta graus.",
    "E o casaco vinha molhado, com floquinho branco no ombro. É o ar-condicionado da loja, filho.",
    "E toda madrugada, quando ela sentava na beira da cama, a neve do Lipe parava. Só um pouquinho.",
    "Na véspera de Natal, a mãe avisou: Filho, hoje eu vou ter que trabalhar até tarde.",
    "O Lipe explodiu: Você gosta mais da loja do que de mim! Pode ficar lá! Eu passo o Natal sozinho!",
    "A mãe não respondeu. Fechou o casaco. E saiu.",
    "Naquela tarde, a nuvem do Lipe virou uma nevasca. Dava até pra fazer boneco de neve. E a vizinha fez. Com o Lipe dentro.",
    "De noite, ele foi até a loja do centro. Só pra espiar.",
    "Lá dentro, atrás do balcão, nevava tanto que mal dava pra ver a mãe.",
    "Uma nevasca inteira em cima dela. Embrulhando presente dos outros, tremendo, com a foto do Lipe colada no caixa.",
    "O casaco nunca foi por causa do ar-condicionado. A mãe nevava o dia inteiro. De saudade dele.",
    "E a neve do Lipe só parava de madrugada porque era a única hora em que ela estava perto.",
    "Em cima do balcão, o último pacote tinha uma etiqueta: Pro Lipe. Era a bicicleta vermelha que ele pediu em outubro.",
    "O Lipe entrou correndo, sacudiu a neve da mãe e abraçou: Mãe, eu não quero bicicleta. Eu quero você.",
    "A nevasca parou na hora. A dela e a dele. E saiu um sol. Dentro da loja.",
    "Os dois embrulharam os últimos presentes juntos. E à meia-noite, comeram panetone em cima do balcão.",
    "Aí o Lipe viu o gerente, sozinho no canto, com uma nuvenzinha começando. E foi abraçar ele também.",
    "Tem mãe que trabalha no Natal pra você ter um Natal.",
]
FALA_TIKTOK = "Manda pra mãe que já trabalhou no Natal por você. Ela vai entender o casaco."
CTA_TEXTO = "PRA MÃE DO CASACO"
TWIST = 16
FLASH = [16]
CAUDA = {9: .6, 12: .7, 15: .5, 16: .6, 17: .6, 19: .6}
CHECK = [(0, 'Nesta', 0), (0, 'neva', 4), (0, 'sozinho', 4), (1, 'quarenta', 4), (1, 'nevando', 4), (1, 'sorveteiro', 4), (2, 'chinelo', 4), (2, 'nuvenzinha', 4),
         (3, 'dezembro', 4), (3, 'mae', 4), (4, 'presentes', 4), (4, 'madrugada', 4), (5, 'professora', 4), (5, 'Natal', 4), (6, 'vizinha', 4), (6, 'espirrou', 4),
         (7, 'casaco', 4), (7, 'quarenta', 4), (8, 'molhado', 4), (8, 'floquinho', 4), (8, 'loja', 4), (9, 'cama', 4), (9, 'parava', 4),
         (10, 'vespera', 4), (10, 'trabalhar', 4), (11, 'loja', 4), (11, 'sozinho', 4), (12, 'casaco', 4), (12, 'saiu', 4), (13, 'nevasca', 4), (13, 'boneco', 4), (13, 'dentro', 4),
         (14, 'loja', 4), (14, 'espiar', 4), (15, 'balcao', 4), (15, 'mae', 4), (16, 'nevasca', 4), (16, 'foto', 4), (16, 'caixa', 4), (17, 'casaco', 4), (17, 'saudade', 4),
         (18, 'madrugada', 4), (18, 'perto', 4), (19, 'etiqueta', 4), (19, 'Lipe', 4), (19, 'bicicleta', 4), (20, 'sacudiu', 4), (20, 'abracou', 4), (20, 'voce', 4),
         (21, 'parou', 4), (21, 'sol', 4), (22, 'juntos', 4), (22, 'panetone', 4), (23, 'gerente', 4), (23, 'abracar', 4), (24, 'Natal', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (16, 'inspiradora')])


def SFX(s):
    W = s.W
    s.trill(W(0, 'neva'), .4, .1)
    s.ting(W(1, 'nevando'), .3); s.thunk(W(1, 'sorveteiro'), 150, .35)
    s.ting(W(2, 'nuvenzinha'), .25)
    s.ting(W(3, 'dezembro'), .25)
    s.whoosh(W(4, 'madrugada'), .4, .15)
    s.thunk(W(6, 'espirrou'), 140, .45)
    s.ting(W(7, 'casaco'), .25)
    s.ting(W(8, 'floquinho'), .25)
    s.trill(W(9, 'parava'), .4, .08)
    s.thunk(W(11, 'explodiu'), 120, .45)
    s.thunk(W(12, 'saiu'), 90, .4)
    s.whoosh(W(13, 'nevasca'), .7, .2); s.thunk(W(13, 'dentro'), 160, .4)
    s.whoosh(W(14, 'loja'), .4, .15)
    s.whoosh(W(16, 'nevasca'), .8, .25)
    s.trill(W(17, 'saudade'), .6, .1)
    s.ting(W(19, 'Lipe'), .3); s.ting(W(19, 'bicicleta'), .3)
    s.whoosh(W(20, 'correndo'), .5, .2)
    s.trill(W(21, 'sol'), .6, .12)
    s.ting(W(22, 'panetone'), .25)
    s.ting(W(23, 'gerente'), .2)
    s.ting(W(24, 'Natal', 1), .25)
