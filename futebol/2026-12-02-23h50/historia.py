"""anima.futebol — 02/12/2026 23h50 — QUEM CAI? · EP. 11 — resultado da 38ª: Inter e Botafogo rebaixados, Grêmio escapa.
Fontes (ver fatos.txt): Gazeta Esportiva, A Tarde, O Povo, RTI Esporte, Jornal Noroeste, PAIPEE, VAVEL (02/12/2026).
Cruzeiro 3x2 Inter (Inter saiu na frente; 2ª queda); Botafogo perde para o Santos e cai; Grêmio 1x0 Mirassol e fica.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Inter caiu! E o Botafogo também.",
    "No Mineirão, o Inter saiu na frente... e perdeu de três a dois.",
    "É a segunda queda do Inter... para a Série B.",
    "O Botafogo perdeu para o Santos, na Vila... e também cai.",
    "Remo e Chapecoense já tinham caído. Fecha o Z quatro.",
    "E o Grêmio venceu o Mirassol, um a zero... e escapou!",
]
CAPTXT = [
    "O Inter caiu!|E o Botafogo também.",
    "No Mineirão, o Inter saiu na frente...|e perdeu de 3 a 2.",
    "É a 2ª queda do Inter...|para a Série B.",
    "O Botafogo perdeu para o Santos,|na Vila... e também cai.",
    "Remo e Chapecoense já tinham caído.|Fecha o Z4.",
    "E o Grêmio venceu o Mirassol, 1 a 0...|e escapou!",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O INTER VOLTA?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [1, 3]
CHECK = [(0, 'Inter', 4), (0, 'caiu', 4), (0, 'Botafogo', 4), (1, 'Mineirao', 4), (1, 'frente', 4), (1, 'perdeu', 4), (1, 'dois', 4),
         (2, 'segunda', 4), (2, 'Serie', 4), (3, 'Santos', 4), (3, 'Vila', 4), (3, 'cai', 4),
         (4, 'Remo', 4), (4, 'Chapecoense', 4), (4, 'quatro', 4), (5, 'Gremio', 4), (5, 'zero', 4), (5, 'escapou', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.apito(s.W(0, 'caiu') - 4, longo=True); s.thunk(s.W(0, 'Botafogo') - 3, 170, .9)
    s.thunk(s.W(1, 'Mineirao') - 3, 160, .8); s.thunk(s.W(1, 'frente') - 3, 170, .9); s.thunk(s.W(1, 'dois') - 3, 180, 1.0)
    s.thunk(s.W(2, 'segunda') - 3, 180, 1.0); s.thunk(s.W(2, 'Serie') - 3, 170, .9)
    s.thunk(s.W(3, 'Santos') - 3, 160, .8); s.thunk(s.W(3, 'cai') - 3, 180, 1.0)
    s.thunk(s.W(4, 'Remo') - 3, 160, .8); s.thunk(s.W(4, 'Chapecoense') - 3, 160, .8); s.thunk(s.W(4, 'quatro') - 3, 180, 1.0)
    s.thunk(s.W(5, 'zero') - 3, 180, 1.0); s.ting(s.W(5, 'escapou'), .3); s.rugido(s.W(5, 'escapou') + 2)
