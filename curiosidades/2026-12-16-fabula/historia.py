"""Formato FÁBULA: "O soluço da mãe" (16/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12).
Premissa: nesta cidade, quem guarda segredo começa a soluçar (segredo pequeno, soluço pequeno; segredo grande, soluço de derrubar cadeira).
Tema: a mãe que abre mão das coisas e não conta (mãe). Piada nos 8 s: "Eu quebrei o vaso da vó e tô soluçando há três dias! Até dormindo!"
Pistas no meio (o Lipe detetive anota): o último pedaço de bolo, o "nem um pouco cansada" que derruba o abajur, os sete soluços da chuteira nova.
Conflito: "Você esconde tudo de mim! Eu não confio mais em você!"
Reviravolta: o sapato da mãe tem um furo tapado com papelão; cada soluço era uma coisa que ela deixou pra ele.
Fim: no domingo o Lipe empurra o último pedaço de bolo: "Pode comer, mãe. Eu já tô cheio." E soluçou.
Moral: "Tem amor que não faz barulho. Só soluça." CTA: "Manda pra mãe que sempre diz que já tá cheia."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['segredo', 'solucar', 'solucando', 'vaso', 'dormindo', 'pequeno', 'grande', 'cadeira', 'passou', 'mae', 'nada', 'lupa', 'detetive',
          'bolo', 'cheia', 'cheio', 'solucou', 'cansada', 'abajur', 'chuteira', 'sete', 'espia', 'ruim', 'ele', 'esconde', 'confio', 'costas',
          'sapato', 'furo', 'papelao', 'caderno', 'fome', 'exausta', 'dele', 'deixou', 'abracou', 'descobri', 'parou', 'oito', 'amor', 'soluca']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem guarda segredo começa a soluçar.",
    "E o Lipe reclamava: Eu quebrei o vaso da vó e tô soluçando há três dias! Até dormindo!",
    "Funciona assim: segredo pequeno, soluço pequeno. Segredo grande, soluço de derrubar cadeira.",
    "O Lipe contou do vaso pra vó, e o soluço passou na hora. O da mãe dele, não.",
    "Ela soluçava de manhã, de tarde e de noite. E sempre dizia: Não é nada, filho.",
    "Aí tinha coisa. O Lipe pegou um caderno, uma lupa e virou detetive.",
    "Primeira pista: sobrou um pedaço de bolo. Pode comer, filho. Eu já tô cheia. E soluçou.",
    "Segunda pista: ele perguntou se ela tava cansada. Eu? Nem um pouco! E soluçou tão forte que o abajur caiu.",
    "Terceira pista: quando ele calçou a chuteira nova, ela soluçou sete vezes.",
    "A Duda leu o caderno e nem piscou: Sua mãe é espiã.",
    "O Lipe riu. Mas de noite, sentiu um aperto. E se o segredo fosse ruim? E se o problema fosse ele?",
    "No sábado, ele não aguentou: Você esconde tudo de mim! Eu não confio mais em você!",
    "A mãe ficou parada, com o pano de prato na mão. E soluçou baixinho, de costas.",
    "Naquela noite, choveu. E perto da porta, o Lipe viu o sapato da mãe secando.",
    "A sola tinha um furo. Tapado com papelão.",
    "Ele olhou pro furo. Olhou pra chuteira nova. E correu pra abrir o caderno.",
    "O último pedaço de bolo. Ela não tava cheia. Tava com fome.",
    "O abajur no chão. Ela tava exausta.",
    "E a chuteira. A mãe juntou dinheiro o ano inteiro pra um sapato novo. E comprou o dele.",
    "Não era um segredo ruim. Cada soluço era uma coisa que ela deixou pra ele.",
    "O Lipe correu e abraçou a mãe: Eu já descobri tudo. Não precisa mais esconder.",
    "Ela chorou, riu, e o soluço parou. Pela primeira vez em oito anos.",
    "No domingo, sobrou um pedaço de bolo. O Lipe empurrou o prato: Pode comer, mãe. Eu já tô cheio.",
    "E soluçou.",
    "Tem amor que não faz barulho. Só soluça.",
]
FALA_TIKTOK = "Manda pra mãe que sempre diz que já tá cheia."
CTA_TEXTO = "MANDA PRA SUA MÃE"
TWIST = 19
FLASH = [19]
CAUDA = {3: .9, 23: 1.3}   # pausa para o soluço do Lipe e a risada da mãe
CHECK = [(0, 'segredo', 6), (1, 'vaso', 6), (2, 'cadeira', 6), (3, 'passou', 6), (4, 'nada', 6), (5, 'detetive', 6), (6, 'cheia', 6), (7, 'abajur', 6),
         (8, 'sete', 6), (9, 'espia', 6), (10, 'ele', 6), (11, 'confio', 6), (12, 'costas', 6), (13, 'sapato', 6), (14, 'papelao', 6),
         (15, 'caderno', 6), (16, 'fome', 6), (17, 'exausta', 6), (18, 'dele', 6), (19, 'deixou', 6), (20, 'abracou', 6), (21, 'parou', 6),
         (22, 'cheio', 6), (23, 'solucou', 6), (24, 'soluca', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (19, 'inspiradora')])


def SFX(s):
    s.hic(s.cut(0) + 10, .32, 520)
    s.hic(s.W(0, 'solucar') + 6, .32, 480)
    s.thunk(s.W(1, 'vaso'), 300, .4); s.ting(s.W(1, 'vaso') + 2, .25)
    s.hic(s.W(1, 'dormindo') + 14, .34, 520)
    s.hic(s.W(2, 'pequeno', 1) + 8, .16, 700)
    s.hic(s.W(2, 'cadeira') - 8, .42, 330); s.thunk(s.W(2, 'cadeira') + 6, 110, .5)
    s.ting(s.W(3, 'passou'), .3)
    s.hic(s.W(3, 'nao') + 10, .32, 400)
    s.hic(s.W(4, 'manha') + 10, .22, 400); s.hic(s.W(4, 'tarde') + 10, .22, 420); s.hic(s.W(4, 'noite') + 10, .22, 440)
    s.hic(s.W(4, 'filho') + 10, .3, 400)
    s.ting(s.W(5, 'lupa'), .25); s.whoosh(s.W(5, 'detetive') - 3, .3, .2)
    s.thunk(s.W(6, 'Primeira'), 200, .25); s.hic(s.W(6, 'solucou') + 10, .34, 400)
    s.thunk(s.W(7, 'Segunda'), 200, .25); s.hic(s.W(7, 'tao') - 2, .42, 360); s.thunk(s.W(7, 'caiu') + 4, 130, .5)
    s.thunk(s.W(8, 'Terceira'), 200, .25)
    for i in range(7): s.hic(s.W(8, 'ela') + 4 + i * 7, .24, 400 + 18 * i)
    s.whoosh(s.W(9, 'espia') - 3, .35, .25)
    s.hic(s.W(10, 'aperto') + 10, .12, 380)
    s.thunk(s.W(11, 'aguentou'), 120, .35)
    s.hic(s.W(12, 'baixinho') + 2, .2, 360)
    s.splash(s.W(13, 'choveu'), .25); s.patter(s.cut(13), s.W(14, 'furo'), 14, .06)
    s.ting(s.W(14, 'furo'), .3)
    s.whoosh(s.W(15, 'correu') - 3, .35, .25)
    s.ting(s.W(16, 'fome'), .25); s.ting(s.W(17, 'exausta'), .25); s.ting(s.W(18, 'dele'), .3)
    s.ting(s.W(19, 'deixou'), .4)
    s.ting(s.W(20, 'abracou'), .3)
    s.ting(s.W(21, 'parou'), .3)
    s.whoosh(s.W(22, 'empurrou') - 2, .35, .2)
    s.hic(s.W(23, 'solucou') + 12, .55, 520)
    s.hic(s.W(24, 'soluca') + 4, .22, 560)
