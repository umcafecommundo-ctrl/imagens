"""anima.futebol — 10/12/2026 13h — BASTIDORES · EP. 25 (série só no registro interno, teste de 05/12 a 11/12).
Quanto vale o Palmeiras no Catar: US$ 2 milhões garantidos por passar do Toluca; título vale US$ 5 milhões (não cumulativo);
Mamelodi Sundowns, campeão da África, bateu o Al Ahli 2x1; semi sábado 12/12 14h em Doha; quem passar pega o PSG.
Fontes (ver fatos.txt): Terra/Jogada10, Mixvale, Super Rádio Tupi, CNN Brasil, CAF, Flashscore, Portal do Palestra, Metrópoles (09-10/12).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  SEMIFINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Quanto vale o jogo do Palmeiras no sábado?",
    "Só por passar do Toluca, o Palmeiras já garantiu... dois milhões de dólares.",
    "Se for campeão, o prêmio sobe para... cinco milhões.",
    "Mas no caminho tem o Mamelodi Sundowns, campeão da África.",
    "Eles bateram o Al Ahli, da Arábia Saudita, por dois a um.",
    "É sábado, às duas da tarde, em Doha. Quem passar pega o PSG.",
]
CAPTXT = [
    "Quanto vale o jogo|do Palmeiras no sábado?",
    "Só por passar do Toluca, o Palmeiras|já garantiu... US$ 2 milhões.",
    "Se for campeão, o prêmio|sobe para... US$ 5 milhões.",
    "Mas no caminho tem o Mamelodi|Sundowns, campeão da África.",
    "Eles bateram o Al Ahli,|da Arábia Saudita, por 2 a 1.",
    "É sábado, às 14h, em Doha.|Quem passar pega o PSG.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PALMEIRAS PASSA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'vale', 4), (0, 'Palmeiras', 4), (1, 'Toluca', 4), (1, 'dois', 4), (1, 'dolares', 4), (2, 'campeao', 4), (2, 'cinco', 4),
         (3, 'Sundowns', 4), (3, 'Africa', 4), (4, 'Ahli', 4), (4, 'dois', 4), (5, 'duas', 4), (5, 'Doha', 4), (5, 'PSG', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'sabado') - 3, 160, .8)
    s.thunk(s.W(1, 'Toluca') - 3, 150, .7); s.thunk(s.W(1, 'dois') - 3, 180, 1.0); s.ting(s.W(1, 'dois'), .3)
    s.thunk(s.W(2, 'campeao') - 3, 160, .8); s.thunk(s.W(2, 'cinco') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Sundowns') - 3, 170, .9); s.thunk(s.W(3, 'Africa') - 3, 160, .8)
    s.chute(s.W(4, 'Ahli') - 3); s.rede(s.W(4, 'dois') - 2); s.thunk(s.W(4, 'dois') - 3, 180, 1.0)
    s.apito(s.W(5, 'sabado') - 3); s.thunk(s.W(5, 'Doha') - 3, 160, .8); s.thunk(s.W(5, 'PSG') - 3, 180, 1.0)
