"""anima.futebol — 07/12/2026 13h25 — FIM DE JOGO · EP. 14 — Itália 0x0 Brasil (3x2 nos pênaltis), quartas do Mundial Sub-17 (Aspire Zone, Catar).
Fontes (ver fatos.txt): O Curioso do Futebol, ANSA, TuttoAtalanta (tabellino e crônica), FotMob, Agência Brasil (2025).
0x0; Brasil 26 finalizações x 3; pênalti para o Brasil anulado na revisão no 2º tempo; Galliera pega 3 pênaltis; Itália 3x2; igual a 2025.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MUNDIAL SUB-17  ·  QUARTAS'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Brasil caiu no Mundial Sub-17! Faltou pontaria?",
    "Contra a Itália, foram vinte e seis finalizações... e nenhum gol.",
    "No segundo tempo, até o pênalti para o Brasil foi anulado na revisão.",
    "Nos pênaltis, o goleiro italiano pegou três... e a Itália venceu, três a dois.",
    "E igual ao ano passado... a Itália bate o Brasil nos pênaltis.",
]
CAPTXT = [
    "O Brasil caiu no Mundial Sub-17!|Faltou pontaria?",
    "Contra a Itália, foram 26|finalizações... e nenhum gol.",
    "No 2º tempo, até o pênalti para|o Brasil foi anulado na revisão.",
    "Nos pênaltis, o goleiro italiano pegou 3...|e a Itália venceu, 3 a 2.",
    "E igual ao ano passado... a Itália|bate o Brasil nos pênaltis.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FALTOU PONTARIA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [2, 3]
CHECK = [(0, 'caiu', 4), (0, 'pontaria', 4), (1, 'Italia', 4), (1, 'vinte', 4), (1, 'nenhum', 4), (2, 'penalti', 4), (2, 'anulado', 4),
         (3, 'goleiro', 4), (3, 'tres', 4), (3, 'dois', 4), (4, 'passado', 4), (4, 'penaltis', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'caiu') - 3, 180, 1.0); s.ting(s.W(0, 'pontaria'), .3)
    s.apito(s.W(1, 'Contra') - 2); s.thunk(s.W(1, 'vinte') - 3, 170, .9); s.thunk(s.W(1, 'nenhum') - 3, 180, 1.0)
    s.apito(s.W(2, 'penalti') - 2); s.thunk(s.W(2, 'anulado') - 3, 180, 1.0)
    s.chute(s.W(3, 'goleiro') - 3); s.thunk(s.W(3, 'tres') - 3, 170, .9); s.thunk(s.W(3, 'dois') - 3, 180, 1.0)
    s.apito(s.W(3, 'dois') + 15, longo=True)
    s.thunk(s.W(4, 'passado') - 3, 160, .8); s.ting(s.W(4, 'penaltis'), .3)
