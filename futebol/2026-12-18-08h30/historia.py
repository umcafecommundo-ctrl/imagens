"""anima.futebol — 18/12/2026 08h30 — BASTIDORES · EP. 36 (série só no registro interno; sem rótulo na tela).
Santos conhece o caminho na pré-Libertadores 2027: Everton (Chile) na 2ª fase, depois América de Cali ou Coquimbo.
Fontes (ver fatos.txt): Terra, CBN Santos, VTV News, A Tribuna (17/12/2026).
Sem escudos/logos: times por plaquinhas e cores; jogadores e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'LIBERTADORES 2027  ·  PRÉ'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Santos está na Libertadores... mas ainda não está nos grupos.",
    "O sorteio da Conmebol, no Paraguai, deu o rival: o Everton... do Chile.",
    "A ida é fora, em fevereiro. E a volta, uma semana depois... em casa.",
    "Se passar, pega América de Cali ou Coquimbo... em março.",
    "Cair nessa terceira fase manda o Santos... pra Sul-Americana.",
    "São dois mata-matas, quatro jogos. A última vez nos grupos foi em... dois mil e vinte e um.",
]
CAPTXT = [
    "O Santos está na Libertadores...|mas ainda não está nos grupos.",
    "O sorteio da Conmebol, no Paraguai, deu o rival:|o Everton... do Chile.",
    "A ida é fora, em fevereiro. E a volta,|uma semana depois... em casa.",
    "Se passar, pega América de Cali|ou Coquimbo... em março.",
    "Cair nessa terceira fase manda o Santos...|pra Sul-Americana.",
    "São 2 mata-matas, 4 jogos. A última vez|nos grupos foi em... 2021.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "CHEGA NOS GRUPOS?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Santos', 4), (0, 'grupos', 4), (1, 'sorteio', 4), (1, 'Everton', 4), (1, 'Chile', 4), (2, 'fevereiro', 4), (2, 'casa', 4),
         (3, 'Cali', 4), (3, 'Coquimbo', 4), (3, 'marco', 4), (4, 'terceira', 4), (4, 'Sul-Americana', 4), (5, 'mata', 4), (5, 'quatro', 4), (5, 'vinte', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'Libertadores') - 3, 170, .9); s.thunk(s.W(0, 'grupos') - 3, 190, 1.0)
    s.thunk(s.W(1, 'sorteio') - 3, 160, .8); s.thunk(s.W(1, 'Everton') - 3, 180, 1.0); s.thunk(s.W(1, 'Chile') - 3, 170, .9)
    s.apito(s.W(2, 'ida') - 3); s.thunk(s.W(2, 'fevereiro') - 3, 170, .9); s.thunk(s.W(2, 'casa') - 3, 190, 1.0)
    s.thunk(s.W(3, 'Cali') - 3, 170, .9); s.thunk(s.W(3, 'Coquimbo') - 3, 170, .9); s.thunk(s.W(3, 'marco') - 3, 180, 1.0)
    s.thunk(s.W(4, 'terceira') - 3, 160, .8); s.thunk(s.W(4, 'Sul-Americana') - 3, 190, 1.0)
    s.thunk(s.W(5, 'dois') - 3, 170, .9); s.thunk(s.W(5, 'quatro') - 3, 170, .9); s.thunk(s.W(5, 'vinte') - 3, 190, 1.0); s.ting(s.W(5, 'vinte') - 2, .3)
