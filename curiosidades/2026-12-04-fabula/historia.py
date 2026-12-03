"""Formato FÁBULA: "O fio entre irmãos" (04/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram).
Premissa: nesta cidade, toda vez que duas pessoas riem juntas, nasce um fio colorido ligando uma à outra. Tema: irmãos que se afastam (irmã Bia).
Virada: de madrugada o fio está quase arrebentando; o Lipe segue o fio e vê a Bia no chão do quarto segurando a ponta com as duas mãos.
Moral: "Às vezes, os dois estão esperando o outro bater na porta. Bate primeiro." CTA: "Manda pro seu irmão."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['riem', 'fio', 'colorido', 'corda', 'fiapinho', 'dourado', 'grossa', 'cabana', 'secreta', 'rapida', 'fone', 'agora',
          'quarto', 'chamar', 'porta', 'barbante', 'linha', 'liga', 'fiapo', 'arrebentando', 'segurando', 'solta', 'entendeu',
          'esperando', 'bateu', 'sorriso', 'riram', 'bonita', 'tira', 'primeiro']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, toda vez que duas pessoas riem juntas, nasce um fio colorido ligando uma à outra.",
    "Quem ri muito junto fica preso por uma corda grossa. Quem para de rir vai ficando só com um fiapinho.",
    "Na rua dá pra ver tudo. Os amigos da escola, amarrados por cordas de todas as cores. O casal de velhinhos, por um cabo dourado.",
    "E o Lipe e a irmã dele, a Bia, tinham a corda mais grossa da casa.",
    "Eles faziam cabana de lençol, guerra de travesseiro e tinham uma batida secreta na porta. Três batidinhas e uma rápida.",
    "Mas a Bia cresceu. Ganhou um quarto só dela, um celular e um fone que nunca saía da orelha.",
    "Lipe, agora não.",
    "Sai do meu quarto, Lipe.",
    "E o Lipe foi pro videogame. Parou de chamar. Parou de bater na porta.",
    "A corda foi afinando. Virou barbante. Depois, linha de costura.",
    "Ela nem liga mais pra mim, pensou o Lipe.",
    "Uma noite, o Lipe acordou e viu o fio brilhando fraquinho no chão do corredor. Era um fiapo só. Quase arrebentando.",
    "Ele foi seguindo o fio, bem devagar, até a porta da Bia.",
    "Pela fresta, viu a irmã sentada no chão, segurando a ponta do fio com as duas mãos.",
    "Não solta, por favor. Não solta.",
    "Foi aí que o Lipe entendeu. A Bia achava que ele tinha crescido e não precisava mais dela. E ela estava esperando ele bater na porta.",
    "Os dois estavam esperando. Cada um do seu lado da porta.",
    "O Lipe respirou fundo e bateu. Três batidinhas. E uma rápida.",
    "A porta abriu na hora. A Bia estava de olhos vermelhos e com um sorriso enorme.",
    "Bia, faz cabana de lençol comigo?",
    "Naquela noite, os dois riram até a barriga doer. E o fio foi engrossando, ficando colorido, até virar a corda mais bonita da cidade.",
    "Hoje a Bia ainda usa fone. Mas quando escuta três batidinhas e uma rápida, ela tira na hora.",
    "Às vezes, os dois estão esperando o outro bater na porta. Bate primeiro.",
]
FALA_TIKTOK = "Manda pro seu irmão."
CTA_TEXTO = "MANDA PRO SEU IRMÃO"
TWIST = 15
FLASH = []
CHECK = [(0, 'fio', 6), (1, 'fiapinho', 6), (2, 'dourado', 6), (3, 'corda', 6), (4, 'rapida', 6), (5, 'fone', 6),
         (8, 'videogame', 6), (9, 'linha', 6), (11, 'arrebentando', 6), (13, 'segurando', 6), (15, 'entendeu', 6),
         (17, 'bateu', 6), (18, 'sorriso', 6), (20, 'bonita', 6), (21, 'tira', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (9, 'triste'), (17, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'fio'), .25)
    s.whoosh(s.W(1, 'fiapinho') - 4, .3, .3)
    s.ting(s.W(2, 'dourado'), .3)
    for k in range(3):
        s.thunk(s.W(4, 'batidinhas') + 5 * k, 140, .3)
    s.thunk(s.W(4, 'rapida'), 160, .3)
    s.thunk(s.W(7, 'quarto') - 2, 90, .35)
    s.whoosh(s.W(9, 'linha') - 4, .3, .3)
    s.ting(s.W(11, 'arrebentando'), .2)
    for k in range(3):
        s.thunk(s.W(17, 'batidinhas') + 5 * k, 140, .35)
    s.thunk(s.W(17, 'rapida'), 160, .35)
    s.ting(s.W(18, 'sorriso'), .3)
    s.trill(s.W(20, 'bonita'), .9, .12)
