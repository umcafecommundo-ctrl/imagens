"""Formato FÁBULA: "A mãe que ninguém via" (03/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram).
Premissa: nesta cidade quem passa muito tempo sem ser notado começa a ficar transparente. Tema: a mãe que faz tudo e ninguém repara (mãe).
Virada: numa manhã só sobra o avental da mãe mexendo a panela; o Lipe abraça o avental e agradece olhando onde deviam estar os olhos dela.
Moral: "Mãe não some de uma vez. Ela vai sumindo quando ninguém repara. Olha pra ela hoje." CTA: "Manda pra sua mãe."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['transparente', 'notado', 'dedos', 'maos', 'vidro', 'apagado', 'olhar', 'olhos', 'obrigado', 'cor', 'tudo', 'nunca',
          'sal', 'saleiro', 'sozinho', 'mao', 'luz', 'atraves', 'sumindo', 'silencio', 'avental', 'panela', 'sempre', 'entendeu',
          'abracou', 'sorriso', 'cabelo', 'brilhava', 'mae', 'repara', 'hoje']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem passa muito tempo sem ser notado começa a ficar transparente.",
    "Primeiro somem as pontas dos dedos. Depois, as mãos. Devagarinho, a pessoa vai virando vidro.",
    "O carteiro que ninguém cumprimenta já está meio apagado. A moça da padaria, quase toda.",
    "Mas basta alguém olhar nos olhos e dizer um obrigado de verdade, que a cor volta na hora.",
    "Na casa do Lipe, todo mundo vivia correndo. O pai no celular, o Lipe no videogame, a TV sempre ligada.",
    "E a mãe fazia tudo. O café de manhã, a roupa limpa, a mochila arrumada na porta.",
    "Ninguém nunca perguntava quem tinha feito.",
    "Um dia, no jantar, o Lipe pediu o sal. E viu o saleiro vindo até ele... sozinho, flutuando no ar.",
    "Mãe, cadê a sua mão?",
    "Tá aqui, filho. É só a luz da cozinha.",
    "Mas não era a luz. Dava pra ver a geladeira através do braço dela.",
    "Naquela semana, a mãe foi sumindo cada vez mais. E ninguém reparou. O jantar continuava aparecendo na mesa.",
    "Até que, numa manhã, o Lipe acordou e a casa estava em silêncio.",
    "Na cozinha, só tinha um avental parado no ar, mexendo uma panela sozinho.",
    "Mãe? Você tá aí?",
    "Tô sim, meu amor. Tô sempre aqui.",
    "Foi aí que o Lipe entendeu. A mãe não tinha sumido de uma vez. Ela sumia um pouquinho cada vez que ninguém olhava pra ela.",
    "Ele correu, abraçou o avental com força e olhou bem pra onde deviam estar os olhos dela.",
    "Obrigado pelo café. Pela mochila. Por tudo que eu nunca vi você fazer.",
    "Primeiro voltou o sorriso dela. Depois os olhos, cheios d'água. Depois o cabelo, as mãos e a blusa vermelha.",
    "O pai apareceu na porta, largou o celular no sofá e ficou olhando. E disse baixinho: obrigado, amor.",
    "A mãe ficou tão colorida que até brilhava.",
    "Desde aquele dia, na casa do Lipe, ninguém come antes de olhar pra mãe e dizer obrigado.",
    "Mãe não some de uma vez. Ela vai sumindo quando ninguém repara. Olha pra ela hoje.",
]
FALA_TIKTOK = "Manda pra sua mãe."
CTA_TEXTO = "MANDA PRA SUA MÃE"
TWIST = 16
FLASH = []
CHECK = [(0, 'transparente', 6), (1, 'vidro', 6), (2, 'apagado', 6), (3, 'cor', 4), (4, 'celular', 6), (5, 'mochila', 6),
         (7, 'saleiro', 6), (10, 'geladeira', 6), (11, 'sumindo', 6), (12, 'silencio', 6), (13, 'avental', 6),
         (16, 'entendeu', 6), (17, 'abracou', 6), (19, 'sorriso', 6), (20, 'celular', 6), (21, 'brilhava', 4), (22, 'obrigado', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (17, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'transparente'), .25)
    s.whoosh(s.W(1, 'vidro') - 4, .3, .3)
    s.ting(s.W(3, 'cor'), .3)
    s.whoosh(s.W(7, 'saleiro') - 4, .3, .3)
    s.thunk(s.W(10, 'geladeira') - 2, 110, .3)
    s.thunk(s.W(12, 'silencio') - 2, 100, .3)
    s.ting(s.W(13, 'avental'), .25)
    s.ting(s.W(19, 'sorriso'), .3)
    s.trill(s.W(21, 'brilhava'), .9, .12)
