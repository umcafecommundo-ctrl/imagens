"""anima.futebol — 09/12/2026 10h — RAIO-X · EP. 15 (série só no registro interno, teste de 05/12 a 11/12).
Dia do jogo Toluca x Palmeiras, Copa Intercontinental (hoje 14h, Jassim Bin Hamad, Doha): lateral, ataque do Toluca, árbitro, caminho.
Fontes (ver fatos.txt): Gazeta Esportiva, SBT News, CNN Brasil, ESPN, A Crítica, Terra (08-09/12).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  HOJE 14H'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras passa pelo Toluca? É hoje, às duas da tarde, em Doha.",
    "Nas escalações prováveis, a lateral esquerda é de... Arthur.",
    "O Toluca ataca com Helinho, Alexis Vega... e um Paulinho.",
    "Detalhe: o Paulinho do Palmeiras está fora. O do Toluca, não.",
    "E quem apita é um italiano... Maurizio Mariani.",
    "Passando, vem o Sundowns no sábado... e o PSG na final.",
]
CAPTXT = [
    "O Palmeiras passa pelo Toluca?|É hoje, às 14h, em Doha.",
    "Nas escalações prováveis,|a lateral esquerda é de... Arthur.",
    "O Toluca ataca com Helinho,|Alexis Vega... e um Paulinho.",
    "Detalhe: o Paulinho do Palmeiras|está fora. O do Toluca, não.",
    "E quem apita é um italiano...|Maurizio Mariani.",
    "Passando, vem o Sundowns no sábado...|e o PSG na final.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PASSA DO TOLUCA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Toluca', 4), (0, 'duas', 4), (0, 'Doha', 4), (1, 'Arthur', 4), (2, 'Helinho', 4),
         (2, 'Vega', 4), (2, 'Paulinho', 4), (3, 'fora', 4), (4, 'italiano', 4), (4, 'Mariani', 4), (5, 'Sundowns', 4), (5, 'PSG', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'duas') - 3, 170, .9); s.thunk(s.W(0, 'Doha') - 3, 160, .8)
    s.thunk(s.W(1, 'esquerda') - 3, 150, .7); s.ting(s.W(1, 'Arthur'), .3); s.thunk(s.W(1, 'Arthur') - 3, 180, 1.0)
    s.thunk(s.W(2, 'Helinho') - 3, 160, .8); s.thunk(s.W(2, 'Vega') - 3, 160, .8); s.thunk(s.W(2, 'Paulinho') - 3, 180, 1.0)
    s.thunk(s.W(3, 'fora') - 3, 180, 1.0); s.thunk(s.W(3, 'Toluca') - 3, 160, .8)
    s.apito(s.W(4, 'apita') - 3); s.thunk(s.W(4, 'italiano') - 3, 160, .8); s.thunk(s.W(4, 'Mariani') - 3, 180, 1.0)
    s.thunk(s.W(5, 'Sundowns') - 3, 160, .8); s.thunk(s.W(5, 'PSG') - 3, 180, 1.0)
