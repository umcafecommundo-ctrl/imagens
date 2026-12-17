"""Formato FÁBULA: "O menino de borracha" (18/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 4º dos 7).
Premissa: nesta cidade, criança cai e não sente dor nenhuma; ninguém sabe pra onde a dor vai.
Tema: o pai que sente no lugar do filho (pai). Piada nos 8 s: "Eu já caí da bicicleta, do balanço e da cama! Da cama, eu nem acordei!"
Pistas: o pai cheio de curativo, o "Ai!" do nada (na fila do pão, na reunião, dormindo), "bati na mesa" sem mesa, a cebola no dia da pizza.
Conflito: no campeonato de skate a plateia ri do pai: "Para com isso, pai! Quem caiu fui eu! E nem doeu!"
Reviravolta: a dor vai pra quem mais ama a criança; a caixinha de curativos com datas começa no dia em que o Lipe aprendeu a andar.
Fim: o pai martela o dedão e não dói; quem grita "Ai!" é o Lipe, no quintal: "Nada, pai. Bati na mesa." E não tinha mesa nenhuma.
Moral: "Quem ama sente primeiro. E diz que não foi nada." CTA: "Manda pra quem sempre diz que não foi nada. Essa pessoa vai entender."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['cai', 'dor', 'nenhuma', 'bicicleta', 'balanco', 'cama', 'acordei', 'ia', 'curativo', 'curativos', 'desastrado', 'ai', 'mesa', 'fraquinho', 'borracha',
          'tudo', 'skate', 'riu', 'triste', 'cebola', 'pizza', 'campeonato', 'eu', 'doeu', 'desculpa', 'mancando', 'banheiro', 'joelho', 'cotovelo', 'queixo',
          'gelou', 'tombos', 'data', 'andar', 'sumiu', 'amava', 'reuniao', 'lipe', 'contou', 'medo', 'abracou', 'doer', 'travesseiros', 'martelo', 'dedao',
          'nada', 'ama', 'sente', 'primeiro']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, criança cai e não sente dor nenhuma.",
    "E o Lipe se gabava: Eu já caí da bicicleta, do balanço e da cama! Da cama, eu nem acordei!",
    "Ninguém sabia pra onde a dor ia. E ninguém perguntava.",
    "Já o pai do Lipe vivia cheio de curativo. Era o homem mais desastrado da cidade.",
    "Gritava do nada. Na fila do pão: Ai! No meio da reunião: Ai! Até dormindo: Ai!",
    "O que foi, pai? Nada, filho. Bati na mesa. Só que não tinha mesa nenhuma.",
    "E o Lipe ria: Meu pai é fraquinho. Eu é que sou de borracha!",
    "E, como nada doía, ele tentava de tudo: muro, árvore, ladeira, manobra de skate.",
    "Um dia, a turma inteira riu dele na escola. E o Lipe achou estranho: não ficou nem um pouquinho triste.",
    "Naquela noite, o pai chorou na cozinha por duas horas. Disse que era a cebola. O jantar era pizza.",
    "Aí chegou o campeonato de skate. O Lipe caiu uma vez. E, na arquibancada: Ai!",
    "Caiu de novo. Ai! Caiu de novo. Ai! E a plateia inteira riu do pai dele.",
    "O Lipe explodiu: Para com isso, pai! Quem caiu fui eu! E nem doeu!",
    "O pai pediu desculpa. E foi embora mancando.",
    "De madrugada, o Lipe levantou pra beber água. E viu a luz do banheiro acesa.",
    "O pai tava lá, sozinho, colando curativo. No joelho. No cotovelo. No queixo.",
    "O Lipe gelou. Joelho, cotovelo e queixo. Os três tombos dele.",
    "E, no armário, tinha uma caixinha cheia de curativos, cada um com uma data. O primeiro era do dia em que o Lipe aprendeu a andar.",
    "A dor nunca sumiu. Ela ia pra quem mais amava a criança.",
    "A reunião. A cama. A cebola. Era tudo do Lipe.",
    "Pai, por que você nunca me contou? Porque aí você ia ter medo de cair, filho.",
    "O Lipe não falou nada. Só abraçou o pai. Bem devagarinho, pra não doer.",
    "No outro dia, ele foi andar de skate de capacete, joelheira, cotoveleira e dois travesseiros.",
    "E o pai foi pregar um quadro. Errou o prego. O martelo acertou bem no dedão.",
    "Ele fechou o olho e esperou. Não doeu nada. Aí, lá do quintal, alguém gritou: Ai!",
    "O pai correu: O que foi, filho? E o Lipe escondeu o dedão: Nada, pai. Bati na mesa.",
    "E não tinha mesa nenhuma.",
    "Quem ama sente primeiro. E diz que não foi nada.",
]
FALA_TIKTOK = "Manda pra quem sempre diz que não foi nada. Essa pessoa vai entender."
CTA_TEXTO = "PRA QUEM DIZ: NÃO FOI NADA"
TWIST = 18
FLASH = [18]
CAUDA = {5: .7, 9: .5, 18: .5, 21: .4, 24: .5, 26: 1.3}
CHECK = [(0, 'cai', 8), (0, 'nenhuma', 4), (1, 'bicicleta', 10), (1, 'balanco', 8), (1, 'cama', 8), (1, 'acordei', 4), (2, 'ia', 2), (3, 'desastrado', 8), (4, 'pao', 14), (4, 'reuniao', 22),
         (4, 'dormindo', 40), (5, 'filho', 2), (5, 'mesa', 4), (5, 'nenhuma', 8), (6, 'borracha', 8), (7, 'muro', 10), (7, 'arvore', 8), (7, 'ladeira', 8), (7, 'skate', 2),
         (8, 'riu', 4), (8, 'estranho', 4), (8, 'triste', 4), (9, 'chorou', 4), (9, 'cebola', 4), (9, 'pizza', 8), (10, 'skate', 2), (10, 'caiu', 12), (10, 'arquibancada', 40),
         (11, 'novo', 4), (11, 'Ai', 8), (11, 'plateia', 8), (11, 'dele', 4), (12, 'explodiu', 6), (12, 'isso', 4), (12, 'eu', 4), (12, 'doeu', 4), (13, 'mancando', 6), (14, 'agua', 2), (14, 'acesa', 4),
         (15, 'curativo', 4), (15, 'joelho', 8), (15, 'cotovelo', 8), (15, 'queixo', 8), (16, 'gelou', 6), (16, 'Joelho', 6), (16, 'cotovelo', 6), (16, 'queixo', 8), (16, 'dele', 4),
         (17, 'curativos', 10), (17, 'data', 4), (17, 'primeiro', 8), (17, 'andar', 10), (18, 'sumiu', 6), (18, 'ia', 8), (18, 'crianca', 8), (19, 'reuniao', 8), (19, 'cama', 8), (19, 'cebola', 8),
         (19, 'Lipe', 4), (20, 'contou', 4), (20, 'cair', 4), (21, 'abracou', 10), (21, 'doer', 6), (22, 'capacete', 6), (22, 'cotoveleira', 10), (22, 'travesseiros', 8), (23, 'quadro', 4), (23, 'acertou', 14),
         (24, 'olho', 4), (24, 'nada', 4), (24, 'quintal', 6), (24, 'gritou', 34), (25, 'foi', 4), (25, 'escondeu', 10), (25, 'mesa', 4), (26, 'nenhuma', 12), (27, 'foi', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (18, 'inspiradora')])


def SFX(s):
    W = s.W
    s.thunk(W(0, 'cai') + 2, 160, .55); s.trill(W(0, 'sente'), .2, .05)
    s.thunk(W(1, 'bicicleta') + 8, 150, .5); s.whoosh(W(1, 'balanco') - 2, .4, .35); s.thunk(W(1, 'cama') + 8, 120, .6)
    s.ting(W(2, 'dor') - 2, .3); s.whoosh(W(2, 'ia') - 2, .5, .35)
    for k, w in enumerate(['Lipe', 'cheio', 'curativo']): s.ting(W(3, w), .16)
    s.thunk(W(3, 'desastrado') + 4, 140, .5)
    for k, w in enumerate(['pao', 'reuniao', 'dormindo']): s.thunk(W(4, 'Ai', k) - 2, 260, .45)
    s.thunk(W(5, 'mesa') - 2, 220, .4); s.trill(W(5, 'nenhuma') + 14, .16, .05); s.trill(W(5, 'nenhuma') + 24, .16, .05)
    for k in range(3): s.thunk(W(6, 'sou') + k * 14, 320 + 60 * k, .35)
    s.thunk(W(7, 'muro') + 8, 150, .4); s.whoosh(W(7, 'arvore'), .3, .3); s.whoosh(W(7, 'ladeira'), .6, .5); s.whoosh(W(7, 'manobra') + 4, .5, .45)
    s.torcida(s.cut(8), W(8, 'estranho'), .35); s.ting(W(8, 'nao'), .25)
    s.splash(W(9, 'chorou'), .2); s.splash(W(9, 'horas'), .15); s.ting(W(9, 'pizza') - 2, .4)
    s.torcida(s.cut(10), s.cut(12), .5); s.thunk(W(10, 'caiu') + 6, 130, .6); s.thunk(W(10, 'Ai', 1) - 2, 260, .45)
    s.thunk(W(11, 'Caiu') + 6, 130, .6); s.thunk(W(11, 'Ai') - 2, 260, .45); s.thunk(W(11, 'Caiu', 1) + 6, 120, .6); s.thunk(W(11, 'Ai', 1) - 2, 280, .5); s.rugido(W(11, 'riu'), 1.6, .35)
    s.thunk(W(12, 'explodiu'), 110, .5)
    for k in range(4): s.thunk(W(13, 'embora') + k * 9, 110 + 50 * (k % 2), .2)
    s.patter(s.cut(14) + 4, W(14, 'agua'), 3, .08); s.ting(W(14, 'luz'), .2)
    s.ting(W(15, 'joelho'), .28); s.ting(W(15, 'cotovelo'), .28); s.ting(W(15, 'queixo'), .28)
    s.thunk(W(16, 'gelou') - 2, 90, .5); s.thunk(W(16, 'Joelho'), 130, .45); s.thunk(W(16, 'cotovelo'), 120, .45); s.thunk(W(16, 'queixo'), 110, .5)
    s.ting(W(17, 'caixinha'), .25); s.ting(W(17, 'data'), .2); s.ting(W(17, 'primeiro'), .35); s.thunk(W(17, 'andar') + 6, 200, .25)
    s.whoosh(W(18, 'Ela'), .9, .45); s.ting(W(18, 'amava') - 1, .45)
    for w in ['reuniao', 'cama', 'cebola']: s.ting(W(19, w) - 2, .3)
    s.ting(W(19, 'Lipe') - 2, .35)
    s.whoosh(W(21, 'abracou') - 4, .4, .25); s.ting(W(21, 'doer'), .2)
    s.thunk(W(22, 'capacete') - 2, 240, .35); s.thunk(W(22, 'joelheira') - 2, 260, .35); s.thunk(W(22, 'cotoveleira') - 2, 280, .35); s.whoosh(W(22, 'travesseiros') - 4, .3, .4)
    s.whoosh(W(23, 'Errou'), .3, .4); s.thunk(W(23, 'acertou') + 4, 420, .8); s.thunk(W(23, 'acertou') + 4, 110, .6)
    s.ting(W(24, 'Nao'), .2); s.thunk(W(24, 'Ai', 1) - 2, 280, .5)
    s.patter(s.cut(25), W(25, 'correu') + 14, 9, .1); s.whoosh(W(25, 'escondeu'), .25, .3)
    for k in range(3): s.trill(W(26, 'nenhuma') + 14 + 11 * k, .16, .05)
    s.ting(W(27, 'primeiro'), .3)
