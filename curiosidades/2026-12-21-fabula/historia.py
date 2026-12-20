"""Formato FÁBULA: "O irmão sem medo" (21/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 7º dos 7).
Premissa: nesta cidade, quem sente medo fica transparente (o carteiro some quando vê cachorro, o pai com a conta de luz).
Tema: irmão (Nino, 5 anos). Piada nos 8 s: "a professora me deu falta!"
Pista: o Nino nunca fica transparente, mas vive segurando a barra da camiseta do Lipe ("Eu vou. Mas só se o Lipe for junto.").
Conflito: a turma ri ("teu irmão de cinco anos é mais corajoso que você"); "Para de grudar em mim! Você nem precisa de mim!"
Reviravolta: na tempestade, o Nino sozinho no quintal, tão transparente que dá pra ver a chuva através dele: a coragem dele sempre foi o irmão.
2ª virada: o Lipe corre pra chuva sem ficar transparente: porque alguém precisava dele. Fim engraçado: o pai continua sumindo com a conta de luz.
Moral: "Tem gente que só é corajosa porque você tá do lado." CTA: "Manda pro irmão que sempre segurou a sua camiseta."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['medo', 'transparente', 'prova', 'falta', 'carteiro', 'cachorro', 'conta', 'luz', 'escuro', 'trovao', 'dentista', 'nino', 'nunca',
          'pouquinho', 'garagem', 'bravo', 'ria', 'mania', 'camiseta', 'junto', 'corajoso', 'vergonha', 'cima', 'chuva', 'grudar', 'sozinho',
          'devagarinho', 'tempestade', 'cobertor', 'chorinho', 'joelhos', 'atraves', 'isso', 'irmao', 'correu', 'aqui', 'segurar', 'inteirinho',
          'precisava', 'grudados', 'sumindo', 'corajosa', 'lado']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, quem sente medo fica transparente.",
    "E o Lipe reclamava: No dia da prova, eu fiquei tão transparente que a professora me deu falta!",
    "Aqui, medo não se esconde. O carteiro some quando vê cachorro. O pai fica transparente quando chega a conta de luz.",
    "E o Lipe sumia por tudo. No escuro, no trovão, no dentista.",
    "Mas o irmãozinho dele, o Nino, de cinco anos, nunca ficava transparente. Nem um pouquinho.",
    "O Nino entrava na garagem escura. Fazia carinho no cachorro bravo do vizinho. E ria do trovão.",
    "Só tinha uma mania: vivia segurando a barra da camiseta do Lipe.",
    "E sempre dizia: Eu vou. Mas só se o Lipe for junto.",
    "Na escola, a turma ria: Teu irmão de cinco anos é mais corajoso que você!",
    "E o Lipe ficou tão transparente de vergonha que um menino sentou em cima dele.",
    "Em casa, o Nino puxou a camiseta de novo: Vamos ver a chuva, Lipe?",
    "E o Lipe explodiu: Para de grudar em mim! Você nem precisa de mim! Vai sozinho!",
    "O Nino soltou a camiseta. Devagarinho.",
    "Naquela noite, veio a maior tempestade do ano. E o Lipe sumiu debaixo do cobertor.",
    "Mas, entre um trovão e outro, ele ouviu um chorinho no quintal. Fininho.",
    "Ele foi ver. E lá estava o Nino, abraçado nos joelhos. Tão transparente que dava pra ver a chuva através dele.",
    "Era isso. O Nino nunca foi corajoso sozinho. Ele só não sumia quando segurava a camiseta do Lipe.",
    "A coragem do Nino sempre foi o irmão.",
    "E o Lipe? Correu pra chuva. Sem ficar transparente nem um pouquinho.",
    "Abraçou o irmão e disse: Pode segurar. Eu tô aqui.",
    "O Nino agarrou a camiseta. E foi voltando, voltando, até ficar inteirinho de novo.",
    "Encharcados no quintal, o Lipe percebeu: ele também não sumiu. Porque alguém precisava dele.",
    "Desde aquela noite, os dois andam grudados. E o pai? Continua sumindo quando chega a conta de luz.",
    "Tem gente que só é corajosa porque você tá do lado.",
]
FALA_TIKTOK = "Manda pro irmão que sempre segurou a sua camiseta."
CTA_TEXTO = "PRO IRMÃO DA CAMISETA"
TWIST = 15
FLASH = [15]
CAUDA = {12: .5, 14: .4, 17: .6, 21: .5}
CHECK = []


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (11, 'triste'), (18, 'inspiradora')])


def SFX(s):
    W = s.W
    s.whoosh(W(0, 'transparente'), .5, .2)
    s.ting(W(1, 'falta') + 2, .3)
    s.whoosh(W(2, 'some'), .4, .2); s.thunk(W(2, 'conta'), 140, .35)
    s.thunk(W(3, 'trovao'), 80, .5)
    s.ting(W(4, 'pouquinho'), .3)
    s.thunk(W(5, 'trovao') + 2, 80, .45)
    s.ting(W(6, 'camiseta'), .3)
    s.ting(W(7, 'junto'), .25)
    s.torcida(W(8, 'ria'), W(8, 'voce') + 10, .25)
    s.thunk(W(9, 'cima') + 2, 180, .45)
    s.patter(s.cut(10), s.cut(11), 9, .1)
    s.thunk(W(11, 'sozinho') + 2, 110, .5)
    s.whoosh(W(12, 'soltou'), .7, .2)
    s.patter(s.cut(13), s.cut(16), 12, .16); s.thunk(W(13, 'tempestade'), 70, .6)
    s.thunk(W(14, 'trovao'), 70, .5)
    s.whoosh(W(15, 'Nino'), .5, .3)
    s.ting(W(16, 'camiseta'), .3)
    s.patter(s.cut(18), s.cut(22), 12, .14)
    s.whoosh(W(18, 'Correu'), .6, .3)
    s.ting(W(19, 'aqui'), .3)
    s.trill(W(20, 'inteirinho'), .6, .1)
    s.thunk(W(22, 'conta'), 140, .35)
    s.ting(W(23, 'lado'), .3)
