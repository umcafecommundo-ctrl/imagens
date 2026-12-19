"""anima.futebol — 19/12/2026 16h50 — FIM DE JOGO · EP. 19 (série só no registro interno; sem rótulo na tela).
Premier League, 16ª rodada: Liverpool 2x1 Tottenham, Anfield.
Fontes (ver fatos.txt): SpaceMoney, ABC do ABC, VAVEL, NBC Sports.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  16ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Liverpool está a cinco pontos do líder... com dois gols de Gakpo.",
    "No primeiro tempo, Wirtz deu o passe... e Gakpo abriu o placar.",
    "Alisson fez boas defesas, mas Maddison empatou para o Tottenham.",
    "Perto do fim, Barcola cruzou... e Gakpo fez de cabeça.",
    "Liverpool dois a um. Vinte e nove pontos, contra trinta e quatro do Arsenal.",
]
CAPTXT = [
    "O Liverpool está a 5 pontos do líder...|com 2 gols de Gakpo.",
    "No 1º tempo, Wirtz deu o passe...|e Gakpo abriu o placar.",
    "Alisson fez boas defesas, mas Maddison|empatou para o Tottenham.",
    "Perto do fim, Barcola cruzou...|e Gakpo fez de cabeça.",
    "Liverpool 2 a 1. 29 pontos,|contra 34 do Arsenal.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "BRIGA PELO TÍTULO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Liverpool', 4), (0, 'cinco', 4), (0, 'lider', 4), (0, 'Gakpo', 4), (1, 'Wirtz', 4), (1, 'Gakpo', 4), (1, 'placar', 4),
         (2, 'Alisson', 4), (2, 'Maddison', 4), (2, 'Tottenham', 4), (3, 'Barcola', 4), (3, 'cruzou', 4), (3, 'cabeca', 4),
         (4, 'dois', 4), (4, 'nove', 4), (4, 'Arsenal', 4)]


def SFX(s):
    s.thunk(s.W(0, 'cinco') - 3, 190, 1.0); s.thunk(s.W(0, 'Gakpo') - 3, 170, .9)
    s.apito(s.W(1, 'primeiro') - 3); s.chute(s.W(1, 'passe') - 3); s.chute(s.W(1, 'abriu') - 6)
    s.rede(s.W(1, 'placar')); s.rugido(s.W(1, 'placar') + 2)
    s.chute(s.W(2, 'Alisson') - 2); s.thunk(s.W(2, 'defesas') - 3, 170, .9)
    s.chute(s.W(2, 'Maddison') - 3); s.rede(s.W(2, 'empatou')); s.thunk(s.W(2, 'empatou') - 1, 190, 1.0)
    s.thunk(s.W(3, 'Barcola') - 3, 170, .9); s.chute(s.W(3, 'cruzou') - 3); s.thunk(s.W(3, 'cabeca') - 3, 190, 1.0); s.rugido(s.W(3, 'cabeca') + 2)
    s.apito(s.W(4, 'Liverpool') - 3, longo=True); s.thunk(s.W(4, 'dois') - 3, 190, 1.0); s.thunk(s.W(4, 'nove') - 3, 170, .9)
    s.thunk(s.W(4, 'Arsenal') - 3, 190, 1.0); s.ting(s.W(4, 'Arsenal') - 1, .3)
