"""Formato FÁBULA: "O pai do tamanho de um pão" (23/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem fica cansado encolhe (quem dorme bem acorda grande de novo). Tema: o pai que se gasta pelo filho (pai).
Piada nos 8 s: o pai foi na reunião da escola do tamanho de um grampeador e a professora quase grampeou ele.
Pista: toda noite, toc toc toc na garagem; de manhã o pai está menor ainda, com serragem no cabelo ("Dormi mal, filho").
Conflito: corrida de carrinho de rolimã; o Lipe troca o pai pelo pai gigante do Biel, que só fica no celular; "Por que você não é grande igual ao pai do Biel?"
Reviravolta: o Biel: "Meu pai nunca encolhe porque nunca cansa. E nunca cansa porque nunca faz nada comigo." Na garagem, o carrinho amarelo com o
nome LIPE e o pai dormindo em cima do volante, do tamanho de um pão. 2ª virada: o Lipe cuida da casa, acorda do tamanho de um grampeador e o pai,
pela primeira vez, acorda enorme ("Bem-vindo ao clube, filho"). Moral: "Tem pai que encolhe todo dia pra você crescer."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['cansado', 'encolhe', 'grampeador', 'grampeou', 'carta', 'grande', 'enorme', 'pequenininho', 'vergonha', 'biel', 'maior', 'nunca',
          'rolimã', 'martelo', 'toc', 'serragem', 'xicara', 'celular', 'desmontou', 'sapato', 'chao', 'garagem', 'nada', 'lipe', 'pao',
          'fraco', 'gastar', 'desculpa', 'vai', 'ultimo', 'rindo', 'clube', 'crescer']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quem fica cansado encolhe.",
    "E o Lipe tinha um problema: Meu pai foi na reunião da escola do tamanho de um grampeador! A professora quase grampeou ele!",
    "O carteiro termina o dia do tamanho de uma carta. E quem dorme bem acorda grande de novo.",
    "O pai do Lipe saía enorme. E voltava pequenininho, subindo na cadeira pra abrir a porta.",
    "E o Lipe tinha vergonha. O pai do Biel era o maior da rua. E nunca encolhia.",
    "Aí chegou a corrida de carrinho de rolimã da escola. Cada criança ia construir o seu com o pai.",
    "E o Lipe nem pensou: Vou fazer com o pai do Biel. O meu não alcança nem o martelo.",
    "Mas toda noite, vinha um barulho da garagem: Toc. Toc. Toc.",
    "E de manhã, o pai estava menor ainda. Com serragem no cabelo. Pai, você tá do tamanho de uma xícara! Dormi mal, filho.",
    "No sábado, na casa do Biel, o pai gigante sentou no sofá, pegou o celular e falou: Montem vocês.",
    "Os dois montaram sozinhos. A roda caiu. O volante caiu. O carrinho inteiro desmontou.",
    "O Lipe chegou em casa bravo. E o pai, do tamanho de um sapato, perguntou: E o carrinho, filho?",
    "Por que você não é grande igual ao pai do Biel? O pai não respondeu. Olhou pro chão. E foi pra garagem.",
    "No dia da corrida, o Biel sentou no meio-fio e falou baixinho:",
    "Meu pai nunca encolhe porque ele nunca cansa. E ele nunca cansa porque nunca faz nada comigo.",
    "O Lipe lembrou do toc, toc, toc. Da serragem. Do pai cada dia menor.",
    "Ele correu pra casa e abriu a garagem.",
    "Lá dentro tinha um carrinho amarelo, com o nome Lipe pintado do lado. E em cima do volante, dormindo, um pai do tamanho de um pão.",
    "O pai não encolhia porque era fraco. Ele encolhia de tanto se gastar pelo Lipe.",
    "O Lipe pegou o pai nas mãos: Desculpa, pai. Você é o maior da rua. E o pai abriu um olho: Dá tempo da corrida?",
    "Deu. O Lipe desceu a ladeira com o pai no ombro: Vai, filho! Vai!",
    "Chegaram em último. Mas foram os únicos que chegaram rindo.",
    "Naquela noite, o Lipe lavou a louça, varreu a garagem e cobriu o pai. E acordou do tamanho de um grampeador.",
    "E o pai? Pela primeira vez em meses, acordou enorme: Bem-vindo ao clube, filho.",
    "Tem pai que encolhe todo dia pra você crescer.",
]
FALA_TIKTOK = "Manda pro pai que chega cansado e ainda faz tudo por você. Ele vai entender o carrinho."
CTA_TEXTO = "PRO PAI DO CARRINHO"
TWIST = 17
FLASH = [17]
CAUDA = {7: .6, 12: .6, 16: .5, 17: .6, 18: .5, 21: .6}
CHECK = [(0, 'Nesta', 0), (0, 'encolhe', 5), (1, 'grampeador', 4), (1, 'grampeou', 6), (2, 'carteiro', 4), (2, 'grande', 4), (3, 'enorme', 4), (3, 'porta', 0),
         (4, 'vergonha', 0), (4, 'Biel', 4), (4, 'nunca', 0), (5, 'corrida', 4), (5, 'pai', 0), (6, 'Vou', 4), (6, 'martelo', 4), (7, 'noite', 4), (7, 'Toc', 4),
         (8, 'menor', 4), (8, 'serragem', 4), (8, 'xicara', 4), (8, 'Dormi', 4), (9, 'sabado', 4), (9, 'sofa', 4), (9, 'Montem', 4), (10, 'roda', 4), (10, 'desmontou', 6),
         (11, 'bravo', 4), (11, 'sapato', 4), (11, 'carrinho', 4), (12, 'grande', 4), (12, 'chao', 4), (12, 'garagem', 4), (13, 'corrida', 4), (13, 'baixinho', 4),
         (14, 'encolhe', 4), (14, 'nada', 4), (15, 'lembrou', 4), (15, 'serragem', 4), (15, 'menor', 4), (16, 'correu', 4), (16, 'garagem', 4),
         (17, 'amarelo', 4), (17, 'Lipe', 4), (17, 'dormindo', 4), (17, 'pao', 4), (18, 'fraco', 4), (18, 'gastar', 4), (19, 'maos', 4), (19, 'Desculpa', 4), (19, 'maior', 4), (19, 'corrida', 4),
         (20, 'ladeira', 4), (20, 'Vai', 4), (21, 'ultimo', 4), (21, 'rindo', 4), (22, 'louca', 4), (22, 'grampeador', 4), (23, 'enorme', 4), (23, 'clube', 4), (24, 'crescer', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (17, 'inspiradora')])


def SFX(s):
    W = s.W
    s.thunk(W(0, 'encolhe'), 160, .4)
    s.ting(W(1, 'grampeador'), .3); s.thunk(W(1, 'grampeou'), 150, .4)
    s.ting(W(2, 'carta'), .25); s.trill(W(2, 'grande'), .4, .1)
    s.whoosh(W(3, 'pequenininho'), .4, .15)
    s.ting(W(4, 'maior'), .25)
    s.ting(W(5, 'rolimã'), .25)
    s.thunk(W(6, 'martelo'), 130, .35)
    s.thunk(W(7, 'Toc'), 120, .5); s.thunk(W(7, 'Toc', 1), 120, .5); s.thunk(W(7, 'Toc', 2), 120, .5)
    s.ting(W(8, 'xicara'), .25)
    s.ting(W(9, 'celular'), .2)
    s.thunk(W(10, 'roda'), 120, .4); s.thunk(W(10, 'volante'), 110, .4); s.thunk(W(10, 'desmontou'), 90, .55)
    s.whoosh(W(12, 'garagem') - 4, .4, .15)
    s.ting(W(14, 'nada'), .15)
    s.thunk(W(15, 'toc'), 120, .25); s.thunk(W(15, 'toc', 1), 120, .25); s.thunk(W(15, 'toc', 2), 120, .25)
    s.whoosh(W(16, 'abriu'), .5, .2)
    s.ting(W(17, 'amarelo'), .3); s.ting(W(17, 'pao'), .3)
    s.trill(W(18, 'gastar'), .6, .1)
    s.ting(W(19, 'maior'), .3)
    s.whoosh(W(20, 'ladeira'), .8, .25); s.torcida(W(20, 'Vai'), W(20, 'Vai', 1) + 30, .3)
    s.torcida(W(21, 'rindo'), W(21, 'rindo') + 30, .25)
    s.thunk(W(22, 'grampeador'), 160, .35)
    s.trill(W(23, 'enorme'), .5, .1)
    s.ting(W(24, 'crescer'), .25)
