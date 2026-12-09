"""Formato FÁBULA: "A estrelinha das nove" (10/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quando alguém te elogia pelas costas, nasce uma estrela no seu cabelo. Tema: a irmã mais velha que implica
mas elogia escondido (irmã, Bia).
Problema do Lipe aos 5 s: ele só tem UMA estrelinha (a Duda parece uma árvore de Natal, o cachorro da padaria tem mais que ele).
Piada nos 15 s: o cachorro com mais estrela que o Lipe; ele cola estrelas de papel no cabelo e a chuva faz escorrer tudo pela testa.
Pista no meio: toda noite, às nove, a Bia cochicha no celular de porta fechada e, na mesma hora, a estrelinha do Lipe pisca mais forte;
depois da briga ("Você é a pior irmã do mundo!") o cochicho para e a estrela quase apaga.
Reviravolta: era a Bia que elogiava ele todo dia ("é o menino mais corajoso que eu conheço") — e o cabelo dela não tem NENHUMA estrela:
ele nunca falou bem dela. Fim: ele elogia a irmã pra escola inteira e ela aparece de boné, com o cabelo brilhando por baixo.
Moral: "Tem gente que te elogia todo dia, só onde você não ouve. Elogia de volta. Em voz alta."
CTA: "Manda pra quem implica com você, mas te elogia escondido." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['estrela', 'estrelas', 'estrelinha', 'elogia', 'costas', 'cabelo', 'uma', 'sozinha', 'natal', 'cachorro', 'papel', 'chover',
          'testa', 'nunca', 'quem', 'lucas', 'videogame', 'bia', 'pirralho', 'biscoito', 'nove', 'cochichando', 'forte', 'pior',
          'porta', 'apagou', 'espelho', 'corajoso', 'coragem', 'iluminou', 'nenhuma', 'dela', 'irma', 'engracada', 'bone', 'brilhava',
          'sorriu', 'voz', 'alta']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quando alguém te elogia pelas costas, nasce uma estrela no seu cabelo.",
    "E o Lipe? Tinha uma só. Uma estrelinha, piscando sozinha.",
    "Na escola, a Duda tinha tantas que parecia uma árvore de Natal.",
    "Até o cachorro da padaria tinha mais estrela que o Lipe.",
    "Um dia, ele colou estrelas de papel no cabelo. Aí começou a chover.",
    "E as estrelas escorreram pela testa, na frente da turma inteira.",
    "Mas aquela estrelinha de verdade nunca apagava. Alguém falava bem dele todo santo dia.",
    "Mas quem? A professora? Ela chamava o Lipe de Lucas.",
    "O Theo, o melhor amigo? O Theo só falava de videogame.",
    "E a Bia, a irmã mais velha? Essa, nem pensar.",
    "A Bia só falava com ele pra dizer: Sai do meu quarto, pirralho!",
    "Escondia o controle e comia o último biscoito.",
    "E toda noite, às nove, ela fechava a porta e ficava cochichando no celular.",
    "Engraçado. Toda noite, às nove, a estrelinha do Lipe piscava mais forte.",
    "Um dia, a Bia riu dele na frente das amigas. E o Lipe gritou: Você é a pior irmã do mundo!",
    "Ela não respondeu. Só subiu a escada e bateu a porta.",
    "Naquela noite, às nove, não teve cochicho. E a estrelinha do Lipe quase apagou.",
    "Na noite seguinte, também não. No espelho, só um pontinho fraco.",
    "Na terceira noite, ele parou na porta da Bia. Ela cochichava no celular.",
    "Meu irmão? Ele é chato. É pirralho. Mas é o menino mais corajoso que eu conheço.",
    "Eu queria ser igual a ele. Só nunca tive coragem de falar.",
    "Na mesma hora, a estrelinha do Lipe acendeu tão forte que iluminou o corredor inteiro.",
    "Era ela. Todo dia, às nove. Era a Bia.",
    "Aí o Lipe olhou pro cabelo da irmã. E não tinha nenhuma estrela. Nenhuma.",
    "Ela falava bem dele todo dia. E ele? Nunca tinha falado bem dela.",
    "No dia seguinte, o Lipe contou pra escola inteira: Minha irmã desenha melhor que todo mundo!",
    "De noite, a Bia apareceu de boné, sem graça. Por baixo, o cabelo dela brilhava inteirinho.",
    "Foi você, né, pirralho? E, pela primeira vez, ela sorriu pra ele.",
    "Tem gente que te elogia todo dia, só onde você não ouve. Elogia de volta. Em voz alta.",
]
FALA_TIKTOK = "Manda pra quem implica com você, mas te elogia escondido."
CTA_TEXTO = "MANDA PRA QUEM TE ELOGIA ESCONDIDO"
TWIST = 21
FLASH = []
CHECK = [(0, 'estrela', 6), (1, 'uma', 6), (2, 'Natal', 6), (3, 'cachorro', 6), (4, 'chover', 6), (5, 'testa', 6), (6, 'nunca', 6),
         (7, 'Lucas', 6), (8, 'videogame', 6), (9, 'Bia', 6), (10, 'pirralho', 6), (11, 'biscoito', 6), (12, 'cochichando', 6),
         (13, 'forte', 6), (14, 'pior', 6), (15, 'porta', 6), (16, 'apagou', 6), (17, 'espelho', 6), (18, 'porta', 6),
         (19, 'corajoso', 6), (21, 'iluminou', 6), (23, 'nenhuma', 6), (25, 'desenha', 6), (26, 'brilhava', 6), (27, 'sorriu', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (14, 'triste'), (21, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'estrela'), .3)
    s.ting(s.W(1, 'sozinha'), .2)
    s.trill(s.W(2, 'Natal'), .5, .12)
    s.thunk(s.W(3, 'cachorro'), 150, .25)
    s.patter(s.W(4, 'chover'), s.W(5, 'inteira') + 20, 7, .14)
    s.whoosh(s.W(7, 'Lucas') - 3, .3, .2)
    s.thunk(s.W(10, 'pirralho'), 130, .3)
    s.whoosh(s.W(12, 'porta') - 3, .3, .2)
    s.ting(s.W(13, 'forte'), .3)
    s.thunk(s.W(14, 'pior'), 110, .35)
    s.thunk(s.W(15, 'porta'), 90, .45)
    s.ting(s.W(21, 'acendeu'), .4)
    s.thunk(s.W(23, 'Nenhuma'), 120, .3)
    s.ting(s.W(26, 'brilhava'), .3)
    s.trill(s.W(27, 'sorriu'), .6, .12)
