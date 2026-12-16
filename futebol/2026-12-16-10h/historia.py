"""anima.futebol — 16/12/2026 10h — RAIO-X · EP. 18 (série só no registro interno; sem rótulo na tela).
Prévia da final do Intercontinental: PSG x Mamelodi Sundowns, hoje, 13h, Ahmad Bin Ali, Al Rayyan.
Fontes (ver fatos.txt): Terra, Exame, No Ataque, Olhar Digital, ESPN, Opta Analyst, Goal, Al Jazeera, InfoMoney, CartaCapital.
Sem escudos/logos: times por plaquinhas e cores; jogadores e técnico são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O time que eliminou o Palmeiras pode fazer história... hoje.",
    "Nenhum time da África ganhou essa taça, e o Sundowns tenta às... uma da tarde.",
    "O rival é o PSG, que no ano passado bateu o Flamengo... nos pênaltis.",
    "Só que o PSG vai sem Kvaratskhelia e sem... Doué, os dois machucados no joelho.",
    "E o técnico do PSG avisou: favorito não existe. O Palmeiras era... e caiu.",
]
CAPTXT = [
    "O time que eliminou o Palmeiras|pode fazer história... hoje.",
    "Nenhum time da África ganhou essa taça,|e o Sundowns tenta às... 13h.",
    "O rival é o PSG, que no ano passado|bateu o Flamengo... nos pênaltis.",
    "Só que o PSG vai sem Kvaratskhelia e|sem... Doué, os dois machucados no joelho.",
    "E o técnico do PSG avisou: favorito|não existe. O Palmeiras era... e caiu.",
]
FALA_TIKTOK = "Comenta PSG ou Sundowns."
CTA_TEXTO = "QUEM LEVA?"
CTA_PALAVRA = 'PSG ou SUNDOWNS'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'historia', 4), (0, 'hoje', 4), (1, 'Africa', 4), (1, 'Sundowns', 4), (1, 'tarde', 4),
         (2, 'PSG', 4), (2, 'Flamengo', 4), (2, 'penaltis', 4), (3, 'Kvaratskhelia', 4), (3, 'Doue', 4), (3, 'joelho', 4),
         (4, 'favorito', 4), (4, 'Palmeiras', 4), (4, 'caiu', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'historia') - 3, 170, .9); s.thunk(s.W(0, 'hoje') - 3, 180, 1.0)
    s.thunk(s.W(1, 'Africa') - 3, 160, .8); s.thunk(s.W(1, 'Sundowns') - 3, 170, .9); s.apito(s.W(1, 'uma') - 3)
    s.thunk(s.W(2, 'PSG') - 3, 170, .9); s.thunk(s.W(2, 'Flamengo') - 3, 160, .8)
    s.chute(s.W(2, 'penaltis') - 3); s.rugido(s.W(2, 'penaltis') + 8)
    s.thunk(s.W(3, 'Kvaratskhelia') - 3, 180, 1.0); s.thunk(s.W(3, 'Doue') - 3, 180, 1.0); s.thunk(s.W(3, 'joelho') - 3, 150, .7)
    s.thunk(s.W(4, 'favorito') - 3, 160, .8); s.thunk(s.W(4, 'Palmeiras') - 3, 170, .9); s.thunk(s.W(4, 'caiu') - 3, 190, 1.0); s.ting(s.W(4, 'caiu') - 1, .3)
