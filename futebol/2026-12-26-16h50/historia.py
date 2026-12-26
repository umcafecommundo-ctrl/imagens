"""anima.futebol — 26/12/2026 16h50 — FIM DE JOGO · EP. 25 (série só no registro interno; sem rótulo na tela).
Premier League, Boxing Day, em Hull: Hull City 1x1 Liverpool.
Fontes (ver fatos.txt): This Is Anfield, VAVEL USA, ESPN UK, TNT Sports, Newswav/The Independent, liverpool.com, 101 Great Goals, beIN.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  BOXING DAY'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ninguém ganha do Hull na casa dele... nem o Liverpool.",
    "Em oito jogos em casa, o Hull tinha três vitórias e cinco empates.",
    "Mac Allister abriu o placar no fim do primeiro tempo.",
    "Mas o zagueiro John Egan empatou pro Hull... um a um.",
    "Resultado: o Hull segue invicto em casa nesta Premier League.",
    "E o Liverpool perdeu a chance de subir pra terceiro.",
]
CAPTXT = [
    "Ninguém ganha do Hull na casa dele...|nem o Liverpool.",
    "Em 8 jogos em casa, o Hull tinha|3 vitórias e 5 empates.",
    "Mac Allister abriu o placar|no fim do 1º tempo.",
    "Mas o zagueiro John Egan empatou|pro Hull... 1 a 1.",
    "Resultado: o Hull segue invicto|em casa nesta Premier League.",
    "E o Liverpool perdeu a chance|de subir pra 3º.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "HULL ASSUSTA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Hull', 4), (0, 'Liverpool', 4), (1, 'oito', 4), (1, 'tres', 4), (1, 'cinco', 4), (2, 'Allister', 4), (2, 'primeiro', 4),
         (3, 'Egan', 4), (3, 'empatou', 4), (3, 'um', 4), (4, 'invicto', 4), (4, 'casa', 4), (5, 'Liverpool', 4), (5, 'terceiro', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Hull') - 3, 190, 1.0); s.thunk(s.W(0, 'Liverpool') - 3, 170, .9)
    s.thunk(s.W(1, 'oito') - 3, 170, .9); s.thunk(s.W(1, 'tres') - 3, 170, .9); s.thunk(s.W(1, 'cinco') - 3, 190, 1.0)
    s.apito(s.W(2, 'Mac') - 8); s.chute(s.W(2, 'placar') - 3); s.rede(s.W(2, 'placar') + 6); s.rugido(s.W(2, 'placar') + 8)
    s.chute(s.W(3, 'empatou') - 3); s.rede(s.W(3, 'empatou') + 6); s.rugido(s.W(3, 'empatou') + 8); s.thunk(s.W(3, 'um') - 3, 190, 1.0)
    s.apito(s.W(4, 'Resultado') - 3, longo=True); s.thunk(s.W(4, 'invicto') - 3, 190, 1.0)
    s.thunk(s.W(5, 'terceiro') - 3, 190, 1.0); s.ting(s.W(5, 'terceiro') - 1, .3)
