"""anima.futebol — 10/12/2026 19h — ESQUETE Bira (Palmeiras) x Duda (Flamengo): quem teve o melhor ano? (BASTIDORES · EP. 26 só no registro interno; teste sem rótulo).
Flamengo 10º Brasileirão; Palmeiras Paulistão, Libertadores e penta da Copa do Brasil; Sundowns sábado e PSG na final; Jardine não vem e o Flamengo segue sem técnico.
Fontes (ver fatos.txt): Gazeta Esportiva, Terra/Estadão, Lance!, Bola na Rede, CNN Brasil, ESPN, Metrópoles, Portal do Palestra, NETFLA.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'TEMPORADA 2026  ·  BIRA x DUDA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, quem teve o melhor ano? O Flamengo é campeão brasileiro... o décimo!",
    "E o Palmeiras? Paulistão, Libertadores e o penta da Copa do Brasil!",
    "Calma! No Catar ainda tem Sundowns sábado... e depois o PSG!",
    "E o técnico, Duda? O Jardine não vem, e o Flamengo segue sem treinador!",
    "Sem técnico, mas com a taça! Quem teve o melhor ano?",
]
CAPTXT = [
    "Ô Bira, quem teve o melhor ano?|O Flamengo é campeão brasileiro... o 10º!",
    "E o Palmeiras? Paulistão, Libertadores|e o penta da Copa do Brasil!",
    "Calma! No Catar ainda tem Sundowns|sábado... e depois o PSG!",
    "E o técnico, Duda? O Jardine não vem,|e o Flamengo segue sem treinador!",
    "Sem técnico, mas com a taça!|Quem teve o melhor ano?",
]
FALA_TIKTOK = "Comenta Flamengo ou Palmeiras."
CTA_TEXTO = "MELHOR ANO?"
CTA_PALAVRA = 'FLA ou PALMEIRAS'
FLASH = [3]
CHECK = [(0, 'melhor', 4), (0, 'Flamengo', 4), (0, 'décimo', 4), (1, 'Paulistão', 4), (1, 'Libertadores', 4), (1, 'penta', 4),
         (2, 'Catar', 4), (2, 'Sundowns', 4), (2, 'PSG', 4), (3, 'técnico', 4), (3, 'Jardine', 4), (3, 'treinador', 4),
         (4, 'taça', 4), (4, 'melhor', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Flamengo') - 3, 160, .8); s.thunk(s.W(0, 'décimo') - 3, 190, 1.0)
    s.thunk(s.W(1, 'Paulistão') - 3, 160, .8); s.thunk(s.W(1, 'Libertadores') - 3, 170, .9); s.thunk(s.W(1, 'penta') - 3, 190, 1.0)
    s.thunk(s.W(2, 'Sundowns') - 3, 170, .9); s.thunk(s.W(2, 'PSG') - 3, 190, 1.0)
    s.apito(s.W(3, 'técnico') - 2); s.thunk(s.W(3, 'Jardine') - 3, 180, 1.0); s.thunk(s.W(3, 'treinador') - 3, 170, .9)
    s.thunk(s.W(4, 'taça') - 3, 170, .9); s.ting(s.W(4, 'melhor'), .35)
