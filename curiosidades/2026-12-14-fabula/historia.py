"""Formato FÁBULA: "A coroa do Lipe" (14/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem é admirado por alguém ganha uma coroa na cabeça. Tema: o irmãozinho que copia tudo (irmão mais novo, Nino, 5 anos).
Problema do Lipe aos 5 s: o Nino copia tudo o que ele faz.
Piada nos 15 s: o Lipe espirra, o Nino espirra; o Lipe cai da bicicleta e o Nino se joga no chão só pra cair igual; a coroa entala na porta do ônibus.
Pista no meio: toda manhã, no café, a coroa dá um pulinho bem na hora em que o Nino diz "eu também" (o Lipe acha que a coroa é do time de futebol).
Reviravolta: depois do pênalti perdido e do "Para de me copiar!", a coroa encolhe; o time já esqueceu o pênalti, mas ela continua pequena.
De noite, o Nino treina com a luva velha do Lipe no espelho, a parede cheia de desenhos "meu herói": a coroa nunca foi do time, era do Nino.
Fim: o Lipe promete treinar com ele e pede pra aprender a dancinha do Nino; copia o irmão, a coroa cresce e nasce uma coroinha no Nino.
Moral: "Tem alguém pequeno seguindo cada passo seu. Olha pra trás de vez em quando."
CTA: "Manda pro irmão que você copiava em tudo." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['coroa', 'admirado', 'problema', 'nino', 'copiava', 'copiar', 'copiou', 'tudo', 'espirrava', 'nariz', 'bicicleta', 'igual', 'papagaio',
          'enorme', 'onibus', 'futebol', 'goleiro', 'pulinho', 'tambem', 'final', 'penalti', 'perdeu', 'igualzinho', 'heroi', 'sozinho',
          'bolinha', 'encolhido', 'tampinha', 'time', 'pequenininha', 'luz', 'espelho', 'luva', 'travesseiro', 'desenhos', 'gigante',
          'mais', 'nunca', 'voce', 'treina', 'dancinha', 'cresceu', 'teto', 'primeira']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem é admirado por alguém ganha uma coroa na cabeça.",
    "E o Lipe tinha um problema: o irmãozinho dele, o Nino, de cinco anos, copiava tudo o que ele fazia.",
    "O Lipe espirrava, o Nino espirrava. O Lipe coçava o nariz, o Nino coçava o nariz.",
    "O Lipe caiu da bicicleta. E o Nino se jogou no chão do lado, só pra cair igual.",
    "Papagaio! Sai do meu pé!",
    "Mas a coroa do Lipe era enorme. Tão grande que entalava na porta do ônibus.",
    "Ele achava que era por causa do futebol. O Lipe era o goleiro do time, e a turma gritava o nome dele.",
    "Engraçado é que, toda manhã, no café, a coroa dava um pulinho. Bem na hora em que o Nino dizia: eu também.",
    "Até o dia da final. O último pênalti passou entre as pernas dele. E o time perdeu.",
    "Ele chegou em casa de cabeça baixa. E o Nino, atrás dele, abaixou a cabeça igualzinho.",
    "Aí o Lipe explodiu: Para de me copiar! Eu não sou seu herói! Vai brincar sozinho!",
    "O Nino soltou a bolinha, igualzinha à do Lipe, e saiu sem falar nada.",
    "No dia seguinte, a coroa do Lipe tinha encolhido. Do tamanho de uma tampinha de garrafa.",
    "Ele achou que era o time. Mas no recreio, ninguém nem lembrava do pênalti. E a coroa continuava pequenininha.",
    "De noite, o Lipe viu uma luz no quarto do Nino. E espiou pela porta.",
    "O Nino estava na frente do espelho, com a luva velha de goleiro do Lipe, defendendo um travesseiro.",
    "Na parede, um monte de desenhos. Todos do Lipe, com uma coroa gigante. E embaixo: meu herói.",
    "E o Nino falou baixinho pro espelho: Eu queria ser igual ao Lipe. Mas ele não quer mais.",
    "A coroa nunca foi do time. Era do Nino.",
    "Cada vez que ele copiava o Lipe, era um jeito de dizer: eu quero ser você.",
    "O Lipe entrou, ajeitou a luva na mão do Nino e falou: Amanhã a gente treina junto. Mas agora, me ensina a sua dancinha.",
    "E o Lipe copiou o Nino, passo por passo, rindo. A coroa dele cresceu de novo, até bater no teto.",
    "E na cabecinha do Nino, pela primeira vez, nasceu uma coroa pequenininha.",
    "Tem alguém pequeno seguindo cada passo seu. Olha pra trás de vez em quando.",
]
FALA_TIKTOK = "Manda pro irmão que você copiava em tudo."
CTA_TEXTO = "MANDA PRO SEU IRMÃO"
TWIST = 18
FLASH = [18]
CHECK = [(0, 'coroa', 6), (1, 'Nino', 6), (2, 'nariz', 6), (3, 'bicicleta', 6), (4, 'Papagaio', 6), (5, 'onibus', 6), (6, 'goleiro', 6),
         (7, 'pulinho', 6), (8, 'penalti', 6), (9, 'igualzinho', 6), (10, 'heroi', 6), (11, 'bolinha', 6), (12, 'tampinha', 6),
         (13, 'pequenininha', 6), (14, 'luz', 6), (15, 'travesseiro', 6), (16, 'desenhos', 6), (17, 'espelho', 6), (18, 'Nino', 6),
         (19, 'voce', 6), (20, 'dancinha', 6), (21, 'teto', 6), (22, 'coroa', 6), (23, 'passo', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (8, 'triste'), (20, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'coroa'), .35)
    s.whoosh(s.W(1, 'Nino') - 3, .3, .2)
    s.thunk(s.W(2, 'espirrava'), 160, .25)
    s.thunk(s.W(2, 'espirrava', 1), 200, .22)
    s.thunk(s.W(3, 'caiu'), 110, .35)
    s.thunk(s.W(3, 'jogou') + 6, 120, .3)
    s.whoosh(s.W(4, 'Papagaio') - 3, .3, .2)
    s.ting(s.W(5, 'enorme'), .3)
    s.thunk(s.W(5, 'entalava'), 140, .35)
    s.whoosh(s.W(6, 'goleiro') - 3, .35, .22)
    s.ting(s.W(7, 'pulinho'), .3)
    s.ting(s.W(7, 'tambem'), .3)
    s.whoosh(s.W(8, 'penalti') - 3, .4, .25)
    s.thunk(s.W(8, 'perdeu'), 100, .35)
    s.thunk(s.W(10, 'explodiu'), 120, .35)
    s.thunk(s.W(11, 'bolinha'), 180, .2)
    s.thunk(s.W(11, 'bolinha') + 9, 200, .15)
    s.ting(s.W(12, 'tampinha'), .3)
    s.ting(s.W(14, 'luz'), .25)
    s.whoosh(s.W(15, 'travesseiro') - 3, .3, .2)
    s.ting(s.W(16, 'heroi'), .3)
    s.ting(s.W(18, 'Nino'), .4)
    s.ting(s.W(20, 'luva'), .25)
    s.ting(s.W(21, 'teto'), .35)
    s.trill(s.W(22, 'coroa'), .6, .12)
