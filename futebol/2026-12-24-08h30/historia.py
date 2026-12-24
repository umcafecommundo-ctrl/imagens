"""anima.futebol — 24/12/2026 08h30 — BASTIDORES · EP. 40 (série só no registro interno; sem rótulo na tela).
Botafogo, rebaixado, anuncia o uruguaio Paulo Pezzolano como técnico para 2027 (anúncio oficial em 23/12/2026).
Fontes (ver fatos.txt): Gazeta Esportiva, Super Rádio Tupi, Goal Brasil, CartaCapital/Esporte News Mundo (23/12/2026).
Sem escudos/logos: times por plaquinhas e cores; técnico e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BOTAFOGO  ·  2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Botafogo rebaixado já tem técnico... Paulo Pezzolano.",
    "Uruguaio, quarenta e três anos, ele chega no lugar do Tite.",
    "A especialidade é acesso: subiu o Cruzeiro... em dois mil e vinte e dois.",
    "Na Espanha, levou o Valladolid... para a primeira divisão.",
    "Contrato até o fim de dois mil e vinte e sete... e renova sozinho se subir.",
]
CAPTXT = [
    "O Botafogo rebaixado já tem técnico...|Paulo Pezzolano.",
    "Uruguaio, 43 anos,|ele chega no lugar do Tite.",
    "A especialidade é acesso:|subiu o Cruzeiro... em 2022.",
    "Na Espanha, levou o Valladolid...|para a primeira divisão.",
    "Contrato até o fim de 2027...|e renova sozinho se subir.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VAI SUBIR?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Botafogo', 4), (0, 'rebaixado', 4), (0, 'Pezzolano', 4), (1, 'Uruguaio', 4), (1, 'quarenta', 4), (1, 'Tite', 4),
         (2, 'acesso', 4), (2, 'Cruzeiro', 4), (2, 'dois', 4), (3, 'Espanha', 4), (3, 'Valladolid', 4), (3, 'primeira', 4),
         (4, 'Contrato', 4), (4, 'vinte', 4), (4, 'renova', 4), (4, 'subir', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'rebaixado') - 3, 170, .9); s.thunk(s.W(0, 'Pezzolano') - 3, 190, 1.0)
    s.thunk(s.W(1, 'quarenta') - 3, 170, .9); s.thunk(s.W(1, 'Tite') - 3, 190, 1.0)
    s.thunk(s.W(2, 'acesso') - 3, 160, .8); s.apito(s.W(2, 'Cruzeiro') - 3, longo=True); s.rugido(s.W(2, 'dois') + 2)
    s.thunk(s.W(3, 'Valladolid') - 3, 180, 1.0); s.thunk(s.W(3, 'primeira') - 3, 190, 1.0)
    s.thunk(s.W(4, 'vinte') - 3, 180, 1.0); s.ting(s.W(4, 'renova') - 2, .3)
