"""Formato FÁBULA: "O passarinho da mãe" (11/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, todo sonho vira um passarinho que mora no seu ombro. Tema: a mãe que alimenta o sonho do filho e esqueceu o dela (mãe).
Problema do Lipe aos 5 s: o sonho dele é desenhar, mas o passarinho dele é gordinho, desajeitado e cai toda hora.
Piada nos 15 s: o passarinho tenta uma pirueta igual ao da Duda e entala no cabelo da professora.
Pista no meio: toda manhã tem migalha de pão na janela do Lipe (ele acha que é o vizinho dos pombos); a mãe não tem passarinho
("mãe não tem tempo pra sonho") e cantarola baixinho lavando a louça, mas para quando alguém chega.
Reviravolta: de madrugada, era a mãe que dava migalha pro passarinho dele ("Aguenta. Ele ainda vai precisar de você"); no armário dela,
uma gaiolinha vazia com a plaquinha CANTORA: o passarinho dela foi embora porque ninguém deu migalha pra ele.
Fim: o Lipe pede "Mãe, canta pra mim?", ela canta e um passarinho amarelo pousa no ombro dela; o dele volta a voar, torto.
Moral: "Quem alimenta o seu sonho também já teve um. Pergunta qual era."
CTA: "Manda pra sua mãe e pergunta qual era o sonho dela." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['sonho', 'passarinho', 'ombro', 'desenhar', 'gordinho', 'desajeitado', 'bailarina', 'piruetas', 'pirueta', 'entalou',
          'professora', 'riu', 'asa', 'torto', 'fraquinho', 'geladeira', 'todos', 'migalha', 'janela', 'vizinho', 'pombos',
          'nenhum', 'cantarolava', 'louca', 'ultimo', 'chega', 'embora', 'madrugada', 'mae', 'aguenta', 'precisar', 'ela',
          'gaiolinha', 'vazia', 'cantora', 'ninguem', 'outros', 'canta', 'cantou', 'alto', 'amarelo', 'voou', 'qual']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, todo sonho vira um passarinho que mora no seu ombro.",
    "O do Lipe era desenhar. E o passarinho dele era gordinho, desajeitado e caía toda hora.",
    "O da Duda, que queria ser bailarina, dava piruetas no ar.",
    "O do Lipe tentou uma pirueta e entalou no cabelo da professora.",
    "A turma inteira riu. E o passarinho escondeu a cabeça debaixo da asa.",
    "Em casa, o Lipe desenhava todo dia. Mas o desenho sempre saía torto.",
    "E cada vez que ele amassava uma folha, o passarinho ficava mais fraquinho.",
    "Só a mãe dele grudava os desenhos tortos na geladeira. Todos.",
    "E tinha uma coisa estranha. Toda manhã, tinha migalha de pão na janela do Lipe.",
    "Ele achava que era o vizinho, que dava comida pros pombos.",
    "E a mãe? A mãe não tinha passarinho nenhum. Ela dizia: Mãe não tem tempo pra sonho, filho.",
    "Ela só cantarolava baixinho lavando a louça. E parava quando alguém chegava.",
    "Um dia, no concurso de desenho da escola, o Lipe tirou o último lugar.",
    "Ele rasgou o desenho e gritou: Chega! Eu não sirvo pra isso!",
    "Naquela noite, o passarinho dele foi pra janela, pronto pra ir embora.",
    "Mas de madrugada, o Lipe ouviu um barulhinho na janela.",
    "Era a mãe. De camisola, com um saquinho de migalha na mão.",
    "Ela dava de comer pro passarinho dele e sussurrava: Aguenta. Ele ainda vai precisar de você.",
    "As migalhas da janela. Todo dia. Era ela.",
    "No outro dia, o Lipe achou no armário da mãe uma gaiolinha velha e vazia. Na plaquinha: Cantora.",
    "O passarinho da mãe tinha ido embora fazia muito tempo. Ninguém deu migalha pra ele.",
    "E ela passou a vida inteira dando migalha pro sonho dos outros.",
    "À noite, o Lipe achou a mãe lavando a louça.",
    "Mãe, canta pra mim? Aquela da louça.",
    "Ela ficou vermelha. Riu. E cantou. Baixinho no começo. Depois, alto.",
    "E pela janela entrou um passarinho pequeno, amarelo, que pousou no ombro dela.",
    "E o do Lipe, gordinho e desajeitado, voltou a voar. Torto, mas voou.",
    "Quem alimenta o seu sonho também já teve um. Pergunta qual era.",
]
FALA_TIKTOK = "Manda pra sua mãe e pergunta qual era o sonho dela."
CTA_TEXTO = "PERGUNTA O SONHO DA SUA MÃE"
TWIST = 16
FLASH = []
CHECK = [(0, 'passarinho', 6), (1, 'gordinho', 6), (2, 'bailarina', 6), (3, 'entalou', 6), (4, 'riu', 6), (5, 'torto', 6),
         (6, 'fraquinho', 6), (7, 'geladeira', 6), (8, 'migalha', 6), (9, 'pombos', 6), (10, 'sonho', 6), (11, 'louca', 6),
         (12, 'ultimo', 6), (13, 'Chega', 6), (14, 'embora', 6), (15, 'barulhinho', 6), (16, 'Era', 6), (17, 'Aguenta', 6),
         (18, 'ela', 6), (19, 'Cantora', 6), (20, 'Ninguem', 6), (21, 'outros', 6), (22, 'louca', 6), (23, 'canta', 6),
         (24, 'cantou', 6), (25, 'amarelo', 6), (26, 'voou', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (22, 'inspiradora')])


def SFX(s):
    s.trill(s.W(0, 'passarinho'), .5, .12)
    s.thunk(s.W(1, 'caia'), 150, .25)
    s.ting(s.W(2, 'piruetas'), .25)
    s.thunk(s.W(3, 'entalou'), 130, .3)
    s.whoosh(s.W(5, 'torto') - 3, .3, .2)
    s.thunk(s.W(7, 'Todos'), 160, .2)
    s.ting(s.W(8, 'migalha'), .25)
    s.whoosh(s.W(12, 'ultimo') - 3, .3, .2)
    s.thunk(s.W(13, 'Chega'), 110, .35)
    s.whoosh(s.W(14, 'embora') - 3, .3, .2)
    s.ting(s.W(16, 'mae'), .3)
    s.ting(s.W(19, 'Cantora'), .35)
    s.trill(s.W(24, 'cantou'), .6, .12)
    s.trill(s.W(25, 'passarinho'), .6, .14)
    s.ting(s.W(26, 'voou'), .35)
