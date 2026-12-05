"""anima.futebol — 05/12/2026 08h30 — FIM DE JOGO · EP. 11 — Japão 4x3 Brasil, amistoso de futebol feminino
(madrugada de sábado 5/12, 3h de Brasília, Okayama, Japão; último jogo da Seleção feminina em 2026).
Fontes (ver fatos.txt): CNN Brasil (05/12/2026 05h29), Agenda do Poder (05/12/2026), VAVEL (pré-jogo).
Priscila abre; Japão vira no 1º tempo (Tanikawa, Hamano) e faz 3x1 (Tanikawa); Luany entra e dá 2 assistências;
Gio Garbelini e Raissa Bahia empatam 3x3; Ishikawa decide no fim. Técnico Arthur Elias.
Sem escudos/logos: times por plaquinhas e cores; jogadoras são bonecas genéricas."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'AMISTOSO  ·  SELEÇÃO FEMININA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "A Seleção feminina perdeu pro Japão no fim. Preocupa?",
    "De madrugada, Priscila abre o placar pro Brasil.",
    "Mas o Japão vira ainda no primeiro tempo... e faz três a um.",
    "Luany entra e dá duas assistências. Gio Garbelini e Raissa Bahia empatam... três a três!",
    "Mas no fim, Ishikawa decide... Japão, quatro a três.",
    "Foi o último jogo do Brasil de Arthur Elias em dois mil e vinte e seis.",
]
CAPTXT = [
    "A Seleção feminina perdeu pro Japão|no fim. Preocupa?",
    "De madrugada, Priscila abre o placar|pro Brasil.",
    "Mas o Japão vira ainda no 1º tempo...|e faz 3 a 1.",
    "Luany entra e dá 2 assistências. Gio Garbelini|e Raissa Bahia empatam... 3 a 3!",
    "Mas no fim, Ishikawa decide...|Japão, 4 a 3.",
    "Foi o último jogo do Brasil|de Arthur Elias em 2026.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PREOCUPA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3, 4]
CHECK = [(0, 'Japao', 4), (0, 'Preocupa', 4), (1, 'Priscila', 4), (1, 'Brasil', 4), (2, 'vira', 4), (2, 'tres', 4),
         (3, 'Luany', 4), (3, 'Garbelini', 4), (3, 'Raissa', 4), (3, 'tres', 4), (4, 'Ishikawa', 4), (4, 'quatro', 4),
         (5, 'ultimo', 4), (5, 'Arthur', 4), (5, 'dois', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'fim') - 3, 170, .9); s.ting(s.W(0, 'Preocupa'), .3)
    s.chute(s.W(1, 'Priscila') - 3); s.rede(s.W(1, 'abre') - 2); s.rugido(s.W(1, 'abre'), 1.0, .4); s.thunk(s.W(1, 'Brasil') - 3, 160, .8)
    s.thunk(s.W(2, 'vira') - 3, 170, .9); s.thunk(s.W(2, 'tres') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Luany') - 3, 160, .8); s.thunk(s.W(3, 'Garbelini') - 3, 160, .8); s.thunk(s.W(3, 'Raissa') - 3, 160, .8)
    s.rugido(s.W(3, 'tres'), 1.2, .45); s.thunk(s.W(3, 'tres') - 3, 180, 1.0)
    s.chute(s.W(4, 'Ishikawa') - 3); s.rede(s.W(4, 'decide') - 2); s.thunk(s.W(4, 'quatro') - 3, 180, 1.0); s.apito(s.W(4, 'quatro') + 12, longo=True)
    s.thunk(s.W(5, 'ultimo') - 3, 160, .8); s.thunk(s.W(5, 'dois') - 3, 170, .9)
