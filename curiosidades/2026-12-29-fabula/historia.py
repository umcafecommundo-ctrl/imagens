"""Formato FÁBULA: "Os nós do pai" (29/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, toda promessa quebrada vira um nó de barbante vermelho no dedo. Tema: o pai.
Piada nos 6 s: "Meu pai tem tanto nó nos dedos que a vizinha pendurou um vaso de planta nele!"
Pista: o dedo do Lipe vive limpinho, mesmo ele prometendo tudo ("Amanhã eu arrumo o quarto / te ajudo no carro / a gente joga bola"),
o pai só diz "Tá bom, filho" e toda noite vem um "plim" da sala.
Conflito: na festa da família na escola, a plateia faz "Uuuh" para as mãos do pai e o Lipe grita "Esconde mesmo!".
Reviravolta: na garagem, cada nó tem uma etiqueta com as promessas do LIPE: o nó não aparece em quem promete, aparece em quem
fica esperando. O Lipe cumpre uma por uma (plim). 2ª virada: o último nó, de quando ele tinha três anos: "Quando eu crescer, vou
ser igual a você, pai." Fim engraçado: o vaso vai para o vendedor de colchão. Moral: "Tem pai que carrega todas as promessas que você esqueceu."
Voz Antonio (reserva: faltou crédito na ElevenLabs). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['promessa', 'quebrada', 'no', 'nos', 'dedo', 'dedos', 'vizinha', 'vaso', 'plim', 'vermelho', 'colchao', 'chinelo',
          'novelo', 'limpinho', 'honesto', 'amanha', 'quarto', 'carro', 'bola', 'noite', 'mentiroso', 'vergonha', 'festa',
          'palco', 'uuuh', 'esconde', 'nada', 'flagra', 'garagem', 'dentes', 'sozinho', 'etiquetinha', 'letra', 'dele',
          'esperando', 'peso', 'sol', 'tres', 'igual', 'cumprir', 'chorou', 'pai', 'esqueceu']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, toda promessa quebrada vira um nó no dedo.",
    "E o Lipe tinha um problema: Meu pai tem tanto nó nos dedos que a vizinha pendurou um vaso de planta nele!",
    "Funciona assim: prometeu e não cumpriu, plim, aparece um nó de barbante vermelho.",
    "O vendedor de colchão tem nó até no dedão do pé. Só anda de chinelo pra caber.",
    "Mas ninguém tinha mais nós que o pai do Lipe. Parecia um novelo de lã.",
    "E o Lipe? Dedinho limpinho. Ele se achava o menino mais honesto da cidade.",
    "Mesmo prometendo tudo: Amanhã eu arrumo o quarto, pai. Amanhã eu te ajudo no carro. Amanhã a gente joga bola.",
    "O pai só respondia: Tá bom, filho. E, toda noite, lá da sala, vinha um barulhinho: plim.",
    "Na escola, os meninos riam: Teu pai é o maior mentiroso da rua!",
    "O Lipe ficava vermelho. E começou a ter vergonha das mãos do pai.",
    "Até que chegou a festa da família na escola. Cada pai tinha que segurar a mão do filho no palco.",
    "O pai chegou com as mãos escondidas nos bolsos. E, quando tirou, a plateia inteira fez: Uuuh!",
    "O Lipe soltou a mão dele e gritou: Esconde mesmo! Todo mundo sabe que você não cumpre nada!",
    "O pai guardou as mãos no bolso. Abaixou a cabeça. E foi embora sem falar nada.",
    "Naquela noite, o Lipe ouviu o plim de novo. E desceu pra pegar o pai no flagra.",
    "O pai estava na garagem, tentando desatar os nós com os dentes. Sozinho. No escuro.",
    "Em cada nó tinha uma etiquetinha. E o Lipe leu a primeira: Amanhã eu arrumo o quarto, pai.",
    "A segunda: Amanhã eu te ajudo no carro. A terceira: Amanhã a gente joga bola.",
    "O Lipe gelou. Era a letra dele. Eram as promessas dele.",
    "Porque, nesta cidade, o nó não aparece em quem promete. Aparece em quem fica esperando.",
    "O pai olhou pra ele: Eu escondia pra você não ver o peso, filho.",
    "O Lipe segurou a mão do pai. E, no dia seguinte, acordou antes do sol.",
    "Arrumou o quarto: plim, um nó soltou. Ajudou no carro: plim. Jogou bola até escurecer: plim, plim, plim.",
    "Sobrou só um nó, pequenininho, de quando o Lipe tinha três anos: Quando eu crescer, vou ser igual a você, pai.",
    "O Lipe apertou o dedo do pai: Esse eu ainda vou cumprir. E o pai chorou rindo.",
    "E o vaso da vizinha? Agora fica pendurado no vendedor de colchão.",
    "Tem pai que carrega todas as promessas que você esqueceu.",
]
FALA_TIKTOK = "Manda pro seu pai. E cumpre aquela promessa que você fez pra ele."
CTA_TEXTO = "CUMPRE A PROMESSA PRO SEU PAI"
TWIST = 16
FLASH = [16]
CAUDA = {13: .4, 19: .4}
CHECK = [(0, 'Nesta', 0), (0, 'dedo', 4), (1, 'vaso', 4), (2, 'plim', 4), (3, 'chinelo', 4), (4, 'novelo', 4), (5, 'limpinho', 4),
         (6, 'quarto', 4), (6, 'bola', 4), (7, 'plim', 4), (8, 'mentiroso', 4), (9, 'vergonha', 4), (10, 'palco', 4), (11, 'Uuuh', 4),
         (12, 'Esconde', 4), (13, 'embora', 4), (14, 'flagra', 4), (15, 'dentes', 4), (16, 'quarto', 4), (17, 'bola', 4), (18, 'letra', 4),
         (19, 'esperando', 4), (20, 'peso', 4), (21, 'sol', 4), (22, 'bola', 4), (23, 'igual', 4), (24, 'cumprir', 4), (25, 'colchao', 4),
         (26, 'esqueceu', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (21, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'dedo'), .3)
    s.ting(W(1, 'vaso'), .3); s.trill(W(1, 'nele'), .4, .1)
    s.ting(W(2, 'plim'), .35)
    s.thunk(W(3, 'chinelo'), 140, .3)
    s.trill(W(4, 'novelo'), .4, .1)
    s.ting(W(5, 'limpinho'), .3)
    s.ting(W(6, 'quarto'), .2); s.ting(W(6, 'carro'), .2); s.ting(W(6, 'bola'), .2)
    s.ting(W(7, 'plim'), .35)
    s.trill(W(8, 'mentiroso'), .4, .1)
    s.whoosh(W(9, 'vergonha'), .4, .1)
    s.whoosh(W(10, 'festa'), .4, .12)
    s.trill(W(11, 'Uuuh'), .5, .12)
    s.thunk(W(12, 'Esconde'), 110, .5)
    s.whoosh(W(13, 'embora'), .5, .14)
    s.ting(W(14, 'plim'), .35); s.whoosh(W(14, 'flagra'), .4, .12)
    s.whoosh(W(15, 'escuro'), .5, .12)
    s.ting(W(16, 'quarto'), .25)
    s.ting(W(17, 'carro'), .25); s.ting(W(17, 'bola'), .25)
    s.whoosh(W(18, 'letra'), .5, .12)
    s.whoosh(W(19, 'esperando'), .5, .14)
    s.ting(W(21, 'sol'), .25)
    s.ting(W(22, 'plim', 0), .3); s.ting(W(22, 'plim', 1), .3); s.ting(W(22, 'plim', 2), .3); s.ting(W(22, 'plim', 3), .3); s.ting(W(22, 'plim', 4), .3)
    s.trill(W(23, 'igual'), .4, .1)
    s.trill(W(24, 'cumprir'), .4, .1)
    s.thunk(W(25, 'colchao'), 140, .3)
    s.ting(W(26, 'esqueceu'), .25)
