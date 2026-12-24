"""anima.futebol — 24/12/2026 12h — HISTÓRIA · EP. 11 (só registro interno; sem rótulo na tela).
O Real Madrid pagou 45 milhões de euros (segundo a imprensa) por um garoto de 16 anos que mal tinha estreado: Vinícius Júnior (2017-2024).
Fontes (ver fatos.txt): SI (23/05/2017 e 20/07/2018), Fox Sports (23/05/2017), TNT Sports, ESPN, theScore, Lance!, Jornal de Brasília,
IBTimes, Goal BR, Flamengo oficial, Yahoo, CBS, UEFA, FIFA, Al Jazeera, beIN.
Sem escudos/logos: clubes por plaquinhas e cores; Vinícius = boneco genérico + placa, nunca rosto real."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'VINÍCIUS  ·  2017'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Real Madrid pagou quarenta e cinco milhões de euros... por um garoto de dezesseis anos que mal tinha estreado.",
    "Maio de dois mil e dezessete. O Vinícius Júnior estreia no profissional do Flamengo.",
    "Foi na abertura do Brasileirão, no Maracanã... empate com o Atlético Mineiro.",
    "Dias depois, o Real Madrid anuncia: fechou com o garoto de dezesseis anos.",
    "O valor, segundo a imprensa... quarenta e cinco milhões de euros.",
    "E o Barcelona? Também estava de olho no menino do Flamengo.",
    "Mas quem levou foi o Real... e o Vinícius ainda ficou mais de um ano no Rio.",
    "Só em julho de dois mil e dezoito, o Real apresentou o garoto em Madri.",
    "Tudo isso... por um menino que quase não tinha jogado?",
    "Até que chega dois mil e vinte e dois... final da Champions, contra o Liverpool.",
    "Gol do Vinícius! E o Real é campeão da Europa.",
    "Em dezembro de dois mil e vinte e quatro, a Fifa elege o melhor jogador do mundo...",
    "Vinícius Júnior.",
    "O garoto que mal tinha estreado... virou o melhor do mundo.",
    "Pra você, valeu os quarenta e cinco milhões?",
]
CAPTXT = [
    "O Real Madrid pagou €45 milhões...|por um garoto de 16 anos que mal tinha estreado.",
    "Maio de 2017. O Vinícius Júnior estreia|no profissional do Flamengo.",
    "Foi na abertura do Brasileirão, no Maracanã...|empate com o Atlético Mineiro.",
    "Dias depois, o Real Madrid anuncia:|fechou com o garoto de 16 anos.",
    "O valor, segundo a imprensa...|€45 milhões.",
    "E o Barcelona? Também estava de olho|no menino do Flamengo.",
    "Mas quem levou foi o Real... e o Vinícius|ainda ficou mais de um ano no Rio.",
    "Só em julho de 2018, o Real|apresentou o garoto em Madri.",
    "Tudo isso... por um menino|que quase não tinha jogado?",
    "Até que chega 2022...|final da Champions, contra o Liverpool.",
    "Gol do Vinícius!|E o Real é campeão da Europa.",
    "Em dezembro de 2024, a Fifa elege|o melhor jogador do mundo...",
    "Vinícius Júnior.",
    "O garoto que mal tinha estreado...|virou o melhor do mundo.",
    "Pra você, valeu|os 45 milhões?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VALEU OS 45?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [9, 12]
CHECK = [(0, 'estreado', 2), (1, 'Flamengo', 2), (2, 'Mineiro', 2), (3, 'anos', 2), (4, 'euros', 2), (5, 'Flamengo', 2),
         (6, 'Rio', 2), (7, 'Madri', 2), (8, 'jogado', 2), (9, 'Liverpool', 2), (10, 'Europa', 2), (11, 'mundo', 2),
         (12, 'Junior', 2), (13, 'mundo', 2), (14, 'milhoes', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'quarenta', 1.0, 190); T(0, 'dezesseis', 1.0, 200); T(0, 'estreado', .9, 180)
    T(1, 'dezessete', .9, 180); T(1, 'Flamengo', .9, 170)
    s.apito(s.W(2, 'abertura') - 3); T(2, 'Maracana', .8, 160); T(2, 'empate', .9, 170)
    T(3, 'anuncia', .9, 180); T(3, 'dezesseis', 1.0, 200)
    T(4, 'imprensa', .8, 160); T(4, 'quarenta', 1.0, 200)
    T(5, 'Barcelona', 1.0, 190); T(5, 'olho', .8, 160)
    T(6, 'Real', 1.0, 190); T(6, 'ano', .9, 170)
    T(7, 'julho', .9, 180); T(7, 'Madri', 1.0, 190)
    T(8, 'Tudo', .9, 170); T(8, 'jogado', .9, 170)
    T(9, 'vinte', 1.0, 190); T(9, 'Champions', 1.0, 190); T(9, 'Liverpool', .9, 180)
    s.chute(s.W(10, 'Gol') - 6); s.rede(s.W(10, 'Gol') + 2); s.rugido(s.W(10, 'Gol') + 6); T(10, 'campeao', 1.0, 190)
    T(11, 'dezembro', .9, 170); T(11, 'Fifa', 1.0, 190); T(11, 'melhor', .9, 180)
    s.ting(s.W(12, 'Vinicius') - 2, .4); T(12, 'Vinicius', 1.0, 200)
    T(13, 'garoto', .9, 170); T(13, 'melhor', 1.0, 200)
    T(14, 'quarenta', .9)
