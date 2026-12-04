"""Formato FÁBULA: "Do tamanho que a gente sente" (05/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram).
Premissa: nesta cidade, as pessoas ficam do tamanho que se sentem por dentro. Tema: autoestima e amizade (melhor amigo, Theo).
Virada: escondido no armário da sala, do tamanho de um tênis, o Lipe acha o Theo do tamanho de uma borracha; um diz ao outro o que vê de bom.
Moral: "Às vezes, quem se sente pequeno só precisa ouvir o tamanho que tem pra você." CTA: "Manda pro seu melhor amigo."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['tamanho', 'orgulhoso', 'cresce', 'poste', 'vergonha', 'encolhe', 'xicara', 'palco', 'riu', 'encolheu', 'estojo', 'menor',
          'nada', 'tenis', 'gaveta', 'armario', 'choro', 'theo', 'borracha', 'tambem', 'sumi', 'tudo', 'legal', 'cresceu',
          'corajoso', 'coragem', 'certo', 'bom', 'pequeno', 'voce']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, as pessoas ficam do tamanho que se sentem por dentro.",
    "Quem está orgulhoso cresce. O padeiro, depois de um bolo perfeito, quase não passa na porta da padaria. A menina que aprendeu a andar de bicicleta fica da altura do poste.",
    "Quem está com vergonha encolhe. Tem gente que passa o dia inteiro do tamanho de uma xícara.",
    "O Lipe sempre teve o tamanho certinho de um menino. Até o dia da apresentação da escola.",
    "No meio do palco, ele esqueceu a fala. E a turma inteira riu.",
    "Ali mesmo, o Lipe encolheu. Ficou do tamanho de um estojo.",
    "Em casa, foi piorando. Ele derrubou o suco, errou a conta, perdeu no videogame. E a cada erro, ficava menor.",
    "Eu não sirvo pra nada, pensou ele.",
    "Em uma semana, o Lipe cabia dentro de um tênis.",
    "A mãe chamava pela casa: Lipe, cadê você? E ele respondia baixinho, de dentro da gaveta de meias.",
    "Na escola, ninguém mais via ele passar. Um dia, ele se escondeu no armário da sala, atrás de uma lancheira.",
    "Foi lá que ele ouviu um choro baixinho.",
    "Era o Theo, o melhor amigo dele. Do tamanho de uma borracha.",
    "Theo? Você também?",
    "Eu tirei nota baixa. E achei que ninguém ia notar que eu sumi.",
    "O Lipe olhou pro amigo e se lembrou de tudo.",
    "Theo, você foi o único que não riu de mim no palco. Você divide o lanche com todo mundo. Você é a pessoa mais legal que eu conheço.",
    "E o Theo cresceu. Um palmo inteiro, na hora.",
    "Ele enxugou o rosto e sorriu. Lipe, você é o mais corajoso da turma. Subiu naquele palco. Eu nunca ia ter coragem.",
    "E o Lipe cresceu também.",
    "Os dois saíram do armário rindo, falando coisas boas um do outro, e foram crescendo até ficar do tamanho certo.",
    "No dia seguinte, eles começaram a procurar gente pequena pelos cantos da escola. E a dizer, bem alto, o que viam de bom em cada um.",
    "Às vezes, quem se sente pequeno só precisa ouvir o tamanho que tem pra você.",
]
FALA_TIKTOK = "Manda pro seu melhor amigo."
CTA_TEXTO = "MANDA PRO SEU MELHOR AMIGO"
TWIST = 15
FLASH = []
CHECK = [(0, 'tamanho', 6), (1, 'poste', 6), (2, 'xicara', 6), (4, 'riu', 6), (5, 'estojo', 6), (6, 'menor', 6),
         (8, 'tenis', 6), (9, 'gaveta', 6), (10, 'lancheira', 6), (12, 'borracha', 6), (16, 'legal', 6), (17, 'palmo', 6),
         (18, 'coragem', 6), (20, 'certo', 6), (21, 'bom', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (5, 'triste'), (15, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'tamanho'), .25)
    s.trill(s.W(1, 'cresce'), .5, .1)
    s.whoosh(s.W(2, 'encolhe') - 4, .3, .3)
    s.thunk(s.W(4, 'riu'), 120, .3)
    s.whoosh(s.W(5, 'encolheu') - 4, .35, .3)
    s.thunk(s.W(6, 'suco'), 150, .3)
    s.whoosh(s.W(8, 'tenis') - 4, .3, .3)
    s.thunk(s.W(10, 'armario'), 110, .3)
    s.ting(s.W(12, 'borracha'), .2)
    s.trill(s.W(17, 'cresceu'), .7, .12)
    s.trill(s.W(19, 'cresceu'), .7, .12)
    s.ting(s.W(20, 'certo'), .3)
