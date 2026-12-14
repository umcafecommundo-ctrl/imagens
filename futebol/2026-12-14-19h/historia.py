"""anima.futebol — 14/12/2026 19h — HISTÓRIA · EP. 1 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
Brasileirão 2009, última rodada: Flamengo 2x1 Grêmio no Maracanã; Grêmio com 3 titulares; Flamengo 67 x Inter 65.
Resposta no fim: Douglas Costa contou em 2018 (canal Pilhado) que o Grêmio foi com reservas e tinha que jogar para não ganhar.
Fontes (ver fatos.txt): Tribuna PR/Agência Estado, Gazeta do Povo/GloboEsporte.com, FourFourTwo, Al Jazeera (jogo);
Gazeta Esportiva 19/02/2018, IstoÉ/ANSA 21/02/2018, ESPN 22/02/2018, SI 21/02/2018 (fala de Douglas Costa).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos com placa do nome."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO 2009  ·  ÚLTIMA RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Grêmio jogou pra não ganhar... e o Inter perdeu o título por dois pontos.",
    "Brasileirão de dois mil e nove, última rodada, Maracanã lotado.",
    "O Flamengo precisava vencer o Grêmio pra ser campeão.",
    "Se não vencesse, a taça ia pro Inter... o maior rival do Grêmio.",
    "E o Grêmio entrou em campo com só três titulares.",
    "Na arquibancada, os gremistas passaram a torcer... pelo Flamengo.",
    "Mas aos vinte e um minutos, Roberson abriu o placar pro Grêmio.",
    "Oito minutos depois, David empatou. Um a um no intervalo.",
    "Naquela hora, o título era do Inter.",
    "No segundo tempo, Ronaldo Angelim subiu de cabeça... e virou o jogo.",
    "Flamengo campeão com sessenta e sete pontos. O Inter ficou com... sessenta e cinco.",
    "O Inter fez a parte dele e venceu o Santo André... mas não adiantou.",
    "Em dois mil e dezoito, Douglas Costa, que jogou pelo Grêmio naquele dia, abriu o jogo.",
    "Ele contou que o time foi com reservas... e tinha que jogar pra não ganhar.",
    "Nas palavras dele: não tinha como ganhar do Flamengo ali.",
    "Por dois pontos, o título fugiu do Inter... com ajuda do maior rival.",
]
CAPTXT = [
    "O Grêmio jogou pra não ganhar... e o Inter|perdeu o título por 2 pontos.",
    "Brasileirão de 2009, última rodada,|Maracanã lotado.",
    "O Flamengo precisava vencer|o Grêmio pra ser campeão.",
    "Se não vencesse, a taça ia pro Inter...|o maior rival do Grêmio.",
    "E o Grêmio entrou em campo|com só 3 titulares.",
    "Na arquibancada, os gremistas|passaram a torcer... pelo Flamengo.",
    "Mas aos 21 minutos, Roberson|abriu o placar pro Grêmio.",
    "8 minutos depois, David empatou.|1 a 1 no intervalo.",
    "Naquela hora, o título|era do Inter.",
    "No 2º tempo, Ronaldo Angelim subiu|de cabeça... e virou o jogo.",
    "Flamengo campeão com 67 pontos.|O Inter ficou com... 65.",
    "O Inter fez a parte dele e venceu o|Santo André... mas não adiantou.",
    "Em 2018, Douglas Costa, que jogou pelo|Grêmio naquele dia, abriu o jogo.",
    "Ele contou que o time foi com reservas...|e tinha que jogar pra não ganhar.",
    "Nas palavras dele: não tinha como|ganhar do Flamengo ali.",
    "Por 2 pontos, o título fugiu do Inter...|com ajuda do maior rival.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1, 9]
CHECK = [(0, 'Gremio', 4), (0, 'pontos', 4), (1, 'Maracana', 4), (3, 'Inter', 4), (4, 'tres', 4), (5, 'Flamengo', 4),
         (6, 'Roberson', 4), (7, 'David', 4), (9, 'cabeca', 4), (10, 'sete', 4), (10, 'cinco', 4), (11, 'Santo', 4), (12, 'Douglas', 4), (13, 'ganhar', 4), (14, 'ali', 4)]


def SFX(s):
    s.thunk(s.W(0, 'pontos') - 3, 180, 1.0)
    s.apito(s.W(1, 'Maracana') - 3)
    s.thunk(s.W(2, 'campeao') - 3, 160, .8)
    s.thunk(s.W(3, 'rival') - 3, 170, .9)
    s.thunk(s.W(4, 'tres') - 3, 180, 1.0)
    s.thunk(s.W(5, 'Flamengo') - 3, 170, .9)
    s.chute(s.W(6, 'Roberson') - 3); s.rede(s.W(6, 'placar') - 2)
    s.chute(s.W(7, 'David') - 3); s.rede(s.W(7, 'empatou') - 2); s.apito(s.W(7, 'intervalo') - 3)
    s.thunk(s.W(8, 'Inter') - 3, 170, .9)
    s.chute(s.W(9, 'cabeca') - 3); s.rede(s.W(9, 'virou') - 2); s.rugido(s.W(9, 'jogo'))
    s.apito(s.W(10, 'Flamengo') - 3, longo=True); s.thunk(s.W(10, 'sete', 1) - 3, 170, .9); s.thunk(s.W(10, 'cinco') - 3, 180, 1.0)
    s.thunk(s.W(11, 'adiantou') - 3, 160, .8)
    s.thunk(s.W(12, 'Douglas') - 3, 160, .8)
    s.ting(s.W(13, 'ganhar') - 2, .3)
    s.thunk(s.W(14, 'Flamengo') - 3, 170, .9)
    s.thunk(s.W(15, 'rival') - 3, 180, 1.0)
