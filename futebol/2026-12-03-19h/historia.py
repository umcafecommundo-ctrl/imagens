"""anima.futebol — 03/12/2026 19h — BASTIDORES · EP. 14 — Flamengo oficializa a saída de Leonardo Jardim e José Boto.
Fontes (ver fatos.txt): ESPN, Terra, Placar, Lance (03/12/2026).
Nota oficial; Jardim campeão carioca e brasileiro; caiu na Copa do Brasil e na semi da Libertadores; "só com dois títulos não é suficiente
para o Flamengo"; Sérgio Conceição entre os cotados. Sem escudos/logos; técnico e diretor são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  BASTIDORES'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Dois títulos não bastam no Flamengo? O Jardim acha que não.",
    "É oficial: Leonardo Jardim sai. E o diretor José Boto também deixa o Flamengo.",
    "Ele ganhou o Carioca e o Brasileirão... mas caiu na Copa do Brasil e na Libertadores.",
    "Na coletiva, disparou: só dois títulos... não é suficiente para o Flamengo.",
    "E um dos nomes cotados para o lugar dele é... Sérgio Conceição.",
]
CAPTXT = [
    "2 títulos não bastam no Flamengo?|O Jardim acha que não.",
    "É oficial: Leonardo Jardim sai. E o diretor|José Boto também deixa o Flamengo.",
    "Ele ganhou o Carioca e o Brasileirão...|mas caiu na Copa do Brasil e na Libertadores.",
    "Na coletiva, disparou: só 2 títulos...|não é suficiente para o Flamengo.",
    "E um dos nomes cotados para o lugar|dele é... Sérgio Conceição.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ELE TEM RAZÃO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'titulos', 4), (0, 'Jardim', 4), (1, 'oficial', 4), (1, 'Boto', 4), (2, 'Carioca', 4), (2, 'Brasileirao', 4),
         (2, 'caiu', 4), (3, 'coletiva', 4), (3, 'suficiente', 4), (4, 'cotados', 4), (4, 'Sergio', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'titulos') - 3, 170, .9); s.ting(s.W(0, 'nao', 1), .3)
    s.thunk(s.W(1, 'oficial') - 3, 180, 1.0); s.thunk(s.W(1, 'Boto') - 3, 160, .8)
    s.thunk(s.W(2, 'Carioca') - 3, 150, .7); s.thunk(s.W(2, 'Brasileirao') - 3, 160, .8); s.thunk(s.W(2, 'caiu') - 3, 180, 1.0)
    s.thunk(s.W(3, 'dois') - 3, 160, .8); s.thunk(s.W(3, 'suficiente') - 3, 180, 1.0)
    s.thunk(s.W(4, 'cotados') - 3, 150, .7); s.ting(s.W(4, 'Sergio'), .35)
