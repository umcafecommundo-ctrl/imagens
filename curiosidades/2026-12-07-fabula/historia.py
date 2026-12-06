"""Formato FÁBULA: "A frase que ia voltar" (07/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, tudo o que você fala volta em eco, uma semana depois. Tema: a mãe que trabalha de madrugada (mãe, padeira).
Problema do Lipe aos 5 s: em sete dias vai voltar a pior frase da vida dele ("Você nunca tá aqui! Eu nem preciso de você!").
Piada nos 15 s: o eco do "rei do chuveiro" desafinado no meio da prova.
Pista no meio: toda noite, às nove, com a mãe já na padaria, o quarto dele sussurra; ele acha que é fantasma e dorme com o travesseiro na cabeça.
Reviravolta: o sussurro era a mãe, que toda noite antes de sair dizia "boa noite" no quarto dele, pra ele nunca dormir sem boa noite.
Ela sempre esteve ali; ele é que não escutava. Ele grita "Mãe, eu preciso de você, sim! Eu te amo!" e, na segunda seguinte, ela espera o eco sentadinha.
Moral: "As palavras sempre voltam. Escolhe as que você quer ouvir de novo." CTA: "Manda pra quem te dá boa noite, mesmo de longe."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['eco', 'volta', 'semana', 'sete', 'pior', 'chuveiro', 'rei', 'desafinado', 'risada', 'professora', 'outra', 'madrugada',
          'oito', 'perdeu', 'nunca', 'preciso', 'folga', 'travesseiros', 'liquidificador', 'nove', 'sussurrava', 'fantasma', 'bolo',
          'gelou', 'colher', 'sei', 'hora', 'escutou', 'boa', 'noite', 'mae', 'ali', 'escutado', 'amo', 'sim', 'esperando', 'palavras']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, tudo que você fala volta em eco, uma semana depois.",
    "E o Lipe tinha sete dias antes que voltasse a pior frase da vida dele.",
    "Na semana passada, ele cantou no chuveiro.",
    "Nesta segunda, no meio da prova, a sala ouviu: Eu sou o rei do chuveiro! Bem desafinado.",
    "A turma caiu na risada. Até a professora.",
    "Mas a frase que tirava o sono dele era outra.",
    "A mãe do Lipe faz pão de madrugada, na padaria da esquina. Sai às oito da noite e só volta quando o sol nasce.",
    "Na segunda passada, ela perdeu a apresentação da escola dele. De novo.",
    "E o Lipe gritou na cozinha: Você nunca tá aqui! Eu nem preciso de você!",
    "Agora, essa frase ia voltar na cozinha, às sete da noite. Bem no dia de folga da mãe.",
    "Ele tentou de tudo. Encheu a parede de travesseiros. Ensaiou ligar o liquidificador na hora certa.",
    "Só tinha uma coisa estranha naquela casa. Toda noite, às nove, quando a mãe já tinha saído, o quarto dele sussurrava.",
    "O Lipe achava que era fantasma. E dormia com o travesseiro na cabeça.",
    "Chegou a segunda. Sete da noite. A mãe estava fazendo bolo.",
    "E a cozinha inteira gritou: Você nunca tá aqui! Eu nem preciso de você!",
    "O Lipe gelou. A mãe parou a colher no ar.",
    "Mas ela não brigou. Só disse, baixinho: Eu sei, filho. Eu ouvi na hora.",
    "Naquela noite, às nove, o Lipe tirou o travesseiro da cabeça pela primeira vez. E escutou.",
    "Boa noite, meu amor. Desculpa não estar aí. Eu tô pensando em você.",
    "Era a voz da mãe. Toda noite, antes de sair pra padaria, ela sussurrava no quarto dele, pra ele nunca dormir sem boa noite.",
    "Fazia anos. Ela sempre esteve ali. Ele é que nunca tinha escutado.",
    "O Lipe correu pra cozinha e gritou o mais alto que conseguiu: Mãe, eu preciso de você, sim! Eu te amo!",
    "Na segunda seguinte, às sete, a cozinha repetiu tudo. E a mãe estava lá, sentadinha, esperando pra ouvir de novo.",
    "As palavras sempre voltam. Escolhe as que você quer ouvir de novo.",
]
FALA_TIKTOK = "Manda pra quem te dá boa noite, mesmo de longe."
CTA_TEXTO = "MANDA PRA QUEM TE DÁ BOA NOITE"
TWIST = 19
FLASH = []
CHECK = [(0, 'eco', 6), (1, 'pior', 6), (3, 'chuveiro', 6), (4, 'risada', 6), (6, 'madrugada', 6), (8, 'nunca', 6),
         (9, 'folga', 6), (10, 'liquidificador', 6), (11, 'sussurrava', 6), (12, 'fantasma', 6), (14, 'nunca', 6),
         (15, 'colher', 6), (17, 'escutou', 6), (19, 'voz', 6), (21, 'amo', 6), (22, 'esperando', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (7, 'triste'), (19, 'inspiradora')])


def SFX(s):
    s.whoosh(s.W(0, 'eco') - 3, .3, .25)
    s.ting(s.W(1, 'pior'), .25)
    s.ting(s.W(3, 'rei'), .3)
    s.trill(s.W(4, 'risada'), .5, .1)
    s.thunk(s.W(8, 'gritou'), 120, .35)
    s.ting(s.W(9, 'sete'), .3)
    s.thunk(s.W(10, 'travesseiros'), 150, .25)
    s.whoosh(s.W(11, 'sussurrava') - 3, .4, .2)
    s.thunk(s.W(14, 'gritou'), 110, .4)
    s.thunk(s.W(15, 'colher'), 160, .2)
    s.ting(s.W(19, 'voz'), .3)
    s.whoosh(s.W(21, 'correu') - 3, .3, .3)
    s.trill(s.W(22, 'esperando'), .7, .12)
