"""anima.futebol — 03/12/2026 08h30 — CONTA DA VAGA · EP. 7 — resultado final da vaga: Santos na Libertadores.
Fontes (ver fatos.txt): Gazeta Esportiva (02/12), VAVEL (03/12), Terra (03/12), Piranot, Midiamax, Sportbuzz, No Ataque.
Santos 4x0 Botafogo na Vila (Cebolinha 3 no 1º tempo), Santos 7º com 56; Bahia vence o Atlético-MG e o Galo fica fora.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Santos está na Libertadores! E com goleada.",
    "Na Vila, o Santos fez no Botafogo... quatro a zero.",
    "Everton Cebolinha marcou três gols... só no primeiro tempo.",
    "E o Botafogo, goleado... caiu para a Série B.",
    "O Santos termina em sétimo... com cinquenta e seis pontos.",
    "O Atlético perdeu para o Bahia... e ficou fora.",
]
CAPTXT = [
    "O Santos está na Libertadores!|E com goleada.",
    "Na Vila, o Santos fez no Botafogo...|4 a 0.",
    "Everton Cebolinha marcou 3 gols...|só no 1º tempo.",
    "E o Botafogo, goleado...|caiu para a Série B.",
    "O Santos termina em 7º...|com 56 pontos.",
    "O Atlético perdeu para o Bahia...|e ficou fora.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "SANTOS VAI LONGE?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [1, 4]
CHECK = [(0, 'Santos', 4), (0, 'Libertadores', 4), (0, 'goleada', 4), (1, 'Vila', 4), (1, 'Botafogo', 4), (1, 'zero', 4),
         (2, 'Cebolinha', 4), (2, 'tres', 4), (2, 'primeiro', 4), (3, 'Botafogo', 4), (3, 'Serie', 4),
         (4, 'setimo', 4), (4, 'seis', 4), (5, 'Atletico', 4), (5, 'Bahia', 4), (5, 'fora', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.ting(s.W(0, 'Libertadores'), .3); s.thunk(s.W(0, 'goleada') - 3, 170, .9)
    s.apito(s.W(1, 'Vila') - 4); s.thunk(s.W(1, 'Botafogo') - 3, 160, .8); s.thunk(s.W(1, 'zero') - 3, 180, 1.0)
    s.chute(s.W(2, 'Cebolinha') - 3); s.rede(s.W(2, 'Cebolinha') + 5); s.rugido(s.W(2, 'Cebolinha') + 8)
    s.thunk(s.W(2, 'tres') - 3, 180, 1.0); s.thunk(s.W(2, 'primeiro') - 3, 160, .8)
    s.thunk(s.W(3, 'goleado') - 3, 160, .8); s.thunk(s.W(3, 'Serie') - 3, 180, 1.0)
    s.thunk(s.W(4, 'setimo') - 3, 170, .9); s.thunk(s.W(4, 'seis') - 3, 180, 1.0)
    s.thunk(s.W(5, 'Bahia') - 3, 160, .8); s.apito(s.W(5, 'fora') - 4, longo=True); s.thunk(s.W(5, 'fora') - 3, 180, 1.0)
