"""anima.futebol — 27/12/2026 18h20 — FIM DE JOGO · EP. 28 (série só no registro interno; sem rótulo na tela).
Premier League, Selhurst Park: Crystal Palace 1x1 Arsenal.
Fontes (ver fatos.txt): NBC Sports, Sweden Herald/TT, BritBrief, jadwallive, VAVEL, Tribuna.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  RODADA 17'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O líder da Premier League tropeçou... e o City encostou.",
    "No segundo tempo, Havertz abriu o placar para o Arsenal.",
    "Nove minutos depois, o zagueiro Disasi empatou para o Palace... um a um.",
    "Com a vitória, o Arsenal abriria seis pontos... mas chegou a trinta e oito.",
    "E agora o City está a só quatro pontos... com os mesmos jogos.",
]
CAPTXT = [
    "O líder da Premier League tropeçou...|e o City encostou.",
    "No 2º tempo, Havertz abriu|o placar para o Arsenal.",
    "9 minutos depois, o zagueiro|Disasi empatou para o Palace... 1 a 1.",
    "Com a vitória, o Arsenal abriria 6 pontos...|mas chegou a 38.",
    "E agora o City está a só 4 pontos...|com os mesmos jogos.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ARSENAL AGUENTA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'líder', 4), (0, 'City', 4), (1, 'Havertz', 4), (1, 'Arsenal', 4), (2, 'Nove', 4), (2, 'Disasi', 4), (2, 'um', 4),
         (3, 'seis', 4), (3, 'trinta', 4), (4, 'quatro', 4), (4, 'jogos', 4)]


def SFX(s):
    s.thunk(s.W(0, 'tropeçou') - 3, 190, 1.0); s.thunk(s.W(0, 'encostou') - 3, 170, .9)
    s.apito(s.W(1, 'segundo') - 8)
    s.chute(s.W(1, 'Havertz') - 3); s.rede(s.W(1, 'placar') - 2); s.rugido(s.W(1, 'placar') + 2)
    s.thunk(s.W(2, 'Nove') - 3, 170, .9)
    s.rede(s.W(2, 'empatou') - 2); s.rugido(s.W(2, 'empatou') + 2); s.thunk(s.W(2, 'um') - 3, 190, 1.0)
    s.apito(s.W(3, 'Arsenal') - 3, longo=True); s.thunk(s.W(3, 'seis') - 3, 170, .9); s.thunk(s.W(3, 'trinta') - 3, 190, 1.0)
    s.thunk(s.W(4, 'quatro') - 3, 190, 1.0); s.ting(s.W(4, 'jogos') - 1, .3)
