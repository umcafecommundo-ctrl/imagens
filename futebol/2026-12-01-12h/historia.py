"""anima.futebol — 01/12/2026 12h — QUEM CAI? · EP. 10 — a conta final antes da 38ª rodada do Brasileirão.
Fontes (ver fatos.txt): GCMais (01/12), Atleta Pro, Portal Tri, Manchete Esportiva, Diario de Pernambuco/Estadão (30/11), Terra/RTI (29/11).
Remo e Chapecoense já caíram; 2 vagas no Z4; Inter 17º e Grêmio 18º com 41; empate não serve para nenhum; mesmo vencendo dependem
de Botafogo (43, x Santos) e Mirassol (44, x Grêmio). Todos os jogos qua 2/12 21h30.
Sem escudos/logos: times por plaquinhas e cores; jogadores e técnico são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Grêmio cai amanhã? Olha a conta.",
    "Remo e Chapecoense já caíram. Sobram só... duas vagas na zona.",
    "E nelas estão Inter e Grêmio, os dois com... quarenta e um pontos.",
    "Empate não serve. Os dois precisam vencer.",
    "E mesmo vencendo, dependem do Botafogo e do Mirassol.",
    "Na quarta, às nove e meia da noite, sai a resposta.",
]
CAPTXT = [
    "O Grêmio cai amanhã?|Olha a conta.",
    "Remo e Chapecoense já caíram.|Sobram só... 2 vagas na zona.",
    "E nelas estão Inter e Grêmio,|os 2 com... 41 pontos.",
    "Empate não serve.|Os 2 precisam vencer.",
    "E mesmo vencendo, dependem|do Botafogo e do Mirassol.",
    "Na quarta, às 21h30,|sai a resposta.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O GRÊMIO CAI?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [1, 3]
CHECK = [(0, 'Gremio', 4), (0, 'cai', 4), (0, 'conta', 4), (1, 'Remo', 4), (1, 'Chapecoense', 4), (1, 'duas', 4), (1, 'zona', 4),
         (2, 'Inter', 4), (2, 'Gremio', 4), (2, 'um', 4), (3, 'Empate', 4), (3, 'vencer', 4),
         (4, 'vencendo', 4), (4, 'Botafogo', 4), (4, 'Mirassol', 4), (5, 'quarta', 4), (5, 'meia', 4), (5, 'resposta', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'cai') - 3, 170, .9); s.thunk(s.W(0, 'conta') - 3, 160, .8)
    s.thunk(s.W(1, 'Remo') - 3, 160, .8); s.thunk(s.W(1, 'Chapecoense') - 3, 160, .8); s.thunk(s.W(1, 'duas') - 3, 180, 1.0)
    s.thunk(s.W(2, 'Inter') - 3, 160, .8); s.thunk(s.W(2, 'Gremio') - 3, 160, .8); s.thunk(s.W(2, 'um') - 3, 180, 1.0)
    s.apito(s.W(3, 'Empate') - 4); s.thunk(s.W(3, 'vencer') - 3, 180, 1.0); s.ting(s.W(3, 'vencer'), .3)
    s.thunk(s.W(4, 'Botafogo') - 3, 170, .9); s.thunk(s.W(4, 'Mirassol') - 3, 170, .9)
    s.thunk(s.W(5, 'quarta') - 3, 150, .7); s.apito(s.W(5, 'resposta') - 4, longo=True)
