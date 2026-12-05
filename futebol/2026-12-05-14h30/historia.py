"""anima.futebol — 05/12/2026 14h30 — RAIO-X · EP. 12 (série só no registro interno, teste de 05/12 a 11/12) — POST EXTRA só no Instagram
(pedido do Luis em 05/12/2026, após reconectar o Instagram).
Final da Copa do Brasil, Grêmio x Palmeiras, dom 6/12 16h, Mané Garrincha (jogo único): desfalques do Palmeiras.
Fontes (ver fatos.txt): 365Scores, Jornal Opinião/ge, SouGremio, gcmais, DOL, Bolavip, CNN Brasil, Band, Espaço do Povo.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA DO BRASIL  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Sem Paulinho e talvez sem Piquerez... o Palmeiras perde força na final?",
    "Paulinho, com problema na perna, deve ficar fora da decisão.",
    "Piquerez sente a coxa e ainda treina separado... é dúvida.",
    "Sem ele, Arthur deve jogar na ala esquerda.",
    "Domingo, quatro da tarde: o Grêmio busca o sexto título... o Palmeiras, o quinto.",
]
CAPTXT = [
    "Sem Paulinho e talvez sem Piquerez...|o Palmeiras perde força na final?",
    "Paulinho, com problema na perna,|deve ficar fora da decisão.",
    "Piquerez sente a coxa e ainda|treina separado... é dúvida.",
    "Sem ele, Arthur deve jogar|na ala esquerda.",
    "Domingo, 16h: o Grêmio busca o 6º título...|o Palmeiras, o 5º.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PERDE FORÇA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Paulinho', 4), (0, 'Piquerez', 4), (0, 'final', 4), (1, 'perna', 4), (1, 'fora', 4),
         (2, 'coxa', 4), (2, 'separado', 4), (2, 'duvida', 4), (3, 'Arthur', 4), (3, 'esquerda', 4),
         (4, 'Domingo', 4), (4, 'sexto', 4), (4, 'quinto', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Piquerez') - 3, 160, .8); s.ting(s.W(0, 'final'), .3)
    s.thunk(s.W(1, 'perna') - 3, 160, .8); s.thunk(s.W(1, 'fora') - 3, 180, 1.0)
    s.apito(s.W(2, 'Piquerez') - 3); s.thunk(s.W(2, 'coxa') - 3, 160, .8); s.thunk(s.W(2, 'duvida') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Arthur') - 3, 170, .9); s.thunk(s.W(3, 'esquerda') - 3, 150, .7)
    s.thunk(s.W(4, 'Domingo') - 3, 150, .7); s.thunk(s.W(4, 'sexto') - 3, 180, 1.0); s.thunk(s.W(4, 'quinto') - 3, 180, 1.0)
