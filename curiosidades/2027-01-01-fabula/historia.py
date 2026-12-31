"""Formato FÁBULA: "A cantiga da mãe" (01/01/2027, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, cada pessoa tem uma música que toca quando ela chega. Tema: a mãe.
Piada nos 5 s: a música do Lipe é uma corneta desafinada: o cachorro uiva e o peixe pula do aquário.
A da mãe é uma cantiga de ninar: o caixa boceja, o segurança dorme em pé, a turma cai no sono e ri ("Música de bebê!").
Pistas: foto antiga da mãe de jaqueta e guitarra que solta um rock ("Sua mãe já foi a mais barulhenta da cidade") e,
nos pesadelos do Lipe, a cantiga toca baixinho do lado da cama.
Conflito: "Mãe, não vai, tá? Sua música faz todo mundo dormir. Vai ser uma vergonha." Naquela noite a cantiga não toca.
Na apresentação o Lipe trava, a corneta solta um pum e some; a porta do fundo abre e a cantiga acalma tudo.
Reviravolta: a música da mãe virou cantiga na noite em que o Lipe nasceu, de tanto cantar pra ele dormir; o rock foi embora.
A cantiga nunca foi a música da mãe: era a do Lipe, que ela carregava por ele. 2ª virada: o Lipe canta pra ela e do peito dela
sai o rock que ninguém ouvia fazia oito anos. Fim leve: os dois juntos tocam corneta, guitarra e cantiga; o cachorro continua uivando.
Moral: "Tem mãe que trocou a própria música pra você dormir em paz." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['musica', 'chega', 'corneta', 'desafinada', 'uiva', 'aquario', 'samba', 'suspense', 'violino', 'pior', 'cantiga', 'ninar',
          'bocejava', 'dormia', 'sono', 'bebe', 'vergonha', 'estranha', 'foto', 'guitarra', 'rock', 'barulhenta', 'pesadelo', 'quietinha',
          'baixinho', 'palco', 'nao', 'travou', 'pum', 'silencio', 'sumido', 'porta', 'escondida', 'dormindo', 'afinadinha', 'nasceu',
          'todas', 'nunca', 'lipe', 'canto', 'oito', 'nova', 'cachorro', 'mae', 'paz']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, cada pessoa tem uma música que toca quando ela chega.",
    "E o Lipe tinha um problema: A minha é uma corneta desafinada! Quando eu entro, o cachorro uiva e o peixe pula do aquário!",
    "O pai chega com um samba. A professora, com música de suspense. E o vizinho, com um violino apaixonado.",
    "Mas a música da mãe do Lipe era a pior de todas: uma cantiga de ninar.",
    "Quando ela entrava no mercado, o caixa bocejava. E o segurança dormia em pé.",
    "Na porta da escola, a turma inteira caía no sono. E acordava rindo: Música de bebê!",
    "E o Lipe morria de vergonha.",
    "Mas tinha uma coisa estranha. Na casa da vó, tinha uma foto antiga da mãe, de jaqueta e guitarra.",
    "E, quando o Lipe pegava a foto, saía dela um rock tão alto que tremia a estante.",
    "A vó só sorria: Sua mãe já foi a mais barulhenta da cidade.",
    "E toda noite que o Lipe tinha pesadelo, a corneta dele ficava quietinha. E a cantiga tocava baixinho, do lado da cama.",
    "Na sexta, ia ter a apresentação da escola. E o Lipe ia tocar a corneta no palco.",
    "Ele falou sem olhar pra mãe: Mãe, não vai, tá? Sua música faz todo mundo dormir. Vai ser uma vergonha.",
    "A mãe sorriu. Mas, naquela noite, a cantiga não tocou.",
    "No dia, o Lipe subiu no palco. Viu a escola inteira olhando. E travou.",
    "A corneta soltou um pum. A plateia riu. E depois, silêncio. A música dele tinha sumido.",
    "Foi aí que a porta do fundo abriu, devagarinho.",
    "E a cantiga de ninar começou a tocar. A mãe tinha vindo. Escondida, lá no fundo.",
    "O medo do Lipe foi dormindo. E a corneta voltou, afinadinha pela primeira vez.",
    "Depois, a vó contou: Sabe quando a música dela virou cantiga? Na noite em que você nasceu.",
    "Ela cantou pra você dormir todas as noites. Tantas vezes, que o rock dela foi embora e nunca mais voltou.",
    "A cantiga de ninar nunca foi a música da mãe. Era a música do Lipe, que ela carregava por ele.",
    "Naquela noite, o Lipe sentou na cama da mãe: Hoje sou eu que canto.",
    "E cantou, todo desafinado. E, do peito da mãe, saiu um rock baixinho, que ninguém ouvia fazia oito anos.",
    "Agora, quando os dois chegam juntos, toca uma música nova: corneta, guitarra e cantiga.",
    "Só o cachorro continua uivando.",
    "Tem mãe que trocou a própria música pra você dormir em paz.",
]
FALA_TIKTOK = "Manda pra mãe que cantava pra você dormir. Ela vai lembrar da cantiga."
CTA_TEXTO = "MANDA PRA MÃE QUE CANTAVA PRA VOCÊ DORMIR"
TWIST = 19
FLASH = [21]
CAUDA = {13: .4, 21: .4}
CHECK = [(0, 'chega', 4), (1, 'aquario', 4), (2, 'apaixonado', 4), (3, 'ninar', 4), (4, 'pe', 4), (5, 'bebe', 4), (6, 'vergonha', 4),
         (7, 'guitarra', 4), (8, 'estante', 4), (9, 'cidade', 4), (10, 'cama', 4), (11, 'palco', 4), (12, 'vergonha', 4), (13, 'tocou', 4),
         (14, 'travou', 4), (15, 'sumido', 4), (16, 'devagarinho', 4), (17, 'fundo', 4), (18, 'vez', 4), (19, 'nasceu', 4), (20, 'voltou', 4),
         (21, 'ele', 4), (22, 'canto', 4), (23, 'anos', 4), (24, 'cantiga', 4), (25, 'uivando', 4), (26, 'paz', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (17, 'inspiradora')])


def SFX(s):
    W = s.W
    s.trill(W(0, 'musica'), .5, .12); s.ting(W(0, 'chega'), .3)
    s.trill(W(1, 'corneta'), .4, .14); s.thunk(W(1, 'uiva'), 160, .3); s.splash(W(1, 'aquario'), .35)
    s.ting(W(2, 'samba'), .25); s.whoosh(W(2, 'suspense'), .4, .1); s.trill(W(2, 'violino'), .5, .1)
    s.ting(W(3, 'ninar'), .3)
    s.whoosh(W(4, 'bocejava'), .5, .1); s.thunk(W(4, 'pe'), 120, .3)
    s.trill(W(5, 'rindo'), .4, .1)
    s.thunk(W(6, 'vergonha'), 110, .4)
    s.ting(W(7, 'foto'), .3)
    s.thunk(W(8, 'rock'), 90, .5); s.thunk(W(8, 'tremia'), 80, .4)
    s.ting(W(9, 'barulhenta'), .25)
    s.ting(W(10, 'baixinho'), .3)
    s.whoosh(W(11, 'palco'), .4, .1)
    s.thunk(W(12, 'vergonha'), 110, .5)
    s.whoosh(W(13, 'tocou'), .6, .12)
    s.thunk(W(14, 'travou'), 100, .5)
    s.trill(W(15, 'pum'), .4, .2); s.trill(W(15, 'riu'), .4, .1)
    s.whoosh(W(16, 'abriu'), .6, .14)
    s.ting(W(17, 'tocar'), .3)
    s.ting(W(18, 'afinadinha'), .35)
    s.whoosh(W(19, 'nasceu'), .5, .12)
    s.whoosh(W(21, 'nunca'), .5, .14); s.ting(W(21, 'Lipe'), .35)
    s.ting(W(22, 'canto'), .3)
    s.thunk(W(23, 'rock'), 90, .35); s.ting(W(23, 'anos'), .3)
    s.trill(W(24, 'nova'), .5, .12)
    s.thunk(W(25, 'uivando'), 160, .3)
    s.ting(W(26, 'paz'), .25)
