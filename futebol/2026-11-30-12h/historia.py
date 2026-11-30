"""anima.futebol — 30/11/2026 12h — CONTA DA VAGA · EP. 5 — O Santos vai pra Libertadores? A conta do G-7 antes da 38ª.
Fontes (conferidas em 30/11/2026, ver fatos.txt): Lance!, Placar, Vavel, Correio Braziliense, TV Sim Brasil, Gazeta Esportiva,
Metrópoles, CartaCapital. G-7 pelo tetra do Palmeiras; Santos 3x2 Vitória (Neymar 2), 7º com 53; Vasco 2x0 Atlético-MG,
Galo 8º com 52; Santos x Botafogo na Vila qua 2/12; G-8 se o Grêmio cair.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Santos vai pra Libertadores? Olha a conta.",
    "Com o tetra do Palmeiras, o Brasileirão agora dá... sete vagas.",
    "No domingo, Neymar fez dois, e o Santos venceu o Vitória... três a dois.",
    "E o Vasco bateu o Galo, que caiu pra oitavo... com cinquenta e dois.",
    "O Santos é sétimo, com cinquenta e três. Vencendo o Botafogo... está dentro.",
    "E se o Grêmio cair... abre a oitava vaga.",
]
CAPTXT = [
    "O Santos vai pra Libertadores?|Olha a conta.",
    "Com o tetra do Palmeiras, o|Brasileirão agora dá... 7 vagas.",
    "No domingo, Neymar fez 2, e o|Santos venceu o Vitória... 3 a 2.",
    "E o Vasco bateu o Galo, que caiu|pra 8º... com 52.",
    "O Santos é 7º, com 53. Vencendo|o Botafogo... está dentro.",
    "E se o Grêmio cair...|abre a 8ª vaga.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "SANTOS NA LIBERTA?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [2, 4]
CHECK = [(0, 'Santos', 4), (0, 'Libertadores', 4), (0, 'conta', 4), (1, 'tetra', 4), (1, 'Palmeiras', 4), (1, 'sete', 4),
         (2, 'Neymar', 4), (2, 'dois', 4), (2, 'Vitoria', 4), (2, 'tres', 4), (3, 'Vasco', 4), (3, 'Galo', 4), (3, 'oitavo', 4),
         (3, 'dois', 4), (4, 'setimo', 4), (4, 'tres', 4), (4, 'Botafogo', 4), (4, 'dentro', 4), (5, 'Gremio', 4), (5, 'oitava', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Libertadores') - 3, 160, .8); s.ting(s.W(0, 'conta'), .25)
    s.thunk(s.W(1, 'tetra') - 3, 150, .7); s.thunk(s.W(1, 'sete') - 3, 180, 1.0); s.ting(s.W(1, 'sete'), .25)
    ne = s.W(2, 'Neymar') - 3
    s.chute(ne); s.rede(ne + 8); s.rugido(ne + 9, 1.3, .45)
    s.apito(s.W(2, 'venceu') - 4, longo=True); s.thunk(s.W(2, 'tres') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Vasco') - 3, 150, .7); s.thunk(s.W(3, 'oitavo') - 3, 170, .9); s.thunk(s.W(3, 'cinquenta') - 3, 180, 1.0)
    s.thunk(s.W(4, 'setimo') - 3, 160, .8); s.thunk(s.W(4, 'cinquenta') - 3, 180, 1.0)
    s.thunk(s.W(4, 'Botafogo') - 3, 150, .7); s.ting(s.W(4, 'dentro'), .35)
    s.thunk(s.W(5, 'Gremio') - 3, 160, .8); s.thunk(s.W(5, 'oitava') - 3, 180, 1.0)
