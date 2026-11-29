"""anima.futebol — 29/11/2026 20h45 — QUEM CAI? · EP. 9 — 37ª rodada do Brasileirão: Corinthians 3 x 1 Grêmio e Inter 1 x 0 Bragantino.
Fontes (conferidas em 29/11/2026, ver fatos.txt): Gazeta Esportiva, SportBuzz, Terra, Lance!, Portal do Gremista, Leouve, ESPN.
Corinthians fez 3 a 0 antes dos 20 min (Yuri Alberto, Kaio César, contra de Balbuena); Amuzu descontou; Wallace expulso no 2º tempo.
Inter venceu o Bragantino com gol de Matheus Bahia. Inter 17º e Grêmio 18º com 41, os dois na zona. 38ª (qua 2/12 21h30):
Grêmio x Mirassol e Cruzeiro x Inter.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Grêmio ou Inter: quem escapa da queda na última rodada?",
    "Em Itaquera, o Corinthians abriu três a zero antes dos vinte minutos.",
    "O Grêmio ainda teve Wallace expulso... e perdeu por três a um.",
    "No Beira-Rio, Matheus Bahia fez o gol... e o Inter venceu, um a zero.",
    "Inter e Grêmio ficam com quarenta e um... os dois na zona.",
    "Na quarta, o Grêmio pega o Mirassol, e o Inter visita o Cruzeiro.",
]
CAPTXT = [
    "Grêmio ou Inter: quem escapa|da queda na última rodada?",
    "Em Itaquera, o Corinthians abriu|3 a 0 antes dos 20 minutos.",
    "O Grêmio ainda teve Wallace|expulso... e perdeu por 3 a 1.",
    "No Beira-Rio, Matheus Bahia fez o gol...|e o Inter venceu, 1 a 0.",
    "Inter e Grêmio ficam com 41...|os dois na zona.",
    "Na quarta, o Grêmio pega o Mirassol,|e o Inter visita o Cruzeiro.",
]
FALA_TIKTOK = "Comenta Grêmio ou Inter."
CTA_TEXTO = "QUEM ESCAPA?"
CTA_PALAVRA = 'GRÊMIO ou INTER'
TWIST = 4
FLASH = [1, 3]
CHECK = [(0, 'Gremio', 4), (0, 'Inter', 4), (0, 'escapa', 4), (1, 'Corinthians', 4), (1, 'zero', 4), (1, 'vinte', 4),
         (2, 'Wallace', 4), (2, 'expulso', 4), (2, 'um', 4), (3, 'Bahia', 4), (3, 'venceu', 4), (3, 'zero', 4),
         (4, 'um', 4), (4, 'zona', 4), (5, 'quarta', 4), (5, 'Mirassol', 4), (5, 'Cruzeiro', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'escapa') - 3, 160, .8)
    ch = s.W(1, 'Corinthians') - 3
    s.apito(s.W(1, 'Itaquera') - 4)
    s.chute(ch); s.rede(ch + 8); s.rugido(ch + 9, 1.4, .5)
    s.thunk(s.W(1, 'zero') - 3, 170, 1.0); s.thunk(s.W(1, 'vinte') - 3, 160, .8)
    s.thunk(s.W(2, 'expulso') - 3, 170, .9); s.apito(s.W(2, 'perdeu') - 4, longo=True); s.thunk(s.W(2, 'um') - 3, 180, 1.0)
    ba = s.W(3, 'Bahia') - 3
    s.chute(ba); s.rede(ba + 8); s.rugido(ba + 9, 1.4, .5); s.thunk(ba + 8, 170, .9)
    s.thunk(s.W(3, 'zero') - 3, 180, 1.0)
    s.thunk(s.W(4, 'um') - 3, 180, 1.0); s.thunk(s.W(4, 'zona') - 3, 170, .9); s.ting(s.W(4, 'zona'), .3)
    s.thunk(s.W(5, 'quarta') - 3, 160, .8); s.thunk(s.W(5, 'Mirassol') - 3, 160, .8); s.thunk(s.W(5, 'Cruzeiro') - 3, 170, .9)
