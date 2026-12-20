"""anima.futebol — 20/12/2026 17h55 — FIM DE JOGO · EP. 21 (série só no registro interno; sem rótulo na tela).
Final do Paulistão Feminino, volta: Ferroviária 1x3 Palmeiras, Arena Fonte Luminosa (Araraquara).
Fontes (ver fatos.txt): Gazeta Esportiva, O Curioso do Futebol, Terra, Imprensa 24h, Lance!, TVT, Portal do Palestra.
Sem escudos/logos: times por plaquinhas e cores; jogadoras são bonecas genéricas."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PAULISTÃO FEMININO  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras saiu perdendo na casa da Ferroviária... e virou pra ser tri seguido.",
    "Nat Vendito abriu o placar pra Ferroviária, aos vinte e três minutos.",
    "Brena, que tinha feito gol contra na ida, empatou ainda no primeiro tempo.",
    "No segundo tempo, Glaucia virou de cabeça.",
    "A Ferroviária teve uma expulsa, e Benítez fechou no contra-ataque... três a um.",
    "Palmeiras tricampeão seguido... e quinto título paulista.",
]
CAPTXT = [
    "O Palmeiras saiu perdendo na casa da Ferroviária...|e virou pra ser tri seguido.",
    "Nat Vendito abriu o placar pra Ferroviária,|aos 23 minutos.",
    "Brena, que tinha feito gol contra na ida,|empatou ainda no 1º tempo.",
    "No 2º tempo, Glaucia virou de cabeça.",
    "A Ferroviária teve uma expulsa, e Benítez|fechou no contra-ataque... 3 a 1.",
    "Palmeiras tricampeão seguido...|e 5º título paulista.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VEM O TETRA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'perdendo', 4), (0, 'Ferroviaria', 4), (0, 'virou', 4), (0, 'tri', 4), (1, 'Vendito', 4), (1, 'tres', 4),
         (2, 'Brena', 4), (2, 'contra', 4), (2, 'empatou', 4), (3, 'Glaucia', 4), (3, 'cabeca', 4),
         (4, 'expulsa', 4), (4, 'Benitez', 4), (4, 'tres', 4), (5, 'tricampeao', 4), (5, 'quinto', 4)]


def SFX(s):
    s.thunk(s.W(0, 'perdendo') - 3, 170, .9); s.thunk(s.W(0, 'tri') - 3, 190, 1.0)
    s.apito(s.W(1, 'Vendito') - 6); s.chute(s.W(1, 'abriu') - 3); s.rede(s.W(1, 'placar')); s.thunk(s.W(1, 'tres') - 3, 170, .9)
    s.thunk(s.W(2, 'contra') - 3, 160, .8); s.chute(s.W(2, 'empatou') - 6); s.rede(s.W(2, 'empatou')); s.rugido(s.W(2, 'empatou') + 2)
    s.thunk(s.W(3, 'Glaucia') - 3, 170, .9); s.rede(s.W(3, 'cabeca')); s.rugido(s.W(3, 'cabeca') + 2)
    s.thunk(s.W(4, 'expulsa') - 3, 170, .9); s.chute(s.W(4, 'fechou') - 3); s.rede(s.W(4, 'fechou') + 6); s.thunk(s.W(4, 'tres') - 3, 190, 1.0)
    s.apito(s.W(5, 'Palmeiras') - 3, longo=True); s.thunk(s.W(5, 'tricampeao') - 3, 190, 1.0); s.thunk(s.W(5, 'quinto') - 3, 190, 1.0)
    s.ting(s.W(5, 'quinto') - 1, .3)
