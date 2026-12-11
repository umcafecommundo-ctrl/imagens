"""anima.futebol — 11/12/2026 19h — ESQUETE Bira (Palmeiras) x Duda (Flamengo) na véspera de Palmeiras x Mamelodi Sundowns
(BASTIDORES · EP. 28 só no registro interno; teste sem rótulo, último dia).
Palmeiras encerra a preparação sem Piquerez, Arthur na lateral e mesmo time; Sundowns campeão da África (2x1 no Al Ahli);
Flamengo sem técnico: Ceni, Dorival e Papa no radar, nada definido.
Fontes (ver fatos.txt): Terra/Jogada10, O Tempo, Nosso Palestra, ESPN, Bolavip, Portal do Palestra, NETFLA, Terra/ENM, ECBahia, Lance!.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  BIRA x DUDA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, amanhã eu vou secar! O Palmeiras deve ir sem o Piquerez!",
    "Tranquilo! O Arthur joga na lateral, e o Abel mantém o time.",
    "Mas o Sundowns é campeão da África... bateu o Al Ahli, dois a um!",
    "E o técnico do Flamengo, Duda? Ceni, Dorival, Papa... e nada definido!",
    "Isso a gente resolve depois! O Palmeiras passa amanhã?",
]
CAPTXT = [
    "Ô Bira, amanhã eu vou secar!|O Palmeiras deve ir sem o Piquerez!",
    "Tranquilo! O Arthur joga na lateral,|e o Abel mantém o time.",
    "Mas o Sundowns é campeão da África...|bateu o Al Ahli, 2 a 1!",
    "E o técnico do Flamengo, Duda?|Ceni, Dorival, Papa... e nada definido!",
    "Isso a gente resolve depois!|O Palmeiras passa amanhã?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PASSA AMANHÃ?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3]
CHECK = [(0, 'secar', 4), (0, 'Piquerez', 4), (1, 'Arthur', 4), (1, 'time', 4), (2, 'Sundowns', 4), (2, 'África', 4), (2, 'dois', 4),
         (3, 'técnico', 4), (3, 'Ceni', 4), (3, 'Dorival', 4), (3, 'Papa', 4), (3, 'definido', 4), (4, 'depois', 4), (4, 'passa', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'secar') - 3, 160, .8); s.thunk(s.W(0, 'Piquerez') - 3, 190, 1.0)
    s.thunk(s.W(1, 'Arthur') - 3, 170, .9); s.thunk(s.W(1, 'time') - 3, 180, .9)
    s.thunk(s.W(2, 'Sundowns') - 3, 170, .9); s.thunk(s.W(2, 'África') - 3, 170, .9); s.thunk(s.W(2, 'dois') - 3, 190, 1.0)
    s.apito(s.W(3, 'técnico') - 2); s.thunk(s.W(3, 'Ceni') - 3, 160, .8); s.thunk(s.W(3, 'Dorival') - 3, 160, .8)
    s.thunk(s.W(3, 'Papa') - 3, 160, .8); s.thunk(s.W(3, 'definido') - 3, 190, 1.0)
    s.thunk(s.W(4, 'depois') - 3, 160, .8); s.ting(s.W(4, 'passa'), .35)
