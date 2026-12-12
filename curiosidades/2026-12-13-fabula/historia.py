"""Formato FÁBULA: "O gosto de chuva" (13/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, a comida tem o gosto do que sentia quem cozinhou. Tema: a avó que cozinha esperando o neto (vó Cida).
Problema do Lipe aos 5 s: todo domingo a comida da vó tem gosto de chuva.
Piada nos 15 s: a merendeira brava faz o macarrão ter gosto de bronca (a escola inteira grita "Ai!"); o ovo frito do pai tem gosto de segunda-feira.
Pista no meio: no único domingo em que choveu e ele teve que ficar, o bolinho de chuva feito com ele do lado foi o mais doce da vida.
Reviravolta: pela janela, a vó cozinha sozinha falando com a cadeira vazia; o "gosto de chuva" era saudade DELE, que começava
no minuto em que ele ia embora. O bolinho doce não foi sorte: foi o único dia em que ele ficou.
Fim: o Lipe pega um avental, cozinha com ela e fica pra sobremesa; a família prova e diz "tem gosto de domingo".
Moral: "Vó não cozinha só comida. Cozinha esperando você. Fica pra sobremesa."
CTA: "Manda pra vó que sempre pede pra você ficar pra sobremesa." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['gosto', 'comida', 'chuva', 'domingo', 'festa', 'colo', 'bronca', 'ai', 'segunda-feira', 'segundafeira', 'salgado', 'molhado', 'fria',
          'celular', 'sobremesa', 'nunca', 'estranha', 'bolinho', 'doce', 'sorte', 'desaprendendo', 'ruim', 'lipe',
          'marmita', 'olhos', 'janela', 'sozinha', 'vazia', 'lagrima', 'saudade', 'dele', 'falta', 'ficou', 'avental',
          'juntos', 'espera', 'esperando']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, a comida tem o gosto do que sentia quem cozinhou.",
    "E o Lipe tinha um problema: todo domingo, a comida da vó Cida tinha gosto de chuva.",
    "Bolo feito com alegria tem gosto de festa. Sopa feita com carinho tem gosto de colo.",
    "Mas quando a merendeira está brava, o macarrão vem com gosto de bronca. E a escola inteira grita: Ai!",
    "E o ovo frito do pai, feito com pressa, tem gosto de segunda-feira.",
    "Só que a comida da vó era diferente. O feijão era salgado. O arroz, molhado. Até o suco tinha gosto de chuva fria.",
    "O Lipe comia rapidinho, olhando o celular, e já pedia pra ir embora.",
    "Vó, já vou. Tenho jogo. Já, meu amor? Fica pra sobremesa.",
    "Ele nunca ficava.",
    "Mas teve um domingo estranho. Choveu tão forte que ele não conseguiu ir embora.",
    "A vó fritou bolinho de chuva com ele do lado. E o bolinho era o mais doce que ele já tinha comido na vida.",
    "O Lipe achou que foi sorte. Que a vó estava desaprendendo a cozinhar, e só acertava de vez em quando.",
    "No domingo seguinte, ele empurrou o prato e falou: Vó, sua comida tá ruim. Eu não quero mais vir.",
    "A vó não respondeu. Só guardou o prato na geladeira, com um papelzinho escrito: do Lipe.",
    "No outro domingo, ele não foi. A mãe trouxe uma marmita da vó.",
    "O Lipe deu uma garfada. E sentiu um gosto tão forte de chuva que os olhos dele encheram d'água.",
    "Ele correu até a casa da vó. E pela janela da cozinha, viu tudo.",
    "A vó cozinhava sozinha, conversando com a cadeira vazia: Será que hoje ele fica pra sobremesa?",
    "E a cada mexida na panela, uma lágrima pequenininha caía no feijão.",
    "A comida nunca tinha sido ruim. Tinha gosto de saudade. Saudade dele.",
    "A vó sentia falta do Lipe no minuto em que ele ia embora. E cozinhava a semana inteira assim.",
    "E o bolinho doce? Não foi sorte. Foi o único dia em que ele ficou.",
    "O Lipe entrou, pegou um avental e falou: Vó, hoje eu cozinho com você. E fico pra sobremesa.",
    "Os dois mexeram a panela juntos, rindo. E naquele domingo, a família inteira provou e disse: Tem gosto de domingo.",
    "Vó não cozinha só comida. Cozinha esperando você. Fica pra sobremesa.",
]
FALA_TIKTOK = "Manda pra vó que sempre pede pra você ficar pra sobremesa."
CTA_TEXTO = "FICA PRA SOBREMESA"
TWIST = 16
FLASH = []
CHECK = [(0, 'gosto', 6), (1, 'chuva', 6), (2, 'festa', 6), (3, 'bronca', 6), (4, 'segunda-feira', 6), (5, 'salgado', 6),
         (6, 'celular', 6), (7, 'sobremesa', 6), (8, 'nunca', 6), (9, 'Choveu', 6), (10, 'doce', 6), (11, 'sorte', 6),
         (12, 'ruim', 6), (13, 'Lipe', 6), (14, 'marmita', 6), (15, 'olhos', 6), (16, 'janela', 6), (17, 'vazia', 6),
         (18, 'lagrima', 6), (19, 'saudade', 6), (20, 'falta', 6), (21, 'ficou', 6), (22, 'avental', 6), (23, 'juntos', 6),
         (24, 'esperando', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (21, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'gosto'), .3)
    s.whoosh(s.W(1, 'chuva') - 3, .3, .2)
    s.patter(s.W(1, 'chuva'), s.W(1, 'chuva') + 40, 12, .12)
    s.ting(s.W(2, 'festa'), .3)
    s.thunk(s.W(3, 'bronca'), 140, .25)
    s.thunk(s.W(3, 'Ai'), 160, .3)
    s.thunk(s.W(4, 'segunda-feira'), 120, .2)
    s.patter(s.W(5, 'fria'), s.W(5, 'fria') + 30, 12, .1)
    s.whoosh(s.W(7, 'Fica') - 3, .3, .2)
    s.thunk(s.W(8, 'nunca'), 110, .3)
    s.patter(s.W(9, 'Choveu'), s.W(9, 'Choveu') + 80, 14, .14)
    s.ting(s.W(10, 'doce'), .35)
    s.thunk(s.W(12, 'ruim'), 110, .35)
    s.ting(s.W(14, 'marmita'), .25)
    s.whoosh(s.W(16, 'correu') - 3, .4, .25)
    s.ting(s.W(17, 'vazia'), .3)
    s.ting(s.W(18, 'lagrima'), .25)
    s.ting(s.W(21, 'ficou'), .35)
    s.ting(s.W(22, 'avental'), .3)
    s.trill(s.W(23, 'domingo', 1), .6, .12)
