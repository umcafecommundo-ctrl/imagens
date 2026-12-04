"""anima.futebol — 04/12/2026 12h — BASTIDORES · EP. 16 — Final da Copa do Brasil: Weverton e Marcos Rocha, ex-Palmeiras, agora no Grêmio.
Fontes (ver fatos.txt): Gazeta Esportiva (04/12/2026), Jornal de Brasília (04/12/2026), NN1 (04/12/2026), Netvasco (08/11/2026),
Flashscore (contratação de Weverton), Itatiaia (Marcos Rocha no Grêmio). Sem escudos/logos; jogadores são bonecos genéricos com placas."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Dois ex-ídolos do Palmeiras podem tirar a taça do Verdão?",
    "Domingo, Grêmio e Palmeiras decidem a Copa do Brasil... em jogo único, em Brasília.",
    "No gol do Grêmio, Weverton. Pelo Palmeiras, foram oito temporadas... e doze títulos.",
    "Na lateral, outro ex-Verdão: Marcos Rocha... também com doze títulos.",
    "Em dois mil e vinte, o Palmeiras bateu o Grêmio na final. Agora vem o troco?",
]
CAPTXT = [
    "Dois ex-ídolos do Palmeiras podem|tirar a taça do Verdão?",
    "Domingo, Grêmio e Palmeiras decidem a Copa|do Brasil... em jogo único, em Brasília.",
    "No gol do Grêmio, Weverton. Pelo Palmeiras,|foram 8 temporadas... e 12 títulos.",
    "Na lateral, outro ex-Verdão:|Marcos Rocha... também com 12 títulos.",
    "Em 2020, o Palmeiras bateu o Grêmio|na final. Agora vem o troco?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TIRAM A TAÇA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'taca', 4), (1, 'Domingo', 4), (1, 'unico', 4), (1, 'Brasilia', 4),
         (2, 'Weverton', 4), (2, 'oito', 4), (2, 'doze', 4), (3, 'lateral', 4), (3, 'Rocha', 4), (3, 'doze', 4),
         (4, 'vinte', 4), (4, 'final', 4), (4, 'troco', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'taca') - 3, 170, .9)
    s.apito(s.W(1, 'Domingo') - 3); s.thunk(s.W(1, 'unico') - 3, 160, .8); s.thunk(s.W(1, 'Brasilia') - 3, 150, .7)
    s.thunk(s.W(2, 'Weverton') - 3, 160, .8); s.thunk(s.W(2, 'oito') - 3, 150, .7); s.thunk(s.W(2, 'doze') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Rocha') - 3, 160, .8); s.thunk(s.W(3, 'doze') - 3, 180, 1.0)
    s.thunk(s.W(4, 'vinte') - 3, 160, .8); s.thunk(s.W(4, 'final') - 3, 150, .7); s.ting(s.W(4, 'troco'), .3)
