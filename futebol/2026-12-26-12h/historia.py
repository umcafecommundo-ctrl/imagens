"""anima.futebol — 26/12/2026 12h — HISTÓRIA · EP. 13 (só registro interno; sem rótulo na tela).
O Grêmio já tinha instalado o som da festa do Ronaldinho... e ele assinou com o Flamengo (janeiro de 2011).
Fontes (ver fatos.txt): Fox Sports (09/01/2011), nota oficial do Palmeiras (palmeiras.com.br, 09/01/2011), DOL (09/01/2011),
Bleacher Report (11/01/2011), Bem Paraná (10/01/2011), JB (12/01/2011 e 31/07/2011), Tribuna PR e Tribuna de Minas (30/07/2011),
ESPN (ficha Flamengo 2x0 Grêmio), Jornal de Brasília (27/10 e 30/10/2011).
Sem escudos/logos: clubes por plaquinhas e cores; Ronaldinho, Assis, Belluzzo = bonecos genéricos + placa, nunca rosto real."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'RONALDINHO  ·  2011'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Grêmio já tinha instalado até o som da festa do Ronaldinho... e ele assinou com o Flamengo.",
    "Fim de dois mil e dez. O Ronaldinho quer deixar o Milan e voltar pro Brasil.",
    "E o irmão dele, o empresário Assis, negocia com três clubes ao mesmo tempo.",
    "Grêmio, Palmeiras e Flamengo. Cada um achando que o craque era seu.",
    "O Grêmio, clube que revelou o Ronaldinho, já preparava a festa no Olímpico.",
    "Mas as exigências do jogador e do Milan aumentam... e o Grêmio desiste.",
    "Logo depois, o Palmeiras também desiste... numa nota duríssima.",
    "O clube diz que o empresário garantiu o negócio fechado... no dia dois de janeiro.",
    "E chama a negociação paralela de contrária aos padrões éticos.",
    "Sobrou um. O Ronaldinho assina com o Flamengo... até dois mil e catorze.",
    "Na apresentação, mais de vinte mil torcedores. E ele diz: agora eu sou Mengão!",
    "Pro torcedor do Grêmio, o ídolo virou vilão.",
    "E em julho, contra o próprio Grêmio, ele dá o passe pro primeiro gol.",
    "Depois, rouba a bola do goleiro e faz o segundo... dois a zero.",
    "E aí, o Ronaldinho traiu o Grêmio?",
]
CAPTXT = [
    "O Grêmio já tinha instalado até o som da festa|do Ronaldinho... e ele assinou com o Flamengo.",
    "Fim de 2010. O Ronaldinho quer deixar|o Milan e voltar pro Brasil.",
    "E o irmão dele, o empresário Assis,|negocia com 3 clubes ao mesmo tempo.",
    "Grêmio, Palmeiras e Flamengo.|Cada um achando que o craque era seu.",
    "O Grêmio, clube que revelou o Ronaldinho,|já preparava a festa no Olímpico.",
    "Mas as exigências do jogador e do Milan|aumentam... e o Grêmio desiste.",
    "Logo depois, o Palmeiras também desiste...|numa nota duríssima.",
    "O clube diz que o empresário garantiu|o negócio fechado... no dia 2 de janeiro.",
    "E chama a negociação paralela|de contrária aos padrões éticos.",
    "Sobrou um. O Ronaldinho assina|com o Flamengo... até 2014.",
    "Na apresentação, mais de 20 mil torcedores.|E ele diz: agora eu sou Mengão!",
    "Pro torcedor do Grêmio,|o ídolo virou vilão.",
    "E em julho, contra o próprio Grêmio,|ele dá o passe pro primeiro gol.",
    "Depois, rouba a bola do goleiro|e faz o segundo... 2 a 0.",
    "E aí, o Ronaldinho|traiu o Grêmio?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TRAIU O GRÊMIO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [9, 13]
CHECK = [(0, 'Flamengo', 2), (1, 'Brasil', 2), (2, 'tempo', 2), (3, 'seu', 2), (4, 'Olimpico', 2), (5, 'desiste', 2),
         (6, 'durissima', 2), (7, 'janeiro', 2), (8, 'eticos', 2), (9, 'catorze', 2), (10, 'Mengao', 2), (11, 'vilao', 2),
         (12, 'gol', 2), (13, 'zero', 2), (14, 'Gremio', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'som', 1.0, 190); T(0, 'Ronaldinho', .9, 180); T(0, 'Flamengo', 1.0, 200)
    T(1, 'dez', .9, 180); T(1, 'Milan', .9, 170); T(1, 'Brasil', .9, 180)
    T(2, 'Assis', .9, 180); T(2, 'tres', 1.0, 200)
    T(3, 'Gremio', .8, 170); T(3, 'Palmeiras', .8, 170); T(3, 'Flamengo', .9, 180)
    T(4, 'revelou', .8, 160); T(4, 'festa', .9, 180)
    T(5, 'exigencias', .9, 170); T(5, 'desiste', 1.0, 200)
    T(6, 'Palmeiras', .9, 180); T(6, 'durissima', 1.0, 200)
    T(7, 'fechado', .9, 180); T(7, 'dois', 1.0, 200)
    T(8, 'paralela', .9, 170); T(8, 'eticos', 1.0, 200)
    s.ting(s.W(9, 'Flamengo') - 2, .4); T(9, 'Flamengo', 1.0, 200); T(9, 'catorze', .9, 180)
    T(10, 'vinte', 1.0, 190); s.rugido(s.W(10, 'Mengao') + 2)
    T(11, 'idolo', .8, 160); T(11, 'vilao', 1.0, 200)
    s.apito(s.W(12, 'julho') - 3); s.chute(s.W(12, 'passe') - 3); s.rede(s.W(12, 'gol') - 1)
    s.chute(s.W(13, 'segundo') - 6); s.rede(s.W(13, 'segundo') + 2); s.rugido(s.W(13, 'zero') + 2); T(13, 'zero', 1.0, 200)
    T(14, 'traiu', 1.0, 190)
