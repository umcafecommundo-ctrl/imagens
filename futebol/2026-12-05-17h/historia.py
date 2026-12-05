"""anima.futebol — 05/12/2026 17h — ESQUETE Bira x Duda (BASTIDORES · EP. 18 só no registro interno; teste sem rótulo de série 05-11/12).
1º esquete (MUDANÇAS DE 05/12/2026): Bira (Palmeiras) e Duda (Grêmio), personagens fixos (BIRA/DUDA em remotion/src/kit/futebol.jsx),
provocam um ao outro na véspera da final da Copa do Brasil, dom 6/12 16h, Mané Garrincha (jogo único).
Fontes (ver fatos.txt): CNN Brasil, Band, A Crítica, Gazeta Esportiva, NN1, Jornal de Brasília, Netvasco, Flashscore, Wikipedia, palmeiras.com.br.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: BIRA_V, 1: DUDA_V, 2: BIRA_V, 3: DUDA_V, 4: BIRA_V}
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Duda, o Grêmio quase caiu... e agora quer taça?",
    "Quase não é cair, Bira! E o Weverton agora é nosso goleiro.",
    "Pois a final de dois mil e vinte contra vocês... foi nossa!",
    "Agora é jogo único, domingo, quatro da tarde. Vale o sexto título!",
    "E vale o quinto do Palmeiras, Duda. Quem leva?",
]
CAPTXT = [
    "Ô Duda, o Grêmio quase caiu...|e agora quer taça?",
    "Quase não é cair, Bira!|E o Weverton agora é nosso goleiro.",
    "Pois a final de 2020|contra vocês... foi nossa!",
    "Agora é jogo único, domingo, 16h.|Vale o 6º título!",
    "E vale o 5º do Palmeiras, Duda.|Quem leva?",
]
FALA_TIKTOK = "Comenta o campeão."
CTA_TEXTO = "QUEM LEVA?"
CTA_PALAVRA = 'O CAMPEÃO'
FLASH = [2]
CHECK = [(0, 'caiu', 4), (0, 'taca', 4), (1, 'Weverton', 4), (1, 'goleiro', 4), (2, 'vinte', 4), (2, 'nossa', 4),
         (3, 'unico', 4), (3, 'domingo', 4), (3, 'sexto', 4), (4, 'quinto', 4), (4, 'leva', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'caiu') - 3, 160, .8); s.ting(s.W(0, 'taca'), .3)
    s.thunk(s.W(1, 'cair') - 3, 150, .7); s.thunk(s.W(1, 'Weverton') - 3, 180, 1.0)
    s.thunk(s.W(2, 'vinte') - 3, 170, .9); s.rugido(s.W(2, 'nossa') - 2)
    s.apito(s.W(3, 'unico') - 3); s.thunk(s.W(3, 'domingo') - 3, 150, .7); s.thunk(s.W(3, 'sexto') - 3, 180, 1.0)
    s.thunk(s.W(4, 'quinto') - 3, 180, 1.0); s.ting(s.W(4, 'leva'), .35)
