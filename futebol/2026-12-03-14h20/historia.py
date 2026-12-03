"""anima.futebol — 03/12/2026 14h20 — FIM DE JOGO · EP. 9 — Brasil 2x0 Marrocos, oitavas do Mundial Sub-17 (Aspire Zone, Doha).
Fontes (ver fatos.txt): Gazeta Esportiva, Mix Vale, ESPN, FomoEra, Foot Africa (03/12/2026).
0x0 no 1º tempo; Lucca Caramico de cabeça aos 29 do 2º tempo; Rodrigo Júnior de fora da área aos 44; 5 vitórias em 5 jogos; Itália nas quartas.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MUNDIAL SUB-17  ·  OITAVAS'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Brasil está nas quartas! Dá pra sonhar com o título?",
    "Contra o Marrocos, o primeiro tempo travou... zero a zero.",
    "Aos vinte e nove do segundo tempo, Caramico marca de cabeça.",
    "No fim, Rodrigo Júnior chuta de fora da área... dois a zero.",
    "Cinco jogos, cinco vitórias. Nas quartas, o adversário é... a Itália.",
]
CAPTXT = [
    "O Brasil está nas quartas!|Dá pra sonhar com o título?",
    "Contra o Marrocos, o 1º tempo|travou... 0 a 0.",
    "Aos 29 do 2º tempo,|Caramico marca de cabeça.",
    "No fim, Rodrigo Júnior chuta|de fora da área... 2 a 0.",
    "5 jogos, 5 vitórias. Nas quartas,|o adversário é... a Itália.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "DÁ PRA SONHAR?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [2, 3]
CHECK = [(0, 'quartas', 4), (0, 'titulo', 4), (1, 'Marrocos', 4), (1, 'zero', 4), (2, 'vinte', 4), (2, 'Caramico', 4), (2, 'cabeca', 4),
         (3, 'Rodrigo', 4), (3, 'fora', 4), (3, 'dois', 4), (4, 'Cinco', 4), (4, 'vitorias', 4), (4, 'Italia', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'quartas') - 3, 180, 1.0); s.ting(s.W(0, 'titulo'), .3)
    s.apito(s.W(1, 'Contra') - 2); s.thunk(s.W(1, 'travou') - 3, 160, .8); s.thunk(s.W(1, 'zero') - 3, 180, 1.0)
    s.thunk(s.W(2, 'vinte') - 3, 160, .8); s.rede(s.W(2, 'cabeca') - 2); s.rugido(s.W(2, 'cabeca'), 1.4, .45)
    s.chute(s.W(3, 'chuta') - 3); s.rede(s.W(3, 'area') - 2); s.rugido(s.W(3, 'area'), 1.2, .45); s.thunk(s.W(3, 'dois') - 3, 180, 1.0)
    s.apito(s.W(3, 'dois') + 20, longo=True)
    s.thunk(s.W(4, 'Cinco') - 3, 170, .9); s.thunk(s.W(4, 'vitorias') - 3, 170, .9); s.ting(s.W(4, 'Italia'), .3)
