"""Formato FÁBULA: "O lenço da vó" (20/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 6º dos 7).
Premissa: nesta cidade, quem fica feliz abana as orelhas (o padeiro quando o pão cresce, a professora na sexta-feira).
Tema: a avó séria que não demonstra (vó). Piada nos 8 s: "A do cachorro dela abana até pro carteiro!"
Pistas: as orelhas do Lipe abanam tão forte que derrubam tudo; todo domingo, quando ele toca a campainha, "Créc! Pof! Plim!" lá dentro;
a vó abre a porta com o lenço torto; sempre tem um vaso quebrado ("foi o vento", com a janela fechada); sempre tem bolo de chocolate "que sobrou".
Conflito: no aniversário a vó fica no canto segurando o lenço; "Você nunca fica feliz comigo, vó! Eu não venho mais!"
Reviravolta: pela janela, a vó desamarra o lenço olhando a foto dele e as orelhas abanam tanto que derrubam o vaso: o barulho de todo domingo
era ela de tão feliz, amarrando o lenço correndo; as orelhas dela abanam igual às dele; o bolo tem bilhete "pra quando ele voltar".
Fim: abraço, as quatro orelhas abanam e o lustre cai; 2ª virada engraçada: a vó agora abre a porta sem lenço e só compra vaso de plástico.
Moral: "Tem amor que não abana. Mas faz bolo todo domingo." CTA: "Manda pra vó que parece séria, mas sempre guarda um bolo pra você."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['feliz', 'orelhas', 'orelha', 'vo', 'nunca', 'dez', 'cachorro', 'carteiro', 'mente', 'padeiro', 'pao', 'professora', 'sexta', 'tudo',
          'copo', 'abajur', 'gato', 'seria', 'lenco', 'fechada', 'domingo', 'campainha', 'crec', 'pof', 'plim', 'torto', 'voce', 'vaso', 'vento',
          'janela', 'magro', 'bolo', 'chocolate', 'sobrou', 'aniversario', 'familia', 'canto', 'maos', 'explodiu', 'mais', 'devagarinho', 'bola',
          'sozinha', 'foto', 'desamarrou', 'abanaram', 'isso', 'quebrava', 'correndo', 'igual', 'dele', 'favorito', 'bilhete', 'voltar', 'escondia',
          'vermelha', 'caro', 'forte', 'quatro', 'juntas', 'lustre', 'plastico', 'amor', 'abana']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem fica feliz abana as orelhas.",
    "E o Lipe reclamava: A orelha da minha vó nunca abanou! Nem quando eu tirei dez! A do cachorro dela abana até pro carteiro!",
    "Aqui, orelha não mente. O padeiro abana quando o pão cresce. A professora abana na sexta-feira.",
    "E as orelhas do Lipe abanavam tanto que derrubavam tudo. O copo, o abajur, o gato.",
    "Mas a vó era séria. Sempre de lenço bem amarrado na cabeça. E de cara fechada.",
    "Todo domingo, o Lipe tocava a campainha. E lá de dentro vinha um barulho: Créc! Pof! Plim!",
    "A vó abria a porta com o lenço torto, e dizia só: Ah. É você.",
    "Na cozinha, sempre tinha um vaso quebrado. Foi o vento, ela dizia. Mas a janela tava fechada.",
    "No almoço, ela só falava: Come. Tá magro. E sempre tinha bolo de chocolate, que ela dizia que sobrou.",
    "No aniversário do Lipe, a família inteira abanou. A tia, o primo, até o cachorro.",
    "A vó, não. Ficou no canto, de braço cruzado, segurando o lenço com as duas mãos.",
    "No domingo seguinte, o Lipe explodiu: Você nunca fica feliz comigo, vó! Eu não venho mais!",
    "A vó não disse nada. Só fechou a porta, devagarinho.",
    "Mas no meio da rua, o Lipe lembrou: tinha esquecido a bola. E voltou.",
    "Pela janela da cozinha, ele viu a vó. Sozinha. Olhando uma foto dele.",
    "Ela desamarrou o lenço. E as orelhas dela abanaram tanto que derrubaram o vaso. Créc!",
    "Era isso. Todo domingo, quando a campainha tocava, ela abanava tanto que quebrava a cozinha.",
    "E amarrava o lenço correndo, antes de abrir a porta. As orelhas da vó abanavam igual às dele.",
    "E na mesa, um bolo de chocolate. O favorito do Lipe. Com um bilhete: Pra quando ele voltar.",
    "O Lipe entrou correndo: Vó! Por que você escondia?",
    "A vó ficou vermelha: Vó tem que ser séria, ué. E vaso é caro.",
    "O Lipe riu e abraçou a vó bem forte. As quatro orelhas abanaram juntas. E o lustre? Já era.",
    "Desde aquele domingo, a vó abre a porta sem lenço. E só compra vaso de plástico.",
    "Tem amor que não abana. Mas faz bolo todo domingo.",
]
FALA_TIKTOK = "Manda pra vó que parece séria, mas sempre guarda um bolo pra você."
CTA_TEXTO = "PRA VÓ DO BOLO DE DOMINGO"
TWIST = 15
FLASH = [15]
CAUDA = {12: .5, 14: .4, 18: .5, 22: .8}
CHECK = []


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (15, 'inspiradora')])


def SFX(s):
    W = s.W
    s.trill(W(0, 'abana') + 2, .5, .1)
    s.ting(W(1, 'dez'), .25)
    for k in range(5): s.whoosh(W(1, 'carteiro') + k * 5, .15, .15)
    s.ting(W(2, 'mente'), .25); s.trill(W(2, 'cresce'), .4, .08); s.ting(W(2, 'sexta-feira'), .3)
    s.thunk(W(3, 'copo') + 6, 300, .35); s.thunk(W(3, 'abajur') + 8, 220, .35); s.thunk(W(3, 'gato') + 10, 160, .4)
    s.thunk(W(4, 'fechada'), 120, .35)
    s.ting(W(5, 'tocava') + 6, .3); s.ting(W(5, 'tocava') + 14, .25)
    s.thunk(W(5, 'Crec'), 320, .5); s.thunk(W(5, 'Pof'), 150, .5); s.ting(W(5, 'Plim'), .45)
    s.whoosh(s.cut(6) + 4, .5, .25)
    s.splash(W(7, 'quebrado'), .12); s.ting(W(7, 'fechada'), .25)
    s.thunk(W(8, 'Come'), 200, .25); s.trill(W(8, 'chocolate'), .4, .08)
    s.torcida(s.cut(9), s.cut(10), .3)
    s.thunk(W(11, 'mais') + 2, 110, .5)
    s.whoosh(W(12, 'fechou'), .9, .2); s.thunk(W(12, 'devagarinho') + 12, 90, .35)
    s.ting(W(13, 'bola'), .3); s.patter(W(13, 'voltou'), W(13, 'voltou') + 40, 9, .12)
    s.whoosh(W(15, 'desamarrou'), .5, .3); s.trill(W(15, 'abanaram'), .6, .1); s.thunk(W(15, 'Crec') - 2, 320, .55)
    s.ting(W(16, 'tocava'), .3); s.thunk(W(16, 'quebrava'), 300, .5)
    s.whoosh(W(17, 'correndo'), .4, .3); s.ting(W(17, 'igual'), .35)
    s.ting(W(18, 'bilhete'), .3)
    s.patter(s.cut(19), W(19, 'Vo'), 9, .14)
    s.ting(W(20, 'vermelha'), .25)
    s.trill(W(21, 'abanaram'), .6, .1); s.thunk(W(21, 'Ja') + 2, 260, .6); s.splash(W(21, 'Ja') + 4, .2)
    for k in range(3): s.thunk(W(22, 'plastico') + 4 + k * 6, 400 + 60 * k, .25)
    s.ting(W(23, 'domingo'), .3)
