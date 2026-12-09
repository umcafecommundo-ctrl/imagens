"""anima.futebol — 09/12/2026 16h25 — FIM DE JOGO · EP. 16 (série só no registro interno, teste de 05/12 a 11/12).
Copa Intercontinental FIFA, Palmeiras 2x1 Toluca, Estádio Jassim Bin Hamad, Doha (jogo único): Palmeiras avança.
Fontes (ver fatos.txt): Gazeta Esportiva, Tribuna de Jundiaí, 365Scores, SDP Noticias, Metrópoles, Lance!, Terra.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  DÉRBI DAS AMÉRICAS'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras passou! Dois a um no Toluca, em Doha.",
    "Flaco López abriu o placar no primeiro tempo, com passe de Gustavo Gómez.",
    "Logo depois, Nicolás Castro empatou para o Toluca.",
    "No fim, Andreas Pereira lançou... e Ramón Sosa fez o gol da vitória.",
    "Agora é o Mamelodi Sundowns, no sábado. Quem passar pega o PSG.",
]
CAPTXT = [
    "O Palmeiras passou!|2 a 1 no Toluca, em Doha.",
    "Flaco López abriu o placar no 1º tempo,|com passe de Gustavo Gómez.",
    "Logo depois, Nicolás Castro|empatou para o Toluca.",
    "No fim, Andreas Pereira lançou...|e Ramón Sosa fez o gol da vitória.",
    "Agora é o Mamelodi Sundowns, no sábado.|Quem passar pega o PSG.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "GANHA DO PSG?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Toluca', 4), (1, 'Flaco', 4), (1, 'Gomez', 4), (2, 'Castro', 4),
         (3, 'Andreas', 4), (3, 'Sosa', 4), (4, 'Sundowns', 4), (4, 'PSG', 4)]


def SFX(s):
    s.apito(2, longo=True); s.thunk(s.W(0, 'passou') - 3, 170, .9); s.thunk(s.W(0, 'Toluca') - 3, 180, 1.0)
    s.chute(s.W(1, 'Flaco') + 1); s.rede(s.W(1, 'Flaco') + 11); s.rugido(s.W(1, 'Flaco') + 13)
    s.thunk(s.W(1, 'Gomez') - 3, 160, .8)
    s.chute(s.W(2, 'Castro') + 1); s.rede(s.W(2, 'empatou') + 2); s.thunk(s.W(2, 'empatou') - 3, 170, .9)
    s.thunk(s.W(3, 'Andreas') - 3, 160, .8); s.thunk(s.W(3, 'Sosa') - 3, 180, 1.0); s.ting(s.W(3, 'vitoria'), .3)
    s.thunk(s.W(4, 'Sundowns') - 3, 170, .9); s.thunk(s.W(4, 'PSG') - 3, 180, 1.0)
