"""anima.futebol — 06/12/2026 22h30 — ESPECIAL PENTA (post extra pedido pelo Luis): o penta da Copa do Brasil e todas as finais do Palmeiras.
Mesmo formato do especial do tetra (avô e neto palmeirenses inventados, cenas de futebol), sem música (MUSICA = False, regra do canal).
Fontes (ver fatos.txt): final 2026 — Gazeta Esportiva, Jovem Pan, Mais Goiás, TMC, Folha Vitória, Bnews (2x1, Flaco López de pênalti,
Arias, Grêmio desconta no 2º tempo, 1ª final em jogo único, 5º título, tríplice coroa com Paulista e Libertadores); 1996 — Lance!,
Itatiaia, site do Palmeiras (Cruzeiro 2x1 de virada no Palestra); 1998 — Lance!, Trivela, Soccerway (Oséas aos 44 do 2º, sem ângulo);
2012 — site do Palmeiras, Wikipedia, Gazeta do Povo (Betinho empata 1x1 no Couto Pereira, Felipão); 2015 — Lance!, Gazeta Esportiva,
ESPN (Dudu 2 gols, 4x3 nos pênaltis, Prass bate o último no Allianz); 2020 — site do Palmeiras, NSC, Trivela (1x0 e 2x0 no Grêmio, Abel,
sem público). Sem escudos/logos/taça real: plaquinhas, cores e taça genérica."""

MUSICA = False
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+12%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  CAMPEÃO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))

LINES = [
    "O Palmeiras é penta da Copa do Brasil! E essa história começou há trinta anos.",
    "Em noventa e seis, a primeira final. O Cruzeiro virou no Palestra... e a taça escapou.",
    "Dois anos depois, o mesmo Cruzeiro. No fim, Oséas, sem ângulo... fez o gol do título.",
    "Em dois mil e doze, Felipão de novo. Betinho empatou no Couto Pereira... e veio o bi.",
    "Em dois mil e quinze, contra o Santos, Dudu fez dois... e a final foi pros pênaltis.",
    "Fernando Prass bateu o último... e o Allianz explodiu. Era o tri!",
    "Em dois mil e vinte, sem torcida, Abel venceu o Grêmio na ida e na volta. Tetra!",
    "E hoje, em Brasília, de novo o Grêmio. A primeira final em jogo único.",
    "Flaco López abriu de pênalti. E o Arias fez o segundo.",
    "O Grêmio descontou no fim... mas o apito tocou. Dois a um!",
    "É o quinto título. E com Paulista e Libertadores, o ano é de tríplice coroa.",
    "Parabéns, Palmeiras. Pentacampeão da Copa do Brasil!",
]
CAPTXT = [
    "O Palmeiras é PENTA da Copa do Brasil! E essa história começou há 30 anos.",
    "1996, a primeira final. O Cruzeiro virou no Palestra... e a taça escapou.",
    "2 anos depois, o mesmo Cruzeiro. No fim, Oséas, sem ângulo... fez o gol do título.",
    "2012, Felipão de novo. Betinho empatou no Couto Pereira... e veio o BI.",
    "2015, contra o Santos, Dudu fez 2... e a final foi pros pênaltis.",
    "Fernando Prass bateu o último... e o Allianz explodiu. Era o TRI!",
    "2020, sem torcida, Abel venceu o Grêmio na ida e na volta. TETRA!",
    "E hoje, em Brasília, de novo o Grêmio. A 1ª final em jogo único.",
    "Flaco López abriu de pênalti. E o Arias fez o segundo.",
    "O Grêmio descontou no fim... mas o apito tocou. 2 a 1!",
    "É o 5º título. E com Paulista e Libertadores, o ano é de tríplice coroa.",
    "Parabéns, Palmeiras. PENTACAMPEÃO da Copa do Brasil!",
]
FALA_TIKTOK = "Comenta penta."
CTA_TEXTO = "PARABÉNS, VERDÃO!"
CTA_PALAVRA = 'PENTA'
LEGENDA = 'frase'
FLASH = [5, 8]
CHECK = [(0, 'penta', 4), (0, 'trinta', 4), (1, 'noventa', 4), (1, 'Cruzeiro', 4), (1, 'escapou', 4), (2, 'Oseas', 4), (2, 'titulo', 4),
         (3, 'doze', 4), (3, 'Betinho', 4), (3, 'bi', 2), (4, 'quinze', 4), (4, 'Dudu', 4), (4, 'penaltis', 4), (5, 'Prass', 4),
         (5, 'explodiu', 4), (5, 'tri', 2), (6, 'vinte', 4), (6, 'Abel', 4), (6, 'Tetra', 4), (7, 'Brasilia', 4), (7, 'unico', 4),
         (8, 'Lopez', 4), (8, 'penalti', 4), (8, 'Arias', 4), (9, 'descontou', 4), (9, 'apito', 4), (9, 'um', 2),
         (10, 'quinto', 4), (10, 'coroa', 4), (11, 'Parabens', 4), (11, 'Pentacampeao', 6)]


