"""anima.futebol — 05/12/2026 11h50 — FIM DE JOGO · EP. 12 (série só no registro interno, teste de 05/12 a 11/12)
Chelsea 3x0 Liverpool, Premier League, 14ª rodada, sáb 5/12 09h30 de Brasília, Stamford Bridge.
Fontes (ver fatos.txt): Tribuna, VAVEL, Goal.com, Diário 24 Horas, beIN Sports, Brasileirão.com.br, Mixvale.
Caicedo de cabeça em escanteio; Barcola (Liverpool) expulso com o 2º amarelo; Emegha amplia; Estêvão sai do banco e fecha.
Chelsea chega a 22 pontos, 3 atrás do Liverpool (25).
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  14ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Estêvão saiu do banco e marcou. Ele tem que ser titular?",
    "No primeiro tempo, Caicedo abre o placar de cabeça, no escanteio.",
    "No segundo, Barcola leva o segundo amarelo... Liverpool com dez.",
    "Emegha amplia no fim, e Estêvão fecha a conta... três a zero!",
    "O Chelsea chega a vinte e dois pontos... três atrás do Liverpool.",
]
CAPTXT = [
    "Estêvão saiu do banco e marcou.|Ele tem que ser titular?",
    "No 1º tempo, Caicedo abre o placar|de cabeça, no escanteio.",
    "No segundo, Barcola leva o 2º amarelo...|Liverpool com 10.",
    "Emegha amplia no fim, e Estêvão|fecha a conta... 3 a 0!",
    "O Chelsea chega a 22 pontos...|3 atrás do Liverpool.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TITULAR?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3]
CHECK = [(0, 'Estevao', 4), (0, 'titular', 4), (1, 'Caicedo', 4), (1, 'cabeca', 4), (2, 'Barcola', 4), (2, 'dez', 4),
         (3, 'Emegha', 4), (3, 'Estevao', 4), (3, 'zero', 4), (4, 'vinte', 4), (4, 'Liverpool', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'marcou') - 3, 170, .9); s.ting(s.W(0, 'titular'), .3)
    s.chute(s.W(1, 'Caicedo') - 3); s.rede(s.W(1, 'cabeca') - 2); s.rugido(s.W(1, 'cabeca'), 1.0, .4)
    s.apito(s.W(2, 'Barcola') - 2); s.thunk(s.W(2, 'amarelo') - 3, 170, .9); s.thunk(s.W(2, 'dez') - 3, 180, 1.0)
    s.chute(s.W(3, 'Estevao') - 3); s.rede(s.W(3, 'fecha') - 2); s.rugido(s.W(3, 'fecha'), 1.2, .45)
    s.thunk(s.W(3, 'tres') - 3, 180, 1.0); s.apito(s.W(3, 'zero') + 10, longo=True)
    s.thunk(s.W(4, 'vinte') - 3, 170, .9); s.thunk(s.W(4, 'Liverpool') - 3, 160, .8)
