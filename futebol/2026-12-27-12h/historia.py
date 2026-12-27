"""anima.futebol — 27/12/2026 12h — HISTÓRIA · EP. 14 (só registro interno; sem rótulo na tela).
O artilheiro da Copa de 1938 virou chocolate: Leônidas da Silva, o Diamante Negro.
Fontes (ver fatos.txt): CBF (Brasil nas Copas: 1938, 24/05/2026), Lance! Lancepédia (artilheiro da Copa de 1938),
Trivela (15 anos sem Leônidas), InfoEscola (biografia), 90min (por que Diamante Negro), O Hoje (24/04/2024),
Portal de Prefeitura (chocolate Diamante Negro).
Sem escudos/logos/embalagem de marca: Leônidas = boneco genérico + placa, nunca rosto real; chocolate genérico."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'LEÔNIDAS  ·  COPA DE 1938'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O artilheiro da Copa de trinta e oito virou chocolate... e você ainda compra esse chocolate.",
    "Copa de mil novecentos e trinta e oito, na França. No ataque do Brasil, Leônidas, do Flamengo.",
    "Logo na estreia, contra a Polônia... ele faz três gols.",
    "E fica famoso por popularizar uma jogada... o gol de bicicleta.",
    "É naquela Copa que o Leônidas vira o Diamante Negro.",
    "Mas na semifinal, contra a Itália, em Marselha... o artilheiro fica fora.",
    "Sem ele, o Brasil perde... dois a um.",
    "Na disputa do terceiro lugar, ele volta e faz mais dois. Quatro a dois na Suécia.",
    "Brasil em terceiro... e o Leônidas artilheiro da Copa, com sete gols.",
    "Na volta, ele vira garoto-propaganda.",
    "E a Lacta batiza um chocolate com o apelido dele... Diamante Negro.",
    "Depois, ele sai do Flamengo pro São Paulo... numa transferência recorde.",
    "E o chocolate? Continua à venda até hoje.",
    "Muita gente come e nem sabe que o nome é de um jogador.",
    "Você sabia que o Diamante Negro era um jogador?",
]
CAPTXT = [
    "O artilheiro da Copa de 38 virou chocolate...|e você ainda compra esse chocolate.",
    "Copa de 1938, na França. No ataque|do Brasil, Leônidas, do Flamengo.",
    "Logo na estreia, contra a Polônia...|ele faz 3 gols.",
    "E fica famoso por popularizar uma jogada...|o gol de bicicleta.",
    "É naquela Copa que o Leônidas|vira o Diamante Negro.",
    "Mas na semifinal, contra a Itália, em Marselha...|o artilheiro fica fora.",
    "Sem ele, o Brasil perde...|2 a 1.",
    "Na disputa do 3º lugar, ele volta e faz mais 2.|4 a 2 na Suécia.",
    "Brasil em 3º... e o Leônidas|artilheiro da Copa, com 7 gols.",
    "Na volta, ele vira|garoto-propaganda.",
    "E a Lacta batiza um chocolate|com o apelido dele... Diamante Negro.",
    "Depois, ele sai do Flamengo pro São Paulo...|numa transferência recorde.",
    "E o chocolate?|Continua à venda até hoje.",
    "Muita gente come e nem sabe|que o nome é de um jogador.",
    "Você sabia que o Diamante Negro|era um jogador?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VOCÊ SABIA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [4, 10]
CHECK = [(0, 'chocolate', 2), (1, 'Flamengo', 2), (2, 'gols', 2), (3, 'bicicleta', 2), (4, 'Negro', 2), (5, 'fora', 2),
         (6, 'um', 2), (7, 'Suecia', 2), (8, 'gols', 2), (9, 'garoto-propaganda', 2), (10, 'Negro', 2), (11, 'recorde', 2),
         (12, 'hoje', 2), (13, 'jogador', 2), (14, 'jogador', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'artilheiro', .9, 180); T(0, 'chocolate', 1.0, 200); T(0, 'compra', .9, 180)
    T(1, 'Franca', .9, 170); T(1, 'Leonidas', 1.0, 190); T(1, 'Flamengo', .9, 180)
    s.apito(s.W(2, 'estreia') - 3); T(2, 'Polonia', .9, 180); T(2, 'tres', 1.0, 200)
    s.chute(s.W(3, 'bicicleta') - 6); s.rede(s.W(3, 'bicicleta') + 4); s.rugido(s.W(3, 'bicicleta') + 8)
    s.ting(s.W(4, 'Diamante') - 2, .4); T(4, 'Negro', 1.0, 200)
    T(5, 'Italia', .9, 180); T(5, 'Marselha', .8, 170); T(5, 'fora', 1.0, 200)
    T(6, 'perde', .9, 180); T(6, 'dois', 1.0, 200); s.apito(s.W(6, 'um') + 4, longo=True)
    s.chute(s.W(7, 'dois') - 4); s.rede(s.W(7, 'dois') + 2); T(7, 'Quatro', 1.0, 200)
    T(8, 'terceiro', .9, 180); T(8, 'sete', 1.0, 200)
    T(9, 'garoto-propaganda', 1.0, 190)
    T(10, 'Lacta', .9, 180); s.ting(s.W(10, 'Diamante') - 2, .5); T(10, 'Negro', 1.0, 200)
    T(11, 'Sao', .9, 180); T(11, 'recorde', 1.0, 200)
    T(12, 'chocolate', .9, 180); T(12, 'hoje', 1.0, 200)
    T(13, 'jogador', 1.0, 190)
    T(14, 'sabia', .9, 180); T(14, 'jogador', 1.0, 200)
