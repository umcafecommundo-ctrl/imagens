"""Formato FÁBULA: "A boina do vô" (17/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 3º dos 7).
Premissa: nesta cidade, toda promessa vira um papelzinho que gruda na sua testa e só cai quando você cumpre.
Tema: o avô que sempre aparece (vô Tonico). Piada nos 8 s: "Eu prometi tanta coisa que não enxergo mais nada! Já pedi desculpa pra dois postes!"
Mistério: o vô nunca tira a boina; embaixo tem um papel velho que nunca caiu. O Lipe conclui que ele nunca cumpriu.
Pistas: o vô na chuva no portão da escola, a palma no oito a zero, os sábados com duas varas de pescar.
Conflito: "Para de me cobrar! Você também não cumpriu a sua promessa!"
Reviravolta: o papel é do dia em que o Lipe nasceu ("Prometo estar sempre lá"). Nunca caiu porque é cumprida todo dia.
Fim: nasce um papel na testa do Lipe ("Eu também") e ele pede a boina emprestada.
Moral: "Quem ama não promete muito. Aparece." CTA: "Manda pra quem sempre apareceu por você."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['promessa', 'testa', 'prometi', 'nada', 'postes', 'gruda', 'cai', 'torneira', 'boina', 'praia', 'banho', 'papel', 'prometeu', 'antiga', 'nariz',
          'nunca', 'cumpriu', 'portao', 'encharcado', 'zero', 'palma', 'vo', 'sabado', 'cobrar', 'sozinho', 'vento', 'vazia', 'leu', 'nasceu', 'sempre', 'la',
          'sabados', 'acaba', 'cumpria', 'cairam', 'veio', 'desculpa', 'bota', 'melhor', 'chorar', 'tambem', 'empresta', 'ama', 'aparece']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, toda promessa gruda na sua testa.",
    "E o Lipe reclamava: Eu prometi tanta coisa que não enxergo mais nada! Já pedi desculpa pra dois postes!",
    "Funciona assim: prometeu, o papelzinho gruda. Cumpriu, ele cai.",
    "O pai do Lipe tinha três: consertar a torneira, consertar a torneira e consertar a torneira.",
    "Mas estranho mesmo era o vô Tonico. Ele nunca tirava a boina. Nem na praia. Nem no banho.",
    "Um dia, ventou. A boina levantou, e o Lipe viu: tinha um papel velho ali embaixo.",
    "Vô, o que você prometeu? Coisa antiga, filho. E puxou a boina até o nariz.",
    "O Lipe fez as contas: se o papel nunca caiu, o vô nunca cumpriu.",
    "Naquela semana, choveu na saída da escola. Todo mundo correu. O vô tava no portão, encharcado, com a capa do Lipe na mão.",
    "No jogo, o time do Lipe perdeu de oito a zero. Só uma pessoa bateu palma até o fim: o vô.",
    "E todo sábado, o vô chamava pra pescar. E o Lipe prometia: Sábado que vem eu vou, vô!",
    "Mais um papel na testa. E mais um. E mais um.",
    "No quinto sábado, o vô apareceu com duas varas: Hoje você vem, filho?",
    "O Lipe nem tirou o olho do jogo: Para de me cobrar! Você também não cumpriu a sua promessa!",
    "O vô ficou quieto. Deixou uma vara encostada na porta. E foi sozinho.",
    "Só que, no caminho, o vento levou a boina. E ela voltou rolando até o portão do Lipe.",
    "Ele correu até o lago pra devolver. O vô tinha cochilado, do lado de uma cadeira vazia.",
    "Com a testa descoberta. E o Lipe leu o papel.",
    "Era do dia em que ele nasceu. Tava escrito: Prometo estar sempre lá.",
    "A chuva no portão. A palma no oito a zero. Os cinco sábados.",
    "O papel nunca caiu porque essa promessa não acaba. O vô cumpria todo dia.",
    "O Lipe sentou na cadeira vazia. E os papéis da testa dele caíram, um por um.",
    "O vô abriu o olho: Você veio! E o Lipe: Desculpa a demora, vô.",
    "Naquele dia, eles só pescaram uma bota. Foi o melhor sábado da vida dos dois.",
    "Na volta, o Lipe sentiu uma coisa grudar na testa. O vô leu e começou a chorar.",
    "Tava escrito: Eu também.",
    "E o Lipe pediu: Vô, me empresta a boina?",
    "Quem ama não promete muito. Aparece.",
]
FALA_TIKTOK = "Manda pra quem sempre apareceu por você."
CTA_TEXTO = "PRA QUEM SEMPRE APARECEU"
TWIST = 18
FLASH = [18]
CAUDA = {3: .4, 14: .5, 18: .6, 25: .6, 26: .9}
CHECK = [(0, 'testa', 6), (1, 'nada', 6), (2, 'gruda', 6), (3, 'torneira', 6), (4, 'banho', 6), (5, 'papel', 6), (6, 'nariz', 6), (7, 'cumpriu', 6), (8, 'capa', 6),
         (9, 'zero', 6), (10, 'vou', 6), (11, 'testa', 6), (12, 'varas', 6), (13, 'cobrar', 6), (14, 'encostada', 12), (15, 'portao', 12), (16, 'vazia', 6), (17, 'descoberta', 6),
         (18, 'la', 6), (19, 'zero', 6), (20, 'acaba', 6), (21, 'cairam', 16), (22, 'veio', 6), (23, 'bota', 8), (24, 'testa', 6), (25, 'tambem', 8), (26, 'boina', 24), (27, 'aparece', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (13, 'triste'), (18, 'inspiradora')])


def SFX(s):
    s.thunk(s.W(0, 'gruda'), 240, .35); s.thunk(s.W(0, 'gruda') + 8, 280, .35)
    s.thunk(s.W(1, 'postes') - 2, 420, .6); s.ting(s.W(1, 'postes') - 1, .45)
    s.whoosh(s.W(2, 'gruda') - 8, .3, .25); s.thunk(s.W(2, 'gruda') - 2, 240, .4); s.ting(s.W(2, 'cai') - 4, .35)
    for k in range(3): s.thunk(s.W(3, 'consertar', k) - 3, 230 + 30 * k, .35)
    s.splash(s.W(3, 'torneira', 2) + 14, .45)
    s.splash(s.W(4, 'praia'), .2); s.patter(s.W(4, 'Nem', 1), s.cut(5), 14, .06)
    s.whoosh(s.W(5, 'ventou'), .9, .45); s.whoosh(s.W(5, 'levantou'), .5, .35); s.ting(s.W(5, 'papel') - 2, .3)
    s.whoosh(s.W(6, 'boina') - 3, .25, .3); s.thunk(s.W(6, 'boina') + 4, 180, .35)
    s.thunk(s.W(7, 'cumpriu') - 4, 160, .4)
    s.splash(s.W(8, 'choveu'), .3); s.patter(s.W(8, 'choveu') - 6, s.cut(9), 16, .06)
    s.chute(s.cut(9) + 24, .5); s.rede(s.cut(9) + 33, .3)
    for k in range(9): s.thunk(s.W(9, 'So') + k * 8, 520, .16)
    s.thunk(s.W(10, 'vou') + 5, 240, .35)
    s.thunk(s.W(11, 'papel') - 4, 240, .4); s.thunk(s.W(11, 'mais', 1), 270, .4); s.thunk(s.W(11, 'mais', 2), 300, .4)
    s.thunk(s.W(13, 'Para') - 3, 120, .35)
    s.thunk(s.W(14, 'encostada'), 200, .3)
    s.whoosh(s.W(15, 'vento') - 4, 1.0, .5); s.patter(s.W(15, 'rolando') - 12, s.W(15, 'portao'), 6, .12); s.thunk(s.W(15, 'portao') + 8, 200, .25)
    s.patter(s.cut(16), s.W(16, 'devolver') + 10, 7, .1)
    s.ting(s.W(17, 'testa'), .25)
    s.ting(s.W(18, 'ele') - 2, .25); s.ting(s.W(18, 'sempre') - 2, .4)
    s.patter(s.cut(19), s.W(19, 'portao') + 14, 16, .05)
    for k in range(5): s.thunk(s.W(19, 'A', 1) + k * 8, 520, .12)
    s.ting(s.W(20, 'acaba'), .3)
    for k in range(7): s.ting(s.W(21, 'cairam') - 5 + k * 8, .13)
    s.ting(s.W(22, 'veio'), .3)
    s.splash(s.W(23, 'bota') - 5, .5)
    s.whoosh(s.W(24, 'grudar') - 8, .35, .25); s.thunk(s.W(24, 'grudar') - 2, 240, .4)
    s.ting(s.W(25, 'tambem') - 2, .4)
    s.thunk(s.W(26, 'boina') + 19, 200, .4); s.ting(s.W(26, 'boina') + 20, .25)
    s.ting(s.W(27, 'Aparece') - 2, .35)
