"""Formato FÁBULA: "A sombra do pai" (02/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram).
Premissa: nesta cidade a sombra de cada pessoa mostra o que ela sente de verdade. Tema: o pai cansado que também já foi menino (pai).
Virada: de madrugada a sombra do pai na parede é a de um menino sozinho; o Lipe faz um passarinho de sombra com a lanterna.
Moral: "Todo pai já foi um menino. Às vezes, ele só precisa que alguém chame pra brincar." CTA: "Manda pro seu pai."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['sombra', 'sente', 'verdade', 'feliz', 'dança', 'medo', 'esconde', 'disfarcar', 'nao', 'agitada', 'cambalhota',
          'diferente', 'curvada', 'cansado', 'abaixava', 'encolhida', 'hoje', 'amanha', 'nunca', 'noite', 'menino', 'sozinho',
          'crianca', 'brincar', 'lanterna', 'passarinho', 'pousou', 'sorriu', 'chao', 'ensina', 'dinossauro', 'pulando', 'pai']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, a sombra de cada pessoa mostra o que ela sente de verdade.",
    "Quem está feliz tem uma sombra que pula e dança, mesmo quando a pessoa está parada.",
    "Quem está com medo tem uma sombra que se esconde atrás das pernas.",
    "Ninguém consegue disfarçar. A boca pode dizer que está tudo bem. A sombra, não.",
    "A sombra do Lipe era a mais agitada da rua. Dava cambalhota, chutava bola e até acenava pros vizinhos.",
    "Mas a sombra do pai dele era diferente. Andava curvada, devagar, com os ombros caídos.",
    "Pai, você tá bem?",
    "Tô ótimo, filho. Só um pouco cansado do trabalho.",
    "Mas a sombra dele, na parede, abaixava a cabeça.",
    "Todo dia era igual. O pai chegava, jantava em silêncio e sentava no sofá. E a sombra ficava encolhida no canto da sala.",
    "O Lipe chamava pra jogar bola. Pra montar quebra-cabeça. Pra ver desenho.",
    "Hoje não, filho. Amanhã a gente vê.",
    "Mas o amanhã nunca chegava.",
    "Uma noite, o Lipe acordou pra beber água e viu a luz da sala acesa.",
    "O pai tinha cochilado no sofá. E a sombra dele, na parede, não era mais a de um homem.",
    "Era a sombra de um menino. Do tamanho do Lipe. Sentado sozinho, abraçando os joelhos.",
    "Foi aí que o Lipe entendeu. O pai também já tinha sido criança. E talvez ninguém tivesse chamado ele pra brincar.",
    "O Lipe pegou a lanterna, apontou pra parede e fez com as mãos a sombra de um passarinho.",
    "O passarinho voou até o menino sozinho. E pousou bem do lado dele.",
    "A sombra do menino levantou a cabeça. E sorriu.",
    "O pai acordou com a luz da lanterna e viu tudo. Ficou um tempão em silêncio. Depois, sentou no chão, do lado do filho.",
    "Me ensina a fazer o passarinho?",
    "Naquela noite, os dois fizeram cachorro, coelho e até dinossauro na parede, rindo baixinho até tarde.",
    "E, no dia seguinte, a sombra do pai foi trabalhar pulando.",
    "Todo pai já foi um menino. Às vezes, ele só precisa que alguém chame pra brincar.",
]
FALA_TIKTOK = "Manda pro seu pai."
CTA_TEXTO = "MANDA PRO SEU PAI"
TWIST = 14
FLASH = []
CHECK = [(0, 'sombra', 6), (1, 'danca', 6), (2, 'esconde', 6), (3, 'nao', 4), (4, 'cambalhota', 6), (5, 'curvada', 6),
         (8, 'abaixava', 6), (9, 'sofa', 6), (10, 'desenho', 6), (12, 'nunca', 4), (13, 'acesa', 6), (14, 'homem', 6),
         (15, 'joelhos', 6), (16, 'brincar', 6), (17, 'passarinho', 6), (18, 'pousou', 6), (19, 'sorriu', 4),
         (20, 'chao', 6), (22, 'dinossauro', 6), (23, 'pulando', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (9, 'triste'), (17, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'verdade'), .25)
    s.whoosh(s.W(1, 'pula') - 4, .3, .3)
    s.whoosh(s.W(2, 'esconde') - 4, .3, .3)
    s.thunk(s.W(3, 'nao') - 2, 110, .3)
    s.whoosh(s.W(4, 'cambalhota') - 4, .35, .3)
    s.thunk(s.W(8, 'abaixava') - 2, 120, .25)
    s.thunk(s.W(12, 'nunca') - 2, 100, .3)
    s.ting(s.W(15, 'menino'), .3)
    s.ting(s.W(17, 'lanterna'), .25)
    s.trill(s.W(18, 'pousou'), .8, .12)
    s.ting(s.W(19, 'sorriu'), .35)
    s.trill(s.W(23, 'pulando'), .9, .1)
