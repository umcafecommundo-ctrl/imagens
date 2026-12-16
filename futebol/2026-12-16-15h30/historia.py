"""anima.futebol — 16/12/2026 15h30 — FIM DE JOGO · EP. 18 (série só no registro interno; sem rótulo na tela).
Final do Intercontinental: PSG 2x0 Mamelodi Sundowns, Al Rayyan (Catar).
Fontes (ver fatos.txt): Gazeta Esportiva, Observador, 365Scores, FootMercato, Mix Vale, ESPN.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O time que eliminou o Palmeiras perdeu a final... dois a zero.",
    "O PSG só marcou no fim do primeiro tempo: Nuno Mendes cruzou... e Ferran Torres fez.",
    "O Sundowns quase empatou: Matuludi roubou a bola, bateu forte... e Safonov defendeu.",
    "No fim, Ndjantou chutou quase sem ângulo... e o goleiro herói contra o Palmeiras falhou.",
    "PSG campeão pelo segundo ano seguido. No ano passado, a vítima foi... o Flamengo.",
]
CAPTXT = [
    "O time que eliminou o Palmeiras|perdeu a final... 2 a 0.",
    "O PSG só marcou no fim do 1º tempo:|Nuno Mendes cruzou... e Ferran Torres fez.",
    "O Sundowns quase empatou: Matuludi roubou|a bola, bateu forte... e Safonov defendeu.",
    "No fim, Ndjantou chutou quase sem ângulo...|e o goleiro herói contra o Palmeiras falhou.",
    "PSG campeão pelo segundo ano seguido.|No ano passado, a vítima foi... o Flamengo.",
]
FALA_TIKTOK = "Comenta PSG ou Palmeiras."
CTA_TEXTO = "QUEM LEVA?"
CTA_PALAVRA = 'PSG ou PALMEIRAS'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'perdeu', 4), (0, 'dois', 4), (1, 'PSG', 4), (1, 'Mendes', 4), (1, 'Torres', 4), (1, 'fez', 6),
         (2, 'empatou', 4), (2, 'Matuludi', 4), (2, 'defendeu', 6), (3, 'Ndjantou', 4), (3, 'angulo', 4), (3, 'goleiro', 10), (3, 'falhou', 6),
         (4, 'campeao', 4), (4, 'seguido', 4), (4, 'Flamengo', 4)]


def SFX(s):
    s.apito(2, longo=True); s.thunk(s.W(0, 'perdeu') - 3, 170, .9); s.thunk(s.W(0, 'dois') - 3, 190, 1.0)
    s.thunk(s.W(1, 'primeiro') - 3, 150, .7); s.chute(s.W(1, 'cruzou') - 3); s.chute(s.W(1, 'fez') - 8)
    s.rede(s.W(1, 'fez')); s.rugido(s.W(1, 'fez') + 2)
    s.thunk(s.W(2, 'Matuludi') - 3, 170, .9); s.chute(s.W(2, 'forte') - 3); s.thunk(s.W(2, 'defendeu') - 3, 190, 1.0)
    s.thunk(s.W(3, 'Ndjantou') - 3, 170, .9); s.chute(s.W(3, 'angulo') - 3); s.rede(s.W(3, 'angulo') + 6)
    s.thunk(s.W(3, 'Palmeiras') - 3, 160, .8); s.thunk(s.W(3, 'falhou') - 3, 190, 1.0)
    s.thunk(s.W(4, 'campeao') - 3, 180, 1.0); s.thunk(s.W(4, 'segundo') - 3, 160, .8)
    s.thunk(s.W(4, 'Flamengo') - 3, 190, 1.0); s.ting(s.W(4, 'Flamengo') - 1, .3)
