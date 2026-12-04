"""anima.futebol — 04/12/2026 18h — BASTIDORES · EP. 17 — Flamengo avança por André Jardine para o lugar de Leonardo Jardim.
Fontes (ver fatos.txt): Super Rádio Tupi (04/12/2026), Torcida Flamengo (04/12/2026), ESPN (04/12/2026), 365Scores (03 e 04/12/2026),
Bolavip (03/12/2026), Terra/Jogada10 (03/12/2026). Sem escudos/logos; técnico e torcedores são bonecos genéricos com placas."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  NOVO TÉCNICO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "André Jardine é o técnico certo pro Flamengo?",
    "Sem Leonardo Jardim, o Flamengo procurou Jardine... e o presidente Bap comanda a conversa.",
    "Jardine está livre: rescindiu em comum acordo com o Shabab Al-Ahli.",
    "No México, pelo América, ele foi campeão mexicano... três vezes seguidas.",
    "Proposta oficial? Ainda não. E Sérgio Conceição ficou mais distante.",
]
CAPTXT = [
    "André Jardine é o técnico|certo pro Flamengo?",
    "Sem Leonardo Jardim, o Flamengo procurou Jardine...|e o presidente Bap comanda a conversa.",
    "Jardine está livre: rescindiu em|comum acordo com o Shabab Al-Ahli.",
    "No México, pelo América, ele foi|campeão mexicano... 3 vezes seguidas.",
    "Proposta oficial? Ainda não. E Sérgio|Conceição ficou mais distante.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "É O CARA CERTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Jardine', 4), (0, 'Flamengo', 4), (1, 'Jardim', 4), (1, 'procurou', 4), (1, 'Bap', 4),
         (2, 'livre', 4), (2, 'acordo', 4), (3, 'Mexico', 4), (3, 'America', 4), (3, 'tres', 4),
         (4, 'oficial', 4), (4, 'Ainda', 4), (4, 'Conceicao', 4), (4, 'distante', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Flamengo') - 3, 170, .9)
    s.thunk(s.W(1, 'Jardim') - 3, 150, .7); s.thunk(s.W(1, 'procurou') - 3, 160, .8); s.thunk(s.W(1, 'Bap') - 3, 170, .9)
    s.thunk(s.W(2, 'livre') - 3, 180, 1.0); s.thunk(s.W(2, 'acordo') - 3, 150, .7)
    s.thunk(s.W(3, 'America') - 3, 150, .7); s.thunk(s.W(3, 'tres') - 3, 180, 1.0); s.rugido(s.W(3, 'tres') - 2, 1.4, .35)
    s.thunk(s.W(4, 'oficial') - 3, 150, .7); s.ting(s.W(4, 'Ainda'), .3); s.thunk(s.W(4, 'Conceicao') - 3, 160, .8)
