"""anima.futebol — 20/12/2026 12h — HISTÓRIA · EP. 7 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12), último dia.
Fla-Flu da final do Carioca de 1995: o Flamengo do centenário, com Romário, só precisava empatar e perdeu com o gol de barriga do Renato.
Fontes (ver fatos.txt): Lance!, Trivela (2015 e 2016), Goal (2012 e 2020), IstoÉ, DCI.
Sem escudos/logos: times por plaquinhas e cores; personagens são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'CARIOCA 1995  ·  FLA-FLU'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Flamengo tinha o melhor jogador do mundo, só precisava de um empate... e perdeu com um gol de barriga.",
    "Mil novecentos e noventa e cinco. O Flamengo faz cem anos.",
    "E traz Romário, do Barcelona, campeão do mundo no ano anterior.",
    "Na final do Carioca, contra o Fluminense, o Flamengo tinha a vantagem... do empate.",
    "Maracanã cheio. E o Flu sai na frente, com Renato Gaúcho.",
    "Ainda no primeiro tempo, Leonardo faz o segundo... dois a zero.",
    "No segundo tempo, Romário diminui.",
    "O jogo esquenta, tem expulsão, e o Flu fica com... nove jogadores.",
    "Aí Fabinho empata. Dois a dois. E o empate dá o título ao Flamengo.",
    "Até que, aos quarenta e dois do segundo tempo, Aílton puxa pela direita e chuta.",
    "O chute ia pra fora... mas bate na barriga do Renato e entra.",
    "Três a dois. O Fluminense é campeão.",
    "E tem mais: com Romário, Sávio e depois Edmundo, o ataque dos sonhos...",
    "terminou o Brasileiro daquele ano em vigésimo primeiro, de vinte e quatro.",
    "Pra você, foi o maior Fla-Flu da história?",
]
CAPTXT = [
    "O Flamengo tinha o melhor jogador do mundo, só precisava de um empate...|e perdeu com um gol de barriga.",
    "1995.|O Flamengo faz 100 anos.",
    "E traz Romário, do Barcelona,|campeão do mundo no ano anterior.",
    "Na final do Carioca, contra o Fluminense,|o Flamengo tinha a vantagem... do empate.",
    "Maracanã cheio. E o Flu sai na frente,|com Renato Gaúcho.",
    "Ainda no 1º tempo, Leonardo faz o segundo...|2 a 0.",
    "No 2º tempo,|Romário diminui.",
    "O jogo esquenta, tem expulsão,|e o Flu fica com... 9 jogadores.",
    "Aí Fabinho empata. 2 a 2.|E o empate dá o título ao Flamengo.",
    "Até que, aos 42 do 2º tempo,|Aílton puxa pela direita e chuta.",
    "O chute ia pra fora...|mas bate na barriga do Renato e entra.",
    "3 a 2.|O Fluminense é campeão.",
    "E tem mais: com Romário, Sávio e depois Edmundo,|o ataque dos sonhos...",
    "terminou o Brasileiro daquele ano|em 21º, de 24.",
    "Pra você, foi o maior|Fla-Flu da história?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "MAIOR FLA-FLU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [10, 12]
CHECK = [(0, 'barriga', 2), (1, 'anos', 4), (2, 'anterior', 4), (3, 'empate', 4), (4, 'Gaucho', 4), (5, 'zero', 4), (6, 'diminui', 4),
         (7, 'jogadores', 4), (8, 'Flamengo', 2), (9, 'chuta', 4), (10, 'entra', 2), (11, 'campeao', 4), (12, 'sonhos', 2),
         (13, 'quatro', 2), (14, 'historia', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'melhor', .9, 170); T(0, 'empate', .9, 170); T(0, 'barriga', 1.0, 190)
    T(1, 'cinco', 1.0, 180); T(1, 'cem', 1.0, 190)
    T(2, 'Romario', 1.0, 180); T(2, 'Barcelona', .8, 160); T(2, 'mundo', .9)
    T(3, 'Fluminense', .8, 160); T(3, 'empate', 1.0, 190)
    s.apito(s.W(4, 'Maracana') - 4); s.chute(s.W(4, 'frente') - 3); s.rede(s.W(4, 'frente') + 6); s.rugido(s.W(4, 'Renato'))
    s.chute(s.W(5, 'Leonardo') - 3); s.rede(s.W(5, 'segundo') - 2); T(5, 'zero', 1.0, 190)
    s.chute(s.W(6, 'Romario') - 3); s.rede(s.W(6, 'diminui') - 2); s.rugido(s.W(6, 'diminui') + 3)
    T(7, 'expulsao', .9); T(7, 'nove', 1.0, 190)
    s.chute(s.W(8, 'Fabinho') - 3); s.rede(s.W(8, 'empata') - 2); s.rugido(s.W(8, 'empata') + 2); T(8, 'dois', 1.0, 190, 1); T(8, 'titulo', .9)
    T(9, 'quarenta', .9); T(9, 'dois', 1.0, 180); s.chute(s.W(9, 'chuta') - 2)
    T(10, 'fora', .8, 160); s.rede(s.W(10, 'entra') - 2); s.rugido(s.W(10, 'entra') + 2)
    s.apito(s.W(11, 'Tres') - 4, longo=True); T(11, 'dois', 1.0, 190); s.ting(s.W(11, 'campeao') - 2, .35)
    T(12, 'Romario', .7, 160); T(12, 'Savio', .7, 160); T(12, 'Edmundo', .8, 170); T(12, 'sonhos', .9)
    s.ting(s.W(13, 'vigesimo') - 2, .35); T(13, 'primeiro', 1.0, 190); T(13, 'quatro', 1.0, 180)
    T(14, 'maior', .9)
