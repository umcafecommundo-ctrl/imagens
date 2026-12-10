"""anima.futebol — 10/12/2026 08h30 — BASTIDORES · EP. 24 (série só no registro interno, teste de 05/12 a 11/12).
Jardine não vem: encerra conversas com o Flamengo e escolhe o Orlando City (MLS); Orlando 3 anos x Flamengo 1 ano; recusou Tigres e Toluca;
Flamengo campeão segue sem técnico; Rui Borges (ex-Sporting) no radar.
Fontes (ver fatos.txt): CNN Brasil/Itatiaia (09/12), ESPN (09/12), Terra/Estadão (09/12), Diário do Rio (09/12), Torcida Flamengo (09/12), Terra/Jogada10 (09/12).
Sem escudos/logos: times por plaquinhas e cores; o técnico é um boneco genérico."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  NOVO TÉCNICO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Jardine trocou o Flamengo pelos Estados Unidos?",
    "Trocou. Encerrou a conversa e escolheu o Orlando City, da MLS.",
    "O Flamengo oferecia só um ano de contrato. O Orlando deu... três.",
    "E ele ainda recusou Tigres e Toluca, do México.",
    "O campeão brasileiro segue sem técnico. Rui Borges, ex-Sporting, está no radar.",
]
CAPTXT = [
    "Jardine trocou o Flamengo|pelos Estados Unidos?",
    "Trocou. Encerrou a conversa e|escolheu o Orlando City, da MLS.",
    "O Flamengo oferecia só 1 ano de contrato.|O Orlando deu... 3.",
    "E ele ainda recusou|Tigres e Toluca, do México.",
    "O campeão brasileiro segue sem técnico.|Rui Borges, ex-Sporting, está no radar.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "JARDINE ERROU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Jardine', 4), (0, 'Flamengo', 4), (1, 'Orlando', 4), (1, 'MLS', 4), (2, 'um', 4), (2, 'tres', 4),
         (3, 'Tigres', 4), (3, 'Toluca', 4), (4, 'tecnico', 4), (4, 'Borges', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Flamengo') - 3, 170, .9); s.thunk(s.W(0, 'Unidos') - 3, 160, .8)
    s.thunk(s.W(1, 'Trocou') - 3, 180, 1.0); s.ting(s.W(1, 'Trocou'), .3); s.thunk(s.W(1, 'Orlando') - 3, 170, .9)
    s.thunk(s.W(2, 'um') - 3, 170, .9); s.thunk(s.W(2, 'tres') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Tigres') - 3, 160, .8); s.thunk(s.W(3, 'Toluca') - 3, 160, .8)
    s.apito(s.W(4, 'tecnico') - 3); s.thunk(s.W(4, 'Borges') - 3, 170, .9)