def SFX(s):
    s.thunk(0, 150, .8); s.ting(s.W(0, 'penta'), .25); s.rugido(s.W(0, 'penta') - 2, 1.6, .4)
    s.thunk(s.W(0, 'trinta') - 3, 150, .7)
    s.thunk(s.W(1, 'noventa') - 3, 150, .7); s.thunk(s.W(1, 'Cruzeiro') - 3, 140, .6); s.thunk(s.W(1, 'escapou') - 3, 120, .5)
    s.thunk(s.W(2, 'Cruzeiro') - 3, 140, .6); s.chute(s.W(2, 'Oseas') - 2); s.rede(s.W(2, 'gol') - 2)
    s.rugido(s.W(2, 'gol') - 1, 2.0, .55); s.thunk(s.W(2, 'titulo') - 3, 170, .9)
    s.thunk(s.W(3, 'doze') - 3, 150, .7); s.thunk(s.W(3, 'Betinho') - 3, 150, .7)
    s.rede(s.W(3, 'empatou') - 2); s.rugido(s.W(3, 'empatou'), 1.6, .45); s.thunk(s.W(3, 'bi') - 3, 170, .9); s.ting(s.W(3, 'bi'), .2)
    s.thunk(s.W(4, 'quinze') - 3, 150, .7); s.thunk(s.W(4, 'Santos') - 3, 140, .6); s.thunk(s.W(4, 'dois', 1) - 3, 160, .8)
    s.apito(s.W(4, 'penaltis') - 4)
    ba = s.W(5, 'bateu') - 3; s.chute(ba); s.rede(ba + 10); s.rugido(s.W(5, 'explodiu') - 3, 2.4, .7)
    s.thunk(s.W(5, 'explodiu') - 3, 180, 1.0); s.ting(s.W(5, 'tri'), .25)
    s.thunk(s.W(6, 'vinte') - 3, 150, .7); s.thunk(s.W(6, 'Abel') - 3, 140, .6); s.thunk(s.W(6, 'ida') - 3, 140, .6)
    s.thunk(s.W(6, 'volta') - 3, 140, .6); s.thunk(s.W(6, 'Tetra') - 3, 180, 1.0); s.ting(s.W(6, 'Tetra'), .25)
    s.apito(s.W(7, 'Brasilia') - 4); s.thunk(s.W(7, 'Gremio') - 3, 150, .7); s.thunk(s.W(7, 'unico') - 3, 160, .8)
    pe = s.W(8, 'penalti') - 3; s.chute(pe); s.rede(pe + 9); s.rugido(pe + 10, 1.8, .6); s.thunk(pe + 9, 170, .9)
    ar = s.W(8, 'segundo') - 3; s.chute(ar - 6); s.rede(ar); s.rugido(ar + 1, 2.2, .65); s.thunk(ar, 180, 1.0)
    s.thunk(s.W(9, 'descontou') - 3, 130, .6); s.apito(s.W(9, 'apito') - 4, longo=True)
    s.thunk(s.W(9, 'um') - 3, 180, 1.0); s.rugido(s.W(9, 'um') - 1, 2.2, .6)
    qu = s.W(10, 'quinto') - 3
    for i in range(5): s.ting(qu + i * 4, .18)
    s.thunk(qu + 22, 170, 1.0); s.thunk(s.W(10, 'coroa') - 3, 180, 1.0)
    s.thunk(s.W(11, 'Parabens') - 3, 150, .8)
    s.thunk(s.W(11, 'Pentacampeao') - 3, 180, 1.0); s.rugido(s.W(11, 'Pentacampeao') - 2, 2.2, .5); s.ting(s.W(11, 'Brasil'), .35)
