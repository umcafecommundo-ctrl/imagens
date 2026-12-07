"""Formato FÁBULA: "Os balões sem resposta" (08/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, toda pergunta que ninguém responde vira um balão. Tema: o avô que pergunta tudo e o neto que não responde (avô, vô Tonico).
Problema do Lipe aos 5 s: tem tantos balões que sai voando pela janela. Piada nos 15 s: a mãe segura pelo pé com a escova na boca; na foto da turma só os tênis.
Pista no meio: o teto da sala do vô vive coberto de balões velhos e murchos; o vô desconversa ("coisa de velho").
Reviravolta: os balões eram as perguntas que o vô fez pro Lipe e ele nunca respondeu ("Será que ele ainda gosta de mim?"). Ele fazia com o vô o que todos faziam com ele.
Ele responde tudo, os balões estouram em confete, o vô responde as dele, e o Lipe deixa um balão de propósito ("Vô, como você conheceu a vó?") pra voltar no domingo.
Moral: "Quem te pergunta tudo só quer ficar perto de você. Responde." CTA: "Manda pra quem sempre te pergunta como foi o seu dia."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['pergunta', 'balao', 'baloes', 'voando', 'janela', 'pe', 'escova', 'foto', 'tenis', 'tudo', 'azul', 'vento', 'dorme', 'depois',
          'notebook', 'telefone', 'cansou', 'portao', 'nunca', 'domingo', 'Tonico', 'dia', 'sonhou', 'nada', 'celular', 'estranha', 'teto',
          'murchos', 'velho', 'bolo', 'cochilou', 'papelzinho', 'tremida', 'dinossauro', 'feliz', 'mim', 'gelou', 'perguntas', 'respondeu',
          'mesma', 'guardou', 'tiranossauro', 'gosto', 'confete', 'vez', 'estouraram', 'proposito', 'vo', 'motivo', 'perto', 'responde']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, toda pergunta que ninguém responde vira um balão.",
    "E o Lipe tinha tantos balões que, numa manhã, saiu voando pela janela.",
    "A mãe pegou ele pelo pé, ainda com a escova de dente na boca.",
    "Na foto da turma, só apareceram os tênis dele.",
    "É que o Lipe perguntava tudo. Por que o céu é azul? Pra onde vai o vento? Peixe dorme?",
    "E todo mundo respondia igual: Depois, filho.",
    "O pai, no notebook. A mãe, no telefone. E cada depois virava mais um balão.",
    "Até que o Lipe cansou. Amarrou tudo no portão e prometeu: Nunca mais pergunto nada.",
    "No domingo, foi almoçar na casa do vô Tonico.",
    "E o vô, como sempre, perguntou um monte de coisa. Como foi o seu dia? E a escola? O que você sonhou?",
    "Nada, vô. Normal. Esqueci. O Lipe respondia sem tirar o olho do celular.",
    "Só uma coisa era estranha naquela casa. O teto da sala vivia coberto de balões velhos e murchos.",
    "Vô, de quem são esses balões? O vô desconversou: Coisa de velho. Quer mais bolo?",
    "Depois do almoço, o vô cochilou na poltrona. E um balão murcho desceu devagar até a mão do Lipe.",
    "Pendurado no fio, tinha um papelzinho, com a letra tremida do vô.",
    "O Lipe ainda gosta de dinossauro?",
    "Ele puxou outro. Ele tá feliz na escola nova? E outro. Será que ele ainda gosta de mim?",
    "O Lipe gelou. Aqueles balões não eram do vô. Eram as perguntas que o vô fez pra ele. E que ele nunca respondeu.",
    "Ele fazia com o vô a mesma coisa que todo mundo fazia com ele.",
    "O Lipe guardou o celular, acordou o vô e respondeu tudo. Um por um.",
    "Gosto, sim! O tiranossauro é o meu preferido! Tô feliz! E eu gosto muito de você, vô!",
    "E cada resposta estourava um balão em confete.",
    "Aí o vô sorriu: Agora é minha vez. Sabe por que o céu é azul?",
    "E, um por um, os balões do Lipe estouraram também.",
    "No fim da tarde, só sobrou um balão no teto. O Lipe deixou de propósito: Vô, como você conheceu a vó?",
    "Era o motivo pra voltar no domingo.",
    "Quem te pergunta tudo só quer ficar perto de você. Responde.",
]
FALA_TIKTOK = "Manda pra quem sempre te pergunta como foi o seu dia."
CTA_TEXTO = "MANDA PRA QUEM PERGUNTA DO SEU DIA"
TWIST = 17
FLASH = []
CHECK = [(0, 'balao', 6), (1, 'voando', 6), (2, 'pe', 6), (3, 'tenis', 6), (4, 'azul', 6), (5, 'Depois', 6), (7, 'Nunca', 6),
         (9, 'sonhou', 6), (10, 'celular', 6), (11, 'murchos', 6), (12, 'velho', 6), (13, 'mao', 6), (15, 'dinossauro', 6),
         (16, 'mim', 6), (17, 'perguntas', 6), (20, 'tiranossauro', 6), (21, 'confete', 6), (24, 'vo', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (19, 'inspiradora')])


def SFX(s):
    s.whoosh(s.W(0, 'balao') - 3, .3, .25)
    s.whoosh(s.W(1, 'voando') - 3, .4, .3)
    s.thunk(s.W(2, 'pe'), 150, .3)
    s.ting(s.W(3, 'tenis'), .3)
    s.ting(s.W(5, 'Depois'), .2)
    s.thunk(s.W(7, 'Nunca'), 120, .3)
    s.ting(s.W(11, 'murchos'), .25)
    s.whoosh(s.W(13, 'desceu') - 3, .4, .2)
    s.ting(s.W(15, 'dinossauro'), .3)
    s.thunk(s.W(17, 'gelou'), 110, .35)
    s.trill(s.W(21, 'confete'), .6, .12)
    s.trill(s.W(23, 'estouraram'), .6, .12)
    s.ting(s.W(24, 'vo', 1), .3)
