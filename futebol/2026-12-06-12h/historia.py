"""anima.futebol — 06/12/2026 12h — RAIO-X · EP. 13 (série só no registro interno, teste de 05/12 a 11/12).
Dia da final da Copa do Brasil, Grêmio x Palmeiras, hoje 16h, Mané Garrincha (jogo único): escalações prováveis e árbitro.
Fontes (ver fatos.txt): Terra (06/12), Gazeta Esportiva (05/12), Zona Mista (05/12).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Grêmio para o Palmeiras hoje? A final é às quatro da tarde.",
    "No gol do Grêmio... Weverton, ex-goleiro do Palmeiras.",
    "Na frente, Renato deve ir de Pavón, Amuzu e Carlos Vinícius.",
    "Abel responde com Arias, Flaco López e Ramón Sosa.",
    "E quem apita a decisão... é Bruno Arleu de Araújo, do Rio.",
]
CAPTXT = [
    "O Grêmio para o Palmeiras hoje?|A final é às 16h.",
    "No gol do Grêmio...|Weverton, ex-goleiro do Palmeiras.",
    "Na frente, Renato deve ir de|Pavón, Amuzu e Carlos Vinícius.",
    "Abel responde com Arias,|Flaco López e Ramón Sosa.",
    "E quem apita a decisão...|é Bruno Arleu de Araújo, do Rio.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "GRÊMIO PARA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Gremio', 4), (0, 'Palmeiras', 4), (0, 'quatro', 4), (1, 'Weverton', 4), (1, 'Palmeiras', 4),
         (2, 'Pavon', 4), (2, 'Amuzu', 4), (2, 'Vinicius', 4), (3, 'Arias', 4), (3, 'Lopez', 4), (3, 'Sosa', 4),
         (4, 'apita', 4), (4, 'Bruno', 4), (4, 'Rio', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'quatro') - 3, 170, .9)
    s.apito(s.W(1, 'gol') - 3); s.thunk(s.W(1, 'Weverton') - 3, 180, 1.0); s.ting(s.W(1, 'Palmeiras'), .3)
    s.thunk(s.W(2, 'Pavon') - 3, 160, .8); s.thunk(s.W(2, 'Amuzu') - 3, 160, .8); s.thunk(s.W(2, 'Vinicius') - 3, 170, .9)
    s.thunk(s.W(3, 'Arias') - 3, 160, .8); s.thunk(s.W(3, 'Lopez') - 3, 160, .8); s.thunk(s.W(3, 'Sosa') - 3, 170, .9)
    s.apito(s.W(4, 'apita') - 3); s.thunk(s.W(4, 'Bruno') - 3, 180, 1.0); s.thunk(s.W(4, 'Rio') - 3, 150, .7)
