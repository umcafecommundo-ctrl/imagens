"""anima.futebol — 14/12/2026 08h30 — BASTIDORES · EP. 33 (série só no registro interno; sem rótulo na tela).
Palmeiras de férias depois do Intercontinental: reapresentação 6/1, Abel com férias estendidas, estreia no Paulistão com time
alternativo e Supercopa x Flamengo em 24/1.
Fontes (ver fatos.txt): Palmeiras Todo Dia, Futebol Interior, TMC (13/12/2026); Revista Oeste, Correio da Manhã, A Crítica (Supercopa).
Sem escudos/logos: times por plaquinhas e cores; o técnico é boneco genérico com placa."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PALMEIRAS  ·  TEMPORADA 2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras só volta a treinar daqui a... vinte e três dias.",
    "O elenco se reapresenta na Academia no dia seis de janeiro.",
    "O Abel ganhou férias mais longas, e a volta dele ainda não tem data.",
    "No Paulistão, a estreia deve ser contra o Capivariano, fora, com time alternativo.",
    "Porque no dia vinte e quatro de janeiro já tem Supercopa... contra o Flamengo.",
]
CAPTXT = [
    "O Palmeiras só volta a treinar|daqui a... 23 dias.",
    "O elenco se reapresenta na Academia|no dia 6 de janeiro.",
    "O Abel ganhou férias mais longas, e a volta|dele ainda não tem data.",
    "No Paulistão, a estreia deve ser contra o|Capivariano, fora, com time alternativo.",
    "Porque no dia 24 de janeiro já tem|Supercopa... contra o Flamengo.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TIME B NO PAULISTA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'tres', 4), (1, 'seis', 4), (2, 'Abel', 4), (3, 'Capivariano', 4), (4, 'Flamengo', 4)]


def SFX(s):
    s.thunk(s.W(0, 'tres') - 3, 180, 1.0)
    s.apito(s.W(1, 'elenco') - 3); s.thunk(s.W(1, 'seis') - 3, 170, .9)
    s.thunk(s.W(2, 'ferias') - 3, 160, .8); s.thunk(s.W(2, 'data') - 3, 160, .8)
    s.thunk(s.W(3, 'Capivariano') - 3, 170, .9); s.ting(s.W(3, 'alternativo') - 2, .3)
    s.thunk(s.W(4, 'quatro') - 3, 170, .9); s.thunk(s.W(4, 'Flamengo') - 3, 180, 1.0)
