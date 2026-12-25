"""Formato FÁBULA: "O troféu oco" (26/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem ganha uma discussão ganha um troféu (plim, ele cai do céu). Tema: amizade (o melhor amigo, Téo).
Piada nos 8 s: "Eu ganhei tanto troféu que agora durmo na banheira! Ontem ganhei mais um discutindo com o papagaio!"
Pista: os troféus que vêm do Téo são mais leves e fazem um barulhinho; o Téo perde rápido olhando pra cara do Lipe.
Conflito: na final do campeonato de discussão da escola: "Nem precisa, Téo! Você é o maior perdedor da cidade!"; ninguém vence.
Reviravolta: dentro de cada troféu do Téo, um papel: "Dia em que seu cachorro fugiu. Deixei você ganhar." 47 dias tristes;
o primeiro: o primeiro dia do Lipe na escola, sozinho. 2ª virada: o Lipe deixa o Téo ganhar e o troféu dele também vem oco.
Moral: "Tem amigo que perde de propósito só pra você ganhar o dia."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['discussao', 'trofeu', 'trofeus', 'banheira', 'papagaio', 'plim', 'venceu', 'sempre', 'campeao', 'teo', 'amigo', 'todas',
          'estranhos', 'leves', 'barulhinho', 'cara', 'convencido', 'dormindo', 'final', 'sorvete', 'perdedor', 'embora', 'ninguem',
          'nenhum', 'fundo', 'papel', 'cachorro', 'ganhar', 'outro', 'tristes', 'primeiro', 'sozinho', 'amanha', 'sacola', 'mundo',
          'eu', 'entendi', 'tudo', 'proposito', 'dia']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quem ganha uma discussão ganha um troféu.",
    "E o Lipe tinha um problema: Eu ganhei tanto troféu que agora durmo na banheira! Ontem ganhei mais um discutindo com o papagaio!",
    "Aqui, toda briga termina com um plim. E um troféu cai na mão de quem venceu.",
    "O pai ganha do juiz pela televisão. E a mãe ganha do pai. Sempre.",
    "E o Lipe era o campeão da rua. Quarenta e sete troféus. Quase todos ganhos do Téo, o melhor amigo dele.",
    "Dinossauro ou tubarão? Pipoca doce ou salgada? O Lipe ganhava todas.",
    "Porque o Téo sempre dizia a mesma coisa: Tá bom, Lipe. Você venceu.",
    "Só que os troféus do Téo eram estranhos. Mais leves. E, quando o Lipe sacudia, faziam um barulhinho.",
    "E o Téo perdia sempre rápido. Nunca olhava pra discussão. Olhava pra cara do Lipe.",
    "O Lipe foi ficando convencido. Contava pra escola inteira: Eu ganho do Téo até dormindo!",
    "Até que chegou a final do campeonato de discussão da escola: o Lipe contra o Téo.",
    "A pergunta: Qual é o melhor sabor de sorvete? O Téo abriu a boca pra dizer: Tá bom, Lipe...",
    "Mas o Lipe cortou, na frente de todo mundo: Nem precisa, Téo! Você sempre perde! Você é o maior perdedor da cidade!",
    "A escola inteira riu. O Téo não disse nada. Desceu do palco. E foi embora.",
    "Pela primeira vez, ninguém venceu. E nenhum troféu caiu.",
    "De noite, o Lipe sacudiu um troféu do Téo. O barulhinho. Ele desenroscou o fundo.",
    "Lá dentro tinha um papel: Dia em que seu cachorro fugiu. Deixei você ganhar.",
    "Ele abriu outro: Dia em que seus pais brigaram. Deixei você ganhar. E outro. E outro.",
    "Quarenta e sete troféus. Quarenta e sete dias tristes. O Lipe nunca foi o campeão.",
    "O primeiro era o mais leve de todos: Seu primeiro dia na escola, sozinho. Deixei você ganhar pra você voltar amanhã.",
    "O Lipe correu até a casa do Téo, com a sacola de troféus nas costas.",
    "Téo, desculpa. Quem é o melhor amigo do mundo? O Téo fungou: Sou eu. E o Lipe: Tá bom, Téo. Você venceu.",
    "Plim! Caiu um troféu na mão do Téo. Leve. Com um barulhinho dentro: Dia em que eu entendi tudo.",
    "E o papagaio? Continua discutindo com o Lipe. Mas agora, o Lipe deixa ele ganhar.",
    "Tem amigo que perde de propósito só pra você ganhar o dia.",
]
FALA_TIKTOK = "Manda pro amigo que sempre te deixou ganhar."
CTA_TEXTO = "PRO AMIGO QUE TE DEIXA GANHAR"
TWIST = 16
FLASH = [16]
CAUDA = {13: .4, 18: .4}
CHECK = [(0, 'Nesta', 0), (0, 'trofeu', 4), (1, 'banheira', 4), (1, 'papagaio', 4), (2, 'plim', 4), (2, 'venceu', 4), (3, 'juiz', 4), (3, 'Sempre', 4),
         (4, 'campeao', 4), (4, 'Teo', 4), (5, 'tubarao', 4), (5, 'todas', 4), (6, 'venceu', 4), (7, 'leves', 4), (7, 'barulhinho', 4),
         (8, 'cara', 4), (9, 'dormindo', 4), (10, 'final', 4), (10, 'Teo', 4), (11, 'sorvete', 4), (12, 'perdedor', 4), (13, 'embora', 4),
         (14, 'ninguem', 4), (14, 'caiu', 4), (15, 'barulhinho', 4), (15, 'fundo', 4), (16, 'papel', 4), (16, 'ganhar', 4), (17, 'brigaram', 4),
         (18, 'tristes', 4), (18, 'campeao', 4), (19, 'sozinho', 4), (19, 'amanha', 4), (20, 'sacola', 4), (21, 'desculpa', 4), (21, 'venceu', 4),
         (22, 'Plim', 4), (22, 'tudo', 4), (23, 'papagaio', 4), (23, 'ganhar', 4), (24, 'proposito', 4), (24, 'dia', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (20, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'trofeu'), .3)
    s.thunk(W(1, 'banheira'), 150, .35); s.trill(W(1, 'papagaio'), .4, .1)
    s.ting(W(2, 'plim'), .35); s.thunk(W(2, 'venceu'), 160, .3)
    s.ting(W(3, 'televisao'), .25); s.ting(W(3, 'Sempre'), .3)
    s.trill(W(4, 'trofeus'), .4, .1)
    s.ting(W(5, 'todas'), .3)
    s.ting(W(6, 'venceu'), .25)
    s.whoosh(W(7, 'leves'), .4, .12); s.ting(W(7, 'barulhinho'), .3)
    s.whoosh(W(8, 'cara'), .3, .1)
    s.trill(W(9, 'dormindo'), .4, .1)
    s.whoosh(W(10, 'final'), .5, .14)
    s.ting(W(11, 'sorvete'), .25)
    s.thunk(W(12, 'Nem'), 110, .5)
    s.whoosh(W(13, 'embora'), .5, .14)
    s.whoosh(W(14, 'caiu'), .6, .12)
    s.ting(W(15, 'barulhinho'), .3); s.thunk(W(15, 'fundo'), 170, .3)
    s.whoosh(W(16, 'papel'), .4, .12)
    s.whoosh(W(17, 'outro', 1), .3, .1); s.whoosh(W(17, 'outro', 2), .3, .1)
    s.ting(W(19, 'amanha'), .3)
    s.whoosh(W(20, 'correu'), .4, .12)
    s.ting(W(21, 'venceu'), .3)
    s.ting(W(22, 'Plim'), .4); s.trill(W(22, 'tudo'), .6, .12)
    s.trill(W(23, 'papagaio'), .4, .1)
    s.ting(W(24, 'dia'), .25)
