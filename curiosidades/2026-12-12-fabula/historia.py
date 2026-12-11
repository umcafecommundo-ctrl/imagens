"""Formato FÁBULA: "A bateria do pai" (12/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, todo mundo tem uma bateria no peito. Tema: o pai que chega cansado porque dá a energia dele pro filho (pai).
Problema do Lipe aos 5 s: a bateria dele vive em 100%, a do pai chega sempre no vermelho ("Hoje não, filho. Tô sem bateria").
Piada nos 15 s: o Lipe brilha tanto no escuro que a mãe usa ele de abajur pra ler; o pai ronca no sofá de boca aberta.
Pista no meio: depois do pior dia da vida (zero na prova, tombo, briga), o Lipe dorme em 2% e acorda em 100%; o pai acorda em 3%. "Como sempre."
Reviravolta: de madrugada, o pai sentado no chão com um fio ligando o peito dele no do Lipe: a bateria do pai desce, a do Lipe sobe.
O pai não era preguiçoso: chegava sem nada porque deixava tudo com o filho.
Fim: o Lipe espera o pai com o fio na mão ("Pai, deixa eu te emprestar um pouco"); os dois riem e descobrem que, rindo juntos, as duas sobem.
Moral: "Tem pai que chega sem bateria porque deixou a dele com você. Hoje, carrega ele."
CTA: "Manda pro pai que chega em casa sem bateria." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['bateria', 'peito', 'cem', 'vermelho', 'bicicleta', 'brilhava', 'abajur', 'roncando', 'ruim', 'tombo', 'bronca',
          'zero', 'caiu', 'brigou', 'dois', 'piscando', 'acordou', 'sempre', 'tres', 'preguicoso', 'prometido', 'nunca',
          'nada', 'luzinha', 'fio', 'pai', 'descia', 'subia', 'cheio', 'sorte', 'esvaziava', 'tudo', 'um', 'emprestar',
          'riu', 'juntos', 'subiam', 'lua', 'frente', 'carrega']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, todo mundo tem uma bateria no peito.",
    "A do Lipe vivia em cem por cento. A do pai dele chegava em casa sempre no vermelho.",
    "Pai, bora andar de bicicleta? Hoje não, filho. Tô sem bateria.",
    "O Lipe tinha tanta energia que brilhava no escuro. A mãe usava ele de abajur pra ler.",
    "E o pai? O pai dormia no sofá antes do jantar. De boca aberta. Roncando.",
    "Aqui, quando alguém tem um dia ruim, a bateria desce. Um tombo, dez por cento. Uma bronca, vinte.",
    "Um dia, o Lipe tirou zero na prova, caiu da bicicleta e brigou com o melhor amigo. Tudo no mesmo dia.",
    "Foi dormir com a bateria piscando em dois por cento.",
    "Mas no outro dia, acordou em cem. Como sempre.",
    "E o pai acordou em três. Como sempre.",
    "O Lipe achava que o pai era só preguiçoso. Que cansava de tudo. Até dele.",
    "No sábado, o pai tinha prometido a bicicleta. Mas dormiu no sofá de novo.",
    "O Lipe sacudiu o pai e gritou: Você nunca tem bateria pra mim!",
    "O pai abriu os olhos. Não disse nada. Só abaixou a cabeça.",
    "Naquela noite, o Lipe acordou com uma luzinha piscando no quarto.",
    "Era o pai. Sentado no chão, do lado da cama, com um fio ligando o peito dele no peito do Lipe.",
    "A bateria do pai descia. Vinte. Dez. Cinco.",
    "E a do Lipe subia. O pai sussurrava: Amanhã ele tem prova. Precisa acordar cheio.",
    "O Lipe nunca acordava em cem por sorte. Acordava cheio porque o pai esvaziava a dele. Toda noite.",
    "O pai não chegava cansado de tudo. Chegava sem nada, porque deixava tudo com o filho.",
    "No dia seguinte, o pai chegou em um por cento. E o Lipe estava esperando no sofá, com o fio na mão.",
    "Pai, deixa eu te emprestar um pouco.",
    "O pai riu. O Lipe riu também. E aconteceu uma coisa que ninguém sabia.",
    "Quando os dois riam juntos, as duas baterias subiam ao mesmo tempo.",
    "Naquela noite, eles andaram de bicicleta até a lua aparecer. E o pai pedalava na frente.",
    "Tem pai que chega sem bateria porque deixou a dele com você. Hoje, carrega ele.",
]
FALA_TIKTOK = "Manda pro pai que chega em casa sem bateria."
CTA_TEXTO = "CARREGA O SEU PAI HOJE"
TWIST = 15
FLASH = []
CHECK = [(0, 'bateria', 6), (1, 'vermelho', 6), (2, 'bateria', 6), (3, 'abajur', 6), (4, 'Roncando', 6), (5, 'tombo', 6),
         (6, 'zero', 6), (7, 'piscando', 6), (8, 'cem', 6), (9, 'tres', 6), (10, 'preguicoso', 6), (11, 'sofa', 6),
         (12, 'nunca', 6), (13, 'cabeca', 6), (14, 'luzinha', 6), (15, 'fio', 6), (16, 'Cinco', 6), (17, 'cheio', 6),
         (18, 'esvaziava', 6), (19, 'filho', 6), (20, 'fio', 6), (21, 'emprestar', 6), (22, 'riu', 6), (23, 'subiam', 6),
         (24, 'lua', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (20, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'bateria'), .3)
    s.whoosh(s.W(1, 'vermelho') - 3, .3, .2)
    s.thunk(s.W(2, 'Hoje'), 140, .2)
    s.ting(s.W(3, 'brilhava'), .3)
    s.thunk(s.W(4, 'Roncando'), 110, .25)
    s.thunk(s.W(5, 'tombo'), 150, .25)
    s.thunk(s.W(6, 'caiu'), 130, .3)
    s.whoosh(s.W(7, 'piscando') - 3, .3, .2)
    s.ting(s.W(8, 'cem'), .3)
    s.thunk(s.W(9, 'tres'), 120, .2)
    s.thunk(s.W(12, 'nunca'), 110, .35)
    s.ting(s.W(14, 'luzinha'), .3)
    s.ting(s.W(15, 'fio'), .35)
    s.thunk(s.W(16, 'Cinco'), 120, .25)
    s.ting(s.W(21, 'emprestar'), .35)
    s.trill(s.W(23, 'subiam'), .6, .12)
    s.ting(s.W(24, 'lua'), .35)
