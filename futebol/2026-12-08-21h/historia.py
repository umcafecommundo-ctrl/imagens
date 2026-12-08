"""anima.futebol — 08/12/2026 21h — ESQUETE Bira x Duda: Piquerez não treina no Catar (BASTIDORES · EP. 22 só no registro interno; teste sem rótulo).
Piquerez ficou no hotel em tratamento no único treino em Doha e deve ser desfalque contra o Toluca; Arthur na lateral esquerda;
Abel deve manter o time do título; estreia qua 9/12 14h. Fontes (ver fatos.txt): palmeiras.com.br, Gazeta Esportiva, Portal do Palestra, Terra.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  CATAR'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, é verdade que o Piquerez nem treinou hoje no Catar?",
    "Ficou no hotel, tratando a coxa... e deve ficar fora da estreia.",
    "Sem ele, quem joga na lateral esquerda contra o Toluca?",
    "O Arthur! E o Abel deve manter o time do título.",
    "Toluca amanhã, duas da tarde, em Doha... Passa ou cai, Bira?",
]
CAPTXT = [
    "Ô Bira, é verdade que o Piquerez|nem treinou hoje no Catar?",
    "Ficou no hotel, tratando a coxa...|e deve ficar fora da estreia.",
    "Sem ele, quem joga na lateral|esquerda contra o Toluca?",
    "O Arthur! E o Abel deve manter|o time do título.",
    "Toluca amanhã, 14h, em Doha...|Passa ou cai, Bira?",
]
FALA_TIKTOK = "Comenta passa ou cai."
CTA_TEXTO = "PASSA OU CAI?"
CTA_PALAVRA = 'PASSA ou CAI'
FLASH = [3]
CHECK = [(0, 'Piquerez', 4), (0, 'Catar', 4), (1, 'coxa', 4), (1, 'fora', 4), (2, 'lateral', 4), (2, 'Toluca', 4),
         (3, 'Arthur', 4), (3, 'titulo', 4), (4, 'duas', 4), (4, 'cai', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Piquerez') - 3, 170, .9); s.thunk(s.W(0, 'Catar') - 3, 160, .8)
    s.thunk(s.W(1, 'hotel') - 3, 170, .9); s.thunk(s.W(1, 'coxa') - 3, 150, .7); s.thunk(s.W(1, 'fora') - 3, 190, 1.0)
    s.thunk(s.W(2, 'lateral') - 3, 160, .8); s.thunk(s.W(2, 'Toluca') - 3, 170, .9)
    s.thunk(s.W(3, 'Arthur') - 3, 180, 1.0); s.thunk(s.W(3, 'titulo') - 3, 170, .9)
    s.apito(s.W(4, 'duas') - 2); s.ting(s.W(4, 'cai'), .35)
