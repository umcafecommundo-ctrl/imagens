"""Formato FÁBULA: "O fogo do vô" (31/12/2026, 11h, véspera de Ano-Novo). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, todo fogo da virada desenha no céu o desejo de quem acendeu. Tema: o avô (vô Tião).
Piada nos 5 s: "O fogo do meu vô é tão fraquinho que ano passado subiu, pensou e voltou pro bolso dele!"
Pista: o vô sempre acende o dele um segundo depois do Lipe, e uma faísca pequenininha atravessa o céu e entra no fogo do Lipe;
o pai: "Esse brilho a mais não é seu, filho".
Conflito: a turma ri ("Olha lá o vô do fogo murcho!") e o Lipe: "Vô, fica em casa esse ano. Seu fogo me dá vergonha."
Reviravolta: sem o vô, o fogo do Lipe chia e some. Na caixa do vô, os papeizinhos de todos os anos: "O meu desejo é que o desejo
do Lipe dê certo." Nunca foi o fogo do Lipe: era o do vô. 2ª virada: o Lipe dá o último fogo ao vô, que desenha pela 1ª vez o desejo
dele: os dois de mão dada, mais um ano. Fim leve: o tênis que acende o Lipe nem lembrou de pedir.
Moral: "Tem avô que gasta todos os desejos com você." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['fogo', 'virada', 'desejo', 'fraquinho', 'bolso', 'praia', 'carro', 'osso', 'lua', 'maior', 'bicicleta', 'videogame',
          'certo', 'tiao', 'chiava', 'torto', 'desejar', 'estranha', 'ultimo', 'faisca', 'brilho', 'tenis', 'murcho', 'vergonha',
          'sozinho', 'chiou', 'sumiu', 'vazio', 'caixa', 'papeizinhos', 'nunca', 'neto', 'seu', 'deseja', 'primeira', 'mao',
          'ano', 'lembrou', 'avo', 'desejos']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, todo fogo da virada desenha o seu desejo.",
    "E o Lipe tinha um problema: O fogo do meu vô é tão fraquinho que ano passado subiu, pensou e voltou pro bolso dele!",
    "Funciona assim: cada um acende o seu fogo, e lá em cima ele desenha o que você mais quer.",
    "O da mãe desenhou uma praia. O do vizinho, um carro. O do cachorro, um osso do tamanho da lua.",
    "E o do Lipe era sempre o maior da praça: uma bicicleta, um videogame brilhando no céu.",
    "E todo desejo do Lipe dava certo. Todo ano.",
    "Já o fogo do vô Tião só chiava, subia torto e sumia. Sem desenho nenhum.",
    "A praça inteira ria: O vô Tião nem sabe desejar!",
    "Mas tinha uma coisa estranha. O vô sempre acendia o dele por último, logo depois do Lipe.",
    "E uma faísca pequenininha atravessava o céu e entrava no fogo do Lipe.",
    "O pai sorria: Esse brilho a mais não é seu, filho.",
    "Esse ano, o Lipe ia desejar o tênis que acende, pra impressionar a turma.",
    "Mas, no caminho da praça, a turma apontou: Olha lá o vô do fogo murcho!",
    "O Lipe ficou vermelho e soltou a mão do vô: Vô, fica em casa esse ano. Seu fogo me dá vergonha.",
    "O vô guardou o fósforo no bolso. E voltou sozinho pela rua escura.",
    "Na hora da virada, o Lipe acendeu o fogo dele.",
    "E o fogo só chiou. Subiu torto. E sumiu. Sem desenho nenhum.",
    "A turma riu. Mas o Lipe olhava pro céu vazio. A faísca não veio.",
    "O Lipe correu pra casa. O vô estava na varanda, com uma caixa velha no colo.",
    "Dentro, os papeizinhos de todos os anos, com a letra tremida do vô: O meu desejo é que o desejo do Lipe dê certo.",
    "A bicicleta. O videogame. Nunca foi o fogo do Lipe. Era o do vô, que entrava no dele.",
    "O vô nunca desejou nada pra ele. Gastava tudo com o neto.",
    "O Lipe engoliu o choro: Vô, e o seu desejo? O vô deu de ombros: Nem lembro mais.",
    "O Lipe pegou o último fogo que tinha e pôs na mão do vô: Esse é seu. Deseja.",
    "O fogo subiu reto, devagar. E, pela primeira vez, desenhou o desejo do vô: os dois, de mão dada, mais um ano.",
    "E o tênis que acende? O Lipe nem lembrou de pedir.",
    "Tem avô que gasta todos os desejos com você.",
]
FALA_TIKTOK = "Manda pro avô que sempre gastou o desejo dele com você."
CTA_TEXTO = "MANDA PRO VÔ QUE DESEJOU POR VOCÊ"
TWIST = 19
FLASH = [20]
CAUDA = {14: .4, 20: .4}
CHECK = [(0, 'desejo', 4), (1, 'bolso', 4), (2, 'quer', 4), (3, 'lua', 4), (4, 'videogame', 4), (5, 'ano', 4), (6, 'nenhum', 4),
         (7, 'desejar', 4), (8, 'Lipe', 4), (9, 'Lipe', 4), (10, 'filho', 4), (11, 'acende', 4), (12, 'murcho', 4), (13, 'vergonha', 4),
         (14, 'escura', 4), (15, 'dele', 4), (16, 'nenhum', 4), (17, 'veio', 4), (18, 'colo', 4), (19, 'certo', 4), (20, 'dele', 4),
         (21, 'neto', 4), (22, 'mais', 4), (23, 'Deseja', 4), (24, 'ano', 4), (25, 'pedir', 4), (26, 'voce', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (13, 'triste'), (23, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'desejo'), .3)
    s.whoosh(W(1, 'subiu'), .35, .1); s.thunk(W(1, 'bolso'), 140, .35)
    s.whoosh(W(2, 'acende'), .4, .1); s.ting(W(2, 'desenha'), .3)
    s.ting(W(3, 'praia'), .25); s.ting(W(3, 'carro'), .25); s.trill(W(3, 'osso'), .4, .1)
    s.whoosh(W(4, 'bicicleta'), .4, .1); s.ting(W(4, 'videogame'), .3)
    s.ting(W(5, 'certo'), .3)
    s.whoosh(W(6, 'chiava'), .4, .08)
    s.trill(W(7, 'ria'), .4, .1)
    s.ting(W(8, 'ultimo'), .25)
    s.whoosh(W(9, 'faisca'), .4, .1); s.ting(W(9, 'Lipe'), .35)
    s.ting(W(10, 'brilho'), .25)
    s.whoosh(W(11, 'tenis'), .35, .1)
    s.trill(W(12, 'murcho'), .5, .12)
    s.thunk(W(13, 'vergonha'), 110, .5)
    s.whoosh(W(14, 'sozinho'), .5, .14)
    s.whoosh(W(15, 'acendeu'), .45, .12)
    s.whoosh(W(16, 'chiou'), .4, .08)
    s.whoosh(W(18, 'correu'), .45, .12)
    s.ting(W(19, 'certo'), .35)
    s.whoosh(W(20, 'Nunca'), .5, .14)
    s.ting(W(23, 'Deseja'), .3)
    s.whoosh(W(24, 'subiu'), .45, .12); s.ting(W(24, 'desenhou'), .35)
    s.ting(W(25, 'pedir'), .25)
    s.ting(W(26, 'desejos'), .25)
