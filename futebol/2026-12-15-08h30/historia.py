"""anima.futebol — 15/12/2026 08h30 — BASTIDORES · EP. 34 (série só no registro interno; sem rótulo na tela).
Cuca renova com o Santos até dezembro de 2027.
Fontes (ver fatos.txt): ESPN, Terra, Bolavip, Mix Vale (14/12/2026); ABCdoABC e Tribuna de Jundiaí (29/04/2026); Gazeta Esportiva (03/12).
Sem escudos/logos: times por plaquinhas e cores; o técnico é boneco genérico com placa."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'SANTOS  ·  TEMPORADA 2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Cuca renovou com o Santos até o fim de... dois mil e vinte e sete.",
    "E olha que ele pensou em parar, pra ficar perto da família.",
    "O começo foi duro: nos dez primeiros jogos, só... duas vitórias.",
    "Mas o Santos terminou o Brasileirão em sétimo, e voltou pra Libertadores.",
    "E se o Cuca saísse? O favorito da diretoria era... o Renato Gaúcho.",
]
CAPTXT = [
    "O Cuca renovou com o Santos|até o fim de... 2027.",
    "E olha que ele pensou em parar,|pra ficar perto da família.",
    "O começo foi duro: nos 10 primeiros|jogos, só... 2 vitórias.",
    "Mas o Santos terminou o Brasileirão|em 7º, e voltou pra Libertadores.",
    "E se o Cuca saísse? O favorito da diretoria|era... o Renato Gaúcho.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ACERTOU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Cuca', 4), (0, 'sete', 4), (1, 'familia', 4), (2, 'vitorias', 4), (3, 'Libertadores', 4), (4, 'Renato', 4)]


def SFX(s):
    s.thunk(s.W(0, 'dois') - 3, 180, 1.0)
    s.thunk(s.W(1, 'parar') - 3, 160, .9); s.ting(s.W(1, 'familia') - 2, .3)
    s.apito(s.W(2, 'comeco') - 3); s.thunk(s.W(2, 'dez') - 3, 160, .8); s.thunk(s.W(2, 'duas') - 3, 180, 1.0)
    s.thunk(s.W(3, 'setimo') - 3, 170, .9); s.thunk(s.W(3, 'Libertadores') - 3, 180, 1.0); s.rugido(s.W(3, 'Libertadores') - 1)
    s.thunk(s.W(4, 'saisse') - 3, 160, .8); s.thunk(s.W(4, 'Renato') - 3, 180, 1.0)
