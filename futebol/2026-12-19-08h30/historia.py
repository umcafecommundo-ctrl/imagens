"""anima.futebol — 19/12/2026 08h30 — BASTIDORES · EP. 37 (série só no registro interno; sem rótulo na tela).
Palmeiras acerta a compra de Lucas Barbosa (Bragantino), revelado pelo Santos, por cerca de R$ 45 mi por 80%.
Fontes (ver fatos.txt): ge (via Agência Razão), Portal do Palestra, BNews, Terra/Esporte News Mundo (18/12/2026).
Sem escudos/logos: times por plaquinhas e cores; jogadores e torcedores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MERCADO DA BOLA  ·  2027'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras vai pagar quarenta e cinco milhões... num revelado pelo Santos.",
    "É o Lucas Barbosa, do Bragantino, meia-atacante de vinte e cinco anos.",
    "O acerto saiu nesta sexta: oitenta por cento dos direitos... e cinco temporadas.",
    "Em dois mil e vinte e seis foram cinquenta jogos... nove gols e dez assistências.",
    "E o Bragantino ainda leva o jovem Erick Belé... com recompra pro Palmeiras.",
]
CAPTXT = [
    "O Palmeiras vai pagar R$ 45 milhões...|num revelado pelo Santos.",
    "É o Lucas Barbosa, do Bragantino,|meia-atacante de 25 anos.",
    "O acerto saiu nesta sexta: 80% dos direitos...|e 5 temporadas.",
    "Em 2026 foram 50 jogos...|9 gols e 10 assistências.",
    "E o Bragantino ainda leva o jovem Erick Belé...|com recompra pro Palmeiras.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VALE R$ 45 MI?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'quarenta', 4), (0, 'Santos', 4), (1, 'Lucas', 4), (1, 'Bragantino', 4), (1, 'vinte', 4),
         (2, 'sexta', 4), (2, 'oitenta', 4), (2, 'cinco', 4), (3, 'cinquenta', 4), (3, 'nove', 4), (3, 'dez', 4),
         (4, 'Bragantino', 4), (4, 'Bele', 4), (4, 'recompra', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'quarenta') - 3, 190, 1.0); s.thunk(s.W(0, 'Santos') - 3, 170, .9)
    s.thunk(s.W(1, 'Lucas') - 3, 160, .8); s.thunk(s.W(1, 'Bragantino') - 3, 170, .9); s.thunk(s.W(1, 'vinte') - 3, 180, 1.0)
    s.thunk(s.W(2, 'oitenta') - 3, 180, 1.0); s.thunk(s.W(2, 'cinco') - 3, 180, 1.0)
    s.apito(s.W(3, 'cinquenta') - 3); s.thunk(s.W(3, 'cinquenta') - 3, 170, .9); s.thunk(s.W(3, 'nove') - 3, 180, 1.0); s.thunk(s.W(3, 'dez') - 3, 190, 1.0)
    s.thunk(s.W(4, 'Bele') - 3, 170, .9); s.thunk(s.W(4, 'recompra') - 3, 190, 1.0); s.ting(s.W(4, 'recompra') - 2, .3)
