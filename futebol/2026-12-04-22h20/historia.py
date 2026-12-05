"""anima.futebol — 04/12/2026 22h20 — FIM DE JOGO · EP. 10 — Palmeiras 2x2 Atlético-MG, Galo campeão nos pênaltis,
final da Copa do Brasil Sub-20 (jogo único, Arena Barueri).
Fontes (ver fatos.txt): Lance! (04/12/2026 22h19), O Curioso do Futebol (04/12/2026), CBF, Palmeiras e Atlético (prévias).
Mathias abre; Heittor empata aos 34; João Gabriel vira de longe aos 10 do 2º tempo; Índio empata nos acréscimos;
Pedro Cobra defende o pênalti de Coutinho; Cauã Soares dá o título; 2º título do Galo (o 1º em 2017).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL SUB-20  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Galo é campeão da Copa do Brasil Sub-20! Foi justo?",
    "Em Barueri, Mathias abre o placar. Heittor empata pro Palmeiras.",
    "No segundo tempo, João Gabriel chuta de longe... Palmeiras, dois a um.",
    "Nos acréscimos, Índio empata... dois a dois. Pênaltis!",
    "Pedro Cobra defende o pênalti de Coutinho. E Cauã Soares dá o título.",
    "É o segundo título do Galo... bicampeão!",
]
CAPTXT = [
    "O Galo é campeão da Copa do Brasil|Sub-20! Foi justo?",
    "Em Barueri, Mathias abre o placar.|Heittor empata pro Palmeiras.",
    "No 2º tempo, João Gabriel chuta|de longe... Palmeiras, 2 a 1.",
    "Nos acréscimos, Índio empata...|2 a 2. Pênaltis!",
    "Pedro Cobra defende o pênalti de Coutinho.|E Cauã Soares dá o título.",
    "É o 2º título do Galo...|bicampeão!",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [2, 3]
CHECK = [(0, 'Galo', 4), (0, 'campeao', 4), (0, 'justo', 4), (1, 'Barueri', 4), (1, 'Mathias', 4), (1, 'Heittor', 4),
         (2, 'Joao', 4), (2, 'longe', 4), (2, 'dois', 4), (3, 'acrescimos', 4), (3, 'Indio', 4), (3, 'Penaltis', 4),
         (4, 'Cobra', 4), (4, 'Coutinho', 4), (4, 'Caua', 4), (5, 'segundo', 4), (5, 'bicampeao', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'campeao') - 3, 180, 1.0); s.ting(s.W(0, 'justo'), .3)
    s.apito(s.W(1, 'Barueri') - 2); s.thunk(s.W(1, 'Mathias') - 3, 160, .8); s.thunk(s.W(1, 'Heittor') - 3, 160, .8)
    s.chute(s.W(2, 'chuta') - 3); s.rede(s.W(2, 'longe') - 2); s.rugido(s.W(2, 'longe'), 1.2, .45); s.thunk(s.W(2, 'dois') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Indio') - 3, 170, .9); s.thunk(s.W(3, 'dois') - 3, 180, 1.0); s.apito(s.W(3, 'Penaltis') - 2, longo=True)
    s.chute(s.W(4, 'defende') - 4); s.thunk(s.W(4, 'defende') - 1, 170, .9); s.rugido(s.W(4, 'titulo'), 1.4, .45)
    s.thunk(s.W(5, 'segundo') - 3, 170, .9); s.ting(s.W(5, 'bicampeao'), .3)
