"""anima.futebol — 08/12/2026 12h — RAIO-X · EP. 14 (série só no registro interno, teste de 05/12 a 11/12).
Véspera de Toluca x Palmeiras, Copa Intercontinental (qua 9/12 14h, Jassim Bin Hamad, Doha): chegada, 1 treino, dúvida Piquerez, caminho.
Fontes (ver fatos.txt): Gazeta Esportiva (08/12), Lance! (08/12), Portal do Palestra (08/12), Correio (08/12), Diário Palmeirense (29/11).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  ESTREIA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras passa pelo Toluca? A estreia é amanhã, às duas da tarde.",
    "O time chegou a Doha de madrugada, depois de... treze horas de voo.",
    "E antes do jogo, só dá tempo de fazer... um treino.",
    "A dúvida de Abel é Piquerez. Se ele não for, entra Arthur.",
    "Passando, pega o Sundowns no sábado... e o PSG na final, dia dezesseis.",
]
CAPTXT = [
    "O Palmeiras passa pelo Toluca?|A estreia é amanhã, às 14h.",
    "O time chegou a Doha de madrugada,|depois de... 13 horas de voo.",
    "E antes do jogo, só dá tempo|de fazer... 1 treino.",
    "A dúvida de Abel é Piquerez.|Se ele não for, entra Arthur.",
    "Passando, pega o Sundowns no sábado...|e o PSG na final, dia 16.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PASSA DO TOLUCA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Toluca', 4), (0, 'duas', 4), (1, 'Doha', 4), (1, 'treze', 4), (2, 'treino', 4),
         (3, 'Piquerez', 4), (3, 'Arthur', 4), (4, 'Sundowns', 4), (4, 'PSG', 4), (4, 'dezesseis', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'duas') - 3, 170, .9)
    s.thunk(s.W(1, 'Doha') - 3, 160, .8); s.thunk(s.W(1, 'treze') - 3, 180, 1.0)
    s.apito(s.W(2, 'jogo') - 3); s.thunk(s.W(2, 'treino') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Piquerez') - 3, 160, .8); s.ting(s.W(3, 'Arthur'), .3); s.thunk(s.W(3, 'Arthur') - 3, 170, .9)
    s.thunk(s.W(4, 'Sundowns') - 3, 160, .8); s.thunk(s.W(4, 'PSG') - 3, 180, 1.0); s.thunk(s.W(4, 'dezesseis') - 3, 170, .9)
