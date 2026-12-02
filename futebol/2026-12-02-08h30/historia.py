"""anima.futebol — 02/12/2026 08h30 — CONTA DA VAGA · EP. 6 — O Santos vai pra Libertadores hoje? A conta final da 7ª vaga.
Fontes (conferidas em 02/12/2026, ver fatos.txt): GCMais, Metrópoles, Terra, TV Sim Brasil, SBT News, CNN Brasil (Sim Notícias).
Santos 53, Atlético-MG 52, Bragantino 50, Vasco 50; Santos vencendo está dentro, empate serve se o Galo não vencer;
Galo precisa vencer o Bahia em Salvador e o Santos não vencer; G-8 se o Grêmio cair, aí o empate basta ao Santos.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Santos vai pra Libertadores hoje? Olha a conta final.",
    "Quatro times brigam pela sétima vaga, às nove e meia da noite.",
    "O Santos tem cinquenta e três. Vencendo o Botafogo... está dentro.",
    "E até o empate serve... se o Galo não vencer.",
    "O Galo, com cinquenta e dois, precisa vencer o Bahia... e secar o Santos.",
    "E se o Grêmio cair... vira G-8, e o empate já basta.",
]
CAPTXT = [
    "O Santos vai pra Libertadores hoje?|Olha a conta final.",
    "4 times brigam pela 7ª vaga,|às 21h30.",
    "O Santos tem 53. Vencendo o|Botafogo... está dentro.",
    "E até o empate serve...|se o Galo não vencer.",
    "O Galo, com 52, precisa vencer|o Bahia... e secar o Santos.",
    "E se o Grêmio cair... vira G-8,|e o empate já basta.",
]
FALA_TIKTOK = "Comenta o time."
CTA_TEXTO = "QUEM LEVA A VAGA?"
CTA_PALAVRA = 'O TIME'
TWIST = 3
FLASH = [2, 4]
CHECK = [(0, 'Santos', 4), (0, 'Libertadores', 4), (0, 'conta', 4), (1, 'Quatro', 4), (1, 'setima', 4), (1, 'nove', 4),
         (2, 'cinquenta', 4), (2, 'Botafogo', 4), (2, 'dentro', 4), (3, 'empate', 4), (3, 'Galo', 4), (3, 'vencer', 4),
         (4, 'Galo', 4), (4, 'dois', 4), (4, 'Bahia', 4), (4, 'secar', 4), (5, 'Gremio', 4), (5, 'basta', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Libertadores') - 3, 160, .8); s.ting(s.W(0, 'conta'), .25)
    s.thunk(s.W(1, 'Quatro') - 3, 170, .9); s.thunk(s.W(1, 'setima') - 3, 180, 1.0); s.apito(s.W(1, 'nove') - 4)
    s.thunk(s.W(2, 'cinquenta') - 3, 180, 1.0); s.thunk(s.W(2, 'Botafogo') - 3, 150, .7); s.ting(s.W(2, 'dentro'), .35)
    s.thunk(s.W(3, 'empate') - 3, 170, .9); s.thunk(s.W(3, 'Galo') - 3, 150, .7)
    s.thunk(s.W(4, 'dois') - 3, 180, 1.0); s.thunk(s.W(4, 'Bahia') - 3, 150, .7); s.thunk(s.W(4, 'secar') - 3, 170, .9)
    s.thunk(s.W(5, 'Gremio') - 3, 160, .8); s.thunk(s.W(5, 'vira') - 3, 180, 1.0); s.ting(s.W(5, 'basta'), .3)
