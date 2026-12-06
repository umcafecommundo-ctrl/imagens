"""anima.futebol — 06/12/2026 18h25 — FIM DE JOGO · EP. 13 (série só no registro interno, teste de 05/12 a 11/12).
Final da Copa do Brasil, Grêmio 1x2 Palmeiras, Mané Garrincha (jogo único): Palmeiras campeão, 5º título.
Fontes (ver fatos.txt): Terra (minuto a minuto), SpaceMoney, Metrópoles, Mix Vale.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos; taça genérica."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras é campeão! Dois a um no Grêmio, em Brasília.",
    "Flaco López abriu o placar no primeiro tempo... de pênalti.",
    "Arias fez o segundo, com passe de Ramón Sosa.",
    "No segundo tempo, Wallace descontou de cabeça para o Grêmio.",
    "Mas não deu. É o quinto título do Palmeiras... um a menos que o Cruzeiro.",
]
CAPTXT = [
    "O Palmeiras é campeão!|2 a 1 no Grêmio, em Brasília.",
    "Flaco López abriu o placar|no 1º tempo... de pênalti.",
    "Arias fez o segundo,|com passe de Ramón Sosa.",
    "No 2º tempo, Wallace descontou|de cabeça para o Grêmio.",
    "Mas não deu. É o 5º título do Palmeiras...|um a menos que o Cruzeiro.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI MERECIDO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'campeao', 4), (0, 'Gremio', 4), (1, 'Flaco', 4), (1, 'penalti', 4),
         (2, 'Arias', 4), (2, 'Sosa', 4), (3, 'Wallace', 4), (3, 'cabeca', 4), (4, 'quinto', 4), (4, 'Cruzeiro', 4)]


def SFX(s):
    s.apito(2, longo=True); s.thunk(s.W(0, 'campeao') - 3, 170, .9); s.thunk(s.W(0, 'Gremio') - 3, 180, 1.0)
    s.chute(s.W(1, 'Flaco') + 1); s.rede(s.W(1, 'Flaco') + 11); s.rugido(s.W(1, 'Flaco') + 13)
    s.thunk(s.W(1, 'penalti') - 3, 170, .9)
    s.thunk(s.W(2, 'Arias') - 3, 170, .9); s.thunk(s.W(2, 'Sosa') - 3, 160, .8)
    s.thunk(s.W(3, 'Wallace') - 3, 170, .9); s.thunk(s.W(3, 'cabeca') - 3, 160, .8)
    s.thunk(s.W(4, 'quinto') - 3, 180, 1.0); s.ting(s.W(4, 'quinto'), .3); s.thunk(s.W(4, 'Cruzeiro') - 3, 160, .8)
