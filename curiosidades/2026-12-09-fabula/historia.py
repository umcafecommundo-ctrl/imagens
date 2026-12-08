"""Formato FÁBULA: "Vermelho de vergonha" (09/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem sente vergonha fica vermelho, e brilha. Tema: o pai que paga mico pelo filho (pai).
Problema do Lipe aos 5 s: brilha vermelho todo dia às sete, por causa do pai que dança no portão da escola.
Piada nos 15 s: os carros param achando que o Lipe é o semáforo; o guarda apita pra ele mudar pro verde.
Pista no meio: o pai usa cachecol até no calor de quarenta graus (praia, churrasco, piscina).
Reviravolta: no vídeo do primeiro dia de aula, o pai ainda não usava cachecol, e o pescoço dele brilhava vermelho: ele sempre morreu
de vergonha de dançar, e dançou todo dia por cinco anos só pra ver o filho entrar rindo. O cachecol era pra ninguém ver.
Fim: o Lipe puxa o pai até o portão, tira o cachecol dele e dança junto; a rua inteira para e dança.
Moral: "Quem passa vergonha por você está te amando do jeito mais corajoso." CTA: "Manda pro pai que já pagou mico por você."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['vergonha', 'vermelho', 'brilha', 'brilhava', 'sete', 'pai', 'dancava', 'portao', 'semaforo', 'guarda', 'verde', 'campeao',
          'livro', 'para', 'cachecol', 'quarenta', 'praia', 'piscina', 'esquina', 'apagadinho', 'graca', 'caixa', 'video', 'primeiro',
          'chorava', 'riu', 'correndo', 'gelar', 'pescoco', 'cinco', 'rindo', 'ninguem', 'mao', 'dancar', 'inteira', 'junto', 'corajoso']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem sente vergonha fica vermelho. E brilha.",
    "E o Lipe brilhava todo dia, às sete da manhã. Por causa do pai.",
    "É que, no portão da escola, o pai dele dançava. Na frente de todo mundo.",
    "O Lipe ficava tão vermelho que os carros paravam achando que ele era o semáforo.",
    "Um dia, o guarda até apitou pra ele mudar pro verde.",
    "E o pai? Dançava mais. Rebolava, girava e gritava: Bom dia, campeão!",
    "A turma ria. E o Lipe brilhava tanto que dava pra ler um livro do lado dele.",
    "Até que, numa manhã, o Lipe explodiu: Pai, para! Você me faz passar vergonha!",
    "O pai parou no meio do passinho. Ajeitou o cachecol e disse baixinho: Tá bom, filho.",
    "Ah, o cachecol. Essa era a coisa mais estranha do pai.",
    "Ele usava cachecol até no calor de quarenta graus. Na praia, no churrasco, na piscina.",
    "No dia seguinte, o pai deixou o Lipe na esquina. Sem dança. Sem bom dia, campeão.",
    "E o Lipe entrou na escola apagadinho. Ninguém riu. Ninguém olhou.",
    "Era tudo o que ele queria. Então, por que ficou tão sem graça?",
    "Uma semana depois, procurando o carregador, o Lipe achou uma caixa no armário do pai.",
    "Dentro, tinha um celular velho, com um vídeo. O primeiro dia de aula do Lipe.",
    "No vídeo, o Lipe pequenininho chorava agarrado no portão, sem querer entrar.",
    "Aí o pai começou a dançar, todo desengonçado. E o Lipe pequeno parou de chorar e riu.",
    "Riu tanto que entrou na escola correndo.",
    "Mas o que fez o Lipe gelar foi outra coisa. No vídeo, o pai ainda não usava cachecol.",
    "E o pescoço dele brilhava. Vermelho. Igualzinho ao do Lipe.",
    "O pai morria de vergonha de dançar. Sempre morreu.",
    "E dançou todo dia, durante cinco anos, só pra ver o filho entrar rindo.",
    "O cachecol era pra ninguém ver.",
    "Na manhã seguinte, o pai parou na esquina. Mas o Lipe puxou ele pela mão até o portão.",
    "Tirou o cachecol do pai. E começou a dançar.",
    "Os dois brilharam tão vermelho que a rua inteira parou. E todo mundo dançou junto.",
    "Quem passa vergonha por você está te amando do jeito mais corajoso.",
]
FALA_TIKTOK = "Manda pro pai que já pagou mico por você."
CTA_TEXTO = "MANDA PRO PAI QUE JÁ PAGOU MICO"
TWIST = 19
FLASH = []
CHECK = [(0, 'vergonha', 6), (1, 'pai', 6), (2, 'dancava', 6), (3, 'semaforo', 6), (4, 'verde', 6), (5, 'campeao', 6), (6, 'livro', 6),
         (7, 'para', 6), (8, 'cachecol', 6), (10, 'quarenta', 6), (11, 'esquina', 6), (14, 'caixa', 6), (15, 'video', 6),
         (16, 'chorava', 6), (17, 'riu', 6), (19, 'cachecol', 6), (20, 'pescoco', 6), (22, 'cinco', 6), (23, 'ninguem', 6),
         (24, 'mao', 6), (25, 'dancar', 6), (26, 'junto', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (24, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'brilha'), .3)
    s.whoosh(s.W(2, 'dancava') - 3, .3, .25)
    s.thunk(s.W(3, 'semaforo'), 140, .3)
    s.ting(s.W(4, 'apitou'), .35)
    s.whoosh(s.W(5, 'girava') - 3, .3, .25)
    s.thunk(s.W(7, 'para'), 120, .35)
    s.ting(s.W(10, 'quarenta'), .25)
    s.whoosh(s.W(14, 'caixa') - 3, .3, .2)
    s.ting(s.W(15, 'video'), .25)
    s.thunk(s.W(19, 'gelar'), 110, .35)
    s.ting(s.W(20, 'brilhava'), .3)
    s.whoosh(s.W(25, 'Tirou') - 3, .35, .25)
    s.trill(s.W(26, 'junto'), .6, .12)
