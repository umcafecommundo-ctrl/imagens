"""Formato FÁBULA: "A borboleta azul" (15/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12).
Premissa: nesta cidade, tudo que falam de você vira borboleta (elogio = amarela, fofoca = cinza; ninguém sabe o que é a azul).
Tema: amizade (o melhor amigo, Téo). Piada nos 8 s: "Eu tenho uma borboleta azul que me segue até no banheiro. E ela não bate na porta!"
Pistas no meio: a azul chega toda noite às nove, sempre do lado da rua do Téo; caixas de papelão na garagem do Téo ("é só bagunça").
Conflito: a Duda diz que azul é tristeza; o Lipe acha que o Téo fala mal dele, leva onze azuis no cabelo, a turma ri, ele explode.
Reviravolta: seguindo a borboleta, acha o Téo no quarto vazio, cheio de caixas: "Mãe, como eu conto pro Lipe que a gente vai mudar de cidade?"
Azul não era tristeza. Era saudade. Fim: abraço, plano de amizade de longe; na noite da mudança chega uma azul e o Lipe manda outra de volta.
Moral: "Amigo de verdade muda de endereço. Não muda de coração."
CTA: "Manda pro amigo que mora longe. Ele vai entender a borboleta azul." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['borboleta', 'borboletas', 'azul', 'azuis', 'banheiro', 'porta', 'amarela', 'amarelas', 'cinza', 'nuvem', 'fofoca', 'nova',
          'tristeza', 'triste', 'teo', 'amigo', 'esquisito', 'cochichar', 'nove', 'caixas', 'bagunca', 'onze', 'riu', 'explodiu', 'costas',
          'cara', 'nada', 'seguir', 'janela', 'vazio', 'album', 'mudar', 'cidade', 'falta', 'saudade', 'abracou', 'plano', 'caminhao',
          'volta', 'endereco', 'coracao']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, tudo que falam de você vira borboleta.",
    "E o Lipe reclamava: Eu tenho uma borboleta azul que me segue até no banheiro. E ela não bate na porta!",
    "Funciona assim: quem fala bem de você faz nascer uma borboleta amarela, que voa até você.",
    "Fofoca vira borboleta cinza. O vizinho do som alto vivia dentro de uma nuvem delas.",
    "O Lipe tinha um monte de amarelas. Mas ninguém sabia o que era a azul.",
    "A Duda, da sala dele, tinha certeza: Azul é alguém triste com você.",
    "E o Lipe desconfiava do Téo, o melhor amigo dele, que andava esquisito.",
    "Não jogava mais bola no recreio. E parava de cochichar com a mãe quando o Lipe chegava.",
    "Toda noite, às nove em ponto, chegava mais uma azul. Sempre do lado da rua do Téo.",
    "Na garagem do Téo, apareceu uma pilha de caixas. Ele disse que era só bagunça.",
    "Na sexta, o Lipe tinha onze borboletas azuis no cabelo. E a turma riu dele o dia inteiro.",
    "Aí ele explodiu: Para de falar de mim pelas costas! Se tá bravo comigo, fala na minha cara!",
    "O Téo abriu a boca. Fechou de novo. E foi embora sem dizer nada.",
    "Naquela noite, às nove, a borboleta azul pousou na janela. E o Lipe seguiu ela.",
    "Ela voou pela rua e entrou pela janela do quarto do Téo.",
    "O quarto estava vazio. Só caixas. E o Téo, no chão, abraçado no álbum de fotos dos dois.",
    "E falou baixinho: Mãe, como eu conto pro Lipe que a gente vai mudar de cidade?",
    "Vou sentir tanta falta dele. E da boca dele saiu mais uma borboleta azul.",
    "Azul não era tristeza. Era saudade. O Téo já sentia falta do Lipe antes de ir embora.",
    "O Lipe bateu no vidro, entrou e não falou nada. Só abraçou o amigo.",
    "E os dois fizeram um plano: carta toda semana, jogo no sábado e férias juntos.",
    "No dia da mudança, o Lipe ficou na calçada até o caminhão sumir.",
    "Às nove em ponto, chegou uma azul. O Lipe sorriu: também tô com saudade, Téo. E mandou outra de volta.",
    "Amigo de verdade muda de endereço. Não muda de coração.",
]
FALA_TIKTOK = "Manda pro amigo que mora longe. Ele vai entender a borboleta azul."
CTA_TEXTO = "MANDA PRO SEU AMIGO"
TWIST = 18
FLASH = [18]
CHECK = [(0, 'borboleta', 6), (1, 'banheiro', 6), (2, 'amarela', 6), (3, 'cinza', 6), (4, 'azul', 6), (5, 'triste', 6), (6, 'Teo', 6),
         (7, 'cochichar', 6), (8, 'nove', 6), (9, 'caixas', 6), (10, 'onze', 6), (11, 'costas', 6), (12, 'nada', 6), (13, 'janela', 6),
         (14, 'quarto', 6), (15, 'album', 6), (16, 'mudar', 6), (17, 'falta', 6), (18, 'saudade', 6), (19, 'abracou', 6), (20, 'plano', 6),
         (21, 'caminhao', 6), (22, 'volta', 6), (23, 'coracao', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (10, 'triste'), (19, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'borboleta'), .35)
    s.thunk(s.W(1, 'porta'), 150, .3)
    s.ting(s.W(2, 'amarela'), .3)
    s.whoosh(s.W(3, 'cinza') - 3, .3, .2)
    s.thunk(s.W(3, 'nuvem'), 120, .25)
    s.ting(s.W(4, 'azul'), .3)
    s.whoosh(s.W(5, 'triste') - 3, .3, .2)
    s.whoosh(s.W(6, 'Teo') - 3, .3, .2)
    s.thunk(s.W(7, 'bola'), 180, .2)
    s.ting(s.W(8, 'nove'), .3)
    s.ting(s.W(8, 'nove') + 8, .25)
    s.thunk(s.W(9, 'caixas'), 130, .3)
    s.ting(s.W(10, 'onze'), .3)
    s.thunk(s.W(11, 'explodiu'), 120, .35)
    s.whoosh(s.W(12, 'embora') - 3, .3, .2)
    s.ting(s.W(13, 'janela'), .3)
    s.whoosh(s.W(14, 'voou') - 3, .35, .22)
    s.ting(s.W(15, 'album'), .25)
    s.ting(s.W(17, 'borboleta'), .35)
    s.ting(s.W(18, 'saudade'), .4)
    s.thunk(s.W(19, 'vidro'), 220, .25)
    s.ting(s.W(20, 'plano'), .25)
    s.engine(s.W(21, 'caminhao'), s.W(21, 'sumir') + 12, .12)
    s.ting(s.W(22, 'azul'), .3)
    s.trill(s.W(22, 'volta'), .6, .12)
