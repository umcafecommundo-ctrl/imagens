"""anima.futebol — 06/12/2026 21h — ESQUETE Bira x Duda depois da final (BASTIDORES · EP. 19 só no registro interno; teste sem rótulo).
Grêmio 1x2 Palmeiras, final única da Copa do Brasil no Mané Garrincha: Flaco López de pênalti, Arias, Wallace desconta de cabeça; Palmeiras penta;
Grêmio também tem 5 títulos. Fontes (ver fatos.txt): Gazeta Esportiva, SpaceMoney, Metrópoles, Terra, Mix Vale, Folha Vitória, NN1, Jornal de Brasília.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: BIRA_V, 1: DUDA_V, 2: BIRA_V, 3: DUDA_V, 4: BIRA_V}
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Duda, cadê o sexto título? Ficou em Brasília?",
    "Foi só dois a um, Bira! O Wallace ainda descontou de cabeça.",
    "Flaco López de pênalti, Arias no primeiro tempo... e é penta!",
    "Penta? O Grêmio também tem cinco. Só empatou com a gente!",
    "Empatou na conta... mas a taça é nossa. Foi justo, Duda?",
]
CAPTXT = [
    "Ô Duda, cadê o 6º título?|Ficou em Brasília?",
    "Foi só 2 a 1, Bira! O Wallace|ainda descontou de cabeça.",
    "Flaco López de pênalti, Arias|no 1º tempo... e é penta!",
    "Penta? O Grêmio também tem 5.|Só empatou com a gente!",
    "Empatou na conta... mas a taça|é nossa. Foi justo, Duda?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [2]
CHECK = [(0, 'sexto', 4), (0, 'Brasilia', 4), (1, 'dois', 4), (1, 'Wallace', 4), (1, 'cabeca', 4), (2, 'Flaco', 4), (2, 'penalti', 4),
         (2, 'Arias', 4), (2, 'penta', 4), (3, 'cinco', 4), (3, 'empatou', 4), (4, 'conta', 4), (4, 'taca', 4), (4, 'justo', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'sexto') - 3, 180, 1.0); s.ting(s.W(0, 'Brasilia'), .3)
    s.thunk(s.W(1, 'dois') - 3, 170, .9); s.thunk(s.W(1, 'Wallace') - 3, 150, .7); s.rede(s.W(1, 'cabeca') - 2)
    s.chute(s.W(2, 'penalti') - 5); s.rede(s.W(2, 'penalti') + 6); s.thunk(s.W(2, 'Arias') - 3, 160, .8)
    s.rugido(s.W(2, 'penta') - 2); s.apito(s.W(2, 'penta') + 6, longo=True)
    s.thunk(s.W(3, 'cinco') - 3, 180, 1.0); s.thunk(s.W(3, 'empatou') - 3, 150, .7)
    s.thunk(s.W(4, 'conta') - 3, 150, .7); s.thunk(s.W(4, 'taca') - 3, 180, 1.0); s.ting(s.W(4, 'justo'), .35)
