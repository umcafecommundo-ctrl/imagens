"""anima.futebol — 22/12/2026 08h30 — BASTIDORES · EP. 39 (série só no registro interno; sem rótulo na tela).
Neymar renova com o Santos até 31/12/2027 (anúncio oficial na noite de 21/12).
Fontes (ver fatos.txt): ESPN, Lance!, CNN Brasil/Itatiaia, Terra/Estadão, BNews (21/12/2026); brasileirao.com.br (22/12).
Sem escudos/logos: times por plaquinhas e cores; jogadores e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'SANTOS  ·  2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Neymar renovou com o Santos... até o fim de dois mil e vinte e sete.",
    "O anúncio saiu na segunda à noite: o Príncipe da Vila segue em casa.",
    "Pelo Santos, são cento e sessenta e dois gols... nono maior artilheiro da história.",
    "Só neste ano, participou de vinte e dois gols... em trinta e três jogos.",
    "E em dois mil e vinte e sete tem Libertadores... contra o Everton, do Chile.",
]
CAPTXT = [
    "Neymar renovou com o Santos...|até o fim de 2027.",
    "O anúncio saiu na segunda à noite:|o Príncipe da Vila segue em casa.",
    "Pelo Santos, são 162 gols...|9º maior artilheiro da história.",
    "Só neste ano, participou de 22 gols...|em 33 jogos.",
    "E em 2027 tem Libertadores...|contra o Everton, do Chile.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VALEU RENOVAR?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Neymar', 4), (0, 'Santos', 4), (0, 'vinte', 4), (1, 'segunda', 4), (1, 'Principe', 4), (1, 'casa', 4),
         (2, 'cento', 4), (2, 'nono', 4), (2, 'historia', 4), (3, 'vinte', 4), (3, 'trinta', 4),
         (4, 'Libertadores', 4), (4, 'Everton', 4), (4, 'Chile', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'Santos') - 3, 170, .9); s.thunk(s.W(0, 'vinte') - 3, 190, 1.0)
    s.thunk(s.W(1, 'segunda') - 3, 160, .8); s.thunk(s.W(1, 'casa') - 3, 180, 1.0)
    s.chute(s.W(2, 'cento') - 6); s.rede(s.W(2, 'cento') - 2); s.rugido(s.W(2, 'cento') + 4); s.thunk(s.W(2, 'nono') - 3, 190, 1.0)
    s.thunk(s.W(3, 'vinte') - 3, 180, 1.0); s.thunk(s.W(3, 'trinta') - 3, 180, 1.0)
    s.apito(s.W(4, 'Libertadores') - 3); s.thunk(s.W(4, 'Everton') - 3, 190, 1.0); s.ting(s.W(4, 'Chile') - 2, .3)
